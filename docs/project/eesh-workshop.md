# ЭЕШ Workshop: year-by-year changes, recurring topics, topic drill, 2027 forecast, eight practice pages

Part of the [project guide](../PROJECT.md).

### What it is (2026-11-20, owner request)

- The owner asked for an ЭЕШ Workshop: how each subject's content differs between years, what changed, which exercises
  come up most across the years' mocks, plus whatever else suits ЭЕШ students. Workshop has a sixth tab, **ЭЕШ**
  (`WORKSHOP_EXAMS`), with one tile per subject. Each tile's art is that subject's topic points by year, drawn from the data
  (`tile-chart.tsx`). The tiles open `/labs/eesh/<subject>`, which renders in the Workspace under the Workshop tab
  (`workspace/paths.ts`).
- Each subject page shows (layout 2026-11-21, owner: the IELTS, TOEFL, JLPT, HSK and TOPIK workshops are "really well
  designed so simple and good layout"; the deck hero from `components/book-page.tsx`):
  - A hero: the years covered, the latest format (part I · part II), minutes and papers, and for a signed-in student the
    answers checked with a ring of the share right; buttons «Сэдвээр дасгал» (the drill page) and «2027 оны таамаг».
  - **Workshop**: the subject's pages as cards (below).
  - **Хамгийн их давтагддаг даалгавар**: topics ranked by the years they appeared and their points in the last three years.
    One dot stands for each year, and a «Дасгал» link opens the drill page on that topic. The head counts the topics that
    appear every year. Beside it, signed-in only, **Таны сул сэдэв** in a 330 px side card (from 860 px).
  - **Сэдвийн оноо жилээр**: a heat table of points per paper by domain and year, with the biggest rise and fall in topic
    points (first three years against the last three) as chips above it.
  - **Бүтэц жилээр**, folded: years with the same format share one row, and years with no paper are listed in that row.
    Changes are shown as chips, for example physics 2017 «I хэсгийн оноо 80 → 76», biology 2026 «Сонгох асуулт 50 → 46» and
    English 2020 «Хасагдсан: Сонсож ойлгох».
  - The charts are public, since they hold no question text.
- The extra features, chosen because they suit ЭЕШ students:
  - **Topic drill**: ten questions of one topic from different years' mocks, on its own page (owner follow-up
    2026-11-20): `/labs/eesh/<subject>/drill?topic=<id>` or `?domain=<name>`.
    - The heading and the topic's facts follow the address. Picking another topic opens its address, and an older
      `?topic=` link on the subject page is sent on to the drill page.
    - Sign-in returns to the drill page (exact paths per subject and page in `src/lib/return-path.ts`, which also
      lists the 2026-11-20 pages below; the query is dropped).
    - A topic a free account cannot drill shows a plan notice and the areas it can drill.
    - Exam figures are styled by `entrance.css` on exam pages only, so the drill frames them itself and scales them to
      the column (`eesh.module.css`; 640–900 px figures had overflowed a phone).
  - **Weak topics**: the student's accuracy per topic, taken from every ЭЕШ practice answer they have checked.

### Data (`scripts/build/build-eesh-insights.mjs`)

- **Inputs**:
  - The served papers (`assets/entrance-mocks`) give formats, domain points and drill counts.
  - The offline packs give the skill each item tests: `MockExmps/<Subject>/<year>/blueprint.json` per year for the rankings,
    and `mock-0N.json` per form for the question → topic index.
  - The grouping in `scripts/build/eesh-insights/topics.json` maps 427 maths, 177 chemistry, 119 biology and 102 physics skills
    to 30 / 26 / 23 / 15 topics (physics gained astronomy, «Одон орон, орчлон ертөнц», with the per-year papers).
  - The maths, chemistry and biology grouping was drafted by a Sonnet subagent and checked by script for full coverage.
    Some calls could go either way: optimisation of solids sits under derivatives, Newton cooling under exponentials, and
    the derivative-definition limit under limits.
- **English** has no skill tags. Its 15 task types (error identification, phrasal verbs, idioms, word forms, conversation…)
  come from each task's directions by ordered rules (`RULES` in the build). Every task's assignment was reviewed once.
- **Outputs**:
  - `src/modules/eesh-workshop/insights.json`: client-safe; formats, changes, domains and topics, with no question text or
    answers.
  - `topic-index.json`: question number → topic per year, or per paper when a year's forms differ.
  - The build fails on any skill without a topic. `--check` fails when the outputs are stale, and the unit test runs it.
    Rebuild after an ЭЕШ paper or pack changes.
