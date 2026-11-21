import { ApiError, apiFailure, apiUser, privateJson } from "@/lib/api";
import { TimedSittingOpen } from "@/modules/exam-practice/service";
import { eeshInsights } from "@/modules/eesh-workshop/insights";
import { eeshTask } from "@/modules/eesh-workshop/service";
import { readSkip, taskFilter, taskKindFor } from "@/modules/eesh-workshop/tasks";

// Workshop → ЭЕШ (owner request 2026-11-20): one whole task with all its sub-questions: a Part II task (?kind=part2; maths,
// physics, chemistry, biology) or an English text task (?kind=reading). ?topic=, ?domain= or ?all=1 narrows it; ?skip=
// lists the tasks already shown in this visit (slug|first question id, comma-separated). Key-free: every sub-question is checked
// through /api/exam-practice/<slug>/check with the same access and sitting rules as the drill.
export async function GET(request: Request) {
  try {
    const user = await apiUser(request);
    const params = new URL(request.url).searchParams;
    const insights = eeshInsights(params.get("subject") ?? "");
    const kind = insights ? taskKindFor(insights.subject, params.get("kind")) : null;
    const filter = insights && kind ? taskFilter(insights, params) : null;
    const skip = readSkip(params.get("skip"));
    if (!insights || !kind || !filter || !skip) throw new ApiError(400, "Хичээл, даалгаврын төрөл эсвэл сэдэв буруу байна.");
    return privateJson(await eeshTask(user.id, insights, kind, filter, skip));
  } catch (error) {
    if (error instanceof TimedSittingOpen) return privateJson({ error: error.message, href: error.href }, 403);
    return apiFailure(error);
  }
}
