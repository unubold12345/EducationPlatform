import "server-only";
import { randomUUID } from "node:crypto";
import { getDb } from "@/lib/db";
import { ApiError } from "@/lib/api";
import { aiRefusal } from "@/lib/ai-refusal";
import { Prisma } from "@/generated/prisma/client";
import { getExam } from "@/modules/content/published";
import { activeTimedSitting, sittingOnMock } from "@/modules/exams/active-sitting";
import { practiceDuringMockAllowed } from "@/lib/local-pilot";
import { mayUseMock } from "@/modules/subscriptions/mock-access";
import { deepseekChat } from "@/modules/tutor/provider";
import { chargeCredits } from "@/modules/credits/service";
import { AI_ACTIONS } from "@/modules/credits/pricing";
import { tutorDay } from "@/modules/tutor/contracts";
import { PRACTICE_AI_DAILY_LIMIT, practiceMessages, validAssistantInput } from "./assistant-contract";
import { applyPracticeCheck, applyPracticeEdit, currentProgress, mockPractice, practiceStats, validPracticeCheck, validPracticeEdit, type PracticeSource } from "./form";
import type { PracticeProgress, PracticeResult, PracticeView } from "./types";

export class TimedSittingOpen extends ApiError {
  constructor(public href: string, message = "Та энэ шалгалтыг одоо хугацаатай өгч байна. Шалгалтаа дуусгасны дараа дадлага нээгдэнэ.") { super(403, message); }
}
const AI_CLOSED = "Хугацаатай шалгалт нээлттэй байна. Шалгалтаа дуусгасны дараа AI туслахыг ашиглана уу.";
const json = (value: unknown): Prisma.InputJsonValue => JSON.parse(JSON.stringify(value));

async function sourceFor(slug: string): Promise<PracticeSource | null> {
  const definition = await getExam(slug);
  return definition ? mockPractice(definition) : null;
}
export async function practiceAllowed(userId: string, slug: string) {
  const definition = await getExam(slug);
  if (!definition) return false;
  // Free, bought, an unlimited plan, or picked this Гадаад хэл plan month (mock-access.ts).
  return mayUseMock(userId, slug, definition.program);
}
// Entitlement and the open-sitting block are checked on every read, save, check and audio request. Practice and the
// Workshop pages built on it stay open during a timed sitting (owner 2026-12-15); only the mock being sat is refused,
// so its questions cannot be checked for their key beside the clock. AI help has the stricter `requirePracticeAi`.
export async function requirePractice(userId: string, slug: string): Promise<PracticeSource> {
  const source = await sourceFor(slug);
  if (!source) throw new ApiError(404, "Шалгалт олдсонгүй.");
  if (!await practiceAllowed(userId, slug)) throw new ApiError(402, "Энэ шалгалтын эрх, сарын багц эсвэл энэ сарын сонголт шаардлагатай.");
  // A local developer can switch this block off (DEV_PRACTICE_DURING_MOCK); a hosted server never can.
  const sitting = practiceDuringMockAllowed() ? null : await sittingOnMock(userId, slug);
  if (sitting) throw new TimedSittingOpen(sitting.href);
  return source;
}
/** Throws while any timed sitting is open: AI help is closed during a sitting, on every exam. */
export async function requireNoSittingForAi(userId: string) {
  const sitting = practiceDuringMockAllowed() ? null : await activeTimedSitting(userId);
  if (sitting) throw new TimedSittingOpen(sitting.href, AI_CLOSED);
}
/** `requirePractice` for an AI request (assistant, examiner, essay review): closed during any open timed sitting. */
export async function requirePracticeAi(userId: string, slug: string): Promise<PracticeSource> {
  const source = await requirePractice(userId, slug);
  await requireNoSittingForAi(userId);
  return source;
}

