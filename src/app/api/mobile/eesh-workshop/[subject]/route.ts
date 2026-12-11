import { ApiError, apiFailure, apiUser, privateJson } from "@/lib/api";
import { eeshInsights } from "@/modules/eesh-workshop/insights";
import { workshopPages } from "@/modules/eesh-workshop/pages";
import { eeshStudentProgress } from "@/modules/eesh-workshop/service";
import { openPapers } from "../viewer";

type Context = { params: Promise<{ subject: string }> };

// The mobile app's counterpart of the ЭЕШ Workshop subject page (/labs/eesh/<subject>), read the way that page reads it:
// the subject's built insights (formats, changes, domains and topics; client-safe, no question text or answers), the
// student's checked answers by topic and area (eeshStudentProgress) and how many of the subject's papers they may practise
// (hubAccess, a count only), plus the subject's Workshop pages (names and addresses). The page itself is public and has no
// gate; every question comes later from /api/labs/eesh-drill or /api/labs/eesh-task, which check access and the sitting.
// Read-only.
export async function GET(request: Request, context: Context) {
  try {
    const user = await apiUser(request);
    const insights = eeshInsights((await context.params).subject);
    if (!insights) throw new ApiError(404, "Хуудас олдсонгүй.");
    const [progress, open] = await Promise.all([eeshStudentProgress(user.id, insights), openPapers(user.id, insights)]);
    return privateJson({ insights, progress, open, pages: workshopPages(insights.subject).map(({ id, title, tag }) => ({ id, title, tag })) });
  } catch (error) { return apiFailure(error); }
}
