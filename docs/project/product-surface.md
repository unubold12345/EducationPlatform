# Product surface and exam library

Part of the [project guide](../PROJECT.md) (was PROJECT.md section 2). "Section N" in the text means that old numbering; the guide maps it to files.

| Area | What exists |
| --- | --- |
| IELTS workshops | Four focused workshops with saved work and grading |
| Full mocks | Nine Digital SAT (01–09) and twelve IELTS Academic mocks (01–12), with server-authoritative timers |
| JLPT | Three N5 and three N4 mocks, 456 original items, Japanese synthetic listening, timed sections and focused practice |
| HSK 1–2 | Three original HSK 1 mocks (120 items) and three HSK 2 mocks (180 items), picture tasks, pinyin, Mandarin synthetic listening and practice (section 3) |
| ЭЕШ mocks | 194 imported practice papers: 55 Mathematics, 60 Physics, 18 Chemistry, 21 Biology and 40 English (2015–2026), opened by the ЭЕШ plan |
| Free mocks | Ten free half-length mocks, one per exam (ЭЕШ ×5, SAT, IELTS, JLPT N5/N4, HSK 1), open to every signed-in account (section 3, "Free half-length mocks") |
| Practice mode | Untimed practice on every mock, with instant checks and a DeepSeek assistant |
| Accounts | Better Auth email/password, profile, Google OAuth, verification and password recovery |
| Plans and payments | One plan per exam (2026-11-20): the free account, ЭЕШ, SAT, IELTS, TOEFL (Basic and Pro), JLPT, HSK, TOPIK, each for one or three months, every mock of that exam with no limit, plus per-mock simulated purchases and purchased "yellow" credits ([pricing-access](./pricing-access.md)) |
| Admin | Protected overview, members, subscriptions, payments, monitoring, content and audits |
| AI tutor | DeepSeek math hints, explanations and mistake review; students can attach photos of a problem or their working (section 7) |
| Speaking Lab | Isolated IELTS speaking studio at `/labs/ielts-speaking` |
| Essay Studio | Workshop writing practice with AI corrections at `/labs/ielts-writing` |
| Listening Lab | Ten recorded IELTS Listening tests (Parts 1–4) at `/labs/ielts-listening` (owner request 2026-11-30, replacing the five original synthetic tests): drawn at random from the 47 recordings of the owner's offline pack that no mock uses, among those without picture questions (maps, plans; the lab shows none) and with spoken section announcements; Lab Tests 1–10 are pack tests 30, 10, 25, 41, 16, 14, 51, 54, 42, 27. Third-party material: keep it out of public copies. Each part is its own recording, cut 0.3 s before the next part's announcement after the checking pause (`scripts/build-listening-lab.mjs split`), so the narrator, reading and checking time are the recording's own; pack test 41's Part 4 has no reading pause and stops after its last answer (no closing announcement). The transcript is Whisper large-v3 (`scripts/transcribe-listening-lab.py`), split into lines with their times, then given speakers and corrected by hand, and diffed word by word against two independent transcripts (Whisper medium.en and Parakeet TDT, `artifacts/listening-lab-asr2`/`asr3`); the questions were rebuilt from the pack's web copy, every key checked against the transcript (a gap answer is always words or a number the speaker says, never a year, price or day worked out from them; `check` lists keys not heard word for word), and each test solved key-free by a Sonnet subagent until no item or prompt needed a fix (authoring notes per test in `artifacts/listening-lab-drafts/NN-notes.md`) (`src/modules/listening-lab/tests/NN.json`; `check` validates numbering, limits (a number in digits counts as one word unless the limit adds AND/OR A NUMBER), options, evidence and audio hashes; `check --write` adds number, date and spelling variants). Question kinds: gap, choice, match and choose TWO/THREE (`multi`, one number per letter, or one number for all with `single`); the sidebar is one collapsible card per test (numbered header with checked parts and score; only the open test lists its parts; on phones the test chips wrap six to a row, with only the number below 560 px, over a sideways strip of parts). The page has no intro text. The player draws reading and checking breaks as hatched blocks on the track and a chip names what is playing (Заавар, Завсарлага with a countdown, Яриа), from `recordingPhases` in `drills.ts`. A visit opens on a part left half-answered, otherwise on the first part not yet checked (`startDrill` in `progress.ts`), not on the part clicked last. Access (owner 2026-11-23): Test 1 is open to everyone; Tests 2–10 need a plan that opens the IELTS Workshop (`hasExamWorkshop`). The tests live in `drill-data.ts`, which only the server imports: the page sends the open tests as props and the others as titles (`LockedDrill`: «4 хэсэг», parts linking to the plans or sign-in, a line naming the plans). The progress store (browser only, key `education-listening-lab-v3` since the recorded tests) works from the list it is given (`setLabDrills`) and keeps a locked test's score without its answers. The recordings are in `assets/listening-lab`, not `public/`: the route `src/app/listening-lab/[file]/route.ts` (`listening-lab/audio-response.ts`) serves them at `/listening-lab/test-T-part-P.mp3`, which the web player and the mobile app (with its session cookie) use, Test 1 to anyone and Tests 2–10 only with that plan (401 signed out, 403 without it; owner 2026-11-23). The mobile app's synced copy of the lab still lists the old synthetic ids until it is synced |
| Reading Lab | Five original IELTS Academic passages (62 questions, seven question types) and credit-paid AI practices (8–24 questions, half-price retry) from the student's own file, page photos or pasted text at `/labs/ielts-reading` (section 7) |
| Book library | Workshop → Номын сан at `/labs/library`, a tile in the IELTS, TOEFL and SAT tabs (any Pro plan, 2026-11-23): a shelf of the student's own EPUB/PDF books, an add page, a page per book with its contents, and a page per part with questions and words (section 7) |
| Workspace | `/workspace`: the signed-in study app, separate from the marketing site, with left tabs for Home, AI chat, Vocabulary, Exams, Review, Workshop and Plans, plus the profile (section 7) |
| Daily streak | Removed 2026-11-14 (owner request): no rail row, Home card or check-in route. The study roadmap page was removed on 2026-11-13 (section 7) |
| Vocabulary | Add words and translations, organize them in decks, scan a document with AI and choose which words to keep, and study with an adaptive quiz that stores per-word progress at `/workspace/vocabulary`; the old `/workspace/flashcards` address redirects |
| Exam from file | Upload a PDF, Word, PowerPoint or text file, or up to four page photos, and get an AI multiple-choice exam of 5–40 questions at `/workspace/my-exams` (5 saved exams free, 15 with IELTS or SAT), with a half-price retry that writes new questions from the kept text; exams, sittings and scores are saved on the account and follow the student between devices |
| Study tools | Light/dark theme and a browser-only mathematics scratchpad |

