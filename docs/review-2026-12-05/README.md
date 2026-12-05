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
