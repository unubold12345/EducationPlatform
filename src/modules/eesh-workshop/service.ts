import "server-only";
import { getDb } from "@/lib/db";
import { ApiError } from "@/lib/api";
import { getExam } from "@/modules/content/published";
import { findExam } from "@/modules/exams/definitions";
import { mocksFor } from "@/modules/exams/entrance/catalog";
import { isFreeMock } from "@/modules/exams/free/catalog";
import { activeTimedSitting } from "@/modules/exams/active-sitting";
import { practiceDuringMockAllowed } from "@/lib/local-pilot";
import { hubAccess } from "@/modules/subscriptions/mock-access";
import { mockPractice } from "@/modules/exam-practice/form";
import { requirePractice, TimedSittingOpen } from "@/modules/exam-practice/service";
import { EESH_DRILL_SIZE, eeshProgress, pickDrill, topicsOf, type DrillFilter, type DrillItem, type DrillMode, type DrillPaper, type EeshInsights } from "./contracts";
import { eeshTopicIndex } from "./insights";
import { pickTask, type TaskItem, type TaskKind, type TaskPaper } from "./tasks";

export type DrillSet = { items: DrillItem[]; open: number; total: number; freeOnly: boolean };
export type TaskSet = { task: TaskItem | null; open: number; total: number; freeOnly: boolean };

function shuffle<T>(list: T[]) {
  for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
  return list;
}

/**
 * Ten questions of one topic (or domain) from the papers this student may practise, spread over the years. The hub's
 * batch lookup only narrows the papers; every paper a question comes from is checked again by `requirePractice`
 * (plan, purchase or free paper, and not the paper being sat), and answers go through the practice check API.
 */
/** The papers a student may practise for a Workshop page: open papers, plus the free paper where a topic is not needed. */
async function practiceSources(userId: string, insights: EeshInsights, filter: DrillFilter, freeAllowed: boolean) {
  const papers = mocksFor(insights.subject);
  const access = await hubAccess(userId, papers.map(paper => paper.slug), "entrance");
  const openPapers = papers.filter(paper => access.practice(paper.slug));
  // The free paper has no topic tags, so only an area (or mixed) set can use it.
  const sources = [...openPapers.map(paper => ({ slug: paper.slug, year: paper.year as number | null, form: paper.form })),
    ...(freeAllowed && !("topic" in filter) && isFreeMock(insights.free.slug) ? [{ slug: insights.free.slug, year: null, form: "Үнэгүй" }] : [])];
  if (!sources.length) throw new ApiError(402, "Сэдвийн дасгал ЭЕШ багц эсвэл худалдаж авсан mock-уудын асуултаас бүрдэнэ.");
  // The Workshop stays open during a timed sitting (owner 2026-12-15). Only the paper being sat is left out, so its own
  // questions cannot be checked for their key beside the clock.
  const sitting = practiceDuringMockAllowed() ? null : await activeTimedSitting(userId);
  const usable = sitting ? sources.filter(source => source.slug !== sitting.slug) : sources;
  if (sitting && !usable.length) throw new TimedSittingOpen(sitting.href);
  return { papers, openPapers, sources: usable };
}

