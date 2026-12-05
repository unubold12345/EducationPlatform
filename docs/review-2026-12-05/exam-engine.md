# Agent B · Exam engine correctness review (v0.8.5)

Read-only review of `src/modules/exams/**`, `src/app/api/mock-attempts/**`, `src/app/exams/**`, practice mode, pace trainer and Workshop full tests. No repository file was changed; scratch scripts live in `C:/Users/Hitech/.claude/jobs/8bee3241/tmp/agentB/` and were run with cwd = repo root (read-only imports of `engine.ts` / `definitions.ts`). No server, build, browser suite, database or network call was run.

**Totals:** 15 findings: 2 High (B-01, B-02), 6 Medium (B-03 to B-08), 7 Low (B-09 to B-15; B-13 is documentation, B-15 is a documented owner choice).

## Findings

### B-01 · One late TOEFL Listening answer blocks every later save of that module
**Severity** High
**Where** `src/modules/exams/engine.ts:146-154` (`validateExamEdit` window check), `src/modules/exams/runner.tsx:92-106` (client resends the whole stage draft and retries forever)
**What happens** TOEFL Listening questions carry a `window` (seconds from the stage start). The page sends the whole stage's draft on every save. If one answer's save reaches the server more than 5 s after that question's window (a dropped Wi-Fi packet, a 10 s poll still in flight on a slow phone connection, the 15 s fetch timeout, a laptop lid closed for a moment), the server rejects the whole PATCH with 400. That value now differs from the saved one forever, so every later PATCH in that module carries it and is rejected too. The page shows "Холболт тасарсан байна…" and retries every 1.5 s, always 400. Every answer the student gives for the rest of Listening Module 1 (32 questions, about 19 minutes) or Module 2 is lost. When the module ends the page says N answers were not counted. Pressing «Дахин хадгалах» sends the same rejected body again.
**Evidence** Run on the real `toefl-01` definition (`tmp/agentB/window.mjs`):
```
q1 toefl01-l1-01 {start:0,end:23.46}  q2 toefl01-l1-05 {start:93.7,end:116.37}
q1 at its window: true
q1 6s after window end: false
q1(unsaved)+q2 inside q2 window: false   <- q2 is lost because q1 is still in the body
q2 alone inside its window: true
```
`runner.tsx:95` sends `responses:Object.fromEntries(Object.entries(draft.current).filter(([id])=>ids.has(id)))`. A 400 goes to `throw Error("network")` (line 101), and `finally` schedules the same save again (line 106).
**How to fix** On the server, keep the rule per entry, not per request. In `validateExamEdit` (or `accessMock`), drop a changed windowed entry whose window has closed and keep the saved value, then accept the rest of the body. Return the ids that were dropped so the page can put the saved value back in its draft. On the client, treat a 400 as "reload this stage's saved answers" (as the 409 path does), not as a network error to retry. If you prefer to keep rejecting, at least remove the closed-window ids from `draft` before the next try.
**Confidence** Confirmed by running (engine) and by reading the client retry path. The full loop needs a runtime check: start a TOEFL mock on a dev server, block `/api/mock-attempts/*` in DevTools for 30 s right after answering question 1, unblock, answer question 5, then watch every PATCH return 400.

### B-02 · ЭЕШ maths answers typed with Cyrillic «х» (and other look-alikes) are marked wrong
**Severity** High
**Where** `src/modules/exams/engine.ts:40-51` (`normaliseMath`), `engine.ts:74-86`
**What happens** ЭЕШ students write their answers on a Mongolian Cyrillic keyboard. Typed answers that contain a variable, such as `(3х−10)/(х−4)` or `х=2; х=5`, use Cyrillic «х» (U+0445), which looks identical to Latin x on screen. `normaliseMath` lower-cases and NFKC-normalises but does not map Cyrillic look-alikes (х, а, с, е, о, р, у, к) to Latin. Neither the string comparison nor `sameMathValue` accepts the answer, so a right answer scores 0. The student cannot see why in the review, because the two answers look the same. 150 ЭЕШ maths items have a key that contains such a letter. Practice mode uses the same `isCorrect`.
**Evidence** `tmp/agentB/cyr.mjs` on `eesh-math-2026-m1`:
```
"(3x−10)/(x−4)" true     "(3х-10)/(х-4)" false   (Cyrillic х)
"x=2; x=5" true          "х=2; х=5" false
math items whose key uses a Latin letter with a Cyrillic look-alike: 150
```
**How to fix** In `normaliseMath` (and `numeric`, for e-notation `е`), map Cyrillic look-alikes to Latin before comparing: `х→x, у→y, а→a, с→c, е→e, о→o, р→p, к→k`, upper and lower case. Do this only in the maths matcher, not in `normaliseText`, where ЭЕШ text answers are Mongolian words. Add unit cases to `tests/` for `х=2; х=5`.
**Confidence** Confirmed by running.

