# EducationPlatform — Operations

Current state, delivery rules and next actions, read every session. **Budget: under 130 lines and 12 KB.** Product facts:
[PROJECT.md](./PROJECT.md); every doc: [README](./README.md). Past work: [OPERATIONS_HISTORY.md](./OPERATIONS_HISTORY.md)
(search it, do not read it whole); log to 2026-11-05: `git show 2928af3:docs/OPERATIONS.md`.

## 1. Current state

- App version: **0.8.6** (`package.json`). Every push bumps it; roadmap 0.9 = content audit, 1.0 = real auth and payment ([versioning](./project/versioning.md)).
- Branch and only remote: `codex/education-foundation` on `unubold12345/EducationPlatform` (public; see Open items). Never reuse LawTest's remote.
- Hosted: <https://education-platform-seven-neon.vercel.app>, Vercel project `prj_MTzsdRQuLeMAjpUnvhScHcYnF37n`, region `sin1`.
  A push to the branch deploys to production. Latest push: **v0.8.6** (review fixes and live mock sittings, 2026-12-05).
- Hosted database: Singapore Neon through its pooled address (migrations too). The old US Neon database is read-only for
  rollback; do not resume writes to it.
- Hosted flags `true`: `AUTH_HOSTED_PILOT`, `AUTH_HOSTED_DEMO_ACCOUNTS`, `SPEAKING_LAB_ENABLED`, `AUTH_HOSTED_GMAIL`,
  `AUTH_REQUIRE_EMAIL_VERIFICATION`. Payments are simulated. Google, Gmail and `DEEPINFRA_API_KEY` are set in Vercel.
  `.env.vercel.local` is a stale snapshot.
- Local: PGlite on 51214/51215 (`npm run db:start`); verified build on 3001 (`next start` from the detached tree
  `.claude/worktrees/preview-3001d` = this branch plus the Edulab rename `70a99805`, last rebuilt 2026-12-08; finished work is
  cherry-picked into it, then built and restarted); other agents preview on their own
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
- **2026-12-08 · Claude Code (Opus 5.5) · JLPT, HSK and TOPIK Workshops reviewed** ([tests](./project/language-reading.md#workshop-review-owner-request-2026-12-08-claude-code-opus-55), [decks](./project/language-decks.md#line-breaks-on-phones-2026-12-08-claude-code)): owner: "Check and review all hsk, jlpt, topik, workshops, recheck until there are nothing to fix". 60 tests solved blind and key-reviewed; pages, clips, marking, pace, decks checked. Fixed: JLPT N4 test 04 q1 (いただく toward own uncle); words split mid-word on phones. `npm run check -- decks jlpt topik` passed. Committed, not pushed.
- **2026-12-08 · Claude Code (Opus 5.5) · Reading Lab order, hint texts removed** ([reading-lab](./project/reading-lab.md), [pace](./project/pace-trainer.md)): owner: "Show exercises from file section in top in ielts, toefl reading lab", "Remove all those useless hint texts". IELTS and TOEFL Reading Lab open with own practice and saved practices. Removed: Reading Lab fine print and library line, TOPIK/HSK writing leads, ЭЕШ subject notes, pace leads and picker hints. `npm run check` and `-- sat entrance` passed; seen on dev3005 and 3001. Committed, not pushed; on 3001.
- **2026-12-08 · Claude Code (Fable 5.2) · SAT Mocks 10–12 and TOEFL Mocks 10–12** ([SAT](./project/exams/sat.md#mocks-1012-2026-12-08), [TOEFL](./project/exams/toefl.md#mocks-1012-2026-12-08)): owner: "Make three more SAT and TOEFL mocks … recheck until there are no more fixes". SAT forms hand-written, rewritten twice to Bluebook level; TOEFL forms recorded with CosyVoice in eight new voices. Solves and keyed reviews repeated until a round found nothing; no wrong key in any. `npm run check -- sat mocks toefl decks billing core` passed. Committed, not pushed; on 3001 with the studios below.
- **2026-12-08 · Claude Code (Opus 5.5) · Free writing in the TOEFL and TOPIK studios** ([TOEFL](./project/speaking-writing-labs.md#toefl-essay-studio-and-toefl-speaking-2026-11-19), [TOPIK](./project/language-reading.md)): owner: "free writing for toefl and topik like ielts", "fix the leftovers". Own-topic tab with AI check and review: TOEFL 0–5 for every account, TOPIK on the 54 marking. Also: saved reviews apply only to the same prompt or topic, TOPIK page uses the server's check, Build a Sentence fits 320 px. `npm run check` passed; seen on dev3008 (2 live calls). Not committed.
- **2026-12-08 · Claude Code (Opus 5.5) · TOPIK Writing Studio and 쓰기 grade** ([studio](./project/language-reading.md#topik-writing-studio-owner-request-2026-12-08-claude-code), [grade](./project/exams/topik.md#writing-ai-grade-owner-request-2026-12-08-claude-code)): owner: "update writing lab like ielts and toefl that can review by ai". `/labs/writing/topik`: 51–54 studio with AI review on the TOPIK marking. TOPIK Ⅱ results grade 51–54 free (in the /300); sliders gone. `npm run check` passed; studio seen on dev3008 (5 live calls); results page not seen, `topik_smoke` not run. Not committed.
