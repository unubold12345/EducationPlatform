import { apiFailure, apiUser, checkOrigin, privateJson, readJson } from "@/lib/api";
import { TimedSittingOpen } from "@/modules/exam-practice/service";
import { checkHandbookItem } from "@/modules/english-grammar/service";

// Workshop → English grammar handbook (owner request 2026-11-21): grades one original item, { book: "grammar", topic, item,
// response }. The answers stay on the server; the first topic of each group is open to every signed-in student, the rest
// need an English plan (checked here, not only on the page), and nothing opens during a timed sitting. Nothing is stored.
export async function POST(request: Request) {
  try {
    checkOrigin(request);
    const user = await apiUser(request);
    return privateJson(await checkHandbookItem(user.id, await readJson(request, 1024)));
  } catch (error) {
    if (error instanceof TimedSittingOpen) return privateJson({ error: error.message, href: error.href }, 403);
    return apiFailure(error);
  }
}
