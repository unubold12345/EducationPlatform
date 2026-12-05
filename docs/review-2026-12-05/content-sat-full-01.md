# sat-full-01 content review (read-only)

Source: src/modules/exams/sat-reading.ts and sat-math.ts (module ids `sat-rw-<first|lower|higher>-N-v1`, `sat-math-<route>-N-v1`). Figures checked: public/sat-mocks/sat-math-first-20/21/22-v1.svg and sat-math-lower-8/20/21/22-v1.svg. All solved independently against the key; stored option order is shuffled by balanceKeys, so keys below are by content. Helper scripts: tmp/agentSAT/.

## R&W Module 1 (first)
27/27 checked, 27/27 agree with key, no wrong-key or two-answer item. Problems are wording/weakness only.
- **sat-rw-first-8** · weak distractors — key ("A-coated panels consistently lost less metal") only restates the premise (A had less corrosion); the distractors contradict the stated random assignment. Fix: make the key a new, independent finding (e.g. "In a second rack the A-coated panels again showed less pitting after six months").
- **sat-rw-first-12** · weak distractors / wrong explanation — key restates the numbers; "May's 55 mm exceeded both April and June" is true but irrelevant, and the explanation does not say so. Fix: add "that statement is true but does not bear on which month was largest" to the explanation.
- **sat-rw-first-1, -3, -4 (explanation), -13, -15, -21, -24, -25** · wording — British spelling: catalogue, organised, organisation, neighbourhood, recognise, traveller, metres/metre, emphasise. Fix: catalog, organized, organization, neighborhood, recognize, traveler, meters/meter, emphasize.
- **sat-rw-first-9, -12, -13** · wording — "In a fictional survey", "fictional station", "In an original poem": the real SAT never labels passages this way. Fix: delete "fictional"/"original".

## R&W Module 2, easier (lower)
27/27 checked, 27/27 agree with key.
- **sat-rw-lower-13** · format / weak distractors — "Which trait ... Persistence" (options Carelessness, Dishonesty, Indifference) is not a Digital SAT Information and Ideas type; all three distractors are absurd. Fix: replace with an inference item about the story, or at least use plausible traits (Curiosity, Optimism, Impatience).
- **sat-rw-lower-8, -9, -11** · weak distractors — the key restates the passage almost word for word (more evening visits; higher meter reading; fourth bus 27), so the item is a keyword match. Fix: give the passage a result that needs one step of reasoning (e.g. compare rates, or two sites) rather than the claim itself.
- **sat-rw-lower-23** · weak distractors — Therefore / For that reason / Consequently are three synonyms, so two clues rule out all three. Fix: use one continuer (Moreover) and one contrast distractor.
- **sat-rw-lower-24, -25, -27** · weak distractors — "notes" items whose key repeats a word from the goal (Beginners / taller / earlier); the three wrong sentences are single unrelated facts. Fix: make at least one distractor address the goal partly (e.g. a sentence with a beginner-related fact that is not about requiring no experience).
- **sat-rw-lower-3, -4, -9, -11, -13, -14, -17, -20, -21, -24, -25** · wording — British: organisation, colour, behaviour, centre, organisers, organise, neighbourhood, metres, emphasises, rubbish (US: trash). Fix to US forms.
- **sat-rw-lower-7, -9, -13** · wording — "An original poem", "A fictional trial", "An original story": remove labels.

## R&W Module 2, harder (higher)
27/27 checked, 27/27 agree with key.
- **sat-rw-higher-9** · weak distractors — key restates the passage's own figures (moisture at three sites, cooling at two). Fix: ask for the inference instead (e.g. what the data suggest about leaf litter and moisture).
- **sat-rw-higher-14** · wrong explanation (incomplete) — two distractors are true statements (4 weeks is 3 points above 2 weeks; 58% is about 2.9 times 20%); the explanation does not say they are true but irrelevant. Fix: add that sentence.
- **sat-rw-higher-3, -5, -6, -7, -8, -11, -15, -16, -20, -24, -26** · wording — British: Standardising/standardisation, specialised, characterises, criticised, organised, colour/coloured, catalogued/catalogue, digitise/digitised/digitising/digitisation, emphasise. Fix to US forms (digitize etc.).
- **sat-rw-higher-6, -9, -12, -14** · wording — "In an original poem", "fictional sites/dataset/experiment": remove labels.
- **sat-rw-higher-25, -27** · weak distractors (minor) — key is the longest, most explicit sentence; wrong options are shorter and visibly incomplete. Fix: lengthen one distractor.

