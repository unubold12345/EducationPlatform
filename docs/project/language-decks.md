# JLPT/HSK/TOPIK word decks (HSK with their characters), JLPT kanji decks, Kana, Pinyin and Hangul workshops

Part of the [project guide](../PROJECT.md).

### Offline English Workshop vocabulary

The IELTS Academic, TOEFL iBT and SAT Workshops share a prepared 3,000-headword vocabulary pool.
[Basic](../../MockExmps/decks/english-vocabulary/basic.txt) holds 1,500 core academic words.
[Pro](../../MockExmps/decks/english-vocabulary/pro.txt) adds 1,500 advanced academic words and terms from common passage topics.
Each UTF-8 file has one line per word in alphabetical order: `word | Mongolian translation | Mongolian meaning`. Codex wrote the
Basic meanings and 731 of the Pro ones; Claude Code wrote the other 769 Pro entries in the same style after Codex reached its
usage limit (owner handoff, 2026-11-28). The Workshop reads them since 2026-11-28; see the next section.

### English word decks in the Workshop (IELTS, TOEFL, SAT, 2026-11-28)

- Owner request: Codex's lists in the Workshop, with an option to add the words to the Vocabulary bank. Code in
  `src/modules/english-words/`.
- Build: `node scripts/build/build-english-decks.mjs` (no AI) checks the lists (1,500 each, no word in both, alphabetical, Cyrillic-only
  Mongolian fields) and writes `assets/language-decks/english-basic.json` and `english-pro.json`: 30 lessons of 50 words in list
  order, titled by their first and last word; ids are the term's sha1, like the other decks. `--check` only checks. Lessons are
  alphabetical, not by topic: the owner did not choose, and topic lessons would need the words grouped first.
- Tile «Академик үгс» in the IELTS and TOEFL tabs after the grammar handbook, and in the SAT tab after its seven workshops; always
  shown. It opens `/labs/english-words?exam=<tab>` (`&level=pro` for Pro); `exam` only sets the back link.
- Access (`service.ts`): Basic with any active plan that opens the IELTS, TOEFL or SAT Workshop (the retired English and
  Гадаад хэл plans too, until they end); Pro when one of them is a Pro plan. No free words. A locked level names the plans on
  sale, and locked Pro links to Basic. Open during a timed sitting, like the other decks (owner 2026-12-15).