- **Caveats shown on the pages**:
  - The figures come from this site's mocks, not official statistics.
  - Physics mocks follow each year's own paper since 2026-11-20 (`MockExmps/eesh-physics/<year>/blueprint.json`), so physics is
    compared by year like the others. Its note (each subject's `note` in `insights.json`, no longer shown under the points table
    since 2026-12-08, owner: hint text) says 2016 follows variant D, 2024 (no paper found) copies 2026, and the
    2015, 2017, 2021 and 2022 Part II tasks copy 2026's. `COPIED` in the build lists 2024: it stays in the charts and the
    drill but not in the forecast.
  - Biology topics cover Part I only.
  - The gap years are 2020 (maths), 2024 (chemistry) and 2021 (English).

### Drill and access

- `GET /api/labs/eesh-drill?subject=&topic=|domain=` (signed in) returns up to 10 key-free questions. The rules:
  - Questions are unchecked, one year at a time in a random order, and never the same item number twice in one year,
    because a year's forms are parallel versions of one item (`pickDrill`).
  - A question must stand alone: a choice item without a passage, shared context, word bank, task drawing or audio.
  - English also drops Reading, Part II and Listening (`drillEligible`). The build counts the same rule, and a unit test
    compares both.
- **Access**:
  - `hubAccess` narrows the papers: an ЭЕШ plan opens all of them, and a bought mock opens itself.
  - Every paper a drawn question comes from is checked again by `requirePractice` (access, and not the paper being sat).
    During a timed sitting the drill and tasks stay open without the paper being sat (owner 2026-12-15); 403 with the
    sitting's link only when that paper is the student's one source ([exam-tools](./exam-tools.md)).
  - Answers go through the existing `/api/exam-practice/<slug>/check`, so they are graded on the server and saved in that
    mock's practice record. The drill never offers them again, and they feed the weak topics.
  - A free account gets a domain drill from the subject's free paper. Topic drills answer 402 and link to the plans.
- Weak topics need at least 3 checked answers in a topic; when no topic has 3 yet, the domains are shown instead. Timed
  sittings are not counted, only practice checks.
- **Tests**:
  - `tests/eesh-workshop.test.mjs`: build current, no question text, format facts, sums to 100, index coverage, drill rule
    and counts, spread, no repeats, filters, progress.
  - `tests/eesh_workshop_smoke.py` (check group `entrance`): tab and tiles, the overview hero and folded format table,
    pages, free versus plan drill, guards, the drill during a sitting (open, without the paper being sat), the drill page (addresses, old links, sign-in return, free-account
    notice), 390 px with figures loaded. 2026-11-21 on `next dev` 3011: 4 of 6 runs passed; 2 stopped at the pacing
    trainer's «Алгасах →» (Playwright: "element is not stable" for 30 s). 70 more pace clicks (3 isolated runs, 4 instrumented runs)
    did not repeat it; cause not found. 2026-11-22 it passed in `npm run check:all` on a production build. That trainer was
    replaced on 2026-11-24; the suite now runs the shared trainer on the maths free paper.

### 2027 forecast (`/labs/eesh/<subject>/forecast`, owner request 2026-11-20)

- The owner asked for a predicted 2027 mock "with what exercises can be in", accurate or not. Each subject page's hero has a
  «2027 оны таамаг» button. The forecast page is public like the charts: topic names, chances, points and
  exercise-type labels only.
