import { topikTestAudio } from "@/modules/topik-tests/audio-response";

export const runtime = "nodejs";
type Context = { params: Promise<{ id: string }> };

// One recording of an TOPIK Workshop listening test (`?clip=q07`), for the signed-in student who has started it.
// A separate route keeps assets/topik-tests in its own function bundle.
export async function GET(request: Request, context: Context) {
  return topikTestAudio(request, (await context.params).id);
}
