# Mobile app (Expo)

Part of the [project guide](../PROJECT.md).

- **Where:** the sibling folder `../educationplatform-mobile`, a git repository of its own (GitHub: private
  `unubold12345/EdulabMobile`, branch `master`, pushed 2026-12-11 as `459991e`). It uses Expo SDK 58, React Native 0.88,
  expo-router and the Better Auth Expo client. It has no backend of its own: it calls `/api/mobile/**` and the normal `/api/**`
  routes. Every call carries the `expo-origin: educationplatform://` header, which `checkOrigin` and `apiUser` in
  `src/lib/api.ts` accept.
- **Hold:** AGENTS.md puts the app on hold (owner, 2026-12-08). The owner lifted it in chat for one task, the 2026-12-11
  catch-up and redesign below, then put it back the same day: no mobile work until the web app is published. The app's own
  `AGENTS.md` says the same at its top. The app is still not mentioned in site copy until then.
- **Shared code:** pure web modules are copied into the app's `src/web/modules/**` by `scripts/sync-web.mjs`. The lists are
  `scripts/web-modules/*.txt`; set `WEB_APP_DIR` to the web checkout before running it. The copies are never edited by hand.
  The script rewrites `.ts` imports. It does not delete copies whose source has gone.
- **Looking at it:** there is no emulator on this PC, so the app is checked as an Expo web build:
  - Run `npx expo start --web --port 8082` in the app folder. Do not set `CI=1`, which turns off Metro's file watching.
  - Run `scripts/dev-proxy.mjs` with `WEB_APP_URL`, `EXPO_WEB_URL` and `PROXY_PORT=8090`. It joins the app and the API on one
    origin.
  - Use a phone width (375–390 px). The demo accounts appear on the sign-in screen locally.

## Catch-up and dark redesign (2026-12-11, Claude Code Opus 5.5 with subagents)

The owner's request: "Catch up the web version. change the design like more darker theme, do not guess the design yourself,
only do it on references, 2026 genz mobile app design, minimalistic but with good feature … Do not add any useless hint texts".

**Design (third pass, same day, Claude Code Fable 5.2).** The owner rejected the first pass (the website's monochrome
palette with Geist: "no design style") and the second (lilac accent, TikTok Sans capitals, coloured icon tiles, two-across
tile grids: "wow so bad"), then asked: "Make it like lexlab mobile opal design. Copy the design, but change the colorings
different to make it more darker. Copy fonts", with six points: no grids of square boxes, no extra text on the sign-in
page, no hand-drawn SVG icons, thin transparent icons, colour and font first, smaller type than a website.

- **Source:** the layout rule, type scale, radii, pill sizes and icon style were read from the Lexlab phone app's source
  (`RULES.md`, theme, kit, quiz, sign-in, tab bar). No code is shared with it and its name, logo and colours are not used.
- **Colour (different and darker):** page pure black `#000000` with a faint top light, cards `#0B0C0E` with a 1px edge
  `#1D2024`, frosted pills (white at 6%), text `#FFFFFF` / `#C4C8CC` / `#8A8F94`, one gold accent `#F3CD7E`, the main
  pill white. The accent is one token set in the app's `src/theme/index.tsx`.
- **Type:** Inter 400–700 (it has Ө and Ү): titles 22/18/16, body 15, rows 14, captions 12. No capital headings.
- **Layout:** rows inside one hairline card (`ListCard` + `ListRow`) replace every tile grid (home, exams, More,
  Workshop, programme pages, chat suggestions, ЭЕШ pages, AI grades); counts are plain columns without boxes; ЭЕШ papers
  are a row of pills per year. Home is the logo, bell and avatar, one ring with the recent average, one pill, three
  counts, then rows. The tab bar is a floating blurred capsule with five outline icons.
- **Icons:** the Ionicons outline font everywhere, the vocabulary screens included; SVG stays for the logo mark, rings,
  charts and exam figures.
- **Sign-in:** logo, two fields with icons and placeholders, one button, Google, two links; the local demo accounts
  are five small numbered chips.
- **In-exam layout:** `ExamTop` holds close, a counter pill that opens the question map, the part name, the clock and
  a 4px progress line, on all ten runner screens; the bottom bar is back, one action, skip. Passage text is 15 pt.
