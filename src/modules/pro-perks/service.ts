import "server-only";
import { getDb } from "@/lib/db";
import { ApiError } from "@/lib/api";
import { getExam } from "@/modules/content/published";
import { allExamSlugs, findExam } from "@/modules/exams/definitions";
import type { ExamFigure, ExamState } from "@/modules/exams/types";
import { activeTimedSitting } from "@/modules/exams/active-sitting";
import { mockPractice } from "@/modules/exam-practice/form";
import { requirePractice } from "@/modules/exam-practice/service";
import { COACHING_PROGRAMS, coachingExams, coachingPlansFor, ENGLISH_EXAMS, findAnyPlan, type CoachingExam } from "@/modules/subscriptions/plans";
import {
  ACTIVITY_WEEKS, FORECAST_MIN, TRACKS, activity, daysUntil, findTrack, forecast, mockScore, nextLine, partTrends, passRate, previousMonth, roundTo,
  sectionFor, sittingItems, trackOf, tracksOf, typeMap, typeStats, ubMonth, weakest,
  type Activity, type MockScore, type PartTrend, type ScoreLine, type SittingGrades, type Track, type TrackMeta, type TypeStat,
} from "./scores";
import { typeTip } from "./tips";

// ---------- Access: Pro coaching (owner rules 2026-11-20); checked on the server for every page and API.
// Each exam's Pro opens that exam's coaching (SAT Pro, IELTS Pro, TOEFL Pro; JLPT, HSK and TOPIK have no Pro yet). The SAT drills
// need SAT coaching. The retired family Pro plans keep their exams until they end.

const ALL_EXAMS: readonly CoachingExam[] = ["sat", "ielts", "toefl", "jlpt", "hsk", "topik"];
/** The Pro plans on sale that would open these exams' coaching, for the refusal ("SAT Pro, IELTS Pro"). */
export const proTitles = (exams: readonly string[]) => coachingPlansFor(exams).map(plan => plan.shortTitle).join(", ") || "Pro";
export class CoachingRequired extends ApiError {
  constructor(exams: readonly string[] = ENGLISH_EXAMS) { super(402, `Энэ боломж ${proTitles(exams)} багцад багтана.`); }
}
export type CoachingPlan = { program: string; title: string; endsAt: string };
export type CoachingAccess = { plans: CoachingPlan[]; exams: CoachingExam[] };

/** Every active plan that opens coaching, and the exams they cover together; null without one. */
export async function coachingAccess(userId: string): Promise<CoachingAccess | null> {
  const now = new Date();
  const rows = await getDb().subscription.findMany({
    where: { userId, program: { in: [...COACHING_PROGRAMS] }, startsAt: { lte: now }, endsAt: { gt: now } },
    orderBy: { endsAt: "desc" }, select: { program: true, endsAt: true },
  });
  if (!rows.length) return null;
  const exams = ALL_EXAMS.filter(exam => rows.some(row => coachingExams(row.program).includes(exam)));
  return { exams, plans: rows.map(row => ({ program: row.program, title: findAnyPlan(row.program)?.title ?? row.program, endsAt: row.endsAt.toISOString() })) };
}
/** The active plan that opens coaching for one of these exams (any English exam by default), or null. */
export async function coachingPlan(userId: string, exams: readonly string[] = ENGLISH_EXAMS): Promise<CoachingPlan | null> {
  const access = await coachingAccess(userId);
  return access?.plans.find(plan => coachingExams(plan.program).some(exam => exams.includes(exam))) ?? null;
}
export async function requireCoaching(userId: string, exams: readonly string[] = ENGLISH_EXAMS) {
  const plan = await coachingPlan(userId, exams);
  if (!plan) throw new CoachingRequired(exams);
  return plan;
}

// ---------- Progress report

/** Sittings read per track (newest first); the trend and the table show the last 10. */
const SITTINGS_READ = 40;
export const TREND_SHOWN = 10;

