# Exercise figures, recheck after the fixes (2026-12-07)

Read-only recheck by Claude Code (Fable 5.2), owner request: "recheck figures, check very good and serious." It follows
the [first check and its fixes](./figures.md) (commit `f04dbb6a`). The recheck itself changed nothing. The owner then
said "fix them": all twelve findings are fixed, see [What was done](#what-was-done-2026-12-07) at the end.
Working files (scripts, contact sheets, checker reports, notes) are in the ignored folder
`artifacts/figure-recheck-2026-12-07/`; a `#number` below is the figure's index in `inventory.json` there.

Proof marks: **script** = computed from the figure file and the question data; **seen** = I looked at the enlarged
figure with its question, options, key and explanation; **page** = opened in a real timed sitting on the 3001 preview.
A checker's eye is not counted as proof.

## Result

The 29 fixes hold: every changed figure does what its fix was meant to do, nothing else in those files changed, and no
committed figure file was overwritten. Twelve things are left: four that affect the answer and eight that do not.
Three of the twelve are side effects of my own fixes (R3, R4, R5); the rest are cases the fixes did not reach or that
the first check missed.

### Affect the answer

| # | Where | What | Origin | Proof |
| --- | --- | --- | --- | --- |
| R1 | Biology 2022 q7, papers b1/b2/b3 (#1851, #1880, #1909) | "Read the value from the graph": the keyed value is not on a grid line and another option is 1 away. b1: key 50 between the lines 40 and 60, option 49. b2: key 24 above the top line 20, with no line there, option 25. b3: key 36 between 30 and 40, option 35. | Fix B10 made the axis numbers round (they were 13.8, 27.6 …), which helped, but did not put the keyed value on a line. The 2021 q23 twins (keys 20 and 30) are on a line. | script, seen, page (#1880) |
| R2 | Biology gene-cloning question, 9 papers (2021 q43 ×3, 2024 q43 ×3, 2025 q44 ×3; #1781 …) | The question asks for the order of five steps. The strip above it shows «Вектор + ген → Хувиргалт → Өсгөвөр → Ялгах → Цэвэрлэх»: join, insert, culture, purify. Only the keyed option keeps that order. | Fix A7 removed the box numbers that clashed with the step numbers; the strip still gives the order. Missed as a give-away in the first check. | script (9 of 9), seen |
| R3 | Chemistry 2022 q5, papers c1/c2/c3 (#2339, #2354, #2369) | Five collision panels, pick the effective one. Only the keyed panel (C, A, D) has an approach arrow; the other four have none. | Side effect of fix A2: the old file had two arrows, on the keyed panel and on its mirror image E. E was redrawn without one. | script (one arrowhead per file, two before), seen |
| R4 | Mathematics 2019 q24, papers m1–m5 (#112, #115, #118, #121, #124) | The number for the base side (6, 8, 10, 12, 14) sits between M and B, where it reads as the length of MB, half the side. Solving with that reading gives a listed wrong option in all five papers (side 10: 10√5 instead of 5√5). The text does state the side. | Side effect of fix B4, which moved the number off the letter M. | script (positions), seen, page (#118) |

### Do not affect the answer

| # | Where | What | Origin | Proof |
| --- | --- | --- | --- | --- |
| R5 | Mathematics 2017 q29, m4 and m5 (#90, #97) | The line y = kx runs through the tick labels next to the origin («−1», «−2»). | Side effect of fix B6 (the redraw to where the curves cross). | seen, page (#97) |
| R6 | Mathematics 2017 q29, m3 (#83) | The curves meet in the corner of the frame at y = 5 while the ticks stop at 4. m3, m4 and m5 have no x ticks; m1 and m2 show −1 and 1. | Not reached by B6 (m3 was not redrawn). | seen |
| R7 | Chemistry 2025-c3 task 2.4 (#2487) | «Урвал 1 (a)» lies on its arrow. | Not reached by B9: c1 and c2 were redrawn, c3 was not. | seen, page |
| R8 | Chemistry 2022 q5 (the R3 figures) | The bond line of the reagent is drawn through its two atom symbols; in the side-on panel the two reagent circles overlap each other and an H atom. | First check missed it. | seen, page (#2339) |
| R9 | Physics Part II task 3, 30 figures (e.g. #307) | «R» sits on a field cross and on the dashed radius. | I rejected this in the first check; it is real, and small. | seen, page |
| R10 | 7 Chemistry figures narrower than 480 units (2021 q37 ×3, 2025 q32 ×3 ionisation chart; 2026-c2 task 2.3) | On a 390 px phone their lettering is 6.3–6.5 px and they get no «Зургийг томоор харах» link, because `figure.tsx` gives it from width 480. | First check missed it. | script, code read |
| R11 | Chemistry 2025-c1 task 2.3 (#2444) | The last row label of the second table, «Устай урвалын уусмалын pH / хүчил-суурийн шинж», is wider than its cell: its first and last letters sit on the cell borders. | First check missed it. | script (262 units of text in a 260-unit cell), seen |
| R12 | Chemistry 2025-c3 q19 (#2495) | The ammonia is collected in an upright open beaker, the drawing used for Cl₂ and CO₂ in the c1 and c2 twins; ammonia is lighter than air. The question asks only for the drying agent, so the key (CaO) stands. | First check missed it. | seen |

Cosmetic, listed so nobody reports them again: tick labels under a curve in a few Mathematics graphs (#163 «5» at the
crossing, #203, #277, #126, #210, 2022 q7); #1086 «(3, 2)» touches the x axis; #100 (2018 task 2.4) the height «2» sits
where edge B₁A₁ crosses the axis; #40 «D» and «24√2» read as one label; #150 (2022 task 2.3) «10» between F and B in the
original file; #143/#148 only the y axis is drawn; #734 «x = 3 см» has no dimension line; 28 Biology charts have data
above the top tick (only R1 matters); #1771 numbers cell parts the question never uses.

## What was checked, and how

2,652 figure uses now (2,684 before; 32 figures were removed by the fixes): ЭЕШ Physics 1,363, Biology 586, Chemistry
312, Mathematics 305, free ЭЕШ mocks 3, SAT Math 79, free SAT 4. Ignoring numbers that differ between variants they are
889 distinct drawings: 154 hold a changed figure, 735 hold none.

**The fixes themselves**

- **script:** the fix commit modified or deleted 0 tracked figure files and added 453. All 2,566 built ЭЕШ figures equal
  the drawing in their offline pack. Each of the 453 changed figures was compared with its pre-fix file: 36 kinds of
  difference, each one the intended edit, no stray text change. The 32 questions that lost a figure read complete
  without one.
- **seen:** all 154 changed drawings, one per shape, with keys recomputed (collision panels, lone pairs, enthalpy
  cycles, mechanism arrows, chromatograms, refraction, parabola crossings, schemes).

**Every figure, by script**

- Chromium measurement of all 2,652: 0 parse errors, 0 blank, 0 text leaving the drawing, text over text 78 → 0,
  labels struck by other ink 379 in 266 files → 154 in 94 files (what is left is R7–R9 and the cosmetic list).
- Text size from the viewBox scale: on a desktop the smallest lettering is 9 px or more except Chemistry (82 uses at
  6.8–9 px) and Physics (155 uses at 8.3–9 px). On a phone 1,667 uses fall under 7 px; all but the 7 of R10 have the
  enlarge link.
- Numbers: Physics 155 charts with point labels (labels at their plotted points, even ticks, 20 impulse areas and 15
  force-at-time values equal to their keys); 55 specific-heat tables (key is the true largest or smallest, no tie); 45
  two-wire field figures (symbols as the text says, point where the text says, net direction equals the key); 55
  energy-level diagrams (drawn arrows equal the text's transitions, keys recomputed). Biology 66 charts (even ticks,
  grid lines at the labels; R1). Mathematics 15 graphs follow their equations (worst 0.004), 5 stem-and-leaf ranges.
  SAT 10 line slopes and 8 parabolas equal their keyed equations. 3,161 label values against their question text: none
  contradicts it.
- 75 figures whose options are lettered panels were scanned for a mark only the keyed panel carries: 9 flagged, 6 seen
  and fine, 3 are R3.

**The 735 unchanged drawings, second look**

- **seen by me:** SAT 32, Mathematics 84, Biology 137, each with its question and the key recomputed.
- **Sonnet checkers** (blind, from contact sheets): Physics 256, Chemistry 226. Physics: no defect
  reported; I recomputed a sample of 30 drawings (5 sheets) and the three scripted families above, which agree.
  Chemistry: four reported; I checked each. Two are new and real (R11, R12), one was already R7, and one was wrong
  and is rejected: #2434 (2023-c3 q13) was reported as a magnesium atom where the key needs sodium; the file has 2, 8, 1
  electrons, sodium, and the key Na₂O is right (script count per shell, seen).
  The checker's sheets showed six parts of each task; the last two parts of the 45 eight-part Chemistry tasks I read
  against their figures myself (property tables, schemes, Maxwell–Boltzmann panels): consistent.

**On the real page**

- All 2,652 figure URLs on the 3001 preview answer 200 as `image/svg+xml` with the same bytes as the files.
- 8 figures opened in timed sittings on a desktop and a 390 px phone (one local `@example.invalid` account, deleted
  afterwards): drawn sizes equal the script's, R1, R4, R5, R7, R8, R9 seen as a student sees them.

## What was done (2026-12-07)

Owner: "fix them". Each finding got a test in `tests/figure-fixes.test.mjs` (R1 … R12) that failed before its fix. A
changed drawing is a new `<key>.<sha8>.svg` beside the published one; the built paper and the offline pack were edited
together, and the builder was not run. Fix script and log: `artifacts/figure-recheck-2026-12-07/fixR.py`, `fixlog.json`.

| # | Fix |
| --- | --- |
| R1 | b1: a labelled grid line every 10, so 50 is on a line. b2 and b3: the labelled lines stay (step 10) and a fine line is added every 2, so 24 and 36 lie on a line; b2's lines go on to 28, past the plateau. The curves are unchanged. |
| R2 | The strip is removed from the nine questions (the file stays for old results). The question reads complete without it. |
| R3, R8 | No panel has an arrow. The reagent's bond is drawn under its two atoms, so it shows only between them; the atoms are 24 units or more apart; in the side-on panel the alkene is moved right so the reagent no longer touches an H atom. |
| R4 | The side length is under a dimension line that runs from A to B. The letter M, which the segment MO ran through, is moved to the left of its point. |
| R5, R6 | m3, m4 and m5 are drawn again from the formulas: the crossing at (±1, ±k) is inside the frame, x has ticks at −1 and 1, and the labels of the negative y ticks are on the right of the axis, clear of the line. |
| R7 | «Урвал 1 (a)» is beside its arrow. |
| R9 | «R» is moved right, clear of the field crosses (30 figures). |
| R10 | `figure.tsx` gives the phone link from a stored width of 440 instead of 480: the 7 figures and 18 other uses get it. |
| R11 | The label is on two lines inside its cell. |
| R12 | The tube goes down and rises into an inverted vessel. |

47 new figure files, 9 figure references removed, 55 built papers and their packs changed; no published file was
overwritten or deleted.

Checked after the fixes:

- **script:** the 29 figure tests pass. Built papers and packs agree for all 2,557 ЭЕШ figures. Chromium measurement of
  the 47 new files against the files they replace: labels struck by other ink 67 → 0, none leaves the drawing, no text
  over text. The lettered-panel scan no longer flags the three R3 figures (6 flagged, the 6 seen and fine before). 18
  Mathematics graphs follow their equations (15 before: m3–m5 of 2017 item 29 now have both scales).
- **seen:** every new drawing enlarged; the two fine-line charts also at phone width.
- The Biology number script still lists b2 and b3 as "read between grid lines": it counts labelled lines only. The R1
  test counts every line.

## Not done

- The generators and the packs' drawing instructions are not updated, as with the first fixes: a figure generated again
  would lose its fix and the tests would fail.
- Not pushed. Committed as `a5c1e85f` and on the 3001 preview since 2026-12-07.
- The 3001 preview was found stopped during the recheck (no listener, cause unknown, nobody held it). It was started
  again from the same build, without a rebuild.
