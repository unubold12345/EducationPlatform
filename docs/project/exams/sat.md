# Digital SAT mocks

Part of the [project guide](../../PROJECT.md). Rules shared by every mock (sitting, grading, results, briefings,
stopping): [assessments](../assessments.md).

## Digital SAT

- Mocks `sat-full-01` through `sat-full-12` (10–12 since 2026-12-08, below) are separately purchasable or picked with the Гадаад хэл plan
  (a retired SAT plan includes every SAT mock until it ends). Mocks 02–09 use original parallel practice forms with different contexts and
  numerical values, and separate first/lower/higher question banks (147 authored items per form,
  98 delivered per sitting). Shared question patterns are intentional; these are not calibrated
  College Board forms or independent official papers. Mock 01 and existing snapshots are preserved. Mocks 07–09
  (2026-11-14) add three context rows (urban heat, sport, waste) to `sat-additional.ts`; Math is the same parametric generator.
- 98 delivered questions: 54 Reading and Writing in two 32-minute modules, a 10-minute break, then
  44 Math in two 35-minute modules.
- Operational raw counts are 50 Reading/Writing and 40 Math. Routing assumes 65% accuracy; each
  module includes two pretest questions.
- Math includes multiple-choice and numerical-response items. Typed answers follow the Digital SAT's rules: keys are
  in lowest terms, and a fraction key between 0 and 1 whose decimal does not fit the five spaces also accepts the
  rounded or truncated four- and three-place decimals (3/7: .4285, .4286, 0.428, 0.429; 0.43 is too short).
  `satGridAnswers()` in `builders.ts` adds them for Mock 01 and 02–09; reviews and practice show the fraction
  (`answerDisplay`). Negative numbers print with the minus sign (−9).
- Every context row in `sat-additional.ts` must fit every template it fills: lower-route measures are weekly counts
  taken at the place, and the higher route's self-comparison item needs a limitation about who ran or rated the work.
- Reading and Writing option lengths (2026-11-30): no key is more than 1.15 times its longest distractor, and in every
  sitting (first module plus either second module) and in the free mock, always picking the shortest, second-shortest,
  second-longest or longest option scores at most 40% (now 13–36%; chance is 25%). Before, the second-longest option
  was the key in 54–62% of items, because most items had one long near-miss beside two short, obviously wrong
  distractors, and some templates and eight free items had a key up to twice as long as any other option. New items
  need two plausible distractors and a near-miss about as long as the key; `tests/additional-exams.test.mjs` checks
  both rules.
- Reading and Writing distractors (2026-11-30): a passage-free screen, in which a Sonnet student sees only the question
  and choices, ruled out 271 of 333 distractors in Mock 01, Mock 02 (standing for the 02–09 templates) and the free
  mock. They were absurd or trivial ("Some benches were painted green"), extreme ("must work everywhere") or off-topic,
  and the key was often the only careful choice. About 100 Mock 01 choices, 44 templates (about 100 choices) and 20
  free-mock choices now fail only on the passage: a misread number, a reversed relationship, the wrong group, place or
  factor, a true detail that misses the question, or a cautious claim about the wrong thing. At most one choice per
  item overstates. A re-screen ruled out 147 of 318. What remains is mostly notes items, whose stem names the goal, and
  strengthen/weaken stems; the screener still found most keys, so write new items with at least two near-misses in
  the key's register. Key-free solves of all changed items matched every key.
- Third check (2026-11-30): key-free Sonnet solves of every Reading and Writing item (Mocks 01–09 and the free mock,
  756) and of the Mock 01 and free-mock Math (88) matched every key; a script re-solved the 488 Math items in 02–09
  that have no figure, and all 83 figures were compared by eye with their question and key. Three 02–09 template slips
  were fixed: higher-15 took measurements "immediately after the storm" at museums and farms, first-17's blank
  followed a space and its sentence wanted a colon that no choice offered, and higher-26 said "a logistics research
  group is a group of researchers". Punctuation choices that start with a space are intended (the blank touches the
  word before it).
- Same-in-every-paper items (2026-11-30, found by the SAT Workshop check): Math higher-16 now has a different rise and fall
  in each paper (keys 96, 99, 91, 100, 84, 75, 120, 88%), and RW higher-18 and higher-23 name the paper's place and
  measure, so no 02–09 item is word for word the same in all eight papers.
