import { apiFailure, apiUser, checkOrigin, privateJson, readJson } from "@/lib/api";
import { updateHskTest } from "@/modules/hsk-tests/service";

type Context = { params: Promise<{ id: string }> };

// A signed-in student's progress on one of the HSK Workshop tests: start, save, finish (marked on the server) or
// start again. The service checks the HSK plan and that no timed mock is open.
export async function PATCH(request: Request, context: Context) {
  try {
    checkOrigin(request);
    const user = await apiUser(request);
    const { id } = await context.params;
    return privateJson(await updateHskTest(user.id, id, await readJson(request, 16_384)));
  } catch (error) {
    return apiFailure(error);
  }
}
