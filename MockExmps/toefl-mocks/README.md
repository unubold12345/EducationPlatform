# Original TOEFL iBT mock exams 01-12 - offline authoring pack

Twelve complete practice forms in the TOEFL iBT format that ETS introduced on 21 January 2026 (adaptive Reading and
Listening, the new task types, shorter test). Forms 01-09 were written on 2026-11-18 and forms 10-12 on 2026-12-08, with Claude Code (Fable 5.2). On the website
as `toefl-01`…`12`: `scripts/build/build-toefl-mocks.mjs` copies them into `assets/toefl*` (rerun it after
any change here); `.vercelignore` still excludes this folder. Start with [ADMINISTRATION.md](ADMINISTRATION.md); format references are in [SOURCES.md](SOURCES.md);
the offline recordings (synthetic, made 2026-11-18) are listed in [AUDIO.md](AUDIO.md).

Form 01 is the reference form. Forms 02-12 follow its structure exactly with different content, written to
[_source/AUTHORING.md](_source/AUTHORING.md).

**Forms 10-12 (2026-12-08)** were written to the level of the revised forms 01-09 and are recorded with CosyVoice 3
clones of eight designed voices that no other mock uses ([AUDIO.md](AUDIO.md)). Checked until a round found nothing:
a keyed adversarial review of each form (no wrong key; 20 smaller findings fixed), a question-only guess screen
against forms 01-09, a key-free solve (137 of 137 on each form), a recheck of every corrected item, and the weekday,
gap-word and overlap scripts. Recordings: every sentence take was heard with Whisper large-v3 (742 takes, none
flagged) and the whole-recording round trip has no word difference in these forms, only six name spellings. Like
forms 01-09, they have had no teacher review, no trial with learners and no human listening.

**Revised 2026-11-27** after a review of all nine forms (no wrong key was found; the forms were too easy and their
answers too predictable):

- Questions and answer options were rewritten to be harder, above all in the Upper modules: wrong options now come
  from the text or recording, Choose a Response distractors stay on the topic, and Upper questions ask for
  inference, function and attitude instead of look-ups. Texts and recordings are unchanged except as listed below.
- Answer letters follow `_source/key_plan.py` (drawn by `make_key_plan.py`): no two forms agree on more than 40 % of
  a module's letters or share its first four. Before, seven forms opened each Listening module with the same letters.
  Since 2026-12-03 a module may also have at most one run of four questions (1-4, 5-8, ...) that uses each letter once,
  two in a module over 15 questions (by chance about one run in eleven): `make_key_plan.py` keeps the modules that pass
  and redraws the others, and `_source/swap_to_plan.py` moves each key to its planned letter by swapping options.
- Option length no longer points to the key (the builder allows the key to be the single longest, or shortest,
  option in 10 to 38 % of a module). Before, the longest option was right in up to 24 of 32 router questions.
- Listening Lower items set in a children's school were replaced by adult settings: 25 recordings were made again
  (one or more per form, all in Module 2 Lower, plus one Listen and Repeat sentence in form 04).
- "Listen to a talk in a art history class" is now "an"; phone numbers no longer repeat between forms; three Build
  a Sentence items that could be assembled a second way were rewritten (form 02 item 7, 03 item 3, 07 item 6).
- Complete the Words, the writing and speaking prompts and all Module 1 and Upper recordings are as before.
- A second review of the rewritten forms (2026-11-28) again found no wrong key, but twelve items where a wrong
  option was defensible or the key needed an assumption, four explanations that no longer matched their options
  and six sets whose questions were out of the recording's order. All were corrected (printed text only, apart
  from one Lower prompt in form 09 that was recorded again and Build a Sentence item 8 of form 09), and every
  form was then answered once more without the key: 136 or 137 of 137 per form, the three misses being solver
  slips against a clear key.
