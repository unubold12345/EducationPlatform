# EducationPlatform — Operations

Current state, delivery rules and next actions, read every session. **Budget: under 130 lines and 12 KB.** Product facts:
[PROJECT.md](./PROJECT.md); every doc: [README](./README.md). Past work: [OPERATIONS_HISTORY.md](./OPERATIONS_HISTORY.md)
(search it, do not read it whole); log to 2026-11-05: `git show 2928af3:docs/OPERATIONS.md`.

## 1. Current state

- App version: **0.8.10** (`package.json`). Every push bumps it; roadmap 0.9 = content audit, 1.0 = real auth and payment ([versioning](./project/versioning.md)).
- Branch and only remote: `codex/education-foundation` on `unubold12345/EducationPlatform` (public; see Open items). Never reuse LawTest's remote.
- Hosted: <https://education-platform-seven-neon.vercel.app>, Vercel project `prj_MTzsdRQuLeMAjpUnvhScHcYnF37n`, region `sin1`.
  A push to the branch deploys to production. Latest push: **v0.8.10** (dark reference-led redesign, new homepage, phone exam tab rail and credit box, 2026-12-10).
- Hosted database: Singapore Neon through its pooled address (migrations too). The old US Neon database is read-only for
  rollback; do not resume writes to it.
- Hosted flags `true`: `AUTH_HOSTED_PILOT`, `AUTH_HOSTED_DEMO_ACCOUNTS`, `SPEAKING_LAB_ENABLED`, `AUTH_HOSTED_GMAIL`,
  `AUTH_REQUIRE_EMAIL_VERIFICATION`. Payments are simulated. Google, Gmail and `DEEPINFRA_API_KEY` are set in Vercel.
  `.env.vercel.local` is a stale snapshot.
- Local: PGlite on 51214/51215 (`npm run db:start`); verified build on 3001 (`npm run build`, then `next start -p 3001`, both in
  the main folder, since 2026-12-10; a rebuild there needs 3001 restarted); other agents preview on their own
  port (`next dev -p 3005`); `prod3006` in `.claude/launch.json` launches 3006; the check runner uses 3007.
- Local dev switch: `DEV_PRACTICE_DURING_MOCK=true` in `.env.local` opens practice mode during a timed mock (localhost pilot
  only; refused when hosted; `scripts/check.mjs` forces it off).
- Deliberately removed, do not restore: practice exercises, Dornod papers, official ЭЕШ papers, the roadmap page, the daily
  streak, the Workspace Library and own books ([project/removed.md](./project/removed.md)). The 40-paper 2026 EEC import exists only on the previous PC.

## 2. Open items

Owner actions:
1. Make the repository private. The withdrawn БҮТ papers (now in `../educationplatform-archive/`) print a no-copying notice in 2018 A and 2019 A.
2. Set the real plan prices (placeholders since 2026-11-20, listed in [pricing-access](./project/pricing-access.md)); say when
   JLPT, HSK and TOPIK get a Pro. 7-day mock purchases stay.
3. Audio and teacher reads: listen to the free mocks, JLPT audio revision 2 and forms
   04–06, all twelve TOPIK mocks and every HSK recording (all CosyVoice since 2026-12-03); each also needs a teacher of the language. The mobile API
   (`src/app/api/mobile/exams/**`, `home`) still says 3 JLPT mocks per level; leave it, mobile is on hold (AGENTS.md).
4. Complete one real Google sign-in with an owner-controlled account (only the authorization start is verified).
5. Buy a sender domain if wanted, then switch to Resend ([troubleshooting](./project/troubleshooting.md)).
6. Listen to one Speaking Lab partner on the hosted site from a phone. The DeepInfra key was pasted into a chat; consider replacing it.
7. Unused tables stay by owner choice: old exercise rows (2026-11-05), `StudyPlan`/`StudyDay` of the removed roadmap
   (2026-12-02). No dropping migration unless asked (`scripts/maintenance/purge-exercises.mjs` is available).
8. TOEFL: nobody has listened to the nine forms' synthetic recordings; listen to those `MockExmps/toefl-mocks/AUDIO.md` flags
   and get a teacher's read, above all of the 2026-11-27 rewrite (questions and 25 Lower clips).
9. Give the hosted site its own DeepSeek key: local and hosted share one, so `/admin?tab=ai` counts the other side's spend as unrecorded.
10. Search engines: built, switched off. Set `SITE_INDEXABLE=true` in Vercel when the site may be listed ([search-setup](./project/search-setup.md)).

