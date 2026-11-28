// ЭЕШ Workshop → score planner (owner request 2026-11-20). Client-safe pure rules: the planner's estimate of where the
// student's points come from. (The pacing trainer's own rules went with it to the shared trainer, 2026-11-24.)
import type { EeshFormat, EeshProgress } from "./contracts.ts";


/** A topic the forecast expects on the next paper, with its expected points. */
export type PlanTopic = { id: string; label: string; domain: string; points: number; p: number | null; drill: number };
export type PlanRow = PlanTopic & { accuracy: number; known: "topic" | "area" | "overall" | "none"; checked: number; now: number; gain: number };
export type ScorePlan = { total: number; estimate: number; ceiling: number; target: number; reachable: boolean; rows: PlanRow[]; focus: string[]; checked: number };
export const PLAN_GOAL = 0.9;
const UNKNOWN = 0.5;

/**
 * Where the points come from: each forecast topic's expected points times the student's accuracy there (its own checked
 * answers when there are 3+, else its area's, else all answers' when 5+, else 50%). Points the forecast gives no topic
 * (biology's Part II) count at the overall accuracy. Raising a topic to 90% adds `gain`; the plan takes the biggest gains
 * until the estimate reaches the target. An estimate, not a score: the page says so.
 */
export function scorePlan(input: { total: number; topics: readonly PlanTopic[]; progress: EeshProgress | null; target: number }): ScorePlan {
  const { total, progress } = input;
  const byTopic = new Map(progress?.topics.map(item => [item.id, item]) ?? []), byDomain = new Map(progress?.domains.map(item => [item.name, item]) ?? []);
  const all = progress?.domains.reduce((sum, item) => ({ checked: sum.checked + item.checked, correct: sum.correct + item.correct }), { checked: 0, correct: 0 }) ?? { checked: 0, correct: 0 };
  const overall = all.checked >= 5 ? all.correct / all.checked : UNKNOWN;
  const rows: PlanRow[] = input.topics.filter(topic => topic.points > 0).map(topic => {
    const own = byTopic.get(topic.id), area = byDomain.get(topic.domain);
    const [accuracy, known, checked] = own && own.checked >= 3 ? [own.correct / own.checked, "topic", own.checked] as const
      : area && area.checked >= 3 ? [area.correct / area.checked, "area", area.checked] as const
        : all.checked >= 5 ? [overall, "overall", 0] as const : [UNKNOWN, "none", 0] as const;
    const now = topic.points * accuracy;
    return { ...topic, accuracy, known, checked, now, gain: topic.points * Math.max(0, PLAN_GOAL - accuracy) };
  });
  const covered = rows.reduce((sum, row) => sum + row.points, 0), rest = Math.max(0, total - covered);
  const estimate = rows.reduce((sum, row) => sum + row.now, 0) + rest * overall;
  const ceiling = estimate + rows.reduce((sum, row) => sum + row.gain, 0);
  const target = Math.min(total, Math.max(0, input.target));
  rows.sort((a, b) => b.gain - a.gain || b.points - a.points || a.label.localeCompare(b.label));
  const focus: string[] = [];
  let running = estimate;
  for (const row of rows) {
    if (running >= target || row.gain <= 0.05) break;
    focus.push(row.id); running += row.gain;
  }
  return { total, estimate, ceiling, target, reachable: ceiling >= target, rows, focus, checked: all.checked };
}
