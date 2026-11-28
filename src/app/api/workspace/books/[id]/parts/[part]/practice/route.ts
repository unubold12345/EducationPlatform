import { apiFailure, apiUser, checkOrigin, privateJson, readJson } from "@/lib/api";
import { readPartNumber } from "@/modules/reading-lab/books";
import { bookPartPractice } from "@/modules/reading-lab/books-service";

export const maxDuration = 180;

type Context = { params: Promise<{ id: string; part: string }> };

// A Reading Lab practice from one part of the student's own book: { language, count }; credits as a practice.
export async function POST(request: Request, context: Context) {
  try {
    checkOrigin(request);
    const user = await apiUser(request);
    const { id, part } = await context.params;
    return privateJson(await bookPartPractice(user.id, id, readPartNumber(part), await readJson(request, 256)));
  } catch (error) {
    return apiFailure(error);
  }
}