- A third, adversarial review (each wrong option argued for) found no wrong key, one arguable option (form 01)
  and four Lower sets with questions out of the recording's order; these and a few wording points were corrected,
  printed text only. The four forms whose questions moved (01, 04, 05, 09) were answered again without the key
  and every multiple-choice key matched.
- A sign-off review of the corrected text then ended, for every form, with nothing to fix: no wrong or
  defensible second answer, no unproven key, no explanation or question order at odds with the paper or
  recording (form 02 in the third review, the other eight in the fourth). Style preferences were out of scope.

| Form | Paper | Academic passages | Academic talks | Discussion question |
| --- | --- | --- | --- | --- |
| 01 | [candidate](mock-01/candidate.md) | City noise and birdsong; the decoy effect | Sea otters and kelp; time zones; spaced study; painted statues | Free public transportation |
| 02 | [candidate](mock-02/candidate.md) | Green roofs; cooking and human evolution | Pluto; the assembly line; coral bleaching; first-language learning | Courses outside the major |
| 03 | [candidate](mock-03/candidate.md) | Procrastination; tree rings | Bat echolocation; why countries trade; Roman concrete; weak ties | Working from home |
| 04 | [candidate](mock-04/candidate.md) | Borrowed words; planets around other stars | The placebo effect; cold desert nights; tragedy of the commons; deep-sea light | Plastic bags: ban or fee |
| 05 | [candidate](mock-05/candidate.md) | Umami; the first paper money | Hurricanes; perspective in painting; octopus color; gift economies | Devices in lecture halls |
| 06 | [candidate](mock-06/candidate.md) | The bilingual brain; biomimicry | The potato in Europe; why ice floats; network effects; oral epics | Social media and connection |
| 07 | [candidate](mock-07/candidate.md) | Habit formation; penicillin and resistance | Tall buildings and wind; crop rotation; the blue sky; endangered languages | Taxing sugary drinks |
| 08 | [candidate](mock-08/candidate.md) | Third places; bacteria inside us | The compass; too many choices; urban heat islands; fossils | Unpaid internships |
| 09 | [candidate](mock-09/candidate.md) | The weekend; the brain rewiring itself | Plant defenses; prices ending in 99; black holes; the ship of Theseus | Compulsory voting |

## What one form contains

| Section | Module 1 (everyone) | Module 2 Lower | Module 2 Upper | Time |
| --- | --- | --- | --- | --- |
| Reading | 2 Complete the Words paragraphs, 4 daily-life texts, 1 academic passage: 35 questions | 1 paragraph, 2 daily-life texts: 15 | 1 paragraph, 1 academic passage: 15 | 20 + 9 min |
| Listening | 12 Choose a Response, 4 conversations, 2 announcements, 2 academic talks: 32 | 7 Choose a Response, 1 conversation, 3 announcements: 15 | 3 Choose a Response, 1 conversation, 1 announcement, 2 talks: 15 | 18 + 7 or 11 min |
| Writing | 10 Build a Sentence, 1 email, 1 academic discussion post | | | 23 min |
| Speaking | 7 Listen and Repeat sentences, 4 interview questions | | | about 8 min |

A test taker answers 50 Reading, 47 Listening, 12 Writing and 11 Speaking items, the totals in ETS's blueprint.
Because both second modules are written, each form holds 65 Reading and 62 Listening items: the pack has
**1,143 machine-scored questions** (127 x 9), 90 Build a Sentence items, 18 writing prompts with model answers,
63 Listen and Repeat sentences and 36 interview questions with model answers.

Each `mock-NN/` folder has `candidate.md` (the paper), `examiner.md` (every recording script, with voice codes),
`answers.md` (keys, an explanation for every question, model responses, scoring descriptors), `mock.json` (all
of it as data) and `audio/` (one MP3 per recording, 51 per form, with `audio-manifest.json`; see [AUDIO.md](AUDIO.md)).

## Rebuild

From the repository root, standard library only:

