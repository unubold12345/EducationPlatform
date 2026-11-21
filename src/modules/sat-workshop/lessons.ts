// SAT Workshop lesson pages (owner request 2026-11-20): Дүрмийн workshop, Шилжилт ба тэмдэглэл and Desmos. Each topic is a
// short rule sheet in Mongolian with original practice items. The R&W and Math labs' exercise sets (owner request
// 2026-11-20: original look-alikes of the official 2023+ Digital SAT question types, more practice beside the mocks) are
// books of the same shape: one set per question type, with how to approach it. Pure and erasable TypeScript (tests import it directly).
// The keys live in lessons-data.ts; pages only ever get `publicTopic` (no answer, no explanation) and the check route
// grades one item at a time after its access check.
import { LESSON_BOOKS } from "./lessons-data.ts";

export type LessonPoint = { rule: string; good?: string; bad?: string };
/** A small data table shown with an item (Command of Evidence: quantitative, Math data questions). */
export type LessonTable = { title?: string; head: string[]; rows: string[][] };
/** A choice item's answer is the index of the right option; a number item lists every accepted spelling ("-1.5", "-3/2"). */
export type LessonItem =
  | { id: string; kind: "choice"; prompt: string; passage?: string; table?: LessonTable; options: string[]; answer: number; why: string }
  | { id: string; kind: "number"; prompt: string; passage?: string; table?: LessonTable; answers: string[]; why: string };
/**
 * `group` heads the topic list in the labs ("Асуултын төрлөөр", "Дасгал тест 1", …); lesson workshops have none. `note` is a
 * line under the summary (the English grammar books: where the topic shows up in the mocks); SAT books have none.
 */
export type LessonTopic = { id: string; group?: string; title: string; tag: string; summary: string; note?: string; points: LessonPoint[]; tip: string; items: LessonItem[] };
export type LessonBookId = "rw" | "math" | "expression" | "desmos";
export type LessonBook = { id: LessonBookId; title: string; eyebrow: string; lead: string; topics: LessonTopic[] };

export const LESSON_BOOK_IDS: readonly LessonBookId[] = ["rw", "math", "expression", "desmos"];
export const isLessonBook = (value: unknown): value is LessonBookId => LESSON_BOOK_IDS.includes(value as LessonBookId);
export const lessonBook = (id: LessonBookId): LessonBook => LESSON_BOOKS[id];
export function findTopic(book: unknown, topic: unknown) {
  if (!isLessonBook(book) || typeof topic !== "string") return undefined;
  const index = LESSON_BOOKS[book].topics.findIndex(item => item.id === topic);
  return index < 0 ? undefined : { book: LESSON_BOOKS[book], topic: LESSON_BOOKS[book].topics[index], index };
}
/** The first topic (set) of each page is open to every signed-in student; the rest need the SAT plan (checked on the server). */
export const freeTopic = (index: number) => index === 0;

export type PublicItem = { id: string; kind: "choice" | "number"; prompt: string; passage?: string; table?: LessonTable; options?: string[] };
export type PublicTopic = Omit<LessonTopic, "items"> & { items: PublicItem[] };
/** What a page may show of a topic: the rules and the questions, never an answer or an explanation. */
export function publicTopic(topic: LessonTopic): PublicTopic {
  return { ...topic, items: topic.items.map(item => {
    const shown: PublicItem = { id: item.id, kind: item.kind, prompt: item.prompt, ...(item.passage ? { passage: item.passage } : {}),
      ...(item.table ? { table: { ...item.table, head: [...item.table.head], rows: item.table.rows.map(row => [...row]) } } : {}) };
    return item.kind === "choice" ? { ...shown, options: [...item.options] } : shown;
  }) };
}
/** A locked topic's card: the title and what it covers, no rules and no questions. */
export const lockedTopic = (topic: LessonTopic) => ({ id: topic.id, ...(topic.group ? { group: topic.group } : {}), title: topic.title, tag: topic.tag, summary: topic.summary, count: topic.items.length });

/** A number response as a value: an integer, a decimal or a fraction ("-3/2"), with a Unicode minus allowed. NaN otherwise. */
export function numberValue(text: string) {
  const clean = text.trim().replace(/−/g, "-").replace(/\s+/g, "");
  if (!/^-?(\d+(\.\d+)?|\.\d+|\d+\/\d+)$/.test(clean)) return Number.NaN;
  if (clean.includes("/")) {
    const negative = clean.startsWith("-"), [top, bottom] = clean.replace("-", "").split("/").map(Number);
    return bottom ? (negative ? -1 : 1) * top / bottom : Number.NaN;
  }
  return Number(clean);
}

export type LessonCheck = { correct: boolean; answer: string; why: string };
/** Grades one response; null when the item does not exist or the response is not a string of a sane length. */
export function checkItem(topic: LessonTopic, itemId: unknown, response: unknown): LessonCheck | null {
  const item = topic.items.find(entry => entry.id === itemId);
  if (!item || typeof response !== "string" || response.length > 200) return null;
  if (item.kind === "choice") return { correct: response === item.options[item.answer], answer: item.options[item.answer], why: item.why };
  const value = numberValue(response);
  const correct = Number.isFinite(value) && item.answers.some(answer => Math.abs(numberValue(answer) - value) < 1e-9);
  return { correct, answer: item.answers[0], why: item.why };
}