- **Undo:** in the app folder, `.design-backups/2026-12-11-before-opal.tar` (second pass) and
  `2026-12-11-before-colour.tar` (first pass).
- **Seen at 390 px in the Expo web build:** sign-in, home (two accounts), exams, SAT, ЭЕШ and JLPT programme pages, More,
  Workshop, vocabulary, chat, plans, profile, results list, file exam, dashboard, grammar handbook, a locked lab, the
  practice screen, an open SAT timed sitting, a pace run with its question map; home and More in the light theme.
  **Not seen in this pass:** deck and vocabulary quizzes, Reading Lab run, SAT book module, ЭЕШ drill and task pages,
  JLPT/HSK/TOPIK and TOEFL Workshop tests, TOEFL/TOPIK/JLPT/ЭЕШ timed sittings, speaking screens, results after a
  finished sitting, and a real phone or emulator.
- **Fixed on the way:** starting a mock while another sitting is open showed "check your connection"; the start panel
  now shows the server's sentence and a button to the open sitting. A delete button inside a pressable row (file exams)
  was invalid on the web build.
- **Rules:** the app's `AGENTS.md` keeps the design rules, including "No hint texts" (labels, data, errors and required
  warnings only). Mongolian copy uses the formal «-на уу / -нэ үү» register.

**Screens and endpoints.** New and changed web routes are all under `src/app/api/mobile/`.

| Area | App | Endpoint |
| --- | --- | --- |
| Home | Ring with the recent average, resume or pick-an-exam pill, three counts, then rows: seven exams, file exam, labs, recent results, practice; inbox bell with an unread dot | `home` (adds `unread`, TOEFL, JLPT and TOPIK) |
| Dashboard (new) | Goal pills, countdown card with exam info, day strip of tasks, 53-week activity grid, credit history with paging | `dashboard`, plus the website's `/api/workspace/dashboard/{goals,tasks,credits}` |
| Notifications (new) | Inbox, read on open | `/api/notifications` |
| Exams | Hub of 7 exams, programme pages (HSK, TOPIK and JLPT levels; ЭЕШ subjects), briefings, practice (TOEFL and TOPIK included), review with AI grades and IELTS bands | `exams`, `exams/programs/[program]`, `exams/briefing/[slug]`, `practice/[slug]`, `review`, `review/[id]` |
| Plans and account | Plans with 1/3-month terms, subscribe, single-mock checkout (expiry-aware), profile counts | `billing/*`, `profile` |
| Timed sittings | SAT, IELTS, ЭЕШ, JLPT, HSK, plus TOEFL (all 2026 layouts, clip windows, Build a Sentence, speaking from the beep) and TOPIK (charts drawn with react-native-svg, writing 51–54 with character counts) | `attempts/[id]` and the normal attempt APIs |
| Workshop | Seven exam tabs, Listening Lab (ten recorded tests), Reading Lab (plan limit, locked samples, YES/NO, Choose TWO), Speaking and Writing labs | `workshops`, `workshops/[slug]`, `listening-lab`, `reading-lab` |
| Word decks (new) | JLPT/HSK/TOPIK words and JLPT kanji with lessons, cards and quizzes, Kana, Hangul, Pinyin tones, English academic words added to the Vocabulary bank | `decks/{words/[deck],kana,hangul,pinyin,english-words}` (each returns `gate` for plan or sitting locks), plus the existing review and add POSTs |
| SAT Workshop (new) | R&W and Math modules with mock modules, Expression and Desmos books (rule and practice tabs, full-screen Desmos, formula sheet), score planner (± steps instead of the slider) | `sat-workshop/[book]`, `sat-workshop/score`, plus the existing `/api/labs/sat-lessons` |
| Pace trainer (new) | Section picker, timed run with pace, strip and flags, results by part and question; every exam and the ЭЕШ subjects | `pace/[exam]`, plus the existing `/api/labs/pace` |
| Grammar handbook (new) | Topic picker, Дүрэм / Дасгал / Mock-ийн асуулт tabs, per exam or all | `grammar`, plus `/api/labs/grammar-lessons` and `/api/labs/grammar-mock` |
| JLPT, HSK, TOPIK tests (new) | Reading and listening tests by level (untimed or exam mode, one-play audio, server clock, results with script and explanations, restart), mocks lists, TOPIK Writing Studio (51–54, grammar check, review, past reviews) | `language-tests/[exam]/[skill]`, `language-tests/[exam]/[skill]/[test]`, plus the existing test and `topik-writing` APIs |
| ЭЕШ Workshop (new) | Subject page (stats, weak and recurring topics, points by year), topic drill, figures, years, Part II tasks, reading, 2027 forecast, score plan (− / + steps), formula sheet, tools (chemistry balancer, molar mass, element quiz; physics units; Punnett square; English word forms and phrasal verbs) | `eesh-workshop/[subject]`, `eesh-workshop/[subject]/[page]`, plus the existing `/api/labs/eesh-drill`, `/api/labs/eesh-task` and practice check |
| TOEFL labs (new) | Listening and Reading: ten tests each (Module 1, routed Module 2, results and review, the other Module 2 untimed), mocks' sections, own Reading practice; Speaking: Listen and Repeat scored on the phone, Interview with the AI report; Writing: Build a Sentence, Email, Discussion, free writing with AI tools, expert review | `toefl-labs/{listening,reading}[/[test]]`, `toefl-labs/speaking`, `toefl-labs/writing`, plus the existing TOEFL lab APIs |
| Progress (new) | Overview with sparklines and study days, per-exam forecast, trend chart, sections, weak spots and sittings; Pro plans when locked | `progress?exam=` |
| AI chat, Vocabulary, sign-in | Restyled; hint paragraphs removed | unchanged |

