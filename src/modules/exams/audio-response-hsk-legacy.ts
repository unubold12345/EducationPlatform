import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { recordingResponse } from "./audio-range";

// Serves one allowlisted recording of an HSK 2.0 paper from assets/hsk-audio-legacy (the files HSK 1–2 Mocks 01–03 used
// before the HSK 3.0 papers took their names on 2026-11-20). Only the `/audio/hsk-legacy` route imports this.
export async function hskLegacyAudioResponse(filename: string, request: Request) {
  return recordingResponse(await readFile(path.join(process.cwd(), "assets", "hsk-audio-legacy", filename)), request);
}
