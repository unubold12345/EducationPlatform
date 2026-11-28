import { apiFailure, apiUser, checkOrigin, privateJson } from "@/lib/api";
import { deleteBook } from "@/modules/reading-lab/books-service";

type Context = { params: Promise<{ id: string }> };

// Delete the student's own book with its practices; its slot is free again.
export async function DELETE(request: Request, context: Context) {
  try {
    checkOrigin(request);
    const user = await apiUser(request);
    const { id } = await context.params;
    return privateJson(await deleteBook(user.id, id));
  } catch (error) {
    return apiFailure(error);
  }
}
