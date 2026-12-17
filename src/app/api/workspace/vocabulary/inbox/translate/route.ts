import { apiFailure, apiUser, checkOrigin, privateJson, readJson } from "@/lib/api";
import { INBOX_LIST_BYTES, translateInboxWords } from "@/modules/vocabulary/inbox-service";

export const maxDuration = 120;

// AI translations of waiting words, for credits; closed during a timed sitting.
export async function POST(request: Request) {
  try {
    checkOrigin(request);
    const user = await apiUser(request);
    return privateJson(await translateInboxWords(user.id, await readJson(request, INBOX_LIST_BYTES)));
  } catch (error) {
    return apiFailure(error);
  }
}
