# Security and access-control review (agent A)

Scope: `C:/Users/Hitech/Desktop/codes/educationplatform`, branch `codex/education-foundation` (v0.8.5), read-only review on 2026-12-05.
Reviewer: Claude Code, Opus 5.5 (subagent). Nothing in the repository was changed. No builds, servers, tests, database commands or network calls were run, and no `.env*` file was opened.

Findings are numbered A-NN (A-06 is not used).

Summary: 6 findings. Critical 0, High 0, Medium 3, Low 3.

## Findings

### A-01 · PPTX extraction inflates every slide before checking the 60-slide cap (zip bomb, memory exhaustion)
**Severity** Medium

**Where** `src/modules/documents/office.ts:48-63`, called from `src/modules/documents/extract.ts`. Three routes reach it:
- `POST /api/workspace/my-exams` (`my-exams/service.ts:253`)
- `POST /api/workspace/vocabulary/import` (`vocabulary/service.ts:422`)
- `POST /api/labs/ielts-reading` (`reading-lab/service.ts:279`)

**What is wrong** `pptxText` hands every entry named `ppt/slides/slideN.xml` to `unzipSync`. It checks `names.length > MAX_SLIDES` only after all of them have been inflated.
- The per-entry guard trusts the declared `originalSize` (at most 8 MB per entry). fflate allocates an output buffer of that size for every accepted entry, and all of them stay alive in `files` at the same time.
- There is no running total, and `MAX_ZIP_ENTRIES` is applied only in `zipNames`.
- An 8 MB run of zeros deflates to about 8 KB. A 4 MB upload can therefore carry about 500 such slides, which is about 4 GB of allocations from one request.
- A Vercel function instance has a fixed memory size and serves several requests at once on Fluid compute, so an out-of-memory crash also fails other students' requests on that instance.
- Any signed-in, verified account can send the request.

**Evidence**
```ts
files = unzipSync(bytes, { filter: file => {
  if (!/^ppt\/slides\/slide\d+\.xml$/.test(file.name)) return false;
  if (file.originalSize > MAX_XML_BYTES) { tooLarge = true; return false; }
  return true; } });
...
if (names.length > MAX_SLIDES) throw new OfficeError("too-many-slides");   // after inflating
```

**How to fix**
- In the `filter`, count accepted slides and add up `file.originalSize`. Stop accepting (and set a flag) once the count passes `MAX_SLIDES` or the total passes a budget, for example 16 MB. Throw `too-many-slides` or `too-large` before anything is inflated.
- Apply the same running budget in `readEntry`.
- Optionally refuse a package whose entry count reaches `MAX_ZIP_ENTRIES`.

**Confidence** The unbounded inflation is confirmed by reading the code. Whether it actually crashes the function needs a runtime check, run on a local server only: build a `.pptx` under 4 MB containing `ppt/presentation.xml` and about 400 entries `ppt/slides/slide1.xml` … `slide400.xml`, each 8,000,000 zero bytes deflated. POST it as the multipart `file` field to `/api/workspace/my-exams`, signed in. Expected: 422 "too many slides". Suspected: memory climbs past the limit and the request ends in a crash or 503.

### A-02 · No security headers: no CSP, no frame-ancestors or X-Frame-Options, no Referrer-Policy, nosniff or Permissions-Policy
**Severity** Medium

**Where** `next.config.ts:2-65` has no `headers()`, `vercel.json` has only `buildCommand`, and `src/proxy.ts` sets no headers. A repository-wide search finds no `Content-Security-Policy`, `X-Frame-Options`, `frame-ancestors`, `Referrer-Policy` or `Permissions-Policy`.

**What is wrong** Any site can frame any page, including `/admin`, `/checkout/*`, `/subscribe/*` and the timed sitting. A clickjacking page can then trick a signed-in user into one-click actions:
- confirm a (simulated) payment
- end a mock
- admin actions, once the reason field has been filled in

`checkOrigin` does not help here, because a click inside the frame is a same-origin request.

There is also no CSP as a second line of defence behind React escaping and the KaTeX `dangerouslySetInnerHTML` (`src/modules/exams/math-text.tsx`), and nothing limits microphone access to the site's own pages.

**Evidence** The whole config is `{ poweredByHeader:false, serverExternalPackages:[…], outputFileTracingIncludes:{…} }`.

