import "server-only";
import { getDb } from "@/lib/db";
import { ApiError } from "@/lib/api";
import type { Prisma } from "@/generated/prisma/client";
import { findAnyPlan } from "@/modules/subscriptions/plans";
import {
  UsageMeter, creditCost, creditPeriod, defaultAllowances, freeCreditMonth, isAllowanceKey, maxCreditCost,
  type AiAction, type AllowanceKey, type AllowanceTable, type CreditReceipt,
} from "./pricing";
import { allocateCredits, available, creditTotals, planTermCapacity, returnParts, totalsAfter, type Bucket, type ChargePart, type PlanLapse } from "./buckets";
import { withAiContext } from "@/modules/ai-usage/server";

export type CreditSummary = {
  /** `balance` is every credit left; `yellow` is the part of it that was purchased (shown apart, never lapses). */
  period: string; allowance: number; used: number; balance: number; yellow: number;
  /** This free-credit month's credits, admin bonus and what is left of them; they lapse at `resetsAt`, one billing
   * month after the month began (counted from registration, owner rule 2026-11-22). `period` is that month's key. */
  free: number; bonus: number; monthLeft: number; resetsAt: string;
  /** Each active plan's credits for its current term (granted minus what the one-month carry-over cap let lapse); the rest lapses when the plan ends. */
  plans: { program: string; title: string; credits: number; left: number; endsAt: string }[];
  /** Purchased ("yellow") credits still unspent; they never lapse. The meter shows them apart. */
  purchased: number;
};

export class NotEnoughCredits extends ApiError {
  constructor(public cost: number, public balance: number, upTo = false) {
    const need = upTo ? `энэ үйлдэлд хамгийн ихдээ ${cost} кредит урьдчилан барина (зарцуулаагүйг буцаана)` : `энэ үйлдэл ${cost} кредит`;
    super(402, `AI кредит хүрэлцэхгүй байна: ${need}, танд ${balance} үлдсэн. Багцууд хуудаснаас кредит нэмж авах эсвэл сарын багц авч болно.`);
  }
}

type Db = ReturnType<typeof getDb>;
type Reader = Pick<Db, "creditPeriod" | "creditPlanTerm" | "creditWallet">;
type Writer = Pick<Db, "$executeRaw">;

/** Current monthly amounts: admin-set rows over the code defaults. */
export async function creditAllowances(db: Pick<Db, "creditAllowance"> = getDb()): Promise<AllowanceTable> {
  const table = defaultAllowances();
  const rows = await db.creditAllowance.findMany({ select: { key: true, credits: true } });
  for (const row of rows) if (isAllowanceKey(row.key)) table[row.key] = row.credits;
  return table;
}

type ActivePlan = { program: AllowanceKey; startsAt: Date; endsAt: Date };
async function activePlans(userId: string, now: Date): Promise<ActivePlan[]> {
  const rows = await getDb().subscription.findMany({ where: { userId, startsAt: { lte: now }, endsAt: { gt: now } }, select: { program: true, startsAt: true, endsAt: true } });
  return rows.flatMap(row => isAllowanceKey(row.program) && row.program !== "free" ? [{ ...row, program: row.program }] : []);
}

type FreeMonth = ReturnType<typeof freeCreditMonth>;
/** The account's current free-credit month, counted from its registration. */
async function freeMonthOf(userId: string, now: Date): Promise<FreeMonth> {
  const user = await getDb().user.findUnique({ where: { id: userId }, select: { createdAt: true } });
  // Registration time; a missing row (deleted meanwhile) counts from now.
  return freeCreditMonth(user?.createdAt.getTime() ?? now.getTime(), now.getTime());
}
/**
 * What a free-credit month that has no row yet starts with. Until 2026-11-22 the rows were calendar months ("YYYY-MM");
 * the calendar row of the switch month carries over once so the change hands out no second allowance: its bonus, and its
 * use when that use falls inside the new month (last written after it began). Later calendar rows are never written.
 */
