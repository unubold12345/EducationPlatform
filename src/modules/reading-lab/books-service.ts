import "server-only";
import { randomUUID } from "node:crypto";
import { cache } from "react";
import { gunzipSync, gzipSync, strFromU8, strToU8 } from "fflate";
import { getDb } from "@/lib/db";
import { ApiError } from "@/lib/api";
import type { Prisma } from "@/generated/prisma/client";
import { readingLabEnabled } from "@/lib/local-pilot";
import { chargeCredits } from "@/modules/credits/service";
import { BOOK_PASSAGE_RATE, BOOK_SUMMARY_RATE, bookExtraCredits, bookSummaryCredits } from "@/modules/credits/pricing";
import { deepseekChat } from "@/modules/tutor/provider";
import { tutorDay } from "@/modules/tutor/contracts";
import { activeTimedSitting } from "@/modules/exams/active-sitting";
import {
  BOOK_HELP_LIMITS, locatePassage, passageMessages, readPassageRequest, readSummaryRequest, readSummaryText, summaryMessages,
  type BookSummaryView, type HelpLanguage,
} from "./book-help";
import { importVocabularyText } from "@/modules/vocabulary/service";
import { readImportCount, isImportLanguage } from "@/modules/vocabulary/contracts";
import { createBookPractice, listBookPracticeMarks } from "./service";
import { READING_COUNT, isReadingLanguage, readReadingCount } from "./contracts";
import { boughtSlots, bookSlots, hasBookPlan, requireBookPlan } from "./book-access";
import { HIGHLIGHT_LIMITS, mergeHighlight, placeHighlight, readHighlightRequest, type BookHighlight, type SavedHighlight } from "./book-highlights";
import {
  BOOK_LIMITS, BOOK_SLOTS, BOOK_SLOTS_FOR_SALE, assignBookSlugs, bookCapacity, bookPages, bookTooLong, buildBook, findPart, isBookId, partLabel, readBookUpload,
  readChapterIndex, readSlotRequest, type BookChapter, type BookScript, type BookShelf, type BookSummary,
} from "./books";

const NOT_FOUND = "Энэ ном олдсонгүй.";
/** Words one chapter scan asks for unless the page sends another count. */
export const BOOK_VOCABULARY_WORDS = 20;
const BAD_SHAPE = "Хүсэлтийн бүтэц буруу байна.";
const asJson = (value: unknown) => value as Prisma.InputJsonValue;
const duplicate = (error: unknown) => (error as { code?: string }).code === "P2002";
const record = (value: unknown): value is Record<string, unknown> => Boolean(value) && typeof value === "object" && !Array.isArray(value);

function ensureEnabled() {
  if (!readingLabEnabled()) throw new ApiError(404, "Туршилтын хуудас идэвхгүй байна.");
}

const SUMMARY_SELECT = { id: true, title: true, author: true, sourceKind: true, script: true, words: true, chapters: true, extraCredits: true, createdAt: true } as const;
type SummaryRow = { id: string; title: string; author: string | null; sourceKind: string; script: string; words: number; chapters: unknown; extraCredits: number; createdAt: Date };
/** One book without its address, which depends on the rest of the shelf (`shelved`). */
type BookIndex = Omit<BookSummary, "slug">;
function summary(row: SummaryRow): BookIndex | null {
  const chapters = readChapterIndex(row.chapters);
  if (!chapters || !["latin", "ja", "zh", "ko"].includes(row.script)) return null;
  return {
    id: row.id, title: row.title, author: row.author, sourceKind: row.sourceKind, script: row.script as BookScript,
    words: row.words, chapters, extraCredits: row.extraCredits, createdAt: row.createdAt.getTime(),
  };
}

const yellowOf = (wallet: { purchased: number; used: number } | null) => Math.max(0, (wallet?.purchased ?? 0) - (wallet?.used ?? 0));

