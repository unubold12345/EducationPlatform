import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { apiFailure, apiUser } from "@/lib/api";
import { recordingResponse } from "@/modules/exams/audio-range";
import { topikTestClip } from "./service";

// The TOPIK Workshop listening recordings (MockExmps/topik-workshop-tests/_source/generate_audio.py) live in assets/topik-tests,
// not public/, so a URL alone opens nothing. Only the `/api/labs/topik-tests/[id]/audio` route imports this, so only
// it bundles that folder (next.config.ts). The file name comes from the test's own clip list (`clipFile`), never
// from the request text.
export async function topikTestAudio(request: Request, id: string) {
  try {
    const user = await apiUser(request);
    const file = await topikTestClip(user.id, id, new URL(request.url).searchParams.get("clip"));
    return recordingResponse(await readFile(path.join(process.cwd(), "assets", "topik-tests", file)), request);
  } catch (error) { return apiFailure(error); }
}
