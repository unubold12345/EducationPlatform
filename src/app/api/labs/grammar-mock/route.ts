import { apiFailure, apiUser, privateJson } from "@/lib/api";
import { TimedSittingOpen } from "@/modules/exam-practice/service";
import { topicMockQuestion } from "@/modules/english-grammar/service";

// Workshop → English grammar handbook → Mock tab (owner request 2026-11-21): one of a topic's mock questions,
// ?topic=&slug=&id=, without its key unless the student has checked it in that mock's practice. Only questions the handbook
// lists for the topic are served; the mock's own access (free, bought or in a plan) and the open-sitting block apply, as in
// practice mode. Checks and retries go to that mock's practice routes, so the result is saved with the mock's practice.
export async function GET(request: Request) {
  try {
    const user = await apiUser(request);
    const query = new URL(request.url).searchParams;
    return privateJson(await topicMockQuestion(user.id, query.get("topic"), query.get("slug"), query.get("id")));
  } catch (error) {
    if (error instanceof TimedSittingOpen) return privateJson({ error: error.message, href: error.href }, 403);
    return apiFailure(error);
  }
}