- **Page**:
  - Facts: the predicted format (the latest paper's, with how many years it has held), the backtest score, the number of
    topics at 60%+ and the area with the most points.
  - **Таамагласан бүтэц**: whole questions per topic in each part, adding up to the part, next to the latest year's count.
  - **Гарч болох сэдэв ба даалгавар**: topics in tiers by chance (85%+, 60–85%, 30–60%, under 30% folded), with expected
    questions and points, the latest year's count, a trend tag, the likely exercise types and «Дасгал».
  - **Даалгавар бүрээр**: Part II task by task, then Part I question by question: the likely topic and chance, the
    alternatives, the exercise types and the latest year's topic.
  - **Чиглэлийн оноо**: predicted points per area, the latest year as a tick, and the backtest's mean error as a band.
  - **Хэр найдвартай вэ?**: the backtest table and the caveats.
- **Method** (`scripts/build/eesh-insights/forecast.mjs`, run by the insights build into `src/modules/eesh-workshop/forecast.json`):
  - Each year becomes positions: Part I questions and Part II tasks. Every known year votes for the topic, area and skill
    at each position of the latest paper, recent years weighted more.
  - Years with a different question count are lined up by sequence alignment on their topics. Each position is shrunk
    toward its neighbours' topics, because a topic often moves by one or two numbers.
  - Topic chances are the weighted share of years a topic appeared in, pulled toward 50%. Area points are a weighted trend
    scaled to the paper's total. The make-up adds the positions' chances and rounds them to whole questions (largest
    remainder).
  - The settings are a grid search on the last three known years of maths, chemistry, biology and English, each predicted
    only from the years before it, one component at a time. Physics uses the same settings but does not tune them: its
    copied 2024 and Part II would tune the others to copies. Chosen: half-life 2 years, alignment always, shrinkage 1,
    chances by years (half-life 2, pull 0.5), area trend, make-up from positions. They are printed by the build.
  - Physics leaves out 2024 (`skipped`, shown on the page), so its history is 11 years and its backtest years are 2023,
    2025 and 2026.
  - Biology's Part II has no topics, so its tasks show unshrunk area votes and its make-up is counted by area.
- **Backtest** (stored and shown on the page): share of each real paper's questions whose topic the make-up covered, and
  the share of topics that appeared which got a 50%+ chance.
  - Maths: 71% make-up; 24/25, 23/26, 20/22 topics.
  - Chemistry: 75%; 21/21, 19/21, 22/24.
  - Biology: 84%; 22/22, 20/20, 20/22.
  - English: 77%; 10/12, 8/8, 9/10.
  - Physics: 85%; 12/12, 12/14, 14/14.
  - Area points are off by ±1.8–5.8 on average.
  - The top pick at each position is weaker: maths 25%, chemistry 34%, physics 66%, English 67%, biology 69%. Topics move between
    numbers, so the page says the position list is less reliable than the make-up.
- **Exercise types**: the skill tags translated to Mongolian in `scripts/build/eesh-insights/skills-mn.json` (427 maths, 169
  chemistry and 119 biology labels).
  - Drafted by Sonnet subagents. The build fails on a skill with no label. Not teacher-reviewed, and the page says so
    without naming any tool.
  - Physics tags and Part II task titles were already Mongolian. English has no skill tags, so it shows task types only.
- **Tests**:
  - Unit: the forecast follows the latest format, positions and points add up, it names only known topics and areas, its
    labels are Cyrillic, every subject has chances and three backtest years (physics without its skipped 2024), and no
    question text; the page imports no
    account data and names no provider.
  - Smoke: the link from the subject page, the sections, a make-up summing to 40, the physics (skipped-year note, backtest rows) and biology variants, 404, and
    390 px.

### Eight more pages (owner request 2026-11-20: "do all the workshops you suggested")

- The subject page has the **Workshop** cards (`EeshWorkshopList` in `frame.tsx`, from `pages.ts` → `workshopPages`; the
  TOEFL card grid's look). The tool pages (drill, Part II and text tasks, figures, years, pacing, plan) use the JLPT reading
  page's layout since 2026-11-21: the picker or settings in a 330 px side card on the right (sticky; first on a narrow page),
  the questions on the left in an empty card until they load; answers as the deck quiz's choice cards, options of at most 30
  characters two to a row above 520 px. Since
  2026-11-21 (owner: "remove other workshops routes in workshops pages") no page links the other workshops or subjects: the
  overview links back to Workshop → ЭЕШ, every other page links back to its subject's overview (`EeshFrame` on
  `components/workshop-frame.tsx`). Pages a subject does not have are 404: English has «Текст ба даалгавар» instead of Part II and has no figures
  or formulas; maths has no tools. Every page is `noindex` (`page-access.ts`).
- **Англи хэлний дүрэм** (`/grammar`, English only, 2026-11-21): the English grammar handbook filtered to ЭЕШ (95 topics, the
  papers' grammar questions per topic) in the word-deck layout, tabs Дүрэм / Дасгал / Mock-ийн асуулт. See [english-grammar](./english-grammar.md).
- **II хэсгийн даалгавар** (`/part2`, not English) and **Текст ба даалгавар** (`/reading`, English only): one whole task at a
  time with all its sub-questions, its statement, drawing, context, passage or word bank (`tasks.ts`, `task.tsx`).
  - `GET /api/labs/eesh-task?subject=&kind=part2|reading&topic=|domain=|all=1&skip=` (signed in). The kind must match the
    subject, the topic or area must be the subject's, and `skip` (tasks shown this visit as `slug|first question id`, since English papers repeat titles such as «Task 1» across sections; at most 40) is
    validated. Papers load eight at a time in a random order until a task with no checked part turns up; then a partly
    worked one; a fully checked one never comes back. The chosen paper is checked again by `requirePractice`.
  - Each sub-question goes through the practice check API like the drill. English text tasks show tips per task type
    (`READING_TIPS`); listening tasks show the script without audio and say so.
  - Free accounts get the free paper's tasks (2 per science subject, 5 English texts).
- **Зураг, график** (`/figures`, not English): the drill limited to questions with a figure, by topic, area or all
  (`pickDrill` mode `figures`). Counts come from the built papers (`catalog.ts`, memoised per server).
- **Жилээр харьцуулах** (`/years`): one unchecked question of a topic from each year, oldest first (mode `years`; the free
  paper has no year, so free accounts get a plan notice). Topics with drill questions in 3+ years.
- **Цагийн менежмент** (`/pace`): since 2026-11-24 the shared [time-management trainer](./pace-trainer.md) (owner: "make it
  like other exams"): pick the free paper or any year's paper and do it whole on its printed time, marked at the end. The
  ten-question set (`pace.tsx`, `paceTarget`, `paceSummary`, drill mode `pace`, now a 400) is gone.
- **Онооны төлөвлөгөө** (`/plan`): a target slider over the forecast's points per topic times the student's accuracy (topic
  with 3+ checked, else its area with 3+, else all answers with 5+, else 50%). Topics are ranked by the points reaching
  90% would add, and the biggest gains are marked «Эхлээд» until the target is reached (`scorePlan`). An estimate, as the
  page says; guests see it at 50%.
- **Томьёоны хуудас** (`/formulas`, not English): `formulas-data.ts`, 83 sections and 563 formulas (maths 30/229, physics
  15/114, chemistry 26/166, biology 12/54), ranked by the topic order of the insights, each linking its drill. Drafted by a
  subagent; not teacher-reviewed, and the page says so. Hardy–Weinberg sits under `genetics` (where the packs tag it),
  trigonometry uses `tg`/`arctg`, physics uses N for mechanical and P for electric power. Every formula was checked on
  2026-12-02; the hydraulic-press note put the gain on the small piston and now reads F₂ = F₁·S₂/S₁.
- **Subject tools** (`/tools`, not maths), browser-only on the site's own data, nothing stored:
  - Chemistry (`chem.ts`, `elements.ts` with 88 elements): balancing with the student's own coefficients and an atom table
    (exact rational row reduction, so no rounding), molar mass with each element's share (standard atomic weights; the page
    notes school values such as Cl = 35.5), and a symbol ↔ name quiz with period, A/B group and kind.
  - Physics (`units.ts`): 19 conversions with random values, 1–2% tolerance, any number notation (`3.6·10^6`, `3,6×10⁻⁶`).
  - Biology (`genetics.ts`): Punnett squares for up to three genes with distinct gametes and genotype/phenotype ratios.
  - English (`english-data.ts`, 90 word forms, 70 phrasal verbs, 35 idioms; written for the site by a subagent, not
    teacher-reviewed):
    British and American spellings both count (`spelling`). Missed words can be saved to the vocabulary bank through the
    normal bulk add (`/api/workspace/vocabulary/words`) in the decks «ЭЕШ: үгийн хэлбэр», «ЭЕШ: phrasal verbs» and «ЭЕШ: хэлц
    үг»; the bank's own limits and validation apply.
- **Tests**: unit (whole tasks: one per Part II position, fresh first, skip, no answers; figures and years modes; the pace
  page on the shared trainer; planner; balancing, formulas, molar mass and elements; number reading and every conversion; Punnett ratios;
  English data against the bank's validation; every formula through KaTeX with `strict: "error"`; pages, 404s, sign-in
  return and server checks). Smoke: the grid, 404s, guest sign-in links and API 401, the formula sheet typeset, the planner,
  each tool, free-account tasks and guards, a Part II task checked and saved then the next one, an English text with tips,
  figures and years, a shared-trainer run and its back link, a saved vocabulary word, the open-sitting rule and 390 px for the new pages.