/** The shelf's books with their addresses (`/labs/library/<slug>`), newest first. */
function shelved(rows: SummaryRow[]): BookSummary[] {
  const books = rows.flatMap(row => summary(row) ?? []);
  const slugs = assignBookSlugs(books);
  return books.map(book => ({ ...book, slug: slugs.get(book.id) ?? book.id }));
}

/** The shelf the pages show: every saved book (locked without Pro), the slots and whether one more can be bought. */
export async function bookShelf(userId: string): Promise<BookShelf> {
  const db = getDb();
  const [slots, rows, wallet] = await Promise.all([
    bookSlots(userId),
    db.readingBook.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take: 50, select: SUMMARY_SELECT }),
    db.creditWallet.findUnique({ where: { userId }, select: { purchased: true, used: true } }),
  ]);
  const books = shelved(rows);
  return {
    pro: slots.pro, books, capacity: slots.capacity, bought: slots.bought, yellow: yellowOf(wallet),
    // One more slot is on sale only to Pro, once the included and bought slots are all in use, up to the maximum.
    canBuy: slots.pro && slots.bought < BOOK_SLOTS_FOR_SALE && books.length >= slots.capacity,
  };
}

/** The shelf page's read: the shelf and, with Pro, which parts of its books have practices. */
export async function bookLibrary(userId: string) {
  const shelf = await bookShelf(userId);
  return { shelf, marks: shelf.pro && shelf.books.length ? await listBookPracticeMarks(userId) : [] };
}

/**
 * One book by its address on the student's own shelf, for the book, part and practice pages (null when the student
 * has no such book). A locked book is found too: its page offers only the delete. Read once per request (the page
 * and its title share it).
 */
export const findShelfBook = cache(async (userId: string, slug: string) => {
  const shelf = await bookShelf(userId);
  const book = shelf.books.find(item => item.slug === slug);
  if (!book) return null;
  return { shelf, book, marks: shelf.pro ? await listBookPracticeMarks(userId, book.id) : [] };
});

const encode = (texts: readonly string[]) => gzipSync(strToU8(JSON.stringify(texts)), { level: 6 });
function decode(content: Uint8Array): string[] {
  try {
    const texts: unknown = JSON.parse(strFromU8(gunzipSync(content)));
    if (Array.isArray(texts) && texts.every(text => typeof text === "string")) return texts;
  } catch { /* An unreadable row is reported below. */ }
  throw new ApiError(500, "Номын текстийг уншиж чадсангүй.");
}

/** What an upload returns: the saved book, or (with an extra price not yet confirmed) the price to ask about. */
export type BookUploadReply =
  | { book: BookSummary; shelf: BookShelf; repeated: boolean }
  | { confirm: { price: number; words: number; pages: number } };

/**
 * Save a book from the text the browser extracted (never the file). The server rebuilds and counts it itself: up to
 * 150,000 words it is free; to 200,000 it costs `bookExtraCredits`, charged only when the request carries that same
 * price the student confirmed (otherwise the price is returned and nothing is saved); above that it is refused. Pro
 * and a free slot are checked before anything is charged, and again, under the student's wallet lock, just before
 * the row is written; a repeated request (same `requestId`) returns the book it saved.
 */
