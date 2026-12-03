import "server-only";
import { getDb } from "@/lib/db";
import { KEY_REVISION } from "@/modules/workshops/rekey-state";
import { ApiError } from "@/lib/api";
import type { Prisma } from "@/generated/prisma/client";
import { listeningLabEnabled } from "@/lib/local-pilot";
import { requireExamWorkshop } from "@/modules/subscriptions/mock-access";
import {
  applyTestRequest, cardState, clipFile, findListeningTest, freeListeningTest, openModules, publicTestState, readTestRequest, readTestState, reviewOf, toeflListeningTests,
  type ListeningTestState, type PublicTestState, type TaskReview, type TestCardState, type ToeflListeningTest,
} from "./tests";

// The TOEFL Listening Lab tests' progress lives on the account in `ReadingSampleState` (one row per student and test,
// keyed by the test id, `toefl-listening-NN`), the table the Reading Lab's samples and TOEFL Reading tests use: its
// readers look rows up by their own ids, so no migration was needed. Every change is marked here from the built-in key.

const STALE = "Энэ тест өөр цонх эсвэл төхөөрөмж дээр өөрчлөгдсөн байна. Хуудсаа дахин ачаална уу.";
const asJson = (value: unknown) => value as Prisma.InputJsonValue;
const missing = (error: unknown) => (error as { code?: string }).code === "P2025";
const duplicate = (error: unknown) => (error as { code?: string }).code === "P2002";

/** Each test's card state for this student, keyed by test id. */
export async function listeningTestCards(userId: string): Promise<Record<string, TestCardState>> {
  const rows = await getDb().readingSampleState.findMany({
    where: { userId, sampleId: { in: toeflListeningTests.map(test => test.id) } }, select: { sampleId: true, state: true },
  });
  const cards: Record<string, TestCardState> = {};
  for (const row of rows) {
    const test = findListeningTest(row.sampleId);
    if (test) cards[test.id] = cardState(readTestState(test, row.state));
  }
  return cards;
}

/**
 * What the runner page gets: the state, the server's clock (so the page's timer does not trust the device clock) and
 * the scripts of the modules that are already marked (none before the test is finished).
 */
export type ListeningTestReply = { state: PublicTestState; now: number; review: Record<string, TaskReview> };
const reply = (test: ToeflListeningTest, state: ListeningTestState, now: number): ListeningTestReply => ({ state: publicTestState(state), now, review: reviewOf(test, state) });

async function requireTest(userId: string, id: string) {
  if (!listeningLabEnabled()) throw new ApiError(404, "Туршилтын хуудас идэвхгүй байна.");
  const test = findListeningTest(id);
  if (!test) throw new ApiError(404, "Энэ тест олдсонгүй.");
  if (!freeListeningTest(test.id)) await requireExamWorkshop(userId, "toefl", "Энэ Listening тест");
  return test;
}

/** This student's stored state on one test, for the runner page. */
export async function listeningTestState(userId: string, test: ToeflListeningTest): Promise<ListeningTestReply> {
  const row = await getDb().readingSampleState.findUnique({ where: { userId_sampleId: { userId, sampleId: test.id } }, select: { state: true } });
  return reply(test, readTestState(test, row?.state), Date.now());
}

/**
 * Start, save, route, finish, practise the other Module 2 or start again. The first test is open to every account;
 * the others need a plan that opens the TOEFL Workshop. The tests use no AI and, like the Reading Lab's tests, stay
 * open during a timed mock (they share nothing with any mock).
 */
export async function updateListeningTest(userId: string, id: string, body: unknown): Promise<ListeningTestReply> {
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
      if (row) await db.readingSampleState.update({ where: { ...where, updatedAt: row.updatedAt }, data: { state: asJson({ ...outcome.state, keys: KEY_REVISION }) }, select: { updatedAt: true } });
      else await db.readingSampleState.create({ data: { userId, sampleId: test.id, state: asJson({ ...outcome.state, keys: KEY_REVISION }) }, select: { updatedAt: true } });
      return reply(test, outcome.state, now);
    } catch (error) {
      // Another tab changed or created the row since it was read: read it again.
      if (!missing(error) && !duplicate(error)) throw error;
    }
  }
  throw new ApiError(409, STALE);
}

/**
 * The file name of a recording this student may hear now: a clip of this test, in a module the sitting has reached
 * (none before the start; the routed Module 2 only after Module 1 is sent; the other Module 2 after the test).
 */
export async function listeningTestClip(userId: string, id: string, clip: string | null): Promise<string> {
  const test = await requireTest(userId, id);
  const found = clipFile(test, clip);
  if (!found) throw new ApiError(404, "Бичлэг олдсонгүй.");
  const row = await getDb().readingSampleState.findUnique({ where: { userId_sampleId: { userId, sampleId: test.id } }, select: { state: true } });
  if (!openModules(readTestState(test, row?.state)).includes(found.module)) throw new ApiError(403, "Энэ бичлэг одоогоор нээгдээгүй байна.");
  return found.file;
}
