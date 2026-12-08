# Known limits

Part of the [project guide](../PROJECT.md).

- See `OPERATIONS.md` for the current Git and hosted deployment state. A source push does not prove
  a hosted deployment or enable Google/email without the corresponding provider settings.
- Hosted Google and Gmail credentials are configured; a hosted verification email reached the owner
  inbox. A completed real Google login, consent and token exchange still require an owner-controlled
  browser session. See `OPERATIONS.md` for exact deployment/check evidence.
- There is no verified-email production onboarding, no live billing and no real payment provider.
- Scores are raw; SAT scaled scores and IELTS bands are not calculated. ЭЕШ papers report a 100-point
  practice total from printed item marks, not the official weighted ЭЕШ score. The Speaking Lab's and
  Essay Studio's bands are AI estimates only.
- All 194 imported ЭЕШ papers await teacher review, so their answers, explanations and the AI's answers
  about them are unverified. The 2022–2026 Mathematics and English references are third-party copies,
  not official БҮТ files.
- The 2018 and 2019 English listening sections have a script but no recording; they are labelled as
  transcript practice. No audio was synthesized for them.
- Creating new catalog items and replacing content media are unfinished.
- Content accuracy depends on manual review.
- The pages no longer say that site-written content awaits teacher review (owner request, 2026-11-27): the English
  grammar handbook, SAT lessons, the JLPT/HSK/TOPIK/TOEFL briefings, the HSK result note and the ЭЕШ formula, tools and
  forecast pages. The review is still outstanding. The notes that AI-generated material is not teacher-checked (Reading
  Lab, the Asian-language reading texts, exams from a file and their print sheet) were removed the same day; it still is not.
- Local PGlite works with single-connection settings; broad production concurrency and scale are
  unverified.
- AI and speech features depend on third-party models and local model caches; quality, latency and
  cost are not production-benchmarked. Provider retention is governed by the provider's terms.
- Vocabulary is generated from the uploaded text only: imported words can be incomplete or wrong, are not teacher-reviewed, and scans or photos are not OCR'd. A translation written in the document is kept; a fallback translation that the AI writes for a word with no meaning in the document may be inaccurate. The chosen word count is a strict maximum (the model may return fewer); the free-text selection request is only a preference.
- Vocabulary quiz scores are self-study feedback in the browser; they are not saved, graded or official results.
- Exams from a file are generated from the uploaded text only and are also unreviewed AI drafts. Their
  results and history are saved on the account, the timer runs on the student's device, the score is practice
  feedback rather than an official result, and scanned documents are refused because there is no OCR.
- Reading Lab samples are original practice texts awaiting teacher review; generated practices are unreviewed AI drafts made only
  from the student's material, and their scores are self-study feedback saved on the account, not band scores.
- Personal-data retention, account deletion policy, email deliverability and accessibility audits
  remain to be completed.
- This is a hosted test pilot, not a production education service.

## Found, not fixed

- The Reading Lab library scrolls sideways at 320 px with a saved practice.
- The three mobile items below are not to be fixed: mobile is on hold (owner 2026-12-08, AGENTS.md).
- The mobile app shows Reading Lab YES/NO groups as TRUE/FALSE and Choose TWO as two questions.
- The mobile hub route (`api/mobile/exams/programs/[program]`) labels HSK 2 mocks "HSK 1" and counts progress by `hsk1-` ids.
- The mobile API has no TOEFL or TOPIK program.
- Checkout prints the IELTS format line for TOEFL mocks.
- `tests/language_decks_smoke.py` still expects 5 IELTS Reading samples (1 open, 4 locked for a free account); there are 15
  since 2026-11-30 (1 open, 14 locked).
- The `admin` and `publishing` suites fail on this PC's database: its newest published `sat-full-01` (version 255,
  2026-11-29) predates the 2026-11-30 SAT changes, so a fix or save built from it fails the editor's shape check
  against the current source. That published copy is also what the local site serves for Mock 01 until it is republished.
