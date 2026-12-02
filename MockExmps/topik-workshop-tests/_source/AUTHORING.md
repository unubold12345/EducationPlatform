# TOPIK Workshop tests: authoring brief

Twenty original papers for the TOPIK Workshop: per level (TOPIK Ⅰ, TOPIK Ⅱ) five 듣기 and five 읽기 papers. Each has
every task type of the paper-based TOPIK, in the paper's order, at about half its length. They must be **harder than
the mocks** (`MockExmps/topik-mocks`): closer distractors, answers that need the whole text, small inferences. Content is new.

- Do **not** reproduce or closely paraphrase any real TOPIK item, script or text you remember (copyright), and do not
  reuse the mocks' sentences (the build compares every sentence with the mocks and the other papers).
- One file per paper: `l_1_01.py` (듣기, TOPIK Ⅰ, Test 01) … `r_2_05.py` (읽기, TOPIK Ⅱ, Test 05).
- Check a file from the repository root with
  `PYTHONIOENCODING=utf-8 python -B MockExmps/topik-workshop-tests/_source/build.py --only l_1_01` until it prints `Built`
  (`no recording` warnings are expected). Save early, build often. Do not edit `build.py`; report a builder problem.

## File

```python
"""TOPIK Ⅰ 듣기 Test 01 (author, date). Format: AUTHORING.md. The right answer is always first."""

TEST = {
    'skill': 'listening', 'level': 1, 'number': 1,
    'summary': 'Монгол хэлээр сэдвүүд: гэр бүл, дэлгүүр, цаг товлох, …',
    'sets': [ … ],
}
```

`sets` holds one entry per recording or text, in question order. A paired block (one recording or text, two questions)
is **one** set with two questions; every other question is its own set.

```python
# listening: a script of (speaker, text) turns; speaker is '남자' or '여자'
{'script': [('남자', '주말에 뭐 했어요?'), ('여자', '언니하고 같이 산에 갔어요.')],
 'q': [{'options': ['right answer', 'wrong', 'wrong', 'wrong'], 'why': 'Монгол тайлбар'}]},
# pictures (scene name, English alt text), the right one first
{'script': [...], 'q': [{'pictures': [('cooking', 'A person cooking in a kitchen'), ('eating', '…'), ('washing', '…'), ('sleeping', '…')], 'why': '…'}]},
# graphs (TOPIK Ⅱ 듣기 2): four charts, the right one first
{'script': [('여자', '…')], 'q': [{'charts': [chart, chart, chart, chart], 'why': '…'}]},
# reading: a passage, a doc or a chart (or two of them)
{'passage': '날씨가 덥습니다. (    )을 엽니다.', 'q': [{'options': ['창문', '가방', '냉장고', '책'], 'why': '…'}]},
{'doc': {'kind': 'notice', 'title': '…', 'lines': ['…', '항목 | 내용'], 'footer': '…'}, 'q': [{...}]},
# a paired set: two questions; `prompt` only where the list below shows a pattern
{'passage': '… ( ㉠ ) …', 'q': [{'options': [...], 'why': '…'}, {'options': [...], 'why': '…'}]},
# insertion: the places ( ㉠ ) ( ㉡ ) ( ㉢ ) ( ㉣ ) are in the passage; give the sentence and the right place
{'passage': '… ( ㉠ ) … ( ㉡ ) … ( ㉢ ) … ( ㉣ ) …', 'q': [{'sentence': '…', 'insert': '㉢', 'why': '…'}]},
```

- **The right answer is always the first** of `options`, `pictures` or `charts`. The build shuffles the four and
  gives the key each of ①–④ in turn. So never write an option that refers to another's place.
- `why` is the Mongolian (Cyrillic) explanation, 1–3 sentences: quote the Korean evidence, say why the key is right
  and, briefly, why the strongest distractor is wrong. Do not name option numbers (they are shuffled).
- `prompt` is the printed question line of a paired question. Where the list below gives the exact line, leave it
  out. Where it gives a pattern (남자/여자, 이유, a name), write the line.
- Strings: use single quotes for the Python string and Korean quotation marks inside (‘ ’ “ ”), or double-quote the
  Python string. `\n` is a paragraph or line break.

## Rules for every paper

- Natural standard Korean, correctly spelled and spaced (표준어, 한글 맞춤법, 띄어쓰기).
- Exactly one defensible answer. Distractors reuse words that are heard or read and are wrong on a careful reading;
  none is wrong only because it is absurd. The four options share one form and a similar length.