Workshops follow the exam's own plan (2026-11-20): each Workshop tab opens with that exam's Basic or Pro (and a retired Англи хэл, Ази хэл,
Гадаад хэл or IELTS plan covering it until it ends). Full mocks open with a free mock, a prior per-exam purchase
or a plan that covers the programme (section 4). Subscription- and
pick-backed sittings keep continuation and review access after the plan or month ends, but new starts remain gated.
Existing purchases and LEGACY grants are preserved.

**Mock skills in the labs (owner request 2026-11-19).** The Listening Lab lists the IELTS mocks' listening under its ten tests
(«IELTS mock-ийн сонсгол»), the Reading Lab the IELTS mocks' reading («Mock-ийн уншлага»), and the Workshop's TOEFL tab has two list pages,
`/labs/toefl-listening` and `/labs/toefl-reading`, for the nine TOEFL mocks, after its speaking and writing practice pages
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
TOPIK writing and HSK sentence writing get AI feedback from the practice assistant's «Бичсэнд минь санал өг» on essay tasks.

The mathematics tutor is offered when reviewing a submitted SAT Math mock; it is sent the question's figure in words
(its alt text) and the answer choices. Every mock also has
practice mode at `/exams/<slug>/practice`, with its own assistant (section 7).

The `/exams` library is a set of **exam tickets** (2026-11-20, owner: "think different, no plain rows on desktop", after a
book-shelf version was "too much"; `src/app/exams/page.tsx`, server only): each programme is a boarding pass whose destination is
who the exam is for, with the exam name as the big code, time per level and the skills (ЭЕШ: its five subjects), and a torn-off
stub in its shade of the one blue with the full and free mock counts, the price and «Сонгох →». The whole ticket links to the hub
(fixed 2026-11-28: `.ticket-body` was the title link's containing block, so the stub and «Сонгох →» were not clickable);
an eighth navy ticket links to the monthly plans. Notches are cut with a CSS mask. A container query on `.library-page` follows
the Workspace rail: two tickets across above 900px of canvas, one below, and under 520px the stub tears off at the bottom.
Counts and section lengths come from `src/components/home-data.ts`, like the homepage chart. The tickets keep
`.library-list .exam-card.<programme>` and `.exam-price` for the browser suites. The footer keeps only its two links; its
note that the tasks are not official material and give no official score was removed on 2026-11-27 (owner). Restore the row layout:
`artifacts/design-backup-2026-11-20-exams/restore.ps1`. `/exams/sat` and `/exams/ielts` collect
their six mocks. `/exams/eesh` is the ЭЕШ hub: subject tabs (`?subject=math|physics|english`) and dense
year rows with five variants per year. The retired `/exams/eesh-math` route and the first four Mathematics
mocks (`eesh-math-01`–`04`) return 404; their files are kept unserved in `reference/retired-site-mocks/eesh-math/`.
Homepage and program links open the hub; individual mock briefings link back to their subject tab. Existing
saved attempts and purchases remain readable.
`/workspace/plans` (moved from `/plans`, which redirects) is a comparison-first pricing page inside the Workspace that guests
can read: a free-account card (2026-11-12: ₮0, the monthly free credits, 100 vocabulary words, 5 saved file exams) and three plan
cards, a feature table with a free column, the per-mock option and month terms. Both pages use scoped CSS
(`src/app/exams/library.css`, `src/app/workspace/plans/plans.css`).
Collection URLs cannot be purchased or started as exams. The library, collections, hubs, briefings, timed sittings
(`/exams/attempts/*`), results and practice (`/exams/*/practice`) all render inside the Workspace shell
(`src/app/exams/layout.tsx`); the exam clock stays below the Workspace toolbar on phones.

## Interface wording (2026-11-20)

Mongolian interface text uses the polite, formal register. Instructions end in «-на уу / -нэ үү» (шалгана уу, авна уу,
бичнэ үү), not «-аарай / -ээрэй». Empty states say «байхгүй (байна)», missing records in API errors «олдсонгүй», and
timeouts «… хугацаа хэтэрлээ», never «алга» or «хэт удлаа». Write «хөтөч дээр», not «хөтөчид». Hero headlines may keep a
short imperative (Алхам бүрээ хадгалаарай, Эхэлснээ үргэлжлүүл). Mock exam content is out of scope. Antigravity started the
pass and Claude Code finished it. Not yet converted: `src/modules/dashboard/**` (Pro perks claim) and the mobile briefing API
(`src/app/api/mobile/exams/briefing`, «давтаарай»).
