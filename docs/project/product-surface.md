# Product surface and exam library

Part of the [project guide](../PROJECT.md).

| Area | What exists |
| --- | --- |
| IELTS workshops | Four focused workshops with saved work and grading |
| Full mocks | Twelve Digital SAT (01–12) and twelve IELTS Academic mocks (01–12), with server-authoritative timers |
| JLPT | Three N5 and three N4 mocks, 456 original items, Japanese synthetic listening, timed sections and focused practice |
| HSK 1–2 | Three original HSK 1 mocks (120 items) and three HSK 2 mocks (180 items), picture tasks, pinyin, Mandarin synthetic listening and practice ([hsk](./exams/hsk.md)) |
| ЭЕШ mocks | 194 imported practice papers: 55 Mathematics, 60 Physics, 18 Chemistry, 21 Biology and 40 English (2015–2026), opened by the ЭЕШ plan |
| Free mocks | Ten free half-length mocks, one per exam (ЭЕШ ×5, SAT, IELTS, JLPT N5/N4, HSK 1), open to every signed-in account ([free-mocks](./exams/free-mocks.md)) |
| Practice mode | Untimed practice on every mock, with instant checks and a DeepSeek assistant |
| Accounts | Better Auth email/password, profile, Google OAuth, verification and password recovery |
| Plans and payments | One plan per exam (2026-11-20): the free account, ЭЕШ, SAT, IELTS, TOEFL (Basic and Pro), JLPT, HSK, TOPIK, each for one or three months, every mock of that exam with no limit, plus per-mock simulated purchases and purchased "yellow" credits ([pricing-access](./pricing-access.md)) |
| Admin | Protected overview, members, subscriptions, payments, monitoring, content and audits |
| AI tutor | DeepSeek math hints, explanations and mistake review; students can attach photos of a problem or their working ([exam-tools](./exam-tools.md)) |
| Speaking Lab | Isolated IELTS speaking studio at `/labs/ielts-speaking` |
| Essay Studio | Workshop writing practice with AI corrections at `/labs/ielts-writing` |
| Listening Lab | Ten recorded IELTS Listening tests (Parts 1–4) at `/labs/ielts-listening` (owner request 2026-11-30, replacing the five original synthetic tests): drawn at random from the 47 recordings of the owner's offline pack that no mock uses, among those without picture questions (maps, plans; the lab shows none) and with spoken section announcements; Lab Tests 1–10 are pack tests 30, 10, 25, 41, 16, 14, 51, 54, 42, 27. Third-party material: keep it out of public copies. Each part is its own recording, cut 0.3 s before the next part's announcement after the checking pause (`scripts/build/build-listening-lab.mjs split`), so the narrator, reading and checking time are the recording's own; pack test 41's Part 4 has no reading pause and stops after its last answer (no closing announcement). The transcript is Whisper large-v3 (`scripts/audio/transcribe-listening-lab.py`), split into lines with their times, then given speakers and corrected by hand, and diffed word by word against two independent transcripts (Whisper medium.en and Parakeet TDT, `artifacts/listening-lab-asr2`/`asr3`); the questions were rebuilt from the pack's web copy, every key checked against the transcript (a gap answer is always words or a number the speaker says, never a year, price or day worked out from them; `check` lists keys not heard word for word), and each test solved key-free by a Sonnet subagent until no item or prompt needed a fix (authoring notes per test in `artifacts/listening-lab-drafts/NN-notes.md`) (`src/modules/listening-lab/tests/NN.json`; `check` validates numbering, limits (a number in digits counts as one word unless the limit adds AND/OR A NUMBER), options, evidence and audio hashes; `check --write` adds number, date and spelling variants). Question kinds: gap, choice, match and choose TWO/THREE (`multi`, one number per letter, or one number for all with `single`); the sidebar is one collapsible card per test (numbered header with checked parts and score; only the open test lists its parts; on phones the test chips wrap six to a row, with only the number below 560 px, over a sideways strip of parts). The page has no intro text. The player draws reading and checking breaks as hatched blocks on the track and a chip names what is playing (Заавар, Завсарлага with a countdown, Яриа), from `recordingPhases` in `drills.ts`. A visit opens on a part left half-answered, otherwise on the first part not yet checked (`startDrill` in `progress.ts`), not on the part clicked last. Access (owner 2026-11-23): Test 1 is open to everyone; Tests 2–10 need a plan that opens the IELTS Workshop (`hasExamWorkshop`). The tests live in `drill-data.ts`, which only the server imports: the page sends the open tests as props and the others as titles (`LockedDrill`: «4 хэсэг», parts linking to the plans or sign-in, a line naming the plans). The progress store (browser only, key `education-listening-lab-v3` since the recorded tests) works from the list it is given (`setLabDrills`) and keeps a locked test's score without its answers. The recordings are in `assets/listening-lab`, not `public/`: the route `src/app/listening-lab/[file]/route.ts` (`listening-lab/audio-response.ts`) serves them at `/listening-lab/test-T-part-P.mp3`, which the web player and the mobile app (with its session cookie) use, Test 1 to anyone and Tests 2–10 only with that plan (401 signed out, 403 without it; owner 2026-11-23). The mobile app's synced copy of the lab still lists the old synthetic ids until it is synced |
| Reading Lab | Five original IELTS Academic passages (62 questions, seven question types) and credit-paid AI practices (8–24 questions, half-price retry) from the student's own file, page photos or pasted text at `/labs/ielts-reading` ([reading-lab](./reading-lab.md)) |
| Book library | Workshop → Номын сан at `/labs/library`, a tile in the IELTS, TOEFL and SAT tabs (any Pro plan, 2026-11-23): a shelf of the student's own EPUB/PDF books, an add page, a page per book with its contents, and a page per part with questions and words ([reading-lab](./reading-lab.md)) |
| Workspace | `/workspace`: the signed-in study app, separate from the marketing site, with left tabs for Home, AI chat, Vocabulary, Exams, Review, Workshop and Plans, plus the profile ([workspace](./workspace.md)) |
| Daily streak | Removed 2026-11-14 (owner request): no rail row, Home card or check-in route. The study roadmap page was removed on 2026-11-13 ([removed](./removed.md)) |
| Vocabulary | Add words and translations, organize them in decks, scan a document with AI and choose which words to keep, and study with an adaptive quiz that stores per-word progress at `/workspace/vocabulary`; the old `/workspace/flashcards` address redirects |
| Exam from file | Upload a PDF, Word, PowerPoint or text file, or up to four page photos, and get an AI multiple-choice exam of 5–40 questions at `/workspace/my-exams` (5 saved exams free, 15 with IELTS or SAT), with a half-price retry that writes new questions from the kept text; exams, sittings and scores are saved on the account and follow the student between devices |
| Study tools | Light/dark theme and a browser-only mathematics scratchpad |

