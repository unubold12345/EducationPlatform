import "server-only";
import { ApiError } from "@/lib/api";
import { getDb } from "@/lib/db";
import { practiceDuringMockAllowed } from "@/lib/local-pilot";
import { getExam } from "@/modules/content/published";
import { activeTimedSitting } from "@/modules/exams/active-sitting";
import { examDefinitions } from "@/modules/exams/definitions";
import { freeMocksOf, isFreeMock } from "@/modules/exams/free/catalog";
import type { ExamFigure } from "@/modules/exams/types";
import { mockPractice } from "@/modules/exam-practice/form";
import { requirePractice, TimedSittingOpen } from "@/modules/exam-practice/service";
import { sectionSkill } from "@/modules/exam-practice/skills";
import { hasExamWorkshop, hubAccess } from "@/modules/subscriptions/mock-access";
import { workshopPlansFor } from "@/modules/subscriptions/plans";
import { isPaceSize, type SatSection } from "./catalog";
import { checkItem, findTopic, freeTopic } from "./lessons";

// SAT Workshop on the server (owner request 2026-11-20). Every rule here is checked again on each request; pages only
// show what these functions decide.

/** Whether an active plan opens the SAT workshops: SAT Basic or Pro, or a retired English / Гадаад хэл plan until it ends. */
export const hasSatWorkshop = (userId: string) => hasExamWorkshop(userId, "sat");
/** The plans to name on a locked topic, from the plan list so a price or plan change shows here too. */
export const satWorkshopPlans = () => workshopPlansFor("sat").map(plan => plan.title);

/** A rule sheet is help for the exam itself, so it stays closed during a timed sitting, like the word decks and AI help. */
async function requireNoSitting(userId: string) {
  const sitting = practiceDuringMockAllowed() ? null : await activeTimedSitting(userId);
  if (sitting) throw new TimedSittingOpen(sitting.href);
}

/** Grades one lesson item. The first topic of a page is open to every signed-in student; the others need the SAT plan. */
export async function checkLessonItem(userId: string, body: unknown) {
  const input = body && typeof body === "object" ? body as Record<string, unknown> : {};
  const found = findTopic(input.book, input.topic);
  if (!found) throw new ApiError(400, "Сэдэв олдсонгүй.");
  if (!freeTopic(found.index) && !await hasSatWorkshop(userId)) throw new ApiError(403, `Энэ сэдэв ${satWorkshopPlans().join(", ")} багцад багтана.`);
  await requireNoSitting(userId);
  const result = checkItem(found.topic, input.item, input.response);
  if (!result) throw new ApiError(400, "Хариултын бүтэц буруу байна.");
  return result;
}

// ---------- Pacing trainer: questions from the SAT mocks the student may practise, without keys.

export type PaceItem = {
  slug: string; form: string; id: string; label: string; domain: string; kind: "choice" | "number";
  prompt?: string; passage?: string; options: string[]; figure?: ExamFigure;
};

function shuffle<T>(list: T[]) {
  for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
  return list;
}
const satSlugs = () => [...freeMocksOf("sat").map(mock => mock.slug), ...examDefinitions.filter(exam => exam.program === "sat").map(exam => exam.slug)];

/**
 * A pacing set of one section: `size` questions from the SAT mocks this student may practise (the free mock, bought mocks
 * or every mock with a SAT plan), questions not yet checked first, one mock after another so the set mixes forms. Key-free:
 * the trainer checks each answer through /api/exam-practice/<slug>/check, which applies the access and sitting rules again.
 */
export async function satPaceSet(userId: string, section: SatSection, size: number): Promise<PaceItem[]> {
  if (!isPaceSize(section, size)) throw new ApiError(400, "Асуултын тоо буруу байна.");
  await requireNoSitting(userId);
  const slugs = satSlugs();
  const access = await hubAccess(userId, slugs, "sat");
  const open = slugs.filter(slug => isFreeMock(slug) || access.practice(slug));
  const rows = await getDb().practiceSession.findMany({ where: { userId, slug: { in: open } }, select: { slug: true, results: true } });
  const checked = new Map(rows.map(row => [row.slug, new Set(Object.keys((row.results ?? {}) as Record<string, unknown>))]));
  const fresh: PaceItem[][] = [], seen: PaceItem[][] = [];
  for (const slug of shuffle([...open])) {
    const definition = await getExam(slug);
    if (!definition) continue;
    const { form } = mockPractice(definition);
    const sections = new Set(form.sections.filter(item => sectionSkill(form.subject, item) === section).map(item => item.id));
    const name = definition.title.replace(/^.*·\s*/, "");
    const items = form.questions.filter(question => sections.has(question.section) && (question.kind === "choice" || question.kind === "number"))
      .map(question => ({ slug, form: name, id: question.id, label: question.label, domain: question.domain, kind: question.kind as "choice" | "number",
        prompt: question.prompt, passage: question.passage, options: question.options ?? [], figure: question.figure }));
    const done = checked.get(slug) ?? new Set<string>();
    fresh.push(shuffle(items.filter(item => !done.has(item.id))));
    seen.push(shuffle(items.filter(item => done.has(item.id))));
  }
  // One question from each mock in turn; questions already checked only when the fresh ones run out.
  const picked: PaceItem[] = [];
  for (const queues of [fresh, seen]) {
    while (picked.length < size && queues.some(queue => queue.length)) {
      for (const queue of queues) { const next = queue.shift(); if (next) picked.push(next); if (picked.length >= size) break; }
    }
  }
  // Every mock a question comes from is checked again with the practice rule (access and no open timed sitting).
  for (const slug of new Set(picked.map(item => item.slug))) await requirePractice(userId, slug);
  return picked;
}
