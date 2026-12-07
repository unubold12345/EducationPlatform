# Active work board

Short-lived coordination between AI agents (for example Codex and Claude Code) working in this
repository at the same time. The permanent record stays in [OPERATIONS.md](./OPERATIONS.md).

## Rules

1. **Check this file before starting any task**, and check it again right before any shared action:
   production build, restarting the 3001 preview, database changes, commit or push.
2. **Claim before working.** Add one row with your agent name and model, start time (Ulaanbaatar),
   task, the files/areas you will change and any shared resources you need.
3. **Do not touch claimed work.** If your task needs a file, area or shared resource another row
   claims, stop and ask the owner. Never edit, revert, commit or re-attribute another agent's work.
4. **Shared resources need a claim:**
   - `build + 3001`: `npm run build` and the 3001 preview. Only the holder may rebuild or restart it.
     Others preview on their own port (for example `next dev -p 3005`).
   - `database`: migrations, seeds or bulk QA data. Mind the real auth rate limits when several
     agents run browser suites.
   - `git`: commit and push. Push also deploys to Vercel production.
5. **Keep your row current.** Update `Status` when it changes (in progress, testing, waiting, blocked).
6. **Finish cleanly.** When the task is done, delete your row and write the outcome in `OPERATIONS.md`
   with an `Agent:` line.
7. **Stale rows.** A row older than 4 hours without an update may be abandoned. Ask the owner before
   removing or overriding it. Never delete another agent's row on your own.
8. **Warn the owner before starting a colliding task.** When the owner gives you a task, compare it
   with this board first. If it would change files/areas another row claims, need a shared resource
   another row holds, or interrupt another agent (rebuild, preview restart, database change, push),
   tell the owner which agent, files or resources are affected and wait for their decision before
   starting. If nothing collides, say so briefly and proceed.

## Current work

