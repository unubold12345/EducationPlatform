# AI credits and image input

Part of the [project guide](../PROJECT.md).

### AI credits (2026-11-09)

- The owner asked for every AI feature to spend credits priced from DeepSeek. `src/modules/credits/pricing.ts` is the one price
  list: DeepSeek Flash peak list prices (USD 0.006 / 0.30 / 1.20 per million cache-hit input, cache-miss input and output tokens,
  checked 2026-11-09 on the official pricing page) and 1 credit = USD 0.001. Each action has a token budget (output = the
  provider `max_tokens` the service sends; input = a generous prompt estimate, all priced as cache misses); its fixed cost is
  the budget's cost rounded up: chat 5, review coach 6, practice assistant 5, SAT math tutor 3, Essay Studio ideas 3 /
  grammar 5 / feedback 6, Speaking Lab reply 3 / report 9, vocabulary import 4–47 (sold with a margin, below), pending-word translation 2–13 (margin, below), file-to-exam 10–80 (two credits a question, sold with a margin, below) and its retry 5–40,
  Reading Lab practice 4–17 (priced by length, below) and its retry 2–8.
  Changing a price or budget there changes the charge, the badges and the plans page together.
- Vocabulary import is sold with a margin (owner rule 2026-11-11: an AI action should earn, not only cover its DeepSeek cost),
  and priced by what the student receives rather than by tokens. `vocabularyImportCredits` = 3 credits + 0.5 per new word for
  words 1–20, 0.4 for words 21–60 and 0.3 for words 61–120, rounded up (10 words = 8, 20 = 13, 40 = 21, 120 = 47, the listed
  maximum), and never less than twice the DeepSeek peak list cost of that scan (`vocabularyImportCostNano`: 1,500 prompt tokens
  + one token per two characters read or 1,024 per page photo + 66 output tokens per word), so 10 words from a full
  45,000-character file cost 16. Against that cost model the price is about 4–5× on ordinary files and at least 2× in the worst
  case. The maximum for the chosen count on a full-length file is held first (10 words 16, 20 → 18, 40 → 21, 120 → 47); the
  charge settles to the new words found and the rest returns in the same transaction. Words already in the bank cost nothing.
  The badge shows "хамгийн ихдээ N"; the page no longer explains how the price is worked out. `MARGIN_ACTIONS` lists the
  actions sold this way; every other action is still priced at its token budget's cost.
- An exam from a file is priced by its questions and sold with a margin (owner request 2026-11-12; it was 13 or 17 at cost).
  `examCredits` = 2 credits per question delivered (5 = 10, 10 = 20, 20 = 40, 40 = 80, the listed maximum since 2026-11-15), and
  never less than twice the DeepSeek peak list cost of that exam (`examCostNano`: per reply, 1,500 prompt tokens + one token per two
  characters read or 1,024 per page photo, plus 800 + 360 output tokens per question, which is also a reply's `max_tokens`; an exam
  above 20 questions is two replies and each reads the material again), so 5 questions from a full 45,000-character file cost 21
  and 10 cost 25. The hold is the most the chosen count can cost (a document at the full-file price: 5 → 21, 10 → 25, 15 → 30,
  20 → 40, 21 → 51, 30 → 60, 40 → 80; page photos by their number: 10 → 20, 40 → 80) and the charge settles to the questions
  delivered and the text read. The 2 and the margin are code constants (`EXAM_PRICE`); the owner did not name a figure.
  The retired `exam-10`/`exam-20` ids stay in the price list only so earlier charges keep their name in admin reports.
