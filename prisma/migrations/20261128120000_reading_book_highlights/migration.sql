-- Номын сан highlights (2026-11-28): passages a student highlighted in a part of their own book, kept to work on later.
-- Additive only: one new table, deleted with its book or account.
CREATE TABLE "ReadingBookHighlight" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "bookId" TEXT NOT NULL,
    "part" INTEGER NOT NULL,
    "start" INTEGER NOT NULL,
    "end" INTEGER NOT NULL,
    "text" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ReadingBookHighlight_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "ReadingBookHighlight_userId_bookId_part_idx" ON "ReadingBookHighlight"("userId", "bookId", "part");

ALTER TABLE "ReadingBookHighlight" ADD CONSTRAINT "ReadingBookHighlight_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ReadingBookHighlight" ADD CONSTRAINT "ReadingBookHighlight_bookId_fkey" FOREIGN KEY ("bookId") REFERENCES "ReadingBook"("id") ON DELETE CASCADE ON UPDATE CASCADE;
