-- Номын сан chapter summaries (2026-11-26): one summary per book part and language, paid once with credits and shown
-- free afterwards. Additive only: one new table, deleted with its book or account.
CREATE TABLE "ReadingBookSummary" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "bookId" TEXT NOT NULL,
    "part" INTEGER NOT NULL,
    "language" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "credits" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ReadingBookSummary_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "ReadingBookSummary_bookId_part_language_key" ON "ReadingBookSummary"("bookId", "part", "language");
CREATE INDEX "ReadingBookSummary_userId_bookId_idx" ON "ReadingBookSummary"("userId", "bookId");

ALTER TABLE "ReadingBookSummary" ADD CONSTRAINT "ReadingBookSummary_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ReadingBookSummary" ADD CONSTRAINT "ReadingBookSummary_bookId_fkey" FOREIGN KEY ("bookId") REFERENCES "ReadingBook"("id") ON DELETE CASCADE ON UPDATE CASCADE;
