import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { apiFailure, apiUser } from "@/lib/api";
import { recordingResponse } from "@/modules/exams/audio-range";
import { jlptTestClip } from "./service";

// The JLPT Workshop listening recordings (MockExmps/jlpt-workshop-tests/_source/generate_audio.py) live in assets/jlpt-tests,
// not public/, so a URL alone opens nothing. Only the `/api/labs/jlpt-tests/[id]/audio` route imports this, so only
// it bundles that folder (next.config.ts). The file name comes from the test's own clip list (`clipFile`), never
// from the request text.
export async function jlptTestAudio(request: Request, id: string) {
  try {
    const user = await apiUser(request);
    const file = await jlptTestClip(user.id, id, new URL(request.url).searchParams.get("clip"));
    return recordingResponse(await readFile(path.join(process.cwd(), "assets", "jlpt-tests", file)), request);
  } catch (error) { return apiFailure(error); }
}
