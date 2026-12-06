import type { ExamQuestion } from "./types.ts";
export function choice(id: string, domain: string, passage: string, prompt: string, correct: string, wrong: string[], explanation: string): ExamQuestion {
  const offset = [...id].reduce((n, c) => n + c.charCodeAt(0), 0) % 4;
  const items = [correct, ...wrong];
  const options = [...items.slice(offset), ...items.slice(0, offset)];
  return { id, domain, passage: passage || undefined, prompt, options, kind: "choice", answers: [correct], explanation };
}
/** A text's 32-bit FNV-1a hash, and a small seeded generator (mulberry32): the same seed always gives the same order. */
function hash(text: string) { let h = 0x811c9dc5; for (const c of text) { h ^= c.codePointAt(0)!; h = Math.imul(h, 0x01000193); } return h >>> 0; }
function seeded(seed: number) {
  return () => { seed = (seed + 0x6d2b79f5) >>> 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
/**
 * Answer positions for one module's multiple-choice items: each letter keyed equally (±1), never three in a row, in an
 * order drawn from `seed` (form, module and route). 2026-11-30 balanced the letters with one fixed 16-step cycle, so
 * every module repeated one of 16 sequences; since 2026-12-03 each module has its own. Distractors keep their order;
 * typed items are skipped. Attempts keep their own copy of the paper, so a reorder never changes a finished result.
 */
export function balanceKeys<T extends ExamQuestion>(questions: T[], seed: string): T[] {
  const items = questions.filter(q => q.options), random = seeded(hash(seed));
  let order: number[] = [];
  for (let tries = 0; tries < 1000; tries++) {
    const start = Math.floor(random() * 4);
    order = items.map((_, i) => (start + i) % 4);
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    if (order.every((key, i) => i < 2 || key !== order[i - 1] || key !== order[i - 2])) break;
  }
  items.forEach((q, i) => {
    const key = q.answers[0], wrong = q.options!.filter(option => option !== key);
    q.options = [...wrong.slice(0, order[i]), key, ...wrong.slice(order[i])];
  });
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
  if (question.kind !== "number") return question;
  // The answer box takes five characters, six with a leading minus sign (2026-12-03: 0.470588 used to score).
  const boxed: ExamQuestion = { ...question, maxChars: 5 };
  const key = question.answers[0], parts = /^(\d+)\/(\d+)$/.exec(key ?? "");
  if (!parts) return boxed;
  const value = Number(parts[1]) / Number(parts[2]);
  if (!(value > 0 && value < 1) || Number.isInteger(value * 10_000)) return boxed;
  const decimals = new Set<string>();
  // A form that ends in zero (8/17 truncated is 0.470) is kept with its zero: the matcher then wants that many decimal
  // places typed, so the filled box scores and the shorter 0.47 still does not.
  for (const places of [4, 3]) for (const round of [Math.floor, Math.round]) decimals.add((round(value * 10 ** places) / 10 ** places).toFixed(places));
  return { ...boxed, answers: [key, ...decimals], answerDisplay: key };
}
