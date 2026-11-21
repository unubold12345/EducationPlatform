import { ApiError, apiFailure, apiUser, privateJson } from "@/lib/api";
import { TimedSittingOpen } from "@/modules/exam-practice/service";
import { satDrill } from "@/modules/pro-perks/service";

// SAT Pro → weak-spot plan: ten SAT questions of one skill domain (?type=) from the full mocks. Key-free; the student
// checks each answer through /api/exam-practice/<slug>/check, which applies the same access and sitting rules.
export async function GET(request: Request) {
  try {
    const user = await apiUser(request);
    const type = new URL(request.url).searchParams.get("type");
    if (!type || type.length > 80) throw new ApiError(400, "Сэдэв буруу байна.");
    return privateJson({ items: await satDrill(user.id, type) });
  } catch (error) {
    if (error instanceof TimedSittingOpen) return privateJson({ error: error.message, href: error.href }, 403);
    return apiFailure(error);
  }
}