export type Sitting = { id: string; title: string; finishedAt: string; score: MockScore };
export type WeakSpot = TypeStat & { tip: string; action: { kind: "drill" | "practice"; href: string; label: string } };
export type MonthSummary = { month: string; sittings: number; average: number | null };
export type TrackProgress = {
  track: Track; label: string; family: TrackMeta["family"]; sittings: Sitting[]; count: number;
  forecast: number | null; change: number | null; best: number | null; next: (ScoreLine & { gap: number }) | null;
  passRate: { passed: number; total: number } | null; parts: PartTrend[];
  stats: TypeStat[]; weak: WeakSpot[]; months: [MonthSummary, MonthSummary];
  /** The booked exam date from the student's dashboard goal, while it is ahead. */
  goal: { date: string; days: number } | null;
};
export type ProgressReport = {
  tracks: TrackProgress[]; month: string; words: { thisMonth: number; lastMonth: number }; activity: Activity;
  /** Exams the student finished mocks in without coaching for them (shown as a pointer; their results are not read). */
  locked: CoachingExam[];
  /** Covered exams with no finished full mock and no checked practice answer yet: shown as "not started" with a link. */
  notStarted: { track: Track; label: string; href: string }[];
};

function gradesOf(rows: { part: string; status: string; result: unknown }[]): SittingGrades {
  const value = (part: string) => {
    const result = rows.find(row => row.part === part && row.status === "done")?.result as Record<string, unknown> | null | undefined;
    const number = result?.band ?? result?.average;
    return typeof number === "number" && Number.isFinite(number) ? number : null;
  };
  return { writing: value("writing"), speaking: value("speaking") };
}

const known = (values: (number | null)[]) => values.filter((value): value is number => value !== null);
function monthSummary(track: Track, sittings: Sitting[], month: string): MonthSummary {
  const list = sittings.filter(item => ubMonth(item.finishedAt) === month), values = known(list.map(item => item.score.headline));
  return { month, sittings: list.length, average: values.length ? roundTo(track, values.reduce((a, b) => a + b, 0) / values.length) : null };
}

/**
 * Every full mock of the covered exams the student finished, scored from its own snapshot, with checked practice answers
 * added to the question-type accuracy. Reads only this student's rows; admin-skipped sittings are left out.
 */
