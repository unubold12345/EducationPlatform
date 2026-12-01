# Assessments: SAT, IELTS, JLPT, HSK, TOPIK, ЭЕШ and free mocks

Part of the [project guide](../PROJECT.md) (was PROJECT.md section 3). "Section N" in the text means that old numbering; the guide maps it to files.

### SAT and IELTS hubs (owner 2026-11-19)

`/exams/sat` and `/exams/ielts` (`exams/collection.tsx`) use the same cards as the JLPT, HSK, TOEFL and TOPIK hubs: eyebrow,
"Full Mock NN", the IELTS reading passage titles as the theme line (forms 02–12), questions, timed minutes, sections, the
access label (`hubAccess`), practice progress (`practiceStats` of the practice form), «Танилцах / эхлэх» or «Шалгалтаа
үргэлжлүүлэх» for an open sitting, and the practice link when the mock is open to the student. Cards take as many columns as
fit at 290 px minimum (three at full width, two on a laptop, one on a phone); TOPIK's hub uses the same rule.

### Digital SAT

- Mocks `sat-full-01` through `sat-full-09` are separately purchasable or picked with the Гадаад хэл plan
  (a retired SAT plan includes every SAT mock until it ends). Mocks 02–09 use original parallel practice forms with different contexts and
  numerical values, and separate first/lower/higher question banks (147 authored items per form,
  98 delivered per sitting). Shared question patterns are intentional; these are not calibrated
  College Board forms or independent official papers. Mock 01 and existing snapshots are preserved. Mocks 07–09
  (2026-11-14) add three context rows (urban heat, sport, waste) to `sat-additional.ts`; Math is the same parametric generator.
- 98 delivered questions: 54 Reading and Writing in two 32-minute modules, a 10-minute break, then
  44 Math in two 35-minute modules.
- Operational raw counts are 50 Reading/Writing and 40 Math. Routing assumes 65% accuracy; each
  module includes two pretest questions.
- Math includes multiple-choice and numerical-response items. Typed answers follow the Digital SAT's rules: keys are
  in lowest terms, and a fraction key between 0 and 1 whose decimal does not fit the five spaces also accepts the
  rounded or truncated four- and three-place decimals (3/7: .4285, .4286, 0.428, 0.429; 0.43 is too short).
  `satGridAnswers()` in `builders.ts` adds them for Mock 01 and 02–09; reviews and practice show the fraction
  (`answerDisplay`). Negative numbers print with the minus sign (−9).
- Every context row in `sat-additional.ts` must fit every template it fills: lower-route measures are weekly counts
  taken at the place, and the higher route's self-comparison item needs a limitation about who ran or rated the work.
- Reading and Writing option lengths (2026-11-30): no key is more than 1.15 times its longest distractor, and in every
  sitting (first module plus either second module) and in the free mock, always picking the shortest, second-shortest,
  second-longest or longest option scores at most 40% (now 13–36%; chance is 25%). Before, the second-longest option
  was the key in 54–62% of items, because most items had one long near-miss beside two short, obviously wrong
  distractors, and some templates and eight free items had a key up to twice as long as any other option. New items
  need two plausible distractors and a near-miss about as long as the key; `tests/additional-exams.test.mjs` checks
  both rules.
- Reading and Writing distractors (2026-11-30): a passage-free screen, in which a Sonnet student sees only the question
  and choices, ruled out 271 of 333 distractors in Mock 01, Mock 02 (standing for the 02–09 templates) and the free
  mock. They were absurd or trivial ("Some benches were painted green"), extreme ("must work everywhere") or off-topic,
  and the key was often the only careful choice. About 100 Mock 01 choices, 44 templates (about 100 choices) and 20
  free-mock choices now fail only on the passage: a misread number, a reversed relationship, the wrong group, place or
  factor, a true detail that misses the question, or a cautious claim about the wrong thing. At most one choice per
  item overstates. A re-screen ruled out 147 of 318. What remains is mostly notes items, whose stem names the goal, and
  strengthen/weaken stems; the screener still found most keys, so write new items with at least two near-misses in
  the key's register. Key-free solves of all changed items matched every key.
- Third check (2026-11-30): key-free Sonnet solves of every Reading and Writing item (Mocks 01–09 and the free mock,
  756) and of the Mock 01 and free-mock Math (88) matched every key; a script re-solved the 488 Math items in 02–09
  that have no figure, and all 83 figures were compared by eye with their question and key. Three 02–09 template slips
  were fixed: higher-15 took measurements "immediately after the storm" at museums and farms, first-17's blank
  followed a space and its sentence wanted a colon that no choice offered, and higher-26 said "a logistics research
  group is a group of researchers". Punctuation choices that start with a space are intended (the blank touches the
  word before it).
- Same-in-every-paper items (2026-11-30, found by the SAT Workshop check): Math higher-16 now has a different rise and fall
  in each paper (keys 96, 99, 91, 100, 84, 75, 120, 88%), and RW higher-18 and higher-23 name the paper's place and
  measure, so no 02–09 item is word for word the same in all eight papers.
- Possessive choices (2026-11-30): nonword choices (lower-19 "members's", higher-21 "teams's", free-mock item 22 "birds's")
  became "…, whose" fragments, since the SAT never offers misspellings; higher-21 now opens "Two teams studied … separately",
  because "The two team's reports" also read as one team's two reports.
- Fourth check (2026-11-30): key-free Sonnet solves matched every key again (R&W 02–05 and 06–09, 324 each; Mock 01
  and the free mock with their Math, 196; the 40 figure items from their descriptions), and a script re-solved the 488
  Math items in 02–09. Fixed from the solvers' notes: paper 08's context row aimed at "fewer muscle injuries" in a trial
  that measured sprint performance (now "faster sprint times"); first-10 now asks what reduces the chance that the two
  conditions already differed before the study, since "a separate control condition" was arguable; Mock 01 lower-11's
  key states the fact ("The fourth bus carried 27, more than any other bus"); free-mock item 22 has forty tagged birds,
  so "bird's" cannot be read as the species. A solve of the 13 changed items matched.
- Math figures (2026-11-30): black-on-white SVG drawings in the Digital SAT style, drawn to scale by `sat-figures.ts`
  (right and other triangles, rectangles, circles, parallel lines, a box, similar triangles, line, parabola and rate
  graphs on square grids). `sat-figure-files.ts` lists them and `node scripts/build-sat-figures.mjs` writes them to
  `public/sat-mocks/<question id>.svg` (the free mock's to `MockExmps/Free/_source/sat_figures/`, which `sat.py` copies
  into the pack). The alt text is the SVG title; a drawing never prints its key. `tests/sat-figures.test.mjs` fails on a
  missing or stale file. The folder is not under `public/exam-assets/` because source files may not name that path
  (`official-papers-removal.test.mjs`).
- On the xy-plane graphs, an axis number that the line or curve would run through is left out, as on a printed graph,
  and the gridlines at the arrowheads are not numbered (second check, 2026-11-30: curves crossed the numbers in most
  graphs). A circle's diameter length sits over its middle, with no centre dot, not over one radius. The AI math tutor gets each figure's
  alt text and the answer choices, because some items give their angles, points or graph only in the figure; the
  test checks that no drawing's alt text states its key, since hints send it too.
- Figures per form: Mock 01 has 7, on unchanged items (IDs kept). Forms 02–09 have 9. Pythagoras, circle, garden and
  30° triangle get a figure only. Five items are new:
  - first route: slope read from a graph (v2) and a parallel-line angle, typed (v2, replacing a rectangle perimeter
    the garden repeats; so every route now has six typed items);
  - lower route: a rate graph (v3) and an isosceles base angle (v3, replacing a 5-12-13 hypotenuse);
  - higher route: a parabola's equation read from its zeros and y-intercept (v2).
  The free mock has 4 figures.
- `balanceKeys()` in `builders.ts` places Math multiple-choice keys so A–D are each keyed four times in sixteen, never
  three in a row; the ID-based offset of `choice()` had keyed one letter only once in many modules. Only option order
  changed. Reading and Writing positions were already balanced.
- SAT texts show a block of "a | b | c" lines as a table (`PassagePane` `tables`, set for SAT in the runner, practice
  and pace). Other programmes use " | " in ordinary lines, so they keep plain paragraphs.
- Results are raw scores. There is no 200–800 scaled score.

### IELTS Academic

- Mocks `ielts-academic-01` through `ielts-academic-12` are separately purchasable or picked with the Гадаад хэл
  plan (a retired IELTS plan includes all twelve until it ends). Mocks 07–12 (2026-11-10) are described at the end of this section.
- Mocks 01–06: the 2026-11-09 revision strengthens all six forms: plausible Listening/Reading distractors,
  passage-specific paragraph matching, richer Writing data and a process diagram in Mock 05. Mocks 02–06 use authored
  connected scripts, with longer academic sections, rather than answer-announcing templates. Their three distinct Reading
  passages total about 2,200 words per form; each has a distinct essay, cue card and linked discussion.
  Full review and limits: [IELTS_MOCK_REVIEW.md](../IELTS_MOCK_REVIEW.md). Teacher review and learner calibration remain pending.