export async function uploadBook(userId: string, body: unknown) {
  ensureEnabled();
  const input = readBookUpload(body);
  if (!input) throw new ApiError(400, BAD_SHAPE);
  await requireBookPlan(userId);
  const db = getDb();
  const earlier = await db.readingBook.findUnique({ where: { userId_requestId: { userId, requestId: input.requestId } }, select: { id: true } });
  if (earlier) {
    const shelf = await bookShelf(userId);
    const book = shelf.books.find(item => item.id === earlier.id);
    if (book) return { book, shelf, repeated: true } satisfies BookUploadReply;
  }
  const built = buildBook(input.chapters);
  if (built.chars < BOOK_LIMITS.minChars) throw new ApiError(422, "Номоос хангалттай текст олдсонгүй. Скан хийсэн PDF-ийг одоогоор уншихгүй.");
  const tooLong = bookTooLong(built.words);
  if (tooLong) throw new ApiError(413, tooLong);
  const price = bookExtraCredits(built.words);
  if (price > 0 && input.confirm !== price) return { confirm: { price, words: built.words, pages: bookPages(built.words) } } satisfies BookUploadReply;

  const { capacity } = await bookSlots(userId);
  if (await db.readingBook.count({ where: { userId } }) >= capacity) throw new ApiError(409, fullMessage(capacity));
  const content = encode(built.texts);

  const save = async () => {
    await db.creditWallet.createMany({ data: [{ userId }], skipDuplicates: true });
    try {
      return await db.$transaction(async tx => {
        // The wallet row is the student's lock: two uploads (or an upload and a slot purchase) cannot both take the last slot.
        await tx.$queryRaw`SELECT "userId" FROM "CreditWallet" WHERE "userId" = ${userId} FOR UPDATE`;
        const room = bookCapacity(await hasBookPlan(userId, new Date(), tx), await boughtSlots(userId, tx));
        if (await tx.readingBook.count({ where: { userId } }) >= room) throw new ApiError(409, fullMessage(room));
        return tx.readingBook.create({
          data: {
            userId, title: input.title, author: input.author, sourceKind: input.sourceKind, script: built.script, words: built.words, chars: built.chars,
            chapters: asJson(built.chapters), content, extraCredits: price, requestId: input.requestId,
          },
          select: SUMMARY_SELECT,
        });
      });
    } catch (error) {
      if (duplicate(error)) throw new ApiError(409, "Энэ ном аль хэдийн хадгалагдсан байна. Хуудсаа дахин ачаална уу.");
      throw error;
    }
  };
  // Above the free length the fee goes through the credit ledger: held first, kept only when the book is saved.
  const row = price > 0 ? await chargeCredits(userId, "book-extra-words", async () => ({ row: await save() }), { hold: price }) : { row: await save() };
  // The new book's address depends on the shelf (a second book of the same title gets "-2").
  const shelf = await bookShelf(userId);
  const book = shelf.books.find(item => item.id === row.row.id);
  if (!book) throw new ApiError(500, "Номыг хадгалж чадсангүй.");
  return { book, shelf, repeated: false, ...("credits" in row ? { credits: row.credits } : {}) };
}

function fullMessage(capacity: number) {
  return capacity >= BOOK_SLOTS.max
    ? `Хамгийн ихдээ ${BOOK_SLOTS.max} ном хадгална. Шинэ ном оруулахын өмнө нэгийг нь устгана уу.`
    : `Номын ${capacity} зай дүүрсэн байна. Нэг номоо устгах эсвэл ${BOOK_SLOTS.credits} шар кредитээр зай нэмнэ үү.`;
}

/** Delete only the student's own book; its practices go with it and its slot is free again. Allowed while locked. */
export async function deleteBook(userId: string, id: string) {
  ensureEnabled();
  if (!isBookId(id)) throw new ApiError(400, "Номын түлхүүр буруу байна.");
  const result = await getDb().readingBook.deleteMany({ where: { id, userId } });
  if (!result.count) throw new ApiError(404, NOT_FOUND);
  return { shelf: await bookShelf(userId) };
}

/**
 * Buy one more book slot with purchased ("yellow") credits only, like vocabulary space: under the wallet lock, a
 * compare-and-set on the purchased credits, recorded by the page's `requestId` so a repeated request buys once.
 * Pro only, only once the slots are full, at most `BOOK_SLOTS.max` books in all. Nothing is spent when it fails.
 */
