# Pro coaching perks

Owner rules 2026-11-20: Pro had only higher limits; the owner accepted "Basic = practice, Pro = coaching" with nothing taken
from Basic, chose the score forecast, the weak-spot plan and a graded reading library (removed 2026-11-22, see below; not Asian expert reviews), asked for
an unofficial SAT 200–800 score ("it gives students motivation"), wanted current Pro subscribers to get the perks at once, and
scoped everything to the English plan; later the same day asked for the progress page to cover every exam except
ЭЕШ (Ази хэл Pro added). From the per-exam plans (owner rule 2026-11-20) coaching is per exam: SAT Pro, IELTS Pro and TOEFL Pro
each coach their own exam; JLPT, HSK and TOPIK have no Pro yet. Plan rules: [pricing-access](./pricing-access.md).

## Access

- `coaching` on a plan lists the exams it coaches (`subscriptions/plans.ts`, `coachingExams`): `sat_pro` → SAT (plus the SAT
  drills), `ielts_pro` → IELTS, `toefl_pro` → TOEFL. The retired plans keep theirs
  until they end: `english_pro` → SAT, IELTS, TOEFL; `asian_pro` → JLPT, HSK, TOPIK; `language` (Гадаад хэл Pro) → all six.
  Basic plans and ЭЕШ: none. `coachingPlansFor(exams)` lists the Pro plans on sale for "take Pro" links.
- `coachingAccess(userId)` returns the active coaching plans and their exams; `coachingPlan(userId, exams)` /
  `requireCoaching(userId, exams)` (402 `CoachingRequired`, names the Pro plans) guard a set of exams (default SAT, IELTS,
  TOEFL; the drill passes `["sat"]`). All on the server; plans apply at once (no grant step).
- `/labs/progress` reads only the exams the plans cover. Finished mocks of another exam show a pointer to that exam's
  Pro (or "Pro багц удахгүй нээгдэнэ" for JLPT, HSK, TOPIK), never their results; so does the exam a Workshop tile asked
  for when the plans do not cover it. Without any plan the page shows `CoachingLocked` (the Pro plans on sale). The SAT
  drill needs SAT coaching.
- Where it lives (owner request 2026-11-23): a Workshop page, not a rail tab. The IELTS, TOEFL and SAT tabs each end with
  a tile «Ахиц ба таамаг» (`progressTile`, always shown) that opens `/labs/progress?exam=<that exam>`; the page has
  «← Workshop» back to that tab and renders under the Workshop tab. `/workspace/progress` and `/workspace/progress/drill`
  redirect to `/labs/progress` and `/labs/progress/drill` with their exam or skill; both page addresses return to
  `/labs/progress` after sign-in. JLPT, HSK and TOPIK tracks (retired plans) stay reachable from the page's own chips.
  The drill API is still `GET /api/workspace/progress/drill`. The SAT tab has no separate drill tile (owner request
  2026-11-23: it read the same as this one): the SAT tile names the drill, and the SAT page's weak-spot card always
  links to it («Чадвараа сонгож 10 асуулт бодох»), also before any weak spot is known.

## Progress page (`/labs/progress`, `?exam=<track>`)

- Tracks (`TRACKS` in `pro-perks/scores.ts`): SAT, IELTS, TOEFL, JLPT N5, JLPT N4, HSK 1, HSK 2, TOPIK Ⅰ, TOPIK Ⅱ: full
  mocks only (free half mocks and admin-skipped sittings are left out). Pure maths from each SUBMITTED snapshot; no AI call. A question's mark is the sitting's frozen verdict
  (before verdicts were kept: the sitting's own rule, where a letter given twice in an IELTS "Choose TWO letters" set
  scores once), never a fresh grade, so «Ахиц» agrees with the result page.
