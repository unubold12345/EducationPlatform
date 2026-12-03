# HSK Workshop tests

Owner request 2026-12-02 ("now make example real tests for HSK", "voices different from mock exams"): twenty full
papers for the HSK Workshop, like the JLPT Workshop tests (`MockExmps/jlpt-workshop-tests`). Per level (HSK 1, HSK 2) five
听力 and five 阅读 papers in the HSK 3.0 parts, new items, harder than the mocks, the listening in its own voices.
Original practice material, not official papers.

| Paper | Parts | Questions | Clock |
| --- | --- | --- | --- |
| HSK 1 听力 | word → picture, heard question → printed reply, dialogue → picture bank, statement → question | 20 | recordings + answer pauses |
| HSK 2 听力 | sentence → picture, two dialogue → picture banks, dialogue → question (10) | 25 | recordings + answer pauses |
| HSK 1 阅读 | sentence → picture bank, question → answer, word into a gap, text + ★ question | 20 | 25 min |
| HSK 2 阅读 | sentence → picture bank, word into a gap, two sentence-match banks, text + ★ question | 25 | 30 min |

No worked examples and no Writing part (the mocks have both). Scores are raw.

## Pipeline

All from the repository root; `PYTHONIOENCODING=utf-8` on Windows.

1. Source: `_source/[rl]_[12]_NN.py`, format and rules in `_source/AUTHORING.md`. The right answer is first in every
   source row; `build.py` shuffles choices and banks with a seed from the test id and gives the key each of A, B, C
   in turn.
2. `python -B MockExmps/hsk-workshop-tests/_source/build.py [--near] [--strict-audio] [--only l_1_01,…] [--sheets DIR]` checks
   every printed or heard word against the HSK 3.0 lists of the word decks (`scripts/build/language-decks/lists.mjs`), the
   pinyin against the characters, repeats against the mocks and the other papers, and writes
   `src/modules/hsk-tests/tests/*.json` (keys, explanations, scripts: server only), `public/hsk-tests/<hash>.svg`
   (pictures of the mocks' scene library, `MockExmps/hsk-mocks/_source/scenes3.py`) and the keyed papers `hsk-*.md` here.
   `--sheets` writes key-free papers and `keys.json` for a blind solve.
3. Recordings: `_source/generate_audio.py` (CosyVoice 3 through VoiceStudio since 2026-12-03, owner: "use cosy …
   more realistic"; clones of the five designed voices in `audio/voices/`, line cache in
   `artifacts/voicestudio/hsk-cosy-cache`, a garbled take gets a seed in `scripts/audio/hsk-cosy-lines.json`) writes
   `assets/hsk-tests/*.mp3`, `audio/<test id>.json` and `audio/<test id>.lines.json`. One recording per question; a
   picture-bank part is one recording of its five dialogues. Everything is read twice, as on the real recording.
4. `scripts/audio/validate-hsk-cosy.py --reseed MockExmps/hsk-workshop-tests/audio/*.lines.json` hears every take with
   faster-whisper large-v3 and compares pinyin (pypinyin on `PYTHONPATH`); what it still flags is in
   `audio/<test id>.lines.validation.json`. Repeat steps 3 and 4 until it gives no new seed.
5. `build.py --strict-audio` again: it reads the recordings' lengths into the tests and fails on a recording older
   than its script.

Commands for steps 3 and 4 are in the two scripts' docstrings. The recordings have not been listened to by a person.

`REVISION` in `build.py` gives a test a revision when its questions change (HSK 1 听力: 2 since 2026-12-03, when Part 2
became question → reply and Part 4 one speaker). The site starts stored progress of another revision afresh and keeps
the best score and the attempt count (`readTestState` in `src/modules/hsk-tests/tests.ts`).
