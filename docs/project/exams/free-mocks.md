# Free half-length mocks

Part of the [project guide](../../PROJECT.md). Rules shared by every mock (sitting, grading, results, briefings,
stopping): [assessments](../assessments.md).

## Free half-length mocks (2026-11-13)

- The owner asked for the offline free pack (`MockExmps/free`, prepared 2026-11-12) on the site. Ten mocks, about half a full mock
  each: `eesh-{math,physics,chemistry,biology,english}-free` (50 points; 50/50/50/40/40 minutes), `sat-free` (one module of each
  section, no break or routing, 67 minutes), `ielts-academic-free` (Listening Parts 1–2, Reading Passages 1–2, Writing Task 1, Speaking
  Parts 1–2; 84 minutes), `jlpt-n5-free` (45 minutes), `jlpt-n4-free` (58) and `hsk1-free` (10 + 10 items, 17 minutes).
- Access: every signed-in, verified account, with retakes and practice, no plan or purchase; never sold (`createMockOrder` refuses them),
  never picked, and not counted in the paid mock totals or collections (`findExam` resolves them by slug only).
- Review before release (2026-11-13, owner request): two Claude Opus 5.5 subagents re-derived every key and found none wrong; they fixed
  four ambiguous ЭЕШ English items, an ambiguous Biology sub-question, SAT/IELTS/JLPT/HSK ambiguities and wording in the generators, and
  the pack was rebuilt (`python -B MockExmps/free/_source/build.py`; `grade_with_engine.mjs`: every key full marks, empty 0). Physics 2.1c
  now asks for the magnitude.
- Build: `node scripts/build/build-free-mocks.mjs` writes `assets/free-mocks/<slug>.json` (private; ЭЕШ keeps the stored-paper shape and is
  wrapped by `storedEntranceDefinition`), `ielts-academic-free-listening.json` (scripts by part, for practice after a check),
  `public/exam-assets/free/<slug>/*.svg` (own folder, because the ЭЕШ and HSK builds wipe theirs; the HSK worked examples are shared) and
  the client-safe `src/modules/exams/free/catalog.json`.
- Audio: `scripts/audio/generate-free-audio.py` (setup in its header; same Kokoro voices, pace and per-item structure as the paid IELTS v2,
  JLPT and HSK generators) writes 14 tracks to `assets/free-audio` (48 kbps mono, 11.8 MB, hashes in its `manifest.json`; Part 3 of
  the two JLPT mocks is encoded 6 dB lower, see [recording levels](../product-surface.md#recording-levels-2026-12-07)) and
  `src/modules/exams/free/audio-catalog.json`. Recorded lengths leave checking time: IELTS 567 s of 900, N5 444 of 900, N4 561 of
  1,080, HSK 387 of 480. A Whisper-small round trip found every IELTS answer and 0.82–1.00 JLPT kana recall; HSK item 1 (小猫, woman's
  voice) was misheard. Nobody has listened yet.
- Site details: each programme hub shows its free mock as the first tile (the `/exams` strip was removed on 2026-11-14); briefings say free and half-length; the HSK result scales
  each section to 100 by its item count (×10 here); the free IELTS Speaking ends after Part 2 (stage `ielts-speaking-2-final`, which the
  examiner closes with the end-of-test line). Admins can fix them like any mock. Teacher and native-speaker review remain pending.
- IELTS answer lengths (2026-12-01): every Listening choice key was the shortest option (4 of 4) and three of six Reading keys
  were clearly the longest. Eight wrong options in `MockExmps/free/_source/ielts.py` were shortened or lengthened (Listening 11, 12,
  14; Reading 11, 13, 24, 25); keys, explanations and the scripts are unchanged, so no audio was regenerated. The briefing
  said "no band score" beside "Оноо + AI band"; it now says Listening and Reading give raw scores and Writing and Speaking an
  AI practice band. The pack and `assets/free-mocks/ielts-academic-free.json` were rebuilt; no other free mock changed.

### JLPT N4 free paper re-keyed (2026-12-03, Claude Code)

- Its vocabulary and grammar keys rotated through 1–4 (7 of 10 four-item blocks were permutations, about 1 by chance).
  `artifacts/qa/jlpt-n4-free-rekey.py` (seeded, scratch) moved each key to a balanced, unpatterned position in
  `MockExmps/free/jlpt/jlpt-n4-free.json`; options, keys, IDs and distractor order are otherwise unchanged. Listening stays
  as recorded, so its two blocks remain. Rebuilt with `build-free-mocks.mjs`.

### Free HSK 1 paper moved to HSK 3.0 (2026-12-03, Claude Code, Fable 5.2)

- `hsk1-free` was the last HSK 2.0 paper. `MockExmps/free/_source/hsk1.py` now builds a half-length HSK 3.0 HSK 1 paper:
  the four official Listening parts (3 + 2 + 3 + 2 items, 7 minutes) and the four Reading parts (3 + 2 + 3 + 2, 10
  minutes), new items, the paid mocks' worked examples, every word checked against the 300-word HSK 1 deck list
  (`hsk1_words.py` is gone). Definition version 2, `audioRevision: 2`; slug and ids `hsk1-free-01`–`20` are kept.
- Recording: `scripts/audio/generate-hsk-audio-v2.py --free` (CosyVoice, the paid mocks' voices), four tracks, 317 s,
  in `assets/hsk-audio-v2` and `hsk/audio-catalog-v2.json`, served by `/audio/hsk-v2`. Whisper heard all 42 lines.
- Old sittings keep what they sat: their snapshot holds the 2.0 questions, the frozen source is
  `MockExmps/free/hsk/legacy-2.0/` (paper and 21 pictures; `build-free-mocks.mjs` copies the pictures beside the new
  ones), and a snapshot without an audio revision still plays `assets/free-audio/hsk1-free-part-*.mp3`.
- The tile and the briefing no longer say "HSK 2.0 хэлбэр". Only the HSK files of the pack changed: `manifest.json`
  and `validation-report.json` were patched for HSK alone, because a full `build.py` run reorders `jlpt-n4-free.json`
  (its re-key above lives only in the output, not in the generator).

## Review notes fixed (2026-12-07)

- ЭЕШ biology 2.2d printed 5.25, the answer of 2.2b, and its own answer was 1. It now gives a blood volume of 6.3 L and asks
  for the time to pump it (1.2 min).
- HSK 1 item 6: the picture is a man cooking, as the recording says (see hsk.md). SAT: US spelling (see sat.md).
- Checked and left: IELTS Listening item 8 takes ONE WORD, so «rain coat» is rightly wrong; «nine fifteen» and «eighty
  five» have been accepted since v0.8.6.
