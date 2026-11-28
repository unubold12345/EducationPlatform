import { ApiError, apiFailure, apiUser, checkOrigin, privateJson, readJson } from "@/lib/api";
import { TimedSittingOpen } from "@/modules/exam-practice/service";
import { isPaceKey } from "@/modules/pace/catalog";
import { paceEssayReview } from "@/modules/pace/essay-review";
import { EXPERT_LIMITS } from "@/modules/writing-lab/expert";

// The DeepSeek full review thinks before it writes: usually about a minute, stopped at 200 seconds.
export const maxDuration = 240;

// Workshop → Цагийн менежмент: POST { slug, section, questionId, essay } (?exam=ielts|toefl) sends one Writing task of a
// finished run to the Essay Studio's full review, for credits (owner 2026-11-28).
export async function POST(request: Request) {
  try {
    checkOrigin(request);
    const user = await apiUser(request);
    const exam = new URL(request.url).searchParams.get("exam");
    if (!isPaceKey(exam)) throw new ApiError(400, "Шалгалт буруу байна.");
    return privateJson(await paceEssayReview(user.id, exam, await readJson(request, EXPERT_LIMITS.bodyBytes)));
  } catch (error) {
    if (error instanceof TimedSittingOpen) return privateJson({ error: error.message, href: error.href }, 403);
    return apiFailure(error);
  }
}
