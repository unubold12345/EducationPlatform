import { apiFailure, apiUser, checkOrigin, privateJson, readJson } from "@/lib/api";
import { updateJlptTest } from "@/modules/jlpt-tests/service";

type Context = { params: Promise<{ id: string }> };

// A signed-in student's progress on one of the JLPT Workshop tests: start, save, finish (marked on the server) or
// start again. The service checks the JLPT plan and that no timed mock is open.
export async function PATCH(request: Request, context: Context) {
  try {
    checkOrigin(request);
    const user = await apiUser(request);
    const { id } = await context.params;
    return privateJson(await updateJlptTest(user.id, id, await readJson(request, 16_384)));
  } catch (error) {
    return apiFailure(error);
  }
}
