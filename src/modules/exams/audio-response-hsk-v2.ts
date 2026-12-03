import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { recordingResponse } from "./audio-range";

// Serves one allowlisted HSK 1 or HSK 2 recording of audio revision 2 from assets/hsk-audio-v2
// (scripts/audio/generate-hsk-audio-v2.py, CosyVoice). Only the `/audio/hsk-v2` routes import this, so only they bundle that folder.
export async function hskV2AudioResponse(filename: string, request: Request) {
  return recordingResponse(await readFile(path.join(process.cwd(), "assets", "hsk-audio-v2", filename)), request);
}