**How to fix** Add `async headers()` in `next.config.ts` for `/:path*` with these headers:
- `Content-Security-Policy: frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'`. Add a `script-src` policy later; the inline theme script in `src/app/layout.tsx:24` needs a nonce or hash. See the CSP guide in `node_modules/next/dist/docs/`.
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-Content-Type-Options: nosniff`
- `Permissions-Policy: microphone=(self), camera=(), geolocation=()`

**Confidence** Confirmed by reading the code. To see what the live site actually sends, run `curl -sI https://<host>/admin`. Vercel adds HSTS on its own domains but no framing or CSP headers.

### A-03 · Shared hosted demo accounts can see other visitors' sessions (IP address, browser, token) and sign them out
**Severity** Medium

**Where** The demo guard in `src/lib/auth.ts:70-77`, against Better Auth 1.7.12's `/list-sessions`, `/revoke-sessions`, `/revoke-other-sessions` and `/revoke-session` endpoints (`node_modules/better-auth/dist/api/routes/session.mjs:347-373`).

**What is wrong** When `AUTH_HOSTED_DEMO_ACCOUNTS=true`, the five `qa-demo-0N@example.invalid` accounts are public: their passwords are on `/login`. The guard blocks only `/update-user`, `/change-password`, `/set-password`, `/change-email`, `/delete-user`, `/link-social` and `/unlink-account`.

- `GET /api/auth/list-sessions` returns every active session of the account with `ipAddress`, `userAgent` and `token`; the session schema does not hide these fields. So anyone signed in as a demo account sees the IP addresses and devices of everyone else using it, which is personal data.
- `POST /api/auth/revoke-sessions` lets one visitor sign every other demo user out.
- The token alone cannot be used as a cookie, because the cookie also needs the HMAC signature. So this is a privacy leak and a nuisance, not a session hijack.

**Evidence** `listSessions` ends with `ctx.json(activeSessions.map(session => parseSessionOutput(ctx.context.options, session)))`. `@better-auth/core/dist/db/get-tables.mjs:105-131` declares `token`, `ipAddress` and `userAgent` as ordinary output fields.

**How to fix**
- In `hooks.before`, when `features.hostedDemo` is on and the session user is a demo email, also refuse `/list-sessions`, `/revoke-sessions`, `/revoke-other-sessions`, `/revoke-session` and `/update-session`.
- Consider not storing or returning `ipAddress` on `Session` (it is already kept in `UserEvent`).

**Confidence** Needs a runtime check, on a local server with the hosted-demo flag or on the pilot. Sign in as `qa-demo-02` in two browsers, then call `GET /api/auth/list-sessions` with the cookie of one of them. Expected: 403, or only that browser's session. Suspected: both sessions, each with `ipAddress`, `userAgent` and `token`.

### A-04 · Concurrent plan confirmations can overwrite each other, losing one paid term
**Severity** Low (payments are simulated today; this matters at 1.0 with real payments)

**Where** `src/modules/subscriptions/service.ts:39-46`

**What is wrong** A student can hold two open orders for the same plan at once: the 1-month order (`user:program`) and the 3-month order (`user:program:3m`). Each confirmation:
1. flips its own order to PAID,
2. reads `subscription` without a row lock,
3. computes `end` from what it read,
4. upserts the row.

If both confirmations run at the same time, both read the same `endsAt` (or no row at all). Under READ COMMITTED the second upsert waits for the first and then writes its own stale `end`. One paid term is lost, although both orders are marked PAID with their own `periodEnd`. `confirmMockOrder` is not affected (one purchase row per mock).

**Evidence**
```ts
const current = await tx.subscription.findUnique({ where: { userId_program: { userId, program: order.program } } });
... const start = active ? current.endsAt : now; const end = addCalendarMonths(start, priced.term.months);
await tx.subscription.upsert({ ..., update: { startsAt: ..., endsAt: end } });
```

**How to fix** Pick one:
- Insert the subscription row if it is missing, then `SELECT … FROM "Subscription" WHERE "userId"=$1 AND "program"=$2 FOR UPDATE` before computing the dates (as `pickMock` does).
- Take a per-user advisory lock.
- Compute the end in SQL from the locked row.

