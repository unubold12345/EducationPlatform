# EducationPlatform — Project guide

A short map, read every session. **Budget: under 100 lines and 9 KB.** How each feature works is in `docs/project/<topic>.md`:
open only the file for the area you are changing. Current state, checks and rules: [OPERATIONS.md](./OPERATIONS.md). Every doc
and where it lives: [docs/README.md](./README.md).

## What this is

**Edulab** (brand, `src/lib/site.ts`; repo and storage keys stay `education-platform`; [terms, logo](./project/edulab-terms.md)): an independent Mongolian exam-preparation web app (Next.js App Router, Prisma, Better Auth, PostgreSQL; hosted on Vercel + Neon).
Students prepare through full timed mocks, untimed practice on the same mocks, workshops and labs, and a signed-in Workspace
with AI tools. Not affiliated with the College Board, IELTS or the Mongolian ЕШ; content is original practice material, mostly
awaiting teacher review. It is a hosted test pilot: payments are simulated, scores are raw (no SAT scaled score), except IELTS/TOEFL Writing and Speaking, which AI grades after the mock (practice bands).
LawTest/Lexlab is a separate service; this project only links to <https://lexlab.site/plan>.
Version **0.8** (`package.json`); next: 0.9 content audit, 1.0 real auth and payment ([versioning](./project/versioning.md)).

## Product surface

| Area | Where | What | Detail |
| --- | --- | --- | --- |
| Full mocks | `/exams/{sat,ielts,toefl,jlpt,hsk,topik,eesh}` | SAT 01–12, IELTS Academic 01–12, TOEFL iBT 01–12, JLPT N5/N4 ×3 each, HSK 1 and 2 ×6 each, TOPIK Ⅰ and Ⅱ ×6 each, 194 ЭЕШ papers; server timers, immutable attempt snapshots | [assessments](./project/assessments.md), one file per exam in [exams/](./project/exams/) |
| Free mocks | hub tiles | Ten half-length mocks, one per exam, any verified account | [free-mocks](./project/exams/free-mocks.md) |
| Practice mode | `/exams/<slug>/practice` | Any mock untimed, instant checks, DeepSeek assistant; the mock being sat is refused | [exam-tools](./project/exam-tools.md) |
| Plans and payments | `/workspace/plans`, `/subscribe/*`, `/checkout/*` | JLPT, HSK ₮19,900; ЭЕШ, SAT, TOPIK ₮29,900 (ЭЕШ sale ₮19,900, 2027 pass ₮89,000); SAT Pro ₮49,900; IELTS, TOEFL ₮39,900 / ₮59,900; 3 months −17%; mock ₮10,000 / 7 days; credit packs; simulated | [pricing-access](./project/pricing-access.md) |
| Accounts | `/login`, `/workspace/profile` | Better Auth email/password, Google OAuth, verification, recovery, five demo accounts | [accounts-auth](./project/accounts-auth.md) |
| Workspace | `/workspace/*` | Signed-in shell: Home, Dashboard, AI chat, Vocabulary, Exams, Review (AI coach), Workshop, Plans | [workspace](./project/workspace.md) |
| Language decks | `/labs/words/<deck>`, `/labs/{kana,pinyin,hangul}` | JLPT/HSK/TOPIK word decks, N5/N4 kanji decks, Kana, Pinyin and Hangul workshops; Ази хэл Basic/Pro | [language-decks](./project/language-decks.md) |
| Language reading, listening, writing | `/labs/{reading,listening}/jlpt\|hsk\|topik`, `/labs/writing/hsk\|topik` | AI short texts (8–13 credits), the mocks' reading, listening and writing by level, 20 full JLPT tests, TOPIK Writing Studio (AI review on the TOPIK marking) | [language-reading](./project/language-reading.md) |
| ЭЕШ Workshop | `/labs/eesh/<subject>`, `…/drill`, `…/forecast` | Format and topic points by year, weak topics, cross-year topic drill, backtested 2027 forecast | [eesh-workshop](./project/eesh-workshop.md) |
| SAT Workshop | `/labs/sat-*` | R&W and Math labs (441 questions), grammar, transitions, Desmos, score planner | [sat-workshop](./project/sat-workshop.md) |
| Time management | `/labs/pace/<exam>` | One timed section of a mock against its real time; key-free, unsaved | [pace-trainer](./project/pace-trainer.md) |
| English grammar | `/labs/grammar`, `/labs/sat-grammar`, `/labs/eesh/english/grammar` | 95 topics A1–C1, 624 items, the mocks' questions per topic | [english-grammar](./project/english-grammar.md) |
| Pro coaching | `/labs/progress`, `/labs/progress/drill` | Forecast, section trends, pass marks, weak-spot plan, study calendar; SAT skill drills | [pro-perks](./project/pro-perks.md) |
| Vocabulary | `/workspace/vocabulary` | Word bank, decks, AI file scan, pending words added from sittings, practice and Workshop, Leitner progress, quiz | [vocabulary](./project/vocabulary.md) |
| Exam from file | `/workspace/my-exams` | AI multiple-choice exam (5–40 questions) from a document or page photos; half-price retry | [my-exams](./project/my-exams.md) |
| Notifications | rail **Мэдэгдэл**, `/admin?tab=announcements` | In-app inbox; no email or push | [notifications](./project/notifications.md) |
| AI credits | rail meter, every AI button | One price list; free, plan and purchased buckets; hold-settle-refund ledger | [ai-credits](./project/ai-credits.md) |
| Reading Lab, book library | `/labs/ielts-reading`, `/labs/toefl-reading`, `/labs/library` | Fifteen IELTS Reading samples, the mocks' reading, credit-paid practices from own material; Pro students' own books | [reading-lab](./project/reading-lab.md) |
| Speaking Lab, Essay Studio | `/labs/{ielts,toefl}-{speaking,writing}` | AI partner and examiner (also in IELTS mocks), writing feedback; TOEFL tasks on the ETS 0–5 scale | [speaking-writing-labs](./project/speaking-writing-labs.md) |
| Listening Lab, workshops | `/labs/{ielts,toefl}-listening`, `/labs/mock/<skill>/<slug>`, `/workshops/<slug>` | Ten recorded IELTS and ten TOEFL Listening tests, the mocks' listening, four guided IELTS workshops | [product-surface](./project/product-surface.md) |
| Admin | `/admin`, `/admin/users/[id]`, `/admin/content/[key]` | Members, plans, payments, prices, credits, versioned content, audits, status | [admin-content](./project/admin-content.md) |
| Homepage, theme | `/`, `theme.css`, `globals.css` | Marketing page, light/dark theme, scratchpad | [ui-homepage](./project/ui-homepage.md), [homepage-media](./project/homepage-media.md) |