export async function buyBookSlot(userId: string, body: unknown) {
  ensureEnabled();
  const input = readSlotRequest(body);
  if (!input) throw new ApiError(400, BAD_SHAPE);
  await requireBookPlan(userId);
  const db = getDb(), credits = BOOK_SLOTS.credits;
  await db.creditWallet.createMany({ data: [{ userId }], skipDuplicates: true });
  const bought = await db.$transaction(async tx => {
    await tx.$queryRaw`SELECT "userId" FROM "CreditWallet" WHERE "userId" = ${userId} FOR UPDATE`;
    if (await tx.readingBookSlot.findUnique({ where: { userId_requestId: { userId, requestId: input.requestId } }, select: { id: true } })) return false;
    const have = await boughtSlots(userId, tx);
    if (have >= BOOK_SLOTS_FOR_SALE) throw new ApiError(409, `Хамгийн ихдээ ${BOOK_SLOTS.max} ном хадгална; нэмэх зай үлдээгүй.`);
    if (await tx.readingBook.count({ where: { userId } }) < bookCapacity(true, have)) throw new ApiError(409, "Танд номын сул зай байна. Зай дүүрсэн үед нэмж авна.");
    const taken = await tx.$executeRaw`UPDATE "CreditWallet" SET "used" = "used" + ${credits}, "updatedAt" = NOW() WHERE "userId" = ${userId} AND "used" + ${credits} <= "purchased"`;
    if (!taken) {
      const left = yellowOf(await tx.creditWallet.findUnique({ where: { userId }, select: { purchased: true, used: true } }));
      throw new ApiError(402, `Шар кредит хүрэлцэхгүй байна: ${credits} кредит хэрэгтэй, танд ${left.toLocaleString("en-US")} байна. Зөвхөн худалдаж авсан кредитээр зай нэмнэ.`);
    }
    await tx.readingBookSlot.create({ data: { userId, requestId: input.requestId, credits } });
    return true;
  });
  return { shelf: await bookShelf(userId), spent: bought ? credits : 0, repeated: !bought };
}

/** The student's own book with its text, and one part of it. Pro only. */
async function ownPart(userId: string, id: string, n: number | null) {
  ensureEnabled();
  if (!isBookId(id) || n === null) throw new ApiError(400, "Номын хэсгийн түлхүүр буруу байна.");
  await requireBookPlan(userId);
  const row = await getDb().readingBook.findFirst({ where: { id, userId }, select: { ...SUMMARY_SELECT, content: true } });
  const book = row ? summary(row) : null;
  if (!row || !book) throw new ApiError(404, NOT_FOUND);
  const found = findPart(book.chapters, n);
  const texts = decode(row.content);
  if (!found || typeof texts[n] !== "string") throw new ApiError(404, "Энэ бүлэг олдсонгүй.");
  return { book, chapter: found.chapter as BookChapter, part: found.part, text: texts[n], name: `${book.title} · ${partLabel(found.chapter, found.part)}` };
}

/** One part's text to read on the page. No AI, no credits. */
export async function readBookPart(userId: string, id: string, n: number | null) {
  const { book, chapter, part, text } = await ownPart(userId, id, n);
  return { bookId: book.id, part: part.n, title: partLabel(chapter, part), words: part.words, text };
}

/** A Reading Lab practice from one part: `{ language, count }`, priced and run as a practice from pasted text. */
export async function bookPartPractice(userId: string, id: string, n: number | null, body: unknown) {
  if (!record(body) || Object.keys(body).some(key => key !== "language" && key !== "count")) throw new ApiError(400, BAD_SHAPE);
  const language = body.language ?? "mn";
  if (!isReadingLanguage(language)) throw new ApiError(400, "Тайлбарын хэл буруу байна.");
  const count = readReadingCount(body.count === undefined ? null : String(body.count));
  if (count === null) throw new ApiError(400, `Асуултын тоо ${READING_COUNT.min}–${READING_COUNT.max} байна.`);
  const { book, part, text, name } = await ownPart(userId, id, n);
  return createBookPractice(userId, { bookId: book.id, part: part.n, name, text, language, count });
}

