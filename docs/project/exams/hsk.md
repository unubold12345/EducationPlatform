# HSK mocks (HSK 1, HSK 2, HSK 3.0)

Part of the [project guide](../../PROJECT.md). Rules shared by every mock (sitting, grading, results, briefings,
stopping): [assessments](../assessments.md).

Every HSK mock on the site is HSK 3.0 except the free HSK 1 paper (2.0 format, see the 2026-12-03 section). The HSK 1 and
HSK 2 sections below record how the 2.0 forms were made; their packs (`MockExmps/hsk1-legacy`, `MockExmps/hsk2-legacy`)
are archived outside the repository since 2026-12-03 (last section).

## HSK 1 (2026-11-11)

- The owner asked for the offline HSK pack on the site. `hsk1-mock-01`–`03` (program `hsk`) follow the current regular HSK 1 (2.0)
  paper: Listening 20 items in 15 minutes, then Reading 20 items in 17 minutes (32 minutes; the paper's 5 minutes of personal
  information and 3 minutes of answer transfer are not needed on screen). Eight five-item parts: picture √/×, three-picture choice,
  dialogue to one of six pictures, short question with three printed answers; word–picture √/×, sentence to one of six pictures,
  question to one of six answers, word into a gap. Every printed Chinese line carries the pack's pinyin (a Pinyin toggle hides it);
  each part opens with the paper's worked example. Hub `/exams/hsk`; `/exams` has an HSK card.
- Build (until 2026-11-19): `node scripts/build/build-hsk-mocks.mjs` converted `MockExmps/hsk1-legacy` (never deployed) into `assets/hsk/<slug>.json` (server-side,
  with keys and listening scripts), `public/exam-assets/hsk/` (118 answer-free, text-free SVG pictures) and the client-safe
  `src/modules/exams/hsk/catalog.json`. Display data sits in `question.hsk` / `group.hsk` (pictures, pinyin lines, choices,
  example) and the single pictures in `figure`; `pictures` is an immutable content field, so admin edits can fix text and pinyin
  but not media. Answers are the labels (√/×, A–F).
- Audio: the pack has none (it is reader-administered), so `scripts/audio/generate-hsk-audio.py` (setup in its header) synthesises it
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

## HSK 2 (2026-11-16)

- The owner asked for three HSK 2 mocks. `hsk2-mock-01`–`03` (program `hsk`) follow the regular HSK 2 (2.0) paper: Listening 35
  items in 25 minutes, then Reading 25 items in 22 (47 minutes on screen). Ten groups keep the paper's numbering: `hsk-l-1`
  (sentence and picture, √/×, 10), `hsk-l-2a`/`2b` (dialogue to a picture; six pictures with one used by the example, then five),
  `hsk-l-3` (two-turn dialogue, question, three printed answers, 10), `hsk-l-4` (four-turn dialogue, 5); `hsk-r-1` (sentence to a
  picture), `hsk-r-2` (word into a gap), `hsk-r-3` (a text and a ★ statement, √/×), `hsk-r-4a`/`4b` (sentence to its matching
  sentence; six with one in the example, then five).
- Authoring pack `MockExmps/hsk2-legacy` (never deployed; archived 2026-12-03): `_source/content.py` (items, keys, pinyin, explanations),
  `_source/scenes2.py` (35 new drawings on the HSK 1 primitives) and `_source/build.py`, which checks counts, keys, that every
  set entry is used once, and that every sentence stays inside the 300-word HSK 1–2 list plus a short documented list of extras
  (plural pronouns, split verbs such as 游, 天, 分, 杯), then writes `mock.json` and the pictures. No PDFs or printable booklets.
- The same `scripts/build/build-hsk-mocks.mjs` converts both levels (HSK 1 output is unchanged). An HSK 2 group carries
  `hsk.layout`, the HSK 1 page type it is drawn as (`J` is the text-only √/× part), so `hskPart(groupId, group)` and the views
  need no level switch; `question.hsk.statement` holds the ★ statement. The catalogue has `level`; `hskLevel(slug)` reads it from
  the slug. 200 pictures are served (`hsk2-mock-0N/`, `hsk2-examples/`).
