# Site review, 2026-12-05 (findings only)

Reviewer: Claude Code (Fable 5.2), with Opus 5.5 subagents for the three code reviews and Sonnet 5.5 subagents for the
content reviews. Reviewed: `http://localhost:3001` (`next start` from `preview-3001d` at `70a99805`, which is v0.8.5 plus
the two Edulab commits) and the main checkout at `c2386db9`. **The review changed no source, test or content file.** The
findings that had been reproduced were fixed afterwards, test first: see "Fixed after the review". Every finding has a place in the code, the evidence, a proposed fix and a confidence line, so it can be coded
from these files without repeating the investigation.

Ten check passes were made (table below). After the last pass the files in this folder were checked again against the
code; what that re-check changed is listed under "Corrections made on re-check".

## Files

| File | What it holds |
| --- | --- |
| `exam-engine.md` | B-01 to B-15: grading, saving and timing of mock sittings (code review, part confirmed live) |
| `security-access.md` | A-01 to A-07: all 139 route handlers read for access, ownership and input limits |
| `workspace-features.md` | W-01 to W-05: credits, exam from a file, vocabulary, Reading Lab, chat store, dashboard, Essay Studio (code review) |
| `site-findings.md` | S-01 to S-41: what the live checks found (public pages, accounts, exam flows, AI features, accessibility) |
| `content-free-eesh.md`, `content-free-sat-ielts.md`, `content-free-jlpt-hsk.md` | Every free mock, answered with the key covered |
| `content-eesh-papers.md` | Four full ЭЕШ papers: maths 2026 m3, physics 2026 p3, chemistry 2026 c1, maths 2025 m1 |
| `content-sat-full-01.md` | Digital SAT Full Mock 01, all 147 items of both routes |
| `content-ielts-form.md` | IELTS Academic 03: Listening, Reading, Writing, Speaking |
| `content-toefl-topik.md` | TOEFL iBT Mock 01 and TOPIK I Mock 01 |
| `content-jlpt-hsk-paid.md` | JLPT N4 Mock 01 and HSK 2 Mock 01 |
| `content-grammar-A.md`, `-B.md`, `-C.md` | The whole English grammar handbook (17 files, about 600 items) |
| `mock-sittings.md` | M-01 to M-04: every mock sat live after the review (270 key sittings, 16 on the real clock); all four fixed |
| `site-checks-raw-notes.md` | The working notebook of the live checks, in the order they were made |

## Fix first

53 findings outside the content files: 2 High, 17 Medium, the rest Low (B 15, A 7, W 5, S 26). The order below is the
order to code them in.

1. **B-02 · High · confirmed live.** ЭЕШ maths answers typed with a Cyrillic «х» are marked wrong: "(3х-10)/(х-4)" scored 0
   on `eesh-math-2026-m1`. 150 maths keys contain the letter x. Fix in `normaliseMath`, `src/modules/exams/engine.ts:40-51`.
2. **B-01 · High · confirmed by running the engine, not in a browser.** One late TOEFL Listening answer makes every later
   save of that module fail with 400, and the page retries the same body. `engine.ts:146-154`, `runner.tsx:92-106`.
3. **S-10, B-03, B-04 · Medium · confirmed live.** Correct IELTS answers are marked wrong: "nine fifteen", "eighty five",
   "rain coat" in the free mock; curly apostrophes and numbers in words elsewhere. The review coach then tells the student
   the mark was rightly lost (S-23). Strings to add: `content-free-sat-ielts.md`, `content-ielts-form.md`.
4. **S-20 / W-02 · Medium · confirmed live and by script.** An exam made from a file can contain "Which statements are
   correct? I only / I and II …" with no statements shown. `src/modules/my-exams/contracts.ts:465`. Two sibling gaps in W-02,
   one more for match and order questions in W-03.
5. **B-08 · Medium.** Large ЭЕШ integer keys accept wrong answers (399561 to 399639 for 399600). `engine.ts:56-61`.
6. **A-01, A-02, A-03 · Medium.** A small PPTX can ask for about 4 GB of memory (`src/modules/documents/office.ts:48-63`, not
   run); no security headers at all, so any site can frame checkout or a sitting (confirmed); `GET /api/auth/list-sessions`
   returns IP address, browser and session token, which on a shared demo account is other visitors' data (confirmed live).
