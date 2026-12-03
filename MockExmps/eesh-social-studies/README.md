# ЭЕШ / ЭШ Social Studies

This offline pack contains three original Mongolian-language mocks for each recovered year. Each paper takes 80 minutes and has 56 five-option questions worth 80 points followed by four matching tasks worth 20 points. Each JSON stores the exam year, local reference path, point values, image paths, and the authored answer key.

| Year | Reference variant | Local reference | Mocks |
| --- | --- | --- | --- |
| 2020 | A | 12 page images from the БҮТ legacy viewer | 3 |
| 2021 | — | No complete public variant verified | — |
| 2022 | C | Archived БҮТ PDF, 12 pages | 3 |
| 2023 | C | 22 page images from a public viewer rendering of the booklet | 3 |
| 2024 | B | 12 page images from a public copy, checked against the БҮТ task bank | 3 |
| 2025 | B | Archived БҮТ PDF, 13 pages | 3 |
| 2026 | A | БҮТ PDF, 12 pages | 3 |

Open [manifest.json](./manifest.json) for the source links and file hashes. In each year folder, open `mock-01.json`, `mock-02.json`, or `mock-03.json`. The paper inside `reference/` is the booklet used for comparison. The 2023 reader reflows the original booklet, so its image filenames count viewer pages. The page footers retain the source pagination where visible.

Use `sections` in order. Each question's `referenceItem` gives the corresponding number or matching-task position in the official paper. If a question has a `stimulusId`, the passage or table is under the section's `stimuli` object. For an item with an `image`, resolve its path from the year folder. Each Part I answer is a single A–E label. Each Part II answer is an object mapping a–e to the numbered descriptions. Award one point per correct match. The `answerKey` at the end duplicates the per-item answers for review.

The item order, point values, topic mix, and task formats were used to design parallel practice. Passages, data, scenarios, and figures were written for this pack. Difficulty was judged from the task demands. It has no teacher validation or student performance data. Reference copies are for local review. The pack is excluded from Vercel uploads.

For 2021, БҮТ's public viewer returned no material for Social Studies. Its blueprint establishes the exam design, and a published collection lists the forms, but neither provides a verifiable booklet in the retrieved public material. [БҮТ blueprint](https://www.eec.mn/wp-content/uploads/2021/04/%D0%9D%D0%B8%D0%B9%D0%B3%D1%8D%D0%BC-%D1%81%D1%83%D0%B4%D0%BB%D0%B0%D0%BB.pdf) · [Collection listing](https://nomin.mn/p/1143579)