## Things that are easy to get wrong

- **One access rule** for mocks (`src/modules/subscriptions/mock-access.ts`): free mock, purchase, a covering plan, or this plan
  month's pick. Start, read, save, check, audio, practice and the review coach all use it. Never grant global paid access.
- **Content goes through versions.** Read runtime definitions through `src/modules/content/published.ts`; grading and review use
  the attempt's own snapshot, never current definitions.
- **Every DeepSeek call is wrapped by `chargeCredits`** (`src/modules/credits/service.ts`): hold, call, settle or refund. Prices
  live only in `credits/pricing.ts`. No AI answers while a timed sitting is open (`exams/active-sitting.ts`).
- **Answers, keys, explanations and listening scripts stay on the server** until a check or a submitted result.
- **Audio:** each recording set has its own folder, reader and route segment (Vercel's 250 MB function limit). Never overwrite a
  released recording set; add a revision.
- **Generated content:** `MockExmps/` (offline packs, one folder per exam) is never served or deployed. Site
  content is built by `scripts/build/build-*.mjs` into `assets/` (private, with keys) and `public/exam-assets/` (answer-free).
- **Schema changes are additive.** Vercel runs `migrate deploy` on every push; a dropping migration deletes hosted data. Unused
  tables from removed features stay ([removed](./project/removed.md)).
- **Next.js here differs from older versions:** read `node_modules/next/dist/docs/` before framework-specific code.
- **UI changes:** the owner picks layouts from wireframes, wants one accent colour (`--blue`), no serif titles, few hint texts.

## Code map

| Path | Holds |
| --- | --- |
| `src/app` | Pages and route handlers; `src/components`, `src/lib` (auth, session, API, config, email, db) |
| `src/modules/exams` | Sitting lifecycle, timers, scoring engine; `entrance/`, `hsk/`, `toefl/`, `topik/`, `free/` sub-catalogues; `exam-practice` is practice mode |
| `src/modules/{subscriptions,credits}` | Plans, picks, access rule, purchases; credit prices, buckets and ledger |
| `src/modules/{workspace,vocabulary,my-exams,reading-lab,workshops,listening-lab,toefl-listening,tutor}` | The feature of the same name |
| `src/modules/{documents,ai-images}` | Shared bounded file extraction and image-input rules for AI features |
| `src/modules/notifications` | Inbox service, notice texts and rules, the rail bell |
| `src/modules/{content,admin}` | Drafts and published versions; admin services, reports, exports, audit |
| `prisma`, `tests` | Schema and migrations; unit and Playwright suites |
| `scripts` | `check.mjs`; `build/` content builders, `audio/` recording and Whisper scripts, `accounts/`, `maintenance/`, `media/` |

Full table, scaling notes and load test: [architecture](./project/architecture.md). Setup, ports and env keys: [local-dev](./project/local-dev.md).

## Known limits

Pilot only: no live billing, raw scores, AI bands are estimates, content is unreviewed, scanned PDFs are refused (no OCR), local
PGlite says nothing about hosted capacity, retention/deletion/accessibility work is open. Full list: [limits](./project/limits.md).
