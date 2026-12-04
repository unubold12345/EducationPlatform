# EducationPlatform — Operations

Current state, delivery rules and next actions, read every session. **Budget: under 130 lines and 12 KB.** Product facts:
[PROJECT.md](./PROJECT.md); every doc: [README](./README.md). Past work: [OPERATIONS_HISTORY.md](./OPERATIONS_HISTORY.md)
(search it, do not read it whole); log to 2026-11-05: `git show 2928af3:docs/OPERATIONS.md`.

## 1. Current state

- App version: **0.8.5** (`package.json`). Every push bumps it; roadmap 0.9 = content audit, 1.0 = real auth and payment ([versioning](./project/versioning.md)).
- Branch and only remote: `codex/education-foundation` on `unubold12345/EducationPlatform` (public; see Open items). Never reuse LawTest's remote.
- Hosted: <https://education-platform-seven-neon.vercel.app>, Vercel project `prj_MTzsdRQuLeMAjpUnvhScHcYnF37n`, region `sin1`.
  A push to the branch deploys to production. Latest push: **v0.8.5** (grammar separated by exam, 2026-12-04), on `1140ea4`
  v0.8.4.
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
1. Make the repository private. The withdrawn БҮТ papers (now in `../educationplatform-archive/`) print a no-copying notice in 2018 A and 2019 A.
2. Set the real plan prices (placeholders since 2026-11-20, listed in [pricing-access](./project/pricing-access.md)); say when
   JLPT, HSK and TOPIK get a Pro. 7-day mock purchases stay.
3. Audio and teacher reads: listen to the free mocks, JLPT audio revision 2 and forms
   04–06, all twelve TOPIK mocks and every HSK recording (all CosyVoice since 2026-12-03); each also needs a teacher of the language. The mobile API
   (`src/app/api/mobile/exams/**`, `home`) still says 3 JLPT mocks per level.
4. Complete one real Google sign-in with an owner-controlled account (only the authorization start is verified).
5. Buy a sender domain if wanted, then switch to Resend ([troubleshooting](./project/troubleshooting.md)).
6. Listen to one Speaking Lab partner on the hosted site from a phone. The DeepInfra key was pasted into a chat; consider replacing it.
7. Unused tables stay by owner choice: old exercise rows (2026-11-05), `StudyPlan`/`StudyDay` of the removed roadmap
   (2026-12-02). No dropping migration unless asked (`scripts/maintenance/purge-exercises.mjs` is available).
8. TOEFL: nobody has listened to the nine forms' synthetic recordings; listen to those `MockExmps/toefl-mocks/AUDIO.md` flags
   and get a teacher's read, above all of the 2026-11-27 rewrite (questions and 25 Lower clips).
9. Give the hosted site its own DeepSeek key: local and hosted share one, so `/admin?tab=ai` counts the other side's spend as unrecorded.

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
- **2026-12-04 · Claude Code (Fable 5.2) · Grammar: ЭЕШ plan on the ЭЕШ page only** ([grammar](./project/english-grammar.md)): owner: test2 (ЭЕШ plan) still opened other exams' grammar. The v0.8.3 rule opened 67 of 95 topics everywhere. Now the ЭЕШ plan opens its topics only on `/labs/eesh/english/grammar`; IELTS, TOEFL, SAT and unfiltered pages lock like a free account. Then (owner: "separate them") each exam's grammar page lists only its own topics, with no filter to the other exams. Browser test with an ЭЕШ-plan account. Checks: lint, typecheck, unit 619/619, entrance, sat. Pushed in v0.8.5.
- **2026-12-04 · Claude Code (Fable 5.2) · Grammar and TOEFL Writing access** ([grammar](./project/english-grammar.md), [labs](./project/speaking-writing-labs.md)): owner. The ЭЕШ plan opened the whole grammar handbook; it now opens only topics the ЭЕШ papers use. TOEFL Writing: a free account gets Email and Discussion (credits); Build a Sentence and the expert review stay with the plan, its sets sent by the server only then. The decks suite and stale "5 samples" copy (15 now) were updated after. Checks: lint, typecheck, unit 619/619, sat, entrance, decks. Pushed in v0.8.3; the later updates in v0.8.4.
- **2026-12-04 · Claude Code (Fable 5.2) · Homepage trim**: owner screenshots. Removed from the homepage: the closing call to action, the Lexlab card (still on `/programs`), the Free and single-mock rows with the pilot-payment note, and the Workspace photo (the section is one column now). Restore: `artifacts/design-backups/design-backup-2026-12-04-home-trim/restore.ps1`. `browser_smoke` checks the Lexlab card on `/programs`. Checks: lint, typecheck, unit, ui, core. Not committed; not on 3001.
- **2026-12-04 · Claude Code (Fable 5.2) · Keyed re-review until clean** ([JLPT](./project/exams/jlpt.md)): owner: "recheck until there are no more problems", then "one more time". Nine rounds; in the ninth, Sonnet reviewers wrote a note per item (9,235 items) and re-read changed papers: no wrong key. Fixed over all rounds: free JLPT N4 answer numbers, JLPT lines re-recorded or cut (N4-01 L21, N5-01 L11), TOPIK II 02 Part 4 re-recorded, SAT, TOEFL, IELTS, Reading Lab wording, about forty explanations. Checks: lint, typecheck, unit, jlpt, topik, toefl, mocks, free. Not committed; not on 3001.
- **2026-12-04 · Claude Code (Fable 5.2) · Review fixes: mocks and Workshops** ([JLPT](./project/exams/jlpt.md)): owner: "fix everything". `jlpt-n5-01` L01 now asks what the woman buys (one VoxCPM2 narrator line spliced into Part 1; revision 1 frozen). Reworded: three JLPT N4 items, the SAT "As a result" item (forms 02–09), a TOPIK Workshop option, Reading Lab 07 item 32, IELTS 02 "Verral" and 03 "Navajo Tribal Park". Other notes re-read: no defect. Changed items re-solved key-free: all match. Checks: lint, typecheck, unit 619/619, jlpt, sat, topik, mocks. Not committed; not on 3001.
- **2026-12-04 · Claude Code (Fable 5.2) · Review of mocks and Workshops, report only**: owner request; ЭЕШ and HSK left out. Key-free solves (Claude Sonnet) of 9,235 items: IELTS, JLPT, SAT, TOEFL, TOPIK mocks and free papers, and the JLPT, TOPIK, IELTS and TOEFL lab tests and SAT practice tests. 44 answers differed from the keys; each was read and every key stands. One defect: `jlpt-n5-01` L01 asks what the man buys, but the woman orders. Minor notes are in the owner report. Nothing changed. No checks run.
- **2026-12-03 · Claude Code (Fable 5.2) · HSK fixes and CosyVoice recordings** ([HSK](./project/exams/hsk.md#hsk-fixes-after-the-format-check-2026-12-03-claude-code-fable-52)): owner request. HSK 1 Listening Part 2 is question → reply (30 mock, 25 Workshop items); Workshop Part 4 is statement + 问; free HSK 1 is a half 3.0 paper. All HSK audio re-recorded with CosyVoice (old sittings keep theirs), Whisper flags none. Three blind-solve rounds of all 1,070 items, every flag fixed; the last found no defect. Checks: lint, typecheck, unit 619/619, hsk, free, decks (copy). No human listening. Not committed.
