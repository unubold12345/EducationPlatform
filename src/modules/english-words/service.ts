import "server-only";
import { ApiError } from "@/lib/api";
import { getDb } from "@/lib/db";
import { activeTimedSitting } from "@/modules/exams/active-sitting";
import { findAnyPlan, planWorkshopFor, subscriptionPlans, type PlanDefinition } from "@/modules/subscriptions/plans";
import { termKey } from "@/modules/vocabulary/contracts";
import { addWords, vocabularyLimit } from "@/modules/vocabulary/service";
import {
  ENGLISH_BANK_DECK, ENGLISH_BANK_SOURCE, ENGLISH_WORD_EXAMS, findEnglishWordLevel, readEnglishAdd,
  type EnglishAddReply, type EnglishDeck, type EnglishWord, type EnglishWordAccess, type EnglishWordLevel,
} from "./catalog";
import { englishDeck, englishWords } from "./content";

const englishPlan = (plan: Pick<PlanDefinition, "exams" | "workshops"> | undefined) => ENGLISH_WORD_EXAMS.some(exam => planWorkshopFor(plan, exam));

/**
 * Which decks the student may open (owner request 2026-11-28: 1,500 words for Basic plans, 1,500 more for Pro plans): Basic
 * with any active plan that opens the IELTS, TOEFL or SAT Workshop, Pro when one of those plans is a Pro plan. The retired
 * plans that cover these exams count until they end. No free words.
 */
export async function englishWordAccess(userId: string, now = new Date()): Promise<EnglishWordAccess> {
  const rows = await getDb().subscription.findMany({ where: { userId, startsAt: { lte: now }, endsAt: { gt: now } }, select: { program: true } });
  const plans = rows.map(row => findAnyPlan(row.program)).filter(plan => englishPlan(plan));
  return { basic: plans.length > 0, pro: plans.some(plan => plan?.tier === "pro") };
}

/** The plans on sale that open a level, named on a locked page or refusal, from the plan list so a plan change shows here. */
export const englishWordPlans = (level: EnglishWordLevel) =>
  subscriptionPlans.filter(plan => englishPlan(plan) && (level === "basic" || plan.tier === "pro")).map(plan => plan.title);

const lockedMessage = (level: EnglishWordLevel) => `${findEnglishWordLevel(level).heading} ${englishWordPlans(level).join(", ")} багцад багтана.`;

/** A word list is a dictionary for the exam itself, so it stays closed during a timed sitting, like the other Workshop decks. */
async function requireLevel(userId: string, level: EnglishWordLevel) {
  if (!(await englishWordAccess(userId))[level]) throw new ApiError(403, lockedMessage(level));
  if (await activeTimedSitting(userId)) throw new ApiError(409, "Цагтай шалгалт явагдаж байхад үгсийн сан нээгдэхгүй.");
}

/** The ids of these words that are already in the student's Vocabulary bank (one word is saved once, by its folded term). */
async function savedIds(userId: string, words: readonly EnglishWord[]) {
  const keys = new Map(words.map(word => [termKey(word.term), word.id]));
  const rows = await getDb().vocabularyWord.findMany({ where: { userId, termKey: { in: [...keys.keys()] } }, select: { termKey: true } });
  return rows.flatMap(row => keys.get(row.termKey) ?? []);
}

/** One level's lessons, the words of it already in the bank, and the bank's size, for the deck page. */
export async function openEnglishWords(userId: string, level: EnglishWordLevel): Promise<{ deck: EnglishDeck; saved: string[]; total: number; limit: number }> {
  await requireLevel(userId, level);
  const deck = englishDeck(level);
  const [saved, total, limit] = await Promise.all([
    savedIds(userId, deck.lessons.flatMap(lesson => lesson.words)), getDb().vocabularyWord.count({ where: { userId } }), vocabularyLimit(userId),
  ]);
  return { deck, saved, total, limit };
}

/**
 * Adds deck words to the student's Vocabulary bank: `{ level, ids }`, at most a lesson's words. The words come from the
 * server's deck, never from the request; the bank's own rules apply (words already saved are skipped, the bank size is
 * enforced). They go into one bank deck per level with the Mongolian translation; the bank shows the deck's English
 * definition beside it (read by term in the vocabulary service), and the Mongolian meaning stays on the deck page.
 */
export async function addEnglishWords(userId: string, body: unknown): Promise<EnglishAddReply> {
  const input = readEnglishAdd(body);
  if (!input) throw new ApiError(400, "Хүсэлтийн бүтэц буруу байна.");
  await requireLevel(userId, input.level);
  const words = englishWords(input.level, input.ids);
  if (words.length !== input.ids.length) throw new ApiError(400, "Энэ үгсийн санд байхгүй үг байна.");
  const before = new Set(await savedIds(userId, words));
  const fresh = words.filter(word => !before.has(word.id));
  if (!fresh.length) {
    const [total, limit] = await Promise.all([getDb().vocabularyWord.count({ where: { userId } }), vocabularyLimit(userId)]);
    return { saved: [...before], added: 0, duplicates: words.length, skipped: 0, total, limit };
  }
  const result = await addWords(userId, {
    words: fresh.map(word => ({ term: word.term, translation: word.translation, example: null })),
    deckId: null, deckName: ENGLISH_BANK_DECK[input.level], sourceName: ENGLISH_BANK_SOURCE,
  });
  return {
    saved: await savedIds(userId, words), added: result.added, duplicates: words.length - fresh.length + result.duplicates,
    skipped: result.skipped, total: result.total, limit: result.limit,
  };
}
