# TOPIK Workshop tests

Owner request 2026-12-02 ("now make for topik", after the JLPT and HSK Workshop tests): twenty full papers for the
TOPIK Workshop. Per level (TOPIK Ⅰ, TOPIK Ⅱ) five 듣기 and five 읽기 papers with every task type of the paper-based
TOPIK, in the paper's order, at about half its length; new items, harder than the mocks (`MockExmps/topik-mocks`), the
listening in its own voices. Original practice material, not official papers.

| Paper | Blocks | Questions | Clock |
| --- | --- | --- | --- |
| TOPIK Ⅰ 듣기 | 대답 3, 이어지는 말 2, 장소 3, 화제 2, 그림 2, 내용 일치 3, 중심 생각 1, two paired sets | 20 (real: 30) | recordings + answer pauses |
| TOPIK Ⅰ 읽기 | 화제 2, 빈칸 5, 안내문 2, 내용 일치 2, 중심 생각 2, 순서 2, five paired sets | 25 (real: 40) | 40 min |
| TOPIK Ⅱ 듣기 | 그림 1, 그래프 1, 이어질 말 3, 이어서 할 행동 2, 내용 일치 3, 중심 생각 3, six paired sets (대화, 인터뷰, 토론, 강연, 대담, 강연) | 25 (real: 50) | recordings + answer pauses |
| TOPIK Ⅱ 읽기 | 문법 2, 비슷한 표현 2, 광고 2, 안내문·그래프·기사 3, 순서 2, 빈칸 2, 기사 제목 2, 주제 2, 문장 삽입 2, three paired sets (관용 표현, 소설, 논설문) | 25 (real: 50) | 35 min |

No worked examples (보기) and no 쓰기 (the mocks have both). Scores are raw, not the paper's 100 points per section.

## Pipeline

All from the repository root; `PYTHONIOENCODING=utf-8` on Windows.

1. Source: `_source/[rl]_[12]_NN.py`, format and rules in `_source/AUTHORING.md`. The right answer is first in every
   source question; `build.py` shuffles the four choices with a seed from the test id and gives the key each of ①–④
   in turn (an insertion question keeps ㉠–㉣ and names its place).
2. `python -B MockExmps/topik-workshop-tests/_source/build.py [--near] [--strict-audio] [--only l_1_01,…] [--sheets DIR]`
   checks every paper against its blueprint (blocks, paired sets, printed question lines, blanks, underlines, ordering
   and insertion marks, docs and charts), scripts written as spoken, options that would print a spoken turn, length
   tells, and repeats against the mocks and the other papers. It writes `src/modules/topik-tests/tests/*.json` (keys,
   explanations, scripts: server only), `public/topik-tests/<hash>.svg` (pictures of the HSK mocks' scene library,
   `MockExmps/hsk-mocks/_source/scenes3.py`: plain scenes without words) and the keyed papers `topik-*.md` here.
   `--sheets` writes key-free papers and `keys.json` for a blind solve.
3. Recordings: `_source/generate_audio.py` (VoxCPM2 through VoiceStudio; five designed voices in `audio/voices/`: a
   man narrator, two women, two men; line cache in `artifacts/voicestudio/topik-tests-cache`; a garbled take gets a
   seed in `audio/lines.json`) writes `assets/topik-tests/*.mp3` and `audio/<test id>.json`. One recording per question
   or paired set: the narrator reads the block's instruction (first recording of a block) and the question number,
   then the script, sentence by sentence. TOPIK Ⅰ reads every script twice; TOPIK Ⅱ questions 1–10 once, 11–25 twice.
4. `_source/validate_audio.py` hears every take with faster-whisper large-v3 and compares it with its text letter by
   letter (jamo; digit groups in Sino-Korean and native readings); result in `audio/validation.json`.
5. `build.py --strict-audio` again: it reads the recordings' lengths into the tests and fails on a recording older
   than its script.

Commands for steps 3 and 4 are in the two scripts' docstrings. The recordings have not been listened to by a person.