```powershell
python -B MockExmps/toefl-mocks/_source/build.py            # validate and write every form
python -B MockExmps/toefl-mocks/_source/build.py --check 4  # validate one source file, write nothing
```

`_source/formNN.py` holds a form's content, `common.py` three small constructors, `build.py` the blueprint checks
and the renderers. The build writes only inside this folder, plus [validation-report.json](validation-report.json)
and [manifest.json](manifest.json). The recordings are made by `_source/generate_audio.py` and checked by
`_source/validate_audio.py` (commands in [AUDIO.md](AUDIO.md)); run `build.py` after them so `manifest.json`
records the audio hashes too.

## What was checked, and what was not

- Structure, by `build.py` on every build: task order and counts per module, text and script lengths, the Complete
  the Words rule (ten second halves on alternate words, intact first and last sentences), four distinct options,
  key spread and runs, accent balance, Build a Sentence reconstruction, Listen and Repeat length bands, and no
  text repeated between forms.
- Complete the Words gaps were screened against a list of about 34,000 common English words for other words that
  fit the letters shown.
- Every machine-scored item (137 per form with Build a Sentence) was answered again without the key by an
  independent model run (Claude Sonnet 5.5, one run per form). It agreed with the key on 134 to 137 items per
  form. Each disagreement was resolved: seven Build a Sentence items that could be assembled a second way and two
  loose answer options were rewritten, the others were solver slips against a clear key. Rewritten items were
  checked by the builder but not solved a second time.
- After the revision of 2026-11-27 every form was answered again without the key by a new independent run
  (Claude Sonnet 5.5): 135 to 137 of 137 agreed per form. The disagreements were solver slips on four letter gaps
  (forms 05, 07, 09), one answer option that was also defensible (form 02, rewritten) and one Build a Sentence
  item with a second order (form 07, rewritten); the two rewritten items were not solved again.
