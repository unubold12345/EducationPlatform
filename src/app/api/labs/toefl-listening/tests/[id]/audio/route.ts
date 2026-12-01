import { listeningTestAudio } from "@/modules/toefl-listening/audio-response";

export const runtime = "nodejs";
type Context = { params: Promise<{ id: string }> };

// One recording of a TOEFL Listening Lab test (`?clip=r-13`), for the signed-in student whose sitting has reached its
// module. A separate route keeps assets/toefl-listening in its own function bundle.
export async function GET(request: Request, context: Context) {
  return listeningTestAudio(request, (await context.params).id);
}
