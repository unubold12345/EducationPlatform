import "server-only";
import { randomUUID } from "node:crypto";
import type { Prisma } from "@/generated/prisma/client";
import { ApiError } from "@/lib/api";
import { getDb } from "@/lib/db";
import { tutorDay } from "@/modules/tutor/contracts";
import { chargeCredits } from "@/modules/credits/service";
import { AI_ACTIONS, type AiAction } from "@/modules/credits/pricing";
import { aiFetch } from "@/modules/ai-usage/server";
import { activeTimedSitting } from "@/modules/exams/active-sitting";
import { requireExamWorkshop } from "@/modules/subscriptions/mock-access";
import { countWords } from "@/modules/writing-lab/contracts";
import {
  TOPIK_LIMITS, TOPIK_STUDIO_TASKS, TOPIK_STUDIO_TASK_IDS, isGapTask, isTopikStudioTask, normalizeTopikCheck, normalizeTopikReview, readStoredTopikReview,
  topikCheckMessages, topikInputError, topikReviewMessages, topikSubject, validTopikInput, type SavedTopikReview, type TopikInput, type TopikReviewSummary,
} from "./contracts";
import { TOPIK_REFERENCES } from "./keys";

// The TOPIK Writing Studio's AI (owner request 2026-12-08). Same rules as the Essay Studio: a verified session from this
// site (the route), the TOPIK plan, no open timed sitting before and after the call, credits held first and returned on
// any failure, one request in flight and a daily cap. Full reviews are saved as `EssayReview` rows (task "topik-51" …,
// kind "strong") so the page lists them; the IELTS/TOEFL studios list only their own tasks, and the Claude quota counts
// only "expert" rows, so nothing else changes. No migration.

// Saved as "topik-51" … "topik-54" and "topik-free" (free writing, 2026-12-08).
const TASKS = TOPIK_STUDIO_TASK_IDS.map(task => "topik-" + task);
const LIST = { id: true, createdAt: true, task: true, title: true, overall: true } as const;
type Row = { id: string; createdAt: Date; task: string; title: string; overall: number };

function summary(row: Row): TopikReviewSummary | null {
  const task = row.task.replace(/^topik-/, "");
  return isTopikStudioTask(task) ? { id: row.id, createdAt: row.createdAt.getTime(), task, title: row.title, score: row.overall, max: TOPIK_STUDIO_TASKS[task].max } : null;
}

async function requireTopikStudio(userId: string) {
  await requireExamWorkshop(userId, "topik", "TOPIK бичих студи");
  // The shared check: a sitting left until its time ran out is settled by it and blocks nothing (2026-12-05).
  if (await activeTimedSitting(userId)) throw new ApiError(403, "Хугацаатай шалгалтаа дуусгасны дараа бичгийн AI туслахыг ашиглана уу.");
}

/** The page's first read: the student's last TOPIK reviews, newest first (small columns only). */
export async function topikReviewLibrary(userId: string): Promise<TopikReviewSummary[]> {
  const rows = await getDb().essayReview.findMany({ where: { userId, task: { in: TASKS } }, orderBy: { createdAt: "desc" }, take: TOPIK_LIMITS.history, select: LIST });
  return rows.flatMap(row => summary(row) ?? []);
}

/** One of the student's own TOPIK reviews with the answer it judged. */
export async function openTopikReview(userId: string, id: string): Promise<SavedTopikReview> {
  if (!/^[a-z0-9]{20,40}$/i.test(id)) throw new ApiError(400, "Үнэлгээний түлхүүр буруу байна.");
  const row = await getDb().essayReview.findFirst({ where: { id, userId, task: { in: TASKS } }, select: { ...LIST, promptId: true, essay: true, language: true, review: true } });
  const head = row && summary(row), review = row && readStoredTopikReview(row.review);
  if (!row || !head || !review) throw new ApiError(404, "Энэ үнэлгээ олдсонгүй.");
  return { ...head, promptId: row.promptId, answer: row.essay, language: row.language === "en" ? "en" : "mn", review };
}

/** The price of a request: the quick check and a gap review cost the Essay Studio's check, a 53–54 review its full review. */
const creditAction = (input: TopikInput): AiAction => input.action === "review" && !isGapTask(input.task) ? "writing-review" : "writing-grammar";

/**
 * «Дүрэм шалгах» (53–54) or «Бүрэн үнэлгээ» (every task). A 53–54 review thinks before it writes (about a minute); the
 * quick check and a gap review answer without thinking, inside the check's token budget.
 */
