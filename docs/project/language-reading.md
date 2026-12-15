# JLPT/HSK/TOPIK reading practice (Унших дасгал)

Part of the [project guide](../PROJECT.md). Word decks, Kana, Pinyin and Hangul: [language-decks](./language-decks.md).

### What it is (owner request 2026-11-19)

- Workshop → JLPT / HSK / TOPIK tab → the last tile, **Унших дасгал** → `/labs/reading/jlpt|hsk|topik`. The page sits in
  the Workspace frame under the Workshop tab (`workspace/paths.ts`). The student picks a level, a topic and a length.
  The topic is one of 12 chips, or the student's own topic (up to 60 characters). DeepSeek writes a short text on the
  server, and the student reads it. There are no questions, no grading, and nothing is stored on the server.
- Access is the same as the decks: Ази хэл Basic or Pro, or a retired Гадаад хэл plan until it ends (`hasLanguageStudy`), never
  free or Англи хэл. Generating a text is closed while a timed sitting is open (409); the page and saved texts are not. A free account sees a locked tile linking to `/workspace/plans` and a locked page (`studyGate`).

| Level id | Exam | The text may use |
| --- | --- | --- |
| `hiragana` | JLPT | Hiragana only: no kanji, no katakana, no digits |
| `katakana` | JLPT | Katakana only, particles included (a katakana drill), with many loanwords |
| `n5-kana` | JLPT | N5 words in kana: hiragana, and katakana for loanwords |
| `n5-kanji` | JLPT | N5 words; kanji from `jlpt-kanji-n5.json` only, about one or more per sentence |
| `n4-kanji` | JLPT | N4 words and grammar; kanji from the N5 and N4 kanji decks |
| `hsk-1`, `hsk-2` | HSK | Characters of the HSK 1 words (HSK 2: HSK 1 + 2, the HSK 3.0 decks), plus marked people's names |
| `syllables` | TOPIK | Very short sentences in simple syllables: basic vowels plus ㅐ ㅔ, no tense initials, no double finals |
| `topik-1`, `topik-2` | TOPIK | Hangul only; TOPIK Ⅰ polite style, TOPIK Ⅱ longer linked sentences |

There are three lengths: short (4–6 sentences), medium (7–10) and long (11–15).

### Route and server checks

`POST /api/labs/reading` (`src/app/api/labs/reading/route.ts`, then `src/modules/language-reading/service.ts`) checks in
this order:

1. Same origin.
2. A signed-in account with a verified email (`apiUser`).
3. A JSON body of at most 2 KB.
4. The request shape (`readReadingRequest`): only `exam`, `level`, `length`, `topic` and `custom`, with the level
   belonging to the exam. Otherwise 400.
5. The plan. Otherwise 403.
6. No timed sitting is open. Otherwise 409.
7. The DeepSeek key is set. Otherwise 503.

Then `chargeCredits` holds the price and takes the daily slot. The slot is RateLimit `education-language-reading:<user>:<UB
day>`: 20 texts a day and one request in flight, with a 180 s lease and a 2 s pause after each text. The service then calls
DeepSeek and checks the reply. The call uses `deepseek-flash` in JSON mode with thinking off, temperature 0.7, `max_tokens`
from the price list and an 85 s timeout. Before delivering, the service checks for a timed sitting again. The reply is
`{ reading, provider, credits }`.

### Reply checks (`readReadingReply` in `contracts.ts`; nothing that breaks a rule reaches the student)

- **Shape.** The model returns `{title, sentences: [{text, tokens: [{s, r?, n?}], mn}]}`. A TOPIK reply has only `text`
  and `mn`: the code splits the words on spaces and romanizes them with Revised Romanization.
- **Size.** A reply needs at least the length's minimum number of sentences, and sentences past the maximum are dropped.
  A sentence may have at most 60 characters (JLPT), 40 (HSK) or 90 (TOPIK). The tokens must join back to the sentence.
- **Characters.** Every character is checked against the level's script and punctuation. The allowed kanji come from the
  kanji decks, the allowed HSK characters from the HSK word decks, and the pinyin syllables from `pinyin-chart.json` plus a
  few extras.
