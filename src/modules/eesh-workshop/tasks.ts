// ЭЕШ Workshop → whole tasks (owner request 2026-11-20): one Part II task (maths, physics, chemistry, biology) or one English
// text task (a reading passage, a cloze text with its word bank, a conversation, a listening script) at a time, with every
// sub-question. Client-safe shapes and pure rules; answers stay on the server and each sub-question is checked by the
// practice check API, like the topic drill.
import type { ExamFigure } from "../exams/types.ts";
import type { PracticeQuestion } from "../exam-practice/types.ts";
import { inFilter, type DrillFilter, type EeshInsights } from "./contracts.ts";

export type TaskKind = "part2" | "reading";
/** Part II tasks for maths, physics, chemistry and biology; text tasks for English. Anything else is refused. */
export function taskKindFor(subject: string, kind: unknown): TaskKind | null {
  if (kind === "part2") return subject !== "english" ? "part2" : null;
  if (kind === "reading") return subject === "english" ? "reading" : null;
  return null;
}
/** ?topic=, ?domain= or ?all=1 against the subject's names (a Part II topic may have no choice questions to drill). */
export function taskFilter(insights: EeshInsights, params: URLSearchParams): DrillFilter | null {
  const topic = params.get("topic"), domain = params.get("domain"), all = params.get("all");
  if (all === "1" && !topic && !domain) return { all: true };
  if (topic && !domain && !all) return insights.topics.some(item => item.id === topic) ? { topic } : null;
  if (domain && !topic && !all) return insights.domains.some(item => item.name === domain) ? { domain } : null;
  return null;
}
export const TASK_SKIP_MAX = 40;
/** ?skip=: the tasks shown in this visit as `taskKey`s (`slug|first question id`) comma-separated, bounded; `null` for a
 * malformed list. Titles repeat within an English paper (a dialogue «Task 1» and a reading «Task 1»), ids do not. */
export function readSkip(value: string | null): Set<string> | null {
  if (!value) return new Set();
  const keys = value.split(",");
  if (keys.length > TASK_SKIP_MAX || keys.some(key => !/^eesh-[a-z]+-[a-z0-9-]{1,40}\|[^,|]{1,40}$/.test(key))) return null;
  return new Set(keys);
}
/** English domains whose tasks need their text: the topic drill leaves them out, the reading workshop takes them whole. */
export const READING_DOMAINS = ["Уншиж ойлгох", "Хэсэг II", "Харилцаа", "Сонсож ойлгох"] as const;

export type TaskQuestion = {
  id: string; label: string; kind: PracticeQuestion["kind"]; prompt?: string; options?: string[]; optionLabels?: string[];
  compactOptions?: boolean; figure?: ExamFigure; points: number; checked: boolean;
};
export type TaskItem = {
  slug: string; year: number | null; form: string; title: string; domain: string; topic?: string;
  instructions?: string; figure?: ExamFigure; context?: string; contextTitle?: string; passage?: { title: string; text: string };
  wordBank?: { label: string; text: string }[]; questions: TaskQuestion[]; points: number;
};
/** A paper as the task picker reads it: its practice questions, the question → topic index and the checked ids. */
export type TaskPaper = {
  slug: string; year: number | null; form: string; questions: PracticeQuestion[]; passages: { title: string; text: string }[];
  topics: Record<string, string>; checked: ReadonlySet<string>;
};

/** A task's key in ?skip=: its paper and its first sub-question's id. */
export const taskKey = (task: { slug: string; questions: readonly { id: string }[] }) => task.slug + "|" + (task.questions[0]?.id ?? "");
/** Does a practice question belong to a whole task of this kind? */
export function taskEligible(question: PracticeQuestion, kind: TaskKind) {
  if (kind === "part2") return Boolean(question.task) && !question.audioPart;
  return Boolean(question.task) && ((READING_DOMAINS as readonly string[]).includes(question.domain) || Boolean(question.passage || question.context || question.wordBank?.length));
}
/** The tasks of a paper: questions grouped by their section and task title, in paper order. */
export function paperTasks(paper: Pick<TaskPaper, "questions">, kind: TaskKind) {
  const groups = new Map<string, PracticeQuestion[]>();
  for (const question of paper.questions) {
    if (!taskEligible(question, kind)) continue;
    const key = question.section + "|" + question.task;
    (groups.get(key) ?? groups.set(key, []).get(key)!).push(question);
  }
  return [...groups.values()];
}
/** A task's topic: the one most of its sub-questions are indexed under (Part II numbers such as 2.1a are in the index). */
export function taskTopic(questions: readonly PracticeQuestion[], topics: Record<string, string>) {
  const counts = new Map<string, number>();
  for (const question of questions) { const topic = topics[question.label]; if (topic) counts.set(topic, (counts.get(topic) ?? 0) + 1); }
  return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0]?.[0];
}
/** A task's area: its first sub-question's (a task's sub-questions share one area in every ЭЕШ paper). */
export const taskDomain = (questions: readonly PracticeQuestion[]) => questions[0]?.domain ?? "";

