import "server-only";
import { examDefinitions, findExam } from "@/modules/exams/definitions";
import { toeflMocks } from "@/modules/exams/toefl/catalog";
import type { ExamQuestion } from "@/modules/exams/types";
import { mockPractice } from "@/modules/exam-practice/form";
import { grammarTopicOf } from "./classify";

// The mocks' own questions on each handbook topic (owner request 2026-11-21). Built once per server process from the source
// definitions (question ids and structure; publishing edits wording, never ids) and kept in memory: ids and counts only,
// no keys. The mock page and the practice check API decide access again on every request.
export type MockExam = "eesh" | "sat" | "toefl";
export const MOCK_EXAMS: MockExam[] = ["eesh", "sat", "toefl"];
export type MockRef = { slug: string; id: string; title: string; label: string };
/** One distinct mock question. SAT forms repeat items, so one item can sit in several mocks; any of them will do. */
export type MockItem = { exam: MockExam; key: string; refs: MockRef[] };
export type MockCounts = Record<MockExam, number>;

const EESH_YEARS = [2026, 2025, 2024, 2023, 2022, 2020, 2019, 2018];
function mockSlugs(): { exam: MockExam; slug: string }[] {
  const eesh = ["eesh-english-free", ...EESH_YEARS.flatMap(year => [1, 2, 3, 4, 5].map(form => `eesh-english-${year}-e${form}`))];
  const sat = ["sat-free", ...examDefinitions.filter(exam => exam.program === "sat").map(exam => exam.slug)];
  return [...eesh.map(slug => ({ exam: "eesh" as const, slug })), ...sat.map(slug => ({ exam: "sat" as const, slug })), ...toeflMocks.map(mock => ({ exam: "toefl" as const, slug: mock.slug }))];
}

let cache: Map<string, MockItem[]> | null = null;
function index() {
  if (cache) return cache;
  const byTopic = new Map<string, Map<string, MockItem>>();
  for (const { exam, slug } of mockSlugs()) {
    const definition = findExam(slug);
    if (!definition) continue;
    const authored = new Map<string, ExamQuestion>();
    for (const stage of definition.stages) for (const question of [...stage.questions, ...(stage.variants?.lower ?? []), ...(stage.variants?.higher ?? [])]) authored.set(question.id, question);
    const groups = new Map(definition.stages.flatMap(stage => stage.groups ?? []).map(group => [group.id, group]));
    const { form } = mockPractice(definition);
    for (const { id, label } of form.questions) {
      const question = authored.get(id);
      if (!question) continue;
      const topic = grammarTopicOf({
        id, source: exam, domain: question.domain, prompt: question.prompt, passage: question.passage, options: question.options, answers: question.answers,
        answerDisplay: question.answerDisplay, explanation: question.explanation, groupInstructions: question.groupId ? groups.get(question.groupId)?.instructions : undefined,
        build: Boolean(question.toefl?.build), gap: Boolean(question.toefl?.gap),
      });
      if (!topic) continue;
      // The same explanation, choices and key in two mocks is one item (SAT forms reuse items with another place name).
      const key = exam + ":" + [question.explanation, [...question.options ?? []].sort().join("|"), question.answers.join("|"), question.toefl ? JSON.stringify(question.toefl) : question.prompt].join("¦");
      const items = byTopic.get(topic) ?? new Map<string, MockItem>();
      byTopic.set(topic, items);
      const item = items.get(key);
      const ref = { slug, id, title: form.title, label };
      if (item) item.refs.push(ref);
      else items.set(key, { exam, key, refs: [ref] });
    }
  }
  cache = new Map([...byTopic].map(([topic, items]) => [topic, [...items.values()]]));
  return cache;
}

/** The distinct mock questions on one topic, ЭЕШ (newest year first), then SAT, then TOEFL. */
export function mockItems(topic: string): MockItem[] { return index().get(topic) ?? []; }
export function mockCounts(topic: string): MockCounts {
  const counts: MockCounts = { eesh: 0, sat: 0, toefl: 0 };
  for (const item of mockItems(topic)) counts[item.exam]++;
  return counts;
}
/** Counts for every topic that has mock questions. */
export function allMockCounts(): Record<string, MockCounts> {
  return Object.fromEntries([...index().keys()].map(topic => [topic, mockCounts(topic)]));
}
/** Whether a mock question is one of this topic's (the question route serves nothing else). */
export function topicHasRef(topic: string, slug: string, id: string) {
  return mockItems(topic).some(item => item.refs.some(ref => ref.slug === slug && ref.id === id));
}
