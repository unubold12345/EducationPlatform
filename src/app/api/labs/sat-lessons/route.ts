import { apiFailure, apiUser, checkOrigin, privateJson, readJson } from "@/lib/api";
import { TimedSittingOpen } from "@/modules/exam-practice/service";
import { checkLessonItem } from "@/modules/sat-workshop/service";

// Workshop → SAT lesson pages (owner request 2026-11-20): grades one practice item, { book, topic, item, response }. The
// answers stay on the server; the first topic of a page is open to every signed-in student, the rest need the SAT plan
// (checked here, not only on the page), and nothing opens during a timed sitting. Nothing is stored.
export async function POST(request: Request) {
  try {
    checkOrigin(request);
    const user = await apiUser(request);
    return privateJson(await checkLessonItem(user.id, await readJson(request, 1024)));
  } catch (error) {
    if (error instanceof TimedSittingOpen) return privateJson({ error: error.message, href: error.href }, 403);
    return apiFailure(error);
  }
}
