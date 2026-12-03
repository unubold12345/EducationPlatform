import { ApiError, apiFailure, apiUser, checkOrigin, privateJson, readJson } from "@/lib/api";
import { KEY_HEADER, KEY_RELOAD, KEY_REVISION } from "@/modules/workshops/rekey-state";
import { updateListeningTest } from "@/modules/toefl-listening/tests-service";

type Context = { params: Promise<{ id: string }> };

// A signed-in student's progress on one of the TOEFL Listening Lab tests: start, save, route to Module 2, finish
// (marked on the server), practise the other Module 2 or start again.
export async function PATCH(request: Request, context: Context) {
  try {
    checkOrigin(request);
    const user = await apiUser(request);
    const { id } = await context.params;
    // A page opened before the answer letters were redrawn shows the old option order (workshops/rekey-state.ts).
    if (request.headers.get(KEY_HEADER) !== String(KEY_REVISION)) throw new ApiError(409, KEY_RELOAD);
    return privateJson(await updateListeningTest(user.id, id, await readJson(request, 16_384)));
  } catch (error) {
    return apiFailure(error);
  }
}
