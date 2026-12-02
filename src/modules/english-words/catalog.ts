// The English word decks of the IELTS, TOEFL and SAT Workshop tabs (owner request 2026-11-28: Codex's academic word lists in
// the Workshop, with an option to add the words to the Vocabulary bank). Client-safe: names and shapes only. The words are
// plan-gated content read on the server from assets/language-decks/english-<level>.json (scripts/build/build-english-decks.mjs).
//
// One shared pool for the three exams: Basic holds 1,500 core academic words and opens with any IELTS, TOEFL or SAT plan;
// Pro adds 1,500 advanced words (none repeated from Basic) and opens with a Pro plan of those exams.

export const ENGLISH_WORD_LEVELS = [
  { id: "basic", title: "Basic", heading: "Basic академик үгс", text: "Академик 1,500 үндсэн үг" },
  { id: "pro", title: "Pro", heading: "Pro академик үгс", text: "Ахисан түвшний 1,500 академик үг ба нэр томьёо" },
] as const;
export type EnglishWordLevel = (typeof ENGLISH_WORD_LEVELS)[number]["id"];
export const isEnglishWordLevel = (value: unknown): value is EnglishWordLevel => ENGLISH_WORD_LEVELS.some(level => level.id === value);
export const findEnglishWordLevel = (id: EnglishWordLevel) => ENGLISH_WORD_LEVELS.find(level => level.id === id)!;

/** The Workshop tabs the decks are in; the page's back link returns to the tab it was opened from. */
export const ENGLISH_WORD_EXAMS = ["ielts", "toefl", "sat"] as const;
export type EnglishWordExam = (typeof ENGLISH_WORD_EXAMS)[number];
export const isEnglishWordExam = (value: unknown): value is EnglishWordExam => ENGLISH_WORD_EXAMS.includes(value as EnglishWordExam);
export const englishWordsPath = (exam: EnglishWordExam, level: EnglishWordLevel = "basic") =>
  `/labs/english-words?exam=${exam}${level === "basic" ? "" : "&level=" + level}`;

/**
 * `translation`: a short Mongolian equivalent; `meaning`: a Mongolian explanation in a sentence or two; `definition`: a short
 * English learner's definition of the same sense (owner request 2026-11-29).
 */
export type EnglishWord = { id: string; term: string; translation: string; meaning: string; definition: string };
export type EnglishLesson = { id: string; title: string; words: EnglishWord[] };
export type EnglishDeck = { level: EnglishWordLevel; lessons: EnglishLesson[] };

/** What the student may open: Basic with any IELTS, TOEFL or SAT plan, Pro with a Pro plan of those exams. */
export type EnglishWordAccess = Record<EnglishWordLevel, boolean>;

/** One request adds at most a lesson's words. */
export const ENGLISH_WORDS_PER_ADD = 50;
export const ENGLISH_WORDS_BODY_BYTES = 4 * 1024;
export const isEnglishWordId = (value: unknown): value is string => typeof value === "string" && /^[0-9a-f]{10}$/.test(value);

/** The Vocabulary deck the words go into, one per level; the bank shows where they came from. */
export const ENGLISH_BANK_DECK: Record<EnglishWordLevel, string> = { basic: "Академик үгс · Basic", pro: "Академик үгс · Pro" };
export const ENGLISH_BANK_SOURCE = "Workshop · академик үгс";

/** The add request: exactly `{ level, ids }` with 1–50 distinct word ids. */
export function readEnglishAdd(value: unknown): { level: EnglishWordLevel; ids: string[] } | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const input = value as Record<string, unknown>;
  if (Object.keys(input).sort().join() !== "ids,level" || !isEnglishWordLevel(input.level) || !Array.isArray(input.ids)) return null;
  const ids = input.ids;
  if (!ids.length || ids.length > ENGLISH_WORDS_PER_ADD || !ids.every(isEnglishWordId) || new Set(ids).size !== ids.length) return null;
  return { level: input.level, ids: ids as string[] };
}

/** The reply's shape, read by the page: the ids now in the bank and the counts to report. */
export type EnglishAddReply = { saved: string[]; added: number; duplicates: number; skipped: number; total: number; limit: number };
