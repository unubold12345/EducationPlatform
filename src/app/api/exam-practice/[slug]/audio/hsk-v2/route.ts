import { practiceAudio } from "@/modules/exams/audio-handlers";
import { hskV2AudioResponse } from "@/modules/exams/audio-response-hsk-v2";
export const runtime="nodejs";
// HSK audio revision 2 (CosyVoice); a separate route keeps these recordings in their own function bundle.
export async function GET(request:Request,{params}:{params:Promise<{slug:string}>}){
  return practiceAudio(request,(await params).slug,"hsk-v2",hskV2AudioResponse);
}