- Possessive choices (2026-11-30): nonword choices (lower-19 "members's", higher-21 "teams's", free-mock item 22 "birds's")
  became "…, whose" fragments, since the SAT never offers misspellings; higher-21 now opens "Two teams studied … separately",
  because "The two team's reports" also read as one team's two reports.
- Fourth check (2026-11-30): key-free Sonnet solves matched every key again (R&W 02–05 and 06–09, 324 each; Mock 01
  and the free mock with their Math, 196; the 40 figure items from their descriptions), and a script re-solved the 488
  Math items in 02–09. Fixed from the solvers' notes: paper 08's context row aimed at "fewer muscle injuries" in a trial
  that measured sprint performance (now "faster sprint times"); first-10 now asks what reduces the chance that the two
  conditions already differed before the study, since "a separate control condition" was arguable; Mock 01 lower-11's
  key states the fact ("The fourth bus carried 27, more than any other bus"); free-mock item 22 has forty tagged birds,
  so "bird's" cannot be read as the species. A solve of the 13 changed items matched.
- Math figures (2026-11-30): black-on-white SVG drawings in the Digital SAT style, drawn to scale by `sat-figures.ts`
  (right and other triangles, rectangles, circles, parallel lines, a box, similar triangles, line, parabola and rate
  graphs on square grids). `sat-figure-files.ts` lists them and `node scripts/build/build-sat-figures.mjs` writes them to
  `public/sat-mocks/<question id>.svg` (the free mock's to `MockExmps/free/_source/sat_figures/`, which `sat.py` copies
  into the pack). The alt text is the SVG title; a drawing never prints its key. `tests/sat-figures.test.mjs` fails on a
  missing or stale file. The folder is not under `public/exam-assets/` because source files may not name that path
  (`official-papers-removal.test.mjs`).
- On the xy-plane graphs, an axis number that the line or curve would run through is left out, as on a printed graph,
  and the gridlines at the arrowheads are not numbered (second check, 2026-11-30: curves crossed the numbers in most
  graphs). A circle's diameter length sits over its middle, with no centre dot, not over one radius. The AI math tutor gets each figure's
  alt text and the answer choices, because some items give their angles, points or graph only in the figure; the
  test checks that no drawing's alt text states its key, since hints send it too.
- Figures per form: Mock 01 has 7, on unchanged items (IDs kept). Forms 02–09 have 9. Pythagoras, circle, garden and
  30° triangle get a figure only. Five items are new:
  - first route: slope read from a graph (v2) and a parallel-line angle, typed (v2, replacing a rectangle perimeter
    the garden repeats; so every route now has six typed items);
  - lower route: a rate graph (v3) and an isosceles base angle (v3, replacing a 5-12-13 hypotenuse);
  - higher route: a parabola's equation read from its zeros and y-intercept (v2).
  The free mock has 4 figures.
- `balanceKeys()` in `builders.ts` places Math multiple-choice keys so A–D are each keyed four times in sixteen, never
  three in a row; the ID-based offset of `choice()` had keyed one letter only once in many modules. Only option order
  changed. Reading and Writing positions were already balanced.
- SAT texts show a block of "a | b | c" lines as a table (`PassagePane` `tables`, set for SAT in the runner, practice
  and pace). Other programmes use " | " in ordinary lines, so they keep plain paragraphs.
- Results are raw scores. There is no 200–800 scaled score.

### Mocks 10–12 (2026-12-08)

Owner: "Make three more SAT and TOEFL mocks … Recheck the mocks until there are no more fixes and problems … the other mocks
should be the difficult like the real exams" (Claude Code, Fable 5.2; Opus 5.5 writers and reviewers, Sonnet 5.5 solvers).

- Hand-written forms, not template fills: every text and problem is its own (147 items per form, 98 per sitting, same
  modules, timing, routing, pretest positions and raw scoring as Mocks 01–09). A form is two row files,
  `sat-form-NN-rw.ts` and `sat-form-NN.ts`; `sat-authored.ts` documents the row format and builds the questions as Mock 01's
  banks are built (IDs `sat-rw-<paper>-<route>-<n>-v1`, `sat-math-…`; balanced letters; `satGridAnswers`; one SVG per
  figure through `sat-figure-files.ts`, 9, 7 and 8 figures); `sat-authored-forms.ts` lists the forms and
  `additional-definitions.ts` turns each into a mock. A fourth form is one more pair of files and one line in the list.