- The right answer must not be the only longest option in more than about a quarter of a paper's questions (the build
  fails above 45% and warns above 36%; the same for the shortest). Vary which option is long.
- Do not let the key repeat the text's words while the distractors paraphrase: paraphrase the key too.
- Difficulty rises with the question number. A test's situations are varied (no two sets on the same topic) and
  differ from the other tests of the level: every test has its own theme list in `summary`.
- Names: 민수, 수미, 유나, 지훈, 마이클, 왕웨이, 김 선생님, 박 과장님 and the like; do not lean on one name.

### Listening scripts

- Write every number as it is spoken, in Hangul (세 시 반, 오천 원, 이십 퍼센트, 이천이십육 년). No digits, no Latin
  letters, no brackets: the build rejects them. Use 해요체 in dialogues, 합니다체 in announcements, news and lectures.
- No printed option may contain a whole spoken turn of 12 or more characters.
- A one-speaker recording uses one speaker for every turn (write it as one turn).
- Each turn is recorded sentence by sentence, so write full sentences with normal punctuation; avoid "…" and
  sentences of one or two syllables on their own (예. 네.); join them: `네, 맞아요.`
- The narrator reads the instruction and the question numbers; do not write them.

### Pictures

Picture choices are `(scene, 'English alt text')` with a scene from this list (plain drawings without words):

apple basketball bird birthday book bread building buns bus bus_stop cat chair cinema classroom clock cloudy coffee
cold computer cooking dancing doctor doctor_scene dog door driving dumplings eating eggs exam fish flowers football
fruit getting_up gift grandparents handshake headphones home home_tv hospital hotel kids_playing laughing medicine
milk mobile mom_reading money newspaper noodles office painting pencil phone phone_call plane plane_scene rain
reading restaurant restaurant_scene rice running school_scene schoolbag shirt shop shop_scene shopping_bags siblings
sick singing sleeping snow station_scene student subway sun_hot swimming table table_chairs taxi taxi_scene tea
teacher tickets train train_station travel trousers tv vegetables waiter walking washing watch water watermelon
writing

To see one: `python -B -c "import sys; sys.path[:0]=['MockExmps/hsk-mocks/_source','MockExmps/hsk2-legacy/_source','MockExmps/hsk1-legacy/_source']; import scenes3; open('x.svg','w',encoding='utf-8').write(scenes3.render('waiter'))"`
(write it to your scratch folder, not the repository). Use a scene only for what it plainly shows; the alt text says
only what the drawing shows. The four pictures of a question are four different scenes and only one fits. Because
the drawings are fixed scenes, make the dialogue do the work: it mentions two or three of the pictured things (what
someone did before, wanted to do, will do later) and only a careful listener knows which is asked. Decide which
moment the picture shows from the instruction (the picture that fits the dialogue: what is happening or decided).

### Charts and docs

- Chart: `{'type': 'bar' | 'hbar' | 'line' | 'pie' | 'table', 'title': '한국어 제목', 'unit': '%', 'labels': ['20대', '30대'],
  'series': [{'name': '2016년', 'values': [12, 30]}], 'note': '조사 대상: 성인 남녀 1,000명'}`. Two series at most; numbers
  only in `values`; a `%` pie adds up to 100. For 듣기 Ⅱ 2 the four charts share title, labels and type or differ in
  type in pairs (two bars about ranking, two lines about change), and only one matches every number heard.
- Doc: `{'kind': 'notice|ticket|memo|message|email|ad|menu|schedule|poster|receipt|card|sign', 'title': '…',
  'lines': ['…', '항목 | 내용'], 'footer': '…'}`. A line with ` | ` becomes a table row. Email and message may add
  `'from'`, `'to'`. Docs may print digits (dates, prices, times).

## TOPIK Ⅰ 듣기 (20 questions, 18 sets; every recording is read twice)

