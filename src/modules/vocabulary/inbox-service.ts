import "server-only";
import { randomUUID } from "node:crypto";
import { getDb } from "@/lib/db";
import { ApiError } from "@/lib/api";
import { chargeCredits } from "@/modules/credits/service";
import { vocabularyTranslateCredits, vocabularyTranslateOutputTokens } from "@/modules/credits/pricing";
import { activeTimedSitting } from "@/modules/exams/active-sitting";
import { tutorDay } from "@/modules/tutor/contracts";
import { termKey } from "./contracts";
import {
  INBOX_LIMITS, parseTranslations, readInboxAdd, readInboxIds, readInboxSave, readInboxTranslate, translateMessages,
  type InboxAddReply, type InboxSaveReply, type InboxTranslateReply, type InboxWord,
} from "./inbox";
import { addWords, deepseekWords, vocabularyLimit } from "./service";

/** Small request bodies: one caught word, or the whole waiting list with a translation each. */
export const INBOX_ADD_BYTES = 4 * 1024;
export const INBOX_LIST_BYTES = 384 * 1024;

const LEASE_MS = 90_000;
const PROVIDER_MS = 60_000;
const SELECT = { id: true, term: true, sourceName: true, translation: true, createdAt: true } as const;
type Row = { id: string; term: string; sourceName: string | null; translation: string | null; createdAt: Date };
const publicInbox = (row: Row): InboxWord => ({ id: row.id, term: row.term, sourceName: row.sourceName, translation: row.translation, createdAt: row.createdAt.toISOString() });
const duplicate = (error: unknown) => (error as { code?: string }).code === "P2002";

/** The student's waiting words, oldest first, so the list reads in the order they were caught. */
export async function listInbox(userId: string): Promise<InboxWord[]> {
  const rows = await getDb().vocabularyInboxWord.findMany({ where: { userId }, orderBy: { createdAt: "asc" }, take: INBOX_LIMITS.words, select: SELECT });
  return rows.map(publicInbox);
}

/**
 * The add box in a sitting, practice or the Workshop. No AI and no translation: the word only waits. It is allowed during
 * a timed sitting (it reveals nothing); a word already in the bank is refused, one already waiting is reported as such.
 */
export async function addInboxWord(userId: string, body: unknown): Promise<InboxAddReply> {
  const input = readInboxAdd(body);
  if (!input) throw new ApiError(400, "Үгээ бичнэ үү. 160 тэмдэгт хүртэл байна.");
  const db = getDb(), key = termKey(input.term);
  const [inBank, waiting, count] = await Promise.all([
    db.vocabularyWord.findUnique({ where: { userId_termKey: { userId, termKey: key } }, select: { id: true } }),
    db.vocabularyInboxWord.findUnique({ where: { userId_termKey: { userId, termKey: key } }, select: SELECT }),
    db.vocabularyInboxWord.count({ where: { userId } }),
  ]);
  if (inBank) throw new ApiError(409, `“${input.term}” үгсийн санд аль хэдийн байна.`);
  if (waiting) return { word: publicInbox(waiting), pending: count, already: true };
  if (count >= INBOX_LIMITS.words) throw new ApiError(409, `Хүлээгдэж буй ${INBOX_LIMITS.words} үг байна. Үгсийн сан хуудаснаас заримыг нь хадгалах эсвэл устгаад дахин нэмнэ үү.`);
  try {
    const row = await db.vocabularyInboxWord.create({ data: { userId, term: input.term, termKey: key, sourceName: input.sourceName }, select: SELECT });
    return { word: publicInbox(row), pending: count + 1, already: false };
  } catch (error) {
    // The same word sent twice at once: the second finds the first.
    if (!duplicate(error)) throw error;
    const row = await db.vocabularyInboxWord.findUnique({ where: { userId_termKey: { userId, termKey: key } }, select: SELECT });
    if (!row) throw error;
    return { word: publicInbox(row), pending: count + 1, already: true };
  }
}

/** Remove waiting words; only the student's own ids count. */
export async function deleteInboxWords(userId: string, body: unknown) {
  const ids = readInboxIds(body);
  if (!ids) throw new ApiError(400, "Хүсэлтийн бүтэц буруу байна.");
  const result = await getDb().vocabularyInboxWord.deleteMany({ where: { userId, id: { in: ids } } });
  return { removed: result.count };
}

async function ensureNoTimedExam(userId: string) {
  if (await activeTimedSitting(userId)) throw new ApiError(403, "Хугацаатай шалгалт нээлттэй байна. AI орчуулга шалгалт дууссаны дараа нээгдэнэ; орчуулгаа гараар бичиж болно.");
}

/**
 * AI translations for waiting words, for credits (`vocabulary-translate`). The page sends each word's id with its term as
 * the page shows it (the student may have corrected it); only the student's own waiting words are translated. Closed
 * while a timed sitting is open, checked before and after the provider call. The price is known from the terms, so it is
 * held first; the charge settles to the words that came back translated and the whole hold returns on any failure.
 * Translations are stored on the waiting words, so a paid answer survives a reload.
 */
