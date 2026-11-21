import { ApiError, apiFailure, apiUser, privateJson } from "@/lib/api";
import { TimedSittingOpen } from "@/modules/exam-practice/service";
import { isSatSection } from "@/modules/sat-workshop/catalog";
import { satPaceSet } from "@/modules/sat-workshop/service";

// Workshop → SAT → Цагийн менежмент (owner request 2026-11-20): ?section=rw|math&size=5|10|27 (Math 22) questions from the
// SAT mocks the student may practise. Key-free; each answer is checked through /api/exam-practice/<slug>/check.
export async function GET(request: Request) {
  try {
    const user = await apiUser(request);
    const params = new URL(request.url).searchParams;
    const section = params.get("section"), size = Number(params.get("size"));
    if (!isSatSection(section) || !Number.isInteger(size)) throw new ApiError(400, "Хэсэг эсвэл асуултын тоо буруу байна.");
    return privateJson({ items: await satPaceSet(user.id, section, size) });
  } catch (error) {
    if (error instanceof TimedSittingOpen) return privateJson({ error: error.message, href: error.href }, 403);
    return apiFailure(error);
  }
}
