# TOEFL Listening Lab tests 01-10

Source of the ten full TOEFL iBT Listening sections on the website's `/labs/toefl-listening` (owner request
2026-12-01: "make 10 full listenings for toefl listening workshop, make it real test like harder, check it after then
fix the problem until there is no more"). Original practice material in the format ETS uses since 21 January 2026;
not ETS content. Never deployed (`.vercelignore`); the site uses the built copies.

| Here | What |
| --- | --- |
| `_source/testNN.py` | One test: Module 1 (routing), Module 2 Lower and Module 2 Upper. Scripts, questions, keys, Mongolian explanations, supporting quotes |
| `_source/AUTHORING.md` | The writing spec and the content plan (topics and situations per test) |
| `_source/build.py` | Validates every test and writes `src/modules/toefl-listening/tests/NN.json` (server only) and `test-NN.md` here; `--sheets DIR` writes key-free solver sheets |
| `_source/generate_audio.py` | Kokoro recordings into `assets/toefl-listening/NN-<clip>.mp3` and `audio/test-NN.json` (lengths, hashes, revisions) |
| `_source/validate_audio.py` | Files, hashes and a Whisper round trip of every recording; writes `audio-validation.json` |
| `test-NN.md` | The reviewer's paper: scripts, questions, keys, explanations |

## Blueprint and level

As the nine mocks: Module 1 has 12 Choose a Response items, 4 conversations (2 questions each), 2 announcements (2
each) and 2 academic talks (4 each) = 32 questions; 20 or more correct routes to Module 2 Upper (3 Choose a Response,
1 conversation, 1 announcement, 2 talks), fewer to Lower (7 Choose a Response, 1 conversation, 3 announcements); 15
questions each, 62 written items and 38 recordings per test.

Harder than the mocks on purpose: longer recordings (conversations 110-200 words, announcements 90-150, talks
240-350 against the mocks' 70-150, 55-115 and 170-250), indirect Choose a Response keys from item 4 on (idioms,
implied refusals, tag questions), conversations in which speakers correct themselves so that distractors are things
that were said, keys that paraphrase, and Upper talks on abstract ideas with a counter-argument and inference,
function and attitude questions. Module 2 Lower stays A2-B1.

A module's clock is its recordings played once plus the mocks' answer windows (20 s per Choose a Response item, 25 s
per question of a set) and 2 s per page, rounded up to half a minute: Module 1 22:30-23:30, Lower 8:30-9:00, Upper
12:30-13:00. Module 1 plus Upper is about 36 minutes (the mocks: 18 + 11).

## Recordings

380 MP3s, 183 minutes, 85 MB, made locally with the mocks' engine and settings (Kokoro-82M stock voices, six voice
codes, 24 kHz mono 64 kbit/s; see `MockExmps/toefl-mocks/AUDIO.md`). Scripts contain no digits, symbols or abbreviations
other than Dr./Mr./Mrs./Ms. (the build refuses them). A changed script gives that clip's next revision; the build
refuses a recording older than its script. No person has listened to the recordings.

```powershell
python -B MockExmps/toefl-listening-lab/_source/build.py --check 3
& "$env:TEMP/education-free-audio-py312/Scripts/python.exe" -B MockExmps/toefl-listening-lab/_source/generate_audio.py --tests 3
python -B MockExmps/toefl-listening-lab/_source/build.py
& "$env:TEMP/education-free-audio-py312/Scripts/python.exe" -B MockExmps/toefl-listening-lab/_source/validate_audio.py
```

## What was checked (2026-12-01)

- `build.py`: 0 errors, 0 warnings on all ten (blueprint, lengths, speakable scripts, quotes found in one turn of the
  script, Mongolian explanations, key spread 15-36 % per module, no length guess above 36 % in either sitting, no
  script or prompt close to a mock's or another test's).
- Key-free solves by Claude Sonnet 5.5 from the scripts: on all ten as written (620/620) and again after two
  rounds of fixes (620/620). The solver cannot hear, so this confirms keys and wording, not the recordings or the difficulty.
- Keyed adversarial reviews by Claude Sonnet 5.5: round 1 on all ten (2 major, 39 minor), round 2 on all ten (0
  major, 9 minor; five tests clean), round 3 on the five tests changed in round 2 (0 major, 1 minor, a date wording
  in a Mongolian note), a third key-free solve of all ten (620/620, two option wordings), then a check of the last
  three changed items (one number form in a Mongolian note; fixed).
- Fixed from those rounds: Bernard Silver (not Woodland) overheard the grocer's request (02 barcode talk); the
  "usual explanation" stem that also fitted the myth (01 QWERTY); an adviser who was never named as one (04); a
  phone-plan exchange that gave a second reason for the key (08); about ten distractors that could be defended (for
  example "I have one brother." as a polite correction, "About this long." as a joke); undated offers and bookings
  (07 rehearsal time, 05 restaurant room, 10 "next week"); softened or corrected claims in talks (pigeon wings
  "rushing", fish owls "lack" the silencing features, cable wires a few millimeters thick, young birds that migrate
  alone, cougars in Yellowstone); three keys that were the longest option by far; ungrammatical or stiff lines; and
  about fifteen Mongolian notes (broken number words, "transcript", "clutch", reversed "fenced out").
- Recordings: all 380 files match their manifests and current scripts. Whisper round trip (small.en, then medium.en
  on a difference): 325 clips word for word; 55 differ in 85 of 30,617 words (0.28 %), mostly homophones, British
  spellings and names ("loan"/"lone", "enroll"/"enrol", "Rowland"/"Roland"). Worth a human ear first: 06 `r-02`
  ("jazz band"), 04 `r-19` ("six more"), 07 `r-17` ("great aunt"), 06 `r-29` ("the Maya"), 09 `l-40` ("Hi, Noor").
  The full list is in `audio-validation.json`. Average pace about 172 words a minute.
- Answer letters redrawn (2026-12-03, Claude Code, Opus 5.5): the keys had run in fours (each letter once in 122 of 140 runs of four, and tests 01/06, 02/07, 03/08 and 04/09 shared most letters), so
  `scripts/maintenance/toefl-workshop-rekey.py` swapped 463 keys with the option at their new letter and those two letters
  in the Mongolian explanation; nothing else changed. `build.py` (the mocks' `check_keys`) now refuses more than one such
  run in a module of up to 15 questions, two in a longer one. `src/modules/toefl-listening/rekey.json` carries saved progress over.

Not done: no teacher has reviewed the tests or the Mongolian explanations, and nobody has listened to the audio.
