# Workspace and Workshop correctness review (agent W)

Repository `C:/Users/Hitech/Desktop/codes/educationplatform`, branch `codex/education-foundation` at v0.8.5 (c2386db9), read-only.
Scratch scripts: `C:/Users/Hitech/.claude/jobs/8bee3241/tmp/agentW/` (pure imports only, run with
`node --experimental-strip-types --no-warnings <script>` from the repository root). No server, database, build or network call was made.
The scratch scripts go when the session is deleted; their outputs are quoted below. W-02 is the code side of S-20 in
`site-findings.md`, which was seen live.

---

## Area 1 · credits and ai-usage

### W-01 · A hold whose function is killed at `maxDuration` stays HELD forever; vocabulary import can outlive its 180-second route

**Severity** Medium

**Where** `src/modules/vocabulary/service.ts:431` (two attempts) and `:479` (`AbortSignal.timeout(120_000)`), route
`src/app/api/workspace/vocabulary/import/route.ts:4` (`maxDuration = 180`), the same scan for a book part at
`src/app/api/workspace/books/[id]/parts/[part]/vocabulary/route.ts:5` (`maxDuration = 180`); `src/modules/credits/service.ts:207-231`
(refund only in-process); `src/modules/writing-lab/service.ts:36-38` (two attempts of 90 s for `feedback`) with
`src/app/api/labs/ielts-writing/route.ts:3` (`maxDuration=180`).

**What happens** `chargeCredits` holds the credits in one transaction and settles or refunds them only from inside the same
function invocation. Nothing else ever touches a `HELD` charge (the only `creditCharge.update*` calls are `service.ts:169` and `:219`;
no sweeper, cron or admin action). The vocabulary scan makes up to two DeepSeek calls of up to 120 s each with no elapsed-time guard, so a
slow first reply that fails `parseGeneratedWords` starts a second call that can run to ~240 s plus extraction. Vercel kills the function at
180 s: no `catch`/`finally` runs, so the charge (up to 47 credits; 16 for a 10-word scan of a full file) stays `HELD` with its `used`
counters raised, the dashboard history shows it as «Хүлээгдэж буй» forever, and the 240-s rate-limit lease blocks the next scan for
up to 4 minutes. The writing feedback path (`feedback`) is two 90-s calls in a 180-s route, so it reaches the limit too.
The other generators already budget for this (`my-exams/service.ts:29` `RETRY_BEFORE_MS = 50_000` with 120-s calls,
`reading-lab/service.ts:40` 60 s + 110 s, `language-reading/service.ts:19-21` 80 s + 85 s), which shows the guard was simply missed here.

**Evidence**
```ts
// vocabulary/service.ts:431
for (let attempt = 0; attempt < 2 && !generated; attempt++) generated = parseGeneratedWords(await deepseekWords(messages, meter), wanted);
// :479
signal: AbortSignal.timeout(120_000),
// writing-lab/service.ts:36-38
for(let attempt=0;attempt<2;attempt++){ ... signal:AbortSignal.timeout(body.action==="feedback"?90000:60000)
```

**How to fix** Add the same guard as the other generators (`const started = Date.now()`; skip the second attempt when
`Date.now() - started > 50_000`, or shorten the per-call timeout so two calls fit in about 165 s); do the same for writing feedback (e.g.
`RETRY_BEFORE_MS = 75_000`). Independently, add a recovery for orphaned holds: a small job (or a check at the start of `holdCredits`
for the same student) that refunds `HELD` charges older than the longest `maxDuration` (300 s) plus a margin, using the existing
`refund` path so the parts go back where they came from.

**Confidence** Confirmed by reading (timeouts, attempt loop, absence of any HELD reconciliation). The kill itself needs a runtime
check: a stub provider that answers malformed JSON after 100 s, then a slow second answer, on a Vercel preview; expect a 504 and a
`CreditCharge` row left `HELD`.

Area 1 otherwise: the hold (row lock on `CreditWallet`, compare-and-set per bucket including the bonus column), spending order
(soonest-lapsing first, purchased last), settle (`returnParts` gives purchased credits back first), refund to the original buckets,
exactly-zero balance (402 before any call), the one-month carry-over cap and the receipt arithmetic all read correctly. `ai-usage`
records every outcome without breaking the feature.

