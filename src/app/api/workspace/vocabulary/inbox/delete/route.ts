import { apiFailure, apiUser, checkOrigin, privateJson, readJson } from "@/lib/api";
import { deleteInboxWords, INBOX_ADD_BYTES } from "@/modules/vocabulary/inbox-service";

// Remove waiting words (the student's own only).
export async function POST(request: Request) {
  try {
    checkOrigin(request);
    const user = await apiUser(request);
    return privateJson(await deleteInboxWords(user.id, await readJson(request, INBOX_ADD_BYTES * 4)));
  } catch (error) {
    return apiFailure(error);
  }
}