- Scores (one `MockScore` shape: headline, parts with right/asked and blanks, pass status):
  - SAT: unofficial 200–800 per section from the share right on a practice-test-shaped curve (`SAT_CURVE`); the easier
    second module scales the gain above 200 by 0.75. Shown "≈1190 / 1600 · ±60", badge «Албан бус тооцоо».
  - IELTS: Listening/Reading bands from the published raw tables, Writing/Speaking from done AI grades; overall with IELTS
    rounding (the L/R mean while grades are pending, marked). TOEFL: percentages and AI 0–5 (ETS publishes no table).
  - JLPT (unofficial): share right scaled to 0–120 (vocabulary, grammar, reading) and 0–60 (listening); pass needs the
    total (N5 80, N4 90) and both sectional minimums (38, 19), as JLPT publishes them.
  - HSK: the Review page's practice score, 100 per section; pass at 60% (120/200, 180/300).
  - TOPIK: printed points (2–4 a question), Listening + Reading out of 200, level by NIIED cut-offs (`topikGrade`).
    TOPIK Ⅱ Writing is self-checked and never saved, so its level is marked «бичихгүйгээр» and is a floor.
- Forecast: weighted mean of the last three headlines (1, 2, 3), from two sittings. Next line: the first pass mark, level
  or milestone above the forecast (SAT 1000/1200/1300/1400/1500, IELTS 5.5–8) with the gap. Pass rate of the last five
  sittings for JLPT/HSK/TOPIK. Countdown to the booked date of the matching dashboard goal (`ExamGoal`).
- Overview («Тойм», default with two or more tracks): a card per track (forecast or latest, change, sparkline, status,
  next line, countdown), the study calendar (12 weeks, Monday columns, mocks + practice saves + new words per UB day,
  current and longest streak) and the month across tracks.
- Covered exams with no finished full mock and no checked practice answer yet are listed under «Эхлээгүй шалгалт» with a
  link to their mocks (free half mocks never count), so no exam silently disappears.
- Track page, left column: forecast card (the gap to the next line as a sentence and a bar from the scale's start to that
  line, latest parts, trend with a soft area, the latest value at its point and dashed pass/level/milestone lines, how the
  number is made), monthly report, sittings table with pass status. Right column: section progress (first, best, latest,
  mean of the last three, change, share left blank, the section with most room and a pacing hint at 5%+ blanks) and the
  weak-spot plan (ranked 1–3; the weakest one's action is the filled button).
- The head shows one badge per coaching plan (a joined list was wider than a phone); tables wrap inside their cells.

## Weak-spot plan

- Question types (`questionType`): SAT skill domain, TOEFL task page, IELTS type read from the wording, JLPT/HSK domain
  (e.g. "文法 · Хэлзүй"), TOPIK block kind without its printed range ("듣기 · Урт яриа", so blocks of a kind count
  together). Essays and speaking have none. A unit test proves every auto-graded question of every tracked full mock gets
  a type with its own tip (`tips.ts`, static Mongolian text).
- Accuracy per type from timed sittings plus checked practice answers of those mocks; a type needs 3 answers; the three
  weakest that are not perfect get a tip and an action; the full table is under «Бүх төрөл».
- SAT action: `/labs/progress/drill?type=<domain>`: ten unchecked questions of that domain from different full mocks
  (`satDrill`, `GET /api/workspace/progress/drill`, English coaching + `requirePractice` per form, 403 with a link during a
  timed sitting). Each answer goes through `/api/exam-practice/<slug>/check`.
- Other tracks: practice mode of the least-practised full mock at that task (`sectionFor`: the group id, or the IELTS
  Listening/Reading section).

## Removed: graded reading library

Owner request 2026-11-22: `/workspace/library` (five public-domain classics retold at A2/B1 and the students' own PDF/EPUB books) is gone with its rail tab, return path, APIs and plan copy; see [removed](./removed.md). The Pro book library that followed on 2026-11-23 is a Workshop page, `/labs/library`, not a Workspace tab (owner request; [reading-lab](./reading-lab.md)).

## Not built / later

Expert reviews for Ази хэл Pro (owner declined), Asian drills, a target score per
student (needs a schema field), a teacher review of the
SAT curve and the JLPT/Asian tips, and a browser suite for these pages. Tests: `tests/pro-perks.test.mjs`.
