import { attemptAudio } from "@/modules/exams/audio-handlers";
import { hskLegacyAudioResponse } from "@/modules/exams/audio-response-hsk-legacy";
export const runtime="nodejs";
// Sittings of the HSK 2.0 papers (HSK 1–2 Mocks 01–03 before 2026-11-20) only: their own recordings, in their own bundle.
// Practice always runs on the current paper, so there is no practice route for this set.
export async function GET(request:Request,{params}:{params:Promise<{id:string}>}) {
  return attemptAudio(request,(await params).id,"hsk-legacy",hskLegacyAudioResponse);
}
