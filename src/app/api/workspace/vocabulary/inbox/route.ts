import { apiFailure, apiUser, checkOrigin, privateJson, readJson } from "@/lib/api";
import { addInboxWord, INBOX_ADD_BYTES } from "@/modules/vocabulary/inbox-service";

// The add box in a sitting, practice or the Workshop: one word waits for a translation (no AI, no credits).
export async function POST(request: Request) {
  try {
    checkOrigin(request);
    const user = await apiUser(request);
    const reply = await addInboxWord(user.id, await readJson(request, INBOX_ADD_BYTES));
    return privateJson(reply, reply.already ? 200 : 201);
  } catch (error) {
    return apiFailure(error);
  }
}
