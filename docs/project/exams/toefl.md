# TOEFL iBT mocks

Part of the [project guide](../../PROJECT.md). Rules shared by every mock (sitting, grading, results, briefings,
stopping): [assessments](../assessments.md).

## TOEFL iBT (2026-11-18)

- On the site since 2026-11-18: twelve forms `toefl-01`…`12` (10–12 since 2026-12-08, below) at `/exams/toefl` (Гадаад хэл Basic/Pro, or ₮10,000 for 7 days per
  mock). `scripts/build/build-toefl-mocks.mjs` turns the pack below into `assets/toefl/toefl-NN.json` (server-only definitions, read
  lazily by `toefl/content.ts`), `assets/toefl-audio/` (612 MP3s, 86.6 MB, `manifest.json` with hashes) and the client-safe
  `src/modules/exams/toefl/catalog.json` and `timeline.json`. It is deterministic; rerun it after any pack change
  (`tests/toefl.test.mjs` checks counts, keys, hashes and that client files hold no key or script).
- Sitting (20 stages): Reading Module 1 20 min, Module 2 9 min routed Upper at 21 of 35; Listening Module 1 runs on a server
  timeline (each clip once, then an answer window of 20 s per Choose a Response item or 25 s per question after a set) and
  Module 2 is routed Upper at 20 of 32 with its own length per route; Writing: Build a Sentence 6 min, email 7, discussion
  10; Speaking: two introductions, 7 Listen and Repeat items (8–12 s to answer) and 4 interview questions (45 s), each
  recorded and uploaded like IELTS Speaking. Engine additions are opt-in fields: `routeAt`, `variantSeconds` (read through
  `stageSeconds`) and a question `window` (a changed answer that arrives after it plus 5 s keeps its saved value while the rest of the
  save is stored, `dropLateWindowAnswers`; one before the window is refused); SAT routing is unchanged.
- Audio has its own routes and function bundles (`/api/mock-attempts/[id]/audio/toefl`, `/api/exam-practice/[slug]/audio/toefl`):
  during a sitting only the clip playing now on the server clock is served; practice serves any clip after the access check.
- Views live in `src/modules/exams/toefl/` (hub, briefing, section, practice item, results, `toefl.css`): letter boxes for
  Complete the Words, tap-to-place boxes for Build a Sentence. Results are raw: Reading /50 and Listening /47 with the module
  taken, Build a Sentence /10; the email, discussion and speaking get AI scores (0–5) after the sitting, with model answers.
  Practice lists both routes per module; transcripts and model answers open after a check. Browser suite: `check -- toefl`.
- The pack: `MockExmps/toefl-mocks` (never deployed; in `.vercelignore`) holds the twelve original forms in the format ETS introduced
  on 21 January 2026.
- A form follows ETS's 2026 blueprint: Reading 50 items (Complete the Words, Read in Daily Life, Read an Academic Passage) and
  Listening 47 (Choose a Response, Conversation, Announcement, Academic Talk), each as a 35- or 32-item routing module plus a
  15-item Lower or Upper module (both are written, so 127 scored items per form); Writing with 10 Build a Sentence items, an
  email and an academic discussion post; Speaking with 7 Listen and Repeat sentences and a 4-question interview.
- `_source/formNN.py` is the content, `_source/build.py` validates the blueprint and writes `mock-NN/candidate.md`,
  `answers.md`, `examiner.md` (recording scripts with US/UK/AU voice codes) and `mock.json`; `_source/AUTHORING.md` is the
  writing spec. Details, what was checked and the pack's own decisions (module split, routing at about 60 %, raw scores only):
  `MockExmps/toefl-mocks/README.md` and `SOURCES.md`.
- Revision of 2026-11-27 (definition `version` 2): questions and options rewritten to be harder (most in the Upper modules),
  answer letters drawn by `_source/make_key_plan.py` into `key_plan.py` so no two forms share a pattern, option length
  balanced, Listening Lower moved from school scenes to adult settings (25 clips recorded again). The builder enforces the
  plan and the length balance. Clip file names did not change: a sitting open across that deploy hears the new Lower clips
  beside its snapshot's old questions (fixed on 2026-12-03, below). Details: `MockExmps/toefl-mocks/README.md`.