- Harder-question revision (owner 2026-11-27, "make it harder like the real tests"): `src/modules/exams/ielts-hard.ts`
  applies `ielts-hard/NN.json` to all twelve forms last in `definitions.ts`. Each file replaces Listening and Reading
  question texts, options, keys and explanations by position (L1–L40, R1–R40); recordings, scripts and passages are
  unchanged, so no audio revision. Keys are paraphrased, wrong options come from what the recording or paragraph
  actually says, completion gaps target words said or written once, give-away and "central argument" items are gone,
  and gaps with a second valid word were re-targeted. Typed answers also accept an article where the word limit leaves
  room ("the library" under a two-word limit, not under ONE WORD ONLY; none before a name), and a keyed number below 100
  as digits or words, with a pound sign where the note prints one. Revised forms are version 3 (01–06) and 2
  (07–12) with scored IDs ending `-h3` / `-h2`; Writing and Speaking IDs are unchanged. A form with a published
  admin version in `PublishedContent` keeps serving that version until it is republished. `tests/ielts-hard.test.mjs`
  checks every key and quoted evidence against the scripts and passages. Each form was blind-solved key-free by a
  Sonnet agent after the rewrite (80 of 80), then checked again on 2026-11-28 by reviewers holding the key (no wrong
  key; about a dozen close distractors, gaps and explanations tightened). Not fixed here: table-only Task 1 in 01–04
  and 06 (the typed-character plans of 07 and 10 went with the synthetic Listening; see the recorded revision below).
- Review fixes (2026-11-29; all twelve forms blind-solved key-free again, 960 of 960 keys stand): the ten inline
  `Student:` labels in the 02–06 Part 3 scripts are gone in audio revision 3 (below); Form 01 statement items print the
  TRUE/FALSE/NOT GIVEN or YES/NO/NOT GIVEN instruction and its passage titles read `Reading passage N · title`; typed
  answers accept "a"/"an" only by sound and never before a plural, an "-ing" word or an uncountable noun ("the lockers"
  is right, "a lockers" wrong). Left as style notes: Form 01's narrator line before the second student, back-to-back
  caller turns in 02–06 Part 1, repeated Speaking Part 1 openers in 02–06, a two-word limit that rejects "18th of July".