### B-03 · IELTS gap-fill: a curly apostrophe (’) fails the text matcher
**Severity** Medium
**Where** `src/modules/exams/engine.ts:52-54` (`normaliseText`)
**What happens** iPhone, iPad and macOS type ’ by default (Smart Punctuation), and so does text copied from many apps. The choice matcher (`normalise`, line 18) maps ’ to ', but the text matcher used for IELTS short answers does not. Keys with an apostrophe then reject the right answer: `ielts-academic-07` il-07-38-r3 "Grandad's Old Ale", `ielts-academic-08` il-08-6-r3 "after 11 o'clock", `ielts-academic-01` il-01-14-r4 "7 o'clock" and the free mock's "beginners'". For the first two, the student's own wording is then marked wrong although it is what the recording says.
**Evidence** `tmp/agentB/apos.mjs`:
```
"Grandad's Old Ale" true    "Grandad’s Old Ale" false
"after 11 o'clock" true     "after 11 o’clock" false
```
**How to fix** Add `.replace(/[’‘ʼ`]/g,"'")` to `normaliseText` (and `.replace(/[“”]/g,'"')`). It is safe for every programme: no ЭЕШ, HSK or TOEFL key needs the curly form.
**Confidence** Confirmed by running.

### B-04 · IELTS numbers written as words are marked wrong on many gap-fills
**Severity** Medium
**Where** `src/modules/exams/engine.ts:88-91` (text matcher has no number-word handling); keys in the IELTS packs
**What happens** IELTS accepts a number written in figures or in words if it is spelled correctly and fits the word limit. The engine compares strings only, so each key must list the word form. Many keys do (`["12","twelve"]`), but many do not. A student who writes the spelled-out form loses the mark: "twenty years" (`ielts-academic-02` il-02-13-r4, NO MORE THAN TWO WORDS AND/OR A NUMBER), "three hundred" (`ielts-academic-11` il-11-1-r3), "five hundred" (`ielts-academic-07` il-07-17-r3), "two hundred times" (il-02-15-r4), "forty per cent" (il-02-17-r4), "fifty percent" (il-03-10-r4), "six hundred" (il-12-2-r3), "one hundred and twenty" (il-11-19-r3).
**Evidence** `tmp/agentB/numwords.cjs` lists 27 key/word-form gaps. The engine run in `apos.mjs` gives `"twenty years" false`, `"three hundred" false`, `"five hundred" false`.
**How to fix** Better in the engine than in 459 keys: in the `text` matcher, turn spelled numbers (zero–nineteen, tens, "hundred", "thousand", optional "and" and hyphens) into digits on both sides before comparing, and treat "per cent"/"percent"/"%" as one token. Then add unit tests on the listed items. If you keep it in content, add the word forms to the 27 keys the script prints.
**Confidence** Confirmed by running. Which of the 27 are fair to the word limit needs a person: dates in words ("twenty-five December") are rare and can stay out.

### B-05 · Answers saved in the last second before a deadline are dropped
**Severity** Medium
**Where** `src/modules/exams/service.ts:66-72` (`accessMock`: `expireStages` runs first, then the edit is skipped when the stage moved); `src/modules/exams/runner.tsx:71-80,127-133,141-145`
**What happens** The page lets the student change an answer until its own clock reaches zero. That clock is anchored on `serverNow` when the last response arrived, so it lags the server by the download time. A change made in the last fraction of a second is sent at once, but it reaches the server after the deadline. `accessMock` then expires the stage and ignores the body (`if(input!==undefined&&!expired)`). If a 10 s poll is in flight at that moment, the save waits for it, which makes the window longer. On a 300 ms round trip, roughly the last 0.3 to 1 s of answering is lost: typically the last SAT Math answer or the last IELTS Listening check entry. The page does tell the student ("…N хариу тооцогдсонгүй"). A real CBT (Bluebook, IELTS on computer) counts what is on screen at zero.
**Evidence** `service.ts:66-67`: `const expired=expireStages(state,now); if(input!==undefined&&!expired) {…editExam…}`. The client allows edits while `left>0` by its own lagging clock (`runner.tsx:143`).
**How to fix** Give the server a short grace for the stage that has just closed. Before `expireStages`, if `input.stageId` is the current stage, `now` is at most about 3 s past `state.deadline`, and the revision matches, run `validateExamEdit` with `now=deadline` and `editExam`, then expire. Do not extend the clock; just accept edits that were made in time. Optionally let the client stop accepting changes about 0.5 s before zero, so the grace is never needed for a change made after zero.
**Confidence** Confirmed by reading. A runtime check: on a dev server, throttle the network to "Slow 3G", answer a question at 00:01 and see the "not counted" notice.

### B-06 · Pro progress and practice re-grade with `isCorrect`: duplicate IELTS letters score twice, frozen verdicts are ignored
**Severity** Medium
**Where** `src/modules/pro-perks/scores.ts:145-160` (`sittingItems` → `mockScore`, forecasts, pass rates, weak spots); `src/modules/exam-practice/form.ts:214` (`grade: isCorrect`); compare `src/modules/exams/engine.ts:175-198` (`verdict`, `freezeVerdicts`)
**What happens** (1) IELTS "Choose TWO/THREE letters" sets (74 such items) accept any keyed letter in any box, and the sitting's `verdict` scores a letter given twice only once. The Pro progress page and the practice check use plain `isCorrect`, so the same letter in both boxes earns both marks. A student who writes "dictionary" in Q6 and Q7 sees Listening 35/40 (band 8) on the Review page but band 9 on «Ахиц», and their forecast and weak-spot plan are built on the higher number. In practice mode each box checked on its own is marked right. (2) Exact-version grading: the Review page reads `state.verdicts` frozen at finish, but `sittingItems` grades every past sitting again with today's `isCorrect`. After any matcher change (B-02, B-03 and B-04 will be such changes), old sittings' progress scores and forecasts move while their Review pages stay the same.
**Evidence** `tmp/agentB/letters.mjs` on `ielts-academic-03` (every key typed, and the first letter repeated in every letters set):
```
Review page Listening: 35 / 40
Pro progress Listening: 40 / 40
Pro progress Listening band: 9   Review raw band: 8
```
**How to fix** In `sittingItems`, take `state.verdicts?.[id]` when present and otherwise `verdict(state, question)` (export it), never bare `isCorrect`. In practice, grade a `letters` question with the set's other saved responses: mark it wrong when the same letter is already checked or saved in an earlier box of the set (the same rule as `verdict`).
**Confidence** Confirmed by running.

### B-07 · AI grading, Writing Lab and Speaking Lab stay locked by an abandoned sitting whose time has run out
**Severity** Medium
**Where** `src/modules/exams/ai-grading/service.ts:75`, `src/modules/writing-lab/service.ts:17`, `src/modules/speaking-lab/service.ts:18`
**What happens** These three check `mockAttempt.findFirst({status:"IN_PROGRESS"})` directly. A sitting that was closed in the browser stays `IN_PROGRESS` in the database until something reads it, even weeks after its deadline. `activeTimedSitting` (used by practice, workshops, tutor and every other AI feature) settles such sittings first, as the docs promise ("Sittings whose deadline passed while closed are settled first and do not block"). These three do not. So a student who walked away from one mock, then opens the result of another IELTS or TOEFL mock, sees Writing and Speaking fail with «Нээлттэй байгаа шалгалтаа дуусгасны дараа AI үнэлгээ гарна». «Дахин оролдох» fails the same way. The essay reviews on the result page (through the Writing Lab check) are refused too. The student believes no exam is open. It clears only when the old sitting's page is opened.
**Evidence** `ai-grading/service.ts:75`: `if(await db.mockAttempt.findFirst({where:{userId,status:"IN_PROGRESS"},select:{id:true}}))throw new ApiError(409,…)`; `active-sitting.ts:12-24` settles each row via `accessMock` before deciding.
**How to fix** Use `activeTimedSitting(userId)` in all three (and keep `DEV_PRACTICE_DURING_MOCK` out of grading). In grading, also skip the attempt being graded, which is already finished.
**Confidence** Confirmed by reading.

### B-08 · The numeric matcher accepts wrong answers on large integer keys (relative tolerance)
**Severity** Medium
**Where** `src/modules/exams/engine.ts:56-61` (`close`), used by the `numeric` matcher (line 72) and `math` (line 82)
**What happens** The tolerance is `|key| × 0.0001`, relative to the key. The comment says "Four decimal places are accepted for ordinary numbers", but for a key of 399600 the tolerance is ±39.96. So 399561 to 399639 all score as right. 14 ЭЕШ items have an integer key of 10,000 or more, and each accepts `key − 1` (and more). Most of them are the 2025 maths "π coefficient of the volume" tasks, where an arithmetic slip gives exactly such a near miss. The real ЭЕШ marks an exact integer. Practice mode uses the same matcher.
**Evidence** `tmp/agentB/big2.mjs` on `eesh-math-2025-m5` `task-4-c` (key `399600`): `399599 true`, `399570 true`, `399561 true`, `399560 false`, `399639 true`. `big3.mjs` checks every non-choice key ≥ 10,000 in all mocks: `{ 'entrance numeric': 14 }`. All 14 accept `key − 1`: math 2025 m1–m5 (task-4-b/c), math 2015 m4 task-2-d, m5 task-1-c and task-2-d, and physics 2019 p2 and p5 task-3-d.
**How to fix** When the key and the answer both parse as integers, compare them exactly. Otherwise make the tolerance absolute for ordinary numbers, as the comment intends: about 0.00005 when `|key| ≥ 0.000001`, and keep the relative rule only for the tiny physics values. Add unit cases: `399600` must reject `399599`, and `0.4706` must still accept `8/17`.
**Confidence** Confirmed by running.

### B-09 · The AI grading daily-cap message promises an automatic restart that never happens
**Severity** Low
**Where** `src/modules/exams/ai-grading/service.ts:91-95` (the message `…Маргааш энэ хуудсыг нээхэд үргэлжилнэ.`, row set to `queued`); `src/modules/exams/ai-grading/panel.tsx:60` (auto-start only when `grades[part] === null`)
**What happens** When a student reaches the 16-a-day grading cap, the part is stored as `queued` with the message "it continues when you open this page tomorrow". The panel only starts parts whose row is `null`, so a `queued` row is never started again by itself. The next day the student sees the same message and a «Дахин оролдох» button, and nothing happens unless they press it. No score is lost, but the message is wrong, and a student who trusts it may leave and wait for a result that will not come.
**Evidence** `panel.tsx:60`: `if (current.grades[part] === null && !asked.current.has(part)) void start(part);`. `service.ts:29`: a `queued` row is viewed as `{status:"queued",error,retry:true}`, and `busy()` (panel.tsx:11) is false for it, so polling stops too.
**How to fix** Either auto-start `queued` rows in the panel once per page load (the server cap still decides), or change the message to "Маргааш «Дахин оролдох» дарна уу."
**Confidence** Confirmed by reading.

### B-10 · Two timed sittings can be open at the same time
**Severity** Low
**Where** `src/modules/exams/service.ts:38-58` (`startMock` checks only `activeKey = userId:slug`); `src/app/api/mock-attempts/route.ts`
**What happens** Starting mock B while mock A is running is allowed, as long as B is a different slug. A's server clock keeps running, so A's remaining stages expire unanswered while the student works on B, and A then counts as a full SUBMITTED sitting with a low score in Review and in Pro progress. A real test centre seats you in one exam. The docs do not state a one-sitting rule, but every other feature (practice, tutor, AI) treats "a timed sitting is open" as one global state.
**Evidence** `startMock` reads only `findUnique({where:{activeKey}})`. There is no `activeTimedSitting(userId)` check in it or in the POST route.
**How to fix** In `startMock`, call `activeTimedSitting(userId)`. If a sitting on another slug is open, refuse with 409 and a link to it, or ask "stop the other mock first".
**Confidence** Confirmed by reading. Whether the owner wants this rule is a product decision.

### B-11 · The ЭЕШ runner says nothing when answers missed the deadline
**Severity** Low
**Where** `src/modules/exams/entrance/session.tsx:91-113` (`accept`), compared with `src/modules/exams/runner.tsx:80`
**What happens** This is the same server behaviour as B-05, but on ЭЕШ papers the student is not told. The shared runner counts the draft answers the server did not keep and shows "Цаг дуусахаас өмнө хадгалагдаж амжаагүй N хариу тооцогдсонгүй". The ЭЕШ runner replaces its draft with the server's responses when the paper finishes (`moved`) and clears the error (`setError("")`). A student whose last two answers were lost to a slow network sees a result without them and no explanation. The 194 ЭЕШ papers are the largest catalogue.
**Evidence** `session.tsx:105-108`: `draft.current = { ...data.responses } … setError("")`, with no comparison against the old draft. `runner.tsx:80` computes `late` and shows it.
**How to fix** Copy the `late` count from `runner.tsx` into the ЭЕШ `accept`: count changed draft entries the server's responses do not have, and show the same message. Better still, fix B-05 so it rarely happens.
**Confidence** Confirmed by reading.

### B-12 · The HSK 2 Review note gives the wrong pass mark for the old HSK 2
**Severity** Low
**Where** `src/modules/workspace/review-extras.tsx:31,78`; `docs/project/pro-perks.md` ("pass at 60% (120/200, 180/300)")
**What happens** For an HSK 2 (HSK 3.0, three sections, 300) mock, the note reads "Хуучин HSK 2-ийн тэнцэх босго 60% (180/300) байсан" ("the old HSK 2 pass mark was 60% (180/300)"). The old HSK 2 had two sections and passed at 120/200. 180/300 is only the app's own 60% rule applied to three sections. The code comment on line 31 has it right ("the 120/200 that HSK 1–2 used"); the shown sentence does not.
**Evidence** Line 78 interpolates `{pass}/{max}`, which is 180/300 for HSK 2, after the words "old HSK {level}".
**How to fix** Say "Хуучин HSK 1–2 60%-иар (120/200) тэнцдэг байсан; энд мөн 60% буюу {pass}/{max}-ийг жишиг болгов."
**Confidence** Confirmed by reading.

### B-13 · JLPT doc says "no 180-point conversion or pass/fail claim", but Pro progress shows both
**Severity** Low (doc)
**Where** `docs/project/exams/jlpt.md:58` against `src/modules/pro-perks/scores.ts:40-43,252-266` and `docs/project/pro-perks.md`
**What happens** The JLPT doc says the mocks give raw scores only. Pro progress shows an unofficial 0–180 total, the sectional minimums 38 and 19, and «Тэнцэх түвшинд» or "… хүрээгүй". The code side looks intended: it is badged «Албан бус тооцоо», documented in pro-perks.md, and the figures (sections 120 and 60, minimums 38 and 19, pass 80 and 90) match JLPT's published rules.
**How to fix** Update `jlpt.md:58` to "Review: raw scores. Pro progress: an unofficial 0–180 estimate with pass marks (pro-perks.md)."
**Confidence** Confirmed by reading.

### B-14 · SAT sat-full-01 Math item 18 rejects "0.470" for 8/17
**Severity** Low
**Where** key of `sat-math-higher-18-v1` in `sat-full-01` (assets pack)
**What happens** The key lists `8/17, 0.4705, 0.4706, 0.471`. The Bluebook rule (fill the five spaces, round or truncate) accepts `0.470` as well as `0.471`, and College Board's own explanations list both forms. A student who truncates gets 0. Every other SAT fraction key in the nine full mocks covers both the truncated and the rounded five-character forms.
**Evidence** `tmp/agentB/sat817.mjs`: `0.470 false`, `0.471 true`. A scan of every SAT fraction key below 1 finds only this one gap.
**How to fix** Add `"0.470"` to the key, or in the engine accept any five-character truncation or rounding of a fraction key for SAT grid-ins.
**Confidence** Confirmed by running.

### B-15 · JLPT, HSK and TOPIK listening: 12–20 minutes of silence after the recording, with no way to end early
**Severity** Low (documented owner choice)
**Where** listening stage seconds in the JLPT, HSK and TOPIK definitions; `docs/project/exams/jlpt.md:59,63`, `topik.md:56`; assessments.md:153 (a section cannot end early)
**What happens** The recordings last 690–818 s (N5) and 850–983 s (N4) against windows of 1800 and 2100 s. TOPIK Ⅰ is about 1200 s against 2400 s, and TOPIK Ⅱ about 2800 s against 3600 s. On the real paper-based JLPT and TOPIK, the listening section ends with the recording. Here the student waits 12–20 minutes with the stage locked, since only admins can skip a stage. This is a lot of dead time a real exam never has, and it lets students rework listening answers far longer than the real test allows. The briefings state the checking time, and the docs call it intended.
**How to fix** For the owner to decide: end the listening stage at the recording's length plus a short check (IELTS already uses 2 minutes), or let a student end a stage early once its audio has finished.
**Confidence** Confirmed from the data. Listed because the brief asks about things a real exam would never do.

## Checked and found sound

- **Keys:** every key of every mock passes `isCorrect` against itself (0 failures). Every all-correct sitting of all 288 mock and route combinations finishes, scores full marks and puts every graded review in a section, and the section totals equal the graded count (`reports.mjs`).
- **Formats:**
  - SAT 27/27/22/22 at 32/32 and 35/35 min plus a 10 min break; 2 pretest items per module in the 9 full mocks.
  - IELTS L 40 (30 + 2 min), R 40 (60 min), W 60 min, S 4+1+2+5 min.
  - TOEFL: modules, routeAt and timings match `toefl.md`.
  - JLPT: counts and times match `jlpt.md`.
  - HSK 3.0 HSK 1 and 2: internally consistent.
  - TOPIK Ⅰ: 30 + 40 items, 40 + 60 min, 200 points. TOPIK Ⅱ: 50 + 4 + 50 items, 60 + 50 + 70 min.
- **Scoring rules:**
  - IELTS overall rounding (`Math.floor(v*2+0.5)/2`) and the raw-to-band tables.
  - Writing = (T1 + 2×T2)/3; TOEFL Writing and Speaking stay on the ETS 0–5 scale.
  - TOPIK level cut-offs: Ⅰ 80/140; Ⅱ 120/150/190/230.
  - JLPT unofficial estimate: 120/60 sections, minimums 38/19, pass 80/90. HSK 60% share.
  - Duplicate-letter rule in `verdict` for IELTS letters sets.
- **Build a Sentence:** all 90 TOEFL keys can be built from the chips (27 with a spare chip). The TOEFL apostrophe keys are Build a Sentence chips, so GapInput dropping ’ affects no key.
- **Other keys:**
  - SAT grid-in keys list their decimal variants (one gap, B-14).
  - ЭЕШ numeric keys list their rounded variants.
  - Every IELTS Listening part index matches its question position.
- **Sitting lifecycle:**
  - Server deadlines decide.
  - Adaptive routing is computed before the deadline is applied.
  - `endMock` is idempotent (410 afterwards).
  - Admin `skipMock` is server-checked, audited and tagged.
  - Retired mocks are read from the attempt snapshot.
  - Exact-version grading on the Review page through `freezeVerdicts`.
  - Revision CAS and 409 on concurrent tabs.
  - The recording upload grace (120 s) does not change the revision.
- **Access:**
  - Timed audio is served only for the part playing now (`audio-handlers.ts`).
  - Practice audio is behind `authorizePracticeAudio`.
  - `DEV_PRACTICE_DURING_MOCK` is refused when hosted (`pilot-config.ts` requires local and `!VERCEL`).
  - `activeTimedSitting` settles expired sittings before blocking (B-07 is the three places that bypass it).
  - Ulaanbaatar day helper uses UTC+8.
- **AI grading:**
  - CAS lease of 6 min.
  - 3 tries per part.
  - Daily cap counted atomically.
  - A failed try gives the try back.
  - Contracts validate the band and the scale.
- **Pace trainer:** grades through the source's matcher, stores nothing, requires practice access, reveals no key before the check.
- **Workshop full tests:**
  - **TOEFL Listening/Reading, JLPT, HSK and TOPIK tests (`applyTestRequest`, read in full for TOEFL Listening and JLPT; the same guards confirmed by search in the other three):**
    - The attempts counter works as a stale guard.
    - Requests must have exactly the expected keys.
    - `LATE_GRACE_SECONDS=20`.
    - A late submit is marked from the answers saved in time.
    - Grading comes from the built-in key only.
    - The Module 1 score is hidden until the end.
    - Clips are served only for modules reached.
  - **Rekey migration (`workshops/rekey-state.ts`):**
    - All 463 + 192 moves in `rekey.json` and `toefl-rekey.json` are valid permutations and self-inverse swaps, so `was.indexOf` is correct and cannot be reversed.
    - Stored letters and explanations are remapped.
    - Every save stamps `keys: 2`.
    - The `x-test-keys` header refuses a page opened before the rekey.
