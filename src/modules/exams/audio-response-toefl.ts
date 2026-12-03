import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { recordingResponse } from "./audio-range";

// Serves one allowlisted TOEFL recording from assets/toefl-audio (scripts/build/build-toefl-mocks.mjs copies the pack's MP3s).
// Only the `/audio/toefl` routes import this, so only they bundle that folder. A content-addressed name
// (`<slug>-<clip>.<sha8>.mp3`, from timeline-legacy.json) is an earlier release's recording in assets/toefl-audio-legacy,
// which only the attempt route bundles: practice always plays the current set.
const LEGACY = /^toefl-\d\d-[a-z0-9-]+\.[0-9a-f]{8}\.mp3$/;
export async function toeflAudioResponse(filename: string, request: Request) {
  const folder = LEGACY.test(filename) ? "toefl-audio-legacy" : "toefl-audio";
  return recordingResponse(await readFile(path.join(process.cwd(), "assets", folder, filename)), request);
}