For agents:
- Not verified on the hosted site: signed-in dashboard, admin, plans, picks, retries, free sittings, or a real sitting.
  `hosted_demo_smoke` last passed 2026-11-13 after `d67a969`; rerun only with owner approval.
- Any live AI call from a script goes through `aiFetch` in `scripts/lib/ai-call.mjs` (Python: `scripts/lib/ai_call.py`) with
  `AI_USAGE_AGENT="<tool> (<model>)"`, so it lands in the AI usage log; a bare provider `fetch` fails `tests/ai-usage.test.mjs`.
- Never run live: `tutor_smoke.py`; the practice assistant beyond one SAT reply; exam-from-file with a structure request.
  Real provider calls need owner approval.
- Found, not fixed (Reading Lab at 320 px, mobile app API, checkout): [limits](./project/limits.md#found-not-fixed).
- Teacher review is pending for all imported ЭЕШ papers and every other mock; 2022–2026 Mathematics and English references are
  third-party copies. Later: production billing, data retention, account deletion, accessibility audit.

## 3. Delivery rules

**Git.** Never commit, amend, push, tag, open a PR or deploy without explicit owner authorization; a request to implement is not
one. Before committing, inspect status, diff, recent log, branch and remote. Stage only intended files; exclude secrets, `.env*`,
logs, `artifacts/`, caches and generated output. Report local changes, commits, pushes and deployments separately.
Every push carries a version: bump PATCH in `package.json`/`package-lock.json` and start the pushed commit's subject with
`v0.8.N · ` ([versioning](./project/versioning.md)).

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
| Behaviour across routes (server/API, data, migrations, auth, layout structure, exam lifecycle, payments, publishing, shared logic) | `npm run check:all` | 5.5 min |

Groups: `core` · `vocabulary` · `decks` · `myexams` · `entrance` · `mocks` · `free` · `jlpt` · `hsk` · `sat` · `practice` ·
`admin` · `billing` · `account` · `ui` · `writing` · `notifications` · `topik`; what each covers: [local-dev](./project/local-dev.md#check-groups).
When unsure, run the affected group, not every group.

Manual only, with owner approval: `tutor_smoke`, `speaking_lab_smoke` (real providers), `hosted_demo_smoke` (after a deployment),
`auth_recovery_smoke` (3002). Inspect screenshots when UI changes. Never
weaken an assertion to pass; change one only when intended behaviour changed. Report only checks actually run.

**Invariants.** Keep owner, plan, exam, active-exam, quota, same-origin, ownership, bounded-body and verified-email checks on
the server. Never trust client scores, prices, user IDs, content versions or prompts. Never add timer, payment, grading or AI
bypasses (sole exception: admin skip, [assessments](./project/assessments.md)), or global paid access. Keep purchases, LEGACY grants, immutable attempt snapshots and exact-version grading. Provider
keys stay server-side; never send secrets, identity or scratch work to a model. The five demo addresses never become admins or
change shared data. Do not read LawTest/Lexlab code or data. Never fabricate scores, delivery, deployments or test results.

**Docs.** `AGENTS.md`, this file, `PROJECT.md` and `ACTIVE_WORK.md` are read every session: nothing detailed goes in them.
How a feature works goes in its `docs/project/` file (one exam: `project/exams/`), updated in place, no dated change notes; a
new doc gets a line in [README](./README.md). Add a `Recent` entry of at most 600 characters: agent and model, outcome, checks
run, what is unverified; no play-by-play. `Recent` holds five entries; move the oldest, unchanged, to the top of `OPERATIONS_HISTORY.md`.

## 4. Known problems

One line each; causes and fixes in [troubleshooting](./project/troubleshooting.md).
- **Local database drops** (`P1017`, `P1001`, `ECONNREFUSED`, `{"database":"down"}`): `npm run db:stop`, wait, `npm run db:start`; never reset. `P2028`/`08P01`: rerun once.
- **Database port drift**: `.env` and fixtures expect 51214; if Prisma moved it, fix `server.json` with owner approval.
- **Empty database after `db:start`** (`P2021` table does not exist): `prisma dev` fetches @latest daily; 0.26 (2026-12-03) runs PostgreSQL 19 and moves an older data folder aside as `.pglite.pg17.bak` instead of upgrading it. Never migrate over it: ask the owner, then copy the rows across (`artifacts/pg17-to-pg19.mjs`, git-ignored, main checkout).
- **Only one app on the local database** (PGlite has one connection): stop other previews before running suites.
- **Build replaces `.next`**: restart any running preview after a build. If `next dev` reload-loops, delete `.next/dev`.
- **Local change log** (`prisma-dev-nodejs/Data/durable-streams`) grows about 60 MB per `check:all`; move it aside above 1 GB.
- **Vercel build** runs generate, `migrate deploy`, `next build`, no seed; a failure with no app error can be transient (redeploy).
- **Hosted email**: a configured sender enforces verification for every non-demo account. Do not bulk-mark rows verified.

## 5. Provider notes

Gmail, Resend and hosted Google setup: [troubleshooting](./project/troubleshooting.md). Never print, commit or paste
secret values. Hosted and real-provider checks need explicit owner authorization.

## 6. Commands

```powershell
npm ci; npm run setup:env; npm run db:start; npm run db:migrate; npm run db:generate; npm run dev
npm run demo:accounts
npm run admin:grant -- qa-demo-01@example.invalid
```

## 7. Recent

Full entries, with attribution and verification limits, are at the top of [OPERATIONS_HISTORY.md](./OPERATIONS_HISTORY.md).
- **2026-12-11 · Claude Code (Fable 5.2) · Mobile app: look rebuilt on the owner's Lexlab phone design** ([note](./project/mobile-app.md)): Lexlab's layout, Inter and sizes with darker colours and a gold accent; rows in hairline cards replace tile grids; outline icon font; sign-in is logo, fields, one button, links; the question counter sits on the exam top bar. Fixed: a refused start shows the server's reason. Checks: app sync + typecheck, Expo web at 390 px, dark and light. No phone run. Pushed to the new private repo `EdulabMobile`; mobile is on hold again until the site is published.
- **2026-12-11 · Claude Code (Opus 5.5, with subagents) · Mobile app caught up and redesigned dark** ([note](./project/mobile-app.md)): owner asked in chat, lifting the hold for this task. The sibling app now has every Workshop area, Dashboard, inbox, TOEFL/TOPIK sittings and Progress as native screens, styled on measured references, hint texts removed; new read-only `/api/mobile/**` routes. Website: TOEFL checkout line, informal endings in 38 strings and the Pro tips. Checks: `npm run check`, `check -- billing ui`, app sync + typecheck, Expo web at 390 px. No phone or emulator run.
- **2026-12-10 · Claude Code (Opus 5.5) · Dark reference-led redesign and a new homepage** ([note](./project/ui-homepage.md)): owner: "very modern darker themed … only reference websites", then "change the main website homepage completely". Values measured on Linear, Raycast, Vercel, Cursor, Partiful: Geist + Geist Mono, dark by default (#08090a), pill buttons, keycap answer letters, one signal orange. Homepage: the seven exam names as the h1, an exam explorer (keys 1–7), a price table. Checks: `ui core billing admin`, then `ui admin sat` after a file-field fix; passed. Pushed as v0.8.10.
- **2026-12-10 · Claude Code (Fable 5.2) · Phones: exam tab rail, credit box, homepage** ([note](./project/product-surface.md#phone-screen-review-2026-12-10-claude-code-fable-52-owner-investigate-every-problem-on-mobile-then-fix-it)): phones only. Workshop and Plans exam tabs are one rail of seven cells, no sideways scroll; the credit packs sit three across with a full-width button; the homepage was reordered and cut by a third at 390 px (since replaced). Desktop unchanged. `npm run check -- ui billing admin core sat` passed. Pushed in v0.8.10.
- **2026-12-10 · Claude Code (Fable 5.2) · Two-column card grids on phones** ([note](./project/product-surface.md#phone-screen-review-2026-12-10-claude-code-fable-52-owner-investigate-every-problem-on-mobile-then-fix-it)): owner: "i hoped that will see two column grid in exams and workshops page". The `/exams` tickets and the Workshop tiles go two across at phone width, smaller; `/exams` is 1,493 px tall at 390 px (was 2,578). Exam hub mock cards are still one per line. `npm run check -- hsk sat decks entrance core mocks` passed. Pushed as v0.8.9; on 3001.
- **2026-12-10 · Claude Code (Fable 5.2) · Phone-screen review, eight layout faults fixed** ([note](./project/product-surface.md#phone-screen-review-2026-12-10-claude-code-fable-52-owner-investigate-every-problem-on-mobile-then-fix-it)): owner: "investigate every problem on mobile, then fix it", "sidebar on phone becoming scrollable". Every page swept at 390/320 px. Fixed: composer selects, Writing Lab timer, profile rows, Reading Lab overflow, quiz bars, iPhone field zoom (untested), phone menu fits. `check -- ui writing account core sat notifications` passed. Pushed as v0.8.8; on 3001.
