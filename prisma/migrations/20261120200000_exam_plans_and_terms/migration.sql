-- Owner rule 2026-11-20: one plan per exam (ЭЕШ, SAT, IELTS, TOEFL, JLPT, HSK, TOPIK; Pro for SAT, IELTS and TOEFL) and a
-- three-month length for every plan. Additive: the two program CHECK constraints are widened (every older program stays
-- valid; the family plans are retired and kept until they end) and orders gain a "months" column defaulting to 1, so every
-- existing order reads as the one month it bought. Three-month prices are PlanPrice rows keyed "<program>:3m" (no change).
-- Any CHECK on these tables that names "program" is dropped by lookup, as in 20261119120000_english_asian_plans.
DO $$
DECLARE c record;
BEGIN
  FOR c IN
    SELECT conrelid::regclass AS tbl, conname FROM pg_constraint
    WHERE contype = 'c'
      AND conrelid IN ('"Subscription"'::regclass, '"SubscriptionOrder"'::regclass)
      AND pg_get_constraintdef(oid) LIKE '%program%'
  LOOP
    EXECUTE format('ALTER TABLE %s DROP CONSTRAINT %I', c.tbl, c.conname);
  END LOOP;
END $$;
ALTER TABLE "Subscription" ADD CONSTRAINT "Subscription_program_check" CHECK ("program" IN ('entrance', 'sat_basic', 'sat_pro', 'ielts_basic', 'ielts_pro', 'toefl_basic', 'toefl_pro', 'jlpt_basic', 'hsk_basic', 'topik_basic', 'english_basic', 'english_pro', 'asian_basic', 'asian_pro', 'language', 'language_basic', 'ielts', 'sat'));
ALTER TABLE "SubscriptionOrder" ADD CONSTRAINT "SubscriptionOrder_program_check" CHECK ("program" IN ('entrance', 'sat_basic', 'sat_pro', 'ielts_basic', 'ielts_pro', 'toefl_basic', 'toefl_pro', 'jlpt_basic', 'hsk_basic', 'topik_basic', 'english_basic', 'english_pro', 'asian_basic', 'asian_pro', 'language', 'language_basic', 'ielts', 'sat'));
ALTER TABLE "SubscriptionOrder" ADD COLUMN "months" INTEGER NOT NULL DEFAULT 1;
ALTER TABLE "SubscriptionOrder" ADD CONSTRAINT "SubscriptionOrder_months_check" CHECK ("months" IN (1, 3));