**Confidence** Confirmed by reading the code. Runtime check, on a local server: `POST /api/subscriptions/orders {"program":"ielts_basic"}` and `{"program":"ielts_basic","months":3}`, then send both `POST /api/subscriptions/orders/<id>/confirm {"decision":"success"}` in parallel. Expected end: now + 4 months. Suspected: now + 1 month or now + 3 months.

### A-05 · The per-account sign-in limit can be bypassed with parallel requests, and it fails open
**Severity** Low

**Where** `src/lib/account-throttle.ts:11-17`, called from `src/lib/auth.ts:67`

**What is wrong** The limit of 10 attempts a minute per email is a read (`findUnique`) followed by a write (`upsert`), not one atomic step.
- A burst of parallel `/sign-in/email` requests all read the same count, all pass, and all write count + 1, so the limit counts the whole burst as one attempt.
- Any database error returns `true`.
- What is left is the per-IP limit of 200 a minute, which also does not stop someone with several IP addresses.

The 12-character minimum password keeps the practical risk low, but the per-account limit is the only control against password guessing spread across many IPs.

**Evidence** `const row = await db.rateLimit.findUnique(...); const next = nextAttempt(row ..., now); if (!next.allowed) return false; await db.rateLimit.upsert(...)`, and `catch { return true; }`.

**How to fix** Use one conditional statement, as the other leases do, for example `UPDATE "RateLimit" SET count = CASE … END … WHERE key = $1 AND (count < 10 OR "lastRequest" < $windowStart) RETURNING count`, with an `INSERT … ON CONFLICT DO NOTHING` first. Decide on purpose whether a database error should fail closed.

**Confidence** Confirmed by reading the code. Runtime check, local only: send 50 parallel wrong-password sign-ins for one account and count how many reach the password check (non-429). Expected: 10. Suspected: close to 50.

### A-07 · Demo accounts are refused admin rights only while `AUTH_HOSTED_DEMO_ACCOUNTS=true`
**Severity** Low (defence in depth)

**Where** `src/modules/admin/service.ts:21-24` and `:63-64`

**What is wrong** `isAdmin`, and the re-check inside the admin transaction, reject a demo email only when `authFeatures().hostedDemo` is on. The rule should be "demo accounts are never admins on a hosted deployment", not "never while the demo flag is on".

The hole needs all of these at once:
- a hosted deployment with the demo flag off
- no email verification required (no sender configured), so `qa-demo-0N` can sign in while unverified
- an `AdminMembership` row on a demo user

The provisioning scripts refuse to create that last condition: `grant-local-admin.mjs` runs only against the local database, and `create-hosted-demo-accounts.mjs` refuses a demo account that has an admin row. So this is a guard that depends on configuration, not an open hole.

**Evidence** `return Boolean(membership && !(authFeatures(process.env).hostedDemo && isDemoEmail(membership.user.email)));`

**How to fix** Refuse `isDemoEmail` (or `isReservedTestEmail`) whenever `pilotConfig(process.env).hosted` is true, in both places.

**Confidence** Confirmed by reading the code. It is exploitable only in the configuration above.

## Not reported (documented as deliberate or a known limit)

- IELTS Listening Lab Test 1 sends its keys and transcript to the client, and its audio needs no sign-in. Build a Sentence keys are on the client for plan holders. Both are documented. The website Reading Lab likewise sends keys for the tests the student may open.
- Speaking Lab voice and transcription (DeepInfra) charge no credits. They have daily caps of 200 voice and 150 transcription calls, and `speaking-writing-labs.md` budgets about $0.12 per student per day.
- Mock AI grading is free (owner 2026-11-18), bounded by tries per part and a daily cap. Anthropic expert reviews use the plan quota instead of credits.
- Simulated payments, raw scores, the existence of demo accounts, and the high decoy prices.
- Minor and not security: `audio-range.ts` answers a suffix range (`bytes=-500`) with 416 instead of serving it.

## Route checklist

Automated scan plus reading: every POST, PUT, PATCH and DELETE handler calls `checkOrigin`. Every handler calls `apiUser`, `getSession` or `assertAdmin`, either directly or inside its audio module, except the public ones marked below. A-02 applies to every page and is not repeated per route.

