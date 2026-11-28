import { apiFailure, apiUser, privateJson } from "@/lib/api";
import { readPartNumber } from "@/modules/reading-lab/books";
import { readBookPart } from "@/modules/reading-lab/books-service";

type Context = { params: Promise<{ id: string; part: string }> };

// One part of the student's own book to read (Pro, no AI).
export async function GET(request: Request, context: Context) {
  try {
    const user = await apiUser(request);
    const { id, part } = await context.params;
    return privateJson(await readBookPart(user.id, id, readPartNumber(part)));
  } catch (error) {
    return apiFailure(error);
  }
}
