# Pricing, plans, picks and the access rule

Part of the [project guide](../PROJECT.md).

Pro coaching (owner rule 2026-11-20): per exam — SAT Pro (plus the SAT drills), IELTS Pro and TOEFL Pro each coach their own exam; the retired Англи хэл / Ази хэл / Гадаад хэл Pro keep theirs until they end: [pro-perks](./pro-perks.md).

Owner rule 2026-11-20 (after 2026-11-13, 2026-11-17 and 2026-11-19): the free account and **one plan per exam** — ЭЕШ, SAT, IELTS, TOEFL,
JLPT, HSK, TOPIK — each sold for one or three billing months. Only SAT, IELTS and TOEFL have a Pro "for now". Prices and perks follow
the exam (owner request 2026-12-15, "apply these prices and perks to the code", after an estimate of AI cost per plan; they replace the
29,900 / 49,900 placeholders): three months cost about 17% less than three single months (was about 11%). Worst-case AI cost is ₮3.6 a
credit and about ₮530 an expert review, so every plan keeps 72% or more of its price. The Англи хэл and Ази хэл family plans of 2026-11-19 are retired.
The same day the owner approved two changes ("yes, apply the two price changes"): ЭЕШ lists at 29,900 / 74,900 and is charged 19,900 / 49,900
through a stored sale, and TOPIK moves to 29,900 / 74,900 with 1,200 credits; and asked for an ЭЕШ plan "to 2027 summer" (the season pass below).

| Item | Price (1 month / 3 months) | Access rule |
| --- | --- | --- |
| Free account | 0 | The ten free half-length mocks, Workspace tools with 100 AI credits a month, a 100-word vocabulary bank and 5 saved file exams; full mocks by per-exam purchase |
| ЭЕШ (`entrance`) | 29,900 / 74,900 MNT, on sale at 19,900 / 49,900; pass until the 2027 exam 89,000 | All 194 ЭЕШ papers, sittings and practice, no limit; 800 AI credits a month, a 500-word bank, 5 saved file exams |
| SAT Basic (`sat_basic`) | 29,900 / 74,900 MNT | Every SAT mock, sittings and practice, no limit; the SAT Workshop tab (R&W and Math labs, grammar, transitions and Desmos lessons, pacing trainer; [sat-workshop](./sat-workshop.md)); 1,200 AI credits a month, a 1,500-word bank, 5 saved file exams |
| SAT Pro (`sat_pro`) | 49,900 / 124,900 MNT | SAT Basic plus SAT coaching (forecast and monthly report with the unofficial 200–800 estimate, weak-spot plan, SAT skill drills); 3,000 AI credits, a 3,000-word bank, 15 saved file exams |
| IELTS Basic (`ielts_basic`) | 39,900 / 99,900 MNT | Every IELTS mock and practice; the IELTS Workshop tab (labs, Writing & Speaking workshops; Listening Lab Tests 2–10 and Reading Lab samples 2–5, since 2026-11-23 the only free ones being the first of each); 3 Essay Studio expert reviews a plan month; 1,500 AI credits, otherwise Basic limits |
| IELTS Pro (`ielts_pro`) | 59,900 / 149,900 MNT | IELTS Basic plus IELTS coaching; 6 expert reviews a plan month; Pro limits |
| TOEFL Basic (`toefl_basic`) | 39,900 / 99,900 MNT | Every TOEFL mock and practice; the TOEFL Workshop tab (speaking studio and Build a Sentence, plan-only since 2026-11-23; the writing studio's Email and Discussion are open to every account with credits since 2026-12-04; the mocks' listening/reading labs); 3 expert reviews; 1,500 AI credits, otherwise Basic limits |
| TOEFL Pro (`toefl_pro`) | 59,900 / 149,900 MNT | TOEFL Basic plus TOEFL coaching; 6 expert reviews; Pro limits |
| JLPT (`jlpt_basic`), HSK (`hsk_basic`) | 19,900 / 49,900 MNT each | Every mock of that exam and practice; that exam's Workshop tab only (decks, kana / pinyin, reading and writing workshops); no expert reviews; 800 AI credits, otherwise Basic limits |
| TOPIK (`topik_basic`) | 29,900 / 74,900 MNT | The same for TOPIK (hangul, reading and writing workshops); 1,200 AI credits |
| Full mock | 10,000 MNT per 7 days | One-time purchase of any paid mock: sittings (retakes too) and practice for 7 days from payment, then it is bought again; free mocks are never sold |
| Yellow credit packs | 200 credits 3,000 MNT, 500 credits 6,000 MNT, 1,000 credits 12,000 MNT (owner rule 2026-11-20: 12 MNT a credit from 500 up, no discount for larger packs; was 5 MNT a credit, 200–5,000) | An admin-edited list of 1–12 packs; purchased ("yellow") credits never expire. A list an admin saved in the Prices tab overrides these defaults until it is reset there |
| Vocabulary space | 200 yellow credits per 100 words | Permanent bank space, yellow credits only (owner rule 2026-11-13; code constant `VOCABULARY_SPACE`) |

