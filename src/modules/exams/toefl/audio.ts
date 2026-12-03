import "server-only";
// TOEFL recordings are one clip per item, not part tracks, so they have their own handlers beside audio-handlers.ts.
// This module reads no files; the `/audio/toefl` routes pass the reader for assets/toefl-audio.
import { ApiError, apiFailure, apiUser } from "@/lib/api";
import { accessMock, ownMock } from "@/modules/exams/service";
import { authorizePracticeAudio } from "@/modules/exam-practice/service";
import type { ExamState } from "@/modules/exams/types";
import { isToeflSlug, toeflClips, toeflPlayingEntry, toeflSnapshotFile } from "./catalog";

const notFound = () => new ApiError(404, "Бичлэг олдсонгүй.");
type Respond = (filename: string, request: Request) => Promise<Response>;
/** The file name of an allowlisted clip of this form, or undefined: no request text reaches a path. */
function clipFile(slug: string, clip: string | null) {
  return clip && isToeflSlug(slug) && toeflClips(slug).includes(clip) ? `${slug}-${clip}.mp3` : undefined;
}

/** A timed sitting's clip: only the one playing now on the route the attempt took, until the attempt is finished; then any clip of the form. */
export async function toeflAttemptAudio(request: Request, id: string, respond: Respond) {
  try {
    const user = await apiUser(request); const attempt = await accessMock(id, user.id);
    const clip = new URL(request.url).searchParams.get("clip");
    if (attempt.program !== "toefl" || !clip || !isToeflSlug(attempt.slug)) throw notFound();
    // The sitting's own schedule and recordings: a sitting started before a re-recording keeps the clips its question
    // windows were built with (catalog.ts, timeline-legacy.json; review finding 04, 2026-12-03).
    let filename: string | undefined;
    if (!attempt.finishedAt) {
      const stage = attempt.stage;
      const elapsed = (Date.parse(attempt.serverNow) - Date.parse(attempt.stageStartedAt)) / 1000;
      const playing = stage ? toeflPlayingEntry(attempt.slug, stage.id, stage.questions, elapsed, stage.seconds) : undefined;
      if (!playing || playing.clip !== clip) throw new ApiError(403, "Зөвхөн одоо тоглож буй бичлэгийг нээж болно.");
      filename = playing.file ?? clipFile(attempt.slug, clip);
    } else {
      const { definition } = (await ownMock(id, user.id)).state as unknown as ExamState;
      filename = toeflSnapshotFile(attempt.slug, definition.stages as unknown as Parameters<typeof toeflSnapshotFile>[1], clip) ?? clipFile(attempt.slug, clip);
    }
    if (!filename) throw notFound();
    return await respond(filename, request);
  } catch (error) { return apiFailure(error); }
}

/** Practice mode's clip: any clip of the form, replayable, after the practice entitlement check. */
export async function toeflPracticeAudio(request: Request, slug: string, respond: Respond) {
  try {
    const user = await apiUser(request);
    await authorizePracticeAudio(user.id, slug);
    const filename = clipFile(slug, new URL(request.url).searchParams.get("clip"));
    if (!filename) throw notFound();
    return await respond(filename, request);
  } catch (error) { return apiFailure(error); }
}
