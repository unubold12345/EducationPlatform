import { practiceAudio } from "@/modules/exams/audio-handlers";
import { realAudioResponse } from "@/modules/exams/audio-response-real";
export const runtime="nodejs";
// IELTS 01–12 practice on audio revision 4; a separate route keeps these recordings in their own function bundle.
export async function GET(request:Request,{params}:{params:Promise<{slug:string}>}){
  return practiceAudio(request,(await params).slug,"real",realAudioResponse);
}