- Pending-word translation (`vocabulary-translate`, 2026-12-17, in `MARGIN_ACTIONS`; [vocabulary](./vocabulary.md)): the owner
  asked for AI translation "with credits" and named no figure, so the price is a code constant (`VOCABULARY_TRANSLATE_PRICE`):
  1 credit + 0.3 per word translated, rounded up (1 word = 2, 10 = 4, 20 = 7, 40 = 13, the listed maximum), never less
  than twice the DeepSeek peak list cost (`vocabularyTranslateCostNano`: 700 prompt tokens + one token per two characters of
  terms, 100 + 60 output tokens per word, which is also the reply's `max_tokens`). The price for the chosen words is held and
  settles to the words that came back translated.
- Reading Lab price since 2026-11-17 (owner request to raise it): like an exam from a file, `READING_PRICE` = 2 credits per
  question delivered, never below 2× the practice's DeepSeek peak cost (`readingPracticeCostNano`, the token rates below);
  "reading-practice" joined `MARGIN_ACTIONS`. 12 questions = 24 (28 from a full 45,000-character file), 24 = 48; listed
  range 14–48 (was 4–17). The hold for a document is the full-file price for the chosen count; retries stay half (7–24).
  The figures in the next two bullets are the cost basis and the history before this change.
- Reading Lab practices are priced by length (owner rule 2026-11-10) with the same hold-and-settle: `readingPracticeCredits` =
  1,500 prompt tokens + the larger of one token per two characters of material or 1,024 per page photo (input), plus 600 + 2 per
  passage word + 200 per question (output). The rates fill the 24,000/8,000 budget, so a full 45,000-character file with a
  1,300-word passage and 24 questions costs the listed 17 (15 with 14 questions before 2026-11-15). The reply budget follows the
  count the student chose (`readingOutputTokens`: 5,600 tokens for 12 questions, 8,000 for 24). The hold is the maximum for the
  material's known size and that count (pasted text by its length, photos by count, a document at 14 for 12 questions and 17 for
  24); the charge settles to what was read and written. The first live call (1,935 characters,
  351-word passage, 12 questions, $0.0027 real) now costs 6 instead of 15; a malformed-reply retry is not charged.
- Workshop → Номын сан books (`/labs/library`, any Pro plan, 2026-11-23, first «Өөрийн ном» in the Reading Lab; [reading-lab](./reading-lab.md)): uploading, reading and progress use no
  AI and are free up to 150,000 words. A book of 150,001–200,000 words costs `bookExtraCredits` once: `BOOK_EXTRA_PRICE` = 50
  credits per started 10,000 words above 150,000 (160,000 words = 50, 200,000 = 250, the listed maximum; owner-approved
  proposal). Owner choice: any credits pay it, in the usual order (month and plan credits first, purchased last). It is the
  `book-extra-words` action, the one entry in `FEE_ACTIONS` (no token budget, no AI call), held through `chargeCredits` only
  after the student confirms the price the preview showed, kept when the book is saved and refunded otherwise; deleting the
  book later does not refund it. Book slots beyond Pro's 3 cost 300 purchased credits each (`BOOK_SLOTS.credits`, at most 2),
  taken straight from the wallet like vocabulary space, not through the ledger. On a chapter, the AI actions keep their own
  prices: questions are `reading-practice` (12 = 24 credits, new questions on it half price as `reading-retry`) and words are
  `vocabulary-import` (20 words = 13–18). For a 77,000-word, 17-chapter novel that is about 408 + 221 = 629 credits for every
  chapter, about 21% of Pro's 3,000 a month, at a DeepSeek cost near $0.15–0.3. Two book actions (owner pick 2026-11-26, both in
  `MARGIN_ACTIONS`, at least twice the DeepSeek cost):
  - `book-summary`, a part's summary in Mongolian or English. It is written once per part and language, kept in
    `ReadingBookSummary` and shown free to every reader of that part. `bookSummaryCredits(chars, cjk)` prices it exactly up
    front (hold = charge, no settle): 1,200 prompt tokens plus the part's text (2 characters a token; 1 for Japanese, Chinese
    and Korean so it never undercounts) and 1,400 output tokens, ×2. A 1,000-character part costs 5; 10,000 = 8 (CJK 11);
    45,000 = 18 (CJK 32, the `CREDIT_COSTS` maximum).
  - `book-passage`, a fixed 5 credits per answer about a selected passage: 4,500 prompt + 900 output tokens is $0.00243, so
    5 credits ($0.005) is just over twice that.
  - Measured live 2026-11-26, both with no cache hits:
    - Summary of a 4,587-word English chapter: 6,766 tokens in and 858 out cost $0.00306, against 12 credits ($0.012), about
      3.9×. English ran about 3.7 characters a token, not the 2 the price assumes.
    - Translation of one sentence: 486 tokens in and 341 out cost $0.00056, against 5 credits, about 9×. With the full
      context and a follow-up an answer stays under about 2,000 tokens in, so it is still above 2×.
    - The owner kept both prices after these figures (2026-11-27): do not lower English summaries toward 2×.
- A JLPT/HSK/TOPIK reading text (Workshop → Унших дасгал, 2026-11-19; [language-reading](./language-reading.md)) is
  priced by the length chosen, at 2× the DeepSeek peak list cost of its budget, and `language-reading` is in `MARGIN_ACTIONS`.
  `languageReadingCredits` uses 5,000 prompt tokens and a reply of 300 + 240 tokens per sentence for the length's most
  sentences, which is also the call's `max_tokens`. Short (4–6 sentences) is 8, medium (7–10) is 10 and long (11–15) is 13;
  the listed range is 8–13. The price is known before the call, so the hold is the charge. A second call after a reply that
  broke the level's script rules is included in the price, and when both calls fail the hold is refunded. Live calls
  (2026-11-19) cost about 0.4–3.5 credits, so the price is about 4–20× the real cost. The owner did not name a figure.