- Recorded-Listening revision (owner 2026-11-29, "replace all the existing mock exams' Listening"): all twelve forms
  play the owner's recorded sets from `MockExmps/IELTS/real-listening` (third-party IELTS practice tests, which the owner cleared for the site on 2026-11-30; the pack stays local;
  its README covers rights and `mapping.json` the source test of each mock). The 48 part files are copied unchanged into
  `assets/ielts-real-audio/` (109 MB) with their own reader `audio-response-real.ts`, route segment `/audio/real` and
  tracing key (138 MB function bundle after a build; no other audio route traces these files). `audio-files.ts` serves them from audio revision 4 (`IELTS_REAL_AUDIO_REVISION`); attempts and practice
  forms on revisions 1–3 keep their recordings (revision 3, Part 3 of 02–06 below, was committed with revision 4, so new
  attempts go straight to the recorded sets). `ielts-real.ts` runs last in `definitions.ts`: it takes the 40 Listening
  questions from `src/modules/exams/ielts-real/NN.json` (server-side, with the four part scripts), raises the version
  by one (01–06 → 4, 07–12 → 3) and gives Listening IDs `-r{version}`; Reading, Writing and Speaking are unchanged.
  `node scripts/build-ielts-real-listening.mjs` builds those files from the pack's `listening.json`, the Whisper
  transcripts in `artifacts/ielts-real-whisper3` and per-mock repairs in `scripts/ielts-real-listening-fixes/NN.json`
  (part titles, lost table rows and matching labels, typos, wrong keys, accepted forms, transcript corrections).
  Transcripts: faster-whisper large-v3 (GPU, float32) run once per Silero VAD chunk of up to 24 s with a punctuated
  prompt; chunks where Whisper dropped speech or echoed the prompt were found by word-timestamp coverage and
  transcribed again with the preceding text as prompt. Scripts have no speaker labels. A choose-TWO/THREE task keys
  its letters in alphabetical order, one per item; a typed list keys answers in the order heard (each instruction says
  so; the engine marks items one by one, so letters in another order score nothing). A part with several tasks prints
  each task's instruction above its own questions (`listeningPartInfo(...).runs`, timed and practice views; 34 of the
  48 parts, 7 with different word limits). A summary or notes task is stored as one prompt per gap (the whole paragraph,
  its own gap "____", the others "(17)"); consecutive gaps whose paragraphs match print it once with numbered answer lines,
  then one box per question (`runSegments`, `listening-shared.tsx`; 01 Part 3, 02 Parts 2–3); numbering that does not
  match stays one question per row. Mock 02's sheet capitalised every typed key, so its fixes file keys the
  common words in lower case and the article forms apply ("a decline"); names keep their capital. Every mock was
  blind-solved key-free by Sonnet agents and each difference resolved; a second key-free solve of the built sets
  (2026-11-30) found no wrong key (480 of 480; the one difference, 05 Q25, was the solver missing Brad's disagreement). `tests/ielts-real-listening.test.mjs` checks the
  audio, routes, items and that every typed key is heard in its part's script. Left as recorded: "31st of September"
  (04 Part 1), "social psychology" vs "political science" class (07 Part 3). Not done: the mobile practice route
  (`src/app/api/mobile/practice/[slug]`) asks `audioPath(slug)` without the form's audio revision, so IELTS practice
  audio in the app needs `audioPath(slug, form.audioRevision ?? 1)` there (until then the app's IELTS practice audio
  answers 404), and `src/app/api/mobile/exams/briefing/[slug]` counts the old part lengths. A hosted
  `PublishedContent` version of a mock keeps serving its stored, old Listening, and the admin editor cannot publish
  the new source over it (ids, version and audio revision differ), so check the hosted table for keys
  `ielts-academic-01`–`12` before deploying.
- Answer-pattern review (owner 2026-12-01, "check all ielts mocks ... fix it until no more"): scans of all 13 forms
  (keys among options, duplicate options, TRUE/FALSE/NOT GIVEN spread, explanation against key, word limits, spacing and
  brackets, figure files, Harper British spelling and grammar) found no wrong key. Reading choice keys were D in 29 of
  78 single-answer questions; seven were moved to A or B by swapping two options in `ielts-hard/NN.json` (01 R13, R24;
  02 R39; 03 R12; 04 R25; 05 R26; 12 R34), now A 19, B 19, C 18, D 22. Three Mock 01 keys stood out by length (R25 and
  R36 over 15% shorter than every wrong option, R40 95 characters against 71); one or two wrong options each were
  reworded. Keys, explanations, versions and IDs are unchanged: choices are stored and marked as option text, so open
  attempts and checked practice answers mark as before. Writing Task 2 in 02–06 now opens "You should spend about 40
  minutes" like the others; 04 Q10's explanation reads "28 September" (also in its fixes file). Left as printed in the
  third-party recorded sets: their options' American spellings (color, harbor; "flavour" is accepted beside "flavor")
  and per-part length patterns.
  - Second pass (owner: "check again ... until there are nothing to fix"): a key-free Sonnet solve of the 17 edited
    questions matched every key; Mock 01 R36 and R40 each lost a wrong option the solver called off-topic or absurd
    (now "Reducing storage costs by keeping fewer versions of each file"; "A digital archive earns trust by making its
    records as complete and neutral as possible"), and a re-solve of R35–R40 matched with no defensible second option.
    Harper now also lints the Reading passages (nothing real). Writing Task 1: distribution tables sum to 100, every
    figure's plotted values match its data (line points, bar heights, pie angles), prompt years are in the data.
    Mock 10's diagram label "Unsuitable panels → grind again" sat on its return arrow; it moved beside it
    (`MockExmps/IELTS/_source/figures.py`, `public/ielts-mocks/mock-10-writing-1.svg`). Task 1 tables at 390 px:
    03 hid its 2025 column off the card with no cue, and 01, 04, 06, 09 and 12 were clipped. `PassagePane` (timed
    sitting, practice, pace) now uses narrower cell padding, tighter on phones, and a table that still has to scroll
    sideways gets a hint line and a fade on the side that hides columns (09 at 390 and 1024 px). A Playwright pass of
    every section of the 13 forms in practice mode (all Listening parts, all 40 Reading questions, both Writing tasks,
    every Speaking part) at 390 and 1280 px found no overflow, broken image or console error.
- Listening: 40 questions in about 30 minutes, plus 2 minutes checking, using the four recorded parts (revision 4;
  earlier attempts keep the synthetic recordings).
- Reading: 40 questions over three passages (2,265 words) in 60 minutes.
- Writing: two tasks in 60 minutes.
- Speaking: a 12-minute simulation in four timed stages (Part 1, the preparation minute, the long turn, Part 3). The whole
  stage is recorded and stored for review. Where the Speaking Lab is enabled the student can take it with the AI examiner
  ("AI examiner in the IELTS mocks" in section 7); otherwise the prompts are read from the screen as before.
- Bands (2026-11-18): Writing and Speaking are graded by AI after the sitting (see "AI grading of Writing and Speaking"
  below); Listening and Reading raw /40 convert by the published Academic tables, and the overall band is their mean with
  IELTS rounding. Shorter (free half) mocks show raw Listening/Reading and no overall band. Practice estimates only.
- Authenticated audio serving resolves the exact mock slug to its own allowlisted recording files.
  Original and revised recordings are included in the production function trace. New audio provenance, script
  hashes, file hashes and durations live in `assets/exams/manifest.json`, `manifest-02.json` through
  `manifest-06.json`, and `manifest-v2-02.json` through `manifest-v2-06.json`. `scripts/generate-ielts-audio.py` (setup in its header) regenerates the revised 02–06 set with local
  Kokoro-82M neural voices (Apache-2.0) at one natural pace. Revised Parts 1–3 have 30-second reading/checking pauses;
  Part 4 has a one-minute preview and a continuous lecture. The generator also updates the answer-free
  `ielts-audio-v2.json` timing catalogue. Audio revision 3 (2026-11-29, 02–06): `episodeScripts(..., 3)` gives each
  student line that ran on after another speaker's Part 3 turn its own turn, and `scripts/generate-ielts-audio-v3.py`
  re-recorded only Part 3 (`ielts-0N-v3-part-3.mp3`, `manifest-v3-0N.json`, catalogue `ielts-audio-v3.json`) on the local
  Kokoro path of `scripts/generate-free-audio.py`; Parts 1, 2 and 4 are the revision-2 files. Its `--check` re-renders
  revision-2 Part 3 (same length, decoded PCM correlation 0.9998). `audioRevision` in each attempt snapshot selects the
  matching files and timing;
  missing revision means legacy audio, independently of the publishing version. Never overwrite a released recording set.
  Parts play back to back; the 30-minute stage leaves checking time after the last part.
- Mocks 07–12 (2026-11-10): Codex's offline pack `MockExmps/IELTS` (kept local, not committed) is converted by
  `node scripts/build-ielts-mocks.mjs` into `src/modules/exams/ielts-forms.json` (server-side, with keys and the
  four Listening scripts per form), `ielts-forms-audio.json` (answer-free file prefixes and part lengths),
  `public/ielts-mocks/mock-XX-writing-1.svg` and the two Listening plans (Mocks 07 and 10, drawn from the pack's
  fixed-width plans). Each form reuses the revised Mock 02 stages and timing. Question types: note completion,
  A–C/A–D choice, plan and bank matching, paragraph matching, headings (Roman-numeral labels), TRUE/FALSE/NOT GIVEN
  and YES/NO/NOT GIVEN; Speaking has nine Part 1 prompts, a cue card with two rounding-off questions and six
  Part 3 prompts. Completion keys also accept 6.30 for 6:30 and October 19 / 19th October for 19 October; the word
  limit counts the number that "AND/OR A NUMBER" allows.
- Mocks 07–12 audio: the pack's 80 kbps Kokoro recordings are re-encoded to 48 kbps mono in their own folder
  (`assets/ielts-forms/ielts-07-part-1.mp3` … `ielts-12-part-4.mp3`, 55 MB; hashes and durations in
  `assets/ielts-forms/manifest.json`).
- Audio functions: a Vercel function must stay under 250 MB, and the build bundles into a route every file its code
  can read, so one shared reader of `assets/exams` once put all 93 recordings (236 MB) into every audio route.
  Each folder now has its own reader and route: `/audio` reads `assets/exams` through `audio-response.ts`
  (IELTS 01–06 and JLPT, 180 MB bundle) and `/audio/forms` reads `assets/ielts-forms` through
  `audio-response-forms.ts` (IELTS 07–12, 77 MB), `/audio/hsk` reads `assets/hsk-audio` (HSK 1, 12 MB), `/audio/jlpt` reads `assets/jlpt-audio` (JLPT audio revision 2, 28 MB), `/audio/free` reads `assets/free-audio`
  (the free mocks, 12 MB), for both `/api/mock-attempts/<id>/…` and `/api/exam-practice/<slug>/…`. `audio-handlers.ts` holds the shared checks and reads no files;
  `audioPath()` in `audio-files.ts` picks the route, and each route refuses the other folder's mocks.
  `next.config.ts` lists only the `/audio/forms` folder: tracing keys match anywhere in a route path, so an `/audio`
  key would also feed `/audio/forms`. Give any new recording set its own folder, reader and route segment, and
  check the bundle sizes in `.next/server/app/api/**/route.js.nft.json` after a build. Mocks 07–12 had one recording set until the
  recorded-Listening revision (audio revision 4 above); an attempt without `audioRevision` keeps the synthetic set. Scripts stay out of the definition (and so out of attempt snapshots); practice
  mode reads them by part after a check. Teacher review and learner calibration remain pending.

### JLPT N5 and N4

- `/exams/jlpt?level=N5|N4` lists six forms per level, purchased access, saved practice progress and open attempts.
- `jlpt-n5-01`–`06`: 21 vocabulary / 20 min, 22 grammar-reading / 40 min, 24 listening / 30 min.
  `jlpt-n4-01`–`06`: 28 / 25 min, 29 / 55 min, 28 / 35 min. Server deadlines and attempt snapshots use the existing exam engine.
- `scripts/build-jlpt-mocks.mjs` converts offline `MockExmps/JLPT` source into twelve private `assets/jlpt` definitions and an answer-free catalogue. Authoring packs and official format reference images stay excluded from deployment.
- Audio revision 1: `scripts/generate-jlpt-audio.py` uses local Kokoro-82M Japanese voices (Apache-2.0) and Misaki Japanese G2P. The 24 MP3s in `assets/exams/jlpt-*-part-*.mp3` have script/file hashes, measured durations and per-item timings; protected mock/practice audio routes apply the existing access and active-sitting checks.
- Audio revision 2 (2026-11-16, current): only the narrator changes (owner decision). `scripts/generate-jlpt-audio-v2.py`
  (setup in its header) reads instructions, item numbers, questions and spoken choices with VoxCPM2 (openbmb/VoxCPM2,
  Apache-2.0) run locally through the VoiceStudio desktop app's engine install: one cloned warm male voice (reference clip
  in `assets/jlpt-audio/voices/`), N5 lines slowed to 0.92. The woman and man are revision 1's exact Kokoro takes, read
  from its utterance cache; every line is levelled to one loudness. Track layout and pauses match revision 1.
  Speech-only kana fix narrator readings the voice gets wrong (numbers before 番 and answer numbers, 何です/何を/何時,
  名札, 申込書, furigana including okurigana); per-line seed overrides and extra readings live in
  `scripts/jlpt-audio-v2-lines.json`. Files: `assets/jlpt-audio/<slug>-part-N.mp3`
  (48 kbps mono), `<slug>-audio.json` manifests and `src/modules/exams/jlpt/audio-catalog-v2.json` timings, served by
  `/audio/jlpt`. JLPT definitions carry `audioRevision: 2`, so new sittings and practice use revision 2; an attempt
  snapshot without it keeps the Kokoro files in `assets/exams`. Every narrator line was transcribed with Whisper large-v3
  and compared in kana; nobody has listened to it all yet.
- Forms 04–06 per level (2026-11-19, Claude Code, Opus 5.5; source `MockExmps/JLPT/_source/n5_more.py`, `n4_more.py`)
  follow the same blueprint, with their own themes and per-form extra kanji readings (`build.py` `supporter`, so forms
  01–03 build byte for byte as before). They have only audio revision 2: `scripts/generate-jlpt-takes.py` makes their
  woman/man Kokoro takes into revision 1's cache with the same voices and speeds (checked to reproduce an existing take
  exactly), with speech-only kana for what misaki misreads (digits before counters, 一日, 箱, 階, 重そう, 泊/匹); then
  `generate-jlpt-audio-v2.py --forms 4,5,6` adds the narrator and tracks and merges the timing catalogue.
  `audio-files.ts` serves revision 2 to every attempt on a form that has no revision 1.
- Timed sitting layout (2026-11-19, owner-picked "answer-sheet sidebar"; `jlpt/section.tsx`, `jlpt.css`): the runner hands
  JLPT its clock, save status and stop button and drops the shared toolbar, meta row and footer. Left: section title,
  問題N heading with instructions, the question page (reading passages sticky beside their questions when the column is
  760 px+), options in two columns when the longest fits half the width. Right, sticky: clock, ふりがな, the three
  sections, and a 解答用紙 with one row of numbered bubbles per question grouped by 問題 (filled = chosen, ⚑ = flagged;
  a row jumps to its question), count, directions, stop. Under 1100 px it is a sticky top bar whose sheet opens on demand.
  Restore the earlier layout with `artifacts/design-backup-2026-11-19-jlpt/restore.ps1`.
- Timed listening follows the server clock, with no pause/replay; practice can replay one item and reveals its transcript only after checking. Written questions keep shared passages together, use numbered options and support optional authored furigana. Result skill links open focused practice.
- Per-mock access uses the existing simulated ₮10,000 purchase, or a Гадаад хэл pick (2026-11-13). Raw scores only; no 180-point conversion or pass/fail claim.
- All questions are original drafts awaiting Japanese-teacher review. Situational text replaces illustrations. Synthetic tracks are shorter than the official listening window; remaining time is answer checking. Native-speaker listening review and learner calibration remain pending.

### HSK 1 (2026-11-11)

- The owner asked for the offline HSK pack on the site. `hsk1-mock-01`–`03` (program `hsk`) follow the current regular HSK 1 (2.0)
  paper: Listening 20 items in 15 minutes, then Reading 20 items in 17 minutes (32 minutes; the paper's 5 minutes of personal
  information and 3 minutes of answer transfer are not needed on screen). Eight five-item parts: picture √/×, three-picture choice,
  dialogue to one of six pictures, short question with three printed answers; word–picture √/×, sentence to one of six pictures,
  question to one of six answers, word into a gap. Every printed Chinese line carries the pack's pinyin (a Pinyin toggle hides it);
  each part opens with the paper's worked example. Hub `/exams/hsk`; `/exams` has an HSK card.
