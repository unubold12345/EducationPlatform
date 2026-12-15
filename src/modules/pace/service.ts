import "server-only";
import { ApiError } from "@/lib/api";
import { getExam } from "@/modules/content/published";
import { findExam } from "@/modules/exams/definitions";
import { mocksFor } from "@/modules/exams/entrance/catalog";
import { freeMocksOf, isFreeMock } from "@/modules/exams/free/catalog";
import { MOCK_PRICE_LABEL } from "@/modules/exams/pricing";
import type { ExamDefinition, ExamQuestion, ExamStage } from "@/modules/exams/types";
import { labCatalog } from "@/modules/exam-practice/lab-mocks";
import { validPracticeCheck } from "@/modules/exam-practice/form";
import { requirePractice } from "@/modules/exam-practice/service";
import { mockLevel } from "@/modules/exam-practice/skills";
import type { PracticeForm, PracticeQuestion, PracticeReveal, PracticeSection } from "@/modules/exam-practice/types";
import { isLanguageExam } from "@/modules/language-decks/catalog";
import { hasLanguageStudy, languageStudyPlans } from "@/modules/language-decks/service";
import { hubAccess } from "@/modules/subscriptions/mock-access";
import { writingLabEnabled } from "@/lib/local-pilot";
import { eeshSubjectOf, isPaceSectionId, paceTargets, type PaceExam, type PaceKey, type PaceMock, type PaceSection } from "./catalog";

// Workshop → Цагийн менежмент on the server (owner requests 2026-11-24). The trainer runs one timed section of a mock the
// student may practise, whole and in order, against that section's real time. Access is practice mode's own rule
// (`requirePractice`: the free mock, a purchase, a covering plan or this month's pick, and not the mock being sat), checked
// on every request; JLPT, HSK and TOPIK also need that exam's plan, like the rest of their workshops. Answers are marked
// here at the end of a run and are not saved: a run neither fills nor overwrites the mock's practice progress.
// ЭЕШ (2026-11-24) lists one subject's papers, the free one first and then by year, newest first; a paper is one timed stage.

/** The mocks a key lists, in order, with the group each one is shown under. */
function paceCatalog(key: PaceKey): { slug: string; title: string; theme?: string; level: string | null }[] {
  const subject = eeshSubjectOf(key);
  if (!subject) return labCatalog(key as PaceExam).map(mock => ({ ...mock, level: mockLevel(mock.slug) }));
  return [
    ...freeMocksOf("entrance").filter(mock => mock.subject === subject).map(mock => ({ slug: mock.slug, title: mock.title, level: "Үнэгүй туршилт" })),
    ...[...mocksFor(subject)].sort((a, b) => b.year - a.year || a.form.localeCompare(b.form, "en", { numeric: true }))
      .map(mock => ({ slug: mock.slug, title: mock.title, level: mock.year + " он" })),
  ];
}

/** Stages the trainer offers: questions and writing. Listening keeps the recording's pace, speaking its own clock. */
function paceStages(definition: ExamDefinition) {
  return definition.stages.filter(stage => (stage.kind === "questions" || stage.kind === "writing") && stage.id !== "ielts-listening-check"
    && (stage.questions.length > 0 || Boolean(stage.variants)));
}
/** A stage as the trainer's sections: the stage, or each route of an adaptive stage. An ЭЕШ paper is one stage, the whole test. */
function stageSections(stage: ExamStage, entrance: boolean): (PaceSection & { list: ExamQuestion[] })[] {
  const writing = stage.kind === "writing";
  if (!stage.variants) return [{ id: stage.id, title: entrance ? "Бүтэн тест · I, II хэсэг" : stage.title, seconds: stage.seconds, questions: stage.questions.length, writing, list: stage.questions }];
  return (["lower", "higher"] as const).map(route => ({
    id: stage.id + ":" + route, title: stage.title + (route === "lower" ? " · Хөнгөн хувилбар" : " · Хүнд хувилбар"),
    seconds: stage.variantSeconds?.[route] ?? stage.seconds, questions: stage.variants![route].length, writing, list: stage.variants![route],
  }));
}

/** A section as the student sees it (the question list stays on the server). */
const withoutList = (section: PaceSection & { list: ExamQuestion[] }): PaceSection =>
  ({ id: section.id, title: section.title, seconds: section.seconds, questions: section.questions, writing: section.writing });

const sectionsOf = (definition: ExamDefinition) => paceStages(definition).flatMap(stage => stageSections(stage, definition.program === "entrance"));

const sectionCache = new Map<string, PaceSection[]>();
/** A mock's sections from its source definition (publishing never changes a mock's structure), remembered per server. */
function mockSections(slug: string): PaceSection[] {
  const cached = sectionCache.get(slug);
  if (cached) return cached;
  const definition = findExam(slug);
  const sections = definition ? sectionsOf(definition).map(withoutList) : [];
  sectionCache.set(slug, sections);
  return sections;
}