/** Words from one part, for the student to review and save like a file scan: `{ language, count }`. */
export async function bookPartVocabulary(userId: string, id: string, n: number | null, body: unknown) {
  if (!record(body) || Object.keys(body).some(key => key !== "language" && key !== "count")) throw new ApiError(400, BAD_SHAPE);
  const language = body.language ?? "mn";
  if (!isImportLanguage(language)) throw new ApiError(400, "Орчуулгын хэл буруу байна.");
  const requested = readImportCount(body.count === undefined ? String(BOOK_VOCABULARY_WORDS) : String(body.count));
  if (requested === null) throw new ApiError(400, "Үгийн тоо буруу байна.");
  const { text, name } = await ownPart(userId, id, n);
  return importVocabularyText(userId, { name, text, language, requested });
}

// ---------- AI help on a part (owner pick 2026-11-26): a kept summary, and help with a selected passage ----------

const SUMMARY_VIEW = { language: true, text: true, credits: true, createdAt: true } as const;
const summaryView = (row: { language: string; text: string; credits: number; createdAt: Date }): BookSummaryView =>
  ({ language: row.language as HelpLanguage, text: row.text, credits: row.credits, createdAt: row.createdAt.getTime() });

/** The summaries already written for one part, for its page (the page shows them only with Pro). */
export async function partSummaries(userId: string, bookId: string, part: number): Promise<BookSummaryView[]> {
  const rows = await getDb().readingBookSummary.findMany({ where: { userId, bookId, part }, orderBy: { createdAt: "asc" }, select: SUMMARY_VIEW });
  return rows.map(summaryView);
}

async function ensureNoTimedSitting(userId: string) {
  // Like every Workspace AI help, closed during an open timed sitting, before and after the provider call.
  if (await activeTimedSitting(userId)) throw new ApiError(403, "Хугацаатай шалгалт нээлттэй байна. Шалгалтаа дуусгасны дараа AI тусламжийг ашиглана уу.");
}
function ensureProvider() {
  if (!process.env.DEEPSEEK_API_KEY?.trim()) throw new ApiError(503, "AI тусламж одоогоор холбогдоогүй байна.");
}

const HELP_LEASE_MS = 120_000;
/** The daily budget and one request in flight for a student's book help (summaries and passage answers together). */
async function withBookHelpSlot<T>(userId: string, work: () => Promise<T>): Promise<T> {
  const db = getDb();
  const now = Date.now(), key = `education-book-help:${userId}:${tutorDay(now)}`, lease = BigInt(now + HELP_LEASE_MS);
  await db.rateLimit.upsert({ where: { key }, create: { id: randomUUID(), key, count: 0, lastRequest: BigInt(0) }, update: {} });
  // Database compare-and-set: a daily budget and one request in flight, across every server instance.
  const reserved = await db.rateLimit.updateMany({ where: { key, count: { lt: BOOK_HELP_LIMITS.daily }, lastRequest: { lte: BigInt(now) } }, data: { count: { increment: 1 }, lastRequest: lease } });
  if (!reserved.count) throw new ApiError(429, `Өмнөх хүсэлт боловсруулж байна эсвэл өдрийн ${BOOK_HELP_LIMITS.daily} хүсэлтийн хязгаарт хүрсэн. Түр хүлээгээд дахин оролдоно уу.`);
  try { return await work(); }
  finally {
    // Only release the lease this request holds.
    await db.rateLimit.updateMany({ where: { key, lastRequest: lease }, data: { lastRequest: BigInt(Date.now() + 1000) } });
  }
}

/**
 * A summary of one part in Mongolian or English (`{ language }`), written once and kept: a part that already has one
 * in that language returns it free. Priced by the part's length (`bookSummaryCredits`), held before the call and
 * refunded on any failure, including a reply that is not a summary or a second request that saved first.
 */
