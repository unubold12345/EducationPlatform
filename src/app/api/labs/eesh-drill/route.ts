import { ApiError, apiFailure, apiUser, privateJson } from "@/lib/api";
import { TimedSittingOpen } from "@/modules/exam-practice/service";
import { drillFilter, isDrillMode } from "@/modules/eesh-workshop/contracts";
import { eeshInsights } from "@/modules/eesh-workshop/insights";
import { eeshDrill } from "@/modules/eesh-workshop/service";

// Workshop → ЭЕШ: ten questions of one topic (?topic=), domain (?domain=) or every area (?all=1) across the years. Key-free;
// the student checks each answer through /api/exam-practice/<slug>/check, which applies the same access and sitting rules.
// ?mode= picks how (2026-11-20 workshops): topic (default), figures (questions with a drawing), years (one per year,
// oldest first) or pace (the pacing trainer's set).
export async function GET(request: Request) {
  try {
    const user = await apiUser(request);
    const params = new URL(request.url).searchParams;
    const insights = eeshInsights(params.get("subject") ?? "");
    const mode = params.get("mode") ?? "topic";
    const filter = insights && isDrillMode(mode) ? drillFilter(insights, params) : null;
    // A mixed set is for the pacing trainer and the figures page; the year-by-year set needs one topic.
    if (!insights || !filter || !isDrillMode(mode) || ("all" in filter && mode !== "pace" && mode !== "figures") || (mode === "years" && !("topic" in filter))) throw new ApiError(400, "Хичээл эсвэл сэдэв буруу байна.");
    return privateJson(await eeshDrill(user.id, insights, filter, mode));
  } catch (error) {
    if (error instanceof TimedSittingOpen) return privateJson({ error: error.message, href: error.href }, 403);
    return apiFailure(error);
  }
}
