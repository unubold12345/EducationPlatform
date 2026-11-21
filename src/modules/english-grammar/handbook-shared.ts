// Client-safe names and shapes the handbook's server page and its client parts share (owner request 2026-11-21). No keys.
import type { GrammarLevel, IeltsUse } from "./taxonomy.ts";

export type HandbookExam = "eesh" | "sat" | "toefl" | "ielts";
export type MockExamName = "eesh" | "sat" | "toefl";
export type ExamCounts = Record<MockExamName, number>;
/** One topic in the tree: names, level, item count, whether it is open to this student, the mocks' counts, IELTS use. */
export type TreeEntry = { id: string; group: string; title: string; tag: string; level: GrammarLevel; count: number; open: boolean; mocks: ExamCounts; ielts: IeltsUse[] };
/** One mock question this student may practise on a topic: where it is and how their practice of it went. */
export type MockEntryView = { exam: MockExamName; slug: string; id: string; source: string; state: "correct" | "wrong" | "review" | null };

export const EXAM_NAMES: Record<HandbookExam, string> = { eesh: "ЭЕШ", sat: "SAT", toefl: "TOEFL", ielts: "IELTS" };
export const isHandbookExam = (value: unknown): value is HandbookExam => value === "eesh" || value === "sat" || value === "toefl" || value === "ielts";
/** Whether an exam uses a topic: its mocks have questions on it, or (IELTS) it earns Writing and Speaking marks. */
export const usedIn = (entry: Pick<TreeEntry, "mocks" | "ielts">, exam: HandbookExam) => exam === "ielts" ? entry.ielts.length > 0 : entry.mocks[exam] > 0;
/** Browser progress of the handbook's own items ("grammar/<topic>/<item>" → right or not). */
export const HANDBOOK_PROGRESS_STORE = "grammar-handbook-v1";
