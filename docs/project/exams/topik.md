# TOPIK Ⅰ and Ⅱ mocks

Part of the [project guide](../../PROJECT.md). Rules shared by every mock (sitting, grading, results, briefings,
stopping): [assessments](../assessments.md).

## TOPIK Ⅰ and Ⅱ (2026-11-18; forms 04–06 2026-11-24)

- Owner requests: three mocks per level matching the official paper, then three more (2026-11-23). `topik1-mock-01`–`06` and
  `topik2-mock-01`–`06` (program `topik`) follow the paper-based TOPIK item by item: TOPIK Ⅰ 듣기 1–30 (40 min) and 읽기 31–70 (60 min); TOPIK Ⅱ 듣기 1–50
  (60 min), 쓰기 51–54 (50 min) and 읽기 1–50 (70 min). Same blocks, printed Korean instructions, 보기 examples, paired sets and
  points as the released papers (52nd and 60th TOPIK Ⅰ points: 3 or 4 per item, 100 per section; TOPIK Ⅱ 2 per item). Hub
  `/exams/topik` (two level columns), `/exams` card, Гадаад хэл Basic/Pro or the usual per-mock purchase.
- Pack `MockExmps/topik-mocks` (never deployed): one JSON per form, `_source/structure.py` (the official structure),
  `validate.py`, the picture kit (forms 04–06 keep their scenes in `_source/pictures_topik{1,2}_0N.py`, loaded by
  `pictures.py`), `README.md` and `SOURCES.md` (only structure was taken; every item is new).
  `node scripts/build/build-topik-mocks.mjs [--only=…]` writes `assets/topik/<slug>.json` (server-only, with keys, scripts,
  explanations and writing models), the answer-free SVG pictures in `public/exam-assets/topik/<slug>/` (TOPIK Ⅰ L15–16 and
  TOPIK Ⅱ L1–2; TOPIK Ⅱ L3 and reading charts are drawn from data) and the client-safe `src/modules/exams/topik/catalog.json`.
  Question ids `topik{1,2}-0N-{l,w,r}NN`; group ids such as `topik-l-15` are also the practice sections.
- Hub cards show three lines of the topic list; the briefing shows it whole (2026-11-19).
- Views in `src/modules/exams/topik/` (hub, briefing, booklet-style section with ①–④, picture and chart options, practice
  audio, results, `topik.css`). Writing 51–54 are essay questions the engine leaves ungraded: since 2026-12-08 the results
  page grades them with AI (below) and shows the model answers and rubric. Listening and Reading are scored on the server:
  TOPIK Ⅰ out of 200 with level 1 from 80 and 2 from 140; TOPIK Ⅱ out of 200 plus the AI writing score (/100), levels 3–6
  from 120/150/190/230. The page says it is a practice estimate, not an official score.
- Audio: `scripts/audio/generate-topik-audio.py` synthesises the paper's administration locally with VoxCPM2 (Apache-2.0,
  through VoiceStudio): a narrator, a woman and a man (designed once, then cloned for each line), the opening, block
  instructions and examples, item numbers, each recording read twice (TOPIK Ⅱ 1–20 once) and the answer time. Four part
  tracks per mock in `assets/topik-audio/` (48 kbps mono, provenance and hashes in `<slug>-audio.json`), timings in
  `src/modules/exams/topik/audio-catalog.json` for practice replay. Own routes `/audio/topik` (`audio-response-topik.ts`);
  in a sitting only the part playing now is served. A faster-whisper large-v3 round trip compared every clip with its
  text; bad lines got new seeds in `scripts/audio/topik-audio-lines.json` (15 in forms 01–03, 11 in forms 04–06) and then
  passed. Whisper's known false positives: native numbers heard as digits, loanwords written in Latin letters, the 예요/에요
  spelling, a dropped leading «네» and the shared «물이에요?» example. Run the generator with `-X utf8` when its output goes
  to a file (the console code page cannot print Hangul). No person has listened to the tracks.
- 2026-12-04 (Claude Code, Fable 5.2): TOPIK Ⅱ form 02 items 43–44 said the route two ways («수천 킬로미터» in the
  script, over 10,000 km in the facts); the line now says «만 킬로미터가 넘는 여정 전체가», `generate-topik-audio.py
  --only=topik2-mock-02` re-recorded Part 4 (one new take, Whisper hears it), other parts byte-identical.
- Practice mode, the practice assistant and the review coach (`topik` chat subject) get pictures and charts as text
  (`topik/describe.ts`). Tests: `tests/topik.test.mjs`, browser group `topik` (`tests/topik_smoke.py`).
- Content: Claude Code (Opus 5.5) and Claude subagents. Forms 01–03 were solved blind twice by a separate checker from a
  key-free copy (last round: TOPIK Ⅰ 210/210, TOPIK Ⅱ 300/300). Forms 04–06 use new situation pools (TOPIK Ⅰ: a
  foreigner's office life; seasons, holidays and Korean culture; friends, invitations and city services. TOPIK Ⅱ: city
  life and housing; history, tradition and the Korean language; the mind, the body, nature and sport), were written from
  one brief plus a digest of the earlier forms, and were solved blind once by a Sonnet checker (TOPIK Ⅰ 70/70 for all
  three; TOPIK Ⅱ 100/100, 99/100, 100/100), scanned for near-duplicates of the other forms of the level (Hangul bigram
  overlap; repeated grammar targets in TOPIK Ⅱ reading 1–4 were replaced), fact-checked by hand and scanned for blanks
  whose following particle rules options out (one fixed, TOPIK Ⅰ 04 reading 35). Flagged items were fixed. `validate.py`
  warns when the key is strictly the longest option in more than 30% of text-option items (all twelve forms: 4–26%).
  Awaiting a Korean teacher's review.

### Writing AI grade (owner request 2026-12-08, Claude Code)

- The self-score sliders (2026-12-03, kept in `localStorage` `topik-self:<attempt id>`) are gone. A finished TOPIK Ⅱ result
  asks the mock grading route for `writing` (`src/modules/exams/ai-grading/`, free, saved in `MockGrade`, the IELTS/TOEFL
  rules): 51–54 each get a score and a one- or two-sentence Mongolian note on the TOPIK Writing Studio's marking
  ([language-reading](../language-reading.md#topik-writing-studio-owner-request-2026-12-08-claude-code)); 51–52 are judged
  against the form's keyed answers (`answerDisplay`). An unanswered task (every gap empty, or under 5 words) is 0 without a
  call. The total (/100) joins the /300 score line and the level, the «쓰기 · Бичих» card and each question's points line;
  each writing question shows its AI score and note under the model answer. TOPIK Ⅰ has no writing and asks nothing.
- Live check 2026-12-08 (mock 01, `topikGradeMessages`): 52 with ㉠ in -아요 got 3/5 (the rubric's cap) and ㉡ 5/5; a
  478-character 54 got 7/7/16 = 30/50, the note naming the short length, a spoken word and the spacing errors.

### Briefing timings (2026-12-03, Claude Code)

- The briefing shows the Listening recording length and the minutes left for checking (about 20 of 40 in TOPIK Ⅰ, 12 of 60 in Ⅱ).