export async function eeshDrill(userId: string, insights: EeshInsights, filter: DrillFilter, mode: DrillMode = "topic"): Promise<DrillSet> {
  const subject = insights.subject, english = subject === "english";
  // A year-by-year set needs years, which the free paper does not have.
  const { papers, openPapers, sources } = await practiceSources(userId, insights, filter, mode !== "years");

  const rows = await getDb().practiceSession.findMany({ where: { userId, slug: { in: sources.map(source => source.slug) } }, select: { slug: true, results: true } });
  const checked = new Map(rows.map(row => [row.slug, new Set(Object.keys((row.results ?? {}) as Record<string, unknown>))]));
  const load = async (source: (typeof sources)[number]): Promise<DrillPaper | null> => {
    const definition = await getExam(source.slug);
    if (!definition) return null;
    return { ...source, questions: mockPractice(definition).form.questions, topics: topicsOf(eeshTopicIndex, subject, source.slug, source.year), checked: checked.get(source.slug) ?? new Set() };
  };
  // Two random forms per year first; the rest only when those run short of unchecked questions.
  const order = shuffle([...sources]), first: typeof sources = [], rest: typeof sources = [], perYear = new Map<string, number>();
  for (const source of order) {
    const key = String(source.year), count = perYear.get(key) ?? 0;
    (count < 2 ? first : rest).push(source);
    perYear.set(key, count + 1);
  }
  const loaded = (await Promise.all(first.map(load))).filter(paper => paper !== null);
  const years = new Set(sources.filter(source => source.year !== null).map(source => source.year)).size;
  let items = pickDrill(loaded, filter, english, EESH_DRILL_SIZE, Math.random, mode);
  if (items.length < (mode === "years" ? years : EESH_DRILL_SIZE) && rest.length) {
    loaded.push(...(await Promise.all(rest.map(load))).filter(paper => paper !== null));
    items = pickDrill(loaded, filter, english, EESH_DRILL_SIZE, Math.random, mode);
  }
  for (const slug of new Set(items.map(item => item.slug))) await requirePractice(userId, slug);
  return { items, open: openPapers.length, total: papers.length, freeOnly: !openPapers.length };
}

/**
 * One whole task (a Part II task or an English text task) of the filter from the papers this student may practise, with
 * the same access rules as the drill: the chosen paper is checked again by `requirePractice`, and every sub-question is
 * answered through the practice check API. Papers load a few at a time in a random order until an unworked task turns up.
 */
export async function eeshTask(userId: string, insights: EeshInsights, kind: TaskKind, filter: DrillFilter, skip: ReadonlySet<string>): Promise<TaskSet> {
  const subject = insights.subject;
  const { papers, openPapers, sources } = await practiceSources(userId, insights, filter, true);
  const rows = await getDb().practiceSession.findMany({ where: { userId, slug: { in: sources.map(source => source.slug) } }, select: { slug: true, results: true } });
  const checked = new Map(rows.map(row => [row.slug, new Set(Object.keys((row.results ?? {}) as Record<string, unknown>))]));
  const load = async (source: (typeof sources)[number]): Promise<TaskPaper | null> => {
    const definition = await getExam(source.slug);
    if (!definition) return null;
    const form = mockPractice(definition).form;
    return { ...source, questions: form.questions, passages: form.passages, topics: topicsOf(eeshTopicIndex, subject, source.slug, source.year), checked: checked.get(source.slug) ?? new Set() };
  };
  const order = shuffle([...sources]), loaded: TaskPaper[] = [];
  let task: TaskItem | null = null;
  for (let start = 0; start < order.length; start += 8) {
    loaded.push(...(await Promise.all(order.slice(start, start + 8).map(load))).filter(paper => paper !== null));
    task = pickTask(loaded, kind, filter, skip);
    if (task && !task.questions.some(question => question.checked)) break;
  }
  if (task) await requirePractice(userId, task.slug);
  return { task, open: openPapers.length, total: papers.length, freeOnly: !openPapers.length };
}

/** The student's checked ЭЕШ practice answers of one subject, by topic and domain (practice mode and the drill). */
export async function eeshStudentProgress(userId: string, insights: EeshInsights) {
  const subject = insights.subject;
  const rows = await getDb().practiceSession.findMany({ where: { userId, slug: { startsWith: `eesh-${subject}-` } }, select: { slug: true, results: true } });
  const years = new Map(mocksFor(subject).map(paper => [paper.slug, paper.year]));
  return eeshProgress(insights, rows.flatMap(row => {
    const definition = findExam(row.slug);
    if (!definition || definition.program !== "entrance") return [];
    const questions = definition.stages.flatMap(stage => stage.questions).map(question => ({ id: question.id, number: question.number ?? "", domain: question.domain }));
    const year = years.get(row.slug);
    return [{ questions, topics: year === undefined ? {} : topicsOf(eeshTopicIndex, subject, row.slug, year), results: (row.results ?? {}) as Record<string, { correct: boolean | null }> }];
  }));
}