| Agent | Started (UB) | Task | Files / areas | Shared resources | Status |
| --- | --- | --- | --- | --- | --- |
| Codex (GPT-6) | 2026-11-28 | Add Mongolian translations and meanings to the offline English Workshop decks | `MockExmps/Decks/english-vocabulary/`, `docs/project/language-decks.md`, operations log | none | done: Claude Code finished the Pro meanings (owner handoff); the owner may remove this row |
| Claude Code (Opus 5.5) | 2026-11-30 19:00 | Listening Lab: replace the five synthetic tests with ten of the owner's recorded tests (split, Whisper scripts, questions) | worktree `.claude/worktrees/listening-lab-real` (from `69d0789`): `src/modules/listening-lab/**`, `assets/listening-lab/`, `src/app/labs/ielts-listening/`, `scripts/*listening-lab*`, `tests/listening-lab.test.mjs`, `tests/language_decks_smoke.py`, Listening Lab docs | GPU (Whisper); check runner 3007 when testing; no database change, no git. 3001 (owner request 2026-12-01 01:00, "rebuild on 3001, including ielts check fixes") runs `next start` from `.claude/worktrees/preview-3001b`: origin `69d0789` + uncommitted work copied at 01:01 from the SAT review (`sat-mocks-review-fixes-293067`), this Listening Lab, the IELTS check and Academic Reading tests (`ielts-reading-workshop-76ab39`) and the main checkout's TOEFL work (mocks re-check, TOEFL Reading Lab); main's stale copies of four committed IELTS files were left out. Check passed there (toefl, mocks, sat, free; decks only with its IELTS Reading counts raised to 14 locked / 15 open, because the ten Academic tests made `tests/language_decks_smoke.py` expect too few). Committed locally (owner: "commit", 2026-12-01 02:55) as `16265cf` on branch `claude/toefl-ielts-sat-listening-2026-12-01` in that tree, not pushed; left out: Codex's Social Studies and Academic Reading packs, `MockExmps/IELTS/real-listening`. Later edits in those trees are not on 3001; the old `preview-3001` tree is unused | Listening Lab done in its worktree, waiting for the owner; keep the listed files free until merged; 3001 released |
| Claude Code (Opus 5.5) | 2026-12-01 03:20 | Compare Fable's uncommitted TOEFL mocks rewrite (worktree `toefl-mock-reviewer-e44e7f`, read only) with the current mocks; switch if it is better | worktree `.claude/worktrees/toefl-fable-merge` (branch `claude/toefl-fable-rewrite` at `16265cf`, uncommitted): `MockExmps/TOEFL/`, `assets/toefl*`, `src/modules/exams/toefl/`, `scripts/build-toefl-mocks.mjs`, TOEFL docs | check runner 3017 when testing; no database change, no git | done in its worktree (second full check finished clean, `npm run check -- toefl` passed), waiting for the owner to commit or rebuild 3001; not committed, not on 3001 |
| Claude Code (Fable 5.2) | 2026-11-15 | React Native (Expo) mobile app in sibling folder `../educationplatform-mobile`; additive mobile-client support in the web app | `src/lib/auth.ts`, `src/lib/api.ts`, new `src/app/api/mobile/**`, `src/modules/mobile/**`, `docs/project/mobile-app.md` | none (own preview port 3005 if needed; no build, no database change, no git) | in progress |
| Claude Code (Fable 5.2) | 2026-12-01 16:10 | Rebuild 3001 with the ten TOEFL Listening tests (owner: "rebuild on 3001") | worktree `.claude/worktrees/preview-3001b` (`16265cf` + the Listening tests copied from the main checkout at 16:10, uncommitted) | none held now | done 16:20: 3001 runs `next start` from that tree (build of 16:15: `16265cf` + the ten TOEFL Listening tests, their recordings, docs and log entry, all uncommitted there and in the main checkout). `npm run check` passed there; test 01 walked through on 3001 with Playwright. Not included: the Fable TOEFL mocks rewrite (`toefl-fable-merge`). Later edits in the main checkout are not on 3001; 3001 released |
| Claude Code (Fable 5.2) | 2026-12-02 | Rebuild 3001 with the HSK and TOPIK Workshop tests (owner: "rebuild on 3001") | worktree `.claude/worktrees/preview-3001c` (`3b99546` + JLPT tests already there + HSK and TOPIK tests copied from the main checkout 2026-12-02, uncommitted) | none held now | done: 3001 runs `next start` from that tree in a Terminal tab (build of 2026-12-02 with the 20 HSK and 20 TOPIK tests). Lint, typecheck, unit and the decks browser suite passed there (suite run from a temporary copy with the two outdated `/labs/ielts-reading` counts set to 14 locked / 15 open; the committed test still has 4 / 5). Committed there 2026-12-02 as `8de1c96` on `claude/3001-toefl-rewrite-ielts-sat-2026-12-01` (JLPT, HSK and TOPIK tests; Codex packs and raw recordings left out), not pushed. Later edits in the main checkout are not on 3001; 3001 released |
| Claude Code (Fable 5.2) | 2026-12-06 | Rebuild 3001 (owner: "commit and rebuilt on 3001") | worktree `.claude/worktrees/preview-3001d` (detached at local merge `a57e0f54`: the Edulab rename `70a99805` that was already on 3001, merged with `6a186ac1` = v0.8.6 + usage report, search setup, device-held answers; line endings mirrored from the main checkout, so its `git status` shows endings-only noise) | none held now | done 2026-12-06: 3001 runs `next start` from that tree in a Windows Terminal tab. `npm run check` (lint, typecheck, 657 unit) passed in the tree; public pages, `/terms`, robots.txt and sitemap.xml answer 200; no browser suite run against it. Not on it: uncommitted work elsewhere. 3001 released 2026-12-07: the shared audio player `4b2f790a` cherry-picked on top (tree HEAD `0167cb66`), rebuilt and restarted in a Terminal tab. Rebuilt again 2026-12-07 (owner: "fix them then commit and rebuild on 3001"): `405080e8` and `714beb0c` cherry-picked (tree HEAD `02a2ce90`; conflicts in the log, the board and two brand strings, the Edulab title kept), `npm run check` passed in the tree (688 unit), built, restarted in a Terminal tab, health 200. Rebuilt again 2026-12-07 (owner: "do the leftovers, then commit and rebuilt on 3001"): the figure fixes `f04dbb6a` cherry-picked without conflict (tree HEAD `5ac9aa81`), `npm run check` passed in the tree (707 unit), built, restarted in a Terminal tab, health 200; five fixed figures measured in real sittings. |