export async function progressReport(userId: string, exams: readonly CoachingExam[], now = new Date()): Promise<ProgressReport> {
  const db = getDb();
  const month = ubMonth(now.toISOString()), last = previousMonth(month);
  const since = new Date(now.getTime() - (ACTIVITY_WEEKS * 7 + 7) * 86400_000), sinceIso = since.toISOString();
  const tracks = tracksOf(exams);
  const fullSlugs = allExamSlugs().filter(slug => tracks.some(track => track.id === trackOf(slug)));
  const lockedExams = ALL_EXAMS.filter(exam => !exams.includes(exam));
  const lockedPrefixes = TRACKS.filter(track => (lockedExams as readonly string[]).includes(track.program)).map(track => track.prefix);
  // PGlite serves one client locally, so the reads run one after another.
  const practice = await db.practiceSession.findMany({ where: { userId, slug: { in: fullSlugs } }, select: { slug: true, results: true, updatedAt: true } });
  const words = await db.vocabularyWord.findMany({ where: { userId, createdAt: { gte: since } }, select: { createdAt: true } });
  const goals = await db.examGoal.findMany({ where: { userId, examDate: { not: null } }, select: { exam: true, level: true, examDate: true } });
  const lockedRows = lockedPrefixes.length
    ? await db.mockAttempt.findMany({ where: { userId, status: "SUBMITTED", OR: lockedPrefixes.map(prefix => ({ slug: { startsWith: prefix } })) }, select: { slug: true }, take: 20 })
    : [];
  const instants = [...practice.filter(row => row.updatedAt >= since).map(row => row.updatedAt.toISOString()), ...words.map(row => row.createdAt.toISOString())];
  const result: TrackProgress[] = [];
  const notStarted: ProgressReport["notStarted"] = [];
  for (const meta of tracks) {
    const rows = await db.mockAttempt.findMany({
      where: { userId, status: "SUBMITTED", slug: { startsWith: meta.prefix } }, orderBy: { updatedAt: "desc" }, take: SITTINGS_READ,
      select: { id: true, slug: true, state: true, updatedAt: true, grades: { select: { part: true, status: true, result: true } } },
    });
    const results: { type: string | null; correct: boolean }[] = [];
    const sittings: Sitting[] = [];
    for (const row of rows) {
      if (trackOf(row.slug) !== meta.id) continue;
      const state = row.state as unknown as ExamState;
      if (state.skipped?.length) continue;
      const score = mockScore(state, gradesOf(row.grades));
      if (!score) continue;
      results.push(...sittingItems(state));
      sittings.push({ id: row.id, title: state.definition.title, finishedAt: state.finishedAt ?? row.updatedAt.toISOString(), score });
    }
    sittings.sort((a, b) => a.finishedAt.localeCompare(b.finishedAt));
    instants.push(...sittings.map(item => item.finishedAt).filter(iso => iso >= sinceIso));
    // Checked practice answers of this track's full mocks, typed by the current definition.
    const checked = new Map<string, number>();
    for (const row of practice) {
      if (trackOf(row.slug) !== meta.id) continue;
      const definition = findExam(row.slug);
      if (!definition) continue;
      const types = typeMap(definition), stored = (row.results ?? {}) as Record<string, { correct?: unknown }>;
      let count = 0;
      for (const [id, value] of Object.entries(stored)) {
        if (typeof value?.correct !== "boolean") continue;
        count++;
        results.push({ type: types.get(id) ?? null, correct: value.correct });
      }
      checked.set(row.slug, count);
    }
    if (!sittings.length && !results.length) { notStarted.push({ track: meta.id, label: meta.label, href: "/exams/" + meta.program }); continue; }
    const stats = typeStats(results);
    const values = known(sittings.map(item => item.score.headline));
    const recent = values.slice(-TREND_SHOWN);
    const predicted = forecast(meta.id, values);
    const goal = goals.find(row => `${row.exam}:${row.level}` === meta.goal && row.examDate !== null && daysUntil(row.examDate, now) >= 0);
    result.push({
      track: meta.id, label: meta.label, family: meta.family, sittings: sittings.slice(-TREND_SHOWN), count: sittings.length,
      forecast: predicted, change: recent.length >= FORECAST_MIN ? roundTo(meta.id, recent.at(-1)! - recent[0]) : null,
      best: values.length ? Math.max(...values) : null, next: nextLine(meta.id, predicted ?? values.at(-1) ?? null),
      passRate: passRate(sittings.map(item => item.score.status)), parts: partTrends(sittings.map(item => item.score)),
      stats, weak: weakest(stats).map(stat => ({ ...stat, tip: typeTip(stat.type), action: weakAction(meta.id, stat.type, fullSlugs, checked) })),
      months: [monthSummary(meta.id, sittings, month), monthSummary(meta.id, sittings, last)],
      goal: goal?.examDate ? { date: goal.examDate, days: daysUntil(goal.examDate, now) } : null,
    });
  }
  const wordMonths = words.map(row => ubMonth(row.createdAt.toISOString()));
  return {
    tracks: result, notStarted, month, activity: activity(instants, now),
    words: { thisMonth: wordMonths.filter(value => value === month).length, lastMonth: wordMonths.filter(value => value === last).length },
    locked: lockedExams.filter(exam => lockedRows.some(row => findTrack(trackOf(row.slug))?.program === exam)),
  };
}