- Page (`client.tsx`, with the language deck page's styles): Basic/Pro switch, a lesson path showing how many of each lesson's
  words are in the bank, word cards with term, translation, meaning and a speak button (browser voice), «Нэмэх» per word and
  «Хичээлийн үгсийг нэмэх (n)» per lesson. No quiz or cards of its own: the words are studied in Vocabulary.
- `POST /api/labs/english-words` `{ level, ids }` (1–50 distinct ids; same origin, verified session): the server takes the words
  from its own deck and saves them through the bank's `addWords` (duplicates skipped, bank size enforced) into the bank deck
  «Академик үгс · Basic» or «Академик үгс · Pro», source «Workshop · академик үгс», with the translation only (the meaning stays
  on the page). The reply lists the ids now in the bank.
- Checked 2026-11-28:
  - `tests/english-words.test.mjs`;
  - headless Playwright on dev 3008 with throwaway free, IELTS Basic and SAT Pro accounts: tiles, locked pages and 403, add one
    word and a lesson, reload, the bank page, 400s, dark, 390/320 px with no sideways scroll;
  - `npm run check:all`.
- Not checked: a full bank and a timed sitting in the browser, phones, Safari, hosted. The meanings have had no teacher review.
- English definitions (owner request 2026-11-29, «Include english meaning of the words»):
  - Each list line has a fourth field, a short English learner's definition of the sense the Mongolian teaches
    (`definition` in the deck JSON). The build checks it: one plain-ASCII sentence of 15–200 characters with a capital and a
    full stop that does not use the headword; the unit test also forbids two words sharing one.
  - Shown by a language switch since the same day's second request (below); the first version showed it under the
    translation with the Mongolian meaning under a thin rule.
  - Drafted by four Claude Sonnet subagents from both Mongolian fields. 44 Basic definitions that added a sense the
    Mongolian does not teach were rewritten (adopting a child, the capital city, a computer monitor and similar).
  - Checked: `npm run check`; the 2026-11-28 Playwright run on dev 3008, extended to the definitions on all 50 Basic
    lesson-1 cards and the first Pro card; light, dark, 390 and 320 px screenshots.
  - Not checked: hosted. No teacher review; single-sense definitions were only spot-checked (40 random Basic entries).
- Монгол / English switch and definitions in Vocabulary (owner request 2026-11-29, «add the english definition to
  vocabulary too, do not show mn and en translation together, put option that changes every word to english, default is
  mongolia»):
  - `GlossSwitch` and `useGloss` (`src/modules/vocabulary/gloss.tsx`): one choice per browser in localStorage
    (`education-word-gloss-v1`), shared by the deck page and the Vocabulary page; Mongolian when nothing is stored.
  - Deck page: the switch sits before the add-lesson button. Mongolian shows the translation and the Mongolian meaning;
    English shows only the definition.
  - Vocabulary: words whose source is «Workshop · академик үгс» get `definition`, read from the deck by the folded term in
    `publicWord` (`englishDefinition` in `english-words/content.ts`). Nothing is stored and there is no migration, so words
    added earlier have it too. A word typed in by hand has none, even when it is a deck word, because its sense may differ.
  - In English the list, the search, the study card and the quiz use the definition where there is one (`withGloss`); other
    words keep their translation. The switch shows once a word has a definition. Editing a word still starts from its
    translation.
  - Quiz: meaning options come only from words shown in the same language, so a definition never sits among Mongolian
    translations; a definition is never asked to be typed; a prompt over 60 characters uses the sentence size.
  - The mobile route `src/app/api/mobile/vocabulary` (another agent's area, not changed) now also returns `definition`.
  - Checked: `npm run check -- vocabulary decks` (build, the Vocabulary and JLPT/HSK deck browser suites); a Playwright
    run on dev 3008 (free bank without the switch, deck page in both
    languages and after reload, Vocabulary list, study card, search, edit form, three quizzes, 390 and 320 px, dark).
  - Not checked: hosted; the mobile app.

### Workshop exam tabs and word decks (2026-11-18)

- Owner rule: features for one exam show only to that exam's students. `/workspace/workshop` has tabs IELTS / JLPT / HSK / TOPIK
  (`?exam=`; the last tab is kept in the `workshop-exam` cookie, else IELTS). The shared Vocabulary page has no JLPT/HSK tab.
  On phones (640 px and under) the seven tabs are one rail of equal cells, each exam's mark (`symbol` in `WORKSHOP_EXAMS`)
  over its name, instead of a row that scrolled sideways (owner 2026-12-10).
- Decks: JLPT N5 (791 words, 29 lessons), N4 (688 new words, 24; none repeats N5, so ~1,480 by N4), HSK 1 (300, 12),
  HSK 2 (198, 11), by topic. JLPT grew 2026-11-19 (owner) toward the usual ~800 / ~700-more study targets: the new
  words are lessons N5 l19–l29 and N4 l15–l24 only, so earlier drafts and their fixes stayed untouched (changing a
  lesson's terms redrafts the whole lesson). pykakasi flags there were its own misreadings; 17 meanings/examples were
  hand-fixed (Latin letters inside Cyrillic, typos, the 用 example reading the romaji check caught). Kanji decks: see below. HSK lists are the HSK 3.0
  (2026) level 1 and 2 word lists (hsk.wordswing.com/vocabulary; 2026-11-19, owner request; 300 + 200 words; 花 and 过 are listed
  twice at HSK 2, so 198 entries; 点 is in both levels; their senses are in `notes`), which the HSK 3.0 mock pack (`MockExmps/hsk-mocks`) validates
  against. The rebuild reused the drafted entry of every word already drafted in either HSK deck and drafted only the new
  words (DeepSeek); a word with a `notes` sense is always redrafted, and an HSK example must be in characters only (a build
  check, after one lesson came back in pinyin). Ten entries were hand-fixed (它们, 前, 万, 时, 游, 间, 坏, 花, 门票, 有时). JLPT has had no official list since 2010: the N5/N4 lists are
  author-selected core words (`scripts/build/language-decks/lists.mjs`), not an official syllabus.
- Kanji decks (2026-11-19, owner request): `jlpt-kanji-n5` (104 kanji, 9 lessons) and `jlpt-kanji-n4` (174 more, 14;
  none repeats N5), kind `kanji` in the catalog, author-selected from common study lists (`scripts/build/language-decks/kanji.mjs`;
  no official list since 2010). Same page, access, progress and review route as the word decks (`isStudyDeck`). An entry is
  the kanji, `on` (katakana) and `kun` (hiragana, okurigana in parentheses: た(べる)), a Mongolian meaning and 2–3 example
  words. DeepSeek drafts readings, meaning and two example words per lesson into `MockExmps/decks/jlpt-kanji-<level>.json`;
  the build takes example words from the reviewed N5/N4 word decks first (regular reading and only learned kanji first, so
  今日 きょう is not 日's first example) and fills the rest from the drafts (40 N5 / 108 N4 drafted words). The first example
  is longer than the kanji and holds it once. Quiz domain `kanji`: meaning, kanji choice, pairs, typing any one reading (kana
  or romaji, on also in hiragana) and a word gap (＿本 with にほん · Япон); no listening or reading-building, and nothing reads a
  lone kanji aloud (the example words can be played). Readings in quiz prompts and choices are hidden. 19 readings/meanings were
  hand-fixed after review (rare kun dropped, 茶 kun ちゃ wrong, okurigana forms); remaining special-reading examples (日本, 田舎,
  昨日) are real words. Two N4 word glosses lost Russian wording (地下, 講堂).
- HSK characters (2026-11-19, owner request after the HSK 3.0 move): HSK 3.0 asks for 246 characters to read at HSK 1 and
  371 by HSK 2 (plus 100 to write by hand). The official character lists were not available, so the characters are those of
  the deck word lists (`scripts/build/language-decks/hanzi.mjs`: every character of the HSK 1 words, then the new ones of the HSK 2
  words), 248 rather than 246 at HSK 1. They are nothing new to learn, so the owner asked for them as a filter in the HSK word
  decks rather than decks of their own, and dropped writing as useless: there are no character decks, no handwriting list
  and no writing drill. Each lesson of `hsk-1`/`hsk-2` has `chars` (the characters first met in that lesson's words: 248 and
  123), shown by a «Ханз» tab between Үгс and Карт: kanji-style cards with pinyin (hidden with the reading toggle) and a
  meaning; a card opens up to three deck words that hold it (voiced, the longest once-words first). Reading only: no progress,
  cards or quiz of their own, and nothing reads a lone character aloud. DeepSeek drafts pinyin and a Mongolian meaning per
  lesson into `MockExmps/decks/hsk-hanzi-<level>.json`; the build checks every reading against the syllables of the deck words
  (`pinyin.json`): each must be one the words use and each toned one they use must be listed, with the character's own tone
  (一 yī, 不 bù, 友 yǒu in 朋友). Fixed with it: the tone drill split 可能 as kěn·éng (`build_pinyin.py` now tries a split
  without a vowel-initial later syllable first), and the kanji example panel no longer clips its first letter.
- Access (owner rule): paid only. A deck opens with an active plan that has workshops and includes the exam (Ази хэл
  Basic and Pro since 2026-11-19, and a retired Гадаад хэл plan until it ends; not free, not ЭЕШ, not Англи хэл, not the retired IELTS
  plan; `hasExamWorkshop`). Open during a timed sitting since 2026-12-15 ([exam-tools](./exam-tools.md)).
  The page (`/labs/words/[deck]`, inside the Workspace frame) and `POST /api/labs/words/[deck]/review` both check.
- Page: lesson list, reading toggle (ふりがな / Pinyin, kept per browser), today's cards and quiz (the Vocabulary page's own
  `StudyCard` and `Quiz`, given the deck words, a `reviewUrl` and lessons instead of decks), word rows with the example,
  its reading and Mongolian meaning, and browser speech in ja-JP / zh-CN. When typing a word in the quiz, its kana or pinyin
  (with or without tone marks) also counts.
- Progress: `LanguageDeckProgress` (migration `20261118120000_language_deck_progress`), one row per graded word, same Leitner
  fields as `VocabularyWord`. Word ids are the first 10 hex characters of sha1(term), so list edits keep progress. A review
  takes at most 60 grades, only words in that deck.
- Content: `node --env-file=.env.local scripts/build/build-language-decks.mjs --draft` drafts missing lessons with DeepSeek (reading,
  Mongolian meaning, example, example reading and meaning) into `MockExmps/decks/<deck>.json` (offline, for teacher review;
  edits there survive re-runs); the plain run validates and writes `assets/language-decks/` (private, traced by
  `next.config.ts`). `MockExmps/decks/check_readings.py` compares readings with pykakasi / pypinyin: on 2026-11-18 all 69
  differences were the dictionaries' (other readings of a kanji, neutral tones, tone sandhi). Meanings and examples are
  drafts awaiting teacher review. The page no longer says so (owner request, 2026-11-26); the kanji and character tabs keep
  their one-line hints without the draft clause.
- Romaji (JLPT decks, 2026-11-18): a second toggle, off by default, kept per browser. Word romaji comes from the kana
  (`src/modules/language-decks/romaji.ts`, Hepburn: gakkou, kin'en, matcha); example romaji is drafted by DeepSeek and kept
  only when it is within 0.85 similarity of the kana's own romaji. Typed answers also accept si/ti/tu/hu/zi, nn and so on.
  `MockExmps/decks/check_example_readings.py` (pykakasi) flags example readings that drift; on 2026-11-18 it found and fixed
  ガスの火 (read がすのがす) and 九時 (read きゅうじ); the other 42 flags were pykakasi's own misreadings.

### Kana workshop (`/labs/kana`, JLPT tab, 2026-11-18)

- Owner pick "Chart first": script tabs ひらがな / カタカナ, a Romaji toggle (on by default) and Шалгалт өгөх, then the
  chart in three sections (Үндсэн 46, Дауны тэмдэг 25, Нийлмэл 33 = 104 per script). Clicking a kana plays it; each cell
  has a mastery bar.
- Test (owner request 2026-11-18, "simple, all letters, mix with katakana"; replaced row chips, cards, the quiz maker and
  the look-alike round; setup in a modal, owner: "just make modal", using the Vocabulary `Modal`): pick ひらがな / カタカナ / Хоёулаа, any of the three sections, and 10 / 20 / 50 / Бүгд questions.
  One question kind only: a kana and four romaji (same row first, distinct texts, so お/を never show "o" twice). A right
  answer moves on by itself, a wrong one shows the answer and Дараах; keys 1–4 and Enter. Results: score, %, time, the
  missed letters, Алдсанаа давтах / Дахин / Буцах. One grade per letter goes to its own chart's review route.
  Engine `kana-test.ts`, screen `kana-quiz.tsx`. The `kana` domain of `drill.ts` is no longer used by any page.
- Data: `scripts/build/language-decks/kana.mjs` (rows, look-alikes), built without AI into `assets/language-decks/kana-*.json`.
  Each row is a lesson; a kana's romaji is its meaning, so the shared cards and quiz ask kana ↔ romaji. Typing romaji accepts
  other spellings (`meaningAnswers`); typing the kana from its romaji needs the kana.
- The two charts are decks `kana-hiragana` / `kana-katakana` (kind `kana`): same access, progress table and review route as
  the word decks, but no tile of their own and not openable at `/labs/words/`.

### Pinyin & tones workshop (`/labs/pinyin`, HSK tab, 2026-11-18)

- Same layout: tone drill bar, then sections Аялгуу (four tones and neutral, contour drawing, 妈麻马骂吗, sandhi rules for
  3+3, 不, 一) and the initials × finals chart in four groups (a·o·e, i, u, ü), 405 syllables. A cell plays one common
  character with that reading (browser voices read characters, not pinyin).
- Data: `uv run --with pypinyin python MockExmps/decks/build_pinyin.py [--draft]` writes `MockExmps/decks/pinyin.json`:
  syllables that some character is read as (pypinyin), minus eight rare ones; example characters drafted by DeepSeek and kept
  only when pypinyin confirms the reading; drill words = the HSK 1/2 deck words split one syllable per character (erhua words
  skipped; 477 since 2026-11-19, without the ten words that have only neutral syllables, such as 的, 们, 吗, which gave
  the drill a one-choice question). `build-language-decks.mjs` publishes `pinyin-chart.json` and deck `hsk-tones` (kind `tones`).
- Drill: 10 or 20 words from HSK 1 and/or 2, due and weak first; the word plays, the student picks its tones from four
  choices (one or two syllables' tones changed; neutral stays neutral). Without a Chinese voice the word is shown and the
  drill still works. Results save through the same review route.
- Checks: `tests/language-decks.test.mjs`, browser group `decks` (`tests/language_decks_smoke.py`).
### Workshop quiz and deck page redesign (2026-11-18)

- Owner: "a quiz maker like Duolingo" for the word decks, layout left to us (Kana now has its own plain test, above). `drill.ts` (pure engine) builds the
  exercises; `drill-session.tsx` has the maker (groups, exercise kinds, 5/10/20/30/50/Бүгд questions (0 = every word), Ухаалаг/Шинэ/Сул/Бүгд, kept per
  browser), one exercise per screen with Шалгах/Алгасах, a green/red answer bar, missed exercises asked again once at the end,
  keys 1–9 and Enter, and a result screen (points, accuracy, time, best streak, words to review). One grade per item
  (missed anywhere = again) goes through the deck review route; no new table.
- Kinds: meaning, word, listening (only with a voice), pairs (after every fifth), typing (lenient: case, spaces, tone marks;
  v = ü; romaji spellings), building the reading from kana tiles (JLPT) or the word from characters (HSK), sentence gap
  (example holds the word once), and tones (Pinyin drill, which now runs on the same quiz).
- Deck page: progress hero (ring, stats, Өнөөдрийн давталт = 10 smart questions, Quiz үүсгэх), a lesson path with progress
  rings, and the lesson as word cards, a Карт tab (StudyCard) and previous/next. An open card keeps its grid place; its
  example opens as a full-width panel (`#deck-word-example`) after the last card of its row, with a pointer under the card
  (the column count is measured from the grid). Spanning the card across the row had left earlier cards alone on theirs. The shared
  Vocabulary quiz is no longer used here. Old layout and a restore script: `artifacts/design-backups/design-backup-2026-11-18/`.
- Widths: the deck page fills the Workspace content area up to 1440 px (`.page.page` in `deck-page.module.css`); the Kana,
  Hangul and Pinyin pages go to 1120 px (`decks.module.css`). Both use a doubled class because the shared `.wsp-page` cap
  (1000 px) otherwise wins, which had left the word cards about 600 px beside the lesson path on every desktop.

- Shared page gate: `src/modules/language-decks/gate.tsx` (plan, then timed sitting) for the deck, Kana and Pinyin pages.
- Next (owner, 2026-11-18): Reading Lab for JLPT/HSK in the same tabs. TOPIK after TOEFL (TOPIK tab done, below).

### TOPIK tab: Hangul workshop and word decks (2026-11-18)

- Tab TOPIK (`?exam=topik`) with three tiles: Хангыль (`/labs/hangul`) and decks TOPIK Ⅰ / TOPIK Ⅱ (`/labs/words/topik-1|2`).
  Same plan rule, gate, progress table, review route, deck page and quiz maker as JLPT/HSK; voice ko-KR; reading toggle
  "Romanization". A typed answer counts in Hangul or romanization; tiles build the word from its syllables.
- Hangul (`hangul-client.tsx`, deck `hangul`, kind `hangul`): sections Үсэг (vowels, consonants, with notes), Үеийн хүснэгт
  (21 rows, 208 syllables: basic and compound vowels, 13 consonant rows, 5 tense rows, 7 final sounds) and Патчим ба дүрэм
  (seven final sounds, linking, nasalization, ㄹ, aspiration, palatalization, each with words to play). Шалгалт өгөх opens
  the Kana test in a modal: parts Эгшиг / Гийгүүлэгч / Давхар / Патчим and 10 / 20 / 50 / Бүгд questions.
- Romanization: `src/modules/language-decks/hangul.ts` writes Revised Romanization letters after the sound changes inside a
  word (입학 → ipak, 같이 → gachi), no tensification. Where the rules miss the dictionary pronunciation, a draft word gives a
  respelling `sounds` (닭고기 → dakgogi, 맛없다 → madeopda, ㄴ-insertion 금융 → geumnyung, 집안일 → jibannil), also applied to
  its example. The dictionary pronunciation in Hangul shows in brackets where it differs from the spelling ([직짱]).
- Decks: drafts in `MockExmps/decks/topik-1.json` and `topik-2.json`, built with `node scripts/build/build-topik-decks.mjs` (no
  AI; also writes `hangul.json`). TOPIK publishes no word list, so both are author-selected by topic (written by Claude
  subagents): TOPIK Ⅰ 513 words in 18 lessons (levels 1–2), TOPIK Ⅱ 513 in 18 (levels 3–4, the last three lessons essay and
  lecture words), no word in both. The builder lists pronunciations that differ from its rules for review; on 2026-11-18 all
  six were dictionary forms (흰색 [힌색], 댓글 [대끌], plus the four respelled). Mongolian meanings and examples await a
  Korean teacher's review; the page says so.
- Checks: `tests/topik.test.mjs` (tab, Hangul chart and test, deck romanization, quiz answers). The browser smokes open the
  locked Hangul page and the TOPIK Workshop tests, not the TOPIK deck pages; those were checked by hand on a dev server
  (2026-11-18: tiles, deck page, signed-out redirects, review API 401) and in the 2026-12-08 page walk (below).

### Line breaks on phones (2026-12-08, Claude Code)

- At 390 px the deck cards split words badly: Korean inside a word (안녕히 가세 / 요), Japanese with one kana left on its
  own line (ごめんなさ / い). Now `:lang(ko)` wraps only between words site-wide (`word-break: keep-all` with
  `overflow-wrap: anywhere`, so a word wider than its box still wraps and nothing grows wider; `globals.css`), and the
  card term, the quiz prompt and quiz options split into even lines (`text-wrap: balance`: ごめん / なさい, 안녕히 / 가세요).
  At 320 px a five-syllable word at 24 px is still wider than its card and breaks inside, as before. Pinned in
  `tests/language-decks.test.mjs`.
- Same review: the eight decks, the Kana/Hangul charts (208 + 208 romanizations against independent Hepburn and Revised
  Romanization tables), the Pinyin chart (405 cells) and the tone drill (477 words, every tone against the HSK decks)
  were scanned by script with nothing to fix. Words in two decks of one exam: only 点 (HSK 1 o'clock, HSK 2 to order),
  one id in both; progress is kept per deck, so that is harmless.

### Deck and letter-lesson review and fixes (2026-12-10, Claude Code)

Owner: "review workshop word decks and vowel lessons", then "Yes, fix and commit".

- **Quiz engine, proven and fixed (`drill.ts` `distractors`)**: wrong options were deduplicated by the shown text only, so
  «Үг сонгох» could offer a second word with the same Mongolian meaning and «Сонсох» a second word with the same sound;
  picking it was marked wrong. Seen on 3001 before the fix: «хүйтэн» with 寒い and 冷たい (N5 lesson 13); 他 spoken with 他
  and 它 offered (HSK 1 lesson 1). Simulated with the real engine (every word asked 300 times per kind): N5 机/テーブル,
  寒い/冷たい, 一回/一度; N4 贈り物/プレゼント, なるべく/できるだけ; HSK 1 eleven pairs (二/两, 日/天, 这儿/这里, 汉语/中文 …), 7–20%
  of the asks for those words; same sound: HSK 1 他/她/它 and 他们/她们/它们 (about one ask in five), HSK 2 得/地, N5 暑い/熱い,
  一回/一階, N4 尋ねる/訪ねる, 亡くなる/無くなる. Now a candidate that answers the prompt as well as the item is never a wrong
  option: same meaning for «Үг сонгох» and the sentence gap, same sound for «Сонсох» (reading, or the romaji of a kana, so
  じ and ぢ count as one). Pinned in `tests/language-decks.test.mjs` (six decks, three kinds, eight seeded rounds; it fails
  without the rule).
- **Content fixed, 63 fields** in `MockExmps/decks/` (drafts) and rebuilt into `assets/language-decks/` with the plain
  builders (a rebuild before the edits changed nothing). The rows were found by a second model reading every row; each quote
  was checked against the deck. They are still drafts for a teacher.
  - Readings: N5 医者 example (は was missing), N4 書類 example (stray い).
  - Words that were not Mongolian or mistyped: N5 熱い «ыстық» (Kazakh; now «халуун (юм, хоол)», 暑い «халуун (цаг агаар)»),
    三 «Гуравн», ビール «пиво» → «шар айраг»; N4 信じる «яриад»; HSK 2 睛 «нүдний цэцэг» → «цөцгий».
  - «дуртай» with the dative, eight rows (N5 音楽, スポーツ, 寿司, アイスクリーム, いちご, どんな; N4 特に, 例えば).
  - Meanings: N4 遊園地 (was «цэнгэлдэх хүрээлэн», a stadium), 押し入れ (was «худгийн шүүгээ»), 確か, サンダル (was «сандал»),
    畳, 遠慮, 珍しい, 揺れる; N5 よろしく, 並ぶ, 狭い; HSK 1 饺子 «банш» and 包子 «бууз» (were swapped; also in the tone
    drill and the 饺 character), 呢.
  - Translations brought back to their sentence: N5 ポスト, 砂糖, 塩; N4 殆ど, 沸く, 最後, 発音, 断る; HSK 1 电话, 穿; HSK 2 出国,
    虽然; TOPIK Ⅰ 설날 (떡국 «будааны бялуутай шөл»).
  - N5 時 (とき) had the 何時 (なんじ) sentence; now 暇な時、本を読みます。
  - Reader claims rejected as correct Mongolian or a deck convention: HSK 2 姓 «овог хэн бэ», TOPIK Ⅰ «бал», TOPIK Ⅱ
    주장하다 «зүтгэх» and 침착하다 «хуумгай», kanji 夕 without セキ (何 and 川 also list no rare on reading).
  - TOPIK Ⅱ, both kanji decks, the pinyin and every romanization column: nothing found.
- **Letter lessons, not changed**: data clean by script again (208 Hangul readings against Revised Romanization, 104 + 104
  kana against Hepburn, 405 pinyin cells with an example each, tone rules read). One open point for a Korean teacher: the
  Hangul vowel hints follow the Russian values (ㅜ «у», ㅠ «ю»); for a Mongolian reader «у» is [ʊ] and ㅜ [u] is nearer «ү»
  (Mongolian writes 서울 as «Сөүл»). Not proven, left as it is.
- **Pages** (3001, a QA account with the three plans, 1280 and 390 px): Kana, Pinyin, Hangul, five deck pages: no console
  error, no sideways scroll; 21 vowel cards with their hints; the vowel test offers Эгшиг 21.
- **English decks** (1,500 + 1,500): no empty field, repeated word, Latin in the Mongolian or word inside its own
  definition; they have no quiz. Their meanings were not read row by row.
- Checks: `npm run check -- decks` passed after the fixes.
