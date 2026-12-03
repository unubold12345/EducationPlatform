# TOEFL Reading Lab tests 01-10 - offline authoring pack

Ten complete TOEFL iBT Reading sections in the format ETS introduced on 21 January 2026, written on 2026-11-30 with
Claude Code (Opus 5.5) for Workshop → TOEFL → Reading (`/labs/toefl-reading`, owner request "make 10 real full toefl
reading test for toefl reading lab"). Same blueprint as the nine TOEFL mocks' Reading ([../toefl-mocks/README.md](../toefl-mocks/README.md)),
with new content: no topic, text or situation of a mock or of another test.

| Test | Paper (with key) | Academic passages (Module 1 · Upper) | Complete the Words (Module 1 ×2 · Lower · Upper) |
| --- | --- | --- | --- |
| 01 | [test-01](test-01.md) | How Camels Cope with the Desert · The Wisdom of Crowds | camouflage, compound interest, moon phases, cognitive dissonance |
| 02 | [test-02](test-02.md) | The Colors of Autumn Leaves · The Box That Changed Trade | greenhouse effect, division of labor, rivers, social mobility |
| 03 | [test-03](test-03.md) | Ants That Farm · From Wolf to Dog | fermentation, the census, rainbows, linguistic relativity |
| 04 | [test-04](test-04.md) | When the Night Disappears · Tea's Journey Around the World | hibernation, tariffs, the ancient Olympics, groupthink |
| 05 | [test-05](test-05.md) | The Mongolian Ger · Who Is in the Mirror? | erosion, the stock market, recycling, the bystander effect |
| 06 | [test-06](test-06.md) | Forests at the Edge of the Sea · From Running Machine to Safety Bicycle | symbiosis, copyright, thermometers, gentrification |
| 07 | [test-07](test-07.md) | Why Young Animals Play · Drinking Water from the Sea | friction, crowdfunding, the wheel, the Doppler effect |
| 08 | [test-08](test-08.md) | The Hidden Voices of Elephants · The Memory Palace | the circulatory system, barter, lighthouses, the anchoring effect |
| 09 | [test-09](test-09.md) | Farms That Grow Upward · Languages of the Hands | magnetism, archaeology, calendars, the prisoner's dilemma |
| 10 | [test-10](test-10.md) | From Bitter Drink to Candy Bar · Why Do We Yawn? | the nervous system, supply chains, maps, dialects |

## One test

| Module | Tasks | Questions | Time |
| --- | --- | --- | --- |
| Module 1 (routing, everyone) | 2 Complete the Words paragraphs, 4 Read in Daily Life texts (2, 3, 2, 3 questions), 1 academic passage (5) | 35 | 20 min |
| Module 2 Lower (under 21 right in Module 1) | 1 Complete the Words paragraph, 2 daily-life texts (2, 3) | 15 | 9 min |
| Module 2 Upper (21 or more right) | 1 Complete the Words paragraph, 1 harder academic passage (5) | 15 | 9 min |

A student meets 50 questions in 29 minutes. Every test uses at least five daily-life formats. Each choice question
has a Mongolian explanation and, in most, the sentence of the text that proves the answer; each gap note names the word.

## Files

- `_source/testNN.py`: the test (constructors in `_source/parts.py`; the brief the writers followed is `_source/AUTHORING.md`).
- `_source/build.py`: validates and builds. Run from the repository root:
  - `python -B MockExmps/toefl-reading-lab/_source/build.py`: validate all ten, write the site files
    `src/modules/reading-lab/toefl-tests/NN.json` (keys included; server code only) and the papers `test-NN.md` here;
  - `--check NN`: validate one test (cross-checked against the rest and the mocks), write nothing;
  - `--screen`: also list dictionary words that fit each gap (needs `node_modules/harper.js`);
  - `--sheets DIR`: also write key-free solver sheets `DIR/sheet-NN.md` and their keys `DIR/keys/key-NN.json`.
- `test-NN.md`: the reviewer paper with every key, explanation and quoted evidence. Do not give it to students.

## Checks (2026-11-30)

- `build.py`: blueprint and numbering, one-word gaps cut as in the mocks, gap notes, key spread (18-33% per letter),
  the key never the longest or shortest option in more than 36% of a test's choice questions, quotes found in the text,
  word-overlap and topic cross-checks against the mocks and the other tests.
- Key-free blind solves by a second model (Claude Sonnet 5.5): round 1 on each test as it was finished (455 of 455
  items over tests 01-07 matched the key), round 2 on all ten after those fixes (648 of 650; both misses were the
  solver's slips), round 3 on the 38 items changed after round 2 (38 of 38, nothing flagged). The fixes the solvers'
  notes led to are listed in `docs/project/reading-lab.md`. No teacher has reviewed the tests yet.
- Every weekday and date pair in a daily text fits one calendar year; no explanation calls its keyed option wrong.
- Per sitting (2026-12-01): no fixed length guess (always the longest, 2nd, 3rd or shortest option) scores over 36 % in
  Module 1 + Lower or Module 1 + Upper (`build.py`, `tests/reading-lab-toefl-tests.test.mjs`). Two sittings were at 37 %;
  one distractor each was shortened (test 01 "To meet privately with a teacher", test 02 "It charges for the first walk.").
- Full re-check (2026-12-01, owner: "check again ... until there is nothing to fix"): a fresh key-free solve of all
  650 items (Claude Sonnet 5.5; 648, both misses letter-count slips) and a keyed review of all ten papers, English and
  Mongolian. No key changed. Fixed: test 09 item 28 option C now "Only local high school students" (high school
  students who live in the city can enter); test 08 "Saturdays at 8:00 a.m."; test 05 item 33 quotes the sentence it
  asks about; Mongolian explanations in tests 01, 02, 03, 06, 07, 08, 09 and 10 (a keyboard called "гарын үсгийн
  самбар", garbled or weak reasons for ruling a distractor out); the passive is now "үйлдэгдэх хэв" in every gloss.
  The edited items were solved and reviewed again (48 of 48) and the last two wording notes fixed.
- Answer letters redrawn (2026-12-03, Claude Code, Opus 5.5): the keys had run in fours (each letter once in 46 of 50 runs of four), so
  `scripts/maintenance/toefl-workshop-rekey.py` swapped 192 keys with the option at their new letter and those two letters
  in the Mongolian explanation; nothing else changed. `build.py` (the mocks' `check_keys`) now refuses more than one such
  run in a module of up to 15 questions, two in a longer one. `src/modules/reading-lab/toefl-rekey.json` carries saved progress over.
