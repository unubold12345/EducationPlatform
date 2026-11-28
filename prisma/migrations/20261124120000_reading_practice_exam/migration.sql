-- Reading Lab for TOEFL (2026-11-24): a practice made from the student's own material is in IELTS or TOEFL format, and each
-- exam's page lists its own. Additive only: one column whose default keeps every existing practice an IELTS one.
ALTER TABLE "ReadingPractice" ADD COLUMN "exam" TEXT NOT NULL DEFAULT 'ielts';