/** The picker: every mock of the exam with its sections and whether this student may run it now. Display only. */
export async function paceMocks(userId: string, exam: PaceKey): Promise<PaceMock[]> {
  const list = paceCatalog(exam).map(mock => ({ ...mock, sections: mockSections(mock.slug) })).filter(mock => mock.sections.length);
  const access = await hubAccess(userId, list.map(mock => mock.slug), eeshSubjectOf(exam) ? "entrance" : exam);
  return list.map(mock => {
    const free = isFreeMock(mock.slug), state = access.state(mock.slug), open = free || access.practice(mock.slug);
    return {
      slug: mock.slug, title: mock.title, ...(mock.theme ? { theme: mock.theme } : {}), level: mock.level, open,
      // A mock the plan includes has no tag (owner 2026-11-25: remove the «Багцад» badge everywhere).
      note: free ? "Үнэгүй" : state === "bought" ? "Нээлттэй" : open ? "" : MOCK_PRICE_LABEL,
      href: "/exams/" + mock.slug, sections: mock.sections,
    };
  });
}

/** What the trainer runs: the section's questions in order without keys, their parts and passages, and each one's share of the time. */
export type PaceSet = {
  slug: string; title: string; subject: PracticeForm["subject"]; audioRevision?: number;
  section: PaceSection; parts: PracticeSection[]; questions: PracticeQuestion[]; passages: PracticeForm["passages"]; targets: number[];
  /** IELTS and TOEFL Writing: the results offer the Essay Studio's credit review of each task (2026-11-28). */
  review?: true;
};

/** The plan check of the language workshops (JLPT, HSK, TOPIK), the same as their pages' `studyGate`. */
async function requireExamPlan(userId: string, exam: PaceKey) {
  if (isLanguageExam(exam) && !await hasLanguageStudy(userId, exam)) throw new ApiError(403, `Цагийн менежмент ${languageStudyPlans(exam).join(", ")} багцад багтана.`);
}

/** The mock's practice source (access, and not the mock being sat) and the asked section's questions in the mock's order. */
export async function openSection(userId: string, exam: PaceKey, slug: unknown, sectionId: unknown) {
  if (typeof slug !== "string" || !/^[a-z0-9-]{1,80}$/.test(slug) || !isPaceSectionId(sectionId)) throw new ApiError(400, "Mock эсвэл хэсэг буруу байна.");
  if (!paceCatalog(exam).some(mock => mock.slug === slug)) throw new ApiError(404, "Шалгалт олдсонгүй.");
  await requireExamPlan(userId, exam);
  const source = await requirePractice(userId, slug);
  const definition = await getExam(slug);
  const found = definition ? sectionsOf(definition).find(section => section.id === sectionId) : undefined;
  if (!found) throw new ApiError(404, "Энэ хэсэг олдсонгүй.");
  const ids = new Set(found.list.map(question => question.id));
  const questions = source.form.questions.filter(question => ids.has(question.id));
  if (!questions.length) throw new ApiError(404, "Энэ хэсэг олдсонгүй.");
  return { source, section: withoutList(found), questions, definition: definition! };
}

/** One section to run. Key-free: practice questions carry no answer, explanation or script. */
export async function paceSet(userId: string, exam: PaceKey, slug: unknown, sectionId: unknown): Promise<PaceSet> {
  const { source, section, questions } = await openSection(userId, exam, slug, sectionId);
  const { form } = source;
  const partIds = new Set(questions.map(question => question.section));
  const titles = new Set(questions.flatMap(question => question.passage ? [question.passage] : []));
  return {
    slug: form.slug, title: form.title, subject: form.subject, ...(form.audioRevision ? { audioRevision: form.audioRevision } : {}),
    section: { ...section, questions: questions.length }, parts: form.sections.filter(part => partIds.has(part.id)), questions,
    passages: form.passages.filter(passage => titles.has(passage.title)), targets: paceTargets(questions, section.seconds),
    ...(section.writing && (form.subject === "ielts" || form.subject === "toefl") && writingLabEnabled() ? { review: true as const } : {}),
  };
}

/**
 * Marks a finished run: every question of the section, a blank as wrong (writing is not marked, as in practice mode),
 * with the key and explanation. Nothing is stored.
 */
export async function paceCheck(userId: string, exam: PaceKey, body: unknown): Promise<{ reveals: Record<string, PracticeReveal> }> {
  const input = body && typeof body === "object" && !Array.isArray(body) ? body as Record<string, unknown> : null;
  if (!input || Object.keys(input).some(key => !["slug", "section", "answers"].includes(key))) throw new ApiError(400, "Хүсэлтийн бүтэц буруу байна.");
  const answers = input.answers && typeof input.answers === "object" && !Array.isArray(input.answers) ? input.answers as Record<string, unknown> : null;
  if (!answers) throw new ApiError(400, "Хариултын бүтэц буруу байна.");
  const { source, questions } = await openSection(userId, exam, input.slug, input.section);
  const ids = new Set(questions.map(question => question.id));
  for (const [id, response] of Object.entries(answers)) {
    if (!ids.has(id) || !validPracticeCheck(source.form, { questionId: id, response })) throw new ApiError(400, "Хариулт энэ хэсэгт хамаарахгүй байна.");
  }
  const reveals: Record<string, PracticeReveal> = {};
  for (const question of questions) {
    const response = typeof answers[question.id] === "string" ? answers[question.id] as string : "";
    reveals[question.id] = source.reveal(question.id, source.grade(question.id, response));
  }
  return { reveals };
}