export async function bookPartSummary(userId: string, id: string, n: number | null, body: unknown) {
  const input = readSummaryRequest(body);
  if (!input) throw new ApiError(400, BAD_SHAPE);
  const { book, chapter, part, text } = await ownPart(userId, id, n);
  const db = getDb();
  const where = { bookId_part_language: { bookId: book.id, part: part.n, language: input.language } };
  const saved = await db.readingBookSummary.findUnique({ where, select: SUMMARY_VIEW });
  if (saved) return { summary: summaryView(saved), repeated: true };
  await ensureNoTimedSitting(userId);
  ensureProvider();
  const price = bookSummaryCredits(text.length, book.script !== "latin");
  return chargeCredits(userId, "book-summary", meter => withBookHelpSlot(userId, async () => {
    const reply = await deepseekChat(summaryMessages({ title: book.title, author: book.author, chapter: partLabel(chapter, part), text, language: input.language }), BOOK_SUMMARY_RATE.outputTokens, meter);
    const summary = readSummaryText(reply);
    if (!summary) throw new ApiError(503, "Хураангуй бүрэн ирсэнгүй. Дахин оролдоно уу; кредит буцаагдсан.");
    await ensureNoTimedSitting(userId);
    try {
      const row = await db.readingBookSummary.create({ data: { userId, bookId: book.id, part: part.n, language: input.language, text: summary, credits: price }, select: SUMMARY_VIEW });
      return { summary: summaryView(row), repeated: false };
    } catch (error) {
      if (duplicate(error)) throw new ApiError(409, "Энэ хэсгийн хураангуй аль хэдийн бэлэн болсон. Хуудсаа дахин ачаална уу.");
      throw error;
    }
  }), { hold: price });
}

/**
 * One answer about a passage the student selected in a part: `{ selection, mode, message, language, previous? }`.
 * The server finds the passage in the stored text (a selection that is not in this part is refused before anything
 * is held) and sends the model only that passage, the text around it and, for a follow-up, the last answer.
 */
export async function bookPartPassage(userId: string, id: string, n: number | null, body: unknown) {
  const input = readPassageRequest(body);
  if (!input) throw new ApiError(400, BAD_SHAPE);
  const { book, chapter, part, text } = await ownPart(userId, id, n);
  const found = locatePassage(text, input.selection, book.script);
  if (!found) throw new ApiError(422, "Сонгосон хэсэг энэ бүлгээс олдсонгүй. Текстээс дахин сонгоно уу.");
  await ensureNoTimedSitting(userId);
  ensureProvider();
  return chargeCredits(userId, "book-passage", meter => withBookHelpSlot(userId, async () => {
    const message = await deepseekChat(passageMessages({
      title: book.title, author: book.author, chapter: partLabel(chapter, part), ...found,
      mode: input.mode, message: input.message, language: input.language, previous: input.previous,
    }), BOOK_PASSAGE_RATE.outputTokens, meter);
    await ensureNoTimedSitting(userId);
    return { message };
  }));
}

// ---------- Highlights (owner request 2026-11-28): passages marked in a part and kept to work on later, free ----------

const HIGHLIGHT_VIEW = { id: true, start: true, end: true, text: true, createdAt: true } as const;
const highlightView = (row: { id: string; start: number; end: number; text: string; createdAt: Date }): SavedHighlight =>
  ({ id: row.id, start: row.start, end: row.end, text: row.text, createdAt: row.createdAt.getTime() });

/** One part's highlights in reading order, for its page (shown only with Pro, like the text). */
export async function partHighlights(userId: string, bookId: string, part: number): Promise<SavedHighlight[]> {
  const rows = await getDb().readingBookHighlight.findMany({ where: { userId, bookId, part }, orderBy: { start: "asc" }, select: HIGHLIGHT_VIEW });
  return rows.map(highlightView);
}

/** Every highlight in a book, by part and then in reading order, for the book's page. */
export async function bookHighlights(userId: string, bookId: string): Promise<BookHighlight[]> {
  const rows = await getDb().readingBookHighlight.findMany({
    where: { userId, bookId }, orderBy: [{ part: "asc" }, { start: "asc" }], take: HIGHLIGHT_LIMITS.perBook, select: { ...HIGHLIGHT_VIEW, part: true },
  });
  return rows.map(row => ({ ...highlightView(row), part: row.part }));
}

