import "server-only";
import { ApiError } from "@/lib/api";
import { requireNoSittingForAi } from "@/modules/exam-practice/service";
import { writingItems } from "@/modules/exams/ai-grading/contracts";
import { requireExamWorkshop } from "@/modules/subscriptions/mock-access";
import { ESSAY_LIMIT, countWords } from "@/modules/writing-lab/contracts";
import { MOCK_TASK_NAME, STRONG_LIMITS, TASK_NAME, type ReviewSubject, type ReviewTask } from "@/modules/writing-lab/expert";
import { strongReview } from "@/modules/writing-lab/expert-service";
import type { PaceKey } from "./catalog";
import { openSection } from "./service";

// Workshop → Цагийн менежмент, Writing (owner 2026-11-28: "after result give them option review with credit like the
// writing lab"). A finished IELTS or TOEFL Writing run can send each task to the Essay Studio's full review
// («Бүрэн үнэлгээ», DeepSeek, paid with credits): the studio's price, daily cap, refunds and saving apply unchanged.
// A run is not saved, so the essay comes from the request, as in the studio; the task is read here from the mock the
// student may practise (`openSection`: access and the exam plan), never from the request. Like all AI help it is closed
// during any open timed sitting (`requireNoSittingForAi`), though the trainer itself stays open.

const KEYS = ["slug", "section", "questionId", "essay"];
const TASKS = { "ielts-task1": "report", "ielts-task2": "essay", "toefl-email": "email", "toefl-discussion": "discussion" } as const satisfies Record<string, ReviewTask>;

export async function paceEssayReview(userId: string, exam: PaceKey, body: unknown) {
  const input = body && typeof body === "object" && !Array.isArray(body) ? body as Record<string, unknown> : null;
  if (!input || Object.keys(input).length !== KEYS.length || !KEYS.every(key => Object.hasOwn(input, key))
    || typeof input.questionId !== "string" || typeof input.essay !== "string") throw new ApiError(400, "Үнэлгээний хүсэлт буруу байна.");
  if (exam !== "ielts" && exam !== "toefl") throw new ApiError(404, "Дэлгэрэнгүй үнэлгээ зөвхөн IELTS, TOEFL Writing-д байна.");
  const essay = input.essay.trim(), words = countWords(essay);
  if (essay.length > ESSAY_LIMIT) throw new ApiError(400, `Бичвэр ${ESSAY_LIMIT} тэмдэгтээс урт тул дэлгэрэнгүй үнэлгээнд илгээх боломжгүй.`);
  if (words < STRONG_LIMITS.minWords) throw new ApiError(400, `Энэ үнэлгээнд дор хаяж ${STRONG_LIMITS.minWords} үг хэрэгтэй. Таны хариулт ${words} үгтэй.`);

  const { questions, definition } = await openSection(userId, exam, input.slug, input.section);
  await requireNoSittingForAi(userId);
  const question = questions.find(item => item.id === input.questionId && item.kind === "essay");
  const item = question ? writingItems({ definition, responses: { [question.id]: essay } }).find(entry => entry.id === question.id) : undefined;
  if (!item || !(item.kind in TASKS)) throw new ApiError(404, "Энэ хэсэгт ийм Writing даалгавар олдсонгүй.");
  // The TOEFL Writing studio needs the TOEFL plan (owner 2026-11-23), and so does its review here.
  if (exam === "toefl") await requireExamWorkshop(userId, "toefl", "TOEFL бичих студи");

  const task = TASKS[item.kind as keyof typeof TASKS];
  const detail = item.material.trim();
  const subject: ReviewSubject = {
    task, promptId: null, title: `${definition.title} · ${item.label}`,
    prompt: detail ? `${item.prompt.trim()}\n\n${exam === "ielts" ? "Data given with the task" : "Task details"}:\n${detail}` : item.prompt.trim(),
    taskType: task === "report" ? MOCK_TASK_NAME.report : TASK_NAME[task], essay, language: "mn", questionId: item.id,
  };
  return strongReview(userId, subject);
}