7. **B-07 · Medium.** An old sitting whose time ran out still blocks AI grading, the Writing Lab and the Speaking Lab.
8. **W-01 · Medium · read, not run.** A vocabulary scan or writing feedback that runs past the route's 180 seconds leaves
   its credits held for good: nothing ever releases a `HELD` charge. `src/modules/vocabulary/service.ts:431`,
   `src/modules/credits/service.ts:207-231`.
9. **S-21 · Medium · confirmed live.** The AI assistant's instructions name four exams, so it tells TOEFL, HSK and TOPIK
   students the site does not cover them and refuses to state the ЭЕШ format. `src/modules/workspace/chat-contract.ts:168`.
10. **S-01, S-04 · Medium.** `/programs` says 239 mocks (the homepage says 260) and never mentions TOEFL or TOPIK; the terms
    of use point to a contact address that is not on the page.
11. **S-30 · Medium for accessibility.** Grey helper text at 2.7:1 to 3.4:1 contrast across the Workspace.
12. **W-04, W-05 · Low · read, not run.** A lost reply to the first message of a new chat is charged again on «Дахин
    илгээх»; the dashboard's activity grid moves word reviews to the day each word was last reviewed, so earlier days empty.

## Fixed after the review (2026-12-05, owner: "fix only the proven problems, test first")

Only findings that had been reproduced (on the running site or by running the code) were fixed. Each has a test in
`tests/review-fixes.test.mjs` that was seen failing before the change. Not committed.

| Finding | What changed | Checked again |
| --- | --- | --- |
| B-02 | The maths matcher reads Cyrillic х, у, а, с, е, о, р, к as their Latin look-alikes | Live: "(3х-10)/(х-4)" on `eesh-math-2026-m1` now scores 1/1 |
| B-01 | A late answer to a windowed TOEFL Listening question keeps its saved value; the rest of the save is stored (`dropLateWindowAnswers`, `service.ts`) | Unit test only, not in a browser |
| B-03 | A curly apostrophe is read as a straight one in typed text answers | Unit test |
| B-04, S-10 | For a key written in figures, the same number in words is right ("eighty five", "nine fifteen", "fifty per cent") | Live: free IELTS mock items 4 and 6 now score |
| B-08 | A whole-number answer for a whole-number key must be that number | Unit test |
| B-06 (Pro progress half) | «Ахиц» uses the sitting's own mark instead of grading again | Unit test |
| S-20, W-02 (statements) | A question whose options name statements its prompt does not list is dropped | Unit test, `my_exams` browser suite |
| S-21 | The assistant's instructions name all seven exams and the five ЭЕШ subjects | Unit test; no new AI call was made |
| S-01 | `/programs` shows the homepage's total and links TOEFL and TOPIK | Live: 260, TOEFL 9, TOPIK 12 |
| S-02 | The homepage counts the Reading Lab texts | Live: 15 |
| A-02 | Framing, sniffing, referrer and permissions headers on every response (`next.config.ts`); no script policy yet | Live: headers present on a page and an API route |

Left as they were, on purpose:

- **Need the owner's decision:** A-03 (its file is claimed by another agent on the work board), S-04 (the contact address to print), S-30
  (grey text contrast: a palette choice), "rain coat" for "raincoat" (S-10: a marking choice; it still scores 0), S-03 (the
  lines belong to the unmerged Edulab rename branch).
- **Not reproduced by running, so not touched:** A-01, B-05, B-07, B-09 to B-13, the practice half of B-06, W-01, W-04, W-05,
  W-03 and the two other W-02 gaps (shown only with hand-made input, never seen from the model).
- **Low and content items:** none changed.

Sittings finished before the fix keep the marks they were given (verdicts are frozen with the sitting).

## Second round (2026-12-07, owner: "fix them then commit and rebuild on 3001")

The items still open after 2026-12-05. A code finding was changed only after it was reproduced (a unit test seen failing,
or a script against the running site or the local database); a content note only after its text was read in the source.
Done by Claude Code (Fable 5.2); the grammar handbook notes by a helper agent of the same session, spot-checked.