Workshops follow the exam's own plan (2026-11-20): each Workshop tab opens with that exam's Basic or Pro (and a retired Англи хэл, Ази хэл,
Гадаад хэл or IELTS plan covering it until it ends). Full mocks open with a free mock, a prior per-exam purchase
or a plan that covers the programme ([pricing-access](./pricing-access.md)). Subscription- and
pick-backed sittings keep continuation and review access after the plan or month ends, but new starts remain gated.
Existing purchases and LEGACY grants are preserved.

**Mock skills in the labs (owner request 2026-11-19).** The Listening Lab lists the IELTS mocks' listening under its ten tests
(«IELTS mock-ийн сонсгол»), the Reading Lab the IELTS mocks' reading («Mock-ийн уншлага»), and the Workshop's TOEFL tab has two list pages,
`/labs/toefl-listening` and `/labs/toefl-reading`, for the twelve TOEFL mocks, after its speaking and writing practice pages
(`/labs/toefl-speaking`, `/labs/toefl-writing`; [labs](./speaking-writing-labs.md)); since 2026-11-24 `/labs/toefl-reading` also makes
TOEFL-format practices from the student's own material ([reading-lab](./reading-lab.md)), and every exam tab except ЭЕШ has a
«Цагийн менежмент» tile, `/labs/pace/<exam>` ([pace-trainer](./pace-trainer.md)). JLPT, HSK and TOPIK get the mocks' reading under the AI
reading texts (`/labs/reading/<exam>`), the mocks' listening by level (`/labs/listening/<exam>`, 2026-11-21) and, for HSK 2 and TOPIK Ⅱ, a writing page `/labs/writing/hsk|topik` (JLPT has no writing paper).
A card opens `/labs/mock/<skill>/<slug>`: practice mode narrowed to that skill's sections (`exam-practice/skills.ts`: `sectionSkill`,
`labView`, `labFor`), so access (`mayUseMock`), the open-sitting block, saves, checks, audio and the assistant are the practice routes'
own; the JLPT/HSK/TOPIK pages also need that exam's plan (`studyGate`). The lists (`exam-practice/lab-mocks.ts`) read access from the hub
rule and send a locked mock to its briefing. A card's tag is «Үнэгүй», «Нээлттэй» or the price; a mock the plan includes has none
(owner 2026-11-25: "remove багцад badge in everywhere"). That day the word also left the pace picker, the exam hub cards
(«Эрх» reads «Нээлттэй», `hubCardLabel`), the locked Listening tests and Reading samples, and the book path's locked topics
(lock icon only; screen readers hear «түгжээтэй»). The mobile API's `hubLabel` still sends «Багцад» (the mobile agent's area). In a lab, «Дахин эхлэх» retries only the questions shown, never the whole practice session.
TOPIK writing and HSK sentence writing get AI feedback from the practice assistant's «Бичсэнд минь санал өг» on essay tasks;
TOPIK also has the Writing Studio at the top of `/labs/writing/topik` (2026-12-08, [language-reading](./language-reading.md)),
with free writing on the student's own topic like the IELTS and TOEFL studios.