| Route (under `src/app/api/` unless noted) | Verdict |
| --- | --- |
| admin/announcements, admin/content/[key], admin/export, admin | ok (A-07) |
| auth/[...all] | A-03, A-05 |
| credits/orders, credits/orders/[id]/confirm | ok |
| exam-practice/[slug], …/check, …/assistant | ok |
| exam-practice/[slug]/audio (+ forms, free, hsk, hsk-v2, jlpt, real, toefl, topik) | ok |
| exam-practice/[slug]/speaking/report, …/transcribe, …/voice | ok |
| exams/audio-check | ok (public static check tone) |
| health | ok (public, latency only) |
| labs/eesh-drill, labs/eesh-task, labs/english-words, labs/grammar-lessons, labs/grammar-mock | ok |
| labs/hsk-tests/[id], labs/hsk-tests/[id]/audio | ok |
| labs/jlpt-tests/[id], labs/jlpt-tests/[id]/audio | ok |
| labs/topik-tests/[id], labs/topik-tests/[id]/audio | ok |
| labs/ielts-reading | A-01 |
| labs/ielts-reading/grade, /import, /practices/[id], /practices/[id]/regenerate, /samples/[id] | ok |
| labs/ielts-speaking, /transcribe, /voice, /warm | ok |
| labs/ielts-writing, /review, /expert, /expert/[id] | ok |
| labs/pace, labs/pace/review, labs/reading, labs/sat-lessons | ok |
| labs/toefl-listening/tests/[id], …/audio | ok |
| labs/toefl-reading/tests/[id], labs/toefl-speaking | ok |
| labs/words/[deck]/review | ok |
| math-tutor | ok |
| mock-attempts, mock-attempts/[id], …/end, …/skip | ok |
| mock-attempts/[id]/audio (+ forms, free, hsk, hsk-legacy, hsk-v2, jlpt, real, toefl, topik) | ok |
| mock-attempts/[id]/essay-review, …/grade, …/recordings/[stageId] | ok |
| mock-attempts/[id]/speaking/report, …/transcribe, …/voice, …/warm | ok |
| mock-payments, mock-payments/[id]/confirm, mock-picks | ok |
| notifications | ok |
| subscriptions/orders | ok |
| subscriptions/orders/[id]/confirm | A-04 |
| workspace/books, books/slots, books/[id], books/[id]/parts/[part] (+ highlights, highlights/[highlight], passage, practice, summary, vocabulary) | ok |
| workspace/chat, chat/threads, chat/threads/[id], chat/threads/import | ok |
| workspace/dashboard/credits, goals, goals/[id], tasks, tasks/[id] | ok |
| workspace/my-exams | A-01 |
| workspace/my-exams/[id], [id]/regenerate, grade, import | ok |
| workspace/progress/drill | ok |
| workspace/vocabulary/import | A-01 |
| workspace/vocabulary, decks, decks/[id], review, space, words, words/[id] | ok |
| `src/app/listening-lab/[file]` | ok (Test 1 public by design; Tests 2–10 need the plan; file names from an allowlist) |

## Checked and found sound

**Request handling**
- `checkOrigin` compares `Origin` with the `BETTER_AUTH_URL` origin. The site sends no CORS headers anywhere.
- `readJson` requires a JSON content type and streams the body with a byte cap. Upload routes check the length before `formData()`, and uploads are capped at 4 MB.
- `apiFailure` returns a generic 503 and logs only `error.name`. Provider error bodies are never echoed back.

**Sessions and accounts**
- `apiUser` uses Better Auth `getSession`, refuses suspended accounts, and enforces `verificationAllowed`. A session-create hook also blocks suspended and unverified users.
- `suspendedAt` is `input:false`, so users cannot clear their own suspension.
- Better Auth cookies are httpOnly and SameSite=Lax by default.

**Mock access and keys**
- One access rule, `mockAccess`, `mayUseMock` and `opensMock` in `subscriptions/mock-access.ts`, is used by start, read, save, check, audio, practice, the review coach and the tutor.
- `subscriptionAccess` keeps a sitting started under a plan or purchase open until it is finished.
- `startMock` handles the P2002 race. `accessMock` and `endMock` use revision compare-and-set. `skipMock` is admin-only, audited, and marks the result.
- `publicMock` and `PublicQuestion` strip answers, explanations, pretest flags, listening scripts and `answerDisplay`.
- Practice reveals the key, explanation and transcript only for a checked question, and the practice assistant receives the model answer only after a check. Pace reveals a section's keys only after the same access check.
- JLPT, HSK, TOPIK, TOEFL Listening and TOEFL Reading Workshop tests: the plan is checked (Test 1 free where documented), state is per user, and keys are returned only in results.

