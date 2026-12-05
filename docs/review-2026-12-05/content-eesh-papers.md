# EESH papers review

## eesh-math-2026-m3
Verdict: 54 items checked (36 MC + 18 part-2 sub-items); 54 agree with the key; 0 wrong keys; 5 weak-explanation/wording notes. Figures (q7, q8, q35, t2-2, t2-3) exist and LaTeX-free text is intact. Part-2 matcher is value-based (fractions/decimals/equivalent expressions accepted), so no accepted-answer gaps found.

- **eesh-math-2026-m3 · 9** · wrong explanation (thin) — Key D (sin165°=sin15°=(√6−√2)/4) is right, but the explanation never states this and does not reach the key. Fix: "sin165°=sin(180°−15°)=sin15°=sin(45°−30°)=sin45°cos30°−cos45°sin30°=(√6−√2)/4."
- **eesh-math-2026-m3 · 23** · wrong explanation (thin) — Key B [[-1,0],[0,1]] is right (clockwise 90° = [[0,1],[-1,0]]; reflection in y=x = [[0,1],[1,0]]; product reflection·rotation = [[-1,0],[0,1]]), but the explanation gives only the multiplication order. Fix: add the two matrices and the product.
- **eesh-math-2026-m3 · 20** · wording — explanation line "Дундаж 5+b+0.6=31/5" is not a valid identity as written (E=5a+6b+2.1). Result a=0.1 is right. Fix: "E=5(a+b)+b+7·0.3=3.5+b+2.1=31/5 ⇒ b=0.6, a=0.7−0.6=0.1."
- **eesh-math-2026-m3 · 21** · wording — explanation says "Oy-ийн хувьд тэгш хэмтэй" for (3) but never evaluates (2) explicitly (it does give range [4;6]); fine, only terse. Key 1,4 correct. Optional.
- **eesh-math-2026-m3 · 2.1 (group statement)** · wording — the group text "u=x−3,f(x)=3+(3u−4)/(u−2)" mixes u and x; a student sees f defined through a helper variable. Better: "f(x)=3+(3(x−3)−4)/((x−3)−2)=(6x−28)/(x−5)". Also all six sub-items share one identical explanation that never computes f(6), f⁻¹(8) or the excluded values 5 and 6; add per-item lines (f(x)=6+2/(x−5); f(6)=8; range excludes 6; x²−11x+28=0 ⇒ 4, 7).
- **eesh-math-2026-m3 · 2.2 / 2.3 / 2.4 explanations** · wording — each sub-item repeats the group's single explanation; correct but a student asking about 2.2b (5 vertices) is not shown the sign table. Optional: per-item lines.

Own results all match: 2.1 5,8,6,(5x−28)/(x−6),6,{4,7}; 2.2 24,5,36,1216,11√19/57; 2.3 7−t/3,(21−t)³/54,343/2,43/6; 2.4 11/20,91/2000,55/91. Q35: AB=140,DC=100,r=52,L=(4,72), area 2016 checked.
Quality: realistic ЭЕШ difficulty, all items clean, distractors plausible. Explanations are correct but terse; Q9, Q23 and the shared part-2 explanations should be expanded.

## eesh-physics-2026-p3
Verdict: 64 items checked (46 MC + 18 part-2 sub-items, all 22 figures that carry data were rendered and read); 64 agree with the key; 0 wrong keys; 1 accepted-answer gap, 3 minor wording notes.

- **eesh-physics-2026-p3 · 2.3a** · accepted-answer gap — `short`/text matcher is exact string match after lowercasing. My answer: Lorentz force points to the circle centre (to the left; checked with F=qv×B, v up, B into page, q>0). Natural student wordings such as "тойргийн төв рүү чиглэнэ" are covered, but "төв рүү чиглэсэн", "төв рүү чиглэсэн хүч", "зүүн тийш чиглэсэн", "зүүн тийшээ чиглэнэ", "тойргийн төвийг чиглэсэн" are rejected. Fix: add these variants, or better make it a choice item (зүүн / баруун / дээш / доош / төв рүү) so no free text is needed.
- **eesh-physics-2026-p3 · 11 (Q11, кран)** · wording — key 360 кЖ is correct (useful work = mgh = 4000·10·9 м), 60% is a distractor (600 кЖ = 360/0.6 is the total work). Explanation never says the 60% is not used. Fix: add "60%-ийн үр ашиг нь нийт ажлыг (600 кЖ) олоход хэрэгтэй, ашигтай ажилд хамаарахгүй."
- **eesh-physics-2026-p3 · 21 (Q21, тэмдэглэгээ)** · wording — figure numbers the five symbols 1–5 while the options are A–E text descriptions; works, but "тойрог дотор A" is the only way to map. Optional: letter the figure panels A–E in the option order.
- **eesh-physics-2026-p3 · 36 (Q36)** · wording — stem mentions "авто хэлбэлзэл" but none of the four statements is about it (explanation mentions it). Fix: drop "авто хэлбэлзлийн" from the stem or add a statement. Key 2,3 correct.

Own results all match (checked from rendered figures): Q3 path 60/disp 40 (zero crossing at t=8), Q7 4 Н at 8.5 с, Q8 120 Н·с, Q14 water 4200, Q18 pV=1800 isotherm, Q29 0.3 А, Q30 0.4 А, Q34 343, Q35 3 см/0.25 Гц, Q43/Q44 transitions match figures; 2.1 140/60/8.4/2.3; 2.2 3/200/300/1.662; 2.3 6.4e-16/30 см/3; 2.4 6/0.4/2/0.02.
Quality: easy-to-medium, well below real ЭЕШ difficulty in places (several one-step formula items), but statements and figures are consistent and complete. Explanations are correct and mostly show the formula; part-2 sub-items all share one multi-step explanation, which is correct but not per item.

