# JLPT Workshop tests: authoring brief

Twenty original tests for the JLPT Workshop (owner request 2026-12-01: "real, harder JLPT reading and listening tests"):
per level (N5, N4) five 文法・読解 papers (`r_n5_01.py` … `r_n4_05.py`) and five 聴解 papers (`l_n5_01.py` …
`l_n4_05.py`). Each file defines one `TEST`. `r_n5_01.py` and `l_n5_01.py` are the worked examples: copy their shape.

Build and validate after every file: `python -B MockExmps/jlpt-workshop-tests/_source/build.py` (must end without `ERROR`).
The keyed paper it writes (`MockExmps/jlpt-workshop-tests/<id>.md`) is what a reviewer reads: read yours once, whole.

## Blueprint (the real papers since December 2020)

| | N5 | N4 |
| --- | --- | --- |
| 文法・読解 | 22 questions, 40 min | 29 questions, 55 min |
| `grammar` 問題1 文の文法1 | 9 | 13 |
| `order` 問題2 文の文法2 (★) | 4 | 4 |
| `text` 問題3 文章の文法 (one text, 【1】–【4】) | 4 | 4 |
| `short` 問題4 短文 (one question per text) | 2 texts | 3 texts |
| `medium` 問題5 中文 (one text) | 2 | 3 |
| `info` 問題6 情報検索 (one notice) | 1 | 2 |
| 聴解 | 24 questions | 28 questions |
| `task` 問題1 課題理解 | 7 | 8 |
| `points` 問題2 ポイント理解 | 6 | 7 |
| `utterance` 問題3 発話表現 (three spoken choices) | 5 | 5 |
| `quick` 問題4 即時応答 (three spoken choices) | 6 | 8 |

## Row format

One row per line, fields split by the ASCII bar `|`. **The first choice is the correct one** (the build shuffles and
balances the key). **The last field is the explanation in Mongolian** (Cyrillic, one or two sentences: why the key is
right and, where a distractor tempts, why it is wrong; Japanese words may be quoted in it). Never use `|` inside a
field. Helpers (`parts.py`):

- `choices('''stem|correct|wrong|wrong|wrong|тайлбар''')`: grammar stems have exactly one `（　）` (full-width
  brackets around one full-width space).
- `order('''prefix|chunk1/chunk2/chunk3/chunk4|suffix|тайлбар''')`: chunks in the correct order; ★ is always the
  third chunk. Only one order may be grammatical. prefix or suffix may be empty.
- `passage('''text''', '''rows as in choices''')`: for `text` the stems are exactly `【1】` … `【4】` in order and the
  text contains each. Line breaks in a text are kept (use them in notices, tables, messages).
- `talks('''situation|question|dialogue|correct|wrong|wrong|wrong|тайлбар''')`: the narrator reads situation +
  question, then the dialogue, then the question again. The dialogue is one line of tagged turns: `女：…男：…`
  (a second speaker of the same sex: `女２：`, `男２：`). A monologue has one tag.
- `says('''situation|男 or 女|correct|wrong|wrong|тайлбар''')`: the situation is printed (it replaces the picture)
  and read by the narrator, who adds 「なんと いいますか。」 itself: do not write that sentence.
- `replies('''女：line|correct|wrong|wrong|тайлбар''')`: the other sex reads the three replies.
- `theme='…'`: one Mongolian line naming the paper's topics (shown on the test's card).
- `readings={'予約': 'よやく'}` (optional): every such word in the file gets that reading printed after it.

## Script and kanji rules (the build enforces the first two)

1. **Kanji.** N5 files may print only the N5 kanji list bare, N4 files the N5 + N4 lists
   (`assets/language-decks/jlpt-kanji-n5.json`, `-n4.json`). Any other kanji carries its reading right after the
   kanji run: `予約（よやく）`, `受（う）け取（と）る`, never `疲れて（つかれて）`. Use `readings=` for repeated words.
   N5: write mostly in kana with a space between phrases (分かち書き), as the real N5 paper does, and use common N5
   kanji with restraint (日, 月, 時, 分, 円, 人, 学校, 先生, 行, 来, 見, 食, 飲, 読, 書, 聞, 話, 買, 大, 小, 新, 古,
   高, 安 …). N4: normal writing without spaces, N4 kanji, readings on everything above N4.
