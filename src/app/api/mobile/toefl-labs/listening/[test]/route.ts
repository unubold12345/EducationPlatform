import { ApiError, apiFailure, apiUser, privateJson } from "@/lib/api";
import { listeningLabEnabled } from "@/lib/local-pilot";
import { hasExamWorkshop } from "@/modules/subscriptions/mock-access";
import { findListeningTest, freeListeningTest, publicListeningTest } from "@/modules/toefl-listening/tests";
import { listeningTestState } from "@/modules/toefl-listening/tests-service";
import { toeflGate } from "../../gate";

type Context = { params: Promise<{ test: string }> };

// The mobile app's counterpart of /labs/toefl-listening/[test]: one full TOEFL Listening test. Without the plan (tests
// 02–10) the page's lock comes back as `gate`, with nothing of the test. Otherwise what the page hands its runner: the
// test without its key or scripts (`publicListeningTest`), the stored state, the scripts of the modules already marked
// (`review`) and the server's clock. Start, save, route, finish, extra and retry go to PATCH
// /api/labs/toefl-listening/tests/[id] and the recordings to its /audio route, unchanged; both check the plan again.
export async function GET(request: Request, context: Context) {
  try {
    const user = await apiUser(request);
    if (!listeningLabEnabled()) throw new ApiError(404, "Туршилтын хуудас идэвхгүй байна.");
    const { test: slug } = await context.params;
    const test = /^(0[1-9]|10)$/.test(slug) ? findListeningTest("toefl-listening-" + slug) : null;
    if (!test) throw new ApiError(404, "Энэ тест олдсонгүй.");
    if (!freeListeningTest(test.id) && !await hasExamWorkshop(user.id, "toefl")) return privateJson({ gate: toeflGate(`TOEFL Listening Test ${slug}`) });
    return privateJson({ gate: null, test: publicListeningTest(test), ...await listeningTestState(user.id, test) });
  } catch (error) { return apiFailure(error); }
}
