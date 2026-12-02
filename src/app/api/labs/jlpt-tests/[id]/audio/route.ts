import { jlptTestAudio } from "@/modules/jlpt-tests/audio-response";

export const runtime = "nodejs";
type Context = { params: Promise<{ id: string }> };

// One recording of a JLPT Workshop listening test (`?clip=q07`), for the signed-in student who has started it.
// A separate route keeps assets/jlpt-tests in its own function bundle.
export async function GET(request: Request, context: Context) {
  return jlptTestAudio(request, (await context.params).id);
}