- Build: `node scripts/build-hsk-mocks.mjs` converts `MockExmps/HSK` (never deployed) into `assets/hsk/<slug>.json` (server-side,
  with keys and listening scripts), `public/exam-assets/hsk/` (118 answer-free, text-free SVG pictures) and the client-safe
  `src/modules/exams/hsk/catalog.json`. Display data sits in `question.hsk` / `group.hsk` (pictures, pinyin lines, choices,
  example) and the single pictures in `figure`; `pictures` is an immutable content field, so admin edits can fix text and pinyin
  but not media. Answers are the labels (√/×, A–F).
- Audio: the pack has none (it is reader-administered), so `scripts/generate-hsk-audio.py` (setup in its header) synthesises it
  locally with Kokoro-82M v1.0 Mandarin voices (narrator `zm_yunxia`, woman `zf_xiaoyi`, man `zm_yunxi`, speed 0.9), from the
  pack's authored pinyin rather than automatic conversion (neutral tones, 一/不 as printed; third-tone runs changed). Each item is
  read twice (5 s, then 10 s), with each part's instruction and example; about 11 minutes per mock, the rest of the 15 minutes is
  checking time. Four tracks per mock, 48 kbps mono, 12 MB in `assets/hsk-audio` with hashes and per-item timings
  (`src/modules/exams/hsk/audio-catalog.json`, used for practice replay). Voices were chosen by a Whisper-small round trip
  (2026-11-11): over the 60 scored items 0.97 mean toneless and 0.96 toned pinyin match; the weakest are 2–3-syllable phrases
  (喝水 heard as 河水). No person has listened to them.
- Own audio route segment `/audio/hsk` (`audio-response-hsk.ts`, both `/api/mock-attempts/<id>/…` and `/api/exam-practice/<slug>/…`),
  with the usual rule: in a sitting only the part playing now. Results: raw correct (40) and the paper's practice conversion
  (correct × 5 per section, 200 in all; 120 is the usual pass mark), stated as not an official or equated score. Access is the ₮10,000 per-mock purchase or a Гадаад хэл pick (2026-11-13). Practice mode, the practice assistant and the review coach (`hsk` chat subject) get
  pictures as their descriptions (`hsk/describe.ts`). Tests: `tests/hsk.test.mjs`, browser group `hsk` (`tests/hsk_smoke.py`).
- All items, pictures and keys are DeepSeek Harness drafts (2026-11-10) awaiting a Chinese teacher's review; not HSK 3.0.
  Superseded on 2026-11-19 by the HSK 3.0 forms below (same slugs).

### HSK 2 (2026-11-16)

- The owner asked for three HSK 2 mocks. `hsk2-mock-01`–`03` (program `hsk`) follow the regular HSK 2 (2.0) paper: Listening 35
  items in 25 minutes, then Reading 25 items in 22 (47 minutes on screen). Ten groups keep the paper's numbering: `hsk-l-1`
  (sentence and picture, √/×, 10), `hsk-l-2a`/`2b` (dialogue to a picture; six pictures with one used by the example, then five),
  `hsk-l-3` (two-turn dialogue, question, three printed answers, 10), `hsk-l-4` (four-turn dialogue, 5); `hsk-r-1` (sentence to a
  picture), `hsk-r-2` (word into a gap), `hsk-r-3` (a text and a ★ statement, √/×), `hsk-r-4a`/`4b` (sentence to its matching
  sentence; six with one in the example, then five).
- Authoring pack `MockExmps/HSK2` (never deployed; in `.vercelignore`): `_source/content.py` (items, keys, pinyin, explanations),
  `_source/scenes2.py` (35 new drawings on the HSK 1 primitives) and `_source/build.py`, which checks counts, keys, that every
  set entry is used once, and that every sentence stays inside the 300-word HSK 1–2 list plus a short documented list of extras
  (plural pronouns, split verbs such as 游, 天, 分, 杯), then writes `mock.json` and the pictures. No PDFs or printable booklets.
- The same `scripts/build-hsk-mocks.mjs` converts both levels (HSK 1 output is unchanged). An HSK 2 group carries
  `hsk.layout`, the HSK 1 page type it is drawn as (`J` is the text-only √/× part), so `hskPart(groupId, group)` and the views
  need no level switch; `question.hsk.statement` holds the ★ statement. The catalogue has `level`; `hskLevel(slug)` reads it from
  the slug. 200 pictures are served (`hsk2-mock-0N/`, `hsk2-examples/`).
- Audio: `scripts/generate-hsk2-audio.py` loads the HSK 1 generator for synthesis (same model, voices, pinyin-driven speech) and
  merges its timings into the shared `audio-catalog.json`; the HSK 1 script keeps other levels' entries. Every item is read twice
  (3 s, then 8 s in Parts 1–2 and 10 s in Parts 3–4); about 22 minutes per mock, four tracks, 23 MB more in `assets/hsk-audio`
  (35 MB in all, same `/audio/hsk` route). In a sitting the page follows the item being read (`hskPlayingItem`), so Part 2 turns
  from its first picture set to its second. No Whisper round trip and no human listening has been done for these tracks.
- Results use the same conversion: each section out of 100 (a correct answer is 2.86 in Listening, 4 in Reading), 200 in all.
- All items, pictures and keys are Claude Code (Fable 5.2) drafts awaiting a Chinese teacher's review. Superseded on
  2026-11-19 by the HSK 3.0 forms below (same slugs); the tests now cover 3.0.

### HSK 3.0 HSK 1 and HSK 2 (2026-11-19)

- The owner asked to move HSK 1–2 to HSK 3.0 (the 2026 paper and word list). The six mocks keep their slugs
  (`hsk1-mock-01` … `hsk2-mock-03`) and question-id pattern; the content is replaced (definition version 2). HSK 1: Listening
  20 in 15 minutes (word → 3 pictures, sentence → the word it contains, dialogue → picture bank, statement + question), Reading
  20 in 25 (sentence → picture, question → answer, word into a gap, short text + ★ question with three answers; layout `RQ`).
  HSK 2: Listening 25 in 20 (sentence → 3 pictures, dialogues → pictures in two sets, dialogue + question), Reading 25 in 30
  (sentence → picture, word into a gap, sentence matching in two sets, `RQ`), and a new Writing stage `hsk-w`, 10 in 10:
  `hsk-w-1` (layout `W1`: a word with one character drawn as its shown component and a dashed box, pick the missing component
  from an A–F bank) and `hsk-w-2` (layout `W2`: type the character whose pinyin is printed in the gap; kind `short`, matcher
  `text`, answers only from the 100 HSK 1–2 handwriting characters). 40 and 60 minutes, the papers' totals (owner,
  2026-11-19; Listening follows the recording, Reading has the rest); 300 questions.