---

## Area 2 · Exam from a file or topic (`src/modules/my-exams/**`)

### W-02 · A "statements" question that lost its statements is shown as an ordinary choice question with "I only / I and II …" options (known bug, confirmed and widened)

**Severity** Medium

**Where** `src/modules/my-exams/contracts.ts:465` (downgrade), `:598` (options kept as written), `:647` (`spreadAnswers` moves them)

**What happens** When the model returns `kind: "statements"` but the prompt has no `I.` and `II.` lines, `questionKind` turns it into
`"choice"` instead of dropping it. The student gets "Which of the statements about mitochondria are correct?" with the options
"I only", "I and II", "II and III", "I, II and III" and no statements to judge; the question is graded and counts in the score.
Two sibling gaps make the same unanswerable question:
- statements numbered `1.`, `2.`, `3.` instead of `I.`, `II.`, `III.` are also downgraded, so the options name I/II/III that the
  prompt does not have;
- the check only asks for `I.` and `II.`, so a prompt with two statements whose options name "II and III" or "I, II and III" is kept
  as a valid "statements" question although statement III does not exist.

**Evidence** `tmp/agentW/statements.mts` feeds `parseGeneratedExam` one question of each shape plus five fillers:
```
== statements, no statement lines
   {"kind":"choice","prompt":"Which of the statements about mitochondria are correct?","options":["I only","I and II","II and III","I, II and III"],"answer":1}
== statements numbered 1-3
   {"kind":"choice","prompt":"Which statements are correct?\n1. Mitochondria make ATP.\n2. Ribosomes make lipids.\n3. The nucleus holds DNA.","options":["I only","I and II","II and III","I and III"],"answer":3}
== statements I and II only, options name III
   {"kind":"statements","prompt":"Which statements are correct?\nI. Mitochondria make ATP.\nII. Ribosomes make lipids.","options":["I only","I and II","II and III","I, II and III"],"answer":0}
```
Code: `if (kind === "statements" && !(/(^|\s)I[.)]\s/.test(prompt) && /(^|\s)II[.)]\s/.test(prompt))) kind = "choice";`

**How to fix** In `questionKind`, return `null` (drop the question, as is already done for match/order at `:471-472`) when a
"statements" prompt lacks its labels. Better: collect the Roman labels the four options use (`/\b(I{1,3})\b/g`) and require every one
of them to appear as a `^\s*III?[.)]\s` line in the prompt; accept `1.`/`2.`/`3.` lines by rewriting them to `I.`/`II.`/`III.` before the
check, or drop the question. Apply the same "options must only name labels the prompt lists" rule to a model reply without `kind` whose
options are Roman-label combinations, since it is inferred as "choice" too (`:462`). The 70 % threshold and the one silent retry already
absorb a dropped question.

**Confidence** Confirmed by running (`statements.mts`).

### W-03 · A "match" or "order" question in the model's old shape whose options name items the prompt does not list is accepted

**Severity** Low

**Where** `src/modules/my-exams/contracts.ts:469-472` (marker check only), `:598` (`fourOptions`), `src/modules/my-exams/arrange.ts:67`
(`boardOf` then gives up and the runner falls back to the coded options)

**What happens** The prompt asks for `pairs`/`steps`, but a reply in the older shape (prompt with items, four coded options) is still read
(`my-exams.md`: "a reply in the old shape is still read"). It is only checked for the presence of the `1.`–`3.` and `a)`–`c)` markers, not
that the options are whole arrangements of exactly the listed items. A match with three items whose options say "1-b, 2-c, 3-a, 4-d",
or an order with four listed steps whose options are three-step sequences "2 → 4 → 1", is kept. `boardOf` returns null, so the student
sees the raw codes, including an item 4/d that does not exist or a sequence that leaves a step out, and is graded against them.