- Switched in on 2026-12-01 (the revision had stayed uncommitted; until then the site files came from the pre-revision items,
  reviewed and re-lengthened on 2026-11-29 to 12-01 in `16265cf`). A blind comparison of 99 paired items preferred the
  revision in 73 (old 8, same 18). The old fixes to text the revision kept were carried over; `build.py` applies both length
  rules (the revision's per module, and at most 36 % for any fixed length rank per sitting, also in `tests/toefl.test.mjs`).
  A key-free solve and a keyed review of all nine forms led to date, option, question-order and explanation fixes (printed
  text only), re-checked until clean. A second full pass (adversarial reviews, a new key-free solve, a script matching
  every explanation quote to its source) fixed one more Build a Sentence order (05-10), three weak or arguable wrong options, a
  stiff key and twelve inexact explanation quotes.
- Offline recordings (2026-11-18): `mock-NN/audio/` has one MP3 per spoken item (51 per form: Choose a Response prompts,
  conversations, announcements, talks, the two speaking scenario lines, Listen and Repeat sentences, interview questions)
  and `audio-manifest.json` (voice per speaker, duration, file and source-text SHA-256, revision). `_source/generate_audio.py`
  synthesises them with local Kokoro-82M (fp32 model from the Speaking Lab cache, kokoro-js voice tables, speed 1.0, one
  sentence per call); AU codes use two extra British voices (`bf_isabella`, `bm_fable`). Script text is never changed:
  titles and room numbers get speech-only renderings, and espeak misreadings (heteronyms such as "excuse me", "live",
  "read"; teens stressed like "fifty") are corrected at phoneme level and listed per recording in the manifest. It is
  re-runnable per form and per recording and remakes only recordings whose script, phonemes or settings changed (their
  `revision` goes up). `_source/validate_audio.py` checks files, hashes, decoding and durations and runs a Whisper round
  trip (small.en, medium.en second opinion; files over 25 s are cut at sentence pauses first, because long-file
  transcription dropped sentence-initial words), listing recordings that differ from their script, ordinary words before
  name spellings; the pack's `AUDIO.md` is the index. Files hold speech only; pauses come from ADMINISTRATION.md.

## Mocks 10–12 (2026-12-08)

Owner: "Make three more SAT and TOEFL mocks … try using a cosyvoice that different from the other mocks … the other mocks
should be the difficult like the real exams" (Claude Code, Fable 5.2; Opus 5.5 reviewers, Sonnet 5.5 solvers).

- `_source/form10.py`–`form12.py`, same blueprint, `key_plan.py` and builder rules as forms 01–09 (the cross-form checks
  now cover twelve forms). New definitions start at `version` 1; forms 01–09 keep version 2 and their site files are
  byte-identical. Themes: 10 familiar things, citizen science, flamingos, noise-canceling headphones, loss aversion, rain
  shadows; 11 onions, Dunbar's number, honey, the safety elevator, tip-of-the-tongue states, dunes; 12 daylight saving
  time, desire paths, leap years, canned food, the hedonic treadmill, satellite navigation.
- Recordings: CosyVoice 3 (Fun-CosyVoice3-0.5B) clones of eight reference voices that no other mock uses, designed from
  written descriptions with VoxCPM2 (`_source/design_voices.py`, clips in `voices/`); forms 01–09 stay Kokoro.
  `_source/generate_audio_cosy.py` makes one take per sentence (cached in `artifacts/voicestudio/toefl-cosy-cache`),
  `validate_takes_cosy.py --reseed` hears every take with Whisper large-v3 and gives a misheard sentence its next seed
  (`cosy-seeds.json`), and `validate_audio.py --forms 10 11 12 --merge` adds the forms to the pack report. Result: 742
  takes, none flagged; the whole-recording check has no word difference in forms 10–12, only six name spellings
  (Lukas/Lucas, Cobb/Cob …). A few spoken lines were reworded where a voice kept slurring a phrase (for example "zoos"
  → "zookeepers"), and two hyphenated compounds are respelt for the engine only. Loop and pitfalls: `AUDIO.md`.
- Checks, repeated until a round found nothing: a keyed adversarial review of each form (no wrong key; 20 smaller findings
  fixed: a second Build a Sentence order, three items a test-wise reader could answer without the text or recording, an easy Upper Complete the Words
  paragraph, British wording in printed text, explanations), a question-only guess screen (the new forms are no more
  guessable than 01–09), a key-free solve (137 of 137 on each form), a recheck of every corrected item, and the weekday,
  gap-word and overlap scripts. `build.py`'s template now prints "recognizable" (one line of every form's `answers.md`).
