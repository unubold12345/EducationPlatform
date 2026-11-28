import { apiFailure, apiUser, checkOrigin, privateJson, readJson } from "@/lib/api";
import { readPartNumber } from "@/modules/reading-lab/books";
import { saveBookHighlight } from "@/modules/reading-lab/books-service";

type Context = { params: Promise<{ id: string; part: string }> };

// Highlight a passage in a part of the student's own book: { start, end, text }. Free; the server checks the passage is
// in the part and stores its own copy of it. Returns the part's highlights.
export async function POST(request: Request, context: Context) {
  try {
    checkOrigin(request);
    const user = await apiUser(request);
    const { id, part } = await context.params;
    return privateJson(await saveBookHighlight(user.id, id, readPartNumber(part), await readJson(request, 8_192)));
  } catch (error) {
    return apiFailure(error);
  }
}
