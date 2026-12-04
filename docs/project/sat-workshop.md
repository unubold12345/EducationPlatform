# SAT Workshop

Owner request 2026-11-20: SAT Basic and Pro were sold but SAT had no Workshop ("make Workshop SAT, at least 6"). The Workshop
page now has an SAT tab (`WORKSHOP_EXAMS`, between TOEFL and JLPT) with seven workshops and the «Ахиц ба таамаг» tile (the Pro drill's own tile was merged into it on 2026-11-23). Code lives in
`src/modules/sat-workshop/`; pages are `src/app/labs/sat-*`, all under the Workspace's Workshop tab (`workspace/paths.ts`).

## Pages

| Page | What it is | Who can use it |
| --- | --- | --- |
| `/labs/sat-rw` | Three practice tests as cards (since 2026-12-01; Module 1, Module 2 easier, Module 2 harder; 27 each), then the SAT mocks' R&W modules (`LabMockSection`, `labMocks(…, "sat", "rw")`; a card opens `/labs/mock/rw/<slug>`, practice mode narrowed to `sat-rw-1`, `sat-rw-2:lower`, `sat-rw-2:higher`) | Tests: Practice Test 1's Module 1 for everyone, the rest with SAT Basic or Pro. Mocks: the free mock, a purchase or an SAT plan (`hubAccess`); locked cards go to the briefing |
| `/labs/sat-math` | Three practice tests as cards (22 a module), the Desmos calculator beside a question only after its «Desmos» button is clicked (closed at first, `toolOpen={false}`; stays open from item to item within a module), then the mocks' Math modules (`sat-math-*`) | Same |
| `/labs/sat-grammar` | The English grammar handbook filtered to SAT (2026-11-21, [english-grammar](./english-grammar.md)): 95 topics, the SAT mocks' Standard English Conventions questions per topic | Each group's first topic for everyone; the rest with an English plan (SAT Basic or Pro among them) |
| `/labs/sat-expression` | Expression of Ideas: transitions (2 topics) and rhetorical synthesis, 6 items each | The book's first topic for everyone; the rest with the SAT plan |
| `/labs/sat-desmos` | Desmos methods: systems, parabolas, sliders, regression, inequalities (4 items each), the full Desmos calculator beside them (sticky; `desmos.com/calculator`, not the graph-only `?embed` view) and a formula sheet below | The first topic and the formula sheet for everyone; the rest with the SAT plan |
| «Цагийн менежмент» tile → `/labs/pace/sat` | Since 2026-11-24 the shared trainer of six exams ([pace-trainer](./pace-trainer.md)): pick a mock and one module (Module 2 per route), work it whole in order against its real time, then time per question and part and the marked answers. The old `/labs/sat-pace` (random 5, 10 or a module) redirects here | Signed in; only mocks the student may practise (the free mock without a plan) |
| `/labs/sat-score` | Score planner: a 400–1600 target, an even, R&W-leaning or Math-leaning split, right answers needed per section on the harder and easier Module 2, and the Module 1 cut (R&W 18/27, Math 15/22) | Everyone |
| «Ахиц ба таамаг» tile → `/labs/progress?exam=sat` | Forecast, sections, weak-spot plan; the SAT Pro skill drill (`/labs/progress/drill`) opens from its weak-spot card | SAT Pro (unchanged) |

The R&W and Math labs' items (owner request 2026-11-20, "use the 2023+ practice tests") are **original look-alikes** of the official
2023+ Digital SAT practice tests: the owner chose this because College Board's tests are for personal, non-commercial use (the
same reason the official ЭЕШ papers were withdrawn, [removed](./removed.md)). They follow the official question types and stems;
no College Board item, passage or table is copied. They are lesson books (book ids `rw` and `math`), so they share the lesson
key handling, plan check and progress. Until 2026-12-01 the labs began with sets by question type or skill (R&W 7 × 6, Math
8 × 6, in `practice-rw.ts`, `practice-math.ts`); the owner removed them from the labs ("remove those too"). Their files stay
for a possible return; the books keep only their title and eyebrow, and the unit test still checks a skill set's table
stripping.

