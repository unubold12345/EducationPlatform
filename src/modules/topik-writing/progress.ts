// The TOPIK Writing Studio's drafts, kept in this browser only (like the Essay Studio's). An answer leaves the device only
// when the student asks for a check or a review.
import { TOPIK_FIX_KINDS, TOPIK_LIMITS, TOPIK_STUDIO_TASK_IDS, findTopikPrompt, isTopikStudioTask, topikPrompts, type TopikFix, type TopikStudioTask } from "./contracts";

/** `fixes` is the last quick check of `checked` (the answer it read); `dismissed` are fixes the student skipped, `applied` the
 * ones applied (by their `original`), so a correction that keeps its own words (책 → 책을) is not applied twice. */
/** Free writing (2026-12-08) has no bank prompt (`promptId` null) and keeps the student's `topic` ("" for the other tabs). */
export type TopikDraft = { promptId: string | null; topic: string; answer: string; fixes: TopikFix[] | null; checked: string; dismissed: string[]; applied: string[] };
export type TopikStudio = { task: TopikStudioTask; language: "mn" | "en"; drafts: Partial<Record<TopikStudioTask, TopikDraft>> };

const KEY = "education-topik-writing-v1", EMPTY: TopikStudio = { task: "51", language: "mn", drafts: {} };
let cache: TopikStudio | null = null, timer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();

export function blankTopikDraft(task: TopikStudioTask, promptId?: string | null): TopikDraft {
  return { promptId: task === "free" ? null : promptId ?? topikPrompts.find(prompt => prompt.task === task)!.id, topic: "", answer: "", fixes: null, checked: "", dismissed: [], applied: [] };
}
const isFix = (v: unknown): v is TopikFix => !!v && typeof v === "object" && typeof (v as TopikFix).original === "string" && typeof (v as TopikFix).better === "string"
  && typeof (v as TopikFix).why === "string" && TOPIK_FIX_KINDS.includes((v as TopikFix).kind);

function read(): TopikStudio {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (!raw || typeof raw !== "object") return EMPTY;
    const drafts: TopikStudio["drafts"] = {};
    for (const task of TOPIK_STUDIO_TASK_IDS) {
      const d = raw.drafts?.[task];
      if (!d || typeof d.answer !== "string") continue;
      if (task === "free" ? d.promptId !== null : typeof d.promptId !== "string" || findTopikPrompt(d.promptId)?.task !== task) continue;
      drafts[task] = {
        // Drafts saved before free writing have no topic.
        promptId: d.promptId, topic: task === "free" && typeof d.topic === "string" ? d.topic.slice(0, TOPIK_LIMITS.topic) : "", answer: d.answer.slice(0, 4000),
        fixes: Array.isArray(d.fixes) ? d.fixes.filter(isFix).slice(0, 30) : null,
        checked: typeof d.checked === "string" ? d.checked : "",
        dismissed: Array.isArray(d.dismissed) ? d.dismissed.filter((item: unknown) => typeof item === "string").slice(0, 60) : [],
        applied: Array.isArray(d.applied) ? d.applied.filter((item: unknown) => typeof item === "string").slice(0, 60) : [],
      };
    }
    return { task: isTopikStudioTask(raw.task) ? raw.task : "51", language: raw.language === "en" ? "en" : "mn", drafts };
  } catch { return EMPTY; }
}
export const getTopikStudio = () => cache ??= read();
export const getServerTopikStudio = () => EMPTY;
function flush() {
  clearTimeout(timer); timer = undefined;
  if (cache) try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch { /* Storage can be unavailable; the page keeps working for this visit. */ }
}
export function subscribeTopikStudio(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => { if (event.key === KEY) { cache = null; listener(); } };
  // Leaving the page writes any pending change at once, so typing is never lost to the debounce.
  const onHide = () => { if (timer !== undefined) flush(); };
  window.addEventListener("storage", onStorage); window.addEventListener("pagehide", onHide);
  return () => { listeners.delete(listener); window.removeEventListener("storage", onStorage); window.removeEventListener("pagehide", onHide); };
}
// Typing updates the in-memory copy at once and writes to storage shortly after, so keystrokes stay cheap.
export function updateTopikStudio(change: (current: TopikStudio) => TopikStudio) {
  cache = change(getTopikStudio());
  clearTimeout(timer);
  timer = setTimeout(flush, 300);
  for (const listener of listeners) listener();
}
