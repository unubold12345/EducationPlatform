import { attemptAudio } from "@/modules/exams/audio-handlers";
import { realAudioResponse } from "@/modules/exams/audio-response-real";
export const runtime="nodejs";
// IELTS 01–12 attempts on audio revision 4; a separate route keeps these recordings in their own function bundle.
export async function GET(request:Request,{params}:{params:Promise<{id:string}>}) {
  return attemptAudio(request,(await params).id,"real",realAudioResponse);
}