async function carriedOver(db: Pick<Db, "creditPeriod">, userId: string, free: FreeMonth, now: Date) {
  const legacy = await db.creditPeriod.findUnique({ where: { userId_period: { userId, period: creditPeriod(now.getTime()) } }, select: { used: true, bonus: true, updatedAt: true } });
  return { used: legacy && legacy.updatedAt.getTime() >= free.start ? legacy.used : 0, bonus: legacy?.bonus ?? 0 };
}
/** Creates the free-credit month's row (with what carries over) when it is missing. ON CONFLICT DO NOTHING: safe when two first requests arrive together. */
async function ensureFreeMonthRow(db: Pick<Db, "creditPeriod">, userId: string, free: FreeMonth, now: Date) {
  if (await db.creditPeriod.findUnique({ where: { userId_period: { userId, period: free.key } }, select: { used: true } })) return;
  await db.creditPeriod.createMany({ data: [{ userId, period: free.key, ...await carriedOver(db, userId, free, now) }], skipDuplicates: true });
}
/** The row key of an account's current free-credit month, created if missing; an admin bonus goes into it. */
export async function freeMonthRow(db: Pick<Db, "creditPeriod" | "user">, userId: string, now = new Date()) {
  const user = await db.user.findUnique({ where: { id: userId }, select: { createdAt: true } });
  const free = freeCreditMonth(user?.createdAt.getTime() ?? now.getTime(), now.getTime());
  await ensureFreeMonthRow(db, userId, free, now);
  return free.key;
}

/** `lapse` is the term's carry-over state settled to now; `stored` is what its row holds (null: no row yet). */
type PlanBucket = Bucket & { kind: "plan"; program: AllowanceKey; endsAt: number; lapse: PlanLapse; stored: PlanLapse | null };
/** The student's buckets as stored now. A plan term that has no row yet counts with nothing used (id ""). */
async function readBuckets(db: Reader, userId: string, now: Date, plans: ActivePlan[], table: AllowanceTable, free: FreeMonth) {
  const period = free.key;
  const month = await db.creditPeriod.findUnique({ where: { userId_period: { userId, period } }, select: { used: true, bonus: true } })
    ?? await carriedOver(db, userId, free, now);
  const terms = plans.length ? await db.creditPlanTerm.findMany({ where: { userId, OR: plans.map(plan => ({ program: plan.program, termStart: plan.startsAt })) }, select: { id: true, program: true, termStart: true, used: true, lapsed: true, settledMonths: true } }) : [];
  const wallet = await db.creditWallet.findUnique({ where: { userId }, select: { purchased: true, used: true } });
  const bonus = month.bonus;
  const monthBucket: Bucket = { kind: "month", period, capacity: table.free + bonus, used: month.used, endsAt: free.end };
  const planBuckets: PlanBucket[] = plans.map(plan => {
    const term = terms.find(row => row.program === plan.program && row.termStart.getTime() === plan.startsAt.getTime());
    const stored = term ? { lapsed: term.lapsed, settledMonths: term.settledMonths } : null;
    const { capacity, lapse } = planTermCapacity(table[plan.program], plan.startsAt.getTime(), plan.endsAt.getTime(), now.getTime(), term?.used ?? 0, stored ?? { lapsed: 0, settledMonths: 0 });
    return { kind: "plan", id: term?.id ?? "", program: plan.program, capacity, used: term?.used ?? 0, endsAt: plan.endsAt.getTime(), lapse, stored };
  });
  const walletBucket: Bucket = { kind: "wallet", capacity: wallet?.purchased ?? 0, used: wallet?.used ?? 0, endsAt: null };
  return { period, bonus, monthBucket, planBuckets, walletBucket, buckets: [monthBucket, ...planBuckets, walletBucket] };
}

/** Free credits for this month, each active plan's term credits and purchased credits, with the totals the meter shows. */
export async function creditSummary(userId: string, now = new Date()): Promise<CreditSummary> {
  const [plans, table, free] = await Promise.all([activePlans(userId, now), creditAllowances(), freeMonthOf(userId, now)]);
  const { period, bonus, monthBucket, planBuckets, walletBucket, buckets } = await readBuckets(getDb(), userId, now, plans, table, free);
  const totals = creditTotals(buckets);
  return {
    period, ...totals, free: table.free, bonus, monthLeft: available(monthBucket), resetsAt: new Date(free.end).toISOString(),
    plans: planBuckets.map(bucket => ({ program: bucket.program, title: findAnyPlan(bucket.program)?.shortTitle ?? bucket.program, credits: bucket.capacity, left: available(bucket), endsAt: new Date(bucket.endsAt).toISOString() })),
    purchased: available(walletBucket),
  };
}