- Forms 04–06 (owner request the same day): `hsk1-mock-04`–`06` and `hsk2-mock-04`–`06`, the same paper with wholly new
  items (`MockExmps/HSK3/_source/forms456.py`) and pictures (`_source/scenes3.py`: the HSK 1–2 drawings plus 24 new scenes,
  each form in its own palette). Twelve mocks, 600 questions. They repeat form 01's shared worked examples; every six-entry
  bank gives one entry to the form's own example. `build.py` leaves forms 01–03 byte-identical, and the site code reads the
  catalogue, so only the tests' counts changed. Audio: the six new slugs only (24 Kokoro tracks: HSK 1 671–684 s, HSK 2 897–902 s); forms 01–03
  changed only by the audio fixes below. The new pictures are named by a hash of the drawing, so a URL never names the answer.
  Recheck the same day (owner request): authored pinyin against pypinyin, every picture against its key and the figures'
  gender, a key-free re-read and a near-duplicate scan against forms 01–03. 24 items were reworded or replaced
  (replies that fitted two questions, lines that nearly repeated another form, 茶 split as 艹 + 余 and 多 as 夕 + 夕 in
  Writing 1). The generator's `speech_pinyin` now keeps 可能 as ke-neng (its splitter read ken-eng). A faster-whisper
  large-v3 round trip on all 135 new listening items: mean toneless match 0.968; the misses left are tone-only on single
  words (下雪, 学生, 钱) and Whisper's trailing hallucinations. Forced-alignment scores of the single-word L1 items, with
  forms 01–03 as the baseline, showed that Kokoro cannot say 饺子 on its own (heard as xiǎo in every voice, spelling and
  speed tried): hsk1-mock-04 L1 1 is now 苹果, and hsk1-mock-06 L1 starts with the man (`L1StartsWithMan`), which every
  word there suited better. Blind solve (owner request; a Sonnet subagent answered key-free sheets of the 300 questions
  with transcripts and picture descriptions): 298/300 matched the key. One miss was real: hsk2-mock-05 W1 51, tāmen + 也,
  is 他们 or 她们 with both 亻 and 女 in the bank (now 好看, 子 + 女). Its flags led to five more rewrites: 楼下 from the
  sixth floor next to a 五楼 option (hsk2-05 R4 48), 走一个小时的路, colloquial 哪个楼, an HSK 1 sum (hsk1-05 L4 18), a
  weak picture match (hsk1-04 R1 25) and 晚上六点下班. Its level flags (正在, 中学生, 下班, 妻子) were 2.0-list false
  alarms. Forms 01–03 audio, fixed the same night: the 可能 narrator questions (hsk2-mock-01 L3 24, -02 L3 18, -03 L3
  23–24; Part 3 regenerated, now heard as 可能) and form 01 L1, which now starts with the man (`OLD_L1_MAN_FIRST` in
  `build.py`; 米饭 scored −14 in the woman's voice and +11 now). Their texts and the other parts' tracks are unchanged.
  Not done: human listening and a teacher's review. `tests/hsk.test.mjs`,
  `tests/hsk_smoke.py` and the pack check in `tests/language-decks.test.mjs` now expect 12 mocks / 600 ids.
- Independent check of forms 04–06 (2026-11-20, Claude Code, Opus 5.5; owner request; read only, nothing changed):
  every listening part's `scriptSha256` matches its current set, so no track is stale after the late rewrites, and the
  site's keys match the pack's. On a fresh 3001 build `npm run check -- hsk` passed (it covers form 01 of each level), and a
  scripted pass bought each of the six forms (simulated payment), found no key in the practice or timed views, loaded all
  172 pictures and every audio part, and scored 40/40 or 60/60 from the server's keys. A second key-free Sonnet solve:
  HSK 2 180/180; HSK 1 117/120, the three misses one shifted row in hsk1-mock-04 R3 (the keys 岁, 下雨, 漂亮 are right).
  Its flags were judged sound: 好□ shown as 马 (女 would make 妈, but 好妈 is no word and the pinyin is toneless ma),
  □电话 shown as 丁 (叮 is dīng), 丩 for 叫 (rare, but Noto Sans SC draws it at 1440 and 390) and 你怎么了？ → 我有点儿冷。
  A near-duplicate scan among forms 04–06 found only four stock phrases. Still not done: human listening and a teacher's
  review.
- Pack `MockExmps/HSK3` (never deployed; README there): `_source/content.py` (new items, rewrites of kept 2.0 items, Writing
  banks) and `_source/build.py`, which reads the deck lists from `scripts/language-decks/lists.mjs` and stops if any printed or
  heard word is outside them. `scripts/build-hsk-mocks.mjs` now converts this pack only (the 2.0 packs `MockExmps/HSK` and
  `MockExmps/HSK2` stay as sources; it still copies the 2.0 example pictures the free HSK 1 mock shows).
- Audio: `scripts/generate-hsk3-audio.py` (same Kokoro voices and pinyin-driven speech as the HSK 1 generator) wrote 21 tracks
  (HSK 1 four, HSK 2 three per mock; the HSK 2 part-4 files were removed) with `paper: 'HSK 3.0'` manifests and new timings.
  `listeningFile` serves only the parts a mock has. No Whisper round trip or human listening yet.
- Views: `hsk/view.tsx` draws `ComposeWord` (W1) and `BlankSentence` (W2, with its one-character input and the key after a
  wrong check); the practice page hides its generic short-answer box for HSK; the engine adds the 书写 section; the result's
  practice score is 100 per section (200 or 300) with a 60% guide mark (the 2.0 pass share; 3.0 thresholds are not published);
  the briefing lists the structure from the paper's own groups. The AI description of a W1 item hides the gap character.
- Caveats: old attempts and practice results share slugs, ids and audio file names with the new content (an HSK 2 sitting
  started on 2.0 and still open would ask for a part 4 that is gone). The 3.0 layout follows public descriptions; no official
  sample paper was available. All items await a Chinese teacher's review. The free HSK 1 half mock is still 2.0.
- Tests: `tests/hsk.test.mjs` (rewritten for 3.0) and `tests/hsk_smoke.py` (3.0 practice incl. Writing, full sittings).

### ЭЕШ mocks (the ЭЕШ plan; called University Prep before 2026-11-13)

- 194 imported papers live on the site, all with program `entrance`:
  - `eesh-math-<year>-m1`–`m5`: 55 Mathematics forms for 2015–2026 (2020 excluded).
  - `eesh-physics-<year>-p1`–`p5`: 60 Physics forms for 2015–2026. Since 2026-11-20 each year follows its own paper's
    item order and points (`MockExmps/Physics/<year>/blueprint.json`, sources in the Physics README); 2024 (no paper
    found) copies 2026, and the 2015, 2017, 2021 and 2022 Part II tasks follow 2026's. Each description says which.
    `tests/mock-fixes.test.mjs` runs its checks for a 2026 item only on the papers whose blueprint uses that item.
  - `eesh-chemistry-<year>-c1`–`c3`: 18 Chemistry forms for 2020–2023, 2025 and 2026 (no 2024 reference was found).
    40 A–E items (68 points) and four Part II tasks of eight one-digit cells (32 points); 100 minutes.
    2020–2023 Part II tasks are provisional (no official Part II source); the task says so.
  - `eesh-biology-<year>-b1`–`b3`: 21 Biology forms for 2020–2026. 50 A–E items (46 in 2026, 76 points) and four
    Part II tasks with numeric or choice-number answers (24 points); 80 minutes. 2020, 2021 and 2023 Part II tasks
    are provisional.
  - `eesh-english-<year>-e1`–`e5`: 40 English forms for 2018–2020 and 2022–2026.
- Source and build: the offline authoring packs stay in `MockExmps/` (never served or deployed).
  `node scripts/build-entrance-mocks.mjs` converts them into `assets/entrance-mocks/<subject>/<slug>.json`
  (server-side content with answers) and `public/exam-assets/eesh/<subject>/<slug>/*.svg` (2825 diagrams).
  It also writes the client-safe catalogue in `src/modules/exams/entrance/catalog.json` and
  `catalog-data.ts`. `next.config.ts` traces the content JSON for every server route. Rerun it after editing
  `MockExmps`, naming the subjects you changed (`node scripts/build-entrance-mocks.mjs biology chemistry`): the
  committed Mathematics/Physics output differs from what the script now produces from `MockExmps` (diagram sizes
  were adjusted after generation), so a full rebuild rewrites those 115 papers; the difference is the crop by `scripts/trim-figure-svgs.py`, so after
  rebuilding Mathematics or Physics run it for that subject (`python scripts/trim-figure-svgs.py physics`). The catalogue is always rebuilt from
  every pack. Chemistry/Biology figures are the packs' own SVG files; an explanation shorter than 12 characters
  is shown after its answer ("H₂SO₄: +6."). Biology's generic "№ / Бүтэц / жишээ" tables are left out when every
  word in them is already in the question or its options (360 items); every other figure is shown. The Biology
  generator also hyphenated case endings onto ordinary nouns ("Шош-ийн"); the converter spells the 63 reviewed
  forms out ("Шошны", "үндсэнд", …) and fails the build on any new one. Hyphens after abbreviations, units and
  numbers (ДНХ-ийн, 3 мин-д, 20 °С-д) are correct Mongolian and stay.
- Results (all ЭЕШ papers, fixed 2026-11-10): each skill row counts only its own questions; a precedence slip had
  made every row show the whole paper. The header separates wrong from blank answers, and the review list opens on
  the wrong answers, or on the blanks when nothing was answered wrongly.
- Chemistry and Biology prompts are Mongolian prose with Unicode formulas, so they render as text (no KaTeX) with
  the scratchpad; the AI assistant and Workspace chat have `eesh-chemistry` and `eesh-biology` subjects.
- `src/modules/exams/entrance/content.ts` loads a paper on demand (one `readFileSync`, cached).
  `findExam()` resolves it lazily; SAT/IELTS definitions stay in memory. `getExam()` still applies
  published content versions and admin edits.
- Format: Mathematics has 36 A–E questions plus four multi-part constructed tasks; Physics has 46 A–E
  questions plus four constructed tasks; English has Part I (grammar, vocabulary, communication,
  reading) plus Part II matching/cloze tasks. Each paper is 100 points. Mathematics and Physics are
  100 minutes and have no calculator; English follows the 80-minute house timing (the 2022–2026 papers
  print no duration). Physics uses g = 10 m/s².
- Marks: each question carries its printed points. Mathematics task points (7 each) are split over
  their parts with integer largest-remainder weights. Typed Mathematics answers accept Unicode or
  ASCII signs, comma or semicolon intervals, equivalent fractions/decimals and scientific notation;
  symbolic expressions are compared after normalisation. Physics constructed answers are numeric
  where possible, with a text matcher for the one direction answer.
- Presentation: the ЭЕШ sitting is the compact `entrance/session.tsx` workspace, not the retired paper
  booklet. It has one page per multiple-choice item, one page per constructed task or Part II task,
  a slide-over answer sheet grouped by printed section, a per-question flag, a collapsible scratchpad
  for Mathematics and Physics, and a side passage pane for English reading. Stored SVG diagrams render
  as images, so their internal styles never leak into the page. KaTeX typesets short pure formulas and
  all Mathematics options; longer Mongolian prose stays as text, except powers and subscripts inside it (…талст
  3×10^(−7) мг…, N_A, C_экв·U), which are typeset in place (powers 2026-11-25, subscripts 2026-11-26). The sources
  write powers as `^( )`, `^2020` and subscripts as `_( )`, `_12`, `_max` or a Mongolian word (`C_экв`, `F_ү`);
  `math-typesetting.ts` braces the whole group for display (a fraction in a power stays 1/4, word subscripts are set
  upright), follows the papers' log notation (`log_58` is base 5, `log_√516` base √5, `log_10(20)` base 10), and maps
  ∛ ∜ ′ ″ and π before a letter, which KaTeX used to reject. In prose, `_` counts only after one to three Latin or
  Greek letters, so blanks and snake_case stay text; a bracket or `|` whose partner is in the prose stays there.
  Numeric fractions stack whole (2026-11-26): a decimal stays on its side (6/0.4, 6.28/10, 90·0.9/1.8), a power stays
  on the denominator (50/2.5², 3/10^(−7)), and a minus after a number stays outside the fraction (6 − 1/3); a comma
  still separates ((0,99/2)). log, ln, lg, sin, cos, tan, cot, tg, ctg, arcsin, arccos, arctan and lim are upright
  operators, unless they are part of a longer Latin word (limit, cosine).
  Since 2026-11-26 KaTeX takes every ЭЕШ Mathematics and Physics text (209 used to show their source text). A root
  over a bracket takes the whole bracket, nested ones included (√(3√(5√(3√(5…))))), a root over letters covers the run
  (√x dx, 2√ab) and a bare √ is the radical sign; ½ ¼ ¾ are fractions, Ā and Ē barred letters, ∪ ∅ % TeX symbols.
  Set braces ({2; 8/3}, A={1,…,101}) are escaped, so 180 texts whose braces KaTeX used to swallow now show them; a
  text that already holds TeX commands keeps its braces as groups. A multiple of π stays whole on top (5π/6).
  Mongolian words in an option or answer (Арифметик; d=9 · x=… эсвэл x=… · Шийдгүй) stay text beside the formulas
  (`optionParts`).
  Stored text and answers are unchanged; `tests/math-typesetting.test.mjs` fails if any ЭЕШ Mathematics or Physics
  text shows a raw caret or underscore, a fraction split from its decimal or power, an italic function name, or a
  formula KaTeX rejects.
- English listening: the 2018 and 2019 writing packs include a script but no recording. Those papers
  show the script as a labelled text panel (“бичлэг оруулаагүй”). No fabricated audio is served.
- Results: 100-point total, per-domain points and correct counts, a wrong/blank/correct filter and a
  review that repeats the shared task text, figure, reading or listening material. Review answers and
  explanations come from the paper snapshot, never from current definitions.
- Access is ₮10,000 per paper or the ЭЕШ plan; the server checks it on start, read, save,
  check, audio and AI paths. Practice mode, the admin question fixer and versioned publishing work.
  In practice mode a diagram keeps its natural size in the timed session's white frame and shrinks to the card on
  narrower screens, with no height cap (some are three times as tall as wide); until 2026-11-26 `practice.css` had no
  rule for it, so a 640 px physics diagram widened a 390 px page to 716 px. As in the timed session, the widest short
  diagrams (chemistry 970×170, biology 900×160) come out small on a phone, with labels about 5 px tall.
- `tests/entrance-mocks.test.mjs` checks all 194 papers: 5 forms per year (3 for Chemistry/Biology), unique IDs, five options,
  answer membership, answer spread, 100-point totals, diagram files, typed-answer equivalence and a
  full 100-mark report. `tests/entrance_mocks_smoke.py` covers the hub, access, a bought Mathematics
  paper, the ЭЕШ plan, the reading/Part II layouts and mobile widths.
- Provenance: 2015–2021 Mathematics/Physics references are official or clearly labelled annotated
  editions; 2022–2026 Mathematics and English references are third-party copies/transcriptions,
  not official БҮТ files. Every paper says it is practice content, and explanations are the site's own.
  Teacher review and student-based difficulty calibration remain pending.

### Free half-length mocks (2026-11-13)

- The owner asked for the offline free pack (`MockExmps/Free`, prepared 2026-11-12) on the site. Ten mocks, about half a full mock
  each: `eesh-{math,physics,chemistry,biology,english}-free` (50 points; 50/50/50/40/40 minutes), `sat-free` (one module of each
  section, no break or routing, 67 minutes), `ielts-academic-free` (Listening Parts 1–2, Reading Passages 1–2, Writing Task 1, Speaking
  Parts 1–2; 84 minutes), `jlpt-n5-free` (45 minutes), `jlpt-n4-free` (58) and `hsk1-free` (10 + 10 items, 17 minutes).
- Access: every signed-in, verified account, with retakes and practice, no plan or purchase; never sold (`createMockOrder` refuses them),
  never picked, and not counted in the paid mock totals or collections (`findExam` resolves them by slug only).
- Review before release (2026-11-13, owner request): two Claude Opus 5.5 subagents re-derived every key and found none wrong; they fixed
  four ambiguous ЭЕШ English items, an ambiguous Biology sub-question, SAT/IELTS/JLPT/HSK ambiguities and wording in the generators, and
  the pack was rebuilt (`python -B MockExmps/Free/_source/build.py`; `grade_with_engine.mjs`: every key full marks, empty 0). Physics 2.1c
  now asks for the magnitude.
- Build: `node scripts/build-free-mocks.mjs` writes `assets/free-mocks/<slug>.json` (private; ЭЕШ keeps the stored-paper shape and is
  wrapped by `storedEntranceDefinition`), `ielts-academic-free-listening.json` (scripts by part, for practice after a check),
  `public/exam-assets/free/<slug>/*.svg` (own folder, because the ЭЕШ and HSK builds wipe theirs; the HSK worked examples are shared) and
  the client-safe `src/modules/exams/free/catalog.json`.
- Audio: `scripts/generate-free-audio.py` (setup in its header; same Kokoro voices, pace and per-item structure as the paid IELTS v2,
  JLPT and HSK generators) writes 14 tracks to `assets/free-audio` (48 kbps mono, 11.8 MB, hashes in its `manifest.json`) and
  `src/modules/exams/free/audio-catalog.json`. Recorded lengths leave checking time: IELTS 567 s of 900, N5 444 of 900, N4 561 of
  1,080, HSK 387 of 480. A Whisper-small round trip found every IELTS answer and 0.82–1.00 JLPT kana recall; HSK item 1 (小猫, woman's
  voice) was misheard. Nobody has listened yet.
- Site details: each programme hub shows its free mock as the first tile (the `/exams` strip was removed on 2026-11-14); briefings say free and half-length; the HSK result scales
  each section to 100 by its item count (×10 here); the free IELTS Speaking ends after Part 2 (stage `ielts-speaking-2-final`, which the
  examiner closes with the end-of-test line). Admins can fix them like any mock. Teacher and native-speaker review remain pending.
- IELTS answer lengths (2026-12-01): every Listening choice key was the shortest option (4 of 4) and three of six Reading keys
  were clearly the longest. Eight wrong options in `MockExmps/Free/_source/ielts.py` were shortened or lengthened (Listening 11, 12,
  14; Reading 11, 13, 24, 25); keys, explanations and the scripts are unchanged, so no audio was regenerated. The briefing
  said "no band score" beside "Оноо + AI band"; it now says Listening and Reading give raw scores and Writing and Speaking an
  AI practice band. The pack and `assets/free-mocks/ielts-academic-free.json` were rebuilt; no other free mock changed.

### TOEFL iBT (2026-11-18)

- On the site since 2026-11-18: nine forms `toefl-01`…`09` at `/exams/toefl` (Гадаад хэл Basic/Pro, or ₮10,000 for 7 days per
  mock). `scripts/build-toefl-mocks.mjs` turns the pack below into `assets/toefl/toefl-NN.json` (server-only definitions, read
  lazily by `toefl/content.ts`), `assets/toefl-audio/` (459 MP3s, 64.5 MB, `manifest.json` with hashes) and the client-safe
  `src/modules/exams/toefl/catalog.json` and `timeline.json`. It is deterministic; rerun it after any pack change
  (`tests/toefl.test.mjs` checks counts, keys, hashes and that client files hold no key or script).
- Sitting (20 stages): Reading Module 1 20 min, Module 2 9 min routed Upper at 21 of 35; Listening Module 1 runs on a server
  timeline (each clip once, then an answer window of 20 s per Choose a Response item or 25 s per question after a set) and
  Module 2 is routed Upper at 20 of 32 with its own length per route; Writing: Build a Sentence 6 min, email 7, discussion
  10; Speaking: two introductions, 7 Listen and Repeat items (8–12 s to answer) and 4 interview questions (45 s), each
  recorded and uploaded like IELTS Speaking. Engine additions are opt-in fields: `routeAt`, `variantSeconds` (read through
  `stageSeconds`) and a question `window` (a changed answer outside it plus 5 s is refused); SAT routing is unchanged.
- Audio has its own routes and function bundles (`/api/mock-attempts/[id]/audio/toefl`, `/api/exam-practice/[slug]/audio/toefl`):
  during a sitting only the clip playing now on the server clock is served; practice serves any clip after the access check.
- Views live in `src/modules/exams/toefl/` (hub, briefing, section, practice item, results, `toefl.css`): letter boxes for
  Complete the Words, tap-to-place boxes for Build a Sentence. Results are raw: Reading /50 and Listening /47 with the module
  taken, Build a Sentence /10; the email, discussion and speaking get AI scores (0–5) after the sitting, with model answers.
  Practice lists both routes per module; transcripts and model answers open after a check. Browser suite: `check -- toefl`.
- The pack: `MockExmps/TOEFL` (never deployed; in `.vercelignore`) holds the nine original forms in the format ETS introduced
  on 21 January 2026.
- A form follows ETS's 2026 blueprint: Reading 50 items (Complete the Words, Read in Daily Life, Read an Academic Passage) and
  Listening 47 (Choose a Response, Conversation, Announcement, Academic Talk), each as a 35- or 32-item routing module plus a
  15-item Lower or Upper module (both are written, so 127 scored items per form); Writing with 10 Build a Sentence items, an
  email and an academic discussion post; Speaking with 7 Listen and Repeat sentences and a 4-question interview.
- `_source/formNN.py` is the content, `_source/build.py` validates the blueprint and writes `mock-NN/candidate.md`,
  `answers.md`, `examiner.md` (recording scripts with US/UK/AU voice codes) and `mock.json`; `_source/AUTHORING.md` is the
  writing spec. Details, what was checked and the pack's own decisions (module split, routing at about 60 %, raw scores only):
  `MockExmps/TOEFL/README.md` and `SOURCES.md`.
- Revision of 2026-11-27 (definition `version` 2): questions and options rewritten to be harder (most in the Upper modules),
  answer letters drawn by `_source/make_key_plan.py` into `key_plan.py` so no two forms share a pattern, option length
  balanced, Listening Lower moved from school scenes to adult settings (25 clips recorded again). The builder enforces the
  plan and the length balance. Clip file names did not change: a sitting open across that deploy hears the new Lower clips
  beside its snapshot's old questions. Details: `MockExmps/TOEFL/README.md`.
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

### TOPIK Ⅰ and Ⅱ (2026-11-18; forms 04–06 2026-11-24)

- Owner requests: three mocks per level matching the official paper, then three more (2026-11-23). `topik1-mock-01`–`06` and
  `topik2-mock-01`–`06` (program `topik`) follow the paper-based TOPIK item by item: TOPIK Ⅰ 듣기 1–30 (40 min) and 읽기 31–70 (60 min); TOPIK Ⅱ 듣기 1–50
  (60 min), 쓰기 51–54 (50 min) and 읽기 1–50 (70 min). Same blocks, printed Korean instructions, 보기 examples, paired sets and
  points as the released papers (52nd and 60th TOPIK Ⅰ points: 3 or 4 per item, 100 per section; TOPIK Ⅱ 2 per item). Hub
  `/exams/topik` (two level columns), `/exams` card, Гадаад хэл Basic/Pro or the usual per-mock purchase.
- Pack `MockExmps/TOPIK` (never deployed): one JSON per form, `_source/structure.py` (the official structure),
  `validate.py`, the picture kit (forms 04–06 keep their scenes in `_source/pictures_topik{1,2}_0N.py`, loaded by
  `pictures.py`), `README.md` and `SOURCES.md` (only structure was taken; every item is new).
  `node scripts/build-topik-mocks.mjs [--only=…]` writes `assets/topik/<slug>.json` (server-only, with keys, scripts,
  explanations and writing models), the answer-free SVG pictures in `public/exam-assets/topik/<slug>/` (TOPIK Ⅰ L15–16 and
  TOPIK Ⅱ L1–2; TOPIK Ⅱ L3 and reading charts are drawn from data) and the client-safe `src/modules/exams/topik/catalog.json`.
  Question ids `topik{1,2}-0N-{l,w,r}NN`; group ids such as `topik-l-15` are also the practice sections.
- Hub cards show three lines of the topic list; the briefing shows it whole (2026-11-19).
- Views in `src/modules/exams/topik/` (hub, briefing, booklet-style section with ①–④, picture and chart options, practice
  audio, results, `topik.css`). Writing 51–54 are essay questions left ungraded: results show the model answers and rubric,
  and the student may score them for a TOPIK Ⅱ total out of 300 on the page (kept in the page only). Listening and Reading
  are scored on the server: TOPIK Ⅰ out of 200 with level 1 from 80 and 2 from 140; TOPIK Ⅱ out of 200 plus the self-score,
  levels 3–6 from 120/150/190/230. The page says it is a practice estimate, not an official score.
- Audio: `scripts/generate-topik-audio.py` synthesises the paper's administration locally with VoxCPM2 (Apache-2.0,
  through VoiceStudio): a narrator, a woman and a man (designed once, then cloned for each line), the opening, block
  instructions and examples, item numbers, each recording read twice (TOPIK Ⅱ 1–20 once) and the answer time. Four part
  tracks per mock in `assets/topik-audio/` (48 kbps mono, provenance and hashes in `<slug>-audio.json`), timings in
  `src/modules/exams/topik/audio-catalog.json` for practice replay. Own routes `/audio/topik` (`audio-response-topik.ts`);
  in a sitting only the part playing now is served. A faster-whisper large-v3 round trip compared every clip with its
  text; bad lines got new seeds in `scripts/topik-audio-lines.json` (15 in forms 01–03, 11 in forms 04–06) and then
  passed. Whisper's known false positives: native numbers heard as digits, loanwords written in Latin letters, the 예요/에요
  spelling, a dropped leading «네» and the shared «물이에요?» example. Run the generator with `-X utf8` when its output goes
  to a file (the console code page cannot print Hangul). No person has listened to the tracks.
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

