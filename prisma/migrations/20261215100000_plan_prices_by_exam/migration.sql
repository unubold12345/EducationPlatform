-- Owner request 2026-12-15: plan prices and monthly AI credits follow the exam (code defaults in
-- src/modules/subscriptions/plans.ts). Data only, no schema change. A stored admin row overrides the code default, so
-- a row that still holds the previous default moves to the new one; a row an admin set to anything else is kept.
-- Paid orders, receipts and running sales are not touched (a sale at or above the new price is ignored when charging).
UPDATE "PlanPrice" SET "amountMnt" = 19900 WHERE "program" IN ('entrance', 'jlpt_basic', 'hsk_basic', 'topik_basic') AND "amountMnt" = 29900;
UPDATE "PlanPrice" SET "amountMnt" = 49900 WHERE "program" IN ('entrance:3m', 'jlpt_basic:3m', 'hsk_basic:3m', 'topik_basic:3m') AND "amountMnt" = 79900;
UPDATE "PlanPrice" SET "amountMnt" = 74900 WHERE "program" = 'sat_basic:3m' AND "amountMnt" = 79900;
UPDATE "PlanPrice" SET "amountMnt" = 124900 WHERE "program" = 'sat_pro:3m' AND "amountMnt" = 133900;
UPDATE "PlanPrice" SET "amountMnt" = 39900 WHERE "program" IN ('ielts_basic', 'toefl_basic') AND "amountMnt" = 29900;
UPDATE "PlanPrice" SET "amountMnt" = 99900 WHERE "program" IN ('ielts_basic:3m', 'toefl_basic:3m') AND "amountMnt" = 79900;
UPDATE "PlanPrice" SET "amountMnt" = 59900 WHERE "program" IN ('ielts_pro', 'toefl_pro') AND "amountMnt" = 49900;
UPDATE "PlanPrice" SET "amountMnt" = 149900 WHERE "program" IN ('ielts_pro:3m', 'toefl_pro:3m') AND "amountMnt" = 133900;
UPDATE "CreditAllowance" SET "credits" = 800 WHERE "key" IN ('entrance', 'jlpt_basic', 'hsk_basic', 'topik_basic') AND "credits" = 1200;
UPDATE "CreditAllowance" SET "credits" = 1500 WHERE "key" IN ('ielts_basic', 'toefl_basic') AND "credits" = 1200;