export async function topikWriting(userId: string, body: unknown) {
  if (!validTopikInput(body)) throw new ApiError(400, topikInputError(body));
  await requireTopikStudio(userId);
  const key = process.env.DEEPSEEK_API_KEY?.trim();
  if (!key) throw new ApiError(503, "AI туслах одоогоор холбогдоогүй байна.");
  // Only the checks' mock server changes this; production always talks to DeepSeek.
  const base = (process.env.DEEPSEEK_BASE_URL?.trim() || "https://api.deepseek.com").replace(/\/+$/, "");
  const subject = topikSubject(body, isGapTask(body.task) && body.promptId ? TOPIK_REFERENCES[body.promptId] ?? null : null);
  const action = creditAction(body), thinking = action === "writing-review";
  const db = getDb(), now = Date.now(), limitKey = `education-topik-writing:${userId}:${tutorDay(now)}`, lease = BigInt(now + 230_000);
  await db.rateLimit.upsert({ where: { key: limitKey }, create: { id: randomUUID(), key: limitKey, count: 0, lastRequest: BigInt(0) }, update: {} });
  return chargeCredits(userId, action, async meter => {
    // Database CAS: one request in flight across workers and a daily cap.
    const reserved = await db.rateLimit.updateMany({ where: { key: limitKey, count: { lt: TOPIK_LIMITS.daily }, lastRequest: { lte: BigInt(now) } }, data: { count: { increment: 1 }, lastRequest: lease } });
    if (!reserved.count) throw new ApiError(429, `Өмнөх хүсэлт боловсруулж байна эсвэл өдрийн ${TOPIK_LIMITS.daily} хүсэлтийн хязгаарт хүрсэн. Кредит хасагдаагүй.`);
    try {
      let response: Response;
      try {
        response = await aiFetch("deepseek", `${base}/chat/completions`, {
          method: "POST", cache: "no-store", redirect: "error", headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
          body: JSON.stringify({
            model: process.env.DEEPSEEK_MODEL || "deepseek-flash", thinking: { type: thinking ? "enabled" : "disabled" }, max_tokens: AI_ACTIONS[action].outputTokens,
            ...(thinking ? {} : { temperature: 0.2 }), response_format: { type: "json_object" }, stream: false,
            messages: body.action === "check" ? topikCheckMessages(subject) : topikReviewMessages(subject),
          }),
          signal: AbortSignal.timeout(thinking ? 200_000 : 90_000),
        });
      } catch (error) {
        const timeout = error instanceof Error && error.name === "TimeoutError";
        throw new ApiError(timeout ? 504 : 503, timeout ? "Үнэлгээний хугацаа хэтэрлээ. Дахин оролдоно уу. Кредит хасагдаагүй." : "AI туслахтай холбогдож чадсангүй. Кредит хасагдаагүй.");
      }
      // Never echo a provider error body: it can carry request or credential details.
      if (!response.ok) throw new ApiError(503, response.status === 429 ? "AI туслах ачаалалтай байна. Түр хүлээгээд дахин оролдоно уу. Кредит хасагдаагүй." : "AI туслах түр ажиллахгүй байна. Дахин оролдоно уу. Кредит хасагдаагүй.");
      let parsed: unknown = null, usage: { prompt_tokens?: number; completion_tokens?: number } = {}, model = "";
      try {
        const data = await response.json();
        meter.add(data.usage); usage = data.usage ?? {}; model = typeof data.model === "string" ? data.model.slice(0, 60) : "";
        const choice = data.choices?.[0];
        if (choice?.finish_reason === "stop" && typeof choice.message?.content === "string" && choice.message.content.length <= 60_000) parsed = JSON.parse(choice.message.content);
      } catch { parsed = null; }
      if (body.action === "check") {
        const fixes = normalizeTopikCheck(parsed, body.answer);
        if (!fixes) throw new ApiError(503, "AI хариу бүрэн ирсэнгүй. Дахин оролдоно уу. Кредит хасагдаагүй.");
        await requireTopikStudio(userId);
        return { fixes };
      }
      const review = normalizeTopikReview(parsed, subject);
      if (!review) throw new ApiError(503, "Үнэлгээний хариу бүрэн ирсэнгүй. Дахин оролдоно уу. Кредит хасагдаагүй.");
      // A timed exam may have started in another tab while the review was written.
      await requireTopikStudio(userId);
      const row = await db.essayReview.create({
        data: {
          userId, kind: "strong", task: "topik-" + body.task, promptId: subject.promptId, title: subject.title, prompt: subject.description, essay: body.answer,
          words: countWords(body.answer), language: body.language, review: review as unknown as Prisma.InputJsonValue, overall: review.score,
          model: model || process.env.DEEPSEEK_MODEL || "deepseek-flash", inputTokens: Number(usage.prompt_tokens) || 0, outputTokens: Number(usage.completion_tokens) || 0,
        },
        select: LIST,
      });
      const saved: SavedTopikReview = { ...summary(row)!, promptId: subject.promptId, answer: body.answer, language: body.language, review };
      return { review: saved };
    } finally {
      await db.rateLimit.updateMany({ where: { key: limitKey, lastRequest: lease }, data: { lastRequest: BigInt(Date.now() + 1000) } });
    }
  });
}
