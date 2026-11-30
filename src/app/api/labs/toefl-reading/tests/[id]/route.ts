import { apiFailure, apiUser, checkOrigin, privateJson, readJson } from "@/lib/api";
import { updateToeflTest } from "@/modules/reading-lab/toefl-tests-service";

type Context = { params: Promise<{ id: string }> };

// A signed-in student's progress on one of the TOEFL Reading Lab tests: start, save, route to Module 2, finish
// (marked on the server), practise the other Module 2 or start again.
export async function PATCH(request: Request, context: Context) {
  try {
    checkOrigin(request);
    const user = await apiUser(request);
    const { id } = await context.params;
    return privateJson(await updateToeflTest(user.id, id, await readJson(request, 16_384)));
  } catch (error) {
    return apiFailure(error);
  }
}