**One audio player (owner request 2026-12-07: "implement this ielts listening player on everywhere").** Every recording a
student may replay uses the Listening Lab's player: play/pause, seek bar, time, back 5 s, speed (0.75–1.15×). It is
`PracticePlayer`/`QuestionPlayer` in `src/components/audio-player.tsx` (styles stay in `listening-lab/listening.module.css`;
what the clock and bar show is `audio-player-view.ts`, unit-tested). It replaced the browser's own control in: mock practice
with a recording (IELTS-style and TOEFL), untimed practice and the result pages of the JLPT, HSK, TOPIK and TOEFL Listening
tests, the student's Speaking recordings on a result, and the start page's sound check (no back/speed there). Starting one
player pauses the other; a browser recording with no stored length shows the time only; in a narrow column the tools wrap.
Recordings that play once on the exam's clock stay locked: timed sittings (`LockedListeningPlayer`, already this bar) and
exam mode of the Workshop tests (`LockedBar`: the same bar as a display, no pause, seek, back or speed). The TOEFL timed
sitting shows no player, as before. `tests/audio-player.test.mjs` fails if a page uses `<audio controls>` again. A player
that is handed another recording (the four parts of IELTS practice) starts clean: time, bar and button (2026-12-07).
A locked recording can still be paused from outside the page (a keyboard's play/pause key, a headset button, earbuds
taken out). Every locked player then offers the way back (`pausedEarly` in `audio-player-view.ts`, 2026-12-07): timed
sittings their reconnect button, which carries on from the clock; exam mode of the Workshop tests «Үргэлжлүүлэх», from
where it stopped; the Listening Lab's exam mode its play button, to carry on only. None of them gained a pause control.

### Recording levels (2026-12-07)

The owner's recorded IELTS Listening files came at very different levels (−26 to −10 LUFS, up to 8.7 units between two
parts of one test). `scripts/audio/level-recordings.py` brought the 40 Listening Lab and 48 IELTS mock files to about
−21 LUFS, where the synthetic recordings sit, and Part 3 of the free JLPT N5 and N4 mocks to their other parts' level.
It changes only the gain field of each MP3 frame (1.5 dB steps), so nothing is re-encoded: length, size and timings stay,
and a quiet file is raised only as far as its peak allows. `plan` prints what would change, `apply` changes the files,
checks each by decoding it and writes `scripts/audio/recording-levels.json` (level before and after, steps, both hashes)
plus the new hashes in the Listening Lab tests and `assets/free-audio/manifest.json`. A recording that is added or
replaced fails `tests/recording-levels.test.mjs` until `apply` has been run again (it only touches files that are not in
the record with their hash). The sources in `MockExmps/` are not changed.