/** Moves credits into (`sign` 1) or out of (`sign` -1) a bucket's used count. Taking only succeeds while the bucket still holds them. */
async function moveCredits(db: Writer, userId: string, part: ChargePart, sign: 1 | -1, capacity = 0) {
  const n = part.credits;
  if (sign === -1) {
    if (part.kind === "month") return db.$executeRaw`UPDATE "CreditPeriod" SET "used" = GREATEST(0, "used" - ${n}), "updatedAt" = NOW() WHERE "userId" = ${userId} AND "period" = ${part.period}`;
    if (part.kind === "plan") return db.$executeRaw`UPDATE "CreditPlanTerm" SET "used" = GREATEST(0, "used" - ${n}), "updatedAt" = NOW() WHERE "id" = ${part.id} AND "userId" = ${userId}`;
    return db.$executeRaw`UPDATE "CreditWallet" SET "used" = GREATEST(0, "used" - ${n}), "updatedAt" = NOW() WHERE "userId" = ${userId}`;
  }
  // Compare-and-set: the counter only moves while the credits still fit (a monthly bonus or a purchase made
  // meanwhile counts, because those columns are read by the statement itself).
  if (part.kind === "month") return db.$executeRaw`UPDATE "CreditPeriod" SET "used" = "used" + ${n}, "updatedAt" = NOW() WHERE "userId" = ${userId} AND "period" = ${part.period} AND "used" + ${n} <= ${capacity} + "bonus"`;
  if (part.kind === "plan") return db.$executeRaw`UPDATE "CreditPlanTerm" SET "used" = "used" + ${n}, "updatedAt" = NOW() WHERE "id" = ${part.id} AND "userId" = ${userId} AND "used" + ${n} <= ${capacity}`;
  return db.$executeRaw`UPDATE "CreditWallet" SET "used" = "used" + ${n}, "updatedAt" = NOW() WHERE "userId" = ${userId} AND "used" + ${n} <= "purchased"`;
}

const asJson = (parts: ChargePart[]) => parts as unknown as Prisma.InputJsonValue;

type Hold = { id: string; userId: string; action: AiAction; credits: number; parts: ChargePart[]; before: { balance: number; allowance: number; yellow: number } };

/**
 * A hold older than this belongs to a request that no longer exists: the longest route runs 300 seconds, and a function
 * stopped at its time limit never reaches its own refund.
 */
export const STALE_HOLD_MS = 10 * 60 * 1000;

/** Gives such holds back to the buckets they came from. Runs under the student's wallet lock, before the balance is read. */
async function releaseStaleHolds(tx: Writer & Pick<Db, "creditCharge">, userId: string, now: Date) {
  const stale = await tx.creditCharge.findMany({ where: { userId, status: "HELD", createdAt: { lt: new Date(now.getTime() - STALE_HOLD_MS) } }, select: { id: true, parts: true } });
  for (const charge of stale) {
    const marked = await tx.creditCharge.updateMany({ where: { id: charge.id, status: "HELD" }, data: { status: "REFUNDED", settledAt: now } });
    if (marked.count && Array.isArray(charge.parts)) for (const part of charge.parts as unknown as ChargePart[]) await moveCredits(tx, userId, part, -1);
  }
}

async function holdCredits(userId: string, action: AiAction, credits: number, upTo: boolean): Promise<Hold> {
  // A hold is a whole number of credits and never more than the action's listed (maximum) price,
  // including the per-image surcharge of a conversation message that carries the most images.
  if (!Number.isSafeInteger(credits) || credits < 1 || credits > maxCreditCost(action)) throw new Error("Invalid credit hold");
  // `period` is the calendar month the charge is reported under; the free credits come from the account's own month.
  const now = new Date(), period = creditPeriod(now.getTime());
  const [plans, table, free] = await Promise.all([activePlans(userId, now), creditAllowances(), freeMonthOf(userId, now)]);
  const db = getDb();
  await ensureFreeMonthRow(db, userId, free, now);
  await db.creditWallet.createMany({ data: [{ userId }], skipDuplicates: true });
  if (plans.length) await db.creditPlanTerm.createMany({ data: plans.map(plan => ({ userId, program: plan.program, termStart: plan.startsAt })), skipDuplicates: true });
  return db.$transaction(async tx => {
    // One row lock per student: holds queue here, so the balance read below cannot be spent twice.
    await tx.$queryRaw`SELECT "userId" FROM "CreditWallet" WHERE "userId" = ${userId} FOR UPDATE`;
    await releaseStaleHolds(tx, userId, now);
    const { buckets, planBuckets } = await readBuckets(tx, userId, now, plans, table, free);
    // Settle the carry-over cap before spending, under the lock: a month boundary that passed since the last hold is
    // counted against the `used` it had then, which is the `used` now (see `planTermCapacity`).
    for (const bucket of planBuckets) if (bucket.id && bucket.stored && (bucket.stored.lapsed !== bucket.lapse.lapsed || bucket.stored.settledMonths !== bucket.lapse.settledMonths))
      await tx.creditPlanTerm.update({ where: { id: bucket.id }, data: { lapsed: bucket.lapse.lapsed, settledMonths: bucket.lapse.settledMonths } });
    const before = creditTotals(buckets);
    const parts = allocateCredits(buckets.filter(bucket => bucket.kind !== "plan" || bucket.id), credits);
    if (!parts) throw new NotEnoughCredits(credits, before.balance, upTo);
    for (const part of parts) {
      const capacity = part.kind === "month" ? table.free : part.kind === "plan" ? buckets.find(bucket => bucket.kind === "plan" && bucket.id === part.id)!.capacity : 0;
      if (!await moveCredits(tx, userId, part, 1, capacity)) throw new NotEnoughCredits(credits, before.balance, upTo);
    }
    const charge = await tx.creditCharge.create({ data: { userId, period, action, credits, parts: asJson(parts) }, select: { id: true } });
    return { id: charge.id, userId, action, credits, parts, before };
  });
}

