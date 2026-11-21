# EducationPlatform — Operations

Current state, delivery rules and next actions. **Budget: this file stays under 130 lines and 12 KB**; it is read at the start of
every session. Product facts: [PROJECT.md](./PROJECT.md) and `docs/project/`. Past work: [OPERATIONS_HISTORY.md](./OPERATIONS_HISTORY.md)
(search it, do not read it whole); log to 2026-11-05: `git show 2928af3:docs/OPERATIONS.md`.

## 1. Current state

- Branch and only remote: `codex/education-foundation` on `unubold12345/EducationPlatform` (public; see Open items). Never reuse LawTest's remote.
- Hosted: <https://education-platform-seven-neon.vercel.app>, Vercel project `prj_MTzsdRQuLeMAjpUnvhScHcYnF37n`, region `sin1`.
  A push to the branch deploys to production. Latest pushed code: all pending work through the grammar handbook and the Library removal (2026-11-22, after `04627b3`; one additive migration, `20261120200000_exam_plans_and_terms`); previous push `04627b3` (homepage redesign).
- Hosted database: Singapore Neon through its pooled address (migrations too). The old US Neon database is read-only for
  rollback; do not resume writes to it.
- Hosted flags `true`: `AUTH_HOSTED_PILOT`, `AUTH_HOSTED_DEMO_ACCOUNTS`, `SPEAKING_LAB_ENABLED`, `AUTH_HOSTED_GMAIL`,
  `AUTH_REQUIRE_EMAIL_VERIFICATION`. Payments are simulated. Google, Gmail and `DEEPINFRA_API_KEY` are set in Vercel.
  `.env.vercel.local` is a stale snapshot.
- Local: PGlite on 51214/51215 (`npm run db:start`); verified build on 3001 (`npm start`); other agents preview on their own
  port (`next dev -p 3005`); `prod3006` in `.claude/launch.json` launches 3006; the check runner uses 3007.
- Local dev switch: `DEV_PRACTICE_DURING_MOCK=true` in `.env.local` opens practice mode during a timed mock (localhost pilot
  only; refused when hosted; `scripts/check.mjs` forces it off).
- Deliberately removed, do not restore: practice exercises, Dornod papers, official ЭЕШ papers, the roadmap page, the daily
  streak, the Workspace Library and own books ([project/removed.md](./project/removed.md)). The 40-paper 2026 EEC import exists only on the previous PC.

## 2. Open items