Plan prices (each length) and the credit packs above are the defaults; admins can change them in `/admin?tab=pricing`. Each plan also adds
AI credits for every month of the plan (ЭЕШ, JLPT and HSK 800, SAT Basic and TOPIK 1,200, IELTS and TOEFL Basic 1,500, each Pro 3,000), kept until the plan ends, on top of 100 free credits a month;
see [ai-credits](./ai-credits.md). A three-month plan adds them at the start of each of its three plan months, like three renewals. Migration
`20261117100000_basic_plan_sales_and_pack_list` moves any admin-set ЭЕШ / Pro price or ЭЕШ credit row to the new figures (rows that do not exist
follow the code defaults). Migration `20261215100000_plan_prices_by_exam` (data only) does the same for the 2026-12-15 figures: a stored
price or credit row that still held the previous default moves to the new one; a row an admin set to anything else is kept. Migration
`20261215110000_eesh_season_pass` adds the nullable `SubscriptionOrder.until`, writes the ЭЕШ sale rows (list 29,900 / 74,900, sale 19,900 /
49,900, no end day: an admin ends it in the Sales tab; a row with another price or its own sale is left alone) and moves TOPIK rows still at
19,900 / 49,900 / 800 to 29,900 / 74,900 / 1,200.

- **One plan per exam** (`subscriptions/plans.ts`): every plan on sale has one exam in `exams` and opens that exam's mocks and, with `workshops`,
  its Workshop tab only (`planWorkshopFor`, `hasExamWorkshop` in `mock-access.ts`); `tier` is `basic` or `pro`. `examPlans(exam)` lists an
  exam's plans Basic first; `salePlanFor` (the "or take the plan" links) is that exam's Basic; `planHomeHref` sends a one-exam plan to
  `/exams/<exam>`. Migration `20261120200000_exam_plans_and_terms` re-creates the `program` CHECK constraints of `Subscription` and
  `SubscriptionOrder` with the ten new programs (additive: every older program stays allowed) and adds `SubscriptionOrder.months`.
- **Basic and Pro** share one rule: no picks. Until 2026-11-17 Гадаад хэл opened 15 picked mocks a month; the pick
  machinery (`mockPicks`, `MockPick`, `/api/mock-picks`, `pick-client.tsx`) stays but no plan on sale sets it, so `mockAccess` returns
  `plan` for every covered mock and picking an open mock is a no-op. Limits take the largest active plan (plans never stack). A Basic is
  not sold while its exam's Pro, or a retired family Pro covering that exam (Англи хэл Pro, Гадаад хэл Pro), is active (`PRO_OF`, 409 in
  `createSubscriptionOrder`, for either length); other exams' plans still are.