**Audio and uploads**
- Every audio route takes file names from allowlists (object maps, clip lists or `drill.id`), never from the request text.
- Attempt audio opens only the part playing now until the sitting is finished.
- `recordingResponse` parses `Range` strictly and clamps it.
- Recording upload: own attempt, stage no later than the current one, deadline plus 120 s, a MIME allowlist, an 8 MB cap, and recordings are deleted if the sitting ended meanwhile. Recordings can be downloaded only after the sitting finishes.
- Documents: signature sniffing for PDF, ZIP and images. PDFs are limited to 100 pages with a 30 s timeout. DOCX `readEntry` is bounded to one 8 MB entry (see A-01 for PPTX).

**Payments, credits and purchases**
- Prices are computed on the server: `createMockOrder`, `createSubscriptionOrder` (`pricedTerm`) and `createCreditOrder`. Client-sent pack values must match the admin or default pack list.
- Confirmations look the order up by `{id,userId}`, re-check provider, amount and currency, flip only orders that are not yet PAID, and are idempotent.
- `chargeCredits`: hold, work, then settle or refund under a `CreditWallet` FOR UPDATE lock. Every DeepSeek call found runs inside `chargeCredits` (via `aiFetch`), except the documented free mock grading.
- Vocabulary space and book slots are bought with yellow credits under a wallet row lock and are idempotent through `requestId`.

**AI features**
- No AI runs while a timed sitting is open: `activeTimedSitting` everywhere, and the stricter `IN_PROGRESS` check in the writing and speaking labs and mock grading. The development override `DEV_PRACTICE_DURING_MOCK` works only locally and never on Vercel.
- Daily leases and caps are compare-and-set rows in `RateLimit`.
- Prompts are built on the server from snapshots. The essay review reads the task and essay from the attempt snapshot. Forged `assistant` history turns cannot extract keys, because keys are in the prompt only after a check or a submitted result.
- AI output is rendered as React text through `markdownBlocks`, with no HTML. KaTeX uses `trust:false`, `strict:"error"`, `maxExpand 200` and `maxSize 12`. The only other `dangerouslySetInnerHTML` is the static theme script.
- No SSRF: provider URLs come from code or environment variables, never from the request, and the balance call uses `redirect:"error"`.
- Provider keys (DeepSeek, Anthropic, DeepInfra, Google) are read only in server-only modules. `public/` holds only images and videos, no JSON or keys.

**Ownership**
- Dashboard goals and tasks, chat threads, my-exams (retry, update, delete, grade), books, highlights, vocabulary words and decks, reading practices and expert reviews are all scoped by `{id,userId}`.

**Admin**
- Every admin route and page calls `assertAdmin` or `isAdmin` on the server.
- `adminMutation` allowlists actions and fields, re-checks membership inside the transaction, writes an audit row, and refuses to suspend admins or revoke the admin's own session.
- CSV export: `kind` is allowlisted before it goes into the filename, cells starting with `=`, `+`, `-` or `@` (after whitespace) are prefixed against formula injection, and every export is audited.
- Announcement links pass `safeHref`: a site path only, with no scheme, `//`, backslash or whitespace.

**Redirects and logging**
- No open redirects: `/login` and `/register` pass `next` through `safeReturnPath`, a strict allowlist. Google `callbackURL` and `window.location.assign(nextPath)` use that sanitised value, and every other redirect target is a fixed path.
- Encrypted tokens for importing legacy browser exams and reading practices are AES-256-GCM, with the key derived (HKDF) from the auth secret and bound to the user.
- No personal data in logs: errors log only names, and the `AiCall` row holds token counts, cost and user ID, no prompt text.
- There are no `"use server"` server actions. Everything goes through the route handlers above.

**User enumeration**
- With email verification on (hosted with an email sender), sign-up gives the same response for existing emails, password reset answers generically, and sign-in reveals `EMAIL_NOT_VERIFIED` only after a correct password. Only a deployment without an email sender returns "user already exists" on sign-up, and that is Better Auth's default.
