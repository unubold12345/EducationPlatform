/**
 * Answers a sitting page holds on the device until the server has them (owner request 2026-12-06).
 *
 * The page saves every change at once; while a save cannot get through (no connection, a closed laptop lid, a crashed
 * tab) the current stage's answers are also kept in this browser, and the page that opens the sitting next sends them.
 * Nothing here changes what the server accepts: a closed stage and a closed answer window stay closed.
 */
export type HeldAnswers = { stageId: string; revision: number; responses: Record<string, string>; flags: string[]; at: number };
type Store = Pick<Storage, "getItem" | "setItem" | "removeItem">;

const KEY = "education-exam-held:";
/** Held answers older than this are dropped: every stage is long over, and a shared computer keeps nothing. */
export const HELD_MAX_AGE_MS = 24 * 60 * 60 * 1000;

/** This browser's storage, or null where it is refused (private windows, blocked storage). */
export function deviceStore(): Store | null {
  try { return typeof localStorage === "undefined" ? null : localStorage; } catch { return null; }
}

export function holdAnswers(store: Store | null, attemptId: string, held: HeldAnswers) {
  try { store?.setItem(KEY + attemptId, JSON.stringify(held)); } catch { /* Storage is full or refused: the page still saves to the server. */ }
}

export function releaseAnswers(store: Store | null, attemptId: string) {
  try { store?.removeItem(KEY + attemptId); } catch { /* Nothing to release. */ }
}

const texts = (value: unknown): value is Record<string, string> =>
  !!value && typeof value === "object" && !Array.isArray(value) && Object.values(value).every(item => typeof item === "string");

export function heldAnswers(store: Store | null, attemptId: string, now: number): HeldAnswers | null {
  try {
    const raw = store?.getItem(KEY + attemptId);
    if (!raw) return null;
    const value = JSON.parse(raw) as Partial<HeldAnswers> | null;
    const valid = !!value && typeof value === "object" && typeof value.stageId === "string" && Number.isInteger(value.revision) && texts(value.responses)
      && Array.isArray(value.flags) && value.flags.every(id => typeof id === "string") && typeof value.at === "number" && now - value.at <= HELD_MAX_AGE_MS;
    if (!valid) { releaseAnswers(store, attemptId); return null; }
    return value as HeldAnswers;
  } catch { releaseAnswers(store, attemptId); return null; }
}

/** The answers of these questions that differ from what the server has and are not blank. */
export function unsentAnswers(questionIds: string[], draft: Record<string, string>, saved: Record<string, string>) {
  return Object.fromEntries(questionIds.flatMap(id => { const value = draft[id] ?? ""; return value.trim() && value !== (saved[id] ?? "") ? [[id, value] as const] : []; }));
}

type ServerSide = { stageId: string | null; revision: number; responses: Record<string, string>; flags: string[]; questionIds: string[] };
export type Resume =
  | { kind: "none" }
  /** The stage is still open: these are its answers and flags with the held changes in, `count` of them changed. */
  | { kind: "restore"; responses: Record<string, string>; flags: string[]; count: number }
  /** The stage closed before they were sent: they are not counted, and the page offers them as a download. */
  | { kind: "late"; responses: Record<string, string>; count: number };

/** What the page that opens a sitting does with the answers this device still holds. */
export function resumeHeld(held: HeldAnswers | null, server: ServerSide): Resume {
  if (!held) return { kind: "none" };
  const saved = (id: string) => server.responses[id] ?? "";
  if (held.stageId !== server.stageId) {
    const unsent = unsentAnswers(Object.keys(held.responses), held.responses, server.responses);
    const count = Object.keys(unsent).length;
    return count ? { kind: "late", responses: unsent, count } : { kind: "none" };
  }
  // Nobody else saved since these were typed: they are simply newer. Otherwise another tab or device has saved, and
  // a held answer only fills a question that is still blank there.
  const newer = held.revision === server.revision;
  const responses: Record<string, string> = {};
  let count = 0;
  for (const id of server.questionIds) {
    const mine = held.responses[id];
    const take = mine !== undefined && mine !== saved(id) && (newer || !saved(id).trim());
    if (take) count++;
    const value = take ? mine : server.responses[id];
    if (value !== undefined) responses[id] = value;
  }
  const ids = new Set(server.questionIds);
  const flags = newer ? held.flags.filter(id => ids.has(id)) : server.flags.filter(id => ids.has(id));
  const flagsChanged = newer && (flags.length !== server.flags.filter(id => ids.has(id)).length || flags.some(id => !server.flags.includes(id)));
  return count || flagsChanged ? { kind: "restore", responses, flags, count } : { kind: "none" };
}

/**
 * Milliseconds until an unsent answer can no longer be saved: the stage's end, or sooner for a changed answer whose own
 * window is still open (TOEFL Listening; the server takes it until the window's end plus its grace).
 */
export function closesInMs(input: { stageLeftMs: number; elapsedSeconds: number; questions: { id: string; window?: { start: number; end: number } }[]; draft: Record<string, string>; saved: Record<string, string>; graceSeconds: number }) {
  let left = input.stageLeftMs;
  for (const question of input.questions) {
    if (!question.window || (input.draft[question.id] ?? "") === (input.saved[question.id] ?? "")) continue;
    const ms = Math.round((question.window.end + input.graceSeconds - input.elapsedSeconds) * 1000);
    if (ms > 0) left = Math.min(left, ms);
  }
  return left;
}

/** Near a close, a stalled save is given up sooner and tried again faster: waiting out a dead connection would lose the answer. */
export function savePace(closesIn: number) {
  if (closesIn >= 30000) return { timeoutMs: 15000, retryMs: 1500 };
  return { timeoutMs: 6000, retryMs: closesIn < 5000 ? 100 : 300 };
}