/** SAT: the ten-question drill of that skill. The rest: the least-practised full mock's practice mode at that task. */
function weakAction(track: Track, type: string, slugs: string[], checked: Map<string, number>): WeakSpot["action"] {
  if (track === "sat") return { kind: "drill", href: "/labs/progress/drill?type=" + encodeURIComponent(type), label: "10 асуултын дасгал" };
  const candidates = slugs.filter(slug => trackOf(slug) === track).sort((a, b) => (checked.get(a) ?? 0) - (checked.get(b) ?? 0) || a.localeCompare(b, "en", { numeric: true }));
  for (const slug of candidates) {
    const definition = findExam(slug), section = definition ? sectionFor(definition, type) : null;
    if (definition && section) return { kind: "practice", href: `/exams/${slug}/practice?section=${encodeURIComponent(section)}`, label: definition.title.replace(/^.*·\s*/, "") + " · дадлага" };
  }
  return { kind: "practice", href: "/exams/" + findTrack(track)!.program, label: "Mock сонгох" };
}

// ---------- SAT skill drill

export const SAT_DOMAINS = ["Craft and Structure", "Information and Ideas", "Standard English Conventions", "Expression of Ideas",
  "Algebra", "Advanced Math", "Problem-Solving and Data Analysis", "Geometry and Trigonometry"] as const;
export const DRILL_SIZE = 10;
export type DrillQuestion = {
  slug: string; form: string; id: string; label: string; domain: string; kind: "choice" | "number";
  prompt?: string; passage?: string; options: string[]; figure?: ExamFigure; math: boolean;
};

function shuffle<T>(list: T[]) {
  for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
  return list;
}

/**
 * Ten SAT questions of one skill domain from the full mocks, spread over the forms, skipping questions already checked in
 * practice. Key-free: answers are checked one at a time by the practice check API, which applies the access and sitting rules.
 * A mock being sat right now is left out (its questions stay closed until the sitting ends).
 */
export async function satDrill(userId: string, domain: string): Promise<DrillQuestion[]> {
  if (!(SAT_DOMAINS as readonly string[]).includes(domain)) throw new ApiError(400, "Сэдэв буруу байна.");
  await requireCoaching(userId, ["sat"]);
  const sitting = await activeTimedSitting(userId);
  const slugs = allExamSlugs().filter(slug => trackOf(slug) === "sat" && slug !== sitting?.slug);
  const rows = await getDb().practiceSession.findMany({ where: { userId, slug: { in: slugs } }, select: { slug: true, results: true } });
  const checked = new Map(rows.map(row => [row.slug, new Set(Object.keys((row.results ?? {}) as Record<string, unknown>))]));
  const queues: DrillQuestion[][] = [];
  for (const slug of shuffle([...slugs])) {
    const definition = await getExam(slug);
    if (!definition) continue;
    const form = definition.title.replace(/^.*·\s*/, "");
    const list = mockPractice(definition).form.questions.filter(question => question.domain === domain && (question.kind === "choice" || question.kind === "number")
      && !question.audioPart && !checked.get(slug)?.has(question.id));
    queues.push(shuffle(list.map(question => ({
      slug, form, id: question.id, label: question.label, domain: question.domain, kind: question.kind as "choice" | "number",
      prompt: question.prompt, passage: question.passage, options: question.options ?? [], figure: question.figure, math: question.section.startsWith("sat-math"),
    }))));
  }
  // One question from each form in turn, so the ten come from different mocks.
  const picked: DrillQuestion[] = [];
  while (picked.length < DRILL_SIZE && queues.some(queue => queue.length)) {
    for (const queue of queues) { const next = queue.shift(); if (next) picked.push(next); if (picked.length >= DRILL_SIZE) break; }
  }
  // Every form a question comes from is checked again (plan or purchase, and not the mock being sat).
  for (const slug of new Set(picked.map(item => item.slug))) await requirePractice(userId, slug);
  return picked;
}