- Per module: Reading and Writing 7 Craft and Structure, 7 Information and Ideas, 7 Standard English Conventions, 6
  Expression of Ideas; Math 8 Algebra, 7 Advanced Math, 4 Problem-Solving and Data Analysis, 3 Geometry and Trigonometry,
  easy to hard, six typed answers. `tests/additional-exams.test.mjs` holds these forms to the same rules as 01–09 (unique
  IDs and openings, key balance, key at most 1.15 times the longest wrong option, no length rank above 40% in a
  sitting, typed fractions) and `tests/sat-figures.test.mjs` to their figures.
- Level: the first drafts were easier than Bluebook (short passages, definitional vocabulary, one-step Math), so each
  form was rewritten twice against keyed reviews until its modules were judged at level: passages of 50–130 words,
  vocabulary from the evidence rather than a definition, distractors that fail only on the text, transition and notes
  items with a real rival, and Math modules that end in multi-step items (parameters, tangency, composition, extraneous roots).
- Checks, repeated until a round found nothing: key-free solves of all 147 items per form (every difference traced to a
  solver slip against a clear key, or the item was tightened), keyed adversarial reviews (no wrong key in any round; fixes
  were facts, explanations, tells and level), a script recomputing every Math key and distractor, every figure viewed
  against its question, a cross-form scan for repeated passages, and the handbook topic of each grammar item
  (`english-grammar/classify.ts` reads the explanation: an introductory-clause comma item must not say "fragment").
  The new forms add possessive-noun items, so the SAT grammar page lists eleven topics (ten before).
- Facts corrected on the way, as examples of what to check in new items: three-toed sloths,
  cattle cone cells, steel in seawater, the count of newly found moons, early penicillin. Shared standard Math stems between forms ("the
  system has no solution", parallel lines, similar triangles) are intended; a repeated passage topic is not.
- The browser suite `additional_exams` now sits Mocks 02–12 with a full key (50 + 40 raw, 98 reviews).

### Review fixes (2026-12-03, Claude Code)

- Answer box: every grid-in carries `maxChars: 5` (`satGridAnswers`, also the free SAT paper through `free/content.ts`).
  The server (`validateExamEdit` with `boxLimit`) and Practice (`validResponse`) refuse a longer typed answer, with one more
  character for a leading minus; the runner, pace trainer and Practice inputs use the same `maxLength`. Before this,
  0.470588 scored although the real box takes five characters.
- Typed expressions: `sameMathValue` also evaluates both sides at every positive literal of either side, so an answer that
  is undefined where the key is defined is a different answer ((x² − 64)/(2(x − 8)) is not x/2 + 4; 2ln x and ln x² still
  agree). A function power such as sin(x)^2 reads as (sin x)², and sin(x²) stays different.
- Q18 of forms 03–09: each form and route asks its probability in its own setting (`probabilityItems`: survey counts, a
  number cube, multiples, a ratio, "at least one", a reverse count, letters of a word; the higher route uses two-way
  tables, a Venn count, drawing without replacement, percentages, coin flips, area and a café table). Form 02 keeps its
  item and ID; the others got a new ID version. `tests/additional-exams.test.mjs` checks each key against its own arithmetic.
- Admin overrides of SAT items published before `maxChars` are stale and fall back to the source (see admin-content).
- US spelling (2026-12-07): the Reading and Writing bank, the additional forms, the maths bank and the free mock were written
  in British spelling (metres, colour, organise, centre, catalogue, litres, programme: 113 words). They are respelt;
  `tests/review-fixes.test.mjs` holds `sat-reading.ts` to it. Nine figure titles changed with their alt text
  (`build-sat-figures.mjs`). `centre` as a property name in the figure code is unchanged.
- A fraction key whose truncated decimal ends in zero (8/17 → 0.470) lists that form with its zero; the numeric matcher then
  requires as many decimals as the key form has, so 0.47 stays wrong (`satGridAnswers`, `filled` in `engine.ts`).
