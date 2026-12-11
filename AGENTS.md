# EducationPlatform agent entry

Workspace: `C:/Users/Hitech/Desktop/codes/educationplatform`.

Read [docs/OPERATIONS.md](./docs/OPERATIONS.md) first, then [docs/PROJECT.md](./docs/PROJECT.md). Both are short on
purpose. Feature detail is in `docs/project/<topic>.md` (one file per exam in `docs/project/exams/`; every doc is listed in
[docs/README.md](./docs/README.md)): open only the files for the area your task touches, and search
`docs/OPERATIONS_HISTORY.md` instead of reading it whole.
These two files replace the former `HANDOFF.md`, `readme.md`, `rules.md`, `start.md` and detailed
`AGENTS.md`; do not recreate or update those retired files.

Before starting any task, read [docs/ACTIVE_WORK.md](./docs/ACTIVE_WORK.md), claim your work there,
and check it again before builds, preview restarts, database changes, commits or pushes.
If a new owner task would collide with another agent's claimed files or shared resources, or could
interrupt its work, warn the owner and wait for a decision before starting.

Non-negotiables:

- Never commit, push or deploy without explicit owner authorization. Inspect status, diff, branch and
  remote; stage only authorized files; exclude secrets, logs, artifacts, caches and generated output.
- Preserve ignored `.env`/`.env.local` and all uncommitted work. Never print or commit secret values.
- Read installed Next.js guides in `node_modules/next/dist/docs/` before framework-specific code.
- Keep owner, plan, exam, active-exam, quota, same-origin, ownership and verified-email checks
  server-side. Never add timer, payment, grading or AI bypasses. One owner-approved exception (2026-11-19): admins may
  skip or finish their own timed sittings (`skipMock`, server-checked, audited, marked on the result).
- Run only the checks `docs/OPERATIONS.md` requires for the change type (`npm run check`). Report only checks
  actually run.
- Record outcomes in `docs/OPERATIONS.md` as one entry of at most 600 characters, naming your tool and model; put feature
  detail in the matching `docs/project/` file. Never re-attribute another agent's work or paste play-by-play there.
- Every push carries a version number: bump PATCH and prefix the commit subject `v0.8.N · `
  ([docs/project/versioning.md](./docs/project/versioning.md)). The app is 0.8; 0.9 = content audit, 1.0 = real auth and payment.
- Work on and review current material only. Old material nothing uses (finished reviews, withdrawn papers, retired
  mocks, stale worktrees) is in `../educationplatform-archive/`: never review, fix or rebuild it. Start a worktree from
  the current `codex/education-foundation` tip, not from an older one.
- The mobile app is on hold until the web app is published (owner 2026-12-08, again 2026-12-11): never touch mobile code. That is the sibling folder
  `../educationplatform-mobile` and, in this repository, `src/app/api/mobile/**`, `src/lib/mobile-origin.ts` and
  `tests/mobile-origin.test.mjs`. No edits, fixes, refactors, new routes or updates to match a web change, and no mobile
  work started or reviewed. If a web change cannot be made without changing one of those files, stop and ask the
  owner. The owner says when the hold ends.
- Do not mention the mobile app until the web app is fully published (owner 2026-12-05; the owner says when that is): not
  in site copy, reviews, findings, reports or questions to the owner. Its existing routes and their checks stay as they are.
- Keep LawTest/Lexlab completely separate; this project only links to <https://lexlab.site/plan>.
- Payments are simulated and hosted accounts are a test pilot.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
