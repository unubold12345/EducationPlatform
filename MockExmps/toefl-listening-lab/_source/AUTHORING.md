# Writing a TOEFL Listening Lab test

Ten stand-alone TOEFL iBT **Listening sections** (format in use since 21 January 2026) for the website's TOEFL
Listening Lab (`/labs/toefl-listening`). A student takes Module 1 (32 questions); 20 or more correct sends them to
Module 2 Upper, fewer to Module 2 Lower (15 questions). Both second modules are written. Every script is recorded
with synthetic voices and played **once**; the student never sees a script before the test is finished. Explanations
are in **Mongolian** (the students are Mongolian); everything the student hears or reads in the test is in English.

The owner asked for tests that feel like the real exam and are **harder than the nine mocks**: longer recordings,
less direct questions, closer distractors. Section 3 says how.

`_source/testNN.py` holds one test. Run, from the repository root,

    python -B MockExmps/toefl-listening-lab/_source/build.py --check NN

until it prints `errors: 0`, and read every warning.

## 1. Read first

- `MockExmps/toefl-mocks/_source/AUTHORING.md`, sections **1** (blueprint and levels), **2** (only the four Listening
  tasks), **3** (quality rules) and **5** (mistakes found in review). Every rule there applies here unless this file
  says otherwise (the lengths below replace the pack's).
- `MockExmps/toefl-mocks/_source/form01.py`, `LISTENING_ROUTER`, `LISTENING_LOWER` and `LISTENING_UPPER` (lines 398-1113):
  the shape of each task. Do not reuse anything from it, and write above its level.

## 2. File shape

```python
"""TOEFL Listening Lab test 03."""

from parts import announcement, conversation, lcr, q, talk

TEST = {
    "number": 3,
    "summary": "Далайн ус яагаад шорвог, цагаан толгойн гарал, живсэн зардлын алдаа, Антикитерийн механизм",  # Mongolian, one line, at most 150 characters: the four talk topics
    "router": [lcr(...) x 12, conversation(...) x 4, announcement(...) x 2, talk(...) x 2],    # 32 questions
    "lower": [lcr(...) x 7, conversation(...), announcement(...) x 3],                          # 15 questions
    "upper": [lcr(...) x 3, conversation(...), announcement(...), talk(...) x 2],               # 15 questions
}
```

- `lcr(voice, prompt, A, B, C, D, answer, why)`: the spoken sentence and four printed replies. `why` is Mongolian, at
  most 300 characters: what the speaker means or wants (you may quote the prompt in «guillemets») and why the key
  fits; name the main trap in a few words.
- `conversation(setting, voices, script, [q, q])`: `setting` is the printed line, "Listen to a conversation between a
  student and a professor."; `voices` is `{"Student": "F-US", "Professor": "M-UK"}` (a woman and a man, different
  voice codes; the keys are the speaker labels shown in the transcript after the test); `script` is a list of
  `("Student", "line")` turns.
- `announcement(setting, voice, script, [q, q])`: `setting` is "Listen to an announcement at a train station."
- `talk(subject, title, voice, script, [q x 4])`: `subject` is the course ("Animal behavior"); the page prints
  "Listen to part of a talk in a/an {subject} class." `title` is a short label of the topic for the review page
  ("The waggle dance of honeybees"), 2 to 8 words.
- `q(stem, A, B, C, D, answer, kind, why, quote)`:
  - `kind`: `main_idea`, `purpose`, `detail`, `inference`, `function`, `prediction`, `negative`, `attitude`.
  - `why`: the Mongolian explanation, 1-2 sentences, at most 420 characters: what was said and why the key is right;
    when a distractor is a likely trap, say in a few words why it is wrong. English words from the script may appear
    in «guillemets». Natural, correct Mongolian (Cyrillic), no word-for-word translation of the English. Speakers
    are «оюутан», «профессор», «эмэгтэй», «эрэгтэй», «илтгэгч», «зарлагч».
  - `quote`: the **exact** words of the script that support the key, copied character for character (the build looks
    for them; in a conversation they must lie inside one turn), 3 to 45 words. It may be `""` only for NOT/EXCEPT
    questions and main-idea questions.

## 3. Lab rules on top of the pack's rules

