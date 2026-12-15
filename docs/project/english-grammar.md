# English grammar handbook

Owner request 2026-11-21: "PUT ALL POSSIBLE GRAMMAR OF ENGLISH. And show which grammars can be used in the exam. Then students
can work with mock exercises with same grammar used exercises in mocks." It replaced the per-exam grammar lessons of the same
day (IELTS, TOEFL, ЭЕШ and the SAT grammar book). Code is in `src/modules/english-grammar/`.

## Pages

One handbook, three ways in. Each page is the same topic page with the exam filter preset:

| Page | Where | Filter |
| --- | --- | --- |
| `/labs/grammar` (`?exam=ielts` / `?exam=toefl`) | Workshop → IELTS and TOEFL, last tile | none, IELTS or TOEFL |
| `/labs/sat-grammar` | Workshop → SAT, «Grammar» tile | SAT |
| `/labs/eesh/english/grammar` | ЭЕШ → English overview, «Англи хэлний дүрэм» card (404 for other subjects) | ЭЕШ |

`/labs/ielts-grammar` and `/labs/toefl-grammar` redirect to `/labs/grammar` with their filter, keeping the topic when its id
still exists. `?topic=<id>` picks the topic; without it the first topic the filter's exam uses.

## Content

95 topics in 17 groups (`taxonomy.ts`, data in `handbook/*.ts`), A1 to C1, 624 exercises. A topic has a Mongolian summary, an
optional form table, numbered rules each with a ✓ and usually a ✕ example, an exam tip, and 5–8 multiple-choice exercises
(4 or 5 options). `meta.ielts` names the IELTS Writing and Speaking parts a topic earns marks
in (IELTS has no grammar questions).

## Which exams use a topic, and the mocks' own questions

`classify.ts` gives each mock grammar question one topic (null when unsure): ЭЕШ English «Дүрэм, хэл зүй» and Part II word
forms by ordered rules over the explanation, prompt and key; SAT Standard English Conventions from the explanation; TOEFL Build
a Sentence by its «Grammar focus» line and Complete the Words gaps on function words. `mock-index.ts` builds the index once per
server process (ids and counts only, no keys): 1,072 distinct questions, ЭЕШ 791 on 65 topics (41 papers), SAT 118 on 11, TOEFL
163 on 35 (counted 2026-12-10, after SAT and TOEFL Mocks 10–12 and the filing fixes below). The topic head shows the counts and the IELTS uses; the path's filter shows the topics an exam uses.

## Topic page (owner 2026-11-21: "remove other workshops routes in workshops pages"; then the IELTS, TOEFL, JLPT, HSK and TOPIK workshops are "really well designed so simple and good layout")

The JLPT/HSK/TOPIK word-deck layout, shared with the SAT lesson books (`components/book-page.tsx`, `book-client.tsx`,
`lesson-runner.tsx`, styles in `components/book-page.module.css`). The sidebar, study-split and steps layouts of the same day
were dropped.

- Back link, then a hero: title, stats (topics, exercises, the filter exam's mock questions or IELTS topics, right answers in
  this browser), «Дасгал хийх» and «Mock-ийн асуулт» (they open those tabs), a ring of the share answered right.
