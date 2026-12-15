-- Owner requests 2026-12-15: an ЭЕШ pass until the summer 2027 exam, ЭЕШ list price 29,900 with a 19,900 launch sale,
-- TOPIK 29,900 with 1,200 AI credits. Additive: one nullable column; the rest are data rows.

-- A season pass order keeps the fixed day its access ends; one- and three-month orders leave it empty.
ALTER TABLE "SubscriptionOrder" ADD COLUMN "until" TIMESTAMP(3);

-- ЭЕШ: the list price becomes 29,900 (74,900 for three months) and the 19,900 (49,900) price stays as a sale with no end
-- day (an admin ends it in the Sales tab). Rows an admin priced otherwise, or that already carry a sale, are left alone.
INSERT INTO "PlanPrice" ("program", "amountMnt", "saleAmountMnt", "saleEndsAt", "updatedBy", "updatedAt")
VALUES ('entrance', 29900, 19900, NULL, 'migration', CURRENT_TIMESTAMP)
ON CONFLICT ("program") DO UPDATE SET "amountMnt" = 29900, "saleAmountMnt" = 19900, "saleEndsAt" = NULL, "updatedAt" = CURRENT_TIMESTAMP
WHERE "PlanPrice"."amountMnt" IN (19900, 29900) AND "PlanPrice"."saleAmountMnt" IS NULL;
INSERT INTO "PlanPrice" ("program", "amountMnt", "saleAmountMnt", "saleEndsAt", "updatedBy", "updatedAt")
VALUES ('entrance:3m', 74900, 49900, NULL, 'migration', CURRENT_TIMESTAMP)
ON CONFLICT ("program") DO UPDATE SET "amountMnt" = 74900, "saleAmountMnt" = 49900, "saleEndsAt" = NULL, "updatedAt" = CURRENT_TIMESTAMP
WHERE "PlanPrice"."amountMnt" IN (49900, 74900) AND "PlanPrice"."saleAmountMnt" IS NULL;

-- TOPIK: stored rows still at the 15 December defaults move to the new ones.
UPDATE "PlanPrice" SET "amountMnt" = 29900, "updatedAt" = CURRENT_TIMESTAMP WHERE "program" = 'topik_basic' AND "amountMnt" = 19900;
UPDATE "PlanPrice" SET "amountMnt" = 74900, "updatedAt" = CURRENT_TIMESTAMP WHERE "program" = 'topik_basic:3m' AND "amountMnt" = 49900;
UPDATE "CreditAllowance" SET "credits" = 1200 WHERE "key" = 'topik_basic' AND "credits" = 800;
