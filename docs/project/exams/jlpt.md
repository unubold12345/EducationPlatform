# JLPT N5 and N4 mocks

Part of the [project guide](../../PROJECT.md). Rules shared by every mock (sitting, grading, results, briefings,
stopping): [assessments](../assessments.md).

## JLPT N5 and N4

- `/exams/jlpt?level=N5|N4` lists six forms per level, purchased access, saved practice progress and open attempts.
- `jlpt-n5-01`–`06`: 21 vocabulary / 20 min, 22 grammar-reading / 40 min, 24 listening / 30 min.
  `jlpt-n4-01`–`06`: 28 / 25 min, 29 / 55 min, 28 / 35 min. Server deadlines and attempt snapshots use the existing exam engine.
- `scripts/build/build-jlpt-mocks.mjs` converts offline `MockExmps/jlpt-mocks` source into twelve private `assets/jlpt` definitions and an answer-free catalogue. Authoring packs and official format reference images stay excluded from deployment.
- Audio revision 1: `scripts/audio/generate-jlpt-audio.py` uses local Kokoro-82M Japanese voices (Apache-2.0) and Misaki Japanese G2P. The 24 MP3s in `assets/exams/jlpt-*-part-*.mp3` have script/file hashes, measured durations and per-item timings; protected mock/practice audio routes apply the existing access and active-sitting checks.
- Audio revision 2 (2026-11-16, current): only the narrator changes (owner decision). `scripts/audio/generate-jlpt-audio-v2.py`
  (setup in its header) reads instructions, item numbers, questions and spoken choices with VoxCPM2 (openbmb/VoxCPM2,
  Apache-2.0) run locally through the VoiceStudio desktop app's engine install: one cloned warm male voice (reference clip
  in `assets/jlpt-audio/voices/`), N5 lines slowed to 0.92. The woman and man are revision 1's exact Kokoro takes, read
  from its utterance cache; every line is levelled to one loudness. Track layout and pauses match revision 1.
  Speech-only kana fix narrator readings the voice gets wrong (numbers before 番 and answer numbers, 何です/何を/何時,
  名札, 申込書, furigana including okurigana); per-line seed overrides and extra readings live in
  `scripts/audio/jlpt-audio-v2-lines.json`. Files: `assets/jlpt-audio/<slug>-part-N.mp3`
  (48 kbps mono), `<slug>-audio.json` manifests and `src/modules/exams/jlpt/audio-catalog-v2.json` timings, served by
  `/audio/jlpt`. JLPT definitions carry `audioRevision: 2`, so new sittings and practice use revision 2; an attempt
  snapshot without it keeps the Kokoro files in `assets/exams`. Every narrator line was transcribed with Whisper large-v3
  and compared in kana; nobody has listened to it all yet.
- Forms 04–06 per level (2026-11-19, Claude Code, Opus 5.5; source `MockExmps/jlpt-mocks/_source/n5_more.py`, `n4_more.py`)
  follow the same blueprint, with their own themes and per-form extra kanji readings (`build.py` `supporter`, so forms
  01–03 build byte for byte as before). They have only audio revision 2: `scripts/audio/generate-jlpt-takes.py` makes their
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
  Restore the earlier layout with `artifacts/design-backups/design-backup-2026-11-19-jlpt/restore.ps1`.
- Timed listening follows the server clock, with no pause/replay; practice can replay one item and reveals its transcript only after checking. Written questions keep shared passages together, use numbered options and support optional authored furigana. Result skill links open focused practice.
- Per-mock access uses the existing simulated ₮10,000 purchase, or a Гадаад хэл pick (2026-11-13). Raw scores only; no 180-point conversion or pass/fail claim.
- All questions are original drafts awaiting Japanese-teacher review. Situational text replaces illustrations. Synthetic tracks are shorter than the official listening window; remaining time is answer checking. Native-speaker listening review and learner calibration remain pending.

### Briefing timing (2026-12-03, Claude Code)

- The briefing shows the Listening recording length and the minutes left for checking (about 12 of 30 in N5, 16 of 35 in
  N4); the official section windows are kept.