### AI grading of Writing and Speaking (owner request 2026-11-18)

Owner: "fully automated website", no teacher review. When an IELTS or TOEFL result (Review page) opens, it asks
`POST /api/mock-attempts/[id]/grade` (`{part: "writing"|"speaking"}`; same origin, own attempt with its access rule, finished,
no other open sitting) once per part; `GET` reads the saved grades. Included in the mock's price: no credits.
- Code: `src/modules/exams/ai-grading/` (`contracts.ts` pure: what is graded, prompts, reply checks, band maths;
  `service.ts`; `panel.tsx` on both results pages). Stored in `MockGrade` (migration `20261118180000_mock_grades`), one row per
  attempt and part with status, tries, the result JSON, model and tokens.
- IELTS Writing: each task to DeepSeek (thinking, JSON) on the four band descriptors, with the Task 1 data table; the task band
  is the criteria mean, Writing = (Task 1 + 2 × Task 2) / 3, IELTS rounding. Speaking: Parts 1–3 from the AI examiner's
  transcripts, else DeepInfra Whisper of the stage recording (WebM/MP4 as stored); four criteria, pronunciation estimated from
  the transcript and labelled so. TOEFL: email and discussion 0–5 (ETS rubric); interview answers 0–5 each; Listen and Repeat
  scored on the site by word edit distance against the sentence (no AI). Fewer than 5 written / 8 spoken words = 0 without a call.