## eesh-chemistry-2026-c1
Verdict: 72 items checked (40 MC + 32 part-2 sub-items; all 20 figures rendered and read, including the crop of the arrow directions in Q9 C/E); 72 agree with the key; 0 wrong keys; 2 minor wording notes. Part-2 answers are single digits (table numbers), numeric matcher, no accepted-answer gap.

- **eesh-chemistry-2026-c1 · 39 (Q39)** · wording — explanation says "R: хайлмал ба уусмалдаа дамжуулна", but the table says R conducts only when molten (does not conduct as a solid) and dissolves to a neutral solution; conduction of the solution is not stated. Key E (R ionic lattice, S giant covalent) is correct from mp 1074 K / 1983 K and the other columns. Fix: "R: хатуудаа дамжуулдаггүй, хайлмалдаа дамжуулдаг, ус уусч саармаг уусмал үүсгэнэ, өндөр хайлах цэгтэй — ион; S: дамжуулдаггүй, уусдаггүй, хайлах цэг маш өндөр — ковалент тор."
- **eesh-chemistry-2026-c1 · 38 (Q38)** · wording (uncertain, not a key error) — reaction 4 (H₂ + ½O₂ → H₂O) is both a formation and a combustion step, so the key "1, 2 ба 4 | 3, 4 ба 5" is the only complete option; option A (4 only as formation) is incomplete, not strictly wrong. The explanation mentions 4 in both roles only in passing. Fix: state explicitly "4-р урвал нь хоёр ангилалд хоёуланд орно".

Own results all match: Q1 NaOH 60 см³; Q2 NH₃/Cl₂/CO₂; Q6 Mg(NO₃)₂ (0.0169 vs 0.0119 mol/g for MgCO₃); Q9 C (E has the O→C=O arrow reversed); Q14 6 mol, 4.988 м³, 5.00 кПа; Q19 D; Q24 Mg/Be; Q25 −56.8; Q29 1 ба 3; Q30 lactone → ⁻OOC–CH₂–CH(CH₃)–CH₂–OH; Q31 dyes 1 and 2; Q32 Zn²⁺; Q34 x=z=2, y=16; Q35 K=2.25; Q36 1 ба 3; Q37 3.472 дм³; Q40 option A only. Part 2: 2.1 1,8,3,4,6,2,7,5; 2.2 2,9,1,8,3,7,5,8; 2.3 1,2,6,4,5,1,4,7; 2.4 2,5,6,4,4,6,7,2 (W = 2,4,4-trimethylhepta-2,5-diene checked by name and by ozonolysis-type cleavage products).
Quality: realistic ЭЕШ chemistry content, statements, tables and structure drawings are consistent; no import damage. Explanations are correct but several are one-liners that restate the answer (Q3, Q10, Q22, Q27, Q28); the part-2 explanations are per item and adequate.

## eesh-math-2025-m1 (first 2025 math file by name)
Verdict: 53 items checked (40 MC + 13 part-2 sub-items; figures q13, q17, t2-4 rendered and read); 53 agree with the key; 0 wrong keys; 3 wording notes. Part-2 math matcher compares by value (equations up to a constant factor), so listed forms are not a real gap.

- **eesh-math-2025-m1 · 18 (Q18)** · wording / import artifact — the stem reads "3sin²(x−1π)+sin(x−1π)cos(x−1π)=2, 1π≤x≤1π+3π/2"; "1π" is a template leftover. Key 3 is right (t=tan u: t=1 gives u=π/4, 5π/4; t=−2 gives one root in (π/2, π); u=x−π∈[0, 3π/2]). Fix: "3sin²(x−π)+sin(x−π)cos(x−π)=2, π≤x≤π+3π/2" (same in the explanation's "u=x−π").
- **eesh-math-2025-m1 · 12 (Q12)** · wrong explanation (does not reach key) — key −1−i is right (i^2026=i²=−1; (−i)^2023=(−i)³=i, so −1−i). Explanation only says "use remainder mod 4". Fix: "i^2026=i²=−1; (−i)^2023=(−i)³=i; −1−i."
- **eesh-math-2025-m1 · 11 (Q11)** · wording — closing clause "y≠−3 нөхцөлтэй салбарыг авч үз" is confusing and unnecessary for the general solution (y+3)²=x²+C. Fix: delete it.

Own results all match: Q1 6, Q2 √3/2, Q6 12, Q10 6/(x−8), Q13 up/roots 0 and −3/a (figure consistent), Q15 12, Q16 14/3, Q17 7π/20, Q22 840, Q26 3π/13, Q27 13/12, Q28 c=5/2, Q30 −3, Q31 12√5/5 (B=(6;3), A=(6/5;3/5)), Q32 5, Q33 b/14−4c/7, Q34 39, Q36 7/2; 2.1 f=−(x−1)²/2+50, vertex (1;50), t∈(0;50); 2.2 5/8, 15/32, 1/12; 2.3 {0;8}, y=x/2+4, 16/3, 256π/3; 2.4 18, 5400, 14800.
Quality: genuine ЭЕШ-level difficulty with clean statements and complete figures; keys are solid. Explanations are correct but often one-line (Q9, Q12, Q16), and part-2 sub-items share one explanation per task.
