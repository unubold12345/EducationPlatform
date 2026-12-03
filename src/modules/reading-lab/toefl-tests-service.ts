import "server-only";
import { getDb } from "@/lib/db";
import { KEY_REVISION } from "@/modules/workshops/rekey-state";
import { ApiError } from "@/lib/api";
import type { Prisma } from "@/generated/prisma/client";
import { readingLabEnabled } from "@/lib/local-pilot";
import { requireExamWorkshop } from "@/modules/subscriptions/mock-access";
import {
  applyTestRequest, cardState, findToeflTest, freeToeflTest, publicTestState, readTestRequest, readTestState, toeflReadingTests,
  type PublicTestState, type TestCardState, type ToeflReadingTest, type ToeflTestState,
} from "./toefl-tests";

// The TOEFL Reading Lab tests' progress lives on the account in `ReadingSampleState` (one row per student and test,
// keyed by the test id, `toefl-reading-NN`), the table the IELTS samples use; the IELTS readers skip ids that are not
// IELTS samples, so no migration was needed. Every change is marked here from the built-in key.

const STALE = "Энэ тест өөр цонх эсвэл төхөөрөмж дээр өөрчлөгдсөн байна. Хуудсаа дахин ачаална уу.";
const asJson = (value: unknown) => value as Prisma.InputJsonValue;
const missing = (error: unknown) => (error as { code?: string }).code === "P2025";
const duplicate = (error: unknown) => (error as { code?: string }).code === "P2002";

/** Each test's card state for this student, keyed by test id. */
export async function toeflTestCards(userId: string): Promise<Record<string, TestCardState>> {
  const rows = await getDb().readingSampleState.findMany({
    where: { userId, sampleId: { in: toeflReadingTests.map(test => test.id) } }, select: { sampleId: true, state: true },
  });
  const cards: Record<string, TestCardState> = {};
  for (const row of rows) {
    const test = findToeflTest(row.sampleId);
    if (test) cards[test.id] = cardState(readTestState(test, row.state));
  }
  return cards;
}

/** What the runner page gets: the state, and the server's clock, so the page's timer does not trust the device clock. */
export type ToeflTestReply = { state: PublicTestState; now: number };

/** This student's stored state on one test, for the runner page. */
export async function toeflTestState(userId: string, test: ToeflReadingTest): Promise<ToeflTestReply> {
  const row = await getDb().readingSampleState.findUnique({ where: { userId_sampleId: { userId, sampleId: test.id } }, select: { state: true } });
  return { state: publicTestState(readTestState(test, row?.state)), now: Date.now() };
}

/**
 * Start, save, route, finish, practise the other Module 2 or start again. The first test is open to every account;
 * the others need a plan that opens the TOEFL Workshop. The tests use no AI and, like the IELTS samples, stay open
 * during a timed mock (they share nothing with any mock).
 */
export async function updateToeflTest(userId: string, id: string, body: unknown): Promise<ToeflTestReply> {
  if (!readingLabEnabled()) throw new ApiError(404, "Туршилтын хуудас идэвхгүй байна.");
  const test = findToeflTest(id);
  if (!test) throw new ApiError(404, "Энэ тест олдсонгүй.");
  if (!freeToeflTest(test.id)) await requireExamWorkshop(userId, "toefl", "Энэ Reading тест");
  const request = readTestRequest(body);
  if (!request) throw new ApiError(400, "Хүсэлтийн бүтэц буруу байна.");
  const db = getDb();
  const where = { userId_sampleId: { userId, sampleId: test.id } };
  for (let attempt = 0; attempt < 3; attempt++) {
    const row = await db.readingSampleState.findUnique({ where, select: { state: true, updatedAt: true } });
    const state: ToeflTestState = readTestState(test, row?.state);
    const now = Date.now();
    const outcome = applyTestRequest(test, state, request, now);
    if ("stale" in outcome) throw new ApiError(409, STALE);
    if ("invalid" in outcome) throw new ApiError(400, "Хариулт энэ тестэд хамаарахгүй байна.");
    if (!outcome.changed) return { state: publicTestState(outcome.state), now };
    try {
      if (row) await db.readingSampleState.update({ where: { ...where, updatedAt: row.updatedAt }, data: { state: asJson({ ...outcome.state, keys: KEY_REVISION }) }, select: { updatedAt: true } });
      else await db.readingSampleState.create({ data: { userId, sampleId: test.id, state: asJson({ ...outcome.state, keys: KEY_REVISION }) }, select: { updatedAt: true } });
      return { state: publicTestState(outcome.state), now };
    } catch (error) {
      // Another tab changed or created the row since it was read: read it again.
      if (!missing(error) && !duplicate(error)) throw error;
    }
  }
  throw new ApiError(409, STALE);
}
