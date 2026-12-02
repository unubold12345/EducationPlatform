# JLPT Workshop tests (offline source)

Twenty original practice papers for the JLPT Workshop (owner request 2026-12-01): per level (N5, N4) five 文法・読解
papers and five 聴解 papers in the real blueprint, harder than the mocks, with their own recordings. Not official
material. Never deployed (`.vercelignore`); the site uses the built copies.

| What | Where |
|---|---|
| Source, one file per paper | `_source/r_n5_01.py` … `l_n4_05.py` (rows; the first choice is the key) |
| Authoring brief, topics | `_source/AUTHORING.md`, `TOPICS.md` |
| Build | `python -B _source/build.py [--near] [--strict-audio] [--only r_n5_01,…] [--sheets DIR]` |
| Built for the site | `src/modules/jlpt-tests/tests/<skill>-<level>-<NN>.json` |
| Keyed reviewer papers | `jlpt-<skill>-<level>-<NN>.md` here; `--sheets DIR` writes key-free sheets and `keys.json` |
| Recordings | `assets/jlpt-tests/listening-<level>-<NN>-qNN.mp3`, one per question |
| Recording manifests, seeds, check | `audio/<test id>.json`, `audio/lines.json`, `audio/validation.json` |
| Reference voices | `audio/voices/*.wav` (VoxCPM2 voice design: narrator, two women, two men) |

## Order of work

1. Edit a source file, run the build (it checks the blueprint, kanji level, readings, key positions, answer lengths
   and repeats against the mocks and the other papers). A reading in （）covers the whole kanji run before it.
2. Listening: `generate_audio.py --tests n5-01,…` (VoxCPM2 through the VoiceStudio sidecar; lines are cached by
   voice, text and seed, so only changed lines are spoken again), then `validate_audio.py --tests …` (Whisper large-v3
   per line against the kana of the script). A flagged line gets another seed in `audio/lines.json`.
3. `build.py --strict-audio --near` must end with no error; then `npm run check` (unit test `tests/jlpt-tests.test.mjs`).

The voice reads numbers through `_source/speech.py` (hours, minutes, dates, counters); `{shown=spoken}` overrides one
word. The choice number of a spoken choice is its own take. Nobody has listened to every recording: the check is by
machine.