- Retries cost half (owner decision 2026-11-15; `RETRY_PRICE.percent` = 50, a code constant). `examRetryCredits` = half of
  `examCredits` for the kept text and the questions delivered, rounded up, and never below the DeepSeek peak list cost of the
  retry itself, which also reads the replaced prompts (85 tokens each): 10 questions = 10, 20 = 20, 40 = 40 on ordinary files;
  5 from a full-length file = 11. `readingRetryCredits` = half of what a new practice with the saved passage and that many
  questions costs, rounded up (a 900-word passage with 24 questions: 5; the listed range is 2–8). Reading Lab is sold at cost, so
  at peak hours a retry can cost DeepSeek a little more than the student pays (the owner chose half price knowing this); it
  always covers the off-peak cost. Both are their own actions (`exam-retry`, `reading-retry`, listed in `RETRY_ACTIONS`) in the
  ledger and the admin's credit reports. The text and the count are known before the call, so the hold is the price; it settles
  to the questions delivered and is refunded on any failure. A retry is only ever priced and run by the server for the
  student's own row: an exam that still has its kept text, or a practice with its saved passage.
- Where credits come from (owner rule 2026-11-09; pure rules in `credits/buckets.ts`):
  - Free: 100 per free-credit month for every verified account, plus any admin bonus (`CreditPeriod`). Since 2026-11-22 (owner rule) the
    month is counted from registration (`User.createdAt`) in billing months, like a plan's (`freeCreditMonth` in `credits/pricing.ts`), and
    the credits lapse when it ends, not on the 1st. Rows are keyed by the month's first Ulaanbaatar day (`YYYY-MM-DD`); older rows are calendar
    months (`YYYY-MM`), and the switch month's calendar row carries over once (its bonus, and its use if written after the new month began).
    `CreditCharge.period` stays the calendar month: the admin usage report and dashboard history are calendar months.
  - Plan: each active plan's `aiCredits` for its subscription term (`CreditPlanTerm`, keyed by `Subscription.startsAt`, which stays
    fixed while a plan is renewed before it ends). Every billing month of the term adds the plan's credits when that month begins.
    Unused ones carry over at most one month's worth (owner rule 2026-11-22, after comparing Runway, Midjourney, Adobe and
    ElevenLabs; was full carry-over): when a month begins, what is left above one month's credits lapses, so a plan holds at most
    two months' credits. `CreditPlanTerm.lapsed` / `settledMonths` store it; `planTermCapacity` settles each passed boundary on the
    next hold, under the student's lock, against the `used` it had then. Everything left lapses when the subscription ends.
    Nothing resets on the 1st. A plan bought again after it
    lapsed starts a new term with fresh credits. Plans stack; per-mock purchases add none.
  - Purchased ("yellow", 2026-11-13): the credit packs (default list since 2026-11-20: 200 credits ₮3,000, 500 ₮6,000, 1,000 ₮12,000, no discount above 500; was ₮5 a credit for 200–5,000; an admin saves the whole list, 1–12 packs, in the Prices tab and the student picks one on the plans page; one `CreditPack` row per pack, key `p<credits>`; simulated payment like the plans; `CreditOrder`,
    `CreditWallet`). They never lapse, are shown apart from the month's and plan's credits (a yellow chip in the rail meter, a yellow
    row on the plans page) and are the only credits that buy permanent vocabulary space. Receipts carry `yellow` (credits left); a reply
    without it keeps the page's figure.
  - A charge takes whatever lapses first (month or plan, by end date) and purchased credits last; `CreditCharge.parts` records the
    split, so a refund or a settle returns credits to where they came from (purchased first on a settle).
  - After this change deployed, plan credits already spent in the current month stay counted against that month's free credits,
    so students with a plan get their plan amount afresh once (a one-time gain in their favour).
