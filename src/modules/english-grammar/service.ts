import "server-only";
import { ApiError } from "@/lib/api";
import { getDb } from "@/lib/db";
import { practiceDuringMockAllowed } from "@/lib/local-pilot";
import { activeTimedSitting } from "@/modules/exams/active-sitting";
import { isFreeMock } from "@/modules/exams/free/catalog";
import { requirePractice } from "@/modules/exam-practice/service";
import type { PracticeQuestion, PracticeReveal } from "@/modules/exam-practice/types";
import { checkItem } from "@/modules/sat-workshop/lessons";
import { hubAccess } from "@/modules/subscriptions/mock-access";
import { examPlans, findAnyPlan, planCovers, planWorkshopFor, workshopPlansFor } from "@/modules/subscriptions/plans";
import { findHandbookTopic, freeHandbookTopic, HANDBOOK_BOOK } from "./handbook";
import { MOCK_EXAMS, mockCounts, mockItems, topicHasRef, type MockCounts, type MockExam } from "./mock-index";

// The English grammar handbook on the server (owner request 2026-11-21). Every rule here is checked again on each request;
// pages only show what these functions decide.

const WORKSHOP_EXAMS = ["ielts", "toefl", "sat"] as const;
/**
 * What the account's active plans open in the handbook. "all": an IELTS, TOEFL or SAT plan (their Workshop rule: Basic or Pro,
 * or a retired English / Гадаад хэл / IELTS / SAT plan until it ends). "eesh": only the ЭЕШ plan (no workshop flag; it covers
 * `entrance`), which opens the topics the ЭЕШ papers use and not the rest (owner 2026-12-04: an ЭЕШ plan opened every tab).
 */
export type HandbookScope = "all" | "eesh" | null;
export async function handbookScope(userId: string, now = new Date()): Promise<HandbookScope> {
  const rows = await getDb().subscription.findMany({ where: { userId, startsAt: { lte: now }, endsAt: { gt: now } }, select: { program: true } });
  const plans = rows.map(row => findAnyPlan(row.program)).filter(plan => plan !== undefined);
  if (plans.some(plan => WORKSHOP_EXAMS.some(exam => planWorkshopFor(plan, exam)))) return "all";
  return plans.some(plan => planCovers(plan, "entrance")) ? "eesh" : null;
}
/**
 * Whether this account may open the topic on the page of `page`'s exam: each group's first topic, any topic with an English
 * plan, and with the ЭЕШ plan the ЭЕШ topics on the ЭЕШ page only. On the IELTS, TOEFL, SAT and unfiltered pages the ЭЕШ plan
 * opens nothing more than a free account gets (owner 2026-12-04, second report: it still opened the other exams' grammar).
 */
export const topicOpen = (scope: HandbookScope, topic: string, page: string | null) =>
  freeHandbookTopic(topic) || scope === "all" || (scope === "eesh" && page === "eesh" && mockCounts(topic).eesh > 0);
/** The cheapest plan on sale per exam that opens this topic on `page`, for the locked-topic note: the ЭЕШ plan only on the ЭЕШ page, for a topic its papers use. */
export function handbookPlans(topic: string, page: string | null) {
  const cheapest = (plans: { title: string; amountMnt: number }[]) => [...plans].sort((a, b) => a.amountMnt - b.amountMnt)[0];
  return [...WORKSHOP_EXAMS.map(exam => cheapest(workshopPlansFor(exam))), ...(page === "eesh" && mockCounts(topic).eesh > 0 ? [cheapest(examPlans("entrance"))] : [])].filter(Boolean).map(plan => plan.title);
}

/** The student's open timed sitting, if any. The handbook's own page and check no longer ask; other callers still do. */
export async function grammarSitting(userId: string) {
  return practiceDuringMockAllowed() ? null : await activeTimedSitting(userId);
}

/**
 * Grades one handbook item ({ book: "grammar", topic, item, response }). The first topic of each group is open to everyone
 * signed in. The handbook stays open during a timed sitting (owner 2026-12-15); its own exercises are not a mock's questions.
 */
