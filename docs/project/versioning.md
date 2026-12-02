# Versioning and roadmap

The app's version lives in `package.json` (`"version"`, mirrored in the two top entries of `package-lock.json`).
Owner decision, 2026-12-02: the local app as of `69d0789` is **0.8.0**.

## Format

`MAJOR.MINOR.PATCH`, for example `0.8.3`.

- **MINOR** (`0.8` → `0.9` → `1.0`) changes only when a milestone below is finished and the owner says so.
- **PATCH** goes up by one with every push: `0.8.0` → `0.8.1` → `0.8.2` … It restarts at `0` with a new milestone
  (`0.9.0`, `1.0.0`).

## Rule: every push carries a version

Before an authorized push to `codex/education-foundation` (which deploys to production):

1. Bump PATCH in `package.json` and `package-lock.json` (the two top `"version"` fields), e.g. `npm version patch --no-git-tag-version`.
   Several commits in one push share one bump.
2. Start the last pushed commit's subject with the version: `v0.8.1 · <what changed>`.
3. Name the version in the `Recent` entry of `docs/OPERATIONS.md` and in the "Latest pushed code" line.
4. No git tag unless the owner asks for one.

Local, unpushed work keeps the current version; the bump belongs to the push.

## Roadmap

| Version | Goal | Done when |
| --- | --- | --- |
| **0.8** (now) | Feature-complete pilot: mocks, Workshop, labs, Workspace, AI tools; simulated payments, hosted test-pilot accounts | — |
| **0.8 → 0.9** | **Content audit.** Check every piece of content on the website and fix what is wrong: mocks (SAT, IELTS, TOEFL, JLPT, HSK, TOPIK, ЭЕШ), free mocks, Workshop lessons and drills, word decks, grammar, labs, audio, homepage and marketing copy, plan and price text | Every area has been checked and its fixes are in; open findings in `docs/OPERATIONS.md` §2 about content (audio listens, teacher reviews, wrong labels) are closed or explicitly deferred by the owner |
| **0.9 → 1.0** | **Proper authentication and payment.** Production-grade sign-in (verified Google sign-in, own sender domain for email, recovery, account deletion) and real payments in place of the simulated checkout, with real plan prices | Real accounts and real payments work on the hosted site; the "test pilot" and "payments are simulated" notes are retired |

Work on a later milestone may start early only if the owner asks; the version still moves in order.