**Website fixes found on the way.**
- Checkout printed the IELTS format line for TOEFL mocks; it now prints the TOEFL count and time.
- Informal «-аарай» endings are now formal: 38 interface strings in 31 files, plus the 112 verbs of the Pro weak-spot tips
  (`src/modules/pro-perks/tips.ts`). Hero headings, the student's own messages to the AI and the dashboard are unchanged.

**Checked**
- Web: `npm run check` (lint, typecheck, 756 unit tests).
- App: `npx tsc --noEmit`, and the Expo web bundle compiles.
- Live GETs of every new or changed endpoint with the demo accounts on a worktree `next dev`.
- Expo web at 375–390 px:
  - sign-in, sign-up and reset;
  - Home, More, Dashboard, Chat, Exams, programme, briefing;
  - Plans, Profile, Review;
  - Workshop tabs, Listening Lab, Reading Lab, Vocabulary;
  - Kana, English words, a JLPT words deck;
  - SAT R&W modules, the grammar handbook, the pace picker;
  - JLPT/HSK lists and an HSK listening test run untimed, then finished and reset;
  - the ЭЕШ subject page, drill and chemistry tools;
  - TOEFL Listening, the Writing studio and Progress;
  - the light theme.
- The TOEFL and TOPIK sittings were checked live by the agent that built them, which ended or skipped its sittings
  afterwards.

**Not checked:** a real phone or emulator, microphone recording, push, and hosted.

**Left**
- Still opened in the website (the student signs in there separately): the book library, the SAT progress drill and the
  AI-written language reading texts.
- SAT, IELTS, JLPT and HSK sittings end on the app's own result screens. The website sends every programme to Review, but the
  app's Review screen lacks the website's per-exam extras (HSK question view, IELTS Speaking report, recordings).
- The pace trainer's paid Writing essay review is not offered in the app.
- The AI-written reading texts for JLPT, HSK and TOPIK still open the website.
- Exam-mode (play once, no going back) language tests were checked by typecheck only.
- ЭЕШ Workshop with an active ЭЕШ plan was checked by typecheck only: no demo account holds one.
- SAT module labels, the formula sheet and the Progress programme notes are repeated in the mobile routes
  (`sat-workshop/[book]`, `formulas.ts`, `progress`) because the website keeps them inside components; exporting them would
  stop the copies drifting.
- The worktree's `.env.local` sets `DEV_PRACTICE_DURING_MOCK`, so the timed-sitting gates were not seen locally.
- Nothing is pushed to the phone.