- The numbered topic path (exam filter, groups, each topic's progress ring or lock), sticky beside the topic; under 960 px a
  strip that scrolls sideways to the current topic.
- The topic head (number, level, title, English name, group, summary, exam use), then three tabs:
  1. **Дүрэм**: form table, rule cards with ✓/✕ examples, the exam tip, «Дасгал хийх →».
  2. **Дасгал**: the deck quiz: counter and question dots on top, one exercise at a time with choice cards, the check and its
     explanation in the footer; a passage over 240 characters or a table reads on the left (stacked under 760 px).
  3. **Mock-ийн асуулт**: the topic's mock questions one at a time in the same layout, with an exam switch when several exams
     have them; checks and retries go to that mock's practice routes, so the answer is saved with the mock's practice.
- Then the previous and next topic. A tab's content mounts on first open and stays mounted. No links to other workshops. The
  standalone page carries the filter into topic links (`?exam=`); the SAT and ЭЕШ pages keep theirs in the page.

## One exam per page (owner 2026-12-04: "separate them, I don't want to see all of them in one place")

A page with an exam (`/labs/grammar?exam=ielts|toefl`, `/labs/sat-grammar`, `/labs/eesh/english/grammar`) holds that exam's
topics only (`usedIn`: ЭЕШ 65, IELTS 58, TOEFL 35, SAT 11 of 95): the path is renumbered and has no exam filter, the hero
counts topics, exercises and right answers of those topics, previous/next stay inside the exam, the "used in" chips and the
Mock tab show that exam only, and the IELTS page has no Mock tab (no IELTS mock questions are indexed). A `?topic=` the exam
does not use opens the exam's first topic. Only `/labs/grammar` without `?exam=` (linked from nowhere in the Workshop) still
lists all 95 with the filter. Earlier text below that describes the filter on exam pages is superseded by this.

## Access

Each group's first topic is open to every account (guests see it and sign in to check); the rest need a plan
(`handbookScope`, `topicOpen`): any plan with an IELTS, TOEFL or SAT workshop opens every topic; the ЭЕШ plan (covers
`entrance`) opens only the topics its papers use (`mockCounts(topic).eesh > 0`, 65 of 95), and only on the ЭЕШ page
(`/labs/eesh/english/grammar`; `topicOpen` takes the page's exam). On the IELTS, TOEFL, SAT and unfiltered pages it opens
nothing beyond the free topics (owner's second report, 2026-12-04: the first rule still opened most IELTS and TOEFL
topics). The check route does not know the page, so it accepts the topics the ЭЕШ page opens. Until 2026-12-04 the ЭЕШ plan opened the
whole handbook (owner: an ЭЕШ-only account "has access to all grammar tabs"). The locked note names the ЭЕШ plan only on a
topic it opens. Locked topics send title, tag,
summary and counts only. `POST /api/labs/grammar-lessons` checks origin, session, body size, the book key `grammar` and the plan
before grading one item; keys and explanations never reach a page. `GET /api/labs/grammar-mock`
serves only questions the index lists for the topic, under the mock's own access (free, bought or in a plan),
key-free until checked. The handbook stays open during a timed sitting (owner 2026-12-15); only the questions of the mock
being sat are refused ([exam-tools](./exam-tools.md)).

## Content status

Original items written for this site, not teacher-reviewed. Structure checks in `tests/english-grammar.test.mjs`. Key-free blind
solve by a Sonnet subagent of the items written for the handbook: 356/357 matched; the flagged items were rewritten or kept
with a reason (TOEFL wf1 keeps the test's stem format).

### Review and filing fixes (2026-12-10, Claude Code, Fable 5.2; owner: "review grammar lessons", "Yes, fix them")

- **Lessons.** All 17 chapters read with the keys by four Sonnet readers, three chapters also by the main agent; structure
  scan of the 624 exercises; all 95 topic pages opened at 1280 and 390 px and three quizzes worked through on 3001. No wrong
  key, rule or example. Fixed: «араах» → «дараах» (8 places), «төгс цаг» → «төгссөн цаг» (4), the prefix tip said
  «угтвар үгийн» (preposition) for «угтварын», `subjunctive/sj3` offered «not use» (accepted American usage) as a wrong
  choice (now «not using»), four rule or table examples that were word for word an exercise's answer on the same page
  (modals-permission ×2, yes-no-questions, so-such-too-enough), and one sentence used in two topics (`noun-clauses/nc4`).
  Left as they are: rules stated without their exceptions (editorial), `subject-verb-agreement/a3` (SAT convention, said in
  the explanation), `zero-article/za1` and `there-it/ti1` (a wrong choice that is grammatical out of context).
- **Mock questions under the wrong topic.** Every indexed question was read under its topic: 60 of 1,072 were misfiled
  (ЭЕШ 43, TOEFL 12, SAT 5), mostly because a rule matched a word the explanation uses for a wrong choice («“Unless” нь
  нөхцөл заадаг» filed «Although» under conditionals). `classify.ts` now reads the answer and the prompt first: what stands
  after the gap decides a time preposition, the word before it a fixed one, the answer's own shape a comparative or a
  superlative, the modal itself permission or obligation; «___ have + V3» is a past modal; «Choose the appropriate response»
  dialogues are short answers; «one of which», «both of whom» after a comma are non-defining clauses; `until` + clause is a
  time clause; SAT plural possessives no longer follow the word «whose» in the explanation, a colon answer is a colon
  question and a dash pair is a comma question; TOEFL sentences split by their own words (wish, unless, whose, should have,
  ask someone to). One question is filed by id (`FILED`). Left under commas: the SAT restrictive «that» question (the SAT
  page keeps 11 topics).
- **Effect on pages.** ЭЕШ loses three topics that held only misfiled questions (wh-questions, permission and requests,
  possessive ’s) and gains non-defining clauses: 67 → 65, and the ЭЕШ plan opens those 65. TOEFL gains six topics and loses
  past perfect: 30 → 35. SAT stays 11.
- **Checks.** 32 filing cases in `tests/english-grammar.test.mjs`; index dumped before and after and compared question by
  question (60 moved, all as intended, none lost); `npm run check -- sat entrance` passed (the ЭЕШ smoke's topic count
  changed 67 → 65).

## Tests

`tests/english-grammar.test.mjs` (handbook shape, keys, free topics, classifier, server checks, return paths, routing),
`tests/sat-workshop.test.mjs`, `tests/eesh-workshop.test.mjs`; browser: `tests/sat_workshop_smoke.py` (path with the SAT
filter, tabs, free and plan accounts, Mock tab, no sideways scroll at 390 and 320 px), `tests/eesh_workshop_smoke.py` (ЭЕШ
overview hero and Workshop cards, back links, ЭЕШ filter), `tests/language_decks_smoke.py` (TOEFL tile). At 320 px the three
tab labels wrap: `.lesson` has one `minmax(0, 1fr)` column, since an auto track grew to the tab bar's width. Backup and `restore.ps1` of the pre-redesign workshops:
`artifacts/design-backups/design-backup-2026-11-21-workshops/`.
