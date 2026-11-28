import { ApiError, apiFailure, apiUser, checkOrigin, privateJson, readJson } from "@/lib/api";
import { TimedSittingOpen } from "@/modules/exam-practice/service";
import { isPaceKey } from "@/modules/pace/catalog";
import { paceCheck, paceSet } from "@/modules/pace/service";

// Workshop → Цагийн менежмент (owner requests 2026-11-24). GET ?exam=&slug=&section= is one timed section of a mock the
// student may practise, key-free; POST { slug, section, answers } (?exam=) marks the finished run without saving it.
// Practice mode's access rule and the open-sitting block apply to both; JLPT, HSK and TOPIK also need that exam's plan.
// `exam` is one of the six exams or an ЭЕШ subject (eesh-math…, 2026-11-24).
function examOf(request: Request) {
  const exam = new URL(request.url).searchParams.get("exam");
  if (!isPaceKey(exam)) throw new ApiError(400, "Шалгалт буруу байна.");
  return exam;
}
function failure(error: unknown) {
  if (error instanceof TimedSittingOpen) return privateJson({ error: error.message, href: error.href }, 403);
  return apiFailure(error);
}

export async function GET(request: Request) {
  try {
    const user = await apiUser(request);
    const params = new URL(request.url).searchParams;
    return privateJson(await paceSet(user.id, examOf(request), params.get("slug"), params.get("section")));
  } catch (error) { return failure(error); }
}

export async function POST(request: Request) {
  try {
    checkOrigin(request);
    const user = await apiUser(request);
    const exam = examOf(request);
    // A section's answers: at most four essays of up to 16,000 characters (Korean is three bytes a character) or 50 short answers.
    return privateJson(await paceCheck(user.id, exam, await readJson(request, 200 * 1024)));
  } catch (error) { return failure(error); }
}
