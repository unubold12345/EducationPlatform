-- Reading Lab "Өөрийн ном" (2026-11-23): a Pro student's own books, bought book slots, and practices made from a book
-- part. Additive only: two new tables and two nullable columns on ReadingPractice.
CREATE TABLE "ReadingBook" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "author" TEXT,
    "sourceKind" TEXT NOT NULL,
    "script" TEXT NOT NULL,
    "words" INTEGER NOT NULL,
    "chars" INTEGER NOT NULL,
    "chapters" JSONB NOT NULL,
    "content" BYTEA NOT NULL,
    "extraCredits" INTEGER NOT NULL DEFAULT 0,
    "requestId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ReadingBook_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "ReadingBookSlot" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "requestId" TEXT NOT NULL,
    "credits" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ReadingBookSlot_pkey" PRIMARY KEY ("id")
);

ALTER TABLE "ReadingPractice" ADD COLUMN "bookId" TEXT;
ALTER TABLE "ReadingPractice" ADD COLUMN "bookPart" INTEGER;

CREATE UNIQUE INDEX "ReadingBook_userId_requestId_key" ON "ReadingBook"("userId", "requestId");
CREATE INDEX "ReadingBook_userId_createdAt_idx" ON "ReadingBook"("userId", "createdAt");
CREATE UNIQUE INDEX "ReadingBookSlot_userId_requestId_key" ON "ReadingBookSlot"("userId", "requestId");
CREATE INDEX "ReadingBookSlot_userId_createdAt_idx" ON "ReadingBookSlot"("userId", "createdAt");
CREATE UNIQUE INDEX "ReadingPractice_bookId_bookPart_key" ON "ReadingPractice"("bookId", "bookPart");

ALTER TABLE "ReadingBook" ADD CONSTRAINT "ReadingBook_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ReadingBookSlot" ADD CONSTRAINT "ReadingBookSlot_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ReadingPractice" ADD CONSTRAINT "ReadingPractice_bookId_fkey" FOREIGN KEY ("bookId") REFERENCES "ReadingBook"("id") ON DELETE CASCADE ON UPDATE CASCADE;
