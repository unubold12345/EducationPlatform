import { apiFailure, apiUser, checkOrigin, privateJson, readJson } from "@/lib/api";
import { BOOK_LIMITS } from "@/modules/reading-lab/books";
import { bookShelf, uploadBook } from "@/modules/reading-lab/books-service";

export const maxDuration = 60;

// The student's own books (Pro): the shelf, and a new book from the text the browser extracted.
export async function GET(request: Request) {
  try {
    const user = await apiUser(request);
    return privateJson(await bookShelf(user.id));
  } catch (error) {
    return apiFailure(error);
  }
}

export async function POST(request: Request) {
  try {
    checkOrigin(request);
    const user = await apiUser(request);
    return privateJson(await uploadBook(user.id, await readJson(request, BOOK_LIMITS.bodyBytes)));
  } catch (error) {
    return apiFailure(error);
  }
}
