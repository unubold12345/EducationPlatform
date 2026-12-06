# Listening check, 2026-12-07

Owner requests: "review and check every listenings from mocks and workshops", then "fix and continue unfinished things".
Done by Claude Code (Fable 5.2). Run against the 3001 preview (`4b2f790a` plus the Edulab rename) with local test
accounts; no AI provider was called.

Scope: the 1,572 recordings the site plays (542 in 61 mocks, 1,030 in 50 Workshop tests), their URLs and access rules,
and their players. Not in scope: whether each question matches what is said (checked when the tests were built and in
the 2026-12-05 review); nobody listened to the recordings by ear.

## Result

Four findings, all fixed the same day, each with a check that failed first.

| # | Level | Where | Finding | Proof | Status |
| --- | --- | --- | --- | --- | --- |
| L-01 | Medium | IELTS mock practice (13 mocks) | After a part is changed, the player still shows the old part's time, bar position and pause icon | reproduced 3 of 3 by hand, 37 of 37 part changes in the sweep | fixed |
| L-02 | Low | IELTS recordings, two free JLPT mocks | Loudness differs a lot between tests and between parts of one test | measured (EBU R128, silences ignored) | fixed |
| L-03 | Low | Listening Lab Test 10 | Four reading pauses are shown as «Заавар» with no break mark on the track | transcript timings against the measured silences | fixed |
| L-04 | Medium | Timed sittings, Workshop exam mode, Listening Lab exam mode | A locked recording that is paused from outside the page stays silent, with no way back | a pause sent by script; no real key or headset used | fixed |

### L-01 · the IELTS practice player kept the old part's clock

`/exams/<ielts mock>/practice?section=ielts-listening`: listen to Part 1 for a while, then choose Part 2. The new
recording was loaded and stopped at 0:00, but the player showed Part 1's position ("1:35 / 5:56"), its bar, and, if Part
1 was playing, the pause icon. The first press of the button started Part 2 from 0:00 and the display corrected itself.

Cause: `ListeningPracticeView` keeps one `PracticePlayer` mounted and only changes its `src`, and the player's `time` and
`playing` state were not reset (the same before the 2026-12-07 player change). The JLPT, HSK, TOPIK and TOEFL players
are re-created for each question and the Listening Lab's own player resets itself, so only IELTS practice had it.

**Fix** `src/components/audio-player.tsx`: a player that is handed another recording starts clean (time, bar, button,
length, error). **Check** `tests/exam_practice_smoke.py` plays Part 1, moves to 1:35, chooses Part 2 and expects
"0:00 / …", the play button and the bar at 0. The same lines failed against the unfixed 3001 ("1:35 / 5:02").

### L-02 · uneven loudness

Speech loudness per recording, in LUFS (higher is louder; a 6-unit gap is clearly audible, 10 is about twice as loud),
as delivered:

- **Listening Lab, between tests:** Tests 5–6 at −10 to −13, Tests 1–3 at −17 to −19, Tests 7–10 at −21 to −26.
- **Listening Lab, inside Test 4:** Part 2 −24.7, Part 3 −16.0.
- **IELTS mocks:** Mock 04 at −11 to −15, Mocks 06 and 07 at −21 to −23. Inside Mock 01: Part 2 −24.4, Part 4 −16.3.
- **Free JLPT mocks (N5 and N4):** Part 3 at −16.5, the other three parts at −21 to −24.

The synthetic recordings (JLPT, HSK, TOPIK tests and mocks) are even: within 4 units inside every test, around −21.
TOEFL short replies measure 5 to 7 units above the long talks; one-sentence clips measure high with this method, so
that is not counted.

**Fix** `scripts/audio/level-recordings.py` brought the 88 IELTS files (40 Listening Lab, 48 mock) to −21 LUFS and Part
3 of the two free JLPT mocks to their other parts' level. It does not re-encode: only the gain field of each MP3 frame
changes (steps of 1.5 dB), so the sound, the length, the file size and every timing are the same; 79 files changed, 17
were already in range. Each changed file was decoded before and after: the new samples are the old ones times the gain
(the tool refuses a file that is more than 0.2 % off; four files measured closely were under 0.0001 %). Now every file is between −23.7 and −20.3 LUFS and the parts of one test are within 2.8 units
(before: −26.3 to −10.3, and 8.7). A quiet file was raised only as far as its peak allows, which is why a few stay near
−23. The loudest files decoded above full scale before (Lab Test 5 by 5 dB) and no longer do; six files that needed no change
still peak up to 1.5 dB over.
`scripts/audio/recording-levels.json` records each file's level before and after, the steps and both hashes; the
Listening Lab tests and `assets/free-audio/manifest.json` carry the new hashes; `generate-free-audio.py` encodes those
free parts at the lower level on a new run. The owner's source files in `MockExmps/` are untouched.
**Check** `tests/recording-levels.test.mjs`: every such file is in the record with the served file's hash, all between
−24 and −19.5 LUFS, the parts of a test within 3.5 units. All 96 files were measured again after the change.

### L-03 · Listening Lab Test 10: reading pauses were not marked

Four narrator lines were stored as one line across the pause that follows them (Part 1 at 3:55, 16 s; Parts 2 to 4, 21 s
each). During those silences the chip said «Заавар» instead of «Завсарлага» and the track had no hatched mark, unlike
the other 106 breaks of the ten tests.