| Finding | What changed | Proof |
| --- | --- | --- |
| B-06 | A letter-bank answer used twice in one group is wrong the second time in practice too | unit test, red first |
| B-09 | The AI-grading day-limit message names tomorrow and «Дахин оролдох» | unit test, red first |
| B-10 | A second timed mock is refused on the server while one is open (409 with a link to the open one) | `exams_smoke.py` on a build: the second mock gets 409 and both start pages show the link (the same lines on the old 3001 started a second sitting) |
| B-12 | The HSK pass-mark note says what the 60 % refers to | unit test, red first |
| B-13, W-05 | JLPT doc corrected; dashboard lists newest first; the doc says what the daily counts are | read only |
| B-14 | A SAT fraction key takes its truncated decimal that ends in zero (0.470 for 8/17); 0.47 stays wrong | unit test, red first |
| S-08 | A wrong current password and a too-short new one get their own Mongolian messages | `profile_smoke.py` on a build |
| S-11 | ЭЕШ maths takes «х=4», «18 см» and «7 1/6» for a bare-number key | unit test, red first |
| S-12 | A reload of a sitting returns to the same question | `exams_smoke.py` on a build: «Question 3 of 27» is still shown after a reload |
| S-22 | A second AI request while one runs is told to wait; only a used-up day says the limit is reached | unit test, red first |
| S-30 | Workspace grey and green text pass 4.5:1 on their backgrounds (measured: 2.9 → 5.0 and 4.4 → 4.8 on the page colour) | computed, not judged by eye |
| S-33 | `/programs` and the book pages (grammar handbook, library, SAT Workshop) no longer jump from h1 to h3 | rendered heading order read before (h1 → h3 on both pages) and after on a build |
| S-40, S-41 | Dead link removed from `docs/README.md`; eight lint warnings cleared | `eslint`, clean |
| S-03, S-06, S-09, S-13 | Seven exams named in the description and on Register, «Lexlab-ийн бүртгэл» copy, polite step copy, score ring prints %, empty Speaking box says so, admin title wraps | read only |
| W-01 | Credits held by a request that died are refunded on the user's next request (holds older than 10 minutes) | script on the local ledger: 90 before, 95 after; a fresh hold untouched |
| W-03 | A match or order question written out without its items is dropped, not shown empty | unit test, red first |
| W-04 | «Дахин илгээх» on a lost first reply looks for the thread first, so one message makes one thread | read only, not run against a provider |
| A-01 | A PPTX is refused by its declared sizes before it is unpacked | unit test, red first; 0.41 MB file: +377 MB before, +0 after |
| A-05 | The sign-in throttle takes its slot in one statement | 50 parallel wrong-password sign-ins for one address: 50 reached the password check on the old build, 10 on the new one (40 refused with 429) |
| A-07 | A demo account can never be an admin where demo sign-in is offered | unit test, red first |

Content, each read against its source first (`tests/review-fixes.test.mjs` unless said):

- **HSK:** eight explanations that named a word the 3.0 text no longer has (watermelon, mutton, waiter, pencil); the «нэг нь
  илүү» instruction; free HSK 1 item 6, whose picture showed a woman for «爸爸在做饭». No recording changed.
- **ЭЕШ:** 30 physics papers take the usual spellings of the Lorentz-force direction («төв рүү чиглэнэ» scored 0); «1π»
  in two maths papers and one physics explanation; chemistry 2026-1 item 39's explanation; free biology 2.2d, which printed
  the answer of 2.2b.
- **SAT:** US spelling in the three banks and the free mock (113 words, nine figure titles).
- **IELTS Academic 03 Listening:** the spelt-out postcode and telephone number in any grouping; «impacts», «effect».
- **Grammar handbook:** 46 notes in 14 chapters: typos and two wrong explanations, and rule, table or tip examples that
  repeated a practice item's key word for word (the example was changed, the item kept; three practice-against-practice
  repeats were rewritten). `tests/english-grammar.test.mjs` passes.

Read and found sound, so not changed: S-10 «rain coat» (the item takes ONE WORD; «nine fifteen» and «eighty five» have
been accepted since v0.8.6), IELTS Academic 03 item 10 («50 %» and «fifty per cent» were already accepted), S-31, the
«a___ outline» stem (the TOEFL Complete the Words format, eleven items use it), B-07 and B-11 (fixed earlier).