**Evidence** `tmp/agentW/oldshape.mts`:
```
== old-shape match, 3 items listed, options name a 4th
   {"prompt":"Match each organelle with its job.\n1. Mitochondrion\n2. Ribosome\n3. Nucleus\na) holds DNA\nb) makes ATP\nc) makes proteins","options":["1-b, 2-c, 3-a, 4-d",...],"answer":0,"kind":"match"}
   board: null
== old-shape order, 4 steps listed, options of 3 numbers
   {"prompt":"Put the stages in order.\n1. Anaphase\n2. Prophase\n3. Telophase\n4. Metaphase","options":["2 → 4 → 1","1 → 2 → 3","4 → 2 → 1","2 → 1 → 4"],"answer":0,"kind":"order"}
   board: null
```

**How to fix** For a non-built match/order question require `boardOf({ kind, prompt, options })` to be non-null (every option a complete
arrangement of exactly the listed items) and drop the question otherwise; this also catches duplicate arrangements written differently.

**Confidence** Confirmed by running (`oldshape.mts`).

Lower-impact observations from the same reader (not counted as findings): a "blank" whose gap is not underscores ("…", "[ ]") becomes a
"choice" question whose sentence still reads sensibly; a "blank" with two `_____` gaps and single-word options is accepted although no one
option fills both gaps (`contracts.ts:464` only tests `includes("_____")`; counting gaps would close it).

---

## Area 3 · Vocabulary and language decks

No finding. Checked: Leitner scheduling (`vocabulary/study.ts`: boxes 0-5, intervals, "again" to box 1 in 10 minutes, an early answer keeps
box and date, `reviewedToday` on the Ulaanbaatar offset); the review route computes state server-side from the stored row and never takes a
box or date from the browser; quiz scoring counts first asks only (re-asks excluded); distractor choice; bulk add dedupe by `termKey`
and bank capacity (plan size plus bought space, words above the size kept but no new adds); deck deletion with and without its words;
`buyVocabularySpace` compare-and-set on the wallet with the request id; language-deck drills and `recordDeckReview` (60-word cap). The
scan's timing problem is W-01.

---

## Area 4 · Reading Lab and language reading

No finding. Checked:
- Generation contracts (`reading-lab/contracts.ts`): passage bounds (3-12 paragraphs, 180-1,300 words, 2,400 characters a paragraph),
  questions kept at most at the count asked for (never more than 24, never fewer than 7), a one-type set refused, gap answers must be
  words of the passage (`inPassage`), evidence must be a verbatim quote (`findEvidence`, NOT GIVEN carries none), duplicate and
  replaced prompts dropped, multiple-choice keys placed by the app (`placeKeys`, numeric option lists left in order).
- TOEFL: Complete the Words built by the app (missing letters or the whole word accepted, `letters` shown), passage questions limited so
  the total never passes the count asked for; settle is therefore never above the hold for either exam.
- Retry: hold `readingRetryPrice(paragraphs, count)` against the action cap. Scratch script `tmp/agentW/retrycap.mts`: the longest
  storable passage (12 x 2,400 characters joined with newlines = 28,811 characters, 1,300 words, 24 questions) prices at 24 credits, exactly
  the cap of 24, so no hold can trip "Invalid credit hold". New question ids cannot collide with the replaced ones (`nextQuestionStart`,
  checked for every count up to 24), so a stale page's answers are refused rather than graded against the new key.
- Progress (`state.ts`): save/check/retry versioned by `attempts`, a lost check reply resent is recognised, answers must fit the stored
  key (`answersFit`), samples use the 40-question bound; grading of Choose TWO counts each key letter once.
- Language reading (`language-reading/contracts.ts`, `service.ts`): exact request shape, script and reading checks per token, at most a
  quarter of sentences dropped, retry guard 80 s with 85-s calls inside the 180-s route, price fixed by length up front.

---

## Area 5 · Workspace chat, dashboard, notifications, pro-perks, Essay Studio, workshops

### W-04 · A lost reply to the first message of a new chat is charged again when the student presses «Дахин илгээх»

**Severity** Low

**Where** `src/modules/workspace/chat-threads.ts:78-79` (`chatThreadContext` returns no replay when `threadId === null`),
`src/modules/workspace/chat.tsx:121-136` (`recover` runs once, at the moment of failure), `:173-174` (`retryDraft` re-sends with the
same `threadId: null`)

