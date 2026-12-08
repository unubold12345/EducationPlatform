import { apiFailure, apiUser, privateJson } from "@/lib/api";
import { openTopikReview } from "@/modules/topik-writing/service";

type Context = { params: Promise<{ id: string }> };

// One of the student's own TOPIK reviews, with the answer it judged.
export async function GET(request: Request, context: Context) {
  try { const user = await apiUser(request); const { id } = await context.params; return privateJson({ review: await openTopikReview(user.id, id) }); }
  catch (error) { return apiFailure(error); }
}