- Switched in on 2026-12-01 (owner: "look at fable toefl rewrite and compare currents, if fable's mocks are good,
  change it"; Claude Code, Opus 5.5, with Claude Sonnet 5.5 checkers). The revision had stayed uncommitted, so until
  then the site files were built from the pre-revision items, which had meanwhile been solved key-free twice,
  reviewed in full and re-lengthened (2026-11-29 to 12-01, commit `16265cf`). In a blind comparison of 99 items
  paired across the two versions the revision was judged better in 73 (the old item in 8, no difference in 18) and
  harder in 75; neither had an unfair item. The old fixes to text that the revision kept were carried over: form 01
  phone repair line and Luxembourg prompt, 04 dental date and an interview model, the Build a Sentence items 05-5,
  07-7 and 08-5, 06 "numerals", "$80 for each ten-week class" and the tour bus, 07 "swapped shifts" (with the phone
  repair and tour bus recordings those fixes had remade; 04 Listen and Repeat 3 had the same fix in both). The
  re-lengthened old options were not, as the revision rewrote them: `build.py` now applies both length rules (the
  revision's, and no fixed length rank above 36 % in a sitting, Module 1 with Lower or Upper), met after four option
  edits (01, 04 twice, 05).
- Checks of the forms as switched: a key-free solve of all 1,233 items (four misses: two solver slips, one Build a
  Sentence answer without the comma that no box shows, which the site grades as right, and form 04's dental
  questions, still dated June 13 and 14 after the carried-over fix moved the email to June 16), a keyed review of
  each whole mock, scans for weekday and date pairs and for length tells, a Harper grammar scan (no real error) and
  the Whisper round trip ([AUDIO.md](AUDIO.md)). Fixed, printed text only: dates that fit no year near 2026 (04) or
  only 2025 (03 twice, 05, 07, 09); a defensible second option in 04 Listening 31, 05 Listening 15 and 09 Listening
  22; keys worded more exactly in 01 Listening 15 (and its stem), 05 Listening 15 (no flat number to assume) and 05
  Reading 33, and 01 Listening Upper 43 (no clue in the key, a new distractor); 09 Reading 24 ("before your first
  shift" now backs its key); questions back in the recording's order in 01 Listening Upper 41-42, 04 Listening 17-18
  and 05 Listening 19-20 (keys keep the plan's letters); the 07 flight stem; the 09 drink-machine notice (technician
  "next Tuesday"); the 07 email (a locker key, as the writer got home); explanations in 01, 04 and 08. Every changed
  item was solved without the key and reviewed again until nothing was found. Left as is: British wording in lines
  spoken by British and Australian voices; 03's presentations "on Wednesday and Thursday" after a deadline of "next
  Wednesday" (recorded, no key depends on it); distractors that are close but false (02 Reading Upper 47, 04
  Listening 26, 05 Reading 29).
- Second full check (2026-12-01, owner: "check the fable version and fix the problems, until there is nothing";
  Claude Code, Opus 5.5, with Claude Sonnet 5.5 checkers): an adversarial keyed review of all nine forms (each wrong
  option argued for as an appeal would), a new key-free solve of all 1,233 items (five misses, all solver slips
  against a clear key), a script that matches every quoted phrase of an explanation against its option, line or text,
  and scans for doubled words, stray quotes and option punctuation. Fixed, printed text only: a second Build a
  Sentence order in 05-10 ("by Friday" now given after the boxes), wrong options that could be argued for in 04
  Listening 20 and 09 Listening 5, and ten explanations that quoted an option or line inexactly or leaned on
  "presumably" (02 twice, 03, 05, 06 twice, 07 twice, 08 twice). After the owner asked again: a weak wrong option in
  07 Listening 3, a stiff "No, ..." key reworded in 08 Upper Listening 33, and two idioms in 09 Listening
  explanations quoted as spoken. 04-10 keeps its comma-free boxes: the unit test uses it as the comma case. The
  changed items were checked again until nothing was found.
- Short items that several forms had written almost identically (response prompts, Build a Sentence replies) were
  found with a word-overlap scan and rewritten; no pair of forms now shares one.
- Academic passages, talks and Complete the Words paragraphs were read once by the author of form 01 for factual
  accuracy; one figure (assembly time of a Model T) was corrected to the chassis.
- Recordings: every Listening and Speaking script was synthesised locally with Kokoro-82M stock voices (American
  and British; Kokoro has no Australian voice, so the AU codes use two other British voices) and checked by a
  Whisper round trip ([AUDIO.md](AUDIO.md), [audio-validation.json](audio-validation.json)). Words the speech
  front end misread in context ("excuse me", "live", teens) were corrected in the phonemes, never in the scripts.
  No person has listened to them yet.
- Third check (2026-12-03, owner: "all toefl work is rewrited and already commited, so make full check"; Claude Code,
  Opus 5.5): three modules had their keys in fours (01 Reading Module 1, 02 Listening Lower, 09 Reading Module 1); their
  plans were redrawn and 31 keys moved by swapping options (no wording, explanation or recording changed). The 38
  recordings the Whisper round trip flagged were transcribed again with large-v3 and force-scored: the audio favours the
  script in 26 of 34 flagged phrases, the other 8 are name spellings and one plural, and none changes a key.
- **Not done:** no review by a TOEFL teacher or a native-speaker editor, no trial with learners, no difficulty
  calibration, no human listening of the recordings. If a script is corrected, run the audio generator again for
  that form: it remakes only the changed recordings and raises their revision. Before that change goes to the site,
  add the release it replaces to `RELEASES` in `scripts/maintenance/toefl-legacy-audio.py` and run it, so sittings
  started earlier keep their recordings.
- Scores are raw. The routing rule, the 35/15 and 32/15 module split and the 6-minute Build a Sentence clock are
  this pack's decisions; [SOURCES.md](SOURCES.md) explains each.

These are practice drafts, not ETS material. TOEFL and TOEFL iBT are registered trademarks of ETS, which has not
reviewed or endorsed this pack.
