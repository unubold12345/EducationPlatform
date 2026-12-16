# ЭЕШ mocks

Part of the [project guide](../../PROJECT.md). Rules shared by every mock (sitting, grading, results, briefings,
stopping): [assessments](../assessments.md).

## ЭЕШ mocks (the ЭЕШ plan; called University Prep before 2026-11-13)

- 194 imported papers live on the site, all with program `entrance`:
  - `eesh-math-<year>-m1`–`m5`: 55 Mathematics forms for 2015–2026 (2020 excluded).
  - `eesh-physics-<year>-p1`–`p5`: 60 Physics forms for 2015–2026. Since 2026-11-20 each year follows its own paper's
    item order and points (`MockExmps/eesh-physics/<year>/blueprint.json`, sources in the Physics README); 2024 (no paper
    found) copies 2026, and the 2015, 2017, 2021 and 2022 Part II tasks follow 2026's. Each description says which.
    `tests/mock-fixes.test.mjs` runs its checks for a 2026 item only on the papers whose blueprint uses that item.
  - `eesh-chemistry-<year>-c1`–`c3`: 18 Chemistry forms for 2020–2023, 2025 and 2026 (no 2024 reference was found).
    40 A–E items (68 points) and four Part II tasks of eight one-digit cells (32 points); 100 minutes.
    2020–2023 Part II tasks are provisional (no official Part II source); the task says so.
  - `eesh-biology-<year>-b1`–`b3`: 21 Biology forms for 2020–2026. 50 A–E items (46 in 2026, 76 points) and four
    Part II tasks with numeric or choice-number answers (24 points); 80 minutes. 2020, 2021 and 2023 Part II tasks
    are provisional.
  - `eesh-english-<year>-e1`–`e5`: 40 English forms for 2018–2020 and 2022–2026.
- Source and build: the offline authoring packs stay in `MockExmps/` (never served or deployed).
  `node scripts/build/build-entrance-mocks.mjs` converts them into `assets/entrance-mocks/<subject>/<slug>.json`
  (server-side content with answers) and `public/exam-assets/eesh/<subject>/<slug>/*.svg` (2825 diagrams).
  It also writes the client-safe catalogue in `src/modules/exams/entrance/catalog.json` and
  `catalog-data.ts`. `next.config.ts` traces the content JSON for every server route. Rerun it after editing
  `MockExmps`, naming the subjects you changed (`node scripts/build/build-entrance-mocks.mjs biology chemistry`): the
  committed Mathematics/Physics output differs from what the script now produces from `MockExmps` (diagram sizes
  were adjusted after generation), so a full rebuild rewrites those 115 papers; the difference is the crop by `scripts/maintenance/trim-figure-svgs.py`, so after
  rebuilding Mathematics or Physics run it for that subject (`python scripts/maintenance/trim-figure-svgs.py physics`). The catalogue is always rebuilt from
  every pack. Chemistry/Biology figures are the packs' own SVG files; an explanation shorter than 12 characters
  is shown after its answer ("H₂SO₄: +6."). Biology's generic "№ / Бүтэц / жишээ" tables are left out when every
  word in them is already in the question or its options (360 items); every other figure is shown. The Biology
  generator also hyphenated case endings onto ordinary nouns ("Шош-ийн"); the converter spells the 63 reviewed
  forms out ("Шошны", "үндсэнд", …) and fails the build on any new one. Hyphens after abbreviations, units and
  numbers (ДНХ-ийн, 3 мин-д, 20 °С-д) are correct Mongolian and stay.
- Results (all ЭЕШ papers, fixed 2026-11-10): each skill row counts only its own questions; a precedence slip had
  made every row show the whole paper. The header separates wrong from blank answers, and the review list opens on
  the wrong answers, or on the blanks when nothing was answered wrongly.
- Chemistry and Biology prompts are Mongolian prose with Unicode formulas, so they render as text (no KaTeX) with
  the scratchpad; the AI assistant and Workspace chat have `eesh-chemistry` and `eesh-biology` subjects.
- `src/modules/exams/entrance/content.ts` loads a paper on demand (one `readFileSync`, cached).
  `findExam()` resolves it lazily; SAT/IELTS definitions stay in memory. `getExam()` still applies
  published content versions and admin edits.