- `chargeCredits` (`credits/service.ts`) wraps every DeepSeek call: after validation, access and provider-key checks it holds
  the cost (or, with `settle`, the most it can cost; never above the listed price) under a per-student row lock on
  `CreditWallet` (`SELECT … FOR UPDATE`), with a compare-and-set on each bucket's `used`, then runs the existing daily quota and
  provider call. A `settle` result lowers `CreditCharge.credits` to the final price and returns the difference while marking
  the charge SPENT; a failing settle keeps the hold. Any failure
  (402 not enough credits happens first; 429 busy/quota, provider errors, malformed output, too little file text, a timed
  sitting opening meanwhile) refunds the hold; credits are kept only when the student receives the result. `CreditCharge`
  records each action (HELD/SPENT/REFUNDED) with DeepSeek's reported prompt, cached and completion tokens and the list cost
  in micro-dollars, so real cost can be compared with credits charged. Daily request quotas stay as abuse limits.
- Every AI reply carries a `credits` receipt (spent, balance, allowance). `credits/client.tsx` keeps the balance in the
  Workspace shell, shows it in the rail ("AI кредит", linking to `/workspace/plans#credits`) and renders `CreditCost`
  badges beside each AI action with the remaining balance or a "хүрэлцэхгүй" warning. The rail meter shows only the credits
  left (owner, 2026-11-26: no "/ total" and no fill bar); its bolt turns amber below 15% of the month's and plan terms'
  credits when no purchased credits remain. The plans page shows each
  plan's credits and one "AI кредит нэмэх" row (`#credits`): the balance, the pack and an inline simulated purchase. The price
  list, rules and charge history were removed from it at the owner's request (2026-11-09); every AI button still shows its cost.
- Admin (2026-11-09): `/admin?tab=credits` shows a month's credits spent and refunded, the real DeepSeek list cost (failed calls
  included) against the credits' value, usage by action, the top students and every charge (search, status/action filters,
  CSV `kind=credits`); the overview has a one-line summary. On `/admin/users/[id]` the facts show this month's balance and an
  "AI кредит" view lists the student's charges (credit orders appear under payments and in the Payments tab's "AI кредит"
  list); "AI кредит олгох" adds 1–10,000 bonus credits to the student's current free-credit month only
  (`CreditPeriod.bonus`, audited `grant-credits`). The Prices tab edits the free and per-plan monthly amounts (0–100,000,
  `CreditAllowance`, audited `set-credits`); missing rows fall back to the code defaults, and charging, the plans page and the
  user record read the same table. The hold's compare-and-set runs as one SQL statement that includes the bonus.
- If the credit tables are missing (migration not applied), Workspace pages still render
  without the meter, but AI actions fail. Vercel applies migrations on deploy. Since 2026-11-09 `getDb()` (`src/lib/db.ts`)
  replaces a cached client whose generated models or columns differ, so a running dev server picks up `prisma generate`
  without a restart (before that, the admin Prices tab failed with `db.creditPack` undefined).

### AI usage log (2026-11-20)

- Every paid provider request is one `AiCall` row: provider, model, origin (`app` or `script`), source (the credit action
  such as `exam`, or `mock-grading`, `speaking-voice`, `script:build-language-decks.mjs`), environment (`local`, `preview`,
  `hosted`), student and credit charge, HTTP status, duration, tokens (prompt, cached, completion, reasoning) or units
  (Kokoro characters, Whisper milliseconds), and the cost in micro-USD with its basis (`provider`, `tokens` or `none`).
- Site code calls `aiFetch(provider, url, init, facts)` from `src/modules/ai-usage/server.ts`; the DeepInfra helpers take
  `aiFetcher(...)` and the Claude SDK path calls `recordAiCall`. `chargeCredits` runs the work inside
  `withAiContext({ userId, source: action, chargeId })`, and mock grading opens its own (`mock-grading`), so services pass
  nothing extra. Usage is read from a copy of the JSON answer; callers are unchanged. A failed insert never breaks the
  feature: the row goes to the server log and, locally, to `artifacts/ai-usage-unsaved.jsonl` (`npm run ai:usage -- flush`).
- Pricing (`src/modules/ai-usage/core.ts`): DeepSeek rates come from `credits/pricing.ts`, full price 01–04 and 06–10 UTC on
  weekdays and half otherwise (Chinese holidays are not listed, so they are priced as peak), with the v4-pro rates beside
  them. Claude Opus 5.5 is $4 / $20 per 1M (cache read $0.20, write $5); an unknown Claude model gets the dearest rate.
  DeepInfra uses its own `inference_status.cost` when given, else Whisper turbo $0.0002/min and Kokoro $0.99/1M characters.
  The model comes from the body (DeepSeek) or the URL path (DeepInfra, whose bodies name none). Only the provider's real
  host is billable, so the check runner's mock (127.0.0.1:8471) is recorded at $0. Failed calls cost $0; a timeout is
  shown as "cost unknown".
