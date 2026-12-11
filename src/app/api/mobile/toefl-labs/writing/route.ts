import { ApiError, apiFailure, apiUser, privateJson } from "@/lib/api";
import { writingLabEnabled } from "@/lib/local-pilot";
import { hasExamWorkshop } from "@/modules/subscriptions/mock-access";
import { BUILD_SETS } from "@/modules/writing-lab/build-sets";
import { expertLibrary } from "@/modules/writing-lab/expert-service";

// The mobile app's counterpart of /labs/toefl-writing's server props, behind the page's pilot switch: the Build a Sentence
// sets only with a plan that opens the TOEFL Workshop (else null, as the page hands its studio), and the student's TOEFL
// reviews with the expert-review quota (`expertLibrary(…, "toefl")`). Email, Discussion and free writing are open to
// every signed-in account, as on the page. Ideas, grammar, full and expert reviews go to /api/labs/ielts-writing,
// /review and /expert unchanged; they check the plan, the sitting block and credits again. Read-only.
export async function GET(request: Request) {
  try {
    const user = await apiUser(request);
    if (!writingLabEnabled()) throw new ApiError(404, "Туршилтын хуудас идэвхгүй байна.");
    const [plan, expert] = await Promise.all([hasExamWorkshop(user.id, "toefl"), expertLibrary(user.id, "toefl")]);
    return privateJson({ build: plan ? BUILD_SETS : null, expert });
  } catch (error) { return apiFailure(error); }
}