- The grade is scores and a short note only (owner 2026-11-18): criterion bands or 0–5 scores and one or two Mongolian sentences
  per task or part; no lists or corrections (older saved grades with them show only the note). The IELTS prompts tell the model
  not to name a band in the note (the site computes it; a test run's note said 6.5 beside Band 7).
- The page: until the first `GET` answers, the tiles say «Ачаалж байна…» (not "grading"); a graded part's band (TOEFL: score
  / 5) also replaces «Хяналт» on its Writing or Speaking section card above (`onBands`).
- Detailed reviews of IELTS essays (owner 2026-11-18): under the grade, each Writing task offers the Essay Studio's two reviews at
  the studio's price: "Бүрэн үнэлгээ" (DeepSeek, `writing-review` credits, 50+ words) and "Шинжээчийн үнэлгээ" (Claude, the
  plan's monthly reviews, 100+ words; free accounts see the plans link). `GET/POST /api/mock-attempts/[id]/essay-review`
  (`ai-grading/essay-review.ts`): own finished IELTS attempt, body `{questionId, kind}` only; the task (Task 1 as "report" with its
  data table, Task 2 as "essay") and the essay are read from the attempt snapshot, then `strongReview`/`expertReview` in
  `writing-lab/expert-service.ts` run the studio's checks, charge and save. The `EssayReview` row carries `attemptId` and
  `questionId` (migration `20261118190000_essay_review_mock`), so it lists on the results page (`essay-reviews.tsx`, report in a
  modal) and in the studio. TOEFL keeps the score only (the studio's examiner is IELTS-specific).
- Limits: 3 tries per part, a 6-minute lease, 16 parts per student per day (the free mock can be retaken); speaking waits up
  to 75 s for a recording still uploading. Checks: `tests/mock-grading.test.mjs`; `scripts/check.mjs` points DeepSeek at the
  suites' mock and sets `GRADING_TRANSCRIBE=off`, so suites never send recordings to DeepInfra.
- First live run (2026-11-18, dev 3009, learner-style answers): IELTS Writing 6 (6.5 / 6), Speaking 6 in 38 s; TOEFL Writing
  4 / 4, Speaking 3.5 in 21 s. The credit-priced Speaking report after a mock (`speaking/report`) is unchanged.

### Admin skip and finish (owner request 2026-11-19)

Owner: "make admins can skip through parts during timed mock exam and can finish it to see result." The owner approved
this as the one exception to the no-timer-bypass rule. On an open sitting, admins see «Дараагийн хэсэг →» (not on the last
part) and «Дуусгаж дүн харах» beside «Шалгалтыг зогсоох» (shared status row, JLPT answer sheet, ЭЕШ status line), each with
a confirm (`exams/admin-skip.tsx`). The attempt page passes `admin` from `isAdmin`; that only shows the buttons.
- `POST /api/mock-attempts/[id]/skip` (same origin, body `{mode:"stage"|"finish", revision, stageId, responses, flags}`)
  runs `skipMock`: `isAdmin` first (403 otherwise; hosted demo accounts never count), own sitting only, the usual 410 and
  access checks, then the page's answers for the current stage are saved with the autosave's validation and revision check.
  `skipStages` (engine) closes the stage now as if its time ran out (Module 2 routing from the answers, next stage with full
  time); "finish" closes every remaining stage. A stage whose time had already run out just expires and nothing is skipped.
- Each closed stage is kept in the sitting's `state.skipped` with its time, and one `skip-mock-stage` row goes to the admin
  audit (History tab: «Mock хэсэг алгассан (админ)»). The result (Review page) shows a small «Админ алгассан» tag; since 2026-11-28 (owner: remove texts) the closed parts are only in its tooltip.
- Skipped sittings are ordinary `SUBMITTED` results otherwise: they show in «Миний үр дүн», and IELTS/TOEFL mock grading
  runs as after any finish. Checks: `tests/admin-skip.test.mjs`; live QA 2026-11-19 on dev 3011 (non-admin 403, JLPT
  skip then finish, IELTS free finish, ЭЕШ finish-only, audit rows).

### One result page: the Review layout (owner request 2026-11-19)

Owner, on the plain JLPT result: "after finish the mock exams, result page should like the review"; scope picked: all mocks.
Every finished mock now opens `/workspace/review/[id]` (`workspace/review.tsx`): score ring, section bars, the programme's
panel, weak skills, question breakdown and the AI coach. The per-programme `results.tsx` files (JLPT, HSK, TOPIK, TOEFL, ЭЕШ)
and the runner's generic result block are gone.
- `/exams/attempts/[id]` redirects a finished sitting to the review page. A sitting that ends while open shows
  `exams/open-review.tsx`, which moves there at once, but waits while a speaking recording is uploading or failed (its
  download link stays on screen).
- `workspace/review-extras.tsx` holds each programme's details: HSK /200 practice score and pinyin toggle; TOPIK level with the
  Writing self-score (page only, never saved; «Бичих» filter); TOEFL modules, Build a Sentence, `MockGrades`, notes and
  recordings; IELTS `MockGrades`, recordings and the Speaking Lab card when the Lab is on; SAT notes. HSK and TOPIK questions
  keep their printed layout (`HskQuestion`, `TopikQuestion`, Writing grid with model answer and rubric).
- Weak skills link to that section's practice for JLPT/HSK/TOPIK. «Админ алгассан» and the JSON download moved here.
- Backup and restore script: `artifacts/design-backup-2026-11-19-results/`.

### Answer-sheet sittings and study-split practice (owner request 2026-11-19)

Owner: "change other exams design and layout also, and practice mode". Picks from wireframes: answer-sheet sidebar for the
SAT, IELTS, TOEFL, HSK and TOPIK sittings (as JLPT), study split for practice in every programme including JLPT, ЭЕШ unchanged.
- Sitting: `exams/sheet.tsx` (`SheetSitting`, `sheet.css`). The runner passes a `chrome` (title, stage list, directions,
  clock, save status, stop/admin skip buttons); SAT/IELTS render it in the runner, HSK/TOPIK/TOEFL sections render it
  themselves. Left: stage heading and page. Right, sticky: clock, save state, Pinyin (HSK), stages, numbered answer sheet per
  part/task (HSK parts, TOEFL Reading tasks, TOPIK one 답안지 row, SAT/IELTS the stage) that jumps to a question; Listening
  sheets only show progress where the page follows the recording (IELTS, TOEFL); calculator, directions, stop. Under
  1100 px it is a sticky top bar whose sheet opens on demand; the admin skip buttons (`chrome.admin`) then move into that bar,
  and a confirm opened from the sheet keeps it visible. The old toolbar, meta row, question map, footer, HSK part tabs,
  TOPIK side sheet and TOEFL page tabs are gone.
- Practice (`exam-practice/workspace.tsx`, `practice.css`; `eesh-*` keep the old layout): left rail with form, score, save
  state, parts with progress bars, filter, answer grid with legend, retry-wrong, ふりがな/Pinyin, calculator, links and the
  keyboard hints; right the question card with the answer, explanation, transcript and retry under it, and one action bar
  at its foot (check, AI help, ← / →). Until 2026-11-24 the check had a third column; the owner found the three columns'
  heights "so weird", so the rail and the question column now end on one line. From 901 px wide and 600 px tall that line
  is the taller of the two contents, but no taller than the screen under the Workspace bar (`--study-h`); the shorter side
  stretches to it. On 2026-11-25 the owner found tall screens mostly blank when both columns filled the whole screen
  ("what are those?"), so they no longer do. A longer card or a passage beside it scrolls in its own pane with the action
  bar kept in view, and the result scrolls into view after the check. The question pane shrinks to the room under the
  heading but not below 480 px; if the blocks above it (scratchpad, calculator) leave less, the column scrolls as a whole
  (`overflow-y:auto`, a fallback). Writing (`.is-essay`, TOPIK 53/54) lets the answer box take the card's spare height. A
  passage sits beside the card when the split is 1090 px wide or more (`@container study`), else above it, and then the
  column follows its content with the rail sticky. Under 900 px everything stacks and follows its content. IELTS Listening
  and the AI examiner use rail + main only; IELTS Listening's Part 1–4 list is in the rail («Listening parts»,
  `ListeningPartNav` in `listening-view.tsx`) since 2026-11-28, not a column of its own. TOEFL's rail groups its 55
  sections by module (`section-groups.tsx`): one row per module, the current module open with its tasks, a task with several
  sets shown as numbered chips. Measured on 3001 at 1767×1300, 1440, 1280, 1024 and 390 px (JLPT, IELTS
  Reading and Writing, SAT R&W and Math, TOPIK writing).
