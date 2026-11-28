import { listeningLabAudio } from "@/modules/listening-lab/audio-response";
export const runtime="nodejs";
// The Listening Lab recordings, checked on the server (Tests 2–5 need the IELTS Workshop plan). The URL is the one the
// files had in public/, `/listening-lab/<id>.mp3`, which the web player and the mobile app (with its session cookie) use.
export async function GET(request:Request,{params}:{params:Promise<{file:string}>}){
  return listeningLabAudio(request,(await params).file);
}
