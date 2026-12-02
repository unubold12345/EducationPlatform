import { hskTestAudio } from "@/modules/hsk-tests/audio-response";

export const runtime = "nodejs";
type Context = { params: Promise<{ id: string }> };

// One recording of an HSK Workshop listening test (`?clip=q07`), for the signed-in student who has started it.
// A separate route keeps assets/hsk-tests in its own function bundle.
export async function GET(request: Request, context: Context) {
  return hskTestAudio(request, (await context.params).id);
}
