import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ApiError, apiFailure, apiUser } from "@/lib/api";
import { recordingResponse } from "@/modules/exams/audio-range";
import { requireExamWorkshop } from "@/modules/subscriptions/mock-access";
import { listeningDrills } from "./drill-data";
import { FREE_LISTENING_TEST } from "./drills";

// The Listening Lab recordings (one per part, cut by scripts/build/build-listening-lab.mjs) live in assets/listening-lab, not
// public/, so a URL alone opens nothing (owner 2026-11-23). Same rule as the page: Test 1 plays for everyone, Tests 2–10 only for a
// signed-in account whose plan opens the IELTS Workshop. Only the `/listening-lab/[file]` route imports this, so only it
// bundles that folder. The exact id allowlist keeps the URL out of filesystem paths.
export async function listeningLabAudio(request: Request, file: string) {
  try {
    const drill = listeningDrills.find(item => item.id + ".mp3" === file);
    if (!drill) throw new ApiError(404, "Бичлэг олдсонгүй.");
    if (drill.test !== FREE_LISTENING_TEST) await requireExamWorkshop((await apiUser(request)).id, "ielts", `Listening Test ${drill.test}`);
    return recordingResponse(await readFile(path.join(process.cwd(), "assets", "listening-lab", drill.id + ".mp3")), request);
  } catch (error) { return apiFailure(error); }
}
