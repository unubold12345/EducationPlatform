import { ApiError, apiFailure, apiUser, privateJson } from "@/lib/api";
import { speakingLabEnabled } from "@/lib/local-pilot";
import { hasExamWorkshop } from "@/modules/subscriptions/mock-access";
import { toeflGate } from "../gate";

// The mobile app's counterpart of /labs/toefl-speaking's server check: the page's pilot switch, then the plan that opens
// the TOEFL Workshop (else the page's lock as `gate`). The sets and interview questions are the shared contracts; the
// voice, transcription and report routes (/api/labs/ielts-speaking/voice, /transcribe, /api/labs/toefl-speaking) check
// the plan, the sitting block and credits again, unchanged. Read-only.
export async function GET(request: Request) {
  try {
    const user = await apiUser(request);
    if (!speakingLabEnabled()) throw new ApiError(404, "Туршилтын хуудас идэвхгүй байна.");
    if (!await hasExamWorkshop(user.id, "toefl")) return privateJson({ gate: toeflGate("TOEFL ярих дадлага") });
    return privateJson({ gate: null });
  } catch (error) { return apiFailure(error); }
}