- **ЭЕШ season pass** (`SEASON_PASSES` in `plans.ts`, owner request 2026-12-15). A third length of the ЭЕШ plan: ₮89,000 from the day it is
  paid until 31 July 2027, 23:59 Ulaanbaatar (after the summer exam, whose 2027 day is not announced; change `endsAt` when it is). Price key
  `entrance:season` (admin Prices and Sales tabs, `priceTargets` / `findPriceTarget`), order body `{ program, months: "season" }`, open order
  `userId:entrance:season`. The order stores the last day in `until` (its `months` stays 1 and is not used); the server sets it, prices the
  order by the pass again when it is paid, and ends the subscription on that day: an active month is extended to it, later months are added
  after it. A pass that would add nothing (the plan already runs to that day) is refused with 409 when ordered and when paid. It is sold only
  while it costs less than the same time with the plan's current one- and three-month prices (`seasonOffer`: `monthsToReach`,
  `cheapestCover`), so it leaves `/workspace/plans` (third choice of the length switch, `?term=season`), `/subscribe/entrance?term=season` and
  the ЭЕШ programme page by itself: from 1 May 2027 at list prices, at once if priced too high. Credits are added each plan month as usual
  (800 × about 8 months at most ₮23,000 of AI cost). Next year's pass is a new entry in `SEASON_PASSES`.
- **Plan lengths** (`PLAN_TERMS = [1, 3]`). `POST /api/subscriptions/orders` takes `{ program }` or `{ program, months: 1 | 3 }` (anything else
  400); the server prices the length. Each length has its own `PlanPrice` row and sale: the plan's own key for a month (the rows admins had
  already saved) and `<program>:3m` for three months (`priceKey` / `parsePriceKey`; admin `set-price` / `set-sale` take either key, audited
  with `months`). The one open order per student is per plan and length (`userId:program`, `userId:program:3m`); paying adds
  `addCalendarMonths(start, months)` — three billing-calendar steps, the same steps plan months and credits count — once, idempotently.
  `/subscribe/<program>?term=3` switches the checkout; the plans page keeps `?exam=<exam>&term=3`.