**Fix** `src/modules/listening-lab/tests/10.json`: each of the four lines is split at its silence (measured with ffmpeg).
**Check** `tests/listening-lab.test.mjs`: no transcript line holds as much unspoken time as a break is long; it named
exactly these four lines before the fix. `build-listening-lab.mjs check` still passes.

### L-04 · a locked recording paused from outside the page stayed silent

A recording with no pause button can still be paused from outside the page: a keyboard's play/pause key, a headset
button, earbuds taken out. Reproduced with a pause sent by script (no real key or headset was used) on the unfixed 3001:

- **Timed sitting** (IELTS Academic 03; seen earlier on HSK 1 Mock 02 and TOPIK I Mock 01): the position went on following
  the clock, the sound did not come back and no reconnect button appeared, until the next part or a reload.
- **Workshop exam mode** (JLPT, HSK, TOPIK and TOEFL Listening tests, one each): the bar stayed on «Сонсож байна…» with
  no button; the next step waits for the recording's end, so only a reload led on.
- **Listening Lab exam mode:** the note said «Бичлэг дууслаа» and the play button stayed locked: the rest of the part
  was lost.
- **TOEFL timed sitting:** the same handling, read in the code; not reproduced in a browser before the fix.

**Fix** `pausedEarly` in `src/components/audio-player-view.ts` tells such a pause from a recording's end, and every locked
player offers the way back. Timed sittings show their reconnect button («Дууг одоогийн байрлалаас холбох», TOEFL «Дууг
тоглуулах»), which carries on from the clock. Workshop exam mode shows «Бичлэг түр зогслоо · Үргэлжлүүлэх» and carries on
from where it stopped. The Listening Lab unlocks its play button to carry on, never to replay. Playing again by the
same key removes the button. No player gained a pause, seek or speed control, and no clock stops.
**Checks** `tests/audio-player.test.mjs` (the rule; every locked player uses it), `tests/exams_smoke.py`,
`tests/toefl_smoke.py`, `tests/language_decks_smoke.py` (JLPT exam mode, Listening Lab exam mode). The same script that
failed six times on the unfixed build passed on a build with the fix (13 of 13); a recording that reaches its end is still
marked finished.

## What was checked

| Pass | What | Result |
| --- | --- | --- |
| Files | All 1,572 recordings: present, decodable, length against the figure the page uses, loudness, silences, duplicates | none missing, none damaged, every length within 0.5 s, no silent or duplicate file; L-02 |
| Practice slices | The slice of its part's recording that each of the 1,097 JLPT, HSK and TOPIK mock questions plays | all inside their file, in order, none overlapping, every slice holds speech |
| Clocks | Each Workshop test's exam clock against its recordings; a script for every recording | 7 to 27 s left per question after the recordings; no recording without a script |
| Listening Lab phases | The 360 instruction / talk / break segments against the real silences | L-03; one break in Test 4 Part 1 holds two short sounds before a phone is answered, not listed |
| URLs and access | Every recording fetched through the site as the plan's holder; the first 64 KB compared with the file | 1,572 of 1,572 are the right file, with range support |
| | Signed out; signed in without the plan; Workshop recordings before the test is started; TOEFL Module 2 before routing | every one refused (401, 402/403, 403) |
| Mock practice, browser | All 61 mocks, every listening section: 1,097 question players (right recording, starts at its slice, clock shows the slice), 50 IELTS parts, 342 TOEFL clips; play, seek, back 5 s, speed, pause; one slice per mock played to its end and started again | 1,906 checks passed; 37 failed, all L-01; no page error, no failed request |
| Listening Lab, browser | All 40 parts: length, clock, break marks, chip follows the recording, controls; part change while playing; exam mode locks seek, back, speed and pause | 86 checks passed |
| Workshop tests, browser | JLPT, HSK and TOPIK, all 30 tests: every page's player in untimed practice (610 recordings: right file, length, clock); the result page has a player and a script for every recording (29 tests; TOPIK II Test 5 was left in exam mode) | all passed |
| | TOEFL, all 10 tests: all 380 recordings reached and played on the result page and in the extra practice module; on three tests the extra module was handed in and the result page came back | all passed |
| | Exam mode, one test of each of the four: the bar starts by itself with no controls, a reload carries on and does not replay, «Бичлэг дууссан» at the end, the next recording starts; TOEFL: eleven replies in a row, then a 60-s talk with its questions closed until it ends | all passed |
| Timed sittings, browser | IELTS Academic 02, HSK 1 Mock 02, TOPIK I Mock 01 on the real clock: sound check in the shared player, the recording starts by itself with no controls, follows the clock, is pulled back to the clock when moved, carries on after a reload and in a new tab (two tabs 0.2 s apart), fits a phone screen | all passed; L-04 seen here |

Not run in a browser: JLPT and TOEFL timed sittings (their Listening is not the first stage; their locked players were
sat on the real clock on 2026-12-05 and their suites passed on 2026-12-07).

## Seen, not listed

- IELTS mock Parts 2 to 4 begin with 3 to 29 s of silence (the recording's own reading time). In practice mode the
  player gives no sign of it; in the Listening Lab the same pauses are marked.
- After an untimed run is restarted, the Workshop tests' exam switch stays off (it remembers the last choice).
- Recordings of earlier revisions stay in `assets/` (for sittings started on them); nothing current plays them.

## Left on the machine

Local database only: nine test accounts `qa-exam-listen-*@example.invalid` (eight with a simulated plan), their practice
progress, Workshop tests and three timed sittings. Scripts and raw results are in the ignored folder
`artifacts/listening-check-2026-12-07/`.
