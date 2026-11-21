import "server-only";
import { getDb } from "@/lib/db";
import { chargedPrice, defaultTermPrice, findSubscriptionPlan, PLAN_TERMS, priceKey, subscriptionPlans, type PlanDefinition, type PlanSale, type PlanTerm } from "./plans";

// Current prices: admin-set rows override the defaults. Each plan length has its own row (`priceKey`: the program for one
// month, "<program>:3m" for three), so a sale can run on one length only. Orders store the amount they were created with, so a
// price change never rewrites a paid receipt. `amountMnt` on a priced term is always what is charged now (the sale price while
// a sale runs), `regularMnt` the price without it. A priced plan's own `amountMnt` / `regularMnt` / `onSale` are its monthly term's.
export type PlanPriceRow = { program: string; amountMnt: number } & PlanSale;
const priceFields = { program: true, amountMnt: true, saleAmountMnt: true, saleEndsAt: true } as const;

export type TermPrice = { months: PlanTerm; key: string; amountMnt: number; regularMnt: number; onSale: boolean; saleEndsAt: Date | null };

export function termPrice(defaultMnt: number, months: PlanTerm, key: string, row: PlanPriceRow | null | undefined, now = new Date()): TermPrice {
  const regularMnt = row?.amountMnt ?? defaultMnt;
  const amountMnt = chargedPrice(regularMnt, row, now);
  return { months, key, amountMnt, regularMnt, onSale: amountMnt < regularMnt, saleEndsAt: amountMnt < regularMnt ? row?.saleEndsAt ?? null : null };
}
export function priceOf<T extends PlanDefinition>(plan: T, rows: readonly PlanPriceRow[], now = new Date()) {
  const terms = PLAN_TERMS.map(months => {
    const key = priceKey(plan.program, months);
    return termPrice(defaultTermPrice(plan, months), months, key, rows.find(row => row.program === key), now);
  });
  const month = terms[0];
  return { ...plan, amountMnt: month.amountMnt, regularMnt: month.regularMnt, onSale: month.onSale, saleEndsAt: month.saleEndsAt, terms };
}
export type PricedPlan = ReturnType<typeof priceOf<PlanDefinition>>;

/** Regular prices of every plan length on sale, with no sale applied (the admin form's "current price"), by price key. */
export async function planPrices(): Promise<Record<string, number>> {
  const rows = await getDb().planPrice.findMany({ select: { program: true, amountMnt: true } });
  return Object.fromEntries(subscriptionPlans.flatMap(plan => PLAN_TERMS.map(months => {
    const key = priceKey(plan.program, months);
    return [key, rows.find(row => row.program === key)?.amountMnt ?? defaultTermPrice(plan, months)];
  })));
}
/** Every stored sale (including an ended one), by price key, for the admin form. */
export async function planSales(): Promise<Record<string, PlanSale>> {
  const rows = await getDb().planPrice.findMany({ select: priceFields });
  return Object.fromEntries(rows.map(row => [row.program, { saleAmountMnt: row.saleAmountMnt, saleEndsAt: row.saleEndsAt }]));
}
export async function pricedPlans(): Promise<PricedPlan[]> {
  const rows = await getDb().planPrice.findMany({ select: priceFields });
  const now = new Date();
  return (subscriptionPlans as readonly PlanDefinition[]).map(plan => priceOf(plan, rows, now));
}
// Pass the transaction client when called inside one, so the read uses the same connection.
export async function pricedPlan(program: unknown, db: Pick<ReturnType<typeof getDb>, "planPrice"> = getDb()): Promise<PricedPlan | undefined> {
  const plan = findSubscriptionPlan(program);
  if (!plan) return undefined;
  const rows = await db.planPrice.findMany({ where: { program: { in: PLAN_TERMS.map(months => priceKey(plan.program, months)) } }, select: priceFields });
  return priceOf(plan as PlanDefinition, rows);
}
/** One length of a plan on sale, priced now; undefined for a retired plan or an unknown length. */
export async function pricedTerm(program: unknown, months: unknown, db: Pick<ReturnType<typeof getDb>, "planPrice"> = getDb()) {
  const plan = await pricedPlan(program, db);
  const term = plan?.terms.find(item => item.months === months);
  return plan && term ? { plan, term } : undefined;
}
