// ЭЕШ Workshop → pacing trainer and score planner (owner request 2026-11-20). Client-safe pure rules: the trainer's
// per-question time target and summary, and the planner's estimate of where the student's points come from.
import type { EeshFormat, EeshProgress } from "./contracts.ts";

/** Seconds per Part I question at ЭЕШ pace: the paper's minutes split between the parts by points, Part I's share spread
 * over its questions (maths 2026: 100 min, 72 of 100 points on 36 questions → 120 s). */
export function paceTarget(format: Pick<EeshFormat, "minutes" | "points" | "part1">) {
  const seconds = format.minutes * 60 * (format.part1.points / format.points);
  return Math.max(20, Math.round(seconds / Math.max(1, format.part1.count)));
}
export type PaceRow = { seconds: number; answered: boolean; correct: boolean | null };
export type PaceSummary = { total: number; budget: number; average: number; correct: number; slow: number; slowWrong: number; fastWrong: number; skipped: number; advice: string[] };
/** A finished set against the target: slow is over 1.5× the target, fast under a third of it. */
export function paceSummary(rows: readonly PaceRow[], target: number): PaceSummary {
  const total = rows.reduce((sum, row) => sum + row.seconds, 0), budget = target * rows.length;
  const slow = rows.filter(row => row.seconds > target * 1.5);
  const slowWrong = slow.filter(row => row.answered && row.correct === false).length;
  const fastWrong = rows.filter(row => row.seconds < target / 3 && row.answered && row.correct === false).length;
  const skipped = rows.filter(row => !row.answered).length, correct = rows.filter(row => row.correct === true).length;
  const average = rows.length ? Math.round(total / rows.length) : 0;
  const advice: string[] = [];
  if (total > budget * 1.1) advice.push(`Нэг асуултад дунджаар ${average} секунд зарцуулсан нь ЭЕШ-ийн хэмнэлээс (${target} сек) удаан байна. Бүтэн шалгалтад цаг хүрэхгүй байж болзошгүй.`);
  else if (total < budget * 0.6 && correct < rows.length * 0.7) advice.push(`Хугацаа их үлдсэн ч ${rows.length - correct} асуулт алдсан байна. Хурдлахын оронд нөхцөлийг бүтэн уншиж, хариугаа шалгах цаг гаргана уу.`);
  else advice.push(`Хэмнэл тохиромжтой: дунджаар ${average} секунд (зорилт ${target} сек).`);
  if (slowWrong) advice.push(`Удаан бодоод буруу болсон ${slowWrong} асуулт байна. Шалгалтад ийм асуултыг тэмдэглээд алгасаж, бусдыг дуусгасны дараа эргэж ирнэ үү.`);
  if (fastWrong) advice.push(`Хэт хурдан хариулж алдсан ${fastWrong} асуулт байна. Сонголтоо хийхийн өмнө нөхцөл, нэгжийг дахин харна уу.`);
  if (skipped) advice.push(`Алгассан ${skipped} асуулт: эдгээрийн сэдвийг «Сэдвээр дасгал»-аар давтана уу.`);
  return { total, budget, average, correct, slow: slow.length, slowWrong, fastWrong, skipped, advice };
}
export const clockText = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.round(seconds % 60)).padStart(2, "0")}`;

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
