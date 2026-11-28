import "server-only";
import { getDb } from "@/lib/db";
import { ApiError } from "@/lib/api";
import { allPlans } from "@/modules/subscriptions/plans";
import { bookCapacity } from "./books";

/**
 * Workshop → Номын сан is a Pro feature (owner rules 2026-11-23): any active plan of the Pro tier, retired Pro plans
 * included, so IELTS, TOEFL and SAT Pro have it and a future JLPT, HSK or TOPIK Pro plan opens it without a change here.
 */
export async function hasBookPlan(userId: string, now = new Date(), db: Pick<ReturnType<typeof getDb>, "subscription"> = getDb()) {
  const rows = await db.subscription.findMany({ where: { userId, startsAt: { lte: now }, endsAt: { gt: now } }, select: { program: true } });
  return rows.some(row => allPlans.find(plan => plan.program === row.program)?.tier === "pro");
}

export const PRO_ONLY = "Номын сан Pro багцад нээгдэнэ. Pro багц дууссан бол номнууд тань хадгалагдсан хэвээр, сунгахад буцаж нээгдэнэ.";

/** Every book request but a delete needs Pro, checked here on the server. */
export async function requireBookPlan(userId: string) {
  if (!await hasBookPlan(userId)) throw new ApiError(403, PRO_ONLY);
}

type SlotReader = Pick<ReturnType<typeof getDb>, "readingBookSlot">;
export const boughtSlots = (userId: string, db: SlotReader = getDb()) => db.readingBookSlot.count({ where: { userId } });

/** The student's book slots now: Pro's included ones plus the bought ones, or none without Pro. */
export async function bookSlots(userId: string) {
  const [pro, bought] = await Promise.all([hasBookPlan(userId), boughtSlots(userId)]);
  return { pro, bought, capacity: bookCapacity(pro, bought) };
}