**Behaviour change to know about (B-10):** a student can have one timed sitting open. Starting another mock answers with
a link to the open one, where «Зогсоох» ends it; a sitting whose time has run out does not block. Five browser suites that
opened several sittings on one account were adapted: they stop the open sitting first, or expect the 409 with the link
(the paywall check runs before it, so that answer also shows the plan opened the mock).

Checks run: `npm run check` (lint, types, 688 unit tests) and the browser suites browser, accounts, exams, exam_practice,
my_exams, profile, demo_accounts, additional_exams, free_mocks, entrance_mocks, eesh_workshop, hsk, admin, publishing,
payments, subscriptions, jlpt, toefl, topik, vocabulary, writing_lab, writing_expert, theme, homepage_polish, sat_workshop.

Left, with the reason:

- **A-03** (session list endpoint): `src/lib/auth.ts` is in another agent's open claim on the work board.
- **B-05** (a save that arrives just after a stage's deadline): any allowance touches the timer rule; the owner's decision.
- **S-04** (contact address) and **S-05** (manifest, sharing tags): wait for the address and the brand work.
- **S-07**, **S-14**, **S-32**, **B-15**: verified e-mail, the language of explanations, 304 style rules under 12 px and a
  documented owner choice. None is a defect that a test can show.
- **S-24** (question cap for a short own text) changes what a Reading Lab practice costs; **S-23**, **S-25** were seen once
  from the real provider and cannot be reproduced without calling it.
- **A-04**: cannot be raced on the one-connection local database.
- **Wording and level notes** (JLPT N5/N4 stems, TOPIK I options that give themselves away, above-level words, thin
  explanations of IELTS Listening and TOEFL Build a Sentence, the remaining grammar repeats the helper found): every key is
  right and one answer is defensible; these are editorial work, not errors.

## Content verdict

About 1,800 questions were answered with the key covered and then compared: all five free ЭЕШ papers, the free SAT, IELTS,
JLPT N5, JLPT N4 and HSK 1 mocks, four full ЭЕШ papers, SAT Full Mock 01, IELTS Academic 03, TOEFL 01, TOPIK I 01, JLPT
N4 01, HSK 2 01 and the grammar handbook. **No wrong key was found.** What needs work, most useful first:

- **Accepted answers for typed gaps** (IELTS Listening above all): digits against words, hyphen against space, plural,
  article. Exact strings per question are in the IELTS files.
- **Explanations.** IELTS recorded Listening: all 40 say only "Answer: key". TOEFL Build a Sentence: only "Grammar focus: X".
  ЭЕШ papers: several shared or one-line explanations, one that contradicts its table (chemistry 2026 c1 Q39), leftover
  "1π" in maths 2025 m1 Q18. English-only explanations for JLPT N5 and HSK 1 beginners (S-14).
- **SAT Full Mock 01.** British spelling in about 30 items (organised, colour, metres); Math Module 1 and the "higher"
  module are easier than the real test; the lower Math module repeats first-module items closely; no table or graph item
  in Reading and Writing; key 8/17 does not accept 0.470 (B-14).
- **HSK 2 Mock 01.** Item 13: the dialogue only says 水果 (fruit), yet the key is the watermelon picture. Item 21: the
  explanation says "mutton" for 肉. The writing instruction says one component is spare, but none is.
- **TOPIK I Mock 01.** Words above level in six items, the answer given away in items 1 and 2, two topics used twice.
- **Free mocks.** HSK 1 free Q6 says 爸爸 where the picture shows a woman. ЭЕШ biology free 2.2d prints the answer to 2.2b.
  Free JLPT has a few items above level.
- **Grammar handbook.** Exercises that repeat a rule's example word for word, a few rules stated too absolutely, one wrong
  explanation (`sentence.ts` c4), a gap rendered as "a___ outline", a few Mongolian typos.

## Passes

| # | Pass | What was done | Result |
| --- | --- | --- | --- |
| 1 | Automated checks | `npm run check` on the main checkout | Passed: lint (8 warnings, S-41), typecheck, unit 619/619 |
| 2 | Public pages | Every public page at 1440, 390 and 320 px, light and dark | No console error, overflow or broken image; S-01 to S-06 |
| 3 | Signed-in crawl | Free, seven plan accounts and admin: about 790 pages at 1440 px, about 540 at 390 and 320 px | All 200, no console error; one overflow (S-09) |
| 4 | Exam flows | A real timed free SAT sitting; start, save, flag, reload, stop, finish and result page for all seven exams (admin skip) | S-10 to S-13; B-02 confirmed |
| 5 | Accounts and payments | Sign-up, sign-in errors, recovery pages, redirects, profile edits, checkout, simulated failed payment | S-07, S-08 |
| 6 | Live AI (DeepSeek) | 18 chat calls, review coach, practice assistant, IELTS Writing grade, Essay Studio full review, exam from a file, vocabulary import, Reading Lab from own text, JLPT reading text | S-20 to S-25 |
| 7 | Content | Eleven key-covered content reports | No wrong key; see "Content verdict" |
| 8 | Code reviews | Security and access; exam engine; Workspace features | A-01 to A-07, B-01 to B-15, W-01 to W-05 |
| 9 | Accessibility and performance | Contrast, headings, landmarks, labels, tab order, text size, load figures on 20 pages | S-30 to S-33; performance sound |
| 10 | Copy, brand, docs, and this folder | Brand and stale-count search, phone contact sheets, docs links; each finding re-read against the code | S-02, S-03, S-06, S-40; corrections below |

## Corrections made on re-check

- Withdrawn: "JLPT N4 Mock 01 has 28 vocabulary items against 35 in the real test, and four ★ items against five". The
  mock's counts are those of the paper since the December 2020 revision. Marked in `content-jlpt-hsk-paid.md`.
- Withdrawn: "the SAT result shows only six skills, perhaps cut by mistake". It lists the six weakest domains on purpose
  (`src/modules/workspace/review.tsx:124`).
- Narrowed: the assistant's instructions say "Education's Workspace" only in the main checkout; the reviewed build says
  Edulab. The missing exams (S-21) are in both.
- Dropped for lack of evidence: "`PROJECT.md` and `product-surface.md` carry old mock counts".
- Confirmed again at the cited lines: B-02, B-03, B-06, B-07, B-08, B-11, A-01, A-03, A-04, A-05, W-01, W-02, W-04,
  W-05, S-01 to S-04, S-13, S-20 to S-22, and seven spot checks in the content files (HSK 2 items 13 and 21 and the writing instruction, IELTS 03
  Listening keys 6, 10, 33, 37, SAT British spelling, ЭЕШ biology 2.2d, HSK 1 free Q6).

## Not verified

- B-01 in a browser (it needs a TOEFL Listening sitting run to a window's end), A-01 with a real file, W-01 on Vercel.
- Anything on the hosted site: the review stayed on localhost.
- Anthropic and DeepInfra features (Essay Studio expert review, Speaking Lab, speaking and audio grading): only DeepSeek
  spending was approved.
- The practice-during-a-sitting block: this machine's `.env.local` switches it off (`DEV_PRACTICE_DURING_MOCK=true`).
- Listening audio by ear. Recordings were not played; scripts and keys were read.
- Content outside the list above: the other 190 ЭЕШ papers, SAT 02 to 09, IELTS 01, 02 and 04 to 12, TOEFL 02 to 09,
  TOPIK I 02 to 06 and TOPIK II, JLPT and HSK mocks other than the two read, the Workshop tests, vocabulary decks and the
  Reading and Listening Lab samples. The key-free review of 2026-12-04 (operations history) covered the IELTS, JLPT, SAT,
  TOEFL and TOPIK mocks and lab tests; ЭЕШ and HSK were outside it.
- Dark-theme contrast by measurement (the script cannot read `color(srgb …)` values).

## Left on the machine

- Local database: accounts `review-<free|eesh|sat|ielts|toefl|jlpt|hsk|topik>-1205@example.invalid` with simulated plans,
  test sittings, one generated exam, one imported word list, one Reading Lab practice and one essay review. The seven plan
  accounts are local admins. They were left in place for the fix round.
- DeepSeek: the balance went from $0.67 to $0.66 (about one cent used of the $0.40 allowed).
- Scratch scripts and screenshots are in the session's temporary folder and go when the session is deleted.
