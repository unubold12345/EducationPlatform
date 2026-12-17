-- Words caught in a sitting, practice or the Workshop wait in their own table until the student translates them and
-- saves them to the bank (2026-12-17). Additive: one new table; no existing row or column changes.
CREATE TABLE "VocabularyInboxWord" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "term" TEXT NOT NULL,
    "termKey" TEXT NOT NULL,
    "sourceName" TEXT,
    "translation" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "VocabularyInboxWord_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "VocabularyInboxWord_userId_termKey_key" ON "VocabularyInboxWord"("userId", "termKey");

CREATE INDEX "VocabularyInboxWord_userId_createdAt_idx" ON "VocabularyInboxWord"("userId", "createdAt");

ALTER TABLE "VocabularyInboxWord" ADD CONSTRAINT "VocabularyInboxWord_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
