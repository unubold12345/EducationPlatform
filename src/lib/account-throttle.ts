import "server-only";
import { getDb } from "./db";
import { ACCOUNT_ATTEMPTS, ACCOUNT_WINDOW_MS } from "./account-throttle-rule";

// Sign-in attempts per email address, stored beside Better Auth's own rate-limit rows. A database
// error never blocks sign-in; the per-IP limit still applies.
export async function allowAccountAttempt(email: string) {
  const key = "account-sign-in:" + email.trim().toLowerCase().slice(0, 200);
  try {
    const db = getDb(), now = BigInt(Date.now()), windowStart = now - BigInt(ACCOUNT_WINDOW_MS);
    await db.rateLimit.createMany({ data: [{ id: crypto.randomUUID(), key, count: 0, lastRequest: BigInt(0) }], skipDuplicates: true });
    // One statement decides and counts (the rule of `nextAttempt`): with a read followed by a write, a burst of parallel
    // attempts all read the same count and all passed.
    const taken = await db.$executeRaw`UPDATE "RateLimit" SET "count" = CASE WHEN "lastRequest" <= ${windowStart} THEN 1 ELSE "count" + 1 END,
      "lastRequest" = CASE WHEN "lastRequest" <= ${windowStart} THEN ${now} ELSE "lastRequest" END
      WHERE "key" = ${key} AND ("lastRequest" <= ${windowStart} OR "count" < ${ACCOUNT_ATTEMPTS})`;
    return taken > 0;
  } catch {
    return true;
  }
}
