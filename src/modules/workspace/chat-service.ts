import "server-only";
import { randomUUID } from "node:crypto";
import { getDb } from "@/lib/db";
import { ApiError } from "@/lib/api";
import { ownMock } from "@/modules/exams/service";
import { activeTimedSitting } from "@/modules/exams/active-sitting";
import { makeReport } from "@/modules/exams/engine";
import { hskChoices, hskDescription } from "@/modules/exams/hsk/describe";
import { topikChoices, topikDescription } from "@/modules/exams/topik/describe";
import type { ExamQuestion, ExamState } from "@/modules/exams/types";
import { deepseekChat } from "@/modules/tutor/provider";
import { chargeCredits } from "@/modules/credits/service";
import { AI_ACTIONS } from "@/modules/credits/pricing";
import { tutorDay } from "@/modules/tutor/contracts";
import { chatMessages, chatRefusal, validChatInput, WORKSPACE_AI_DAILY_LIMIT, type ChatInput, type ChatSubject, type ChatTarget, type ReviewContext } from "./chat-contract";
import { chatThreadContext, saveChatTurn } from "./chat-threads";

const LEASE_MS = 90000;
const clip = (text: string | undefined, max: number) => text ? (text.length > max ? text.slice(0, max) + "…" : text) : undefined;

async function ensureNoTimedExam(userId: string) {
  // Workspace AI is closed during any open timed sitting, before and after the provider call.
  if (await activeTimedSitting(userId)) throw new ApiError(403, "Хугацаатай шалгалт нээлттэй байна. Шалгалтаа дуусгасны дараа AI туслахыг ашиглана уу.");
}

function questionIn(state: ExamState, questionId: string): ExamQuestion | undefined {
  for (const stage of state.definition.stages) {
    for (const question of [...stage.questions, ...(stage.variants?.lower ?? []), ...(stage.variants?.higher ?? [])]) if (question.id === questionId) return question;
  }
}
function subjectOf(state: ExamState): ChatSubject {
  const definition = state.definition;
  if (definition.program === "entrance") return `eesh-${definition.subject ?? "math"}`;
  return definition.program;
}

/** Only the server decides what the model sees: the student's own finished attempt, read from its snapshot. */
async function reviewContext(userId: string, target: ChatTarget): Promise<ReviewContext> {
  const row = await ownMock(target.attemptId, userId);
  const state = row.state as unknown as ExamState;
  if (row.status !== "SUBMITTED" || !state.finishedAt) throw new ApiError(403, "AI тайлбарыг шалгалт дууссаны дараа ашиглана уу.");
  const review = makeReport(state).reviews.find(item => item.id === target.questionId);
  if (!review) throw new ApiError(404, "Асуулт олдсонгүй.");
  const options = questionIn(state, review.id)?.options;
  return {
    exam: state.definition.title, subject: subjectOf(state), number: review.number ?? "", domain: review.domain,
    result: review.correct === null ? "pending" : review.correct ? "correct" : review.selected.trim() ? "wrong" : "blank",
    prompt: clip(review.prompt, 4000) ?? "",
    ...(options?.length ? { options: (hskChoices(review) ?? topikChoices(review) ?? options).map(option => clip(option, 400)!) } : {}),
    ...(review.instructions ? { instructions: clip(review.instructions, 2000) } : {}),
    ...(review.context || review.passage ? { material: clip(review.context ?? review.passage, 8000) } : hskDescription(review) ? { material: hskDescription(review) } : topikDescription(review) ? { material: topikDescription(review) } : {}),
    ...(review.transcript ? { transcript: clip(review.transcript, 6000) } : {}),
    savedAnswer: clip(review.selected, 6000) ?? "", referenceAnswer: clip(review.answer, 1000) ?? "", referenceExplanation: clip(review.explanation, 4000) ?? "",
    points: review.points, earned: review.earned,
  };
}

export async function workspaceChatReply(userId: string, body: unknown) {
  if (!validChatInput(body)) throw new ApiError(400, "AI хүсэлтийн бүтэц буруу байна.");
  await ensureNoTimedExam(userId);
  const review = "target" in body ? await reviewContext(userId, body.target) : undefined;
  // A chat continues the student's own thread on the account: its earlier turns are read here, never sent by the browser.
  const stored = "target" in body ? null : await chatThreadContext(userId, body);
  // The same message again after a lost response gets the answer already saved, without a second provider call or charge.
  if (stored?.replay) return stored.replay;
  if (!process.env.DEEPSEEK_API_KEY?.trim()) throw new ApiError(503, "AI туслах одоогоор холбогдоогүй байна.");
  const input: ChatInput = "target" in body ? body
    : { mode: body.mode, subject: body.subject, language: body.language, message: body.message, history: stored?.history ?? [], ...(body.images?.length ? { images: body.images } : {}) };
  const db = getDb(), now = Date.now();
  const key = `education-workspace-ai:${userId}:${tutorDay(now)}`;
  const action = review ? "review-coach" : "chat";
  // Credits are held first and refunded if the daily budget, the provider or the exam check fails.
  // Each attached image adds its DeepSeek input cost to this reply's price.
  return chargeCredits(userId, action, async meter => {
    await db.rateLimit.upsert({ where: { key }, create: { id: randomUUID(), key, count: 0, lastRequest: BigInt(0) }, update: {} });
    // Database compare-and-set: a daily budget and one request in flight, across every server instance.
    const reserved = await db.rateLimit.updateMany({ where: { key, count: { lt: WORKSPACE_AI_DAILY_LIMIT }, lastRequest: { lte: BigInt(now) } }, data: { count: { increment: 1 }, lastRequest: BigInt(now + LEASE_MS) } });
    // One sentence used to cover a request in flight, the pause after a reply and the day's limit, so a second message
    // sent a moment too early read as "the day is used up".
    if (!reserved.count) throw new ApiError(429, chatRefusal((await db.rateLimit.findUnique({ where: { key }, select: { count: true } }))?.count ?? 0));
    try {
      const message = await deepseekChat(chatMessages(input, review), AI_ACTIONS[action].outputTokens, meter);
      // Another tab may have started a timed exam while the provider was answering.
      await ensureNoTimedExam(userId);
      if ("target" in body) return { message, provider: "DeepSeek" as const };
      // The question and its answer are saved only now, once the reply has arrived; if saving fails, the credits
      // are refunded like any other failure, and a retry finds no half-saved turn.
      return { message, provider: "DeepSeek" as const, ...await saveChatTurn(userId, body, message) };
    } finally {
      await db.rateLimit.update({ where: { key }, data: { lastRequest: BigInt(Date.now() + 3000) } });
    }
  }, { images: body.images?.length ?? 0 });
}