- The Workshop's own builders cross-check the mocks: `MockExmps/toefl-listening-lab/_source/build.py --check` and the
  Reading one read every `mock-*/mock.json`, so run both after adding or changing a mock. They caught two Mock 10 Choose a
  Response prompts and a Mock 11 bus announcement that repeated Workshop Listening items; all three were replaced and
  recorded again (both builders now report no error or warning). The replacements had their own key-free solve and review (30 of 30, nothing found).
- On the page: `tests/toefl_smoke.py` sits Mock 01; the same suite pointed at Mocks 10, 11 and 12 (scratch copies, not kept)
  passed on a build, with practice, the timed sitting, the recordings and results.
- A prompt may quote part of a spoken line, never a whole one (`tests/toefl.test.mjs` treats a whole line in a display
  field as a script leak): Mock 10 Listening 17 quotes "In ten pages?".

## Review fixes (2026-12-03)

Owner: "all toefl work is rewrited and already commited, so make full check" (Claude Code, Opus 5.5).

- Older sittings keep their recordings and schedule. A sitting freezes each listening question's `window`, but clips and
  the timeline were looked up by form, so a sitting started before a re-recording heard the new clip in its old windows.
  `scripts/maintenance/toefl-legacy-audio.py` compares each earlier release (its `RELEASES` list) with the pack and writes
  `src/modules/exams/toefl/timeline-legacy.json` (12 older schedules in 9 forms) and `assets/toefl-audio-legacy/` (27
  MP3s, 4.5 MB, named `<slug>-<clip>.<sha8>.mp3`, never overwritten). `catalog.ts` picks the schedule whose windows match
  the sitting's own (speaking: the stage's seconds), the attempt audio route serves the old file and `next.config.ts`
  traces both folders. Practice always uses the current set. Before any recording or timing change, add the release
  being replaced to `RELEASES` and run the script; it fails if two schedules cannot be told apart.
- The Listening clip player follows the server clock: when a recording's metadata loads and when it starts playing, it
  seeks to the current position if it is more than 1.5 s off, so a slow load or the fallback Play button no longer plays
  from the offset captured when the player mounted.
- Answer letters: three modules had each letter once in most runs of four questions (01 Reading Module 1, 02 Listening
  Lower, 09 Reading Module 1; by chance about one run in eleven). `build.py` and `make_key_plan.py` now allow at most one
  such run in a module of up to 15 questions and two in a longer one. The plan kept the other modules, and
  `swap_to_plan.py` moved 31 keys by swapping each with the option at its planned letter. Answers are stored as option
  text and no moved explanation names a letter, so nothing else changed.
- The 38 recordings the Whisper round trip flagged were transcribed again with large-v3 and force-scored against the
  script: the audio favours the script in 26 of 34 flagged phrases; the other 8 are name spellings and one plural, and
  none changes a key. The AU voice codes are British voices (Kokoro has no Australian one); the site promises no accents.
- The Workshop's TOEFL Listening and Reading tests were re-keyed the same day: [product-surface](../product-surface.md),
  [reading-lab](../reading-lab.md).