- Audio (archived 2026-12-03 with the pack): `scripts/audio/generate-hsk2-audio.py` loads the HSK 1 generator for synthesis (same model, voices, pinyin-driven speech) and
  merges its timings into the shared `audio-catalog.json`; the HSK 1 script keeps other levels' entries. Every item is read twice
  (3 s, then 8 s in Parts 1–2 and 10 s in Parts 3–4); about 22 minutes per mock, four tracks, 23 MB more in `assets/hsk-audio`
  (35 MB in all, same `/audio/hsk` route). In a sitting the page follows the item being read (`hskPlayingItem`), so Part 2 turns
  from its first picture set to its second. No Whisper round trip and no human listening has been done for these tracks.
- Results use the same conversion: each section out of 100 (a correct answer is 2.86 in Listening, 4 in Reading), 200 in all.
- All items, pictures and keys are Claude Code (Fable 5.2) drafts awaiting a Chinese teacher's review. Superseded on
  2026-11-19 by the HSK 3.0 forms below (same slugs); the tests now cover 3.0.

## HSK 3.0 HSK 1 and HSK 2 (2026-11-19)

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
  items (`MockExmps/hsk-mocks/_source/forms456.py`) and pictures (`_source/scenes3.py`: the HSK 1–2 drawings plus 24 new scenes,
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
- Pack `MockExmps/hsk-mocks` (never deployed; README there): `_source/content.py` (new items, rewrites of kept 2.0 items, Writing
  banks) and `_source/build.py`, which reads the deck lists from `scripts/build/language-decks/lists.mjs` and stops if any printed or
  heard word is outside them. `scripts/build/build-hsk-mocks.mjs` now converts this pack only (the 2.0 forms it reuses are frozen in
  `_source/hsk20/`; it still copies the 2.0 example pictures the free HSK 1 mock shows).
- Audio: `scripts/audio/generate-hsk3-audio.py` (same Kokoro voices and pinyin-driven speech as the HSK 1 generator) wrote 21 tracks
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

### Old HSK 2.0 sittings and the free paper (2026-12-03, Claude Code)

- Results of the HSK 2.0 papers (definition version 1 of Mocks 01–03 at both levels) play their own recordings again:
  `assets/hsk-audio-legacy/` (24 files from `82c9ce9^`, about 35 MB), timings in `hsk/audio-catalog-legacy.json`, route
  `/api/mock-attempts/[id]/audio/hsk-legacy` (traced in `next.config.ts`). `snapshotAudioRevision` gives such a snapshot
  revision 0; current definitions never use it. The 29 pictures those papers showed are back in the public HSK folder.
- `build-hsk-mocks.mjs` no longer deletes pictures: an unchanged picture keeps its name and a changed one is written under
  `<name>.<sha8>.svg`, so a picture an old result names never changes. `tests/hsk.test.mjs` allows exactly those 29 unused files.
- The free HSK 1 paper still uses the HSK 2.0 format: its hub tile says "HSK 2.0 хэлбэр" and its briefing explains that the
  paid forms use HSK 3.0 (worldwide from 2026-12-13).

### HSK 2.0 packs archived (2026-12-03, Claude Code)

- Owner: every HSK mock is HSK 3.0, so the 2.0 packs left the repository for `../educationplatform-archive/hsk1-legacy`
  and `hsk2-legacy` (builders, word lists, PDFs, answer sheets, examiner scripts), with `generate-hsk2-audio.py`.
- The 3.0 build keeps what it reads: the 2.0 `mock.json`, pictures and examples of forms 01–03 in
  `MockExmps/hsk-mocks/_source/hsk20/` (build inputs only; its README says not to review them), and the drawing libraries
  `scenes.py` and `scenes2.py` beside `scenes3.py`. TOPIK, both Workshop builders and the free paper load them there.
  The free paper's HSK 1 (2.0) word check is `MockExmps/free/_source/hsk1_words.py`, copied unchanged.
- Every rebuild (HSK pack and site definitions, free HSK 1, TOPIK pictures, HSK and TOPIK Workshop tests) wrote
  byte-identical files before and after the move.
