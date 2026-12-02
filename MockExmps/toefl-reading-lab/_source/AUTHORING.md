# Writing a TOEFL Reading Lab test

Ten stand-alone TOEFL iBT **Reading sections** (format in use since 21 January 2026) for the website's TOEFL Reading
Lab (`/labs/toefl-reading`). A student takes Module 1 (35 questions, 20 minutes); 21 or more correct sends them to
Module 2 Upper, fewer to Module 2 Lower (15 questions, 9 minutes). Both second modules are written. Explanations are
in **Mongolian** (the students are Mongolian); everything the student reads in the test is in English.

`_source/testNN.py` holds one test. Run, from the repository root,

    python -B MockExmps/toefl-reading-lab/_source/build.py --check NN

until it prints `errors: 0`, and read every warning.

## 1. Read first

- `MockExmps/toefl-mocks/_source/AUTHORING.md`, sections **1** (blueprint and levels), **2** (only the three Reading tasks:
  Complete the Words, Read in Daily Life, Read an Academic Passage), **3** (quality rules) and **5** (mistakes found in
  review). Every rule there applies here unless this file says otherwise.
- `MockExmps/toefl-mocks/_source/form01.py`, `READING_ROUTER`, `READING_LOWER` and `READING_UPPER` (lines 1-395): the shape
  and the level of each task. Do not reuse anything from it.

## 2. File shape

```python
"""TOEFL Reading Lab test 03."""

from parts import academic, daily, q, words

TEST = {
    "number": 3,
    "summary": "Навчны өнгө, чингэлэг тээвэр болон өдөр тутмын 6 текст",   # Mongolian, one line, at most 150 characters
    "router": [words(...), words(...), daily(... 2 q), daily(... 3 q), daily(... 2 q), daily(... 3 q), academic(...)],
    "lower": [words(...), daily(... 2 q), daily(... 3 q)],
    "upper": [words(...), academic(...)],
}
```

- `words(subject, text, notes)`: `text` marks the ten cut words as `shown[missing]` exactly as in form01. `notes` is
  a list of ten Mongolian notes, one per gap in order. Each note **names the whole English word** and says in Mongolian
  what it means and which clue in the sentence points to it, in at most 200 characters. Example:
  `"plants — ургамлууд. «Many» гэсний дараа олон тооны нэр үг ирнэ."`
- `daily(format, heading, text, [q(...), ...])`: `format` is one of the pack's formats (email, notice, text_messages,
  social_post, schedule, flyer, menu, memo, advertisement, receipt, webpage, instructions, letter, form, review);
  `heading` is the on-screen line, for example `"Read an email."` or `"Read a chain of text messages."`. Write the
  text as a triple-quoted string with line breaks where the real document has them (header lines, list items).
