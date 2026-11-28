import { apiFailure, apiUser, checkOrigin, privateJson, readJson } from "@/lib/api";
import { buyBookSlot } from "@/modules/reading-lab/books-service";

// One more book slot for purchased ("yellow") credits: { requestId }.
export async function POST(request: Request) {
  try {
    checkOrigin(request);
    const user = await apiUser(request);
    return privateJson(await buyBookSlot(user.id, await readJson(request, 512)));
  } catch (error) {
    return apiFailure(error);
  }
}