- Format: Mathematics has 36 A–E questions plus four multi-part constructed tasks; Physics has 46 A–E
  questions plus four constructed tasks; English has Part I (grammar, vocabulary, communication,
  reading) plus Part II matching/cloze tasks. Each paper is 100 points. Mathematics and Physics are
  100 minutes and have no calculator; English follows the 80-minute house timing (the 2022–2026 papers
  print no duration). Physics uses g = 10 m/s².
- Marks: each question carries its printed points. Mathematics task points (7 each) are split over
  their parts with integer largest-remainder weights. Typed Mathematics answers accept Unicode or
  ASCII signs, comma or semicolon intervals, equivalent fractions/decimals and scientific notation;
  symbolic expressions are compared after normalisation. Physics constructed answers are numeric
  where possible, with a text matcher for the one direction answer.
- Presentation: the ЭЕШ sitting is the compact `entrance/session.tsx` workspace, not the retired paper
  booklet. It has one page per multiple-choice item, one page per constructed task or Part II task,
  the question list beside the page grouped by printed section (the list sitting, 2026-12-17), a
  per-question flag, a collapsible scratchpad for Mathematics and Physics, and a folding passage card
  above English reading questions. Stored SVG diagrams render
  as images, so their internal styles never leak into the page. KaTeX typesets short pure formulas and
  all Mathematics options; longer Mongolian prose stays as text, except powers and subscripts inside it (…талст
  3×10^(−7) мг…, N_A, C_экв·U), which are typeset in place (powers 2026-11-25, subscripts 2026-11-26). The sources
  write powers as `^( )`, `^2020` and subscripts as `_( )`, `_12`, `_max` or a Mongolian word (`C_экв`, `F_ү`);
  `math-typesetting.ts` braces the whole group for display (a fraction in a power stays 1/4, word subscripts are set
  upright), follows the papers' log notation (`log_58` is base 5, `log_√516` base √5, `log_10(20)` base 10), and maps
  ∛ ∜ ′ ″ and π before a letter, which KaTeX used to reject. In prose, `_` counts only after one to three Latin or
  Greek letters, so blanks and snake_case stay text; a bracket or `|` whose partner is in the prose stays there.
  Numeric fractions stack whole (2026-11-26): a decimal stays on its side (6/0.4, 6.28/10, 90·0.9/1.8), a power stays
  on the denominator (50/2.5², 3/10^(−7)), and a minus after a number stays outside the fraction (6 − 1/3); a comma
  still separates ((0,99/2)). log, ln, lg, sin, cos, tan, cot, tg, ctg, arcsin, arccos, arctan and lim are upright
  operators, unless they are part of a longer Latin word (limit, cosine).
  Since 2026-11-26 KaTeX takes every ЭЕШ Mathematics and Physics text (209 used to show their source text). A root
  over a bracket takes the whole bracket, nested ones included (√(3√(5√(3√(5…))))), a root over letters covers the run
  (√x dx, 2√ab) and a bare √ is the radical sign; ½ ¼ ¾ are fractions, Ā and Ē barred letters, ∪ ∅ % TeX symbols.
  Set braces ({2; 8/3}, A={1,…,101}) are escaped, so 180 texts whose braces KaTeX used to swallow now show them; a
  text that already holds TeX commands keeps its braces as groups. A multiple of π stays whole on top (5π/6).
  Mongolian words in an option or answer (Арифметик; d=9 · x=… эсвэл x=… · Шийдгүй) stay text beside the formulas
  (`optionParts`).
  Stored text and answers are unchanged; `tests/math-typesetting.test.mjs` fails if any ЭЕШ Mathematics or Physics
  text shows a raw caret or underscore, a fraction split from its decimal or power, an italic function name, or a
  formula KaTeX rejects.
- English listening: the 2018 and 2019 writing packs include a script but no recording. Those papers
  show the script as a labelled text panel (“бичлэг оруулаагүй”). No fabricated audio is served.
- Results: 100-point total, per-domain points and correct counts, a wrong/blank/correct filter and a
  review that repeats the shared task text, figure, reading or listening material. Review answers and
  explanations come from the paper snapshot, never from current definitions.
- Access is ₮10,000 per paper or the ЭЕШ plan; the server checks it on start, read, save,
  check, audio and AI paths. Practice mode, the admin question fixer and versioned publishing work.
  In practice mode a diagram keeps its natural size in the timed session's white frame and shrinks to the card on
  narrower screens, with no height cap (some are three times as tall as wide); until 2026-11-26 `practice.css` had no
  rule for it, so a 640 px physics diagram widened a 390 px page to 716 px. As in the timed session, the widest short
  diagrams (chemistry 970×170, biology 900×160) come out small on a phone, with labels about 5 px tall.
