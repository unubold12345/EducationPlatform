# Authoring the HSK Workshop tests

One file per paper: `l_<level>_<NN>.py` (听力) or `r_<level>_<NN>.py` (阅读), level 1 or 2, NN 01–05. Each defines
`TEST`. Worked examples: `l_1_01.py`, `r_1_01.py`. Check your files only:

    PYTHONIOENCODING=utf-8 python -B MockExmps/hsk-workshop-tests/_source/build.py --near --only l_2_01,l_2_02

"no recording" warnings are expected. Every ERROR must be fixed in your source file; never edit `build.py`
(report a bug in it instead).

## Rules for every item

- Original items. Nothing copied from the HSK mocks (`assets/hsk/*.json`), another paper of this pack or a published
  paper; the build fails on a repeated sentence and warns on a close one (`--near`). Vary topics between papers.
- Words: only the HSK 3.0 list of the level (level 2 = levels 1 + 2), plus the names 王月 李月 小王 小李 小红 小明 小张
  老王 老李 王 李 张 北京 上海 中国. The build names every character outside the list; rewrite the sentence. A paper
  that truly needs another name lists it in `'names': ['…']`. Numbers are written in characters (三十五), never digits.
- Every Chinese text comes with its pinyin with tone marks, written as words (`Wǒ zài yīyuàn gōngzuò.`), tone
  sandhi of 一 and 不 written as spoken (yí ge, bú shì), neutral tones unmarked (péngyou), 儿 as r (nǎr, yìdiǎnr).
- The right answer is always FIRST in a choice list; the build shuffles. In a bank part each item names its own
  answer and the part adds one `spare` that fits no item.
- Harder than the mocks, as the owner asked: the answer needs the whole sentence or a small inference (a day after
  the one named, a price times a number, who of three people, a refused offer), and every wrong choice is heard or
  printed nearby or is a natural confusion. Still exactly one defensible answer: a blind solver without the key
  must get it. No item may be answerable from the choices alone, and the right choice must not be the only
  longest or shortest one in most items.
- Listening distractors: at least one wrong choice of a dialogue item is a word that is actually said.
- Explanations (`why`) are one short Mongolian sentence (Cyrillic) saying why the key is right.
- `summary`: a Mongolian line of the paper's topics.
- Picture choices are `(scene, 'English alt text')` with a scene from the list below. Alt text says only what the
  drawing shows. Pictures of one item or bank must be clearly different things; do not put two scenes in one bank
  that could both fit an item (rain and cloudy, eating and restaurant_scene, phone and mobile and phone_call).

## Parts

HSK 1 听力 (20): `L1` five `(word, pinyin, [3 pictures], why)`; `L2` five `(question, pinyin, [3 (reply, pinyin)],
why)`: a question is heard and the reply that fits it is chosen, as on the official sample (今天天气怎么样？ → 非常热);
the two wrong replies answer another question (a time for a place, 块 for 个) and share words with the right one, so the
choice needs the question; `L3` a bank
`{'items': [5 × (turns, picture, why)], 'spare': picture}`; `L4` five `(turns, (question, pinyin), [3 (text, pinyin)],
why)`. `turns` is a list of `('男' or '女', text, pinyin)`. HSK 1 `L4` is ONE turn (one speaker's statement, then 问：…
about 他 or 她 to match the speaker), as on the official sample; the build refuses a dialogue there.

HSK 2 听力 (25): `L1` five `(sentence, pinyin, [3 pictures], why)`; `L2a` and `L2b` each a picture bank as L3 above
(five dialogues and a spare; different scenes in the two banks); `L3` ten dialogue-and-question items as L4 above,
two to four turns each.

HSK 1 阅读 (20): `R1` bank `{'items': [5 × (sentence, pinyin, picture, why)], 'spare': picture}`; `R2` bank of
answers `{'items': [5 × (question, pinyin, (answer, pinyin), why)], 'spare': (answer, pinyin)}`; `R3` bank of words
`{'items': [5 × (sentence with （　）, pinyin with (  ), (word, pinyin), why)], 'spare': (word, pinyin)}`; `R4` five
`(text, pinyin, question, pinyin, [3 (text, pinyin)], why)`, texts of two or three sentences.

HSK 2 阅读 (25): `R1` picture bank as above; `R2` word bank as R3 above; `R3a` and `R3b` each a bank of sentences
`{'items': [5 × (sentence, pinyin, (matching sentence, pinyin), why)], 'spare': (sentence, pinyin)}` (a line and the
line that answers or continues it); `R4` five texts of three to five sentences with a ★ question.

In a bank no entry may fit two items, and the spare must fit none, also grammatically (a word bank: check every
word in every gap).

## Scenes

apple basketball bird birthday book bread building buns bus bus_stop cat chair cinema classroom clock cloudy coffee
cold computer cooking dancing doctor doctor_scene dog door driving dumplings eating eggs exam fish flowers football
fruit getting_up gift grandparents handshake headphones home home_tv hospital hotel kids_playing laughing medicine
milk mobile mom_reading money newspaper noodles office painting pencil phone phone_call plane plane_scene rain
reading restaurant restaurant_scene rice running school_scene schoolbag shirt shop shop_scene shopping_bags siblings
sick singing sleeping snow station_scene student subway sun_hot swimming table table_chairs taxi taxi_scene tea
teacher tickets train train_station travel trousers tv vegetables waiter walking washing watch water watermelon
writing

To see one: `python -B -c "import sys; sys.path[:0]=['MockExmps/hsk-mocks/_source']; import scenes3; open('x.svg','w',encoding='utf-8').write(scenes3.render('waiter'))"`
(write it to your scratch folder, not the repository). Use a scene only for what it plainly shows.
