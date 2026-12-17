# Assessments: how every mock works

Part of the [project guide](../PROJECT.md). Each exam's own mocks, forms, audio and review notes are in its file:

| Exam | File |
| --- | --- |
| SAT | [exams/sat.md](./exams/sat.md) |
| IELTS Academic | [exams/ielts.md](./exams/ielts.md) |
| TOEFL iBT | [exams/toefl.md](./exams/toefl.md) |
| JLPT | [exams/jlpt.md](./exams/jlpt.md) |
| HSK | [exams/hsk.md](./exams/hsk.md) |
| TOPIK | [exams/topik.md](./exams/topik.md) |
| ЭЕШ | [exams/eesh.md](./exams/eesh.md) |
| Free half-length mocks | [exams/free-mocks.md](./exams/free-mocks.md) |

The sections below apply to every exam.

## SAT and IELTS hubs (owner 2026-11-19)

`/exams/sat` and `/exams/ielts` (`exams/collection.tsx`) use the same cards as the JLPT, HSK, TOEFL and TOPIK hubs: eyebrow,
"Full Mock NN", the IELTS reading passage titles as the theme line (forms 02–12), questions, timed minutes, sections, the
access label (`hubAccess`), practice progress (`practiceStats` of the practice form), «Танилцах / эхлэх» or «Шалгалтаа
үргэлжлүүлэх» for an open sitting, and the practice link when the mock is open to the student. Cards take as many columns as
fit at 290 px minimum (three at full width, two on a laptop, one on a phone); TOPIK's hub uses the same rule.

## AI grading of Writing and Speaking (owner request 2026-11-18)

Owner: "fully automated website", no teacher review. When an IELTS, TOEFL or TOPIK Ⅱ result (Review page) opens, it asks
`POST /api/mock-attempts/[id]/grade` (`{part: "writing"|"speaking"}`; same origin, own attempt with its access rule, finished,
no other open sitting) once per part; `GET` reads the saved grades. Included in the mock's price: no credits.
- Code: `src/modules/exams/ai-grading/` (`contracts.ts` pure: what is graded, prompts, reply checks, band maths;
  `service.ts`; `panel.tsx` on both results pages). Stored in `MockGrade` (migration `20261118180000_mock_grades`), one row per
  attempt and part with status, tries, the result JSON, model and tokens.
- IELTS Writing: each task to DeepSeek (thinking, JSON) on the four band descriptors, with the Task 1 data table; the task band
  is the criteria mean, Writing = (Task 1 + 2 × Task 2) / 3, IELTS rounding. Speaking: Parts 1–3 from the AI examiner's
  transcripts, else DeepInfra Whisper of the stage recording (WebM/MP4 as stored); four criteria, pronunciation estimated from
  the transcript and labelled so. TOEFL: email and discussion 0–5 (ETS rubric); interview answers 0–5 each; Listen and Repeat
  scored on the site by word edit distance against the sentence (no AI). Fewer than 5 written / 8 spoken words = 0 without a call.