| No. | Block | What to write |
| --- | --- | --- |
| 1–3 | 물음에 맞는 대답 | One line, a question from one speaker; options are the other's reply. 1: yes/no question (two options begin `네,`, two `아니요,`). 2–3: 누가/언제/어디/뭐/어떻게/얼마/몇/왜 questions; distractors answer a different question word. |
| 4–5 | 이어지는 말 | One formulaic line (greeting, thanks, apology, phone, request, offer); options are set replies. |
| 6–8 | 여기는 어디입니까 | Two turns; options are single place nouns. Do not say the place or its obvious object (no 책 for 서점); hint through what people do there. |
| 9–10 | 무엇에 대해 | Two turns; options are single topic nouns (날씨, 취미, 계획, 교통, 주말, 값, 맛 …); two options must be near (가족/친척, 날짜/요일). |
| 11–12 | 알맞은 그림 | Two to four turns; `pictures`. |
| 13–15 | 대화 내용과 같은 것 | Four to six turns; options `남자는/여자는 …ㅂ니다/습니다.` |
| 16 | 여자의 중심 생각 | Four to six turns; options state an opinion (`…는 것이 좋습니다.`, `…아야/어야 합니다.`). |
| 17–18 | pair, one speaker | An announcement, guide or message of 6–9 sentences. 17 `prompt`: `여자가 왜 이 이야기를 하고 있는지 고르십시오.` (or 남자가); options `…(으)려고`. 18: 들은 내용과 같은 것. |
| 19–20 | pair, dialogue | An interview or conversation of 6–10 turns. 19 `prompt`: `남자가 … 이유를 고르십시오.` (남자가/여자가, ends `이유를 고르십시오.`); the reason is said, not guessed, but not in the option's words. 20: 들은 내용과 같은 것. |

Vocabulary and grammar of levels 1–2 (daily life; -아요/어요, -ㅂ니다, -고, -아서/어서, -(으)면, -(으)려고, -지만, -는데,
-(으)ㄹ 거예요, -고 싶다, -아/어 보다, -(으)ㄴ 적이 있다, -기 전에, -(으)ㄴ 후에, -아/어야 하다, -(으)ㄹ 수 있다). Harder than the mocks
through content, not through rare words: two times or prices of which one is right, a plan that changes, who did what.

## TOPIK Ⅰ 읽기 (25 questions, 20 sets; 40 minutes)

| No. | Block | What to write |
| --- | --- | --- |
| 1–2 | 무엇에 대한 이야기 | Two short sentences; options single nouns. The topic word is not in the text. |
| 3–7 | (    ) | One or two sentences with `(    )` (four spaces). 3 a particle, 4 a noun, 5 an adverb, 6 an adjective, 7 a verb (options in one form). When a particle follows the blank (`(    )을`), every option must take it. |
| 8–9 | 맞지 않는 것 | `doc` (notice, ad, ticket, menu, schedule, message). Three options match the doc, one does not: **the one that does not match is the answer, so it goes first**. |
| 10–11 | 내용과 같은 것 | `passage` of 2–3 sentences in the first person. |
| 12–13 | 중심 생각 | `passage` of 2–3 sentences; options say what the writer thinks or wants. |
| 14–15 | pair | `passage` 150–250 characters with `( ㉠ )`. 14: the phrase for ㉠ (a connective or a verb phrase). 15: 이 글의 내용과 같은 것. |
| 16–17 | pair | `passage` with `( ㉠ )`. 16: ㉠. 17: 무엇에 대한 이야기인지 (options: noun phrases such as `한국의 이사 문화`). |
| 18–19 | 순서 | `passage` of four lines `(가) …\n(나) …\n(다) …\n(라) …` (shuffled); options like `(나)-(가)-(라)-(다)`; the four options start with only two different first sentences. |
| 20–21 | pair | `passage` 200–300 characters with `( ㉠ )` `( ㉡ )` `( ㉢ )` `( ㉣ )`. 20: `sentence` + `insert`. 21: 이 글의 내용과 같은 것. |
| 22–23 | pair | `doc` (an email, message or notice of 5–8 lines). 22: 왜 이 글을 썼는지 (options `…(으)려고`). 23: 이 글의 내용과 같은 것. |
| 24–25 | pair | `passage` 250–330 characters with `( ㉠ )`. 24: ㉠. 25: 이 글의 내용으로 알 수 있는 것 (an inference). |

## TOPIK Ⅱ 듣기 (25 questions, 19 sets; 1–10 are read once, 11–25 twice)

