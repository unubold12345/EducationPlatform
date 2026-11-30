import type { ExamQuestion } from "./types.ts";
export function choice(id: string, domain: string, passage: string, prompt: string, correct: string, wrong: string[], explanation: string): ExamQuestion {
  const offset = [...id].reduce((n, c) => n + c.charCodeAt(0), 0) % 4;
  const items = [correct, ...wrong];
  const options = [...items.slice(offset), ...items.slice(0, offset)];
  return { id, domain, passage: passage || undefined, prompt, options, kind: "choice", answers: [correct], explanation };
}
/** Answer positions for a set of multiple-choice items: each letter four times in sixteen, never three in a row. */
const KEY_ORDER = [1, 3, 0, 2, 2, 0, 3, 1, 3, 1, 2, 0, 0, 2, 1, 3];
/** Moves each multiple-choice key of one module to the next position of KEY_ORDER, starting at `seed`, so the
 * letters A–D are keyed about equally (2026-11-30: the ID-based offset of `choice` keyed one letter only once in some
 * SAT Math modules of sixteen). The distractors keep their order. Typed items are skipped. */
export function balanceKeys<T extends ExamQuestion>(questions: T[], seed: number): T[] {
  let k = 0;
  for (const q of questions) {
    if (!q.options) continue;
    const key = q.answers[0], wrong = q.options.filter(option => option !== key), at = KEY_ORDER[(seed + k++) % KEY_ORDER.length];
    q.options = [...wrong.slice(0, at), key, ...wrong.slice(at)];
  }
  return questions;
}
export function short(id: string, domain: string, prompt: string, answers: string[], explanation: string, maxWords = 2): ExamQuestion {
  return { id, domain, prompt, answers, explanation, kind: "short", maxWords };
}
/** Digital SAT typed answers: a fraction key between 0 and 1 whose decimal does not fit the five spaces may also be
 * entered rounded or truncated to fill them (3/7 as .4285, .4286, 0.428 or 0.429; 0.43 is too short). The engine's
 * tolerance accepts only the rounded four-place form, so a numeric SAT question lists the others as answers and keeps
 * the fraction as the displayed key. Answers compare by value, so a form that equals a two-place decimal is left out
 * (8/17 truncated to 0.470 would also pass 0.47). Other numeric keys are returned unchanged. */
export function satGridAnswers(question: ExamQuestion): ExamQuestion {
  const key = question.answers[0], parts = /^(\d+)\/(\d+)$/.exec(key ?? "");
  if (question.kind !== "number" || !parts) return question;
  const value = Number(parts[1]) / Number(parts[2]);
  if (!(value > 0 && value < 1) || Number.isInteger(value * 10_000)) return question;
  const decimals = new Set<string>();
  for (const places of [4, 3]) for (const round of [Math.floor, Math.round]) {
    const decimal = (round(value * 10 ** places) / 10 ** places).toFixed(places);
    if (decimal.replace(/0+$/, "").split(".")[1].length >= 3) decimals.add(decimal);
  }
  return { ...question, answers: [key, ...decimals], answerDisplay: key };
}