- `academic(subject, title, [p1, p2, p3], [q(...) x 5])`.
- `q(stem, A, B, C, D, answer, kind, why, quote)`:
  - `why`: the Mongolian explanation, 1-2 sentences, at most 420 characters. Say where the answer is ("2-р догол
    мөрөнд", "Мэдэгдэлд", "Имэйлийн сүүлийн хэсэгт") and why the key is right; when a distractor is a likely trap, say
    in a few words why it is wrong. English words from the text may appear in «guillemets». Natural, correct Mongolian
    (Cyrillic), no word-for-word translation of the English.
  - `quote`: the **exact** English words of the text that support the key, copied character for character (the build
    looks for them in the text), 3 to 45 words. It may be `""` only for NOT/EXCEPT questions and main-idea questions.
    For a vocabulary question quote the sentence part that contains the word.

## 3. Lab rules on top of the pack's rules

1. **Everything is new.** Use only the topics and situations your row of the plan below gives. No sentence, scenario,
   name, shop, product or title from the nine TOEFL mocks (`MockExmps/toefl-mocks/mock-0N/`), from another test of this lab,
   or from any published material. The build compares every text with the mocks and the other tests.
2. **Facts must be true.** Academic passages and Complete the Words paragraphs state only well-established knowledge.
   When unsure of a date, number or name, leave it out or say it generally.
3. **One defensible key** (pack rule 3). Every distractor is wrong because of a specific line of the text. No option is
   "true but less good". A NOT/EXCEPT question has three options that the text clearly states.
4. **No answer-length tell.** The build refuses a test in which the key is the longest option in more than 36% of the
   25 choice questions (or the shortest in more than 36%). Aim for about a quarter each: make the key the shortest or
   a middle length often, and write distractors as specific and as long as the key.
5. **Keys are spread** (pack rule 5): per module of 12+ questions each letter 15-36%; over the whole test 18-33%; never
   four identical keys in a row. Plan the letters before writing the options.
6. **Complete the Words gaps have one answer.** With the letters shown and the sentence, only one English word may fit.
   Avoid gaps where a synonym or another form fits ("st[eps]" vs "stages", "o[n]" vs "or", singular vs plural when the
   sentence allows both). Never cut a name, a number or a one-letter word.
7. **Levels.** Module 1: A2 to C1 mixed (the first paragraph and the first daily texts easier, the academic passage
   B1-B2). Lower: A1 to B1 (short sentences, everyday words, direct questions). Upper: B2 to C2 (denser academic
   prose, less common vocabulary, inference, purpose and paragraph-relationship questions).
8. **Daily-life texts** must look like the real thing (an email has To/From/Subject lines, text messages have names
   and times, a schedule has times) and be fair to an international student: no local cultural knowledge. Use
   American spelling, dollars, and invented names from many backgrounds. Prices, dates and times must be consistent
   inside the text.
9. **No two tests share a situation or a concept.** Keep to your row; if a situation in your row turns out to be close
   to a mock's (the build warns), change the details, not the format.

## 4. Self-check before you report

- `--check NN` prints `errors: 0`; every warning was looked at.
- Cover each key and answer the question again from the text alone; then check each distractor against a line of the
  text that rules it out.
- Read every gap with only its shown letters: write down any other word that could fit, and rewrite if there is one.
- The Mongolian explanation agrees with the key and names the right part of the text.

## 5. Content plan

R = Module 1 (routing), L = Module 2 Lower, U = Module 2 Upper. Complete the Words are listed as "concept (subject)".
Daily texts give the format, the number of questions and the situation; the details are yours.

### Test 01
- Complete the Words: R: camouflage (Biology); compound interest (Economics). L: the phases of the Moon (Astronomy). U: cognitive dissonance (Psychology).
- Academic: R: how camels survive in the desert (Biology). U: the wisdom of crowds (Psychology).
- Daily: R: notice (2) — water will be shut off in an apartment building for pipe work; email (3) — a language school places a new student in a level and explains the first day; text_messages (2) — two friends arrange a carpool to a weekend soccer game; webpage (3) — a city bike-share's passes, prices and rules. L: menu (2) — a food truck's lunch menu with a daily special; letter (3) — a town office explains a new recycling collection schedule.

### Test 02
- Complete the Words: R: the greenhouse effect (Environmental science); division of labor (Economics). L: rivers (Geography). U: social mobility (Sociology).
- Academic: R: why leaves change color in autumn (Botany). U: the shipping container and world trade (Business history).
- Daily: R: notice (2) — a campus print shop's changed hours during final exams; email (3) — a summer camp tells new volunteer counselors about orientation; social_post (2) — someone gives away free moving boxes; schedule (3) — a community college's evening classes (days, times, rooms, fees). L: advertisement (2) — a dog-walking service; instructions (3) — how to reset a forgotten password on a school website.

### Test 03
- Complete the Words: R: fermentation (Food science); the census (Government). L: rainbows (Physics). U: linguistic relativity (Linguistics).
- Academic: R: leafcutter ants as farmers (Biology). U: the domestication of the dog (Anthropology).
- Daily: R: memo (2) — an office announces a fire drill; email (3) — a hotel confirms a changed booking and its late check-in policy; text_messages (2) — two siblings plan a parent's birthday dinner; flyer (3) — a free outdoor summer concert series. L: receipt (2) — a hardware store receipt with a price-match note; review (3) — an online review of a bicycle repair shop.

### Test 04
- Complete the Words: R: hibernation (Biology); tariffs (Economics). L: the ancient Olympic Games (History). U: groupthink (Psychology).
- Academic: R: light pollution (Environmental science). U: how tea spread around the world (History).
- Daily: R: notice (2) — a public library changes how study rooms are booked; email (3) — an employer tells a new employee about the first day (documents, where to go, parking); social_post (2) — a neighborhood starts a tool-lending library; webpage (3) — a cooking class booking page with a cancellation policy. L: text_messages (2) — a babysitter and a parent about a child's bedtime; form (3) — a library card application with its requirements.

### Test 05
- Complete the Words: R: erosion (Earth science); the stock market (Economics). L: recycling (Environmental science). U: the bystander effect (Psychology).
- Academic: R: the design of the Mongolian ger (Architecture). U: animals that recognize themselves in a mirror (Animal cognition).
- Daily: R: notice (2) — a train station's ticket machines are replaced, how to pay meanwhile; email (3) — a university IT office about moving everyone to a new email system; text_messages (2) — two coworkers and a printer problem before a meeting; menu (3) — a school cafeteria's weekly menu with allergy notes. L: flyer (2) — a children's story hour at a bookstore; email (3) — a veterinary clinic reminds an owner about a pet's checkup.

### Test 06
- Complete the Words: R: symbiosis (Biology); copyright (Law). L: thermometers (Physics). U: gentrification (Urban studies).
- Academic: R: mangrove forests (Ecology). U: the development of the modern bicycle (History of technology).
- Daily: R: notice (2) — a museum gallery closes while a new exhibition is installed; email (3) — a study-abroad office about a visa appointment; social_post (2) — a community garden has a plot available; schedule (3) — the program of a student research day (talks, posters, rooms). L: advertisement (2) — a used piano for sale; instructions (3) — how to collect a package from a parcel locker.

### Test 07
- Complete the Words: R: friction (Physics); crowdfunding (Business). L: the wheel (History of technology). U: the Doppler effect (Physics).
- Academic: R: why young animals play (Animal behavior). U: turning seawater into drinking water (Engineering).
- Daily: R: memo (2) — a company moves to a new expense-report system; email (3) — a car rental company confirms a pickup and its fuel policy; text_messages (2) — two roommates about a broken heater; webpage (3) — a public library lends free museum passes. L: notice (2) — a community center's lost-and-found policy; review (3) — a guest's review of a hostel.

### Test 08
- Complete the Words: R: the circulatory system (Biology); barter (Economics). L: lighthouses (History). U: the anchoring effect (Psychology).
- Academic: R: how elephants communicate with low sounds (Zoology). U: the memory palace technique (Psychology).
- Daily: R: notice (2) — a bakery's holiday pre-order deadline; email (3) — an airline changes a flight time and offers options; social_post (2) — a running club invites new members; schedule (3) — a summer day camp's daily schedule with drop-off and pickup rules. L: text_messages (2) — two classmates and a lost calculator; letter (3) — a building manager about window replacement work.

### Test 09
- Complete the Words: R: magnetism (Physics); archaeology (Anthropology). L: calendars (History). U: the prisoner's dilemma (Economics).
- Academic: R: vertical farming (Agriculture). U: sign languages as full languages (Linguistics).
- Daily: R: notice (2) — a campus bookstore's textbook buyback days; email (3) — a theater cancels a performance and offers refunds or exchanges; text_messages (2) — a delivery driver and a customer about where to leave a package; flyer (3) — a photography contest. L: advertisement (2) — a weekend farmers market; form (3) — registration for a 5-kilometer fun run.

### Test 10
- Complete the Words: R: the nervous system (Biology); supply chains (Business). L: maps (Geography). U: dialects (Linguistics).
- Academic: R: how cacao became chocolate (History). U: theories of why people yawn (Biology).
- Daily: R: notice (2) — a hiking trail closes for bridge repair; email (3) — a coworking space changes its membership plans; social_post (2) — a neighbor organizes a book swap; webpage (3) — a planetarium's shows, tickets and accessibility. L: receipt (2) — an electronics store receipt with warranty information; instructions (3) — how to use the coffee machine in an office kitchen.