| No. | Block | What to write |
| --- | --- | --- |
| 1 | 알맞은 그림 | A dialogue of 2–3 turns; `pictures`. |
| 2 | 알맞은 그래프 | One speaker (news) reports a survey or statistics in 3–4 sentences; `charts`. |
| 3–5 | 이어질 수 있는 말 | Three turns; the options are the next line (by the speaker who did not speak last). |
| 6–7 | 여자가 이어서 할 행동 | Four turns; options are actions in plain form (`서류를 복사한다.`). Several actions are mentioned; one comes next. |
| 8–10 | 들은 내용과 같은 것 | 8 a dialogue of 4–6 turns, 9 an announcement (one speaker), 10 news (one speaker). |
| 11–13 | 남자의 중심 생각 | Four turns; the man's view is implied across his turns. |
| 14–15 | pair, dialogue | 6–8 turns. 14: 남자의 중심 생각. 15: 들은 내용으로 맞는 것. |
| 16–17 | pair, interview | 6–8 turns. 16 `prompt`: `남자가 누구인지 고르십시오.` (or 여자가); options `…는 사람` or professions, the job is not named. 17: 들은 내용으로 맞는 것. |
| 18–19 | pair, debate | 6–8 turns, 350–500 characters. 18: 남자의 중심 생각. 19: 남자의 태도 (options such as `상대방의 의견에 부분적으로 동의하고 있다.`, `근거를 들어 … 반박하고 있다.`). |
| 20–21 | pair, lecture | One speaker, 400–600 characters. 20: 무엇에 대한 내용인지. 21: 들은 내용으로 맞는 것. |
| 22–23 | pair, 대담 | Two speakers, 400–600 characters; it starts mid-discussion (`네, 방금 말씀하신 것처럼 …`). 22: 이 담화 앞의 내용. 23: 들은 내용과 같은 것. |
| 24–25 | pair, 강연 | One speaker, 450–700 characters, levels 5–6 (abstract vocabulary: 인식, 제도, 비판하다, 신중하다, 불가피하다). 24: 들은 내용과 같은 것. 25 `prompt`: `여자의 태도로 가장 알맞은 것을 고르십시오.` (or 남자의). |

Levels: 1–10 level 3, 11–17 level 4, 18–25 levels 5–6.

## TOPIK Ⅱ 읽기 (25 questions, 22 sets; 35 minutes)

| No. | Block | What to write |
| --- | --- | --- |
| 1–2 | (    ) 문법 | One sentence with `(    )`; options are four endings or connectives on the same stem. |
| 3–4 | 밑줄 친 부분과 비슷한 것 | One sentence with `【…】` around a grammar form; options are four near forms, one equivalent. |
| 5–6 | 무엇에 대한 글 | `doc` of kind `ad` or `poster`: short copy of one or two lines, no word that names the answer; options are noun phrases (`식당`, `건강 관리`, `안전 수칙`, `상품 안내` …). |
| 7–9 | 내용과 같은 것 | 7 a `doc` (notice), 8 a `chart`, 9 a `passage` (a news paragraph of 200–260 characters). |
| 10–11 | 순서 | Four lines `(가)`–`(라)`; options start with only two different first sentences. |
| 12–13 | (    ) 내용 | A paragraph of 200–300 characters with one longer phrase missing `(    )`. |
| 14–15 | pair | `passage` of 300–450 characters. 14: an idiom or set phrase for `(    )` (`발 벗고 나서다` …). 15: 위 글의 내용과 같은 것. |
| 16–17 | 신문 기사의 제목 | `passage` is one headline with a comma or ellipsis and an idiomatic turn (`…, 기대 이하`); options are four plain explanations. |
| 18–19 | 주제 | An argumentative paragraph of 250–350 characters; options are theses. |
| 20–21 | 문장이 들어갈 곳 | `passage` of 250–350 characters with `( ㉠ )`–`( ㉣ )`; `sentence` + `insert`. |
| 22–23 | pair, fiction | A passage of fiction with dialogue, 450–650 characters, with `【…】` around one phrase. 22 `prompt`: `밑줄 친 부분에 나타난 ‘민수’의 심정으로 가장 알맞은 것을 고르십시오.` (the character's name or ‘나’); options are feelings (`서운하다`, `당황스럽다`, `뿌듯하다` …). 23 `prompt`: `위 글의 내용과 같은 것을 고르십시오.` or `위 글의 내용으로 알 수 있는 것을 고르십시오.` |
| 24–25 | pair, editorial | An essay of 450–700 characters, levels 5–6, with `(    )`. 24: the missing content. 25: 필자의 태도 (options such as `…을 우려하고 있다.`, `…을 촉구하고 있다.`). |

Levels: 1–9 level 3, 10–17 level 4, 18–25 levels 5–6.

## Before you report

Solve your own paper from the keyed `MockExmps/topik-workshop-tests/topik-<skill>-<level>-<NN>.md` the build writes: is any
distractor also defensible, is any key findable without the text, does a number or name in the explanation match the
text? Read every script aloud in your head for naturalness. List the items you are least sure of.
