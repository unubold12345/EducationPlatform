# Frozen HSK 2.0 inputs of the HSK 3.0 build

The site's HSK mocks are all HSK 3.0. Forms 01–03 of both levels were made from the HSK 2.0 forms, and `../build.py`
still composes them from these files: the 2.0 `mock.json` of each form (items, keys, pinyin, picture choices), its
pictures and the shared worked-example pictures. `scripts/build/build-hsk-mocks.mjs` also copies the 2.0 example
pictures the free HSK 1 paper still shows, and `scripts/audio/generate-free-audio.py` reads the 2.0 worked examples.

These are build inputs, not exams. Do not review, fix or rewrite them: a change here changes the 3.0 forms. Review and
fix the 3.0 output (`MockExmps/hsk-mocks/<slug>/mock.json`, through `../content.py`) instead.

| Folder | From |
| --- | --- |
| `hsk1/mock-01`–`03` | `MockExmps/hsk1-legacy/mock-0N/mock.json` and `images/` |
| `hsk1/examples` | `MockExmps/hsk1-legacy/examples` |
| `hsk2/mock-01`–`03` | `MockExmps/hsk2-legacy/mock-0N/mock.json` and `images/` |
| `hsk2/examples` | `MockExmps/hsk2-legacy/examples` |

Copied unchanged on 2026-12-03. The rest of the two 2.0 packs (their builders, word lists, PDFs, answer sheets and
examiner scripts) is archived in `../educationplatform-archive/hsk1-legacy` and `hsk2-legacy`, beside the repository.
The drawing libraries `scenes.py` (HSK 1) and `scenes2.py` (HSK 2) moved to `../` unchanged.
