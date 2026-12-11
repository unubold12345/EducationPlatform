# Docs index

Where every project document lives. Agents start with [AGENTS.md](../AGENTS.md), then [OPERATIONS.md](./OPERATIONS.md) and
[PROJECT.md](./PROJECT.md), and open a topic file only for the area they are changing.

## Read every session

| File | Holds |
| --- | --- |
| [OPERATIONS.md](./OPERATIONS.md) | Current state, open items, delivery rules, known problems, commands, the recent log |
| [PROJECT.md](./PROJECT.md) | What the app is, the product surface, things that are easy to get wrong, the code map |
| [ACTIVE_WORK.md](./ACTIVE_WORK.md) | Who is working on what right now; claim work there before starting |
| [OPERATIONS_HISTORY.md](./OPERATIONS_HISTORY.md) | Older log entries moved out of OPERATIONS.md; search it, do not read it whole |

## Topic files (`project/`)

| File | Area |
| --- | --- |
| [product-surface](./project/product-surface.md) | Every page and lab in one table, the exam library, the Listening Lab |
| [assessments](./project/assessments.md) | How every mock works: hubs, sittings, AI grading, admin skip, results, briefings, stopping |
| [exams/](./project/exams/) | One file per exam: [sat](./project/exams/sat.md), [ielts](./project/exams/ielts.md), [toefl](./project/exams/toefl.md), [jlpt](./project/exams/jlpt.md), [hsk](./project/exams/hsk.md), [topik](./project/exams/topik.md), [eesh](./project/exams/eesh.md), [free-mocks](./project/exams/free-mocks.md) |
| [exam-tools](./project/exam-tools.md) | Practice mode, timed sitting tools, the SAT math tutor |
| [pricing-access](./project/pricing-access.md) | Plans, picks, purchases and the one access rule |
| [accounts-auth](./project/accounts-auth.md) | Accounts, sign-in, email, demo accounts |
| [admin-content](./project/admin-content.md) | Admin, content versions, reports |
| [ai-credits](./project/ai-credits.md) | Credit prices, buckets, ledger, image input |
| [workspace](./project/workspace.md) | Workspace shell, AI chat, review coach |
| [vocabulary](./project/vocabulary.md), [my-exams](./project/my-exams.md), [notifications](./project/notifications.md) | The feature of the same name |
| [reading-lab](./project/reading-lab.md), [speaking-writing-labs](./project/speaking-writing-labs.md) | IELTS/TOEFL Reading Lab and book library; Speaking Lab, AI examiner, Essay Studio |
| [eesh-social-studies](./project/eesh-social-studies.md) | Offline ЭЕШ Social Studies practice pack (not on the site) |
| [sat-workshop](./project/sat-workshop.md), [eesh-workshop](./project/eesh-workshop.md), [pace-trainer](./project/pace-trainer.md), [english-grammar](./project/english-grammar.md), [pro-perks](./project/pro-perks.md) | Workshops and Pro coaching |
| [language-decks](./project/language-decks.md), [language-reading](./project/language-reading.md) | JLPT/HSK/TOPIK decks, Kana/Pinyin/Hangul, reading, listening and writing practice |
| [mobile-app](./project/mobile-app.md) | The Expo app in `../educationplatform-mobile`: its `/api/mobile/**` routes, design, what is native and what opens the website |
| [ui-homepage](./project/ui-homepage.md), [homepage-media](./project/homepage-media.md) | Homepage, theme, stylesheets; homepage images and loops |
| [edulab-terms](./project/edulab-terms.md) | Mongolian pilot terms (`/terms`) and the Edulab logo files: draft, handoff and what is published |
| [search-setup](./project/search-setup.md) | robots.txt, sitemap and page metadata for search engines; built, switched off (`SITE_INDEXABLE`) |
| [architecture](./project/architecture.md), [local-dev](./project/local-dev.md), [troubleshooting](./project/troubleshooting.md) | Code map, data, scaling; local setup and checks; known problems and provider notes |
| [limits](./project/limits.md), [removed](./project/removed.md), [versioning](./project/versioning.md) | Known limits; removed features and the code or tables they left; version rule and roadmap |

## Archive (outside the repository)

Old material that nothing uses lives in `../educationplatform-archive/` since 2026-12-03: these finished reviews, plans and
specs, the withdrawn official papers, the retired site mocks and stale worktrees (its README lists them).
Do not review, fix or rebuild anything there; the topic files above are current.

| Folder | Files |
| --- | --- |
| `docs/reviews/` | 2026-11-06 ЭЕШ mock revision 2, 2026-11-09 IELTS mock review, 2026-11-13 mock review |
| `docs/plans/` | 2026-11-18 TOEFL mocks on the site |
| `docs/specs/` | 2026-11-06 simple homepage design |

## Old "PROJECT section N" references

Older log entries cite sections of the old single PROJECT.md. They map to: 2 product-surface and removed;
3 assessments (now also `exams/`); 4 pricing-access; 5 accounts-auth; 6 admin-content; 7 exam-tools, workspace, vocabulary,
my-exams, ai-credits, reading-lab, speaking-writing-labs and ui-homepage; 8 architecture; 9–10 local-dev; 11 limits.
"OPERATIONS.md sections 4 and 5" are its Known problems and Provider notes, in full in troubleshooting.

## Elsewhere in the repository

- `MockExmps/<exam>/` — offline authoring packs, one folder per exam, each with its own README; never deployed.
- `scripts/` — `check.mjs`; `build/` content builders, `audio/` recording and Whisper scripts, `accounts/`, `maintenance/`, `media/`.
- `artifacts/` (ignored, local only) — screenshots, logs, backups and design backups; see its own README.
- [review-2026-12-05/](./review-2026-12-05/README.md): full site review of 2026-12-05, ten passes; the reproduced findings were fixed the same day, the rest are open; `mock-sittings.md` is the live sitting of every mock (start with its README).
- [review-2026-12-07/listenings.md](./review-2026-12-07/listenings.md): every Listening recording, URL and player of the mocks and Workshop tests checked; four findings, all fixed the same day.
- [review-2026-12-07/figures.md](./review-2026-12-07/figures.md): every exercise figure of SAT Math and ЭЕШ Mathematics, Physics, Biology and Chemistry checked against its question; 18 content findings and 11 legibility groups, all fixed the same day (the list says how).
- [review-2026-12-07/figures-recheck.md](./review-2026-12-07/figures-recheck.md): the same figures checked again after the fixes; the fixes hold, twelve things were left (four affected an answer), all twelve fixed the same day.
