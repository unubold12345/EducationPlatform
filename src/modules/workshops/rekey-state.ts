// Answer letters of the Workshop's TOEFL Listening and Reading tests were redrawn on 2026-12-03
// (scripts/maintenance/toefl-workshop-rekey.py: the keys ran in fours, each letter once). Each moved question swapped its
// key with the option at the new letter; the map gives, per test and question, `was`: the old index of the option now at
// each position. Saved progress stores option indices and frozen result letters and explanations, so progress saved
// before the re-key (without `keys: 2`) is moved to the current order when read, and every save stamps `keys`.
export const KEY_REVISION = 2;
/** Sent by the test runners with every request. A page opened before a re-key still shows the old option order, so a
 * request without the current revision is refused (409: the page's reload note) instead of saving answers in that order. */
export const KEY_HEADER = "x-test-keys";
export const KEY_RELOAD = "Тест шинэчлэгдсэн тул хуудсаа дахин ачаална уу.";
export type KeyMoves = Record<string, Record<string, number[]>>;
const LETTERS = "ABCD";
const record = (value: unknown): value is Record<string, unknown> => Boolean(value) && typeof value === "object" && !Array.isArray(value);

/** Saved progress in the current option order: indices, result letters and explanations of moved questions. */
export function rekeyedState(value: Record<string, unknown>, moves: Record<string, number[]> | undefined, explanation: (id: string) => string | undefined): Record<string, unknown> {
  if (!moves || value.keys === KEY_REVISION) return value;
  const moved = (id: string) => Object.hasOwn(moves, id) ? moves[id] : undefined;
  const answers = (raw: unknown) => record(raw) ? Object.fromEntries(Object.entries(raw).map(([id, answer]) => {
    const was = moved(id);
    return [id, was && typeof answer === "number" && was.includes(answer) ? was.indexOf(answer) : answer];
  })) : raw;
  const items = (raw: unknown) => Array.isArray(raw) ? raw.map(item => {
    const was = record(item) && typeof item.id === "string" ? moved(item.id) : undefined;
    if (!was || !record(item) || typeof item.answer !== "string" || item.answer.length !== 1 || !LETTERS.includes(item.answer)) return item;
    return { ...item, answer: LETTERS[was.indexOf(LETTERS.indexOf(item.answer))], explanation: explanation(String(item.id)) ?? item.explanation };
  }) : raw;
  const grade = (raw: unknown) => record(raw) ? { ...raw, items: items(raw.items) } : raw;
  const extra = record(value.extra) ? { ...value.extra, answers: answers(value.extra.answers), result: grade(value.extra.result) } : value.extra;
  return { ...value, answers: answers(value.answers), result: grade(value.result), extra };
}