- TOPIK Ⅱ 쓰기 51–54 (2026-12-08): writing only, each task on the TOPIK Writing Studio's marking (51–52 per gap 0–5 against the
  keyed answers, 53–54 content / structure / language, 30 and 50); the site clamps and adds the parts. An unanswered task is 0
  without a call. Detail in [topik](./exams/topik.md#writing-ai-grade-owner-request-2026-12-08-claude-code).
- The grade is scores and a short note only (owner 2026-11-18): criterion bands or 0–5 scores and one or two Mongolian sentences
  per task or part; no lists or corrections (older saved grades with them show only the note). The IELTS prompts tell the model
  not to name a band in the note (the site computes it; a test run's note said 6.5 beside Band 7).
- The page: until the first `GET` answers, the tiles say «Ачаалж байна…» (not "grading"); a graded part's band (TOEFL: score
  / 5) also replaces «Хяналт» on its Writing or Speaking section card above (`onBands`).
- Detailed reviews of IELTS essays (owner 2026-11-18): under the grade, each Writing task offers the Essay Studio's two reviews at
  the studio's price: "Бүрэн үнэлгээ" (DeepSeek, `writing-review` credits, 50+ words) and "Шинжээчийн үнэлгээ" (Claude, the
  plan's monthly reviews, 100+ words; free accounts see the plans link). `GET/POST /api/mock-attempts/[id]/essay-review`
  (`ai-grading/essay-review.ts`): own finished IELTS attempt, body `{questionId, kind}` only; the task (Task 1 as "report" with its
  data table, Task 2 as "essay") and the essay are read from the attempt snapshot, then `strongReview`/`expertReview` in
  `writing-lab/expert-service.ts` run the studio's checks, charge and save. The `EssayReview` row carries `attemptId` and
  `questionId` (migration `20261118190000_essay_review_mock`), so it lists on the results page (`essay-reviews.tsx`, report in a
  modal) and in the studio. TOEFL keeps the score only (the studio's examiner is IELTS-specific).
- Limits: 3 tries per part, a 6-minute lease, 16 parts per student per day (the free mock can be retaken); speaking waits up
  to 75 s for a recording still uploading. Checks: `tests/mock-grading.test.mjs`; `scripts/check.mjs` points DeepSeek at the
  suites' mock and sets `GRADING_TRANSCRIBE=off`, so suites never send recordings to DeepInfra.
- Open-sitting check and refusals (2026-12-05): grading, the Writing Lab and the Speaking Lab use the shared
  `activeTimedSitting` (it first settles a sitting left until its time ran out), not a raw `IN_PROGRESS` query: an
  abandoned mock used to refuse them (409 / 403) until something read it. The panel keeps a refusal that saved no grade
  (reason and «Дахин оролдох») instead of going back to the "grading…" spinner on its next read. Check: `exams_smoke.py`
  (`mock_fixture.mjs abandoned` moves a sitting three days back).
- First live run (2026-11-18, dev 3009, learner-style answers): IELTS Writing 6 (6.5 / 6), Speaking 6 in 38 s; TOEFL Writing
  4 / 4, Speaking 3.5 in 21 s. The credit-priced Speaking report after a mock (`speaking/report`) is unchanged.

## Admin skip and finish (owner request 2026-11-19)

Owner: "make admins can skip through parts during timed mock exam and can finish it to see result." The owner approved
this as the one exception to the no-timer-bypass rule. On an open sitting, admins see «Дараагийн хэсэг →» (not on the last
part) and «Дуусгаж дүн харах» beside «Шалгалтыг зогсоох» (in the sitting's top bar since 2026-12-17), each with
a confirm (`exams/admin-skip.tsx`). The attempt page passes `admin` from `isAdmin`; that only shows the buttons.
- `POST /api/mock-attempts/[id]/skip` (same origin, body `{mode:"stage"|"finish", revision, stageId, responses, flags}`)
  runs `skipMock`: `isAdmin` first (403 otherwise; hosted demo accounts never count), own sitting only, the usual 410 and
  access checks, then the page's answers for the current stage are saved with the autosave's validation and revision check.
  `skipStages` (engine) closes the stage now as if its time ran out (Module 2 routing from the answers, next stage with full
  time); "finish" closes every remaining stage. A stage whose time had already run out just expires and nothing is skipped.
- Each closed stage is kept in the sitting's `state.skipped` with its time, and one `skip-mock-stage` row goes to the admin
  audit (History tab: «Mock хэсэг алгассан (админ)»). The result (Review page) shows a small «Админ алгассан» tag; since 2026-11-28 (owner: remove texts) the closed parts are only in its tooltip.
- Skipped sittings are ordinary `SUBMITTED` results otherwise: they show in «Миний үр дүн», and IELTS/TOEFL mock grading
  runs as after any finish. Checks: `tests/admin-skip.test.mjs`; live QA 2026-11-19 on dev 3011 (non-admin 403, JLPT
  skip then finish, IELTS free finish, ЭЕШ finish-only, audit rows).

## One result page: the Review layout (owner request 2026-11-19)

Owner, on the plain JLPT result: "after finish the mock exams, result page should like the review"; scope picked: all mocks.
Every finished mock now opens `/workspace/review/[id]` (`workspace/review.tsx`): score ring, section bars, the programme's
panel, weak skills, question breakdown and the AI coach. The per-programme `results.tsx` files (JLPT, HSK, TOPIK, TOEFL, ЭЕШ)
and the runner's generic result block are gone.
- `/exams/attempts/[id]` redirects a finished sitting to the review page. A sitting that ends while open shows
  `exams/open-review.tsx`, which moves there at once, but waits while a speaking recording is uploading or failed (its
  download link stays on screen).
- `workspace/review-extras.tsx` holds each programme's details: HSK /200 practice score and pinyin toggle; TOPIK level with the
  AI writing grade (`MockGrades`, counted in the /300 total; «Бичих» filter); TOEFL modules, Build a Sentence, `MockGrades`, notes and
  recordings; IELTS `MockGrades`, recordings and the Speaking Lab card when the Lab is on; SAT notes. HSK and TOPIK questions
  keep their printed layout (`HskQuestion`, `TopikQuestion`, Writing grid with model answer and rubric).
- Weak skills link to that section's practice for JLPT/HSK/TOPIK. «Админ алгассан» and the JSON download moved here.
- Backup and restore script: `artifacts/design-backups/design-backup-2026-11-19-results/`.

## Answer-sheet sittings and study-split practice (owner request 2026-11-19)

Owner: "change other exams design and layout also, and practice mode". Picks from wireframes: answer-sheet sidebar for the
SAT, IELTS, TOEFL, HSK and TOPIK sittings (as JLPT), study split for practice in every programme including JLPT, ЭЕШ unchanged.
- Sitting (replaced on 2026-12-17 by the list sitting, below): `exams/sheet.tsx` (`SheetSitting`, `sheet.css`). The runner passes a `chrome` (title, stage list, directions,
  clock, save status, stop/admin skip buttons); SAT/IELTS render it in the runner, HSK/TOPIK/TOEFL sections render it
  themselves. Left: stage heading and page. Right, sticky: clock, save state, Pinyin (HSK), stages, numbered answer sheet per
  part/task (HSK parts, TOEFL Reading tasks, TOPIK one 답안지 row, SAT/IELTS the stage) that jumps to a question; Listening
  sheets only show progress where the page follows the recording (IELTS, TOEFL); calculator, directions, stop. Under
  1100 px it is a sticky top bar whose sheet opens on demand; the admin skip buttons (`chrome.admin`) then move into that bar,
  and a confirm opened from the sheet keeps it visible. The old toolbar, meta row, question map, footer, HSK part tabs,
  TOPIK side sheet and TOEFL page tabs are gone.
- Practice (`exam-practice/workspace.tsx`, `practice.css`; `eesh-*` keep the old layout): left rail with form, score, save
  state, parts with progress bars, filter, answer grid with legend, retry-wrong, ふりがな/Pinyin, calculator, links and the
  keyboard hints; right the question card with the answer, explanation, transcript and retry under it, and one action bar
  at its foot (check, AI help, ← / →). Until 2026-11-24 the check had a third column; the owner found the three columns'
  heights "so weird", so the rail and the question column now end on one line. From 901 px wide and 600 px tall that line
  is the taller of the two contents, but no taller than the screen under the Workspace bar (`--study-h`); the shorter side
  stretches to it. On 2026-11-25 the owner found tall screens mostly blank when both columns filled the whole screen
  ("what are those?"), so they no longer do. A longer card or a passage beside it scrolls in its own pane with the action
  bar kept in view, and the result scrolls into view after the check. The question pane shrinks to the room under the
  heading but not below 480 px; if the blocks above it (scratchpad, calculator) leave less, the column scrolls as a whole
  (`overflow-y:auto`, a fallback). Writing (`.is-essay`, TOPIK 53/54) lets the answer box take the card's spare height. A
  passage sits beside the card when the split is 1090 px wide or more (`@container study`), else above it, and then the
  column follows its content with the rail sticky. Under 900 px everything stacks and follows its content. IELTS Listening
  and the AI examiner use rail + main only; IELTS Listening's Part 1–4 list is in the rail («Listening parts»,
  `ListeningPartNav` in `listening-view.tsx`) since 2026-11-28, not a column of its own. TOEFL's rail groups its 55
  sections by module (`section-groups.tsx`): one row per module, the current module open with its tasks, a task with several
  sets shown as numbered chips. Measured on 3001 at 1767×1300, 1440, 1280, 1024 and 390 px (JLPT, IELTS
  Reading and Writing, SAT R&W and Math, TOPIK writing).
- Backup and restore script: `artifacts/design-backups/design-backup-2026-11-19-sheet/`.
- Recordings start from the element's own state (2026-12-05). A page that arrives with its audio element already in
  it (a sitting or practice page opened in a new tab, a restored tab, a phone that reloaded the page) can have the
  recording's metadata before React listens for `loadedmetadata`, so nothing started it: the Listening recording stayed
  silent with no reconnect button while the clock ran (`LockedListeningPlayer`: IELTS, JLPT, HSK, TOPIK; `ClipPlayer`:
  TOEFL), and practice showed 0:00 / 0:00 or played a question's slice from the track's start (`PracticePlayer`). Each
  player now also starts from `readyState` in an effect; a refused autoplay still shows its button. A plain refresh in
  the same tab usually won the race, which is why it had passed. Checks: `exams_smoke.py` and `jlpt_smoke.py` open a
  new tab, `toefl_smoke.py` a new tab on a slowed CPU during a long clip (`mock_fixture.mjs elapsed` places the stage).
- Sticky passages (2026-11-28): a TOEFL Reading text (`.toefl-split>.toefl-text`, from 901 px) and a SAT/IELTS passage
  (`.sheet-main … .exam-passage`, sheet column 821 px or wider) stay under the Workspace bar while a long question list
  scrolls, as JLPT's passage and ЭЕШ's already did. HSK and TOPIK print their text above the items, so nothing changed there.

## Hubs, briefings and the start panel (owner request 2026-11-28)

- Hubs: no intro paragraph or format line on the SAT, IELTS, JLPT, HSK, TOEFL and TOPIK hubs (TOEFL keeps one fine-print
  trademark line). HSK 1 and HSK 2 are tabs (`/exams/hsk?level=2`), as JLPT's N5/N4; the free mock is on the HSK 1 tab and an
  HSK 2 briefing links back to its tab.
- Briefings: JLPT has no «Богино, төвлөрсөн дадлага» block; JLPT, HSK, TOPIK and TOEFL have no structure list («Бүтэц») or
  grey listening/routing note. Their rail is `.exam-start-rail` (facts line, open-sitting button, start panel).
- Start panel (`start-client.tsx`, `briefing.css`): one column of numbered checks (headphones, microphone for IELTS/TOEFL,
  the IELTS AI examiner, the rules) that each turn into ✓, then one full-width start button. Class names the suites use
  (`.equipment-check input`, `.exam-agreement input`) and the button text are unchanged.
- Backup and restore script: `artifacts/design-backups/design-backup-2026-11-28-exams/`.

## Answers held on the device (owner request 2026-12-06)

Owner: "do 1,2,8", item 8: keep answers safe when the connection drops. Both sitting pages (`exams/runner.tsx`, ЭЕШ
`entrance/session.tsx`) already save every change at once and retry; now the current stage's answers and flags are also
written to this browser's `localStorage` on every change (`exams/local-draft.ts`, key `education-exam-held:<attempt id>`)
and removed as soon as a save is confirmed, the stage closes, or the student stops the sitting. So a reload, a crashed tab,
a closed laptop lid or an expired sign-in no longer loses what was typed since the last successful save.
- **Opening a sitting** (`resumeHeld`): held answers for the stage that is still open go back on the page and are sent at
  once; a small line says «N хариуг энэ төхөөрөмжөөс сэргээлээ» (`exams/held-notice.tsx`). If another tab or device has saved
  since (the revision moved on), a held answer only fills a question that is still blank there.
- **The stage closed before they were sent** (the page was open without a connection, or is opened again later): nothing
  is sent. The page says «Цаг дуусахаас өмнө хадгалагдаж амжаагүй N хариу тооцогдсонгүй» and offers them as a download
  («Хариугаа татах ↓», `unsentAnswers`); they stay on the device until that line is closed, and a finished sitting's result
  page waits for it. Before, the same sentence was shown with nothing to download, and ЭЕШ showed nothing. An ЭЕШ paper
  opened again after it finished just drops them (its result page opens at once).
- Entries older than 24 hours or damaged are dropped; a browser that refuses storage changes nothing else.
- **Nothing on the server changed.** The device copy is only resent through the ordinary save, with the same validation,
  revision check, stage deadline and TOEFL Listening answer windows. It is not a timer bypass and cannot become one.
- **Pacing near a close** (`closesInMs`, `savePace`): when the stage, or the window of an unsent TOEFL Listening answer, closes
  in under 30 s, a stalled save is given up after 6 s instead of 15 s and retried after 0.3 s (0.1 s in the last 5 s) instead
  of 1.5 s. This is the page-side answer to the answers lost in the 2026-12-05 live sittings; the server still refuses a
  windowed answer that arrives more than 5 s after its window (`exams/window-grace.ts`).
- Checks: `tests/local-draft.test.mjs`; `tests/exams_smoke.py` (SAT) and `tests/entrance_mocks_smoke.py` (ЭЕШ) block saves,
  answer, reload, and expect the answer back on the page and then on the server.

## Stopping an open mock (owner request 2026-11-18)

Owner: "all timed ongoing mocks, users can force end the mocks, forced end mocks will not save in reviews. Can be force end
during exams or in reviews page." Every timed programme (SAT, IELTS, TOEFL, JLPT, HSK, TOPIK, ЭЕШ, free mocks) offers
«Шалгалтыг зогсоох» in the exam screen's status line (`runner.tsx`; ЭЕШ in `entrance/session.tsx`), and `/workspace/review`
offers «Зогсоох» beside each open sitting (beside the link, not in it). Both open one confirm modal (`exams/end-mock.tsx`).
- `POST /api/mock-attempts/[id]/end` (same origin, signed-in owner) runs `endMock` in `exams/service.ts`: under the revision
  check, an open sitting becomes `status "ABANDONED"` with `activeKey` cleared, and its recordings and grades are deleted. A
  sitting whose last deadline has already passed is saved as finished instead (`SUBMITTED`; the page opens its result), and a
  finished one is never touched. Picks and purchases are not refunded: access is per plan month or 7 days, not per sitting, so a
  new start is simply a fresh sitting with full time.
- `accessMock` and `ownMock` (the only by-id readers: pages, saves, audio, recordings, grading, essay reviews, tutor, chat, mobile
  review) refuse a stopped sitting with 410. The exam and review pages redirect to `/workspace/review?ended=1`, which says nothing
  was kept; an exam left open in another tab leaves on its next save or poll. Lists already filter `SUBMITTED`/`IN_PROGRESS`, so a
  stopped sitting never shows in results, counts or the open list. Admin «Оролдлого» shows it as «Зогсоосон» with its own filter.
- Rule texts in the briefings and the exam detail page say a section cannot end early but the mock can be stopped unsaved.
- Checks: `tests/end-mock.test.mjs`; live QA 2026-11-18 on dev 3011 (list, modal, exam screen, ЭЕШ, other-tab stop, stopped
  URLs, no-Origin 403, dark, 320 px).

## Second round of the 2026-12-05 review (2026-12-07)

- **One timed sitting at a time, on the server.** `startMock` refuses a second mock while another timed sitting is open
  (`openSitting`, the rule of `activeTimedSitting`): 409 with `open`, the open sitting's address, and both start pages show
  «Нээлттэй шалгалт руу очих». Starting the same mock again still returns its open sitting. Before, only the page hid the
  button, so a second tab ran two clocks.
- **A reload keeps the question.** The runner stores the stage and question index per sitting in `sessionStorage`
  (`education-exam-place:<id>`) and returns there when the stage is the same. Nothing about answers or time is stored.
- **Marking.** A bare-number maths key takes «х=4», «18 см» and «7 1/6» (`bareNumber`: a leading variable, a trailing unit,
  a mixed number); a letter-bank answer used twice in one group is wrong the second time in practice too
  (`repeatedLetter`, shared by the timed and practice graders).
- **AI grading:** the message after the day's limit names tomorrow and the «Дахин оролдох» button.

## Sitting layout previews (owner request 2026-12-16)

Owner: "Make an 5 different design and layout of exam taking". Five structurally different sitting layouts, built as
previews to choose from. The owner kept 1 and 5 ("1, 5 are good, but i want to preview all exams"), so those two also
open real mocks of every exam (below).

- **Where.** `/exam-layouts` is the gallery (a wireframe card per layout); `/exam-layouts/1`–`5` open a layout, `?s=math`
  switches to the Math sample. Both pages call `notFound()` when `VERCEL` is set, so they exist only on local servers. They
  sit outside the proxy matcher and need no sign-in. Nothing is saved: answers, flags and the clock live in the page.
- **Content.** `src/modules/exam-layouts/sample.ts` holds original sample items (a Reading passage with five questions,
  five short texts, six Math items with two typed answers), not mock content or keys.
- **Layouts.** 1 Бүхээг: top bar, passage | draggable divider | question, bottom bar with a question map and a review
  screen (Bluebook, Pearson VUE). 2 Хэсгийн мөр: part band, two scrolling panes with every question of the part, footer
  listing all parts (IELTS on computer). 3 Нэг асуулт: one centred question, folding passage, keyboard first (A–D, Enter,
  F, G) and a full-screen map. 4 Товхимол: one scrolling paper with a sticky bubble row showing chosen letters. 5 Жагсаалт:
  filterable question list beside a detail pane, J/K/F keys. Shared parts: `parts.tsx` (choices, strike-out, highlighter,
  preview switcher), state in `use-sitting.ts`, styles prefixed `xb-`, `xs-`, `xf-`, `xk-`, `xi-` beside `exam-layouts.css`.
- **Real mocks in 1 and 5.** `/exam-layouts/1|5/<mock>?stage=N` (local only, same `VERCEL` 404) renders one stage of a
  real mock inside layout 1 or 5. The mocks are listed in `src/modules/exam-layouts/real/catalog.ts` (SAT, IELTS
  Academic, TOEFL, five ЭЕШ subjects, JLPT N5/N4, HSK 1/2, TOPIK Ⅰ/Ⅱ); `load.ts` builds the answer-free stage the way
  `service.ts` `publicMock` does. The stage pages are the real ones: HSK, TOPIK and TOEFL sections render as they do in a
  sitting; SAT/IELTS, JLPT and ЭЕШ use small ports in `real/pages.tsx` (ЭЕШ reuses the exported `SinglePage` and
  `GroupPage` from `entrance/session.tsx`). The frames (`real/frames.tsx`) take over through `SittingFrame`, a context
  in `sheet.tsx`: when it is set, `SheetSitting` hands its props to the frame; the sitting never sets it, so it renders
  as before. The frames hide the pages' own Previous/Next rows and move with their own bars (layout 5: J/K/F keys).
  Answers, flags and the clock live in the page; recordings do not play (the audio routes serve a real attempt only) and
  the microphone is not used.
- **Applied.** Layout 5 became every timed sitting on 2026-12-17 (next section). Its preview now renders the real sitting
  (`real/frames.tsx` keeps only layout 1's booth frame; JLPT uses the real `JlptSection`, so its port in `pages.tsx` is gone).

## List sitting for every timed exam (owner request 2026-12-17)

Owner: "apply layout 5". SAT, IELTS, TOEFL, HSK, TOPIK, JLPT and ЭЕШ sittings all use layout 5 «Жагсаалт».
- **Code.** `exams/sheet.tsx` (`SheetSitting` → `ListSitting`, `PassageCard`) and `sheet.css` (`sit-` prefix). The runner
  wraps every stage in `SittingRows` (rows from `sheetRows`: skill, a plain line of the prompt, the chosen answer) and
  passes the same `chrome` as before; ЭЕШ (`entrance/session.tsx`) does the same, and JLPT's `section.tsx` now renders
  `SheetSitting` like HSK, TOPIK and TOEFL. Saving, timers, polling and audio are unchanged.
- **Screen.** It fills the window under the Workspace bar and only the list and the page scroll. Top bar: exam and stage,
  the parts (only the current one, as «N / total», when a paper has more than five or the bar is narrow), save state,
  ふりがな/Pinyin, admin skip, stop, clock. Left: the question list (Бүгд / Хариулаагүй / Тэмдэгтэй filters, one group per
  part or 問題, each row: number, skill, a line of the prompt, ⚑, the chosen answer). Right: a breadcrumb with the tools
  (calculator, «Заавар»), the stage page, and a bar with «Тэмдэглэх» (F), «Өмнөх» (K), «Дараах» (J). Reading texts sit in a
  folding card above their questions. The pages' own Previous/Next rows are hidden.
- **Keys.** J/K/F act only when the list can (no typing field focused, no dialog open); the pages' arrows, A–E/1–5 and F
  keep working. Listening that follows the recording (IELTS, TOEFL) shows the list without jumps or the bottom bar.
- **Whole window.** The Workspace rail, phone top bar and inbox are not shown during a sitting (owner: "Make sure that
  left sidebar will not show during exam"; [workspace](./workspace.md)), so the sitting starts at the window's corner.
- **Widths.** Container queries on `.sit`: up to 1100 px the list narrows and only the current part shows; up to 900 px
  one pane at a time («☰ Жагсаалт» opens the list, a row goes back to the page); up to 600 px the top bar takes two rows.
  Two-column pages (IELTS Listening parts, TOEFL splits) stack by the page pane's own width (`sitpage` container).
- **Removed.** The answer-sheet column (`.exam-sheet*`), JLPT's `.jlpt-sheet*` sidebar and ЭЕШ's slide-over sheet and
  page bar (`.eesh-sit*`, `.eesh-sheet*`, `.eesh-page-nav`). Browser tests now look for `.sit-*`.
- **Restore.** `artifacts/design-backups/design-backup-2026-12-17-list-sitting/restore.ps1` copies back the committed
  versions of every file the change touched, tests included.

## Sitting start and leaving the window (owner request 2026-12-17)

Owner: "Add 30 Second timer before exam begins with start now button … Also make whole screen pause with resume button
if user goes to other page tab or desktop apps or something." Then: "prevent students accidently exit the exam clicking
back button or refresh the page, so it asks confirmation". Code: `exams/sitting-cover.tsx` and `.module.css`,
`exams/back-guard.tsx`.
- **Countdown.** The start button of a new sitting (`ExamStart`, ЭЕШ `EntranceStart`) opens a full-window countdown
  (`StartCountdown`, 30 s dial, «Одоо эхлэх», «Болих», Escape cancels). The sitting is created only at «Одоо эхлэх» or at
  zero, by the same `POST /api/mock-attempts`, so the server's clock starts then and the 30 seconds take no exam time. A
  mock with a sitting open (`resume`, from the briefing's `activeAttemptId`) goes straight back: its clock is running.
  The add-word key and its forced tip show on the countdown where the sitting will have them.
- **Leaving.** `SittingPause` in `ListSitting` covers the sitting when the tab is hidden, the window loses focus (blur,
  and a 1-second `document.hasFocus()` check for focus that left from the Desmos frame), until «Үргэлжлүүлэх». It is a
  screen cover only: the sitting's clock is the server's and keeps running (AGENTS.md: no timer bypasses), so the cover
  shows it. No key reaches the sitting while it is up. Focus inside the page's own frame is not leaving.
- **Leaving by accident.** `SittingLeaveGuard` (rendered by `ExamRunner` and the ЭЕШ `EntranceSession` while the sitting
  runs, not by the `/exam-layouts` previews) asks «Шалгалтаас гарах уу?» with the running clock before Back or Forward
  (buttons, Alt+arrows, mouse side buttons, a phone's back gesture) or a same-tab link leaves, and «Хуудсыг дахин ачаалах
  уу?» on F5 / Ctrl+R. «Шалгалтад үлдэх» and Escape stay; «Гарах» / «Дахин ачаалах» go without a second question. Back is
  caught after the browser moved: listeners on `window` run in the order they were added and the App Router unmounts
  the page inside its own `popstate` listener, so `back-guard.tsx` adds the first listener when the root layout loads
  (`BackGuardRoot`); the guard stops the router's listener and steps back to the sitting's entry (direction from the
  Navigation API where there is one, else taken as Back). The browser's reload button, closing the tab and a typed
  address cannot show a page dialog: the runners' `beforeunload` now asks the browser's question whenever the sitting
  runs (before, only with unsent answers or in Speaking). Leaving changes nothing on the server.
- **Tests.** `tests/sitting_start_smoke.py` (core group) and `tests/sitting-cover.test.mjs`; the six suites that start
  sittings press «Одоо эхлэх». Playwright accepts a `beforeunload` question by itself when a page has no dialog handler,
  so suites that leave a running sitting by `page.goto` still pass; a handler that dismisses it would block them. Restore: `artifacts/design-backups/design-backup-2026-12-17-word-key/restore.ps1`.