export async function checkHandbookItem(userId: string, body: unknown) {
  const input = body && typeof body === "object" ? body as Record<string, unknown> : {};
  const found = input.book === HANDBOOK_BOOK ? findHandbookTopic(input.topic) : undefined;
  if (!found) throw new ApiError(400, "Сэдэв олдсонгүй.");
  // The check route does not know the page: an ЭЕШ plan may check the topics its own page opens.
  if (!topicOpen(await handbookScope(userId), found.topic.id, "eesh")) throw new ApiError(403, `Энэ сэдэв англи хэлний багцад багтана: ${handbookPlans(found.topic.id, "eesh").join(", ")}.`);
  const result = checkItem(found.topic, input.item, input.response);
  if (!result) throw new ApiError(400, "Хариултын бүтэц буруу байна.");
  return result;
}

// ---------- The mocks' own questions on a topic. They follow each mock's access (free, bought or in a plan) and its
// practice mode: a check here is the same check as in the mock's practice, saved with it.

const PROGRAM: Record<MockExam, string> = { eesh: "entrance", sat: "sat", toefl: "toefl" };
export type MockEntry = { exam: MockExam; slug: string; id: string; source: string; state: "correct" | "wrong" | "review" | null };
export type TopicMocks = { entries: MockEntry[]; locked: MockCounts };

/** The topic's mock questions this student may practise (one per distinct item), and how many sit in mocks they have not opened. */
export async function topicMocks(userId: string | undefined, topic: string): Promise<TopicMocks> {
  const items = mockItems(topic), locked: MockCounts = { eesh: 0, sat: 0, toefl: 0 };
  if (!items.length) return { entries: [], locked };
  const slugs = (exam: MockExam) => [...new Set(items.filter(item => item.exam === exam).flatMap(item => item.refs.map(ref => ref.slug)))];
  const access = Object.fromEntries(await Promise.all(MOCK_EXAMS.map(async exam => [exam, await hubAccess(userId, slugs(exam), PROGRAM[exam])] as const)));
  const opens = (exam: MockExam, slug: string) => Boolean(userId) && (isFreeMock(slug) || access[exam].practice(slug));
  const chosen = items.map(item => ({ item, ref: item.refs.find(ref => opens(item.exam, ref.slug)) }));
  const openSlugs = [...new Set(chosen.flatMap(({ ref }) => ref ? [ref.slug] : []))];
  const rows = userId && openSlugs.length ? await getDb().practiceSession.findMany({ where: { userId, slug: { in: openSlugs } }, select: { slug: true, results: true } }) : [];
  const results = new Map(rows.map(row => [row.slug, (row.results ?? {}) as Record<string, { correct: boolean | null }>]));
  const entries: MockEntry[] = [];
  for (const { item, ref } of chosen) {
    if (!ref) { locked[item.exam]++; continue; }
    const result = results.get(ref.slug)?.[ref.id];
    entries.push({ exam: item.exam, slug: ref.slug, id: ref.id, source: `${ref.title} · ${ref.label}`,
      state: !result ? null : result.correct === null ? "review" : result.correct ? "correct" : "wrong" });
  }
  return { entries, locked };
}

export type MockQuestionView = { slug: string; title: string; question: PracticeQuestion; response: string; reveal: PracticeReveal | null };
/** One of the topic's mock questions, key-free until checked; the mock's own access applies, and a mock being sat is refused. */
export async function topicMockQuestion(userId: string, topic: unknown, slug: unknown, id: unknown): Promise<MockQuestionView> {
  if (typeof topic !== "string" || typeof slug !== "string" || typeof id !== "string" || !topicHasRef(topic, slug, id)) throw new ApiError(404, "Асуулт олдсонгүй.");
  const source = await requirePractice(userId, slug);
  const question = source.form.questions.find(entry => entry.id === id);
  if (!question) throw new ApiError(404, "Асуулт олдсонгүй.");
  const row = await getDb().practiceSession.findUnique({ where: { userId_slug: { userId, slug } }, select: { responses: true, results: true } });
  const result = ((row?.results ?? {}) as Record<string, { correct: boolean | null }>)[id];
  return { slug, title: source.form.title, question, response: ((row?.responses ?? {}) as Record<string, string>)[id] ?? "", reveal: result ? source.reveal(id, result) : null };
}