const usageData = (meter: UsageMeter) => ({
  promptTokens: meter.prompt, cachedTokens: meter.cached, completionTokens: meter.completion, costMicroUsd: meter.costMicroUsd(),
});

async function refund(hold: Hold, meter: UsageMeter) {
  try {
    await getDb().$transaction(async tx => {
      const marked = await tx.creditCharge.updateMany({ where: { id: hold.id, status: "HELD" }, data: { status: "REFUNDED", settledAt: new Date(), ...usageData(meter) } });
      // Each part goes back where it came from: this month, the plan's term or the purchased credits.
      if (marked.count) for (const part of hold.parts) await moveCredits(tx, hold.userId, part, -1);
    });
  } catch {
    // A failed refund leaves the charge HELD (counted as used); the original error still reaches the student.
  }
}

/** Options for an action priced by its result rather than one fixed cost. */
export type ChargeOptions<T> = {
  /** Images on a conversation message; each adds `IMAGE_CREDITS` to the price. */
  images?: number;
  /** Credits held before the call (at most the action's listed price); defaults to that price. */
  hold?: number;
  /** The final price once the result is known. It is capped at the hold and the difference is returned. */
  settle?: (result: T) => number;
};

/** The settled price: a whole number from one credit up to the hold; anything unusable keeps the hold. */
function settledPrice<T>(hold: Hold, result: T, settle: ((result: T) => number) | undefined) {
  if (!settle) return hold.credits;
  try {
    const price = settle(result);
    return Number.isFinite(price) ? Math.min(hold.credits, Math.max(1, Math.ceil(price))) : hold.credits;
  } catch {
    return hold.credits;
  }
}

/**
 * Runs one AI action against the student's credits. The cost (or, with `settle`, the most it can cost) is
 * held before any provider call, taken first from this free-credit month's credits, then plan credits, then
 * purchased credits (soonest to lapse first), kept only when `work` returns a result, and refunded to the
 * same places on every failure (busy, quota, provider error, malformed output, a timed exam opening
 * meanwhile). With `settle`, the charge drops to the result's price and the unused part of the hold returns
 * in the same transaction that marks it spent. The reply gains a `credits` receipt with what was spent.
 */
export async function chargeCredits<T extends object>(userId: string, action: AiAction, work: (meter: UsageMeter) => Promise<T>, options: ChargeOptions<T> = {}): Promise<T & { credits: CreditReceipt }> {
  const hold = await holdCredits(userId, action, options.hold ?? creditCost(action, options.images ?? 0), Boolean(options.settle));
  const meter = new UsageMeter();
  let result: T;
  // Every provider call inside `work` is logged against this student, action and charge (`ai-usage`).
  try { result = await withAiContext({ userId, source: action, chargeId: hold.id }, () => work(meter)); }
  catch (error) { await refund(hold, meter); throw error; }
  let spent = settledPrice(hold, result, options.settle);
  const split = returnParts(hold.parts, hold.credits - spent);
  let kept = hold.parts;
  try {
    const settled = await getDb().$transaction(async tx => {
      const marked = await tx.creditCharge.updateMany({ where: { id: hold.id, status: "HELD" }, data: { status: "SPENT", credits: spent, parts: asJson(split.kept), settledAt: new Date(), ...usageData(meter) } });
      if (!marked.count) return false;
      for (const part of split.returned) await moveCredits(tx, hold.userId, part, -1);
      return true;
    });
    if (settled) kept = split.kept; else spent = hold.credits;
  } catch {
    // The whole hold was counted at hold time and stays spent; only the usage record is missing.
    spent = hold.credits;
  }
  const { balance, allowance, yellow } = totalsAfter(hold.before, kept);
  return { ...result, credits: { action, spent, balance, allowance, yellow } };
}
