import { ApiError, apiFailure, apiUser, privateJson } from "@/lib/api";
import { readingLabEnabled } from "@/lib/local-pilot";
import { findToeflTest, freeToeflTest, publicToeflTest } from "@/modules/reading-lab/toefl-tests";
import { toeflTestState } from "@/modules/reading-lab/toefl-tests-service";
import { hasExamWorkshop } from "@/modules/subscriptions/mock-access";
import { toeflGate } from "../../gate";

type Context = { params: Promise<{ test: string }> };

// The mobile app's counterpart of /labs/toefl-reading/[test]: one full TOEFL Reading test. Without the plan (tests
// after the first) the page's lock comes back as `gate`, with nothing of the test. Otherwise what the page hands its
// runner: the test without its key (`publicToeflTest`), the stored state and the server's clock. Start, save, route,
// finish, extra and retry go to PATCH /api/labs/toefl-reading/tests/[id], unchanged; it checks the plan again.
export async function GET(request: Request, context: Context) {
  try {
    const user = await apiUser(request);
    if (!readingLabEnabled()) throw new ApiError(404, "Туршилтын хуудас идэвхгүй байна.");
    const { test: slug } = await context.params;
    const test = /^(0[1-9]|10)$/.test(slug) ? findToeflTest("toefl-reading-" + slug) : null;
    if (!test) throw new ApiError(404, "Энэ тест олдсонгүй.");
    if (!freeToeflTest(test.id) && !await hasExamWorkshop(user.id, "toefl")) return privateJson({ gate: toeflGate(`TOEFL Reading Test ${slug}`) });
    return privateJson({ gate: null, test: publicToeflTest(test), ...await toeflTestState(user.id, test) });
  } catch (error) { return apiFailure(error); }
}
