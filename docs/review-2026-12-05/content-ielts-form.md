# ielts-academic-03 content review (read-only)

Source used: `ielts-academic-03` is NOT in `src/modules/exams/ielts-forms.json` (that file holds only 07-12 and has no 03). Form 03 is assembled in `definitions.ts` from `ielts-listening.ts`/`ielts-reading.ts`/`ielts-writing-data.json` -> `ielts-revisions.ts` -> `additional-definitions.ts` -> `ielts-hard.ts` (hardenIelts), with Listening replaced last by `ielts-real/03.json` (owner's recorded set, source "test-07", audio rev 4, `ielts-real-audio.json`). I extracted the final definition (version 4) through `tsx` into `agentIE/f03.json` and reviewed that. Explanations are in English throughout.

## Listening (40 items: 40 checked, 38 agree, 0 wrong keys, minor accepted-answer gaps only)

General: the four scripts are in `ielts-real/03.json`, one pass each, answers occur in question order with natural distractors (7.50 vs 10.50, 5,850 m vs 12,000 ha, jeeps vs horses, activity room vs films/IT centre). All "choose THREE/TWO" sets check out (Q16-18 cameras/pens/worksheets; Q19-20 films/computer games; Q25-27 field trip activities/geographical features/plant and animal life). Note: this Listening is a recording of a published test (script says "Test 1", source "test-07"), not an original form; the brief says "original". Owner decision, flagged only.

Explanations (all 40) are only "Answer: <key>": they do not cite the script place or explain distractors. Q3 and Q5 show lower-cased/normalised text ("48 north avenue", "01674553242"). Wording/format only.

### Listening problems

- **ielts-academic-03 · L4 (postcode) and L5 (telephone)** · accepted-answer gap — script reads the characters one by one ("W-S-6. 2-Y-H", "0-1-6-7-4-5-5-3-2-4-2"), so any grouping is correct; the matcher only trims and lower-cases. Current lists: `WS6 2YH`, `WS62YH` / `01674 553242`, `01674553242`. Add `WS6-2YH`, `WS62 YH` and `01674-553242`, `01674 553 242`, `01674 55 3242`; better, strip spaces and hyphens before comparing for these two items.
- **L6** · accepted-answer gap (low) — script "Ticket, six pounds, includes drinks in the garden" after "Free refreshments." A candidate may write `free drinks` / `free refreshments` (two words, within limit, both heard). Add `free drinks`, `free refreshments`.
- **L10** · accepted-answer gap — list has `50%`, `50 per cent`, `50 percent`. Add `50 %`, `fifty per cent`, `fifty percent`, `fifty %` (script says "a 50% discount"; digits vs words).
- **L12** · accepted-answer gap and guessable — add `the 25th of December`, `december the 25th`, `25 dec`. The gap ("the only day the museum is not open") is also answerable from general knowledge ("Christmas Day") without listening, and `christmas day` is not accepted (uncertain whether you want it accepted; the script never says it). Low severity.
- **L11** · accepted-answer gap (uncertain) — `1.30` and `1:30` accepted; a candidate may write `1 30` or `13.30` (the stem says p.m., so `13.30` is arguably wrong). Optional: add `1 30`.
- **L33** · accepted-answer gap — key `impact`, accepted `effects`; the script says "the impact of those on our planet". Add `impacts` (fits "their ___") and `effect`.
- **L37** · accepted-answer gap (low) — "identify ____ e.g. cause and effect": script "look for patterns". `pattern` (singular) fits the gap grammatically; add `pattern`.
- **L38 and L40** · wording / guessable (uncertain, low) — "will always have some ____" (distortion) and "monitoring ____ conditions" (weather) can be guessed from general knowledge; `environmental conditions` also fits Q40 grammatically, though the script says "information they give us about the weather". Keys are right; no fix needed beyond awareness.
- **L1-L40 explanations** · wording — every explanation is just "Answer: <key>": no script location, no reason a distractor fails (e.g. 7.50 vs 10.50, 5,850 m vs 12,000 ha, jeeps vs horses). Q3/Q5 display lower-cased/normalised text. Add one sentence citing the script line per item.
- **L-whole set** · format (note) — the recordings are a published test (script says "Test 1", source "test-07"), not original material; no MCQ-type map/plan/matching task, so type mix is Form completion + MCQ + two multi-select sets + notes completion, which is realistic for Cambridge Part 1-4.

Keys verified correct against the script: Q1 video, Q2 hear clearly, Q3 48 North Avenue, Q4 WS6 2YH, Q5 01674553242, Q6 drinks, Q7 pianist, Q8 10.50, Q9 four, Q10 50%, Q11 1.30, Q12 25 December, Q13 car park, Q14 45, Q15 tables, Q16-18 cameras/pens/worksheets, Q19-20 films/computer games, Q21 re-ordered, Q22 shortened sentences, Q23 separate points, Q24 movies, Q25-27 field trip activities/geographical features/plant and animal life, Q28 12,000, Q29 horses, Q30 caves, Q31-40 all present verbatim and in order. Word limits respected for every key. MCQ key positions: C,B,A,C,A,B (fine).

## Reading (40 items: 40 checked, 40 agree with the key; 0 wrong keys, 0 FALSE/NOT GIVEN disputes)

Passage lengths: P1 731 words, P2 746, P3 758 (all inside 700-950, but at the low end). Type mix: 12 one-word gap fills (Q1-4, 14-17, 27-30), 9 TRUE/FALSE/NOT GIVEN (5-7, 18-20, 31-33), 12 matching information to paragraphs (8-11, 21-24, 34-37), 7 MCQ (12, 13, 25, 26, 38, 39, 40). Gap fills and TFNG are in passage order; every gap answer is a verbatim passage word within the one-word limit. TFNG checked: Q5 FALSE ("specific recent cases rather than general predictions about ... an ideal future" contradicts "estimate how often ... if the timetable suited them"), Q6 NOT GIVEN (D never compares with earlier years), Q7 TRUE, Q18 TRUE, Q19 FALSE ("Tutors explained why examples were arranged this way"), Q20 NOT GIVEN (reminded not to disturb; no one is said to have), Q31 TRUE, Q32 NOT GIVEN (effect of enlarging never reported), Q33 FALSE ("did not justify inventing missing testimony"). Each matching item has one clear paragraph; MCQ keys sit at B,A,B,D,C,A,D; matching keys E,D,G,H / F,D,C,E / B,C,D,F; TFNG F,NG,T / T,F,NG / T,NG,F: well spread.

### Reading problems

- **ielts-academic-03 · Q1-4, 14-17, 27-30** · wording (difficulty) — all twelve gap fills are near-verbatim lifts ("employment, schooling and medical services" -> "work, ____ and health care"): one-word matches found by skimming, with almost no paraphrase. Real Academic gap fills require paraphrase. Fix: reword the stems away from the passage wording for at least half.
- **Whole section** · format (test level) — no matching headings, no Yes/No/Not Given (the instructions mention YNNG but none is used), no summary/sentence-ending/multi-select tasks; three of the four types are low-inference. Passage 3 is not noticeably harder than Passage 1: all three share the same abstract "evidence, uncertainty, accountable decisions" register and the same eight 90-word paragraph pattern, so there is little difficulty progression. Suggest: make P1 plainer, give P3 a YNNG set and a matching-headings set.
- **Passage texts** · wording (low) — each begins "The fictional island / A fictional field course / A fictional design museum"; real passages do not label themselves fictional.
- **Explanations** · English, correct and reach the key in every item (they quote the passage sentence); matching explanations name no paragraph letter explicitly but quote the line. Fine.

## Writing (2 items: 2 checked, both sound)

Task 1 is a table (no figure SVG referenced). Data is consistent: shares sum to 100 in 2010, 2018 and 2025; kWh figures check (heating 45% of 4000 = 1800, 30% of 5200 = 1560; appliances 25% of 4000 = 1000, 40% of 5200 = 2080, "more than doubled" true; lighting 800 -> 520). Prompt is exam-like, 150 words, overview-demanding; mixing a percentage split with a kWh total is a good trap and the explanation covers it. Task 2 is a single "to what extent do you agree" question, clear and exam-like.

### Writing problems

- **ielts-academic-03 · iw-3-2-v1 (Task 2)** · wording (topic repetition) — museums/preserving objects, the same topic as Reading Passage 3 (and "interactive feature" echoes P3 para E), Speaking Part 1 Q3 and all of Part 3. A real test does not repeat one topic across modules; candidates get vocabulary from the reading. Fix: change Task 2 to an unrelated topic (e.g. public transport funding, remote work).

## Speaking (12 prompts: 12 checked, 9 fine)

### Speaking problems

- **is-3-part1-2, is-3-part1-3, is-3-part1-5 (Part 1 Q3, Q4, Q6)** · wording — "Do you enjoy visiting museums?", "How do you usually learn about the past?", "What would you like to know about your town's history?" pre-empt the Part 2/3 topic (objects, history, museums). Real Part 1 uses different familiar topics from Part 2. Q4 is also unnatural for Part 1. Fix: replace with e.g. weather, neighbours or shopping questions.
- **is-3-notes-v1 / is-3-part2-v1 (cue card)** · format — one running sentence, not the standard "Describe ... You should say: ... and explain ..." bullet card. Fix: set the four points as separate bullets.
- **Part 3 (all five)** · wording (low) — correctly follow the Part 2 topic, but four of the five are about museums/curation (restoration, digital collections, who decides what a community preserves) rather than the personal/sentimental value of objects set in Part 2 (only Q1 stays on that). Add one question on sentimental value or consumerism.

## Test level and quality note

- Keys: no wrong keys found in 80 Listening/Reading items; all problems are accepted-answer variants, guessable gaps and wording.
- Level: Reading is easier than a real test (verbatim gaps, low-inference types, flat difficulty); Listening is a genuine recorded test; Writing Task 1 is good.
- Biggest content issue: one museum/objects topic runs through Reading P3, Writing Task 2 and Speaking Parts 1-3.
