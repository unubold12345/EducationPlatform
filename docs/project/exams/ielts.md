# IELTS Academic mocks

Part of the [project guide](../../PROJECT.md). Rules shared by every mock (sitting, grading, results, briefings,
stopping): [assessments](../assessments.md).

## IELTS Academic

- Mocks `ielts-academic-01` through `ielts-academic-12` are separately purchasable or picked with the Гадаад хэл
  plan (a retired IELTS plan includes all twelve until it ends). Mocks 07–12 (2026-11-10) are described at the end of this section.
- Mocks 01–06: the 2026-11-09 revision strengthens all six forms: plausible Listening/Reading distractors,
  passage-specific paragraph matching, richer Writing data and a process diagram in Mock 05. Mocks 02–06 use authored
  connected scripts, with longer academic sections, rather than answer-announcing templates. Their three distinct Reading
  passages total about 2,200 words per form; each has a distinct essay, cue card and linked discussion.
  Full review and limits: the 2026-11-09 IELTS review (archived in `../educationplatform-archive/docs/reviews/`). Teacher review and learner calibration remain pending.
- Harder-question revision (owner 2026-11-27, "make it harder like the real tests"): `src/modules/exams/ielts-hard.ts`
  applies `ielts-hard/NN.json` to all twelve forms last in `definitions.ts`. Each file replaces Listening and Reading
  question texts, options, keys and explanations by position (L1–L40, R1–R40); recordings, scripts and passages are
  unchanged, so no audio revision. Keys are paraphrased, wrong options come from what the recording or paragraph
  actually says, completion gaps target words said or written once, give-away and "central argument" items are gone,
  and gaps with a second valid word were re-targeted. Typed answers also accept an article where the word limit leaves
  room ("the library" under a two-word limit, not under ONE WORD ONLY; none before a name), and a keyed number below 100
  as digits or words, with a pound sign where the note prints one. The text matcher itself (2026-12-05) reads a curly
  apostrophe as a straight one and, for a key written in figures, takes the same number in words ("eighty five" for 85,
  "one hundred and twenty", "fifty per cent" for 50%, "nine fifteen" for 9.15); a key without figures is compared as before. Revised forms are version 3 (01–06) and 2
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
  play the owner's recorded sets from `MockExmps/ielts/real-listening` (third-party IELTS practice tests, which the owner cleared for the site on 2026-11-30; the pack stays local;
  its README covers rights and `mapping.json` the source test of each mock). The 48 part files are copied into
  `assets/ielts-real-audio/` (109 MB; levelled to about −21 LUFS on 2026-12-07 without re-encoding, see
  [recording levels](../product-surface.md#recording-levels-2026-12-07)) with their own reader `audio-response-real.ts`, route segment `/audio/real` and
  tracing key (138 MB function bundle after a build; no other audio route traces these files). `audio-files.ts` serves them from audio revision 4 (`IELTS_REAL_AUDIO_REVISION`); attempts and practice
  forms on revisions 1–3 keep their recordings (revision 3, Part 3 of 02–06 below, was committed with revision 4, so new
  attempts go straight to the recorded sets). `ielts-real.ts` runs last in `definitions.ts`: it takes the 40 Listening
  questions from `src/modules/exams/ielts-real/NN.json` (server-side, with the four part scripts), raises the version
  by one (01–06 → 4, 07–12 → 3) and gives Listening IDs `-r{version}`; Reading, Writing and Speaking are unchanged.
  `node scripts/build/build-ielts-real-listening.mjs` builds those files from the pack's `listening.json`, the Whisper
  transcripts in `artifacts/ielts-real-whisper3` and per-mock repairs in `scripts/build/ielts-real-listening-fixes/NN.json`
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
    (`MockExmps/ielts/_source/figures.py`, `public/ielts-mocks/mock-10-writing-1.svg`). Task 1 tables at 390 px:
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
  ([speaking-writing-labs](../speaking-writing-labs.md), "AI examiner in the IELTS mocks"); otherwise the prompts are read from the screen as before.
- Bands (2026-11-18): Writing and Speaking are graded by AI after the sitting (see "AI grading of Writing and Speaking"
  below); Listening and Reading raw /40 convert by the published Academic tables, and the overall band is their mean with
  IELTS rounding. Shorter (free half) mocks show raw Listening/Reading and no overall band. Practice estimates only.
- Authenticated audio serving resolves the exact mock slug to its own allowlisted recording files.
  Original and revised recordings are included in the production function trace. New audio provenance, script
  hashes, file hashes and durations live in `assets/exams/manifest.json`, `manifest-02.json` through
  `manifest-06.json`, and `manifest-v2-02.json` through `manifest-v2-06.json`. `scripts/audio/generate-ielts-audio.py` (setup in its header) regenerates the revised 02–06 set with local
  Kokoro-82M neural voices (Apache-2.0) at one natural pace. Revised Parts 1–3 have 30-second reading/checking pauses;
  Part 4 has a one-minute preview and a continuous lecture. The generator also updates the answer-free
  `ielts-audio-v2.json` timing catalogue. Audio revision 3 (2026-11-29, 02–06): `episodeScripts(..., 3)` gives each
  student line that ran on after another speaker's Part 3 turn its own turn, and `scripts/audio/generate-ielts-audio-v3.py`
  re-recorded only Part 3 (`ielts-0N-v3-part-3.mp3`, `manifest-v3-0N.json`, catalogue `ielts-audio-v3.json`) on the local
  Kokoro path of `scripts/audio/generate-free-audio.py`; Parts 1, 2 and 4 are the revision-2 files. Its `--check` re-renders
  revision-2 Part 3 (same length, decoded PCM correlation 0.9998). `audioRevision` in each attempt snapshot selects the
  matching files and timing;
  missing revision means legacy audio, independently of the publishing version. Never overwrite a released recording set.
  Parts play back to back; the 30-minute stage leaves checking time after the last part.
- Mocks 07–12 (2026-11-10): Codex's offline pack `MockExmps/ielts` (kept local, not committed) is converted by
  `node scripts/build/build-ielts-mocks.mjs` into `src/modules/exams/ielts-forms.json` (server-side, with keys and the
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

### Review fixes (2026-12-03, Claude Code)

- Choose TWO/THREE sets carry `letters: { ids, at }`; `answers` is the whole set in order and `answers[letters.at]` is the
  item's own key. Practice reveals every letter of the set (`answerValues`); an admin edit may not change `letters`.
- Article variants (`withVariants`, `articleSlot` in `ielts-hard.ts`): "a/an/the + key" is accepted only where the gap
  stands alone, follows a verb that takes a noun, or follows a preposition ("of" takes only "the"). No variants for keys
  that start with a capital, a digit or £, a preposition or an article, that hold an article, or are one -ing word; more
  uncountable nouns (water, money, glass …) take no a/an.
- Recorded Listening: two slips in the recordings are marked in the transcript, not changed: Mock 04 Part 1 "31st of
  September [sic …]" and Mock 07 Part 3, whose introduction says social psychology while the students say political
  science. Both are corrections in `scripts/build/ielts-real-listening-fixes/NN.json`.
- The briefing gives each recorded Listening stage its recording length and the minutes left for checking
  (`listeningNote` in `briefing-summary.ts`); the official section time is kept. The same note shows for JLPT, HSK, TOPIK.
- AI grading: a Speaking stage without per-question transcripts is transcribed from its whole recording; one with no
  recording and nothing written is graded as empty. The grade panel retries a failed load up to six times with back-off.

- Academic 03 Listening (2026-12-07): the postcode and telephone number are spelt out character by character, so any
  grouping is right. Items 4 and 5 also take `WS6-2YH`, `WS62 YH`, `01674-553242`, `01674 553 242`, `01674 55 3242`;
  item 33 also takes `impacts` and `effect`. Edited in `ielts-real/03.json` and in the fixes file (the builder needs the
  Whisper transcripts in `artifacts/ielts-real-whisper3`, which are not on this machine: without them it drops the scripts).