- `tests/entrance-mocks.test.mjs` checks all 194 papers: 5 forms per year (3 for Chemistry/Biology), unique IDs, five options,
  answer membership, answer spread, 100-point totals, diagram files, typed-answer equivalence and a
  full 100-mark report. `tests/entrance_mocks_smoke.py` covers the hub, access, a bought Mathematics
  paper, the ЭЕШ plan, the reading/Part II layouts and mobile widths.
- Provenance: 2015–2021 Mathematics/Physics references are official or clearly labelled annotated
  editions; 2022–2026 Mathematics and English references are third-party copies/transcriptions,
  not official БҮТ files. Every paper says it is practice content, and explanations are the site's own.
  Teacher review and student-based difficulty calibration remain pending.
- Audit 2026-12-02 (Claude Code, Opus 5.5; owner: "check every eysh mock exams and workshops, fix, check again"):
  every paper and the five free ЭЕШ papers were solved blind by independent solvers from the printed text and figures,
  and every disagreement with the key was checked by hand; keys held, the fixes were to wording, figures and grading.
  - Mathematics/Physics: explanations name the paper's own numbers instead of letters (k, h, v); figure labels and
    legends say what the prompt says (y=x−3, not y=x−h+4); distractors that only a rounded multiple of the key
    could produce come last; the Lorentz-force direction task also takes «зүүн тийш»; 2017 «Нэг косинусын хэлбэр»
    also takes the equal phase −5π/3. A typed `*` or `·` before a letter or bracket is the implicit product in
    `normaliseMath` (4*pi*x, (r+1)*(2r−1)), so exact-form tasks no longer refuse it; between numbers it stays.
  - Typed answers (2026-12-05): the maths matcher reads the Cyrillic letters х, у, а, с, е, о, р, к as their Latin
    look-alikes, so «(3х−10)/(х−4)» typed on a Mongolian keyboard matches the key; text answers are not changed. A
    whole-number answer for a whole-number key must be that number (399599 no longer passes for 399600); decimals
    and fractions keep the four-decimal tolerance.
  - Physics: the illuminance figure draws the source's height, not a distance along the ground; the gas-pressure
    explanations say v is the root-mean-square speed and give each factor (v² 1/9). `generate.py` no longer gives two
    forms of one year the same version (2017 P3/P5 shared task 2.2): such a use takes the least-used version not yet in
    that year, and a pinned 2024/2026 slot that repeats its year is re-picked after the rest, so only 18 items changed
    (checked by hand, figures included).
  - Chemistry: Kc tasks say f is rounded to a whole number and also take the unrounded mantissa (3.2 beside 3);
    a prompt «стандарт нөхцөлд» states 24.8 дм³/моль (both 22.4 and 24.8 led to an option); offset arrows in the
    task 2.4 schemes and the 2023 Q3 phase diagram no longer cross their labels (`figures.py` `flow()`).
  - Biology: matching tasks with spare options say how many are spare and that each is used at most once; the 2022
    endocrine spare is insulin (the ACTH-like one fitted a part); Q41 names the dominant colour; the pancreas option
    names trypsin and lipase; the 2022 digestive task shows the organ table (its flow scheme numbered organs 1–6
    like the options); the Simpson task states half-up rounding at the thousandths.
  - English: one 2023 phrasal-verb distractor (give … out to charity) became «back».
  - Review and Practice: the review marks the keyed option by value (`answerValues` on the report; older reports
    take it from the sitting snapshot), so a printed key with a bank label («4. regular») no longer leaves Part II
    unmarked; it prints the paper's own option labels (1–5) and the Practice tutor sees them too.

### Review fixes (2026-12-03, Claude Code)

- Figures are immutable once published. `build-entrance-mocks.mjs` keeps a figure's plain name when the drawing is
  unchanged and otherwise writes `<name>.<sha8>.svg`; it never deletes a committed file. `trim-figure-svgs.py`, run after
  every build, crops into `<stem>.<sha8>.svg` unless the crop equals the published plain file. Build plus trim reproduces
  the tree byte for byte (checked 2026-12-03). The 1,203 drawings that changed in `6d98cb6` now live under hashed names,
  and their plain files are the `a4364bc` drawings that older results show.
