import { apiFailure, apiUser, checkOrigin, privateJson, readJson } from "@/lib/api";
import { readPartNumber } from "@/modules/reading-lab/books";
import { bookPartSummary } from "@/modules/reading-lab/books-service";

export const maxDuration = 90;

type Context = { params: Promise<{ id: string; part: string }> };

// A summary of one part of the student's own book: { language }; written once per language and kept, priced by length.
export async function POST(request: Request, context: Context) {
  try {
    checkOrigin(request);
    const user = await apiUser(request);
    const { id, part } = await context.params;
    return privateJson(await bookPartSummary(user.id, id, readPartNumber(part), await readJson(request, 256)));
  } catch (error) {
    return apiFailure(error);
  }
}
