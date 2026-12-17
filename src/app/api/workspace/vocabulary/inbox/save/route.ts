import { apiFailure, apiUser, checkOrigin, privateJson, readJson } from "@/lib/api";
import { INBOX_LIST_BYTES, saveInboxWords } from "@/modules/vocabulary/inbox-service";

// Waiting words with their translations go to the word bank and leave the list.
export async function POST(request: Request) {
  try {
    checkOrigin(request);
    const user = await apiUser(request);
    return privateJson(await saveInboxWords(user.id, await readJson(request, INBOX_LIST_BYTES)));
  } catch (error) {
    return apiFailure(error);
  }
}