- **JLPT readings.**
  - A word with kanji needs its whole reading in hiragana in `r`, and the reading must fit the kana written in the word.
    The code aligns the furigana.
  - The code makes the romaji: Hepburn, with the particles は as wa, へ as e and を as o.
  - A word with a kanji the level does not allow is rewritten in kana from its own reading.
  - In the katakana drill, the code turns hiragana words into katakana.
  - Kanji levels need about one allowed kanji per sentence.
- **HSK readings.**
  - Each character gets one pinyin syllable with at most one tone mark (no tone numbers).
  - Erhua written onto the syllable before 儿 (diǎnr) is split off as its own "r".
  - People's names may use characters outside the list when they are marked `n: 1`: 1–3 characters each, at most three names.
- **Mongolian.** The title and every `mn` must be Mongolian in Cyrillic, with no Latin letters, kana, Han or Hangul.
- **Broken sentences.** Up to a quarter of the sentences may break the rules; they are dropped if enough good ones remain.
  Otherwise the problems (at most 12) go back to DeepSeek for one retry. If the retry fails too, the route returns 503 and
  the hold is refunded ("кредит хасагдаагүй").
- **Prompt.** It holds:
  - the level's rules and the allowed kanji or HSK word list
  - about 30 sampled deck words as hints
  - common words to write in hiragana when their kanji are not allowed (私, 朝, …)
  - the topic; the student's own topic is quoted as data, and the prompt says to ignore any instructions in it

### Page (`client.tsx`, `reading.module.css`)

- **Reading aids.** Kept per exam in this browser (`education-language-reading-aids-v1:<exam>`):
  - ふりがな, Pinyin or Romanization (TOPIK)
  - Romaji (JLPT)
  - word gaps (JLPT/HSK; on by default for the kana levels)
  - a translation toggle for all sentences
  - three text sizes
  - a slow voice
- **Translation.** Each sentence has its own Орчуулга button, and the translation stays hidden until asked.
- **Layout.** Closing punctuation stays with the word before it and an opening bracket with the word after it. Word gaps
  are real spaces, so a wrapped line starts flush.
- **Voice.** The browser's voice (ja-JP, zh-CN or ko-KR) reads one sentence or the whole text, sentence by sentence. The
  current sentence is highlighted, and the reading can be stopped. A katakana text is spoken from its hiragana. Without a
  voice for the language, there are no speech buttons.
- **Buttons.**
  - Дахин унших stops the voice, hides the translations and scrolls back to the top.
  - Шинэ текст moves focus to the form.
- **Storage.** The last 6 texts per exam are kept in `localStorage` (`education-language-reading-v1:<userId>`). They are
  read back defensively, and the history list can open or delete them. A reload keeps a paid text. No database change.

### Mock reading and the writing workshop (owner request 2026-11-19)

- Under the AI texts, «Mock-ийн уншлага» lists the exam's mocks by their reading sections with questions (JLPT 読解: 短文, 中文,
  情報検索; HSK 阅读; TOPIK 읽기), with progress on the ones the student may open. A card opens `/labs/mock/reading/<slug>`.
