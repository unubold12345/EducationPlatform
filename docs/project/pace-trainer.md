# Цагийн менежмент (time-management trainer)

Part of the [project guide](../PROJECT.md). Owner requests 2026-11-24: "add time management workshop for other exams", then
"make time management can select section from mock exams and can do it, without making randomize fixed 5, 10 questions".
One trainer for SAT, IELTS, TOEFL, JLPT, HSK and TOPIK replaces the SAT-only pacing trainer (random 5, 10 or a module).
Later that day the ЭЕШ subjects joined ("for eysh's time management make it like other exams"), replacing their ten-question
set, and leaving a run was made to return to the trainer ("its directing to workshop page").
Code: `src/modules/pace/` (`catalog.ts` client-safe names and maths, `service.ts` server, `trainer.tsx`, `question.tsx`).

## Pages and tiles

- `/labs/pace/<exam>` (`src/app/labs/pace/[exam]/page.tsx`), inside the Workspace under the Workshop tab, a sign-in return
  path. A guest sees a sign-in link. JLPT, HSK and TOPIK pass `studyGate` first (the exam's Ази хэл plan), like their other
  workshops. The page stays open during a timed sitting (owner 2026-12-15).
- Tiles «Цагийн менежмент» in every one of the six Workshop tabs (SAT from `sat-workshop/catalog.ts`, IELTS and TOEFL in
  `workspace/workshop/page.tsx`, JLPT/HSK/TOPIK in `language-decks/workshop.tsx`); copy per exam in `PACE_COPY`.
- The page head is eyebrow and title only, and the picker card has no hint lines (owner 2026-12-08: the lead, the clock
  rules and the "not saved" line were removed as hint text; ЭЕШ too).
- `/labs/sat-pace` now redirects to `/labs/pace/sat`; `GET /api/labs/sat-pace` was removed.
- ЭЕШ: `/labs/eesh/<subject>/pace` (`src/app/labs/eesh/[subject]/pace/page.tsx`) in the ЭЕШ Workshop frame, key
  `eesh-<subject>` (`PaceEeshKey`, `PACE_EESH`; `isPaceKey` for the API, `pacePath`, `eeshSubjectOf`). Its papers are the
  free paper, then every year newest first (`paceCatalog`), each one section «Бүтэн тест · I, II хэсэг» on the paper's
  printed time. Access is the ЭЕШ plan's (`hubAccess(..., "entrance")`); labels are Mongolian (English papers say Task),
  maths and physics render through MathText / MathFormula, and figures are framed as in the drill.

## How a run works

- **Pick.** Every mock of the exam (`paceCatalog`) with its sections, grouped by level for the Asian exams and by year for
  ЭЕШ (`paceGroups`). A
  section is a timed questions or writing stage; an adaptive stage (SAT Module 2) is offered per route («Хөнгөн» /
  «Хүнд хувилбар», `id:lower|higher`) with that route's time. Listening (paced by the recording), its check stage and
  speaking are not offered. Locked mocks show their price and link to the briefing; a mock the plan includes has no tag (no «Багцад» since 2026-11-25). The list is display only.
- **Run.** The whole section in the mock's order, with its parts and passages, one question at a time, «← Өмнөх» / «Дараах →»
  and a question map with ⚑ flags (going back is allowed, as in the real section). The card shows the section clock, the time
  on this question against its target and how far ahead or behind the schedule the student is (`paceLead`). The clock runs
  in the browser: a study aid, not a server deadline. At zero the student finishes or goes on in overtime; answers given
  after zero are reported apart. Leaving mid-run asks first (`beforeunload`). Since 2026-11-28 (owner) the clock bar stays at
  the top of the page instead of following the scroll, and the question map shows every number with no inner scroll box (the
  current question's ring was cut off).
- **Targets** (`paceTargets`): a prompt that says "spend about N minutes" gets N minutes (scaled down if the stated times
  exceed the section); the rest of the time is split by points (a 50-point TOPIK essay gets five times a 10-point item), so an
  even paper splits evenly. Shares add up to the section time.
- **Done.** Total time against the section, answered in time, right answers in time, per-part and per-question time against
  target, the marked answer and explanation (writing is shown, not marked, as in practice mode), and advice (`paceSummary`).
  The last result per section is kept in this browser only (`education-pace-last-v1`, read with `useSyncExternalStore`).
- **Writing review** (owner 2026-11-28: "review with credit like the writing lab"). An IELTS or TOEFL Writing run's results
  start with «Writing-ийн дэлгэрэнгүй тайлан» (`essay-reviews.tsx`, the mock results' block styles): each task can get the
  Essay Studio's «Бүрэн үнэлгээ» for 21 credits (50 words at least), and the report opens in a modal and is saved with the
  studio's reviews. `PaceSet.review` marks the sections that offer it (only when the writing lab is enabled).
- **Leaving.** A run has its own address: «Эхлэх» pushes `?mock=&section=` (`runQuery`) above the picker. The browser's
  Back, the frame's back link (`RunBackLink` in `components/workshop-back.tsx`: «← Цагийн менежмент» while `section` is in
  the address, which goes back in history) and «Өөр хэсэг сонгох» on the results all return to the picker; the Workshop page
  is one more step back. The picker shows whenever `section` is absent, so no state is reset in an effect. A reload on a run
  address drops the query and keeps that section picked; «Дахин хийх» replaces the entry.

## Server rules

- `GET /api/labs/pace?exam=&slug=&section=` returns the section key-free (practice questions carry no answer, explanation or
  script). `POST /api/labs/pace?exam=` with `{ slug, section, answers }` (`checkOrigin`, 200 KB body, exact keys, each answer
  must belong to the section and pass `validPracticeCheck`) marks the whole run, a blank as wrong.
- Both run `requirePractice` (the free mock, a purchase, a covering plan or this month's pick; 404 unknown, 402 locked) and
  refuse the mock being sat (403 with `href`; other mocks run during a sitting); JLPT, HSK and TOPIK also need the exam's
  plan (403 naming the plans). The essay review is AI help: closed during any open sitting.
- Nothing is stored: a run neither fills nor overwrites the mock's practice progress and is not a practice check.
- `POST /api/labs/pace/review?exam=ielts|toefl` with exactly `{ slug, section, questionId, essay }` (`checkOrigin`, 40 KB):
  `openSection` (the rules above), the question must be an essay of that section, and the task text is rebuilt on the server
  from the mock (`writingItems`); only the essay comes from the request, as in the studio. TOEFL also needs the TOEFL plan,
  as its studio does. Then `strongReview` unchanged: price, daily cap, refunds on failure, saving.
- Sections come from the source definition (`findExam`, cached per server); questions from the published practice form.

## Tests

`tests/pace.test.mjs` (exams, paths, tiles, section ids, clocks, targets, lead, summary, key-free service and route, no
`db.` writes or random sets, old route gone); browser suite `tests/sat_workshop_smoke.py` (check group `sat`): the free
account runs the free mock's Math Module 1 (22 questions) to the results table, API guards for guest, free and plan accounts,
the `/labs/sat-pace` redirect, phone layout and the sitting rule (the mock being sat is refused, another runs); `tests/writing_expert_smoke.py` (group `writing`, mocked
DeepSeek) runs a free IELTS Writing run to the review: guards with no provider call, TOEFL and SAT refused, the run's task reviewed
for 21 credits with the mock's task in the request, the report modal (2026-11-28); `tests/language_decks_smoke.py` (group `decks`)
expects the TOEFL tab's tile. Passed on the production build in `npm run check -- sat` and `-- decks` on 2026-11-24. The
IELTS, TOEFL, JLPT, HSK and TOPIK pages have no check-suite run of their own yet. On 2026-11-24 a scratch Playwright run
on a fresh `next start` covered all six exams with each exam's Basic plan:
- every page opened;
- every section of every open mock loaded through `GET` with no key fields, and its targets added up to the section time;
- the first open mock's sections ran to the results table, TOEFL Writing and IELTS Writing included.

A 500 there on a dev server is the stale-module case in [troubleshooting](./troubleshooting.md).

ЭЕШ and leaving a run (2026-11-24): `tests/pace.test.mjs` adds the ЭЕШ keys and paths, the paper list and access, the run
address and the back link; `tests/eesh_workshop_smoke.py` (group `entrance`) runs the maths free paper, checks the run
address and that «← Цагийн менежмент» returns to the picker. A scratch Playwright run on 3001 left runs by the back link,
Back and «Өөр хэсэг сонгох» (ЭЕШ maths, English, physics; SAT) and saw the picker each time.
