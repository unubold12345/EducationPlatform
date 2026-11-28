import { apiFailure, apiUser, checkOrigin, privateJson } from "@/lib/api";
import { readPartNumber } from "@/modules/reading-lab/books";
import { deleteBookHighlight } from "@/modules/reading-lab/books-service";

type Context = { params: Promise<{ id: string; part: string; highlight: string }> };

// Remove one of the student's own highlights in a part. Returns the part's highlights.
export async function DELETE(request: Request, context: Context) {
  try {
    checkOrigin(request);
    const user = await apiUser(request);
    const { id, part, highlight } = await context.params;
    return privateJson(await deleteBookHighlight(user.id, id, readPartNumber(part), highlight));
  } catch (error) {
    return apiFailure(error);
  }
}
