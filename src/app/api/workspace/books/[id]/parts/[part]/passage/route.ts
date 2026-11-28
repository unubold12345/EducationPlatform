import { apiFailure, apiUser, checkOrigin, privateJson, readJson } from "@/lib/api";
import { readPartNumber } from "@/modules/reading-lab/books";
import { bookPartPassage } from "@/modules/reading-lab/books-service";

export const maxDuration = 90;

type Context = { params: Promise<{ id: string; part: string }> };

// One answer about a passage the student selected in a part of their own book:
// { selection, mode, message, language, previous? }. The server checks the passage is in the part.
export async function POST(request: Request, context: Context) {
  try {
    checkOrigin(request);
    const user = await apiUser(request);
    const { id, part } = await context.params;
    return privateJson(await bookPartPassage(user.id, id, readPartNumber(part), await readJson(request, 16_384)));
  } catch (error) {
    return apiFailure(error);
  }
}