export function taskItem(paper: TaskPaper, questions: readonly PracticeQuestion[]): TaskItem {
  const first = questions[0];
  const passageText = first.passage ? paper.passages.find(item => item.title === first.passage)?.text ?? first.passage : "";
  const topic = taskTopic(questions, paper.topics);
  return {
    slug: paper.slug, year: paper.year, form: paper.form, title: first.task ?? "", domain: taskDomain(questions), ...(topic ? { topic } : {}),
    ...(first.instructions ? { instructions: first.instructions } : {}), ...(first.groupFigure ? { figure: first.groupFigure } : {}),
    ...(first.context ? { context: first.context, contextTitle: first.contextTitle } : {}),
    ...(passageText ? { passage: { title: paper.passages.some(item => item.title === first.passage) ? first.passage! : "Текст", text: passageText } } : {}),
    ...(first.wordBank?.length ? { wordBank: first.wordBank } : {}),
    questions: questions.map(question => ({
      id: question.id, label: question.label, kind: question.kind, prompt: question.prompt, options: question.options,
      optionLabels: question.optionLabels, compactOptions: question.compactOptions, figure: question.figure, points: question.points ?? 1,
      checked: paper.checked.has(question.id),
    })),
    points: questions.reduce((sum, question) => sum + (question.points ?? 1), 0),
  };
}

/**
 * One task of the filter from the given papers: a task none of whose sub-questions the student has checked comes first;
 * when every matching task has been worked, a partly worked one (its checked parts show their result again); `null`
 * when the papers have no such task. `skip` holds the `taskKey`s shown in this visit, so «Дараагийн» moves on.
 */
export function pickTask(papers: readonly TaskPaper[], kind: TaskKind, filter: DrillFilter, skip: ReadonlySet<string> = new Set(), random: () => number = Math.random): TaskItem | null {
  const fresh: { paper: TaskPaper; questions: PracticeQuestion[] }[] = [], worked: typeof fresh = [];
  for (const paper of papers) for (const questions of paperTasks(paper, kind)) {
    if (!inFilter(filter, taskTopic(questions, paper.topics), taskDomain(questions))) continue;
    if (skip.has(taskKey({ slug: paper.slug, questions }))) continue;
    const done = questions.filter(question => paper.checked.has(question.id)).length;
    if (done === questions.length) continue;
    (done ? worked : fresh).push({ paper, questions });
  }
  const pool = fresh.length ? fresh : worked;
  if (!pool.length) return null;
  const chosen = pool[Math.floor(random() * pool.length)];
  return taskItem(chosen.paper, chosen.questions);
}

/** Picker counts: tasks per area and per topic in the given papers. */
export function taskCounts(papers: readonly Pick<TaskPaper, "questions" | "topics">[], kind: TaskKind) {
  const domains = new Map<string, number>(), topics = new Map<string, number>();
  for (const paper of papers) for (const questions of paperTasks(paper, kind)) {
    const domain = taskDomain(questions), topic = taskTopic(questions, paper.topics);
    domains.set(domain, (domains.get(domain) ?? 0) + 1);
    if (topic) topics.set(topic, (topics.get(topic) ?? 0) + 1);
  }
  return { domains: Object.fromEntries(domains), topics: Object.fromEntries(topics) };
}

/** Short Mongolian advice per English text task, shown above the task (reading workshop). */
export const READING_TIPS: Record<string, string[]> = {
  "Уншиж ойлгох": [
    "Эхлээд асуултуудыг уншина уу: юу хайхаа мэдвэл текстийг хурдан гүйлгэж уншина.",
    "Гол санааны асуултад гарчиг, эхний ба сүүлийн өгүүлбэрт анхаарна уу.",
    "Дэлгэрэнгүй асуултын хариу текстэд ихэвчлэн өөр үгээр (synonym) бичигдсэн байдаг.",
    "«Not mentioned / False» сонголтод текстэд байгаа эсэхийг яг өгүүлбэрээр нь шалгана уу.",
  ],
  "Хэсэг II": [
    "Хоосон зайны өмнөх ба дараах үгийг харж, ямар үгийн аймаг (нэр, үйл, тэмдэг нэр) хэрэгтэйг тодорхойлно уу.",
    "Үгийн сангаас нэг үгийг нэг л удаа ашиглана: итгэлтэй хариугаа эхэлж бөглөөд үлдсэнээс сонгоно уу.",
    "Бөглөсний дараа өгүүлбэрийг бүтнээр нь уншиж, цаг, тоо, утга нийцэж байгаа эсэхийг шалгана уу.",
  ],
  "Харилцаа": [
    "Харилцан ярианы дараагийн хэлэх үгийг өмнөх асуулт, хариулттай нь холбож уншина уу.",
    "Эелдэг хариулт (Sure, I'd love to / I'm afraid …) ба утгын хувьд зөрчилдөж буй сонголтыг ялгана уу.",
  ],
  "Сонсож ойлгох": [
    "Бичлэг энд оруулаагүй тул текстийг хоёр удаа уншина уу: эхлээд ерөнхий утга, дараа нь тоо, нэр, цаг.",
    "Тоо, огноо, нэрийн асуултад хариугаа текстийн яг тэр хэсгээр баталгаажуулна уу.",
  ],
};