- Scripts use `aiFetch` from `scripts/lib/ai-call.mjs` (origin `script`, source `script:<file>`, agent from
  `AI_USAGE_AGENT`). It writes to the local database only (a non-localhost URL is refused) and falls back to the unsaved
  file. Python scripts use `ai_post_json` from `scripts/lib/ai_call.py`, which pipes each outcome to
  `node scripts/maintenance/ai-usage.mjs record`. `AI_USAGE_LOG=off` turns recording off for unit tests that stub `fetch`.
- Balance check: `npm run ai:usage -- balance`, and the admin tab at most every 5 minutes, read DeepSeek's free
  `GET /user/balance` into `AiBalance`. For each pair of readings the tab compares the money that left the account with the
  DeepSeek cost recorded between them; a gap above $0.01 per segment is shown as unrecorded spend, and a rise is a top-up.
  Local and hosted share one key today, so each side counts the other's spend as unrecorded until they get separate keys.
- Admin `/admin?tab=ai` («AI зардал», Хяналт group): totals for 24 hours, 3, 7 or 30 days; site vs scripts; by source
  (each links to its calls), Ulaanbaatar day, top 10 students, provider and model; balance segments; environment and agent.
  «Дуудлагууд» lists calls with search (source, model, agent, email) and filters (site, script, failed, mock, provider).
- Guards in `tests/ai-usage.test.mjs`: pricing cases, and a scan that fails when a file in `src/`, `scripts/` or
  `MockExmps/` names a provider host and calls `fetch`/`urlopen` outside the recorders, when a Claude client is built
  without `recordAiCall`, or when a DeepInfra helper is called without `aiFetcher`.

### Image input (2026-11-09)

- The owner asked for image upload in the AI features once DeepSeek V4.1 Flash (build 1017) read images. `deepseek-flash`, the model every
  feature already calls, takes JPEG, PNG and WebP as `image_url` parts of a user message only (checked 2026-11-09 on DeepSeek's
  Vision guide; at most 1,024 input tokens per image). Shared rules: `src/modules/ai-images` (pure `contracts.ts`, browser `client.tsx`).
- Conversations: Workspace AI chat (and the home composer), the review coach, the practice assistant and the SAT math tutor (one shared
  drawer) accept up to three images on the student's latest message, by picker, paste or drop. Earlier turns stay text: the prompt asks
  the model to restate what it read, and only 128px previews are kept with the chat (on the account since 2026-11-13). An image-only
  message sends a readable default request. A photo never unlocks an answer: the practice "not checked" rules are unchanged.
- Study material: vocabulary import and exam-from-file accept one document or up to four page photos (4 MB together), sent as repeated
  `file` fields; `documents/upload.ts` proves every file by its signature before credits are held. Photos and documents cannot be mixed.
- The browser decodes each picture, resizes the longer side to 1,600px and re-encodes it as JPEG under 900 KB, which also drops camera
  metadata such as location. The server accepts only base64 data URLs whose declared type matches the bytes (no GIF, SVG or remote URLs),
  at most 3 MB decoded per message (body caps `CHAT_BODY_BYTES` / `ASSISTANT_BODY_BYTES`, under Vercel's 4.5 MB). Full images are never stored; only the chat's small previews are.
- Price: each image on a conversation adds `IMAGE_CREDITS` (2: 1,024 input tokens plus 600 output tokens for restating the picture,
  at the peak price; raised from 1 at the owner's request on 2026-11-09) to that reply, so chat is 5 → 7 with one photo; page photos
  replace document text, so imports and exams keep their listed maximum (vocabulary settles with 1,024 tokens per photo).
- One owner-approved live chat call (2026-11-09, synthetic worksheet photo) read the problem and the working, found the error and answered
  correctly in Mongolian; the whole request was 1,009 prompt tokens. Not verified: hosted behaviour and HEIC decoding outside Chromium.

- **Stale holds (2026-12-07).** A request that died between the hold and its settle (a crashed or timed-out function) left
  its credits held for good. `holdCredits` now first refunds the user's own `HELD` charges older than `STALE_HOLD_MS`
  (10 minutes, longer than any request can run) inside the same wallet lock, part by part. A live hold is never touched.
  Vocabulary and Writing Lab stop retrying a provider call once it could outlive the function (`RETRY_BEFORE_MS`).
- **Refusals say why.** A second AI request while one is running is told to wait a few seconds; only a used-up day says
  the day's limit is reached (`src/lib/ai-refusal.ts`, used by chat, practice explanations and the tutor).
