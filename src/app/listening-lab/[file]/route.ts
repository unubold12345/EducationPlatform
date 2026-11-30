import { listeningLabAudio } from "@/modules/listening-lab/audio-response";
export const runtime="nodejs";
// The Listening Lab recordings, checked on the server (Tests 2–10 need the IELTS Workshop plan). The URL is
// `/listening-lab/<id>.mp3` (`test-T-part-P`), which the web player and the mobile app (with its session cookie) use.
export async function GET(request:Request,{params}:{params:Promise<{file:string}>}){
  return listeningLabAudio(request,(await params).file);
}