1. **Lengths (these replace the pack's).** Words are counted by the build.

   | Task | Module 1 | Lower | Upper |
   | --- | --- | --- | --- |
   | Choose a Response prompt | 4-22 words | 4-16 | 8-24 |
   | Conversation | 110-170 words, 8-14 turns | 80-125, 6-12 turns | 140-200, 8-14 turns |
   | Announcement | 90-130 words | 65-100 | 110-150 |
   | Academic talk | 240-300 words | - | 280-350 |

   Printed replies of a Choose a Response item have at most 14 words; other options at most 22.
2. **Harder than the mocks, the way the real test is hard.**
   - *Choose a Response.* Module 1: items 1-3 are plain (B1); from item 4 on the prompt uses an idiom, a phrasal verb,
     a negative or tag question, an indirect request or a remark that needs a reaction, and the key answers
     **indirectly** (no "yes"/"no", often an implied refusal, a counter-question or a reason). At least 8 of the 12
     keys are indirect. Every distractor is a real trap: a word that sounds like or repeats one in the prompt, an
     answer to another question word, a literal reading of the idiom, the right topic with the wrong function. Upper:
     all three are C1 (implied criticism, understatement, a hedged refusal). Lower: short everyday prompts, but the
     key still must be chosen by meaning, not by a repeated word.
   - *Conversations.* The speakers change their minds, correct themselves and each other, and mention more than one
     time, price, day or option, so that the distractors are things that **were said** but are not the answer. A key
     never repeats the script's wording: it paraphrases. One of the two questions asks what a speaker implies, means
     by a quoted remark, feels, or will probably do next. Upper conversations turn on attitude and implication (a
     polite disagreement, a criticism that is never stated outright).
   - *Announcements.* Real ones bury the point: a reason, an exception, a condition ("unless...", "only if..."), a
     second change after the first. Question 1 is the purpose or main point; question 2 is a paraphrased detail, an
     inference or what listeners should do.
   - *Talks.* A lecturer speaking, not an essay read aloud: a question to the class, a short aside, a correction of a
     common belief, one worked example, signposts ("So here's the puzzle."). The four questions: the main idea or
     purpose first; then at least three different kinds among `detail` (paraphrased), `function` ("Why does the
     professor mention ...?"), `inference`, `attitude`, `negative`, `prediction`. Module 1 talks: B2. Upper talks:
     C1, an abstract idea with a counter-argument or a finding that was later qualified, and at least two of the
     four questions need inference, function or attitude.
   - *Lower* stays A2-B1 (short sentences, everyday words), but with the same honest traps; no question may be
     answerable from a single repeated word.
3. **Written for the ear, and for a speech engine.** Scripts are spoken by a text-to-speech voice, so:
   - **No digits and no symbols in any script or prompt**: write "nine thirty", "twenty-five dollars", "Room two
     fourteen", "eighteen eighty-three", "forty percent". (Printed options may use digits.)
   - No abbreviations except `Dr.`, `Mr.`, `Mrs.`, `Ms.` and `a.m.`/`p.m.`; no brackets, slashes, dashes used as
     punctuation (use commas or full stops), no ellipses, no ALL CAPS, no stage directions.
   - Avoid words the engine mispronounces by context: past-tense "read", "live" as an adjective, "lead" (the
     metal), "wind" (the verb), "tear", "bow", "close" as an adjective next to a verb use, "use"/"excuse"/"house" as
     verbs when the noun is as likely. Avoid rare proper names with unclear spelling-to-sound; prefer names that are
     said as written (Maya, Daniel, Okafor, Lindgren).
   - Contractions, fillers ("Well,", "Hmm,", "Right,", "Actually,") and short clauses; no list of more than three
     items; one idea per sentence in the Lower module.
4. **Everything is new.** Use only the topics and situations your row of the plan below gives. No sentence,
   scenario, name, shop or prompt from the nine TOEFL mocks (`MockExmps/toefl-mocks/mock-0N/`), from the Reading Lab tests
   (`MockExmps/toefl-reading-lab/`), from another test of this lab, or from any published material. The build compares
   every script and prompt with the mocks and the other tests. Never write a Choose a Response prompt about: turning
   music down, a shuttle to the station, a guest lecture, covering a shift, watching someone's bag, steps being
   repaired, opening a window, a broken elevator or printer (all used in the mocks).
5. **Facts must be true.** Talks state only well-established knowledge. When unsure of a date, number or name, leave
   it out or say it generally ("in the early nineteen hundreds"). Where scholars disagree, the lecturer says so.
6. **One defensible key** (pack rule 3). Each distractor is wrong because of a specific line of the script. No option
   is "true but less good". A NOT/EXCEPT question has three options the script clearly states. Nothing can be
   answered from general knowledge without the recording.
7. **No answer-length tell, keys spread** (pack rule 5): per module each letter 15-36 %; over the whole test
   19-31 %; never four identical keys in a row; in each sitting (Module 1 + Lower, Module 1 + Upper) no fixed length
   guess (longest, 2nd, 3rd, shortest) may score above 36 %. Plan letters **and** a length rank per item before
   writing options; write distractors as specific and as long as the key.
8. **Voices.** `F-US`, `M-US`, `F-UK`, `M-UK`, `F-AU`, `M-AU`; alternate them; each accent (US, UK, AU) appears in at
   least six parts of a test; no voice reads two recordings in a row within a module where it can be avoided.
9. **Fair and international** (pack rule 7). Dollars, invented people and places, names from many backgrounds, no
   local cultural knowledge. American spelling in printed text.

## 4. Self-check before you report

- `--check NN` prints `errors: 0`; every warning was looked at.
- Cover each key and answer the question again from the script alone, as if you had heard it once; then check each
  distractor against the line that rules it out. For a Choose a Response item, read each distractor aloud after the
  prompt: if it could be a natural reply in any reading of the prompt, replace it.
- The Mongolian explanation agrees with the key letter and with the script.
- No digits or symbols in scripts and prompts (the build refuses them).
- Weekdays, dates, times and prices are consistent inside each script, and each question's numbers match it.

## 5. Content plan

R = Module 1 (routing), L = Module 2 Lower, U = Module 2 Upper. Conversations are listed in script order for R:
a campus office, two peers, a student and a professor, a shop or service. Details inside a situation are yours.

### Test 01
- Talks: R: the waggle dance of honeybees (Animal behavior); why the QWERTY keyboard layout survived (History of technology). U: wolves and the Yellowstone food web, and why the story is debated (Ecology); how railways created standard time (History).
- Conversations: R: IT help desk, a laptop that will not run the exam software the day before an online test; two students re-dividing a presentation after a third member dropped the course; a student asks what a professor's comment "descriptive, not analytical" means; a framing shop, a poster that must be ready for a gift. L: two classmates whose weekend hike is rained off. U: a teaching assistant and a professor who see late lab reports differently.
- Announcements: R: an airport gate change with boarding by groups; a professor explains how next class's peer-review session works. L: a bakery's free-sample day; a teacher sets weekend homework; a bus driver announces a detour around a street market. U: a writing center's new appointment system with a penalty for missed sessions.

### Test 02
- Talks: R: how geysers erupt (Geology); the barcode (Business history). U: the marshmallow test and what later studies found (Psychology); how starling flocks move without a leader (Biology).
- Conversations: R: campus lost-and-found, lost headphones; two roommates about a guest staying during exam week; a student wonders whether to drop statistics after a bad midterm, with a professor; an optician's shop, new glasses that sit badly. L: two friends going to a free outdoor movie. U: a student editor and a faculty adviser about an article criticizing cafeteria prices.
- Announcements: R: a ferry delayed by fog, and which tickets stay valid; a professor introduces online booking for lab equipment. L: a dance teacher's first-day rules; a school's recycling competition between classes; a cinema film starting late. U: a department's new rules for independent-study credits.

### Test 03
- Talks: R: why the sea is salty (Oceanography); how the alphabet spread from the Phoenicians (Linguistics). U: the sunk cost fallacy (Behavioral economics); the Antikythera mechanism (Archaeology).
- Conversations: R: records office, an official transcript needed before a scholarship deadline; two friends, one wants to leave the debate team to work more hours; a student and a professor arranging a make-up presentation; a hardware store, paint for a rented room. L: two students and a vending machine that took a coin. U: a student and a thesis supervisor about an experiment that found nothing.
- Announcements: R: weekend tram track work with replacement buses; a professor explains how the oral exam will run. L: a tour hotel's breakfast time; a teacher announces a spelling contest; a sports center's climbing wall closed for inspection. U: a research ethics office requires training before student surveys.

### Test 04
- Talks: R: how spiders make and use silk (Biology); the paint tube and painting outdoors (Art history). U: the Dunning-Kruger effect and its critics (Psychology); Wegener's continental drift, rejected for decades (History of science).
- Conversations: R: campus mail room, a package held only five days; two students choosing between a morning and an evening chemistry section; a student questions how a group project grade was shared out, with a professor; a plant nursery, a plant for a dark dorm room. L: two students comparing timetables to find a study-group hour. U: two graduate students disagreeing about the order of authors on a paper.
- Announcements: R: a park ranger's briefing before a guided hike; a professor replaces the final exam with a take-home project. L: a train's quiet carriage; a music teacher asks students to bring instruments; an ice rink's resurfacing break. U: a housing office's room lottery with priority numbers.

### Test 05
- Talks: R: what the brain does during REM sleep (Neuroscience); the refrigerated railcar and what people eat (History). U: the Great Vowel Shift and English spelling (Linguistics); moral hazard (Economics).
- Conversations: R: cashier's office, a late fee charged by mistake; two students deciding whether to adopt a cat in a shared apartment; a student asks a music professor about auditing a course; booking a restaurant table for a large group with a set menu. L: two students find a wallet in a classroom. U: a student worker and a library supervisor about cutting hours during exams without losing the job.
- Announcements: R: a stadium's bag and re-entry policy; a professor sets up reading groups with rotating discussion leaders. L: a teacher on setting up science fair tables; a bookstore's signing-event line; a campus tour guide outlines the tour. U: a registrar's new pass/fail option with limits and a deadline.

### Test 06
- Talks: R: how owls hunt in silence (Zoology); the invention of zero (History of mathematics). U: the observer's paradox in studying everyday speech (Sociolinguistics); color constancy, why a banana looks yellow in any light (Psychology of perception).
- Conversations: R: athletics office, reserving a field for a club; two friends, one borrowing a car to move a sofa; a student wants to switch lab partners, with a professor; a camera shop, renting or buying a lens. L: two students choosing club tables at an activities fair. U: a student and a career counselor about explaining a year spent in a family business on a résumé.
- Announcements: R: a conference hotel swaps session rooms; a professor's surprise-quiz policy with the lowest score dropped. L: a farmers market closing early for wind; an art teacher asks for old clothes; a parking garage level closed. U: a dining service replaces meal swipes with a declining balance.

### Test 07
- Talks: R: how soil forms (Earth science); the Penny Post and the first postage stamp (History). U: the Fermi paradox (Astronomy); double-entry bookkeeping (Business history).
- Conversations: R: testing center, scheduling a language placement test; two housemates re-splitting the internet bill when one moves out; a student wants to cite her own interview in a history paper, with a professor; returning a faulty blender without a receipt. L: two students planning who brings what to a picnic. U: an orchestra member and the conductor about missing a rehearsal for a job interview.
- Announcements: R: a subway elevator out of service and the step-free route; a professor explains a debate assignment and how sides are assigned. L: a school's early dismissal on Friday; a hostel's laundry room hours; a bowling alley's league night. U: a graduate program changes how teaching assistants are assigned and trained.

### Test 08
- Talks: R: the monarch butterfly migration (Biology); how suspension bridges carry loads (Engineering). U: planned obsolescence (Business); measuring the distance to stars by parallax (Astronomy).
- Conversations: R: international student office, permission for an on-campus job; two students planning dishes and oven time for an international potluck; a quiet student asks about a low participation grade, with a professor; a phone store, a prepaid plan for a short stay. L: two students deciding to walk or wait for the campus bus in the rain. U: a student and a research librarian judging whether a source can be trusted.
- Announcements: R: a planetarium show's late-seating rule; a professor requires one office-hours visit in the first three weeks. L: a coach on uniform pickup; a campus radio's bring-your-own-cup coffee offer; a teacher's new seating plan. U: a tuition payment plan with installments and a late policy.

### Test 09
- Talks: R: how seeds travel (Botany); the creation of the metric system (History of science). U: the cocktail party effect and selective attention (Psychology); why island animals become dwarfs or giants (Evolutionary biology).
- Conversations: R: student employment office, a late timesheet and delayed pay; two friends choosing a night bus or an early train to a conference; a student plans an oral history project about grandparents, with a professor; an art supply store, substitutes for a class materials list. L: two students about a borrowed laptop charger. U: a student appeals to a department chair for a course substitution needed to graduate.
- Announcements: R: a mountain cable car held for wind, with refunds; a professor switches to a flipped class with videos before each session. L: a class garden watering rota; a community center's free bike check day; a canteen taking cash only today. U: a sustainability office's move-out donation program with sorting rules.

### Test 10
- Talks: R: how lightning forms (Meteorology); Marie Tharp and the first maps of the ocean floor (History of science). U: the Jevons paradox, efficiency and consumption (Environmental economics); why zebras have stripes, testing rival explanations (Biology).
- Conversations: R: recreation center, a refund for a canceled membership; two friends, one asks the other to proofread a scholarship essay tonight; a student accepted to present a poster needs travel funding, with a professor; a train ticket counter, changing to an earlier date. L: two students in a classroom that is too cold. U: two teammates in a startup competition disagree about changing their idea a week before the deadline.
- Announcements: R: a botanical garden's greenhouse closing early and the last tram; a professor on posting midterm grades and how to dispute one. L: a teacher announces tomorrow's substitute; a stationery shop's back-to-school discount hours; a ferry café closing before arrival. U: a study center hires peer tutors, with requirements and pay.