**What happens** The replay of a lost response works only inside an existing thread: the server finds the saved question at
`after` and returns the stored answer free. A new chat has no thread id, so the server cannot tell a resend from a new question.
When the connection drops while the model is still answering (a phone changing networks, a closed laptop lid), the page's
`recover` looks for the new thread immediately, finds nothing because the server has not saved yet, and marks the draft failed.
The first request then finishes, saves thread A and spends the credits. If the student presses «Дахин илгээх» after that (pressing
it while the first request is still running gets a refunded 429 from the one-in-flight lease, which pushes the student to wait
and retry), the server creates thread B with the same question and charges again. The student pays twice and sees two threads
with the same title. The code comment "Nothing of a failed message was saved, so sending it again cannot double it" (`chat.tsx:173`)
and `docs/project/workspace.md:78-79` ("if the same question comes back after a lost response, the saved answer is returned with no
provider call or charge") are true only for an existing thread.

**Evidence**
```ts
// chat-threads.ts:79
if (request.threadId === null) return { history: [], replay: null };
// chat.tsx:123-125 (one look, right after the failure)
if (!id) { await loadThreads(userKey, true); id = threadsNow(userKey).find(item => !before.has(item.id) && item.title === threadTitle(text))?.id ?? null; }
```

**How to fix** Either let the page send a client-made key with the first message (`firstKey`, a random id kept with the draft) and
store it on the thread (as `importKey` already is, unique per user), so a resend with the same key replays the saved turn; or, in
`chatThreadContext`, when `threadId` is null, look up the student's thread created in the last few minutes whose only two messages
are this exact question and an answer, and replay it. Cheaper client-side mitigation: before a retry of a new-thread draft, run
`recover` again and open the found thread instead of sending.

**Confidence** Confirmed by reading. Runtime check: send a first message, cut the network in DevTools while the reply is pending,
restore it after ~60 s and press «Дахин илгээх»; expect two `ChatThread` rows and two `SPENT` chat charges.

### W-05 · The dashboard's activity grid rewrites the past: word reviews and practice count only on the day they were last touched

**Severity** Low

**Where** `src/modules/dashboard/service.ts:117-133`

**What happens** The grid is built from `vocabularyWord.reviewedAt`, `languageDeckProgress.reviewedAt`, `practiceSession.updatedAt`
and `readingPractice.updatedAt`. Each of these is one timestamp per row that every new review or save overwrites. A student who
reviews the same 30 words every day for a week sees those 30 reviews only on today's cell; the six earlier days lose them and go
pale or empty. A practice session worked on over several days shows only on its last day. `docs/project/workspace.md:120-121` says
the grid counts "word reviews in the bank and the exam decks", which it does not (it counts words whose latest review was on that
day). The same three queries also `take: 4000` without `orderBy`, so a bank with more than 4,000 words reviewed in the year
(the bank holds up to 5,000) returns an arbitrary subset. Mocks, AI charges and ticked tasks are counted correctly (their rows keep
their own time).

**Evidence**
```ts
db.vocabularyWord.findMany({ where: { userId, reviewedAt: { gte: since } }, select: { reviewedAt: true }, take: EVENT_CAP }),
db.practiceSession.findMany({ where: { userId, updatedAt: { gte: since } }, select: { updatedAt: true }, take: EVENT_CAP }),
```

**How to fix** Record a per-day count where the reviews and saves happen (for example an `ActivityDay(userId, day, kind, count)` row
incremented by `recordVocabularyReview`, `recordDeckReview` and the practice saves), and read the grid from it; until then, change the
doc to say the grid shows each word and practice on the day it was last reviewed or saved. Add `orderBy` (newest first) to the capped
queries.

**Confidence** Confirmed by reading: `vocabulary/study.ts:67-70` sets `reviewedAt: now` on every graded review, written by
`vocabulary/service.ts:336` and `language-decks/service.ts:96`; the bulk «reset» action (`vocabulary/service.ts:319`) sets it to null,
which also wipes those days from the grid. The grid reads only that column.

Area 5 otherwise sound:
- Chat store: threads and messages scoped by `userId` in every query; a turn is saved in one transaction only after the reply, the
  thread row is touched first so two sends cannot take the same positions, 60-message and 30-thread trims, import keyed by
  SHA-256 of user and browser id with the duplicate race handled; replay inside an existing thread is exact (`answeredAlready`:
  same text, saved at or after `after`, followed by its answer). The 90-s lease is longer than the 75-s route, and the 60-s provider
  timeout leaves room for the save.
- Dashboard: Ulaanbaatar day helpers (`ubDay`, `dayStart` = UB midnight in UTC, `dayNumber` rejects impossible dates), task window
  and day bounds, goal date bounds, credit history paging cursor (createdAt then id), 30-day bars on UB days.
- Notifications: keyed copies of announcements and plan-ending notices (one per plan end; a renewal extends the same row, so no false
  reminder), withdrawal removes every copy, 90-day cleanup, same-site `href` only.
- Pro-perks (`service.ts`, `tips.ts`; `scores.ts` excluded): coaching access by active plan rows, admin-skipped sittings left out,
  practice answers typed by the current definition, SAT drill re-checks access for every form it draws from.
- Essay Studio: `countWords` shared by browser and server, minimums consistent (10 / 50 / 100 / 60), IELTS overall half-band rounding
  (`floor(mean*2+0.5)/2`, exact because a mean of half bands is a multiple of 1/8), TOEFL whole points with halves up, model bands
  clamped, corrections kept only when found verbatim, `replaceOnce` avoids `$` patterns. Claude quota read inside a 300-s one-at-a-time
  lease and counted only from saved rows (no review delete path exists, so the count cannot be reset); the credit-paid review settles
  through `chargeCredits` with a 200-s call in a 240-s route.
- Workshops: guided tasks are static; `rekeyedState` maps saved option indices and frozen key letters through `was` correctly,
  stamps `keys: 2` on the next save, and stale pages are refused by the `x-test-keys` header.

Lower-impact observation (not counted): an IELTS General Training goal (`dashboard/exams.ts:22`, `slugPrefix: "ielts-"`) shows the
student's IELTS Academic mock count, average and last score as its own progress.

---

## Checked and found sound

- Area 1 credits/ai-usage: hold, spend order, settle, refund, carry-over cap, receipts, usage log; only W-01 (no recovery for holds orphaned by a function kill).
- Area 2 my-exams: hold/settle, generation slot, retry guard, part merge, answer spreading, arranged answers, grading and saver; W-02 and W-03 are reader gaps.
- Area 3 vocabulary and language decks: Leitner scheduling, review saves, quiz scoring, import dedupe, capacity and bought space, deck deletion, deck drills.
- Area 4 reading-lab and language-reading: generation contracts, evidence, gap answers, key placement, question counts against passage and request, retry price against its cap, id renumbering, progress versioning, grading, language-reading script checks.
- Area 5 workspace chat, dashboard, notifications, pro-perks (without scores.ts), Essay Studio, workshops: as listed above; W-04 and W-05 only.

## Documented choices not reported

- A Reading Lab or exam retry replaces the questions and clears answers, results and the best score; retries cost half the first generation.
- The free credit month counts from registration; plan credits carry over at most one month; purchased (yellow) credits are spent last.
- A vocabulary scan is charged even if the student saves none of the candidates (a file with nothing new is refunded).
- The exam-from-file timer is a browser study aid; a page opened before a retry gets 409/400 instead of grading against the new key.
- Vocabulary quiz scores are not saved; Leitner due times are exact moments, not day-aligned.
- The ЭЕШ plan keeps 5 exams; exams from photos have no retry; the book fee is not refunded when the book is deleted.
- Chat keeps 30 threads (least recently used dropped) and 60 messages each; the model sees the last six turns of at most 2,500 characters.
- Announcements and plan reminders join the inbox on its first read; an announcement older than 30 days does not reach an account that never opened its inbox.
- Claude expert reviews: none for free accounts; the largest plan's monthly count applies across both studios (two plans do not add up).
- Essay Studio drafts and band history live in the browser only.
- The dashboard shows totals, not a streak (the streak was removed by the owner).