- **Plans page** (`/workspace/plans`, owner pick "pick exam, then tier"): seven exam tabs (a dot marks an exam an active plan opens) and a
  1 / 3 month switch (showing the largest saving), then the free account beside that exam's Basic (and Pro) and that exam's comparison
  table; a retired plan still running marks its exams' tabs (its one-line note was removed on owner request, 2026-11-26). Links only, so it stays server-rendered. A signed-in student starts on the exam
  of their plan; anything else falls back to ЭЕШ for one month. On phones the tabs are one rail of seven equal cells (each exam's mark over its name) with the month switch as two halves under it, nothing scrolls sideways (owner 2026-12-10; the Workshop tabs are the same rail), and the paid cards come
  before the free one. The old layout is kept in `artifacts/design-backups/design-backup-2026-11-20-plans` (`restore.ps1`).
- **Plan sales.** `PlanPrice.saleAmountMnt` / `saleEndsAt`: an admin sets a sale price below the regular one (whole hundreds) and an optional last
  day (end of that day in Ulaanbaatar); `chargedPrice` returns the sale price while it runs, never a higher one. `pricedPlans()` / `pricedPlan()`
  return `amountMnt` (what is charged), `regularMnt` and `onSale`; orders store the charged amount and confirmation compares it again (a sale
  that ended or was cancelled meanwhile gives 409; the next order follows the current price; see the next bullet). The plans page, subscribe page, programme pages and
  homepage show the regular price struck through beside the sale price. Changing the regular price to or below the sale clears the sale.
  Admin: `set-sale` in `/admin?tab=pricing` (audited with a reason; `amount: null` cancels).
- **A price that changes under an open checkout** (owner request 2026-12-23). `/subscribe/<program>` and `/checkout/<slug>` send the price on
  their pay button as `shownMnt` with the order and again with the payment. It is optional and only compared (`src/lib/shown-price.ts`); the amount
  charged is always the server's, and a request that sends `amountMnt` is still a 400. When it differs, or the order itself is at an earlier price,
  the reply is 409 with the current `amountMnt` and nothing is paid. The page is then drawn again at `?was=<old price>`: «Үнэ өөрчлөгдсөн: ₮59,900 →
  ₮65,000. Төлбөр хийгдээгүй…», the new price on the button, and a second press pays it. The notice comes from the address, so it survives the full page
  load after a release (the single-mock price is a constant and changes only with one); a payment clears it. An unpaid single-mock order now follows the current price;
  before, it kept its first amount and could never be paid. Other 404/409 refusals show the server's own words. Credit packs already refused a changed price.
  The receipt keeps the length it was bought for: the page refreshes after a payment, and a bought season pass is no longer offered on it.
- **Mock purchases last 7 days** (`MockPurchase.expiresAt`, `MOCK_PURCHASE_DAYS`). Payment sets `expiresAt = paidAt + 7 days`; the same row (one per
  student and mock) is reset to pending and bought again after it lapses (payment history keeps only the latest purchase). Rows from before the
  rule have a null expiry and stay open for good. A sitting started under a purchase with an expiry is flagged `subscriptionAccess`, so it can be
  finished and reviewed after the 7 days; new sittings and practice close. The profile lists the end and a "Дахин авах" link. The mobile
  routes `api/mobile/billing/checkout/*` and `api/mobile/profile` are expiry-aware since 2026-12-11 (`until`, `expired`).

- **Retired plans.** Англи хэл Basic / Pro and Ази хэл Basic / Pro (since 2026-11-20), Гадаад хэл Basic / Pro (since 2026-11-19) and the
  IELTS and SAT plans (60,000 each, since 2026-11-13) are no longer sold, renewed, priced or granted (`legacyPlans` in `subscriptions/plans.ts`;
  their `/subscribe/…` pages 404). A subscription bought before the change keeps its old rule until it ends: Англи хэл every SAT, IELTS and
  TOEFL mock and Workshop (Pro: coaching for all three), Ази хэл every JLPT, HSK and TOPIK mock and Workshop, Гадаад хэл every non-ЭЕШ mock
  and Workshop tab, with their credits, bank, saved exams and expert reviews; IELTS / SAT every mock of the programme, 3,000 / 2,000 credits,
  a 3,000-word bank, 15 saved exams and, for IELTS, the workshops. Admins can still end one (`expire-plan`; the grant and end forms list them
  as «хуучин, зөвхөн дуусгах»); the profile links «Шинэ багц сонгох» to `/workspace/plans`, which names the old plan and the exams it still
  opens. No data was migrated.
- **Picks (dormant since 2026-11-17).** `MockPick` (migration `20261113190000_mock_picks_and_vocabulary_space`; `20261113200000_language_plan_program` adds
  `language` to the `program` CHECK constraints of `Subscription` and `SubscriptionOrder`) records each pick with its plan month: the
  subscription's start stepped by billing months (`planMonth`, the same steps a renewal adds), ending at the next step or when the plan
  ends. The briefing offers "Сонгох" (`POST /api/mock-picks`, same origin, verified session, `{ slug }` only); the server counts the
  month's picks under a row lock on the subscription, never uses a pick for a mock that is already open (free, bought, an unlimited plan
  or already picked), and refuses the 16th with 409. Starting a sitting never picks implicitly. Picks reset with the next plan month, and a
  plan bought again after it lapsed starts a new month. Hubs show each mock's state (bought, in the plan, picked, can be picked).
- **One access rule** (`subscriptions/mock-access.ts`): free mock, purchase, a plan with no picks that covers the programme, or this
  month's pick. Start, read, save, check, audio, practice and the review coach all use it; the briefing pages show the same decision.

Local checkout is explicitly simulated: no real money, card details or payment provider. Hosted
payments are also simulated under `HOSTED_MOCK_PAYMENTS`. A matching active plan or a prior
per-exam/per-paper purchase is checked server-side on every new start, read, edit, audio, recording
and grading path. Never grant global paid access.
