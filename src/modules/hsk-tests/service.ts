import "server-only";
import { getDb } from "@/lib/db";
import { ApiError } from "@/lib/api";
import type { Prisma } from "@/generated/prisma/client";
import { activeTimedSitting } from "@/modules/exams/active-sitting";
import { hasLanguageStudy, languageStudyPlans } from "@/modules/language-decks/service";
import {
  applyTestRequest, cardState, clipFile, findHskTest, hskTests, readTestRequest, readTestState, recordingsOpen, reviewOf, testMinutes, testQuestionCount, testSlug, testsOf,
  type HskTest, type HskTestState, type ScriptLine, type TestCardState, type TestSkill,
} from "./tests";
import type { HskTestCard } from "./test-list";

// The HSK Workshop tests' progress lives on the account in `ReadingSampleState` (one row per student and test, keyed
// by the test id, `hsk-reading-1-01` / `hsk-listening-2-03`), the table the Reading Lab's samples, the TOEFL Lab tests
// and the other language's Workshop tests use: its readers look rows up by their own ids, so no migration was needed.
// Every change is marked here from the built-in key. Like the rest of the HSK Workshop the tests need the HSK plan
// and are closed while a timed mock is open (page, API and recordings each check).

const STALE = "Энэ тест өөр цонх эсвэл төхөөрөмж дээр өөрчлөгдсөн байна. Хуудсаа дахин ачаална уу.";
const asJson = (value: unknown) => value as Prisma.InputJsonValue;
const missing = (error: unknown) => (error as { code?: string }).code === "P2025";
const duplicate = (error: unknown) => (error as { code?: string }).code === "P2002";

/** Each test's card state for this student, keyed by test id. */
export async function hskTestCards(userId: string): Promise<Record<string, TestCardState>> {
  const rows = await getDb().readingSampleState.findMany({
    where: { userId, sampleId: { in: hskTests.map(test => test.id) } }, select: { sampleId: true, state: true },
  });
  const cards: Record<string, TestCardState> = {};
  for (const row of rows) {
    const test = findHskTest(row.sampleId);
    if (test) cards[test.id] = cardState(readTestState(test, row.state));
  }
  return cards;
}

/**
 * What the runner page gets: the state, the server's clock (so the page's timer does not trust the device clock) and,
 * once the test is marked, the scripts of its recordings.
 */
export type HskTestReply = { state: HskTestState; now: number; review: Record<string, ScriptLine[]> };
const reply = (test: HskTest, state: HskTestState, now: number): HskTestReply => ({ state, now, review: reviewOf(test, state) });

async function requireTest(userId: string, id: string) {
  const test = findHskTest(id);
  if (!test) throw new ApiError(404, "Энэ тест олдсонгүй.");
  if (!await hasLanguageStudy(userId, "hsk")) throw new ApiError(403, `Энэ тест ${languageStudyPlans("hsk").join(", ")} багцад багтана.`);
  // 403, not 409: the page reads a 409 as "changed in another tab".
  if (await activeTimedSitting(userId)) throw new ApiError(403, "Цагтай шалгалт явагдаж байхад Workshop-ын тест нээгдэхгүй.");
  return test;
}

/** This student's stored state on one test, for the runner page (the page has checked the plan and the sitting). */
export async function hskTestState(userId: string, test: HskTest): Promise<HskTestReply> {
  const row = await getDb().readingSampleState.findUnique({ where: { userId_sampleId: { userId, sampleId: test.id } }, select: { state: true } });
  return reply(test, readTestState(test, row?.state), Date.now());
}

/** Start, save, finish (marked here) or start again. No AI, no credits. */
export async function updateHskTest(userId: string, id: string, body: unknown): Promise<HskTestReply> {
  const test = await requireTest(userId, id);
  const request = readTestRequest(body);
  if (!request) throw new ApiError(400, "Хүсэлтийн бүтэц буруу байна.");
  const db = getDb();
  const where = { userId_sampleId: { userId, sampleId: test.id } };
  for (let attempt = 0; attempt < 3; attempt++) {
    const row = await db.readingSampleState.findUnique({ where, select: { state: true, updatedAt: true } });
    const state = readTestState(test, row?.state);
    const now = Date.now();
    const outcome = applyTestRequest(test, state, request, now);
    if ("stale" in outcome) throw new ApiError(409, STALE);
    if ("invalid" in outcome) throw new ApiError(400, "Хариулт энэ тестэд хамаарахгүй байна.");
    if (!outcome.changed) return reply(test, outcome.state, now);
    try {
      if (row) await db.readingSampleState.update({ where: { ...where, updatedAt: row.updatedAt }, data: { state: asJson(outcome.state) }, select: { updatedAt: true } });
      else await db.readingSampleState.create({ data: { userId, sampleId: test.id, state: asJson(outcome.state) }, select: { updatedAt: true } });
      return reply(test, outcome.state, now);
    } catch (error) {
      // Another tab changed or created the row since it was read: read it again.
      if (!missing(error) && !duplicate(error)) throw error;
    }
  }
  throw new ApiError(409, STALE);
}

/** The file name of a recording this student may hear now: a clip of this listening test, once the test has started. */
export async function hskTestClip(userId: string, id: string, clip: string | null): Promise<string> {
  const test = await requireTest(userId, id);
  const file = clipFile(test, clip);
  if (!file) throw new ApiError(404, "Бичлэг олдсонгүй.");
  const row = await getDb().readingSampleState.findUnique({ where: { userId_sampleId: { userId, sampleId: test.id } }, select: { state: true } });
  if (!recordingsOpen(readTestState(test, row?.state))) throw new ApiError(403, "Энэ бичлэг одоогоор нээгдээгүй байна.");
  return file;
}

/** The cards of one skill's tests for the workshop page, HSK 1 before HSK 2, with this student's progress. */
export async function hskTestCardList(userId: string, skill: TestSkill): Promise<HskTestCard[]> {
  const cards = await hskTestCards(userId);
  return testsOf(skill).map(test => ({
    id: test.id, slug: testSlug(test), level: test.level, number: test.number, summary: test.summary,
    questions: testQuestionCount(test), minutes: testMinutes(test), state: cards[test.id] ?? null,
  }));
}