## Math Module 1 (first)
22/22 checked, 22/22 agree with key. Figures first-20/21/22 match the items (circle d = 10, legs 5 and 12 with hypotenuse 13 ratio 5:12 exact, similar triangles bases 2 and 5, ratio 2.5 both ways).
- **sat-math-first-4** · wording — "kilometre/kilometres". Fix: kilometer(s).
- **sat-math-first-19** · weak distractors — absolute wording ("guarantees every estimate is exact", "guarantees every student answers") makes the key obvious. Fix: soften the distractors.
- **sat-math-first (whole module)** · difficulty — nearly every item is one-step (4x+7=39, slope, 2x2 system, difference of squares). Real Module 1 has a mix up to hard items; routing to "harder" is then driven by easy mistakes. See notes.

## Math Module 2, easier (lower)
22/22 checked, 22/22 agree with key; figures lower-8 (points (0,2),(3,8) on grid, slope 2), lower-20 (9 by 4), lower-21 (angles 45 and 65 exact), lower-22 (5, 3, 4) all match.
- **sat-math-lower-4, -6, -19** · wording — "litres", "kilometres" (also higher-2). Fix: liters, kilometers.
- **sat-math-lower-1 to -22** · test level — twins of Module 1 (see notes): lower-1 vs first-1, -7 vs first-7, -12 vs first-12, -13 vs first-13, -14 vs first-14, -15 vs first-15, -18 vs first-18 (both key 1/4). A student routed lower sees near-repeats.

## Math Module 2, harder (higher)
22/22 checked, 22/22 agree with key (keys verified: k=6, 6 L, a=2, 32, 12, 20, 5, 8, 36, 5, V(t+5), x-1, 5, 2, x^2, unchanged, 19, 8/17, 3, (3,-2), 5/12, 162).
- **sat-math-higher-18** · accepted-answer gap (low, known limit) — 8/17 = 0.470588; the SAT also accepts the truncated 0.470 (fills the box). Answers list 8/17, 0.4705, 0.4706, 0.471 but not 0.470, because value comparison would then also accept 0.47 (which the SAT does not). Fix only if the matcher can compare the typed string for this item; otherwise leave. Uncertain whether worth changing.
- **sat-math-higher-11** · wording — "after t years plus another 5 years" is awkward. Fix: "after t + 5 years" or "after 5 more years than t".
- **sat-math-higher-15, -19, -20** · difficulty — exponent product, residual and circle-centre reading are as easy as Module 1 items. Fix: replace -20 with (x-3)^2+(y+2)^2=36 asking for the radius of a rewritten x^2+y^2-6x+4y=23, and make -19 use a table.
- Harder than lower: yes overall (items 1-14 are clearly multi-step), but the geometry/data items do not follow.

## Test-level notes
- Key letters (multiple choice): R&W first A6 B7 C7 D7; lower A7 B7 C6 D7; higher A6 B7 C7 D7. Math first A4 B4 C4 D5 (5 numeric); lower 4/4/4/4 (6 numeric); higher 4/4/4/4 (6 numeric). No run of three. Fine.
- Key is the unique longest option: R&W 7/27, 6/27, 7/27 (about chance); math 1, 0, 0 of the multiple-choice items. No length tell, but no key exceeds 1.3x the others' average length.
- Domains: R&W each module CS 7, II 7, SE 7, EC 6 (matches blueprint); Math each module Algebra 8, Advanced 7, PSDA 4, Geometry 3 (matches). Pretest items are 6 and 19 in every module (fixed positions, unlabelled to students? not checked).
- Repetition of test points across modules (R&W): colon-before-list is item 17 in all three modules; semicolon item 18 in all three; dangling modifier item 19 in all three; parallelism item 21 in all three; "whose" in first-16 and higher-16; past perfect in first-20 and higher-20. Theme repetition: catalogue/archive/collection passages (first-1, first-11, lower-10, higher-7, higher-26), repair/unfinished-object poems (first-7, lower-7). Math: probability 1/4 in first-18 and lower-18; exponents (first-15, lower-15, higher-15); "For x != ..., simplify" in all three; minimum-value item in first-14, lower-14, higher-10.
- Missing format coverage: no R&W item uses a table or graph (rainfall, buses, germination are given in text), no comma-usage items (the most common real SEC test point), no pronoun or modifier variety beyond the above, no hyphen/apostrophe items. Math has no data-table, scatterplot or two-way-table item and only one trigonometry item (higher-21); only 7 figures in the whole mock.
- Module 1 difficulty is low in both sections (all R&W vocabulary and Math first-order), so the adaptive split is weak; Math first ~ Math lower in level.
- Passage lengths all within 25-150 words (about 35-60); shorter than the typical real passage.
- Systemic: British spelling in 40+ ids (list above), "fictional/original" labels, "Give a fraction or decimal" on numeric items (not SAT wording; harmless).