/**
 * Save a highlight in a part: `{ start, end, text }`, positions in the part's text and the words the browser selected.
 * Pro and the student's own book (`ownPart`). The server trims the edges, checks the span is inside the part and holds the
 * same words, and stores its own copy of them; a highlight that overlaps saved ones is joined with them into one. At most
 * `HIGHLIGHT_LIMITS.perBook` in a book. Writes for one book run one at a time under its row lock. Returns the part's list.
 */
export async function saveBookHighlight(userId: string, id: string, n: number | null, body: unknown) {
  const input = readHighlightRequest(body);
  if (!input) throw new ApiError(400, BAD_SHAPE);
  const { book, part, text } = await ownPart(userId, id, n);
  const placed = placeHighlight(text, input.start, input.end, input.text, book.script);
  if (placed === "long") throw new ApiError(422, `Нэг тэмдэглэгээ ${HIGHLIGHT_LIMITS.chars.toLocaleString("en-US")} тэмдэгт хүртэл байна. Богино хэсэг сонгоно уу.`);
  if (typeof placed === "string") throw new ApiError(422, "Сонгосон хэсгийг энэ бүлгээс олсонгүй. Текстээс дахин сонгоно уу.");
  const db = getDb(), where = { userId, bookId: book.id, part: part.n };
  return db.$transaction(async tx => {
    // The book row is the lock: two saves in one book cannot both pass the count or leave overlapping highlights.
    await tx.$queryRaw`SELECT "id" FROM "ReadingBook" WHERE "id" = ${book.id} AND "userId" = ${userId} FOR UPDATE`;
    const saved = await tx.readingBookHighlight.findMany({ where, select: { id: true, start: true, end: true } });
    const merged = mergeHighlight(saved, placed.start, placed.end);
    if (merged.covered) return { highlights: (await tx.readingBookHighlight.findMany({ where, orderBy: { start: "asc" }, select: HIGHLIGHT_VIEW })).map(highlightView), saved: merged.covered, repeated: true };
    if (merged.end - merged.start > HIGHLIGHT_LIMITS.chars) throw new ApiError(422, `Өмнөх тэмдэглэгээтэй нийлээд ${HIGHLIGHT_LIMITS.chars.toLocaleString("en-US")} тэмдэгтээс урт болно. Богино хэсэг сонгоно уу.`);
    if (!merged.replaces.length && await tx.readingBookHighlight.count({ where: { userId, bookId: book.id } }) >= HIGHLIGHT_LIMITS.perBook) {
      throw new ApiError(409, `Нэг номд ${HIGHLIGHT_LIMITS.perBook} тэмдэглэгээ хүртэл хадгална. Хэрэггүй болсныг нь арилгана уу.`);
    }
    if (merged.replaces.length) await tx.readingBookHighlight.deleteMany({ where: { ...where, id: { in: merged.replaces } } });
    const row = await tx.readingBookHighlight.create({ data: { ...where, start: merged.start, end: merged.end, text: text.slice(merged.start, merged.end) }, select: { id: true } });
    const list = await tx.readingBookHighlight.findMany({ where, orderBy: { start: "asc" }, select: HIGHLIGHT_VIEW });
    return { highlights: list.map(highlightView), saved: row.id, repeated: false };
  });
}

/** Remove one of the student's own highlights in a part; allowed while the library is locked, like deleting a book. */
export async function deleteBookHighlight(userId: string, id: string, n: number | null, highlightId: string) {
  ensureEnabled();
  if (!isBookId(id) || n === null || !isBookId(highlightId)) throw new ApiError(400, "Тэмдэглэгээний түлхүүр буруу байна.");
  const result = await getDb().readingBookHighlight.deleteMany({ where: { id: highlightId, userId, bookId: id, part: n } });
  if (!result.count) throw new ApiError(404, "Энэ тэмдэглэгээ олдсонгүй.");
  return { highlights: await partHighlights(userId, id, n) };
}