Owner actions:
1. Make the repository private. `reference/` holds the withdrawn БҮТ papers; 2018 A and 2019 A print a no-copying notice.
2. Set the real plan prices (2026-11-20 placeholders): every exam's plan ₮29,900, SAT/IELTS/TOEFL Pro ₮59,900, three months ₮79,900 / ₮159,900 (about 11% off); say when JLPT, HSK and TOPIK get a Pro. 7-day mock purchases stay.
3. Audio: listen to the free mocks (HSK free item 1 was misheard by Whisper) and to JLPT audio revision 2 (VoxCPM2 narrator, 2026-11-16; forms 04–06 added 2026-11-19 with new Kokoro dialogue takes), and to the TOPIK mocks (VoxCPM2, 2026-11-18) and HSK forms 04–06 (Kokoro, 2026-11-19; they also need a Chinese teacher's review). JLPT forms 04–06 also need a Japanese teacher's review; the mobile API (`src/app/api/mobile/exams/**`, `home`) still says 3 JLPT mocks per level and has no 04–06 themes.
4. Complete one real Google sign-in with an owner-controlled account (only the authorization start is verified).
5. Buy a sender domain if wanted, then switch to Resend ([troubleshooting](./project/troubleshooting.md)).
6. Listen to one Speaking Lab partner on the hosted site from a phone. The DeepInfra key was pasted into a chat; consider replacing it.
7. Old exercise rows stay in Neon by owner choice (2026-11-05); keep the tables, no dropping migration unless asked
   (`scripts/purge-exercises.mjs` is available).
8. TOEFL: the nine forms are on the site (2026-11-18) with synthetic recordings nobody has listened to; listen to the ones `MockExmps/TOEFL/AUDIO.md` flags and get a teacher's read.
9. Give the hosted site its own DeepSeek key: local and hosted share one, so `/admin?tab=ai` counts the other side's spend as unrecorded. The tab reaches the hosted site only after an authorized deploy.

For agents:
- Not verified on the hosted site: signed-in dashboard, admin, plans, picks, retries, free sittings, or a real sitting.
  `hosted_demo_smoke` last passed 2026-11-13 after `d67a969`; rerun only with owner approval.
- Any live AI call from a script goes through `aiFetch` in `scripts/lib/ai-call.mjs` (Python: `scripts/lib/ai_call.py`) with
  `AI_USAGE_AGENT="<tool> (<model>)"`, so it lands in the AI usage log; a bare provider `fetch` fails `tests/ai-usage.test.mjs`.
- Never run live: `tutor_smoke.py`; the practice assistant beyond one SAT reply; exam-from-file with a structure request.
  Real provider calls need owner approval.
- Unused code kept on purpose (ask before deleting): roadmap planner, `roadmap` credit action, `StudyPlan`/`StudyDay` tables.
- Found, not fixed: the Reading Lab library scrolls sideways at 320 px with a saved practice. The mobile hub route (`api/mobile/exams/programs/[program]`) labels HSK 2 mocks "HSK 1" and counts progress by `hsk1-` ids. The mobile API has no TOEFL or TOPIK program. Checkout prints the IELTS format line for TOEFL mocks.
- Not runnable here: `auth_recovery_smoke.py` (`artifacts/start-auth-recovery.mjs` is not on this machine).
  `vocabulary_smoke` cannot pass on `next dev` (StrictMode closes `modal.tsx`).
- Cleanup: unused exercise CSS in `theme.css`, `globals.css`, `programs.css`.
- Teacher review is pending for all imported ЭЕШ papers and every other mock; 2022–2026 Mathematics and English references are
  third-party copies. Later: production billing, data retention, account deletion, accessibility audit.

## 3. Delivery rules

**Git.** Never commit, amend, push, tag, open a PR or deploy without explicit owner authorization; a request to implement is not
one. Before committing, inspect status, diff, recent log, branch and remote. Stage only intended files; exclude secrets, `.env*`,
logs, `artifacts/`, caches and generated output. Report local changes, commits, pushes and deployments separately.

**Agents.** Several agents share this repo. Claim work in [ACTIVE_WORK.md](./ACTIVE_WORK.md), recheck it before builds, preview
restarts, database changes, commits or pushes, and remove the row when done. Never edit, revert or re-attribute another agent's work.

**Checks.** Run only what the change needs; the runner stops at the first failure and starts its own server on 3007:

| When | Command | Time |
| --- | --- | --- |
| Docs only | `git diff --check` and a secret scan | seconds |
| Any code change | `npm run check` (lint, typecheck, unit) | 10 s |
| Shared presentation only (footer, header chrome, type, spacing, colour, copy) | `npm run check -- ui`, then open one marketing page, one exam page and `/login` at 1440/390/320 | 30–40 s |
| A browser area changed | `npm run check -- <group>` | 15 s to 2 min |
| Before an authorized push | `npm run check:push` (build + core); add affected groups | 1.5 min |
| Behaviour across routes (server/API, data or migrations, auth/session, route or layout structure, exam lifecycle/timers/grading, payments/entitlements, publishing, shared component logic) | `npm run check:all` | 5.5 min |

Groups: `core` (routing, sessions, layout, exam engine) · `vocabulary` · `decks` (JLPT/HSK decks, Workshop tabs) · `myexams` (exam from file) · `entrance` (ЭЕШ mocks, hub,
withdrawn-paper 404s) · `mocks` (added SAT/IELTS forms, Гадаад хэл picks) · `free` (free mocks, their audio) · `jlpt` · `hsk` · `sat` (SAT Workshop)
(also the `/exams` grid) · `practice` (practice mode, assistant, sitting tools) · `admin` (admin, publishing) · `billing` (plans,
prices, checkout, access, picks) · `account` (profile, password, demo accounts) · `ui` (theme, global CSS, chrome, homepage, copy) ·
`writing` (Essay Studio) · `notifications` (inbox, announcements) · `topik` (TOPIK mocks and audio; not the Workshop tab). Reading Lab and the mock AI examiner have no browser suite. When unsure, run the affected group, not every group.

Manual only, with owner approval: `tutor_smoke`, `speaking_lab_smoke` (real providers), `hosted_demo_smoke` (after a deployment),
`auth_recovery_smoke` (3002). No pauses between suites (sign-up allows 60 per minute). Inspect screenshots when UI changes. Never
weaken an assertion to pass; change one only when intended behaviour changed. Report only checks actually run.

**Invariants.** Keep owner, plan, exam, active-exam, quota, same-origin, ownership, bounded-body and verified-email checks on
the server. Never trust client scores, prices, user IDs, content versions or prompts. Never add timer, payment, grading or AI
bypasses (sole exception: admin skip, [assessments](./project/assessments.md)), or global paid access. Keep purchases, LEGACY grants, immutable attempt snapshots and exact-version grading. Provider
keys stay server-side; never send secrets, identity or scratch work to a model. The five demo addresses never become admins or
change shared data. Do not read LawTest/Lexlab code or data. Never fabricate scores, delivery, deployments or test results.

**Docs.** Keep the startup set small: `AGENTS.md`, this file, `PROJECT.md` and `ACTIVE_WORK.md` are read every session, so nothing
detailed goes in them. Put how a feature works in its `docs/project/<topic>.md` file (update the text in place; do not append dated
change notes). Add a `Recent` entry here of at most 600 characters: agent and model, outcome, checks run, what is unverified. No
play-by-play. `Recent` holds five entries; move the oldest, unchanged, to the top of `OPERATIONS_HISTORY.md`.

## 4. Known problems

One line each; causes and fixes in [project/troubleshooting.md](./project/troubleshooting.md).
- **Local database drops** (`P1017`, `P1001`, `ECONNREFUSED`, `{"database":"down"}`): `npm run db:stop`, wait, `npm run db:start`; never reset. `P2028`/`08P01`: rerun once.
- **Database port drift**: `.env` and fixtures expect 51214; if Prisma moved it, fix `server.json` with owner approval.
- **Only one app on the local database** (PGlite has one connection): stop other previews before running suites.
- **Build replaces `.next`**: restart any running preview after a build. If `next dev` reload-loops, delete `.next/dev`.
- **Local change log** (`prisma-dev-nodejs/Data/durable-streams`) grows about 60 MB per `check:all`; move it aside above 1 GB.
- **Vercel build** runs generate, `migrate deploy`, `next build`, no seed; a failure with no app error can be transient (redeploy).
- **Hosted email**: a configured sender enforces verification for every non-demo account. Do not bulk-mark rows verified.

## 5. Provider notes

Gmail, Resend and hosted Google setup: [project/troubleshooting.md](./project/troubleshooting.md). Never print, commit or paste
secret values. Hosted and real-provider checks need explicit owner authorization.

## 6. Commands

```powershell
npm ci; npm run setup:env; npm run db:start; npm run db:migrate; npm run db:generate; npm run dev
npm run demo:accounts
npm run admin:grant -- qa-demo-01@example.invalid
```

## 7. Recent

Full entries, with attribution and verification limits, are at the top of [OPERATIONS_HISTORY.md](./OPERATIONS_HISTORY.md).
- **2026-11-22 · Claude Code (Opus 5.5) · Library removed** ([removed](./project/removed.md)): owner request. `/workspace/library` (graded classics and own PDF/EPUB books), its APIs, modules, rail tab, return path, Pro plan line, `pdfjs-dist` and the `Book`/`BookPart` models are gone; the uncommitted books migration was deleted and both tables dropped locally (owner choice). Owner approved editing the grammar agent's `paths.ts`/`return-path.ts` lines. `npm run check` passed; on dev 3008 a scratch check saw the routes 404 and the rail, progress, drill and plans pages without it. Not committed.
- **2026-11-21 · Claude Code (Opus 5.5) · Own books** ([removed](./project/removed.md)): owner request. Students upload a PDF or EPUB (40 MB; Basic 1, Pro 3, free 0) on the Library page and read it page by page: pdf.js by range, EPUB rebuilt from an allowlist in screen columns, contents, tones, saved place. Owner-only, rights box, DRM/password files refused, closed in timed sittings. Additive migration applied locally. `npm run check` and build passed; on 3001 `books`, `language_decks` passed, `sat_workshop`/`eesh_workshop` fail on the grammar agent's new layout. 3001 then stopped. Not committed.
- **2026-11-21 · Claude Code (Opus 5.5) · English grammar handbook, workshop layouts** ([english-grammar](./project/english-grammar.md)): owner requests. One handbook replaces the per-exam grammar lessons: 95 topics A1–C1, 624 items, exam use per topic, 972 mock questions by topic. Grammar and SAT books use the JLPT deck layout, ЭЕШ and SAT tool pages the JLPT reading layout. Blind solve 356/357. 2026-11-22: `npm run check:all` passed, 3001 rebuilt (local DB down once after 3001 stopped; restart fixed it); pushed with all pending work. Eesh pace smoke flaked 2/6 on dev. Backup in artifacts.
- **2026-11-21 · Claude Code (Opus 5.5) · IELTS, TOEFL and ЭЕШ English grammar lessons** ([english-grammar](./project/english-grammar.md)): owner request. `/labs/ielts-grammar` (15 topics), `/labs/toefl-grammar` (14), `/labs/eesh/english/grammar` (18): 235 original items, SAT lesson engine; first topic free, then the exam's plan, keys server-side. Mock analysis: ЭЕШ 650 grammar items by topic and year, TOEFL foci, IELTS tasks. Blind solve 235/235. `npm run check` passed. Owner then asked: 3011 stopped, build passed, 3001 restarted, listening checked there. Not teacher-reviewed. Not committed.
- **2026-11-21 · Claude Code (Opus 5.5) · JLPT/HSK/TOPIK listening workshop** ([language-reading](./project/language-reading.md)): owner request. Workshop tile «Сонсох дасгал» → `/labs/listening/jlpt|hsk|topik`: the mocks' 聴解 / 听力 / 듣기 grouped by level (33 mocks), each opened in practice mode narrowed to listening (per-question audio, transcript after a check); exam plan and sitting gate. `npm run check`: typecheck stops on the grammar agent's missing books, rest clean, 472 unit pass; subscriptions and language_decks suites and a scratch check passed on dev 3011. No build. Not committed.
