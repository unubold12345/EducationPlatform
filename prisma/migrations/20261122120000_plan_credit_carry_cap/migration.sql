-- One-month carry-over cap on plan credits (owner rule 2026-11-22). Additive: existing terms start at 0 / 0 and are
-- settled from their first month on the next credit hold (credits/buckets.ts planTermCapacity).
ALTER TABLE "CreditPlanTerm" ADD COLUMN "lapsed" INTEGER NOT NULL DEFAULT 0;
ALTER TABLE "CreditPlanTerm" ADD COLUMN "settledMonths" INTEGER NOT NULL DEFAULT 0;
