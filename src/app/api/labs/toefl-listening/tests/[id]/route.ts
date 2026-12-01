import { apiFailure, apiUser, checkOrigin, privateJson, readJson } from "@/lib/api";
import { updateListeningTest } from "@/modules/toefl-listening/tests-service";

type Context = { params: Promise<{ id: string }> };

// A signed-in student's progress on one of the TOEFL Listening Lab tests: start, save, route to Module 2, finish
// (marked on the server), practise the other Module 2 or start again.
export async function PATCH(request: Request, context: Context) {
  try {
    checkOrigin(request);
    const user = await apiUser(request);
    const { id } = await context.params;
    return privateJson(await updateListeningTest(user.id, id, await readJson(request, 16_384)));
  } catch (error) {
    return apiFailure(error);
  }
}
