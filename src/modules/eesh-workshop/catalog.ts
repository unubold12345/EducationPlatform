import "server-only";
// Picker counts for the 2026-11-20 Workshop pages (figures, Part II, reading), counted once per server from the built
// papers: names and counts only, no question text. The served questions still come from the published papers (service.ts).
import { findExam } from "@/modules/exams/definitions";
import { mocksFor } from "@/modules/exams/entrance/catalog";
import { mockPractice } from "@/modules/exam-practice/form";
import { drillEligible, topicsOf, type DrillChoice, type EeshInsights } from "./contracts";
import { eeshTopicIndex } from "./insights";
import { taskCounts, type TaskKind } from "./tasks";

type Counts = { domains: Record<string, number>; topics: Record<string, number> };
type SubjectCounts = { figures: Counts; freeFigures: Counts; tasks: Record<TaskKind, Counts>; freeTasks: Record<TaskKind, Counts> };
const cache = new Map<string, SubjectCounts>();

function practiceOf(slug: string) {
  const definition = findExam(slug);
  return definition ? mockPractice(definition).form.questions : [];
}
function figureCounts(papers: { questions: ReturnType<typeof practiceOf>; topics: Record<string, string> }[], english: boolean): Counts {
  const domains: Record<string, number> = {}, topics: Record<string, number> = {};
  for (const paper of papers) for (const question of paper.questions) {
    if (!drillEligible(question, english) || !question.figure) continue;
    domains[question.domain] = (domains[question.domain] ?? 0) + 1;
    const topic = paper.topics[question.label];
    if (topic) topics[topic] = (topics[topic] ?? 0) + 1;
  }
  return { domains, topics };
}

export function eeshCounts(insights: EeshInsights): SubjectCounts {
  const cached = cache.get(insights.subject);
  if (cached) return cached;
  const english = insights.subject === "english";
  const papers = mocksFor(insights.subject).map(meta => ({ questions: practiceOf(meta.slug), topics: topicsOf(eeshTopicIndex, insights.subject, meta.slug, meta.year) }));
  const free = [{ questions: practiceOf(insights.free.slug), topics: {} }];
  const counts: SubjectCounts = {
    figures: figureCounts(papers, english), freeFigures: figureCounts(free, english),
    tasks: { part2: taskCounts(papers, "part2"), reading: taskCounts(papers, "reading") },
    freeTasks: { part2: taskCounts(free, "part2"), reading: taskCounts(free, "reading") },
  };
  cache.set(insights.subject, counts);
  return counts;
}

/** Picker options from counts: topics first (by the subject's topic order), then whole areas, then (optionally) every area. */
function choices(insights: EeshInsights, counts: Counts, free: Counts, mixed: boolean): DrillChoice[] {
  const total = (record: Record<string, number>) => Object.values(record).reduce((sum, value) => sum + value, 0);
  return [
    ...insights.topics.filter(topic => counts.topics[topic.id]).map(topic => ({ value: "topic:" + topic.id, label: topic.label, group: topic.domain, count: counts.topics[topic.id], free: 0 })),
    ...Object.keys({ ...counts.domains, ...free.domains }).map(name => ({ value: "domain:" + name, label: name + " (бүх сэдэв)", group: "Чиглэлээр", count: counts.domains[name] ?? 0, free: free.domains[name] ?? 0 })),
    ...(mixed ? [{ value: "all", label: "Бүх чиглэл холимог", group: "Чиглэлээр", count: total(counts.domains), free: total(free.domains) }] : []),
  ];
}
export function figureChoices(insights: EeshInsights): DrillChoice[] {
  const counts = eeshCounts(insights);
  return choices(insights, counts.figures, counts.freeFigures, true);
}
export function taskChoices(insights: EeshInsights, kind: TaskKind): DrillChoice[] {
  const counts = eeshCounts(insights);
  return choices(insights, counts.tasks[kind], counts.freeTasks[kind], true);
}
/** Every drillable question: the pacing trainer's «mixed» option, added to the drill's own choices. */
export function paceChoices(insights: EeshInsights, base: DrillChoice[]): DrillChoice[] {
  const domains = base.filter(choice => choice.value.startsWith("domain:"));
  return [...base, { value: "all", label: "Бүх чиглэл холимог", group: "Чиглэлээр", count: domains.reduce((sum, item) => sum + item.count, 0), free: domains.reduce((sum, item) => sum + item.free, 0) }];
}