export async function translateInboxWords(userId: string, body: unknown): Promise<InboxTranslateReply> {
  const input = readInboxTranslate(body);
  if (!input) throw new ApiError(400, `1–${INBOX_LIMITS.translateWords} үг сонгоно уу.`);
  await ensureNoTimedExam(userId);
  if (!process.env.DEEPSEEK_API_KEY?.trim()) throw new ApiError(503, "AI орчуулга одоогоор холбогдоогүй байна.");
  const db = getDb();
  const owned = await db.vocabularyInboxWord.findMany({ where: { userId, id: { in: input.items.map(item => item.id) } }, select: { id: true } });
  if (owned.length !== input.items.length) throw new ApiError(404, "Зарим үг жагсаалтад алга. Хуудсаа шинэчлээд дахин оролдоно уу.");
  const terms = input.items.map(item => item.term);
  const chars = terms.reduce((sum, term) => sum + term.length, 0);
  const now = Date.now(), limitKey = `education-vocabulary-translate:${userId}:${tutorDay(now)}`, lease = BigInt(now + LEASE_MS);

  return chargeCredits(userId, "vocabulary-translate", async meter => {
    await db.rateLimit.upsert({ where: { key: limitKey }, create: { id: randomUUID(), key: limitKey, count: 0, lastRequest: BigInt(0) }, update: {} });
    // A daily budget and one request in flight, across every server instance.
    const reserved = await db.rateLimit.updateMany({
      where: { key: limitKey, count: { lt: INBOX_LIMITS.dailyTranslations }, lastRequest: { lte: BigInt(now) } },
      data: { count: { increment: 1 }, lastRequest: lease },
    });
    if (!reserved.count) throw new ApiError(429, `Орчуулж байна эсвэл өдрийн ${INBOX_LIMITS.dailyTranslations} орчуулгын хязгаарт хүрсэн. Түр хүлээгээд дахин оролдоно уу.`);
    try {
      const messages = translateMessages(terms, input.language);
      let translated: (string | null)[] | null = null;
      // One silent retry when the reply cannot be read.
      for (let attempt = 0; attempt < 2 && !translated; attempt++) {
        translated = parseTranslations(await deepseekWords(messages, meter, vocabularyTranslateOutputTokens(terms.length), PROVIDER_MS), terms.length);
      }
      if (!translated) throw new ApiError(503, "AI эдгээр үгийг орчуулж чадсангүй. Үгээ шалгаад дахин оролдоно уу.");
      // Another tab may start a timed exam while the provider is answering.
      await ensureNoTimedExam(userId);
      const done = input.items.flatMap((item, index) => translated![index] ? [{ id: item.id, translation: translated![index]! }] : []);
      await db.$transaction(done.map(item => db.vocabularyInboxWord.updateMany({ where: { id: item.id, userId }, data: { translation: item.translation } })));
      return {
        translations: done,
        translated: done.length,
        missed: input.items.filter((_, index) => !translated![index]).map(item => item.id),
        language: input.language,
      };
    } finally {
      // Only release the lease this request holds.
      await db.rateLimit.updateMany({ where: { key: limitKey, lastRequest: lease }, data: { lastRequest: BigInt(Date.now() + 2000) } });
    }
  }, { hold: vocabularyTranslateCredits(chars, terms.length), settle: reply => vocabularyTranslateCredits(chars, reply.translated) });
}

/**
 * Save waiting words to the bank with the translations the page sends (typed or AI-written, as the student left them).
 * The bank's own rules apply (`addWords`: its size, duplicates, the deck). A word that is in the bank afterwards, saved now
 * or already there, leaves the waiting list; a word the bank had no room for keeps waiting.
 */
export async function saveInboxWords(userId: string, body: unknown): Promise<InboxSaveReply> {
  const input = readInboxSave(body);
  if (!input) throw new ApiError(400, "Хадгалах үг бүрт орчуулга бичнэ үү. Орчуулга 500 тэмдэгт хүртэл байна.");
  const db = getDb();
  const rows = await db.vocabularyInboxWord.findMany({ where: { userId, id: { in: input.items.map(item => item.id) } }, select: { id: true, sourceName: true } });
  const owned = new Map(rows.map(row => [row.id, row]));
  const items = input.items.filter(item => owned.has(item.id));
  if (!items.length) throw new ApiError(404, "Эдгээр үг жагсаалтад алга. Хуудсаа шинэчилнэ үү.");
  const keys = items.map(item => termKey(item.term));
  const known = new Set((await db.vocabularyWord.findMany({ where: { userId, termKey: { in: keys } }, select: { termKey: true } })).map(row => row.termKey));
  // Words already in the bank leave the list first, so a full bank still clears them.
  const already = items.filter(item => known.has(termKey(item.term))).map(item => item.id);
  if (already.length) await db.vocabularyInboxWord.deleteMany({ where: { userId, id: { in: already } } });
  const fresh = items.filter(item => !known.has(termKey(item.term)));
  if (!fresh.length) {
    const [total, limit] = await Promise.all([db.vocabularyWord.count({ where: { userId } }), vocabularyLimit(userId)]);
    return { words: [], added: 0, duplicates: already.length, skipped: 0, total, limit, deck: null, removed: already };
  }
  const saved = await addWords(userId, {
    words: fresh.map(item => ({ term: item.term, translation: item.translation, example: null, sourceName: owned.get(item.id)!.sourceName })),
    deckId: input.deckId, deckName: input.deckName, sourceName: null,
  });
  const stored = new Set(saved.words.map(word => termKey(word.term)));
  const moved = fresh.filter(item => stored.has(termKey(item.term))).map(item => item.id);
  if (moved.length) await db.vocabularyInboxWord.deleteMany({ where: { userId, id: { in: moved } } });
  return { ...saved, duplicates: saved.duplicates + already.length, removed: [...already, ...moved] };
}