- `/labs/writing/hsk|topik` (the Workshop's «Бичих дасгал» tile) lists HSK 2 书写 (10 items) and TOPIK Ⅱ 쓰기 51–54 (4 items); JLPT
  has no writing paper and no tile. Essay answers get AI feedback from the practice assistant («Бичсэнд минь санал өг»);
  TOPIK also has the Writing Studio below (2026-12-08). The page and the studio have no lead under the title (owner 2026-12-08:
  hint text; `LabMockPage`'s `lead` is optional).
- Both pages are the practice routes narrowed to one skill (see [product-surface](./product-surface.md)), behind the same Ази хэл
  plan gate (`studyGate`).

### TOPIK Writing Studio (owner request 2026-12-08, Claude Code)

Owner: "update writing lab like ielts and toefl that can review by ai" (HSK left as it is). `/labs/writing/topik` now opens
with a studio in the Essay Studio's layout and styles; the mocks' 쓰기 list follows under «Mock-уудын бичих хэсэг».
- Tabs 51, 52, 53, 54, six original prompts each (`src/modules/topik-writing/bank.ts`, printed with the TOPIK paper views;
  none repeats a TOPIK Ⅱ mock's situation, passage, chart topic or essay topic, checked by `tests/topik-writing.test.mjs`).
  51–52 take one line per gap; 53–54 a text with the manuscript count (spaces count, line breaks do not) against 200–300 /
  600–700, and a soft timer (5 / 5 / 10 / 30 minutes). Drafts stay in this browser (`education-topik-writing-v1`).
- «Дүрэм шалгах» (53–54, `writing-grammar` credits): errors only, each fix applied with one click. «Бүрэн үнэлгээ»: 51–52 score
  each gap 0–5 against the keyed answers (`keys.ts`, read only by `service.ts`), at the check's price and without thinking;
  53–54 score content / structure / language on the official marking (7/7/16 = 30, 12/12/26 = 50) at the `writing-review`
  price with thinking, with criterion notes, priorities, corrections and a Korean model answer. Explanations in Mongolian or
  English. The site clamps each part to whole points and adds them up; an empty gap is 0 whatever the model says (or leaves
  out); a correction whose words are not found exactly once in the answer is dropped, and an applied one is remembered so it
  cannot be applied twice (책 → 책을) (`contracts.ts`). The gap inputs keep what is typed; only scoring trims.
  Survey-chart labels stay within 9 characters (the hbar label column), pinned by the test.
- Free writing (owner 2026-12-08: "free writing for toefl and topik like ielts"): a fifth tab «Чөлөөт · Өөрийн сэдэв».
  The student's topic (≤200, Korean or Mongolian), a Korean text with a plain character count and a stopwatch; «Дүрэм
  шалгах» from 20 characters, «Бүрэн үнэлгээ» from 150 and only with a topic, at the 53–54 prices. Marked like 54 (12/12/26 =
  50), content against the student's own topic; under about 300 characters content and structure stay at 6 or below. Saved
  as `topik-free` (no bank prompt). The quick check takes the style the topic calls for (-요 is right in a letter or a
  diary); the model answer is asked for at most 1,500 characters, below the 3,000 stored. The page runs the
  server's own check before sending (`validTopikInput`) and shows the server's reason (`topikInputError`, also the 400
  message); both count the trimmed answer (`topikAnswerLength`). Studio-only types (`TopikStudioTask`, `TOPIK_STUDIO_TASKS`) keep the exam's
  `TopikTask` and the mock grading at 51–54. A saved free review offers its corrections only while the editor holds the
  same topic (`topikFreeTitle`). Live check 2026-12-08: a 283-character text on 나의 꿈 got 6/6/21 = 33/50.
- `POST /api/labs/topik-writing` (same origin, verified session, TOPIK plan via `requireExamWorkshop`, no open timed sitting
  before and after the call, credits held first and refunded on failure, one request in flight and 40 a day) and
  `GET /api/labs/topik-writing/[id]`. Full reviews are saved as `EssayReview` rows (task `topik-51`…`topik-54`, kind `strong`),
  listed on the page; no migration.

### Listening workshop (owner request 2026-11-21)

- The Workshop's «Сонсох дасгал» tile (after Унших дасгал) opens `/labs/listening/jlpt|hsk|topik`
  (`src/app/labs/listening/[exam]/page.tsx`): the mocks' listening, JLPT 聴解 (課題理解, ポイント理解, 発話表現, 即時応答), HSK 听力
  and TOPIK 듣기, grouped by level (`byLevel`/`mockLevel` in `exam-practice/skills.ts`; the free mock first in its level).
  JLPT 14 cards (N5 24 questions, N4 28, free 11/14), HSK 13 (HSK 1 20, HSK 2 25, free 10), TOPIK 6 (Ⅰ 30, Ⅱ 50).
- Same gates as the reading and writing pages: signed in, the exam's plan and no timed sitting (`studyGate`), own keys only
  (`/labs/listening/toString` is a 404). A card opens `/labs/mock/listening/<slug>` (`labFor` → «Сонсох workshop»): practice
  mode narrowed to listening, with each question's own slice of the part's recording, speed and 5 s back, and the transcript
  (HSK with pinyin) after a check. The mock's own access (`mayUseMock`) is checked again there.

### JLPT full tests (owner request 2026-12-01)

- Twenty original papers, harder than the mocks: per level (N5, N4) five 文法・読解 papers (N5 22 questions / 40 min,
  N4 29 / 55 min: 文法形式, 文の組み立て ★, 文章の文法, 短文, 中文, 情報検索) and five 聴解 papers (N5 24, N4 28: 課題理解,
  ポイント理解, 発話表現, 即時応答) with one recording per question in their own voices (VoxCPM2 voice design; not the mocks'
  speakers). Source, build and recording pipeline: `MockExmps/jlpt-workshop-tests/README.md`.
- Cards sit on `/labs/reading/jlpt` (between the AI reader and «Mock-ийн уншлага», `#tests`) and at the top of
  `/labs/listening/jlpt`; a card opens `/labs/reading/jlpt/n5-01` or `/labs/listening/jlpt/n4-03`
  (`src/app/labs/{reading,listening}/[exam]/[test]/page.tsx`). All twenty need the JLPT plan (`studyGate`; no free
  test, like the rest of the JLPT Workshop) and stay open during a timed mock (owner 2026-12-15).
- Module `src/modules/jlpt-tests`: `tests.ts` (pure rules, unit tested: `publicJlptTest`, `applyTestRequest`,
  `gradeTest`), `service.ts` (state in `ReadingSampleState` under the test id, optimistic retry; no migration),
  `test-runner.tsx` (types only from `tests.ts`), `test-list.tsx`. API: `PATCH /api/labs/jlpt-tests/[id]`
  (start, save, finish, retry; origin, plan, sitting, stage and attempt checked; marked on the server) and
  `GET …/[id]/audio?clip=q07` (recordings from `assets/jlpt-tests`, open once the test has started; own tracing
  entry in `next.config.ts`).
- Exam mode (default): reading runs on its real clock with free movement; listening plays each recording once and only
  moves forward, on a clock of the recordings plus answer pauses. Off the clock everything can be revisited and
  replayed. After the clock plus 20 s saves are ignored and the submit is marked from what was saved in time.
- The page never gets keys, explanations, scripts, the wording of heard-only questions or the spoken choices (shown
  as 1/2/3) before the end; the result brings the score per 問題, a Mongolian explanation per question, the scripts
  and the recordings. The score is raw, not converted to the 180-point scale. No AI, no credits.
- Limits: the recordings were checked by machine (Whisper per line), not by a listener; content was checked by
  key-free solves, not by a native reviewer.

### HSK full tests (owner request 2026-12-02)

- Twenty original papers, harder than the mocks, in the HSK 3.0 parts: per level (HSK 1, HSK 2) five 阅读 papers
  (HSK 1 20 questions / 25 min: sentence → picture bank, question → answer, word into a gap, text + ★ question;
  HSK 2 25 / 30 min: picture bank, gap, two sentence-match banks, text + ★) and five 听力 papers (HSK 1 20: word →
  picture, heard question → printed reply, dialogues → picture bank, statement → question (Parts 2 and 4 rewritten 2026-12-03); HSK 2 25: sentence → picture, two picture
  banks, ten dialogue → question). No worked examples and no Writing part. Source, build and recording pipeline:
  `MockExmps/hsk-workshop-tests/README.md`.
- Recordings in their own voices, as the owner asked ("voices different from mock exams"): a woman narrator, two
  women, two men (designed synthetic voices, not the mocks' three); one recording per question, one per
  picture-bank part, everything read twice as on the real recording (`assets/hsk-tests`, 165 files). Since
  2026-12-03 every clip is CosyVoice 3 cloning those voices (first VoxCPM2): [HSK](./exams/hsk.md#hsk-fixes-after-the-format-check-2026-12-03-claude-code-fable-52).
- Cards sit on `/labs/reading/hsk` (between the AI reader and «Mock-ийн уншлага», `#tests`) and at the top of
  `/labs/listening/hsk`; a card opens `/labs/reading/hsk/hsk1-01` or `/labs/listening/hsk/hsk2-03` (the same
  `[exam]/[test]` pages as JLPT). All twenty need the HSK plan (`studyGate`; no free test) and are closed during a
  timed mock.
- Module `src/modules/hsk-tests`, a sibling of `jlpt-tests` with the same sitting rules over the HSK paper's shape
  (banks A–F, picture choices, pinyin lines): `tests.ts`, `service.ts` (state in `ReadingSampleState`, no
  migration), `test-runner.tsx` (HSK mock question styles, a Pinyin switch), `test-list.tsx`. API:
  `PATCH /api/labs/hsk-tests/[id]` and `GET …/[id]/audio?clip=q07|p3` (own tracing entry in `next.config.ts`).
  Pictures are the mocks' scene library under hashed names in `public/hsk-tests`.
- Exam mode and what the page gets before the end are as for the JLPT tests above; the result brings the score per
  part, a Mongolian explanation per question, the scripts with pinyin and the recordings. Raw score. No AI, no credits.
- Limits: recordings checked by machine (Whisper per line, 755 lines, none flagged), not by a listener; content
  checked by key-free solves (448 of 450, the two misses the solver's own slips), not by a native reviewer.

### TOPIK full tests (owner request 2026-12-02)

- Twenty original papers, harder than the mocks, with every task type of the paper-based TOPIK in the paper's order
  at about half its length: per level (TOPIK Ⅰ, TOPIK Ⅱ) five 읽기 papers (Ⅰ 25 questions / 40 min, Ⅱ 25 / 35 min;
  notices, a bar or line chart, ordering, sentence insertion, paired texts) and five 듣기 papers (Ⅰ 20 questions,
  everything read twice; Ⅱ 25, questions 1–10 read once and 11–25 twice; picture and graph options, paired
  interviews, debates and lectures). No worked examples and no 쓰기. Source, build and recording pipeline:
  `MockExmps/topik-workshop-tests/README.md`.
- Recordings in their own voices: VoxCPM2 voice design (a man narrator, two women, two men), not the mocks'
  speakers; one recording per question or paired set (`assets/topik-tests`, 185 files, 46 MB).
- Cards sit on `/labs/reading/topik` and `/labs/listening/topik`; a card opens `/labs/reading/topik/topik1-01` or
  `/labs/listening/topik/topik2-03` (the same `[exam]/[test]` pages as JLPT and HSK). All twenty need the TOPIK plan
  (`studyGate`; no free test) and stay open during a timed mock (owner 2026-12-15).
- Module `src/modules/topik-tests`, a sibling of `hsk-tests` with the same sitting rules over the TOPIK paper's
  shape (four choices, picture or chart options, docs, paired sets): `tests.ts`, `service.ts` (state in
  `ReadingSampleState`, no migration), `test-runner.tsx` (TOPIK mock question styles), `test-list.tsx`. API:
  `PATCH /api/labs/topik-tests/[id]` and `GET …/[id]/audio?clip=q07` (own tracing entry in `next.config.ts`).
  Pictures are the HSK mocks' scene library under hashed names in `public/topik-tests`.
- Exam mode and what the page gets before the end are as for the JLPT tests above; the result brings the score per
  block, a Mongolian explanation per question, the scripts and the recordings. Raw score. No AI, no credits.
- Limits: recordings checked by machine (Whisper per line, 1,332 lines, none flagged), not by a listener; keys
  checked by key-free solves (reading 250 of 250, listening 225 of 225), not by a native reviewer. A guesser who
  sees only the options still scores above chance (25%): reading Ⅰ 39%, Ⅱ 50%; listening Ⅰ 42%, Ⅱ 53% (first
  drafts 58/64/61/81%; two distractor rounds, then new TOPIK Ⅱ passages and scripts with less predictable
  positions, the owner's choice). The measure swings about ten points between runs. Still guessable in TOPIK Ⅱ:
  reading theme, story and final-pair items; listening interview (16–17), 대담 (22–23) and items 3–10. Findings
  quoted in TOPIK Ⅱ passages and lectures are invented or hedged ("한 조사에 따르면").

### Workshop review (owner request 2026-12-08, Claude Code, Opus 5.5)

Owner: "Check and review all hsk, jlpt, topik, workshops, recheck until there are nothing to fix and problems".
- Fixed: JLPT N4 문법 test 04 q1 had おじに いただいた, humble いただく toward one's own uncle when speaking to an
  outsider (the same paper's q14 says 祖父に もらった). The giver is now 父の友だち, the key stays いただいた, the
  explanation was rewritten. Deck line breaks on phones: [language-decks](./language-decks.md#line-breaks-on-phones-2026-12-08-claude-code).
- Round 1, key-free solves of all 60 papers by Sonnet subagents: JLPT reading 253/255, JLPT listening 259/260,
  HSK 449/450, TOPIK reading 250/250, TOPIK listening 225/225; every miss was the solver's own slip, read by hand.
  Script scan: no duplicate choices, every date and weekday fits a real year, «quotes» in explanations found in their
  items. The JLPT key is the longest choice in 32% of items (chance 27%), almost all in N5 即時応答, whose choices are
  heard, not shown.
- Round 2, keyed reviews (key, explanation, readings in （）, pinyin per syllable, uchi/soto, speaker sex, sums):
  JLPT 515 items, one fix (the explanation sentence added in round 1 about one's own family did not fit the new
  giver; removed); HSK 450 items, nothing to fix (这个大车 is spoken Chinese, left); TOPIK 475 items, nothing to fix
  (2-04 q4 닫을 지경이다 = 닫을 형편이다 is the usual pairing). Round 3, after the fixes: the changed item re-read, the
  pack rebuilt (only that paper changed), the start pages walked again at 390 and 320 px: nothing left.
- Site checks on dev3005, signed in with a Basic plan: 175 pages (Workshop tabs, Kana/Pinyin/Hangul, 8 decks, the
  reading, listening, writing and pace pages, every test and mock lab they link) at 1440 and 390 px, and the 25 start
  pages at 320 px: all 200, no console errors, no sideways scroll, no broken image. Every clip (610) and picture (308)
  of the 60 tests exists; no orphan clips. Each test was finished through the API with the keys (full marks) and with
  wrong answers (0), listening results with scripts, then left ready again. The pace trainer loads and marks all 65
  open sections of the JLPT, HSK and TOPIK mocks; no keys in its replies (only the worked examples').
- Not checked: AI calls (writing review, reading generator), Safari, a listener for the recordings.

### Price

The price follows the length: short 8, medium 10, long 13 (action `language-reading`, sold with a margin). How it is worked
out: [ai-credits](./ai-credits.md).

### Checks run (2026-11-19, Claude Code, Opus 5.5)

- **Unit and static checks.**
  - `tests/language-reading.test.mjs` covers levels, script rules, furigana and romaji, the reply reader (including the
    kana repair, the katakana drill, erhua, dropped sentences and names), the prompt, storage and price. It also checks
    the order of the server checks in the route, service and page source.
  - `tests/credits.test.mjs` has the new action.
  - The full `node --test tests/*.test.mjs` passed (386/386).
  - `npm run lint`: 0 errors (2 warnings in another file).
  - `npm run typecheck` passed.
- **Live DeepSeek checks.**
  - 15 probe calls outside the app, across all ten levels, used the app's own prompt and checks. They led to the kana
    repair, the erhua split and dropping broken sentences. One HSK 2 reply used 赛, which is not an allowed character; in
    the app it would get the retry.
  - `tests/language_reading_smoke.py` passed against `next dev` on 3011 with real texts for JLPT N5 kanji, HSK 1 and
    TOPIK Ⅰ (with a custom topic). It spends real DeepSeek tokens, three short texts at 8 credits each on a QA account, so
    it is not in a `scripts/check.mjs` group. Run it by hand with
    `TEST_BASE_URL=<server> PYTHONIOENCODING=utf-8 python tests/language_reading_smoke.py`.
- **Screenshots.** `artifacts/language-reading-{jlpt,hsk,topik}-{desktop,phone}.png`.
- **Not checked.**
  - Real speech: the suite stubs `speechSynthesis`, and headless Chromium has no voices.
  - The production build.
  - A refused text in the app: none was refused there. The unit tests and the credit ledger tests cover it.
  - Medium and long texts in the app (probes only).

### Once-only recordings resume after a reload (2026-12-03, Claude Code)

- In the JLPT, HSK, TOPIK and TOEFL Listening test runners the play-once player saves its position every 2 seconds
  (`playing: { clip, at }` beside the page and the heard clips) and carries on from there after a reload, so a reload no
  longer plays a recording again from the start.
- 2026-12-07: while it loads or plays, that player shows the site's shared bar as a display (`LockedBar`,
  [product-surface](./product-surface.md)); untimed practice and the result page use the shared player.