type Row = { responses: unknown; flags: unknown; results: unknown };
const progressOf = (row: Row | null): PracticeProgress => ({
  responses: (row?.responses ?? {}) as Record<string, string>,
  flags: (row?.flags ?? []) as string[],
  results: (row?.results ?? {}) as Record<string, PracticeResult>,
});
function viewOf(source: PracticeSource, saved: PracticeProgress): PracticeView {
  const progress = currentProgress(source, saved);
  const known = new Set(source.form.questions.map(question => question.id));
  const reveals = Object.fromEntries(Object.entries(progress.results).filter(([id]) => known.has(id)).map(([id, result]) => [id, source.reveal(id, result)]));
  return { form: source.form, responses: progress.responses, flags: progress.flags, reveals };
}
// Compare-and-set on the revision, so two tabs saving different questions cannot lose each other's work.
async function changeProgress(userId: string, slug: string, source: PracticeSource, change: (progress: PracticeProgress) => PracticeProgress) {
  const db = getDb();
  for (let tries = 0; tries < 4; tries++) {
    try {
      const row = await db.practiceSession.upsert({ where: { userId_slug: { userId, slug } }, create: { id: randomUUID(), userId, slug }, update: {} });
      const next = change(currentProgress(source, progressOf(row)));
      const saved = await db.practiceSession.updateMany({ where: { id: row.id, revision: row.revision }, data: { responses: json(next.responses), flags: json(next.flags), results: json(next.results), revision: { increment: 1 } } });
      if (saved.count === 1) return next;
    } catch (error) {
      if (!(error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002")) throw error;
    }
  }
  throw new ApiError(409, "Хадгалж чадсангүй. Дахин оролдоно уу.");
}

export async function practiceView(userId: string, slug: string) {
  const source = await requirePractice(userId, slug);
  const row = await getDb().practiceSession.findUnique({ where: { userId_slug: { userId, slug } } });
  return viewOf(source, progressOf(row));
}
export async function savePractice(userId: string, slug: string, input: unknown) {
  const source = await requirePractice(userId, slug);
  if (!validPracticeEdit(source.form, input)) throw new ApiError(400, "Хариултын бүтэц буруу.");
  await changeProgress(userId, slug, source, progress => applyPracticeEdit(source.form, progress, input));
  return { saved: true };
}
export async function checkPractice(userId: string, slug: string, input: unknown) {
  const source = await requirePractice(userId, slug);
  if (!validPracticeCheck(source.form, input)) throw new ApiError(400, "Хариултын бүтэц буруу.");
  const next = await changeProgress(userId, slug, source, progress => applyPracticeCheck(source, progress, input.questionId, input.response));
  return { reveal: source.reveal(input.questionId, next.results[input.questionId]) };
}
/** The saved responses of this student's practice on one exam (empty before the first save). */
export async function practiceResponses(userId: string, slug: string) {
  return progressOf(await getDb().practiceSession.findUnique({ where: { userId_slug: { userId, slug } } })).responses;
}
export async function resetPractice(userId: string, slug: string) {
  await requirePractice(userId, slug);
  await getDb().practiceSession.deleteMany({ where: { userId, slug } });
  return { reset: true };
}
/** Throws unless this student may hear this exam's practice audio right now. */
export async function authorizePracticeAudio(userId: string, slug: string) {
  return (await requirePractice(userId, slug)).audioRevision??1;
}
export async function practiceSummaries(userId: string) {
  const rows = await getDb().practiceSession.findMany({ where: { userId }, orderBy: { updatedAt: "desc" }, take: 20, select: { slug: true, responses: true, results: true, updatedAt: true } });
  const items = await Promise.all(rows.map(async row => {
    const source = await sourceFor(row.slug);
    return source ? { slug: row.slug, title: source.form.title, updatedAt: row.updatedAt, ...practiceStats(source.form, currentProgress(source, progressOf({ responses: row.responses, flags: [], results: row.results })).results) } : null;
  }));
  return items.filter(item => item !== null);
}

const ASSISTANT_LEASE_MS = 90000;
export async function practiceAssistantReply(userId: string, slug: string, body: unknown) {
  if (!validAssistantInput(body)) throw new ApiError(400, "AI хүсэлтийн бүтэц буруу байна.");
  const source = await requirePracticeAi(userId, slug);
  if (!source.form.questions.some(question => question.id === body.questionId)) throw new ApiError(404, "Даалгавар олдсонгүй.");
  if (!process.env.DEEPSEEK_API_KEY?.trim()) throw new ApiError(503, "AI туслах одоогоор холбогдоогүй байна.");
  const db = getDb(), now = Date.now();
  const row = await db.practiceSession.findUnique({ where: { userId_slug: { userId, slug } } });
  const progress = currentProgress(source, progressOf(row));
  const result = progress.results[body.questionId];
  const reveal = result ? source.reveal(body.questionId, result) : null;
  const material = source.material(body.questionId);
  // Only the server decides what the model may see: no key or transcript before the student has checked.
  const context = {
    title: source.form.title, subject: source.form.subject, checked: Boolean(result), selected: progress.responses[body.questionId] ?? "",
    ...(reveal ? { answer: reveal.answer, explanation: reveal.explanation } : {}),
    material: { ...material, ...(reveal?.transcript ? { transcript: reveal.transcript } : {}) },
  };
  const key = `education-practice-ai:${userId}:${tutorDay(now)}`;
  // Credits are held first and refunded if the daily budget, the provider or the sitting check fails.
  return chargeCredits(userId, "practice-assistant", async meter => {
    await db.rateLimit.upsert({ where: { key }, create: { id: randomUUID(), key, count: 0, lastRequest: BigInt(0) }, update: {} });
    // Database compare-and-set: a daily budget and one request in flight, across every server instance.
    const reserved = await db.rateLimit.updateMany({ where: { key, count: { lt: PRACTICE_AI_DAILY_LIMIT }, lastRequest: { lte: BigInt(now) } }, data: { count: { increment: 1 }, lastRequest: BigInt(now + ASSISTANT_LEASE_MS) } });
    if (!reserved.count) throw new ApiError(429, aiRefusal((await db.rateLimit.findUnique({ where: { key }, select: { count: true } }))?.count ?? 0, PRACTICE_AI_DAILY_LIMIT));
    try {
      const message = await deepseekChat(practiceMessages(body, context), AI_ACTIONS["practice-assistant"].outputTokens, meter);
      // Another tab may have started a timed exam while the provider was answering.
      await requireNoSittingForAi(userId);
      return { message, provider: "DeepSeek" };
    } finally {
      await db.rateLimit.update({ where: { key }, data: { lastRequest: BigInt(Date.now() + 3000) } });
    }
  }, { images: body.images?.length ?? 0 });
}