**Practice tests** (owner requests 2026-11-21: "at least three exams", then "3x147", no Claude API): three original tests in
`practice-tests/t<n>-rw.ts` and `t<n>-math.ts`, written by hand in the session. Each test has, per section, Module 1 and both
Module 2 routes as lab sets (`t<n>-m1`, `t<n>-easy`, `t<n>-hard`): R&W 3 × 27 and Math 3 × 22, so 147 questions a test and 441
in all. R&W modules keep the official order (Words in Context 1–4, other Craft and Structure and Information and Ideas 5–14,
Conventions 15–21, transitions 22–24, notes 25–27). Math modules mix the four domains, easier to harder, with 6–7 typed answers.
They are the labs' only topics (`lessons-data.ts`), `group` «Дасгал тест 1–3». They are untimed: the timed version is the mocks.

**Layout** (owner 2026-11-21: "remove other workshops routes in workshops pages"; then the IELTS, TOEFL, JLPT, HSK and
TOPIK workshops are "really well designed so simple and good layout"): a SAT page links back to Workshop → SAT only, no
links to the other workshops. The lesson books (transitions, Desmos; `lesson-page.tsx`) and the grammar handbook
use the JLPT/HSK/TOPIK word-deck layout (`components/book-page.tsx`, `book-client.tsx`, `lesson-runner.tsx`): hero (stats,
«Дасгал хийх», a link to the mocks' modules or the formula sheet, a ring of this browser's right answers), the numbered topic
path (groups, progress rings, locks; a sideways strip under 960 px, scrolled to the current topic), the topic head and the
tabs Арга (Дүрэм for transitions) and Дасгал: the deck quiz, one question at a time with choice cards, a passage over 240
characters or a table on the left, Desmos beside the question on the Math page (behind its button) and the Desmos page (open at first); then the previous and next topic.
The R&W and Math labs are test cards (owner 2026-12-01: "just show sat's rw and math example tests like ielts and toefl, do
not make sidebar", after "just show exercises without any instruction like ielts and toefl workshops, keep the desmos";
`test-page.tsx`, `test-list.tsx`): the TOEFL Reading / Listening lab layout (`LabMockPage`, the Reading lab's card CSS),
«Дасгал тестүүд» with nine module cards (test number, «Digital SAT», the English tag, the route in Mongolian, the official
domains, the count and this browser's right answers or «Эхлэх»; locked cards dashed, to the plans), then the mocks' modules.
A card opens `?topic=t<n>-<route>`: back link «Дасгал тестүүд», a hero (title, count, right answers, ring) and the module's
questions full width, no topic path and no Арга tab; «Дараах модуль →» after the score; Math keeps the «Desmos» button.
The modules' `points`, `tip` and `summary` stay in the data, unused. Transitions and Desmos keep their Дүрэм / Арга tab.
Changing topic keeps the page where it is (owner 2026-11-24: "when changing tests, page is going to top"): the path's links,
the lesson's previous / next and «Дараах сэдэв →» use `scroll={false}`, and when the reader was below the start of the path
and lesson, `BookPath` brings that start into view (`.layout` keeps a scroll margin under the Workspace bar). The grammar
handbook does the same, and the ЭЕШ drill and task pages change set with `router.push(..., { scroll: false })`.
The pacing trainer and the score planner (`shell.tsx` on `components/workshop-frame.tsx`) use the JLPT reading page's
layout: settings in a 330 px side card on the right, sticky, first on a narrow page; an empty card until the set starts.

`?topic=<id>` picks a lesson topic or lab module; an unknown one falls back to the first topic (lesson books) or the card
list (labs). Sign-in returns to these exact paths (`return-path.ts`).

## Rules

- **Plans.** `sat_basic` and `sat_pro` now have `workshops: true` (`SAT_WORKSHOP_FEATURE` in their feature lists); the retired
  `sat` plan stays without workshops; retired Англи хэл / Гадаад хэл plans cover the SAT tab until they end (`planWorkshopFor`).
- **Lesson keys stay on the server.** `lessons-data.ts` holds the answers and explanations; `lesson-page.tsx` sends
  `publicTopic` (no `answer`, `answers`, `why`) and only for open topics; a locked topic sends its title and count only.
  `POST /api/labs/sat-lessons` (`checkOrigin`, `apiUser`, 1 KB body) looks up the topic, refuses a non-first topic without the
  plan (403 naming the plans), refuses during a timed sitting (403 with `href`), then grades one item. Number items accept
  integers, decimals, fractions and a Unicode minus. Items may carry a small `table` (sent with the question). Client files
  may import `lessons.ts` types only (unit test).
- **Pacing** moved to the shared trainer on 2026-11-24 (`GET` / `POST /api/labs/pace`, `requirePractice`, key-free, marked at
  the end without saving; [pace-trainer](./pace-trainer.md)). `GET /api/labs/sat-pace` was removed.
- **Timed sittings** close the lab, lesson, Desmos and pacing pages and their APIs (`TimedSittingOpen`), as practice does; the local
  `DEV_PRACTICE_DURING_MOCK` override applies.
- **Score curve.** The planner uses `satSectionScore` from `pro-perks/scores.ts` (the progress page's unofficial curve; the
  easier route is scaled by 0.75, so it tops out at 650 a section) and the engine's 65% routing cut. It is labelled
  «Албан бус тооцоо».
- Progress on lesson items is browser-only (`localStorage` `sat-lessons-v1`, wrapped in try/catch).

## Content status

569 items, all original, with Mongolian explanations and English SAT-style stems: 38 in the lesson workshops (Expression 18,
Desmos 20), 243 R&W and 198 Math in the labs' practice tests, and 90 in the retired type and skill sets (42 R&W, 48 Math; not
shown since 2026-12-01). Every Math and Desmos answer
was recomputed in sympy (practice tests: a scratch script per test, 198/198); keys are spread across A–D per module (unit test).
Passages use invented or generic researchers and studies (no claims about real findings beyond common knowledge). Not reviewed
by a teacher. The formula sheet's first group is what the test's reference sheet gives; the rest is a study aid.

**Workshop check (2026-11-30, Claude Code):** key-free blind solves (Sonnet) matched 266/266 Math and Desmos keys and 301/303
R&W and Expression keys; the two (t1-easy q17 it/its, t2-hard q20 the comma after 1957) were made unambiguous. Items that
repeated another Workshop item or a mock item got new numbers: t1-m1 q5, q13, q20; t1-hard q1, q4, q14; t3-hard q19; ratios
r2; Desmos sliders k2. A second Sonnet pass read every Mongolian explanation against its key: one wrong comparison fixed
(t1-easy q20, 3/7 vs 3/5). Expression keys were spread over A–D (they were A/B or B/C only).

**R&W choice rewrite (2026-11-30, owner: "fix the fixes, then check again"):** the R&W and Expression choices were reworked
as the mocks' were ([assessments](./exams/sat.md)). Before, the key was the longest choice in 44–75% of items per module or
set group and 139 keys were over 1.15× the longest wrong choice. 177 items changed (key letters kept; long keys trimmed,
weak wrong choices rewritten to fail only on the passage, explanations updated): now no key is over 1.15× and always picking
the k-th longest choice scores 15–34% in every group (guard in `tests/sat-workshop.test.mjs`). A passage-free Sonnet screen
ruled out 27% of wrong choices (44% before) and still guessed the key in 71% (78%), mostly notes and support items. Key-free
Sonnet solves of every changed item matched the keys. Fixed on the way: a doubled "the" after the blank (t1-m1 q15, q19),
nonword possessive choices (birds's, sisters's, childrens, puppie's; now a "…, whose" fragment) and possessive items with two
right readings ("The two scientist's findings", "The child's coats", "The teams' new uniforms", "The puppy toys"), which
now have context that leaves one.

**Fourth check (2026-11-30, owner: "check again all"):** key-free Sonnet solves matched 266/266 Math and Desmos keys and
301/303 R&W and Expression keys. The two misses were the solver's (t1-m1 q20 took the dangling modifier, t1-easy q22 took
"However," for cause and effect), so no key changed. Data t4 still gave its key away: it was the only "It is plausible…"
choice and the longest. Two wrong choices now also start that way (the whole country; 54–58%, half the margin of error).

## Tests

`tests/sat-workshop.test.mjs` (data integrity, key stripping, checker, access order, the old pacing address's redirect, planner
tables, practice-test structure and order; the trainer itself in `tests/pace.test.mjs`);
`tests/workshop-labs.test.mjs` (SAT skills `rw` / `math`); browser suite `tests/sat_workshop_smoke.py`, check group `sat`
(updated 2026-11-21 for the deck layout; passed on `next dev` 3011, and on the production build in `npm run check -- sat`
and `npm run check:all` on 2026-11-22; on 2026-11-24 it runs the free mock's Math Module 1 in the shared trainer and passed in
`npm run check -- sat`; on 2026-12-01 it checks the labs' test cards, a module full width and the retired sets' 400).