2. **Numbers and speech.** Write numbers as full-width digits with their counter (`９時１０分`, `４８０円`, `２千円`,
   `３つ`, `２人`, `１０本`, `３階`, `５月９日`, `１週間`). The build turns them into kana for the voice (`speech.py`:
   よじ, じゅっぷん, さんびゃくえん, ついたち, ふたり, いっぽん …), so never spell a number in kana yourself in a
   script. Where the automatic reading would be wrong, give the voice its own text with `{display=speech}`:
   `{１日=いちにち}` (one day, not the 1st), `{７時=ななじ}`, a counter `speech.py` does not list, a name with an
   unusual reading. A kanji word with a printed reading is spoken from the reading. Check your numbers with
   `python -B -c "import build; print(build.spoken('…'))"` when unsure.
3. No real brand, company, celebrity or copyrighted text. Invented shop, school and town names. People: common family
   names with さん; foreign learners' names in katakana (リー, アン, マリア, ジョン …).
4. Dates must be consistent: when a text gives both a date and a weekday, every pair in that text must fit one
   calendar (state the month; check with a calendar of 2027).
5. Nothing may repeat one of the site's mocks or another test (the build checks exact repeats; `--near` warns on
   close ones). Each test gets its own topics; read `MockExmps/jlpt-workshop-tests/TOPICS.md` and keep to your rows.

## Level and difficulty: "like the real test, a little harder than the mocks"

Stay inside the level's grammar and vocabulary (N5 ≈ みんなの日本語 1–25, N4 ≈ 26–50); harder means better
distractors and more to process, **not** higher-level language.

- **Grammar (問題1).** Spread across the level's syllabus; no two items in a test on the same point. Distractors are
  real forms a learner confuses (に/で/を, は/が, 〜て/〜た/〜ない forms, あげる/くれる/もらう, 〜ている/〜てある,
  conditionals, potential/passive/causative at N4, そうだ/ようだ/らしい at N4). Include two short two-line dialogues
  (A:/B: as `Ａ「…」Ｂ「…（　）…」`). Exactly one choice may be acceptable Japanese in the blank.
- **Order (問題2).** Sentences of 12–20 words where particles and a noun-modifying clause force one order.
- **Text grammar (問題3).** A 150–220 (N5) / 250–350 (N4) character text (a student's composition, diary, letter);
  blanks test connectives, tense/aspect, particles and sentence endings that need the context, not only the sentence.
- **Short texts (問題4).** N5 ≈ 80–120 characters, N4 ≈ 120–200: a message, memo, notice, e-mail. The question needs
  two facts combined or a condition applied ("what will X do now?"), never a word match.
- **Medium text (問題5).** N5 ≈ 250–300 characters, N4 ≈ 450–550: a personal essay with a small turn. Ask for a
  reason, what 「それ」/「そう」 refers to, an underlined phrase's meaning (mark it with 【…】 in the text and stem),
  what the writer thinks.
- **Information retrieval (問題6).** A realistic notice, timetable, price list or class schedule with 4–6 options
  and conditions (age, day, time, price, membership); the question gives a person's situation and needs two or three
  conditions applied, with a calculation in at least half of the tests.
- **課題理解 (問題1).** 5–8 turns (N5) / 7–10 turns (N4). The speakers consider and reject two or three options
  before the answer; the decision often changes in the last turns. Every wrong choice is mentioned in the dialogue.
  Question: what will the person do (first / next), bring, buy, where/when.
- **ポイント理解 (問題2).** 5–8 / 7–10 turns. The question asks for a reason, time, person, feeling or detail; the
  dialogue contains at least two facts of the asked kind (a corrected time, someone else's reason). N4: two of the
  seven are monologues (a teacher's announcement, a recorded message, a guide).
- **発話表現 (問題3).** Everyday situations (shop, school, office, visit, street). The three choices are all
  grammatical and near in form (giving/receiving direction, offering vs asking, ましょうか vs てください vs
  てもいいですか), so only one fits who does what.
- **即時応答 (問題4).** A short utterance: question, request, invitation, offer, greeting, news, apology, complaint.
  Distractors echo a word of the prompt or answer a different question word; at N4 include indirect ones
  (「これ、コピーしておいてくれない？」) and casual style in half of them.
- **Choices.** Similar length and form within an item; the key must not be the longest (or shortest) choice more
  often than chance (the build fails a test where one length rank holds over 42 % of keys). Printed choices of
  listening 問題1–2 are short (a noun phrase or one clause).
- Natural speech in dialogues: あのう, ええと, そうですね, そうですか, じゃあ, あ、そうだ; contractions fit the
  level (N4 casual between friends: 〜てる, 〜なきゃ, 〜んだ). Vary places and relationships (friends, family,
  teacher–student, clerk–customer, colleagues, neighbours, doctor–patient, station staff).
- One correct answer only. After writing a file, solve it again from the printed paper as a candidate would and
  check every key and every explanation.