- Before purchase: the 2018 and 2019 English descriptions say the listening tasks are read as a script; the source note of
  Chemistry 2020–2023 and Biology 2020, 2021 and 2023 says Part II is provisional.
- Diagrams stored 440 px wide or wider get a link to the full-size file on screens up to 700 px (`figure.tsx`,
  `.figure-zoom` in `globals.css`). Until 2026-12-07 only wide, short ones did (700 px and three times as wide as tall).

## Review notes fixed (2026-12-07)

- Physics, Part II task 3 cell a (30 papers): the direction of the Lorentz force is typed, and typed text is matched exactly,
  so «тойргийн төв рүү чиглэнэ» or «төв рүү чиглэсэн» scored 0. `scripts/build/direction-answers.mjs` lists each accepted
  phrase with the endings students write (чиглэнэ, чиглэсэн, чиглэлд); the builder uses it and the 30 built papers carry
  the 36 spellings. No other direction is accepted (`tests/review-fixes.test.mjs`).
- A coefficient of 1 was printed before π: maths 2025 form 1 item 18 («x−1π»), form 2 item 17 (option «1π»), physics 2026
  form 5 task 4 («1π² Ж»). Chemistry 2026 form 1 item 39 explained R by conduction in solution, which its table does not
  give. All four are corrected in the pack, its generator and the built paper.
- These were edited in place: `build-entrance-mocks.mjs` rewrites hand-adjusted figure sizes and file names in every
  subject (a run with no subject named changed 154 papers and wrote 1,292 figure files on 2026-12-07; it was undone).

## Figure fixes (2026-12-07, Claude Code)

The findings of [review-2026-12-07/figures.md](../../review-2026-12-07/figures.md) (A1–A18, B1–B11), fixed by hand; the
list there says what was done for each. `tests/figure-fixes.test.mjs` holds one test per finding, seen failing first.

- 485 figure uses changed (Physics 235, Biology 127, Chemistry 65, Mathematics 58) in 140 built papers; 453 new
  `<key>.<sha8>.svg` files beside the published ones, none overwritten or deleted. 32 questions lost a figure that showed
  the answer or belonged to another question (the files stay for old results).
- The builder was not run. Each change was made to the figure, the built paper and the offline pack together (pack SVG
  or pack image, or the pack's figure reference removed), so pack and paper agree.
- Not updated: the generators and the packs' drawing instructions. The Biology chart generator
  (`MockExmps/eesh-biology/tools/author.py` `plot()`) still writes uneven ticks and a legend without line samples, the
  Chemistry `figures.py` still places the labels as before, and the Mathematics packs' `objects` of the four redrawn
  graphs (2017 item 29, 2022 item 31) still describe the old window. A figure generated again would lose its fix; the
  tests would fail.
- Display (`src/modules/exams/figure.tsx`): a figure marked `"tall": true` keeps its own height up to 720 px instead of
  340 px. Only the three Chemistry 2026 task 2.3 figures (470×800) carry the mark, in the built paper. The mark is stored
  because a figure's stored `width`/`height` is not always the file's size (Mathematics and Physics store it scaled to
  the canvas width); a test compares the mark with every file.
- The phone link goes by the stored width, so about 350 Physics and Chemistry uses whose file is narrower than 480 px
  show it too. It opens the same file.

### Recheck fixes (2026-12-07, Claude Code)

The twelve findings of [review-2026-12-07/figures-recheck.md](../../review-2026-12-07/figures-recheck.md) (R1–R12), fixed
the same way; its last section lists each fix. Tests R1 … R12 are in `tests/figure-fixes.test.mjs`.

- 47 new figure files, 9 figure references removed (the gene-cloning strip of Biology 2021 item 43, 2024 item 43 and
  2025 item 44, which showed the order the question asks for), 55 built papers and their packs.
- A chart the question says to read has a grid line at the keyed value: Biology 2022 item 7 has a labelled line every
  10 (form 1) or fine unlabelled lines every 2 between the labelled ones (forms 2 and 3).
- The phone link starts at a stored width of 440 (was 480): a narrower drawing keeps 10 px lettering at 7 px or more on
  a 306 px frame, which a test checks for every ЭЕШ figure.
- Three of the twelve were side effects of the first fixes (a mark left on the keyed panel only, a number moved beside
  another segment, a line through tick labels). After changing a figure, look at it with its options and key.
