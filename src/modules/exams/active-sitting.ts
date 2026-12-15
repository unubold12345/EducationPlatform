import "server-only";
import { getDb } from "@/lib/db";
import { ApiError } from "@/lib/api";
import { accessMock } from "./service";
import { MockAccessRequired } from "./payments";

// The one definition of "this student is sitting a timed exam right now". AI help stays closed during any sitting.
// The Workshop and practice stay open (owner 2026-12-15), except the questions of the mock being sat: pass its `slug`
// (or use `sittingOnMock`) to ask about that mock alone. Reading a mock settles deadlines that passed while it was
// closed, so an abandoned sitting does not block the student forever.
export type OpenSitting = { href: string; slug: string };
export async function activeTimedSitting(userId: string, slug?: string): Promise<OpenSitting | null> {
  const db = getDb();
  const mocks = await db.mockAttempt.findMany({ where: { userId, status: "IN_PROGRESS", ...(slug === undefined ? {} : { slug }) }, select: { id: true, slug: true } });
  for (const { id, slug: sat } of mocks) {
    const href = "/exams/attempts/" + id;
    try {
      const attempt = await accessMock(id, userId);
      if (!attempt.finishedAt) return { href, slug: sat };
    } catch (error) {
      if (error instanceof MockAccessRequired) continue;
      // Another tab is saving that sitting, so it is certainly still open.
      if (error instanceof ApiError && error.status === 409) return { href, slug: sat };
      throw error;
    }
  }
  return null;
}
/** The open timed sitting of this one mock, if the student is sitting it now: its own questions and key stay closed. */
export const sittingOnMock = (userId: string, slug: string) => activeTimedSitting(userId, slug);