- Backup and restore script: `artifacts/design-backup-2026-11-19-sheet/`.
- Sticky passages (2026-11-28): a TOEFL Reading text (`.toefl-split>.toefl-text`, from 901 px) and a SAT/IELTS passage
  (`.sheet-main … .exam-passage`, sheet column 821 px or wider) stay under the Workspace bar while a long question list
  scrolls, as JLPT's passage and ЭЕШ's already did. HSK and TOPIK print their text above the items, so nothing changed there.

### Hubs, briefings and the start panel (owner request 2026-11-28)

- Hubs: no intro paragraph or format line on the SAT, IELTS, JLPT, HSK, TOEFL and TOPIK hubs (TOEFL keeps one fine-print
  trademark line). HSK 1 and HSK 2 are tabs (`/exams/hsk?level=2`), as JLPT's N5/N4; the free mock is on the HSK 1 tab and an
  HSK 2 briefing links back to its tab.
- Briefings: JLPT has no «Богино, төвлөрсөн дадлага» block; JLPT, HSK, TOPIK and TOEFL have no structure list («Бүтэц») or
  grey listening/routing note. Their rail is `.exam-start-rail` (facts line, open-sitting button, start panel).
- Start panel (`start-client.tsx`, `briefing.css`): one column of numbered checks (headphones, microphone for IELTS/TOEFL,
  the IELTS AI examiner, the rules) that each turn into ✓, then one full-width start button. Class names the suites use
  (`.equipment-check input`, `.exam-agreement input`) and the button text are unchanged.
- Backup and restore script: `artifacts/design-backup-2026-11-28-exams/`.

### Stopping an open mock (owner request 2026-11-18)

Owner: "all timed ongoing mocks, users can force end the mocks, forced end mocks will not save in reviews. Can be force end
during exams or in reviews page." Every timed programme (SAT, IELTS, TOEFL, JLPT, HSK, TOPIK, ЭЕШ, free mocks) offers
«Шалгалтыг зогсоох» in the exam screen's status line (`runner.tsx`; ЭЕШ in `entrance/session.tsx`), and `/workspace/review`
offers «Зогсоох» beside each open sitting (beside the link, not in it). Both open one confirm modal (`exams/end-mock.tsx`).
- `POST /api/mock-attempts/[id]/end` (same origin, signed-in owner) runs `endMock` in `exams/service.ts`: under the revision
  check, an open sitting becomes `status "ABANDONED"` with `activeKey` cleared, and its recordings and grades are deleted. A
  sitting whose last deadline has already passed is saved as finished instead (`SUBMITTED`; the page opens its result), and a
  finished one is never touched. Picks and purchases are not refunded: access is per plan month or 7 days, not per sitting, so a
  new start is simply a fresh sitting with full time.
- `accessMock` and `ownMock` (the only by-id readers: pages, saves, audio, recordings, grading, essay reviews, tutor, chat, mobile
  review) refuse a stopped sitting with 410. The exam and review pages redirect to `/workspace/review?ended=1`, which says nothing
  was kept; an exam left open in another tab leaves on its next save or poll. Lists already filter `SUBMITTED`/`IN_PROGRESS`, so a
  stopped sitting never shows in results, counts or the open list. Admin «Оролдлого» shows it as «Зогсоосон» with its own filter.
- Rule texts in the briefings and the exam detail page say a section cannot end early but the mock can be stopped unsaved.
- Checks: `tests/end-mock.test.mjs`; live QA 2026-11-18 on dev 3011 (list, modal, exam screen, ЭЕШ, other-tab stop, stopped
  URLs, no-Origin 403, dark, 320 px).