The mathematics tutor is offered when reviewing a submitted SAT Math mock; it is sent the question's figure in words
(its alt text) and the answer choices. Every mock also has
practice mode at `/exams/<slug>/practice`, with its own assistant ([exam-tools](./exam-tools.md)).

The `/exams` library is a set of **exam tickets** (2026-11-20, owner: "think different, no plain rows on desktop", after a
book-shelf version was "too much"; `src/app/exams/page.tsx`, server only): each programme is a boarding pass whose destination is
who the exam is for, with the exam name as the big code, time per level and the skills (ЭЕШ: its five subjects), and a torn-off
stub in its shade of the one blue with the full and free mock counts, the price and «Сонгох →». The whole ticket links to the hub
(fixed 2026-11-28: `.ticket-body` was the title link's containing block, so the stub and «Сонгох →» were not clickable);
an eighth navy ticket links to the monthly plans. Notches are cut with a CSS mask. A container query on `.library-page` follows
the Workspace rail: two tickets across above 900px of canvas, one below, and under 520px (phones) the stub tears off at the
bottom and the tickets go two across again, smaller: no symbol tile, stacked fields, a two-row stub (owner 2026-12-10); under
330px «Сонгох →» hides because it does not fit beside the price.
Counts and section lengths come from `src/components/home-data.ts`, like the homepage chart. The tickets keep
`.library-list .exam-card.<programme>` and `.exam-price` for the browser suites. The footer keeps only its two links; its
note that the tasks are not official material and give no official score was removed on 2026-11-27 (owner). Restore the row layout:
`artifacts/design-backups/design-backup-2026-11-20-exams/restore.ps1`. `/exams/sat` and `/exams/ielts` collect
their six mocks. `/exams/eesh` is the ЭЕШ hub: subject tabs (`?subject=math|physics|english`) and dense
year rows with five variants per year. The retired `/exams/eesh-math` route and the first four Mathematics
mocks (`eesh-math-01`–`04`) return 404; their files are archived outside the repository (`../educationplatform-archive/retired-site-mocks/`).
Homepage and program links open the hub; individual mock briefings link back to their subject tab. Existing
saved attempts and purchases remain readable.
`/workspace/plans` (moved from `/plans`, which redirects) is a comparison-first pricing page inside the Workspace that guests
can read: a free-account card (2026-11-12: ₮0, the monthly free credits, 100 vocabulary words, 5 saved file exams) and three plan
cards, a feature table with a free column, the per-mock option and month terms. Both pages use scoped CSS
(`src/app/exams/library.css`, `src/app/workspace/plans/plans.css`).
Collection URLs cannot be purchased or started as exams. The library, collections, hubs, briefings, timed sittings
(`/exams/attempts/*`), results and practice (`/exams/*/practice`) all render inside the Workspace shell
(`src/app/exams/layout.tsx`); the exam clock stays below the Workspace toolbar on phones.

## Phone-screen review (2026-12-10, Claude Code Fable 5.2; owner: "investigate every problem on mobile, then fix it")

Scope: the website at 390 and 320 px with a touch-phone browser profile, on the 3001 build of `984e25d3`.

- Swept: every page route as a guest (79 pages), with all seven plans (181), with no plan (127), the demo account with
  history (12 result pages, the book reader, saved practices, chat threads), all 14 admin sections with user pages, and
  one timed sitting of each exam (SAT, IELTS, TOEFL, JLPT, HSK, TOPIK, ЭЕШ maths and English). Each page was measured
  for sideways scroll, content cut by a clipping box, fields under 16 px, small touch targets and text under 11 px;
  about 70 were also read as screenshots. Walked: the menu drawer, a result with every section open, the AI tutor
  panel, add-word form, word list, review card and quiz, checkout and a plan order.
- Fixed (CSS only, each seen before and after on a build of the change):
  1. Chat composer, 420 px and under: the subject and language selects shrank to their arrows (`workspace.css`).
  2. Writing Lab (IELTS, TOEFL): the timer was cut off under about 480 px, the spelling switch too at 320 px; both now
     sit under the Write / Marks tabs (`writing.module.css`).
  3. Profile, 380 px and under: each plan row was 200 px tall (`profile.css`).
  4. Programme page: the mock count pill was 7.5 px text at every width, now 11.5 px (`programs.css`).
  5. Reading Lab with a saved practice: a long title made the page 548 px wide at 390 and 320 px. The row now fits, drops
     its icon and arrow on a phone and gives the title two lines (`reading.module.css`).
  6. Lesson quizzes (grammar, SAT sets, Desmos): with 22 questions each jump bar was 4 px wide; on a phone the bars take
     their own row with a taller touch area (`book-page.module.css`).
  7. iPhone and iPad Safari zoom the page when a field with text under 16 px takes focus. About 30 fields are smaller
     (sign-in 14 px, composer 13 px, exam answer boxes 14 px, search 12.5 px). `globals.css` raises fields to 16 px for
     those browsers only (`@supports (-webkit-touch-callout: none)`); three larger boxes restate their size
     (`book-page`, `hangul`, `drill` modules; the rule sits in `:where()` so they win). **Not reproduced here** (no iPhone): the rule was tried by injecting it
     into 71 pages in Chromium, where it broke no layout and shrank no field. Four 17 px fields become 16 px there.
  8. Phone menu (owner: "sidebar on phone becoming scrollable", "contents and fonts can be smaller on phone"): the open
     menu was 760 px tall with no plan and 960–990 px with plans, so it scrolled on every phone. Inside the 960 px block
     of `workspace.css` its heights and fonts now scale with the screen's height (`--wsp-u`, one design pixel at 900 px,
     fonts floored at 10.5–12.5 px), the two credit rows share a row, the plan card's heading hides under 800 px, and a
     long list of recent chats scrolls inside its own list. Measured on a build at ten sizes from 390×900 to 320×540
     with no plan, four plans (two and six chats) and seven plans: no scroll from 600 px tall up; at 540–568 px it fits
     without a plan and scrolls 6–27 px with four or more. Desktop is unchanged (its rail still scrolls under about
     990 px tall with four plans); a phone on its side still scrolls.
  9. Two-column grids on phones (owner: "i hoped that will see two column grid in exams and workshops page"): the `/exams`
     tickets (`library.css`, see the library note above) and the Workshop tiles (`workspace.css`, 640 px and under: smaller
     art and title, description cut to three lines, smaller glyph tiles). `/exams` went from 2,578 to 1,493 px tall at
     390 px and the IELTS Workshop tab from 3,217 to 1,270 px. Seen on a build at 390 and 320 px on every Workshop tab
     with and without a plan. The exam hubs' mock cards are still one per line.
  10. Exam tabs without sideways scroll (owner: "the tabs still big in workshop and plan, i dont want any slide things, put
      everything in one page"): on the Workshop page and the Plans page the seven exams are one rail of equal cells, each
      exam's mark over its name, the chosen one filled blue; on Plans the 1 / 3 month switch is two halves under it and the
      active-plan dot stays on its cell. 57–58 px tall, cells 47 px at 390 px and 37 px at 320 px (labels 10.5 / 9.5 px).
      `tab-scroll.tsx`, which scrolled the old row to the chosen tab, was removed. Desktop is unchanged.
  11. Credit box on the Plans page (owner: "fix credit layout on phone"): the three packs wrapped two and one beside a
      short button. At 700 px and under they are three equal cards side by side (the amount, «кредит», the price) and
      the buy button is the full width. `purchase-client.tsx` wraps «кредит» in `.pricing-pack-unit` for this; the
      button text and desktop look are the same.
  12. Homepage `/` (owner: "the main website home page on phone is horrible, make it good"): 620 px and under only, in
      `home-sheet.css`, no markup change (`home-sheet.tsx` and `home-try.tsx` untouched; `.home-hero-copy` is
      `display: contents` so its parts can be ordered). 8,307 → 5,385 px tall at 390 px and 9,193 → 5,862 px at 320 px.
      - Hero order: headline, a full-width button, the free-account line (it was hidden on phones), the seven exams as
        one rail, the sample question with its seven tabs in one row, then the four site details.
      - Exam structure: one compact card per exam, 12 px bars on the shared minute axis without labels inside, each part
        named under its bar; the per-level detail paragraph is hidden on phones (2,715 → 1,523 px).
      - Workspace tools and Workshop: cards two across; Workshop cards show the mark and title only (1,498 → 798 px).
      - Plans by goal: a 104 px picture and the goal's plans side by side as small price cards, each wholly tappable
        (1,831 → 1,253 px).
      Desktop and tablet (640, 768, 1440 px) measured the same as before, section by section. Dark mode checked.
- Pinned: `tests/hsk_smoke.py` (two tickets across at 390 and 320 px), `tests/sat_workshop_smoke.py` (two Workshop tiles
  across; the tab rail fits and does not scroll), `tests/subscriptions_smoke.py` (the Plans rail fits and does not scroll; three equal credit packs and a full-width button), `tests/homepage_polish_smoke.py` (homepage at 390 and 320 px: exams and sample tabs one row each, the sample question before the details, cards two across, page under 6,600 px), `tests/notifications_smoke.py` (the open menu does not scroll at 390 and 320 × 800), `tests/profile_smoke.py` (composer selects at 390 and 320 px; a plan row at 320 px, the test account now buys a plan), `tests/writing_lab_smoke.py`
  (timer inside the bar at 390 and 320 px).
- Seen and left: text links about 20 px tall (footer, back links); admin tables scroll sideways inside their own box; a
  cost chip shortens with an ellipsis at 320 px. Not checked: a real phone, Safari, landscape, sending an AI message or
  a recording (provider calls), the Speaking sessions past their start screen.
- Method note: a phone profile widens `innerWidth` to fit an overflowing page, so `scrollWidth <= innerWidth` passes on a
  page that scrolls sideways. Compare with the width that was set, or check the full-page screenshot's width.

## Interface wording (2026-11-20)

Mongolian interface text uses the polite, formal register. Instructions end in «-на уу / -нэ үү» (шалгана уу, авна уу,
бичнэ үү), not «-аарай / -ээрэй». Empty states say «байхгүй (байна)», missing records in API errors «олдсонгүй», and
timeouts «… хугацаа хэтэрлээ», never «алга» or «хэт удлаа». Write «хөтөч дээр», not «хөтөчид». Hero headlines may keep a
short imperative (Алхам бүрээ хадгалаарай, Эхэлснээ үргэлжлүүл). Mock exam content is out of scope. Antigravity started the
pass and Claude Code finished it. Not yet converted: `src/modules/dashboard/**` (Pro perks claim) and the mobile briefing API
(`src/app/api/mobile/exams/briefing`, «давтаарай»).

## TOEFL full Listening tests (2026-12-01)

- Owner request: "make 10 full listenings for toefl listening workshop, make it real test like harder, check it after then
  fix the problem until there is no more". `/labs/toefl-listening` now starts with «Бүтэн Listening тестүүд»: ten complete
  TOEFL iBT Listening sections in the January 2026 format with their own recordings, then the mocks' listening as
  before (`LabMockPage` took a `before` slot and a `mocksTitle`).
- Blueprint (as the mocks): Module 1 routing, 32 questions (12 Choose a Response, 4 conversations, 2 announcements, 2
  academic talks); Module 2 Upper from 20 correct answers, else Lower, 15 questions each. Harder than the mocks on purpose:
  longer recordings, indirect Choose a Response keys, distractors that were said in the recording, paraphrased keys, Upper
  talks with inference, function and attitude questions. A module's clock is its recordings once plus 20 s per Choose a
  Response item, 25 s per question of a set and 2 s per page, rounded up to half a minute (Module 1 about 23 min, Upper
  12:30-13:00, Lower 8:30-9:00), set by the build from the recordings' lengths.
- Source: `MockExmps/toefl-listening-lab/_source/testNN.py` (constructors `parts.py`, spec and content plan `AUTHORING.md`).
  `build.py` validates (blueprint, lengths, scripts without digits or symbols, quotes inside one turn, Mongolian
  explanations, key spread, the per-sitting length rule, no script or prompt close to a mock's or another test's) and writes
  `src/modules/toefl-listening/tests/NN.json` (keys and scripts; server only) and the reviewer paper `test-NN.md`;
  `generate_audio.py` records with the mocks' Kokoro engine into `assets/toefl-listening/NN-<clip>.mp3` (380 files, 183
  min, 85 MB; manifests in the pack's `audio/`); `validate_audio.py` is the Whisper round trip. The build refuses a
  recording older than its script. Details and what was checked: `MockExmps/toefl-listening-lab/README.md`.
- Server: `toefl-listening/tests.ts` (no `server-only`, unit tested) mirrors the Reading Lab tests' sitting rules
  (`applyTestRequest`: start, save, route, finish, the other Module 2 once as untimed practice, retry; attempt count in
  every request; late saves ignored 20 s after a module's clock) and adds `openModules` (which recordings a sitting may
  hear: none before the start, Module 1, then the routed module, everything after the end) and `reviewOf` (scripts and
  talk topics of marked modules only). Progress is a `ReadingSampleState` row per student and test (`sampleId`
  `toefl-listening-NN`; no migration). `GET /api/labs/toefl-listening/tests/[id]/audio?clip=r-13` serves one recording
  with byte ranges after the session, plan and `openModules` checks (own function bundle, `next.config.ts`);
  `PATCH /api/labs/toefl-listening/tests/[id]` changes progress (origin, session, plan).
- Access: test 01 is open to every signed-in account; 02-10 need a plan that opens the TOEFL Workshop (page, API and
  recordings each check). No AI, no credits.
- Runner (`test-runner.tsx`, client, types only from `tests.ts`; frame styles from the Reading tests): the intro's switch
  chooses exam conditions (default: module clock on server time, each recording starts by itself and plays once with no
  controls, a set's questions open when its recording ends, no way back, auto-submit when the clock ends) or untimed
  practice (the shared player, any order). The page reached and the recordings heard are kept in the browser
  (`localStorage`), so a reload does not replay a recording. Results: score out of 47, per module and time, every item
  with its Mongolian explanation, the scripts with evidence marked by question number, each recording to hear again, the
  other Module 2 as practice, retry (best score kept).
- Tests: `tests/toefl-listening-tests.test.mjs` (blueprint and clocks of all ten, every recording against its manifest
  and script, length rule and key spread, nothing secret in the public test, clip and id allowlists, recordings and
  scripts opening with the sitting, a whole sitting, the clock rules, request shapes, defensive state reading).
- Answer letters redrawn (2026-12-03): the keys ran in fours (122 of 140 runs of four questions used each letter once;
  tests 01/06, 02/07, 03/08 and 04/09 had nearly the same letters). `scripts/maintenance/toefl-workshop-rekey.py` redrew
  every module above chance level, swapping each key with the option at its new letter and those two letters in its
  Mongolian explanation (463 keys; now 17 such runs of 140, no two tests alike). Saved progress stores option indices:
  `rekey.json` (server only) maps each moved question, `readTestState` moves progress saved before the re-key (answers,
  result letters, explanations; `src/modules/workshops/rekey-state.ts`) and every save is stamped `keys: 2`. The runner
  sends the revision in an `x-test-keys` header; a page opened before the re-key gets 409 and its reload note. The
  builder refuses more than one such run in a module of up to 15 questions, two in a longer one.
- Not done: no teacher has reviewed the tests or the Mongolian explanations; nobody has listened to the recordings; the
  mobile API does not list these tests.
