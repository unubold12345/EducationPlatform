import { ApiError, apiFailure, apiUser, privateJson } from "@/lib/api";
import { listeningLabEnabled } from "@/lib/local-pilot";
import { hasExamWorkshop } from "@/modules/subscriptions/mock-access";
import { FREE_LISTENING_TESTS, testMinutes, testQuestions, toeflListeningTests } from "@/modules/toefl-listening/tests";
import { listeningTestCards } from "@/modules/toefl-listening/tests-service";
import { mobileLabMocks } from "../../listening-lab/mock-sections";
import { lockedNote } from "../gate";

// The mobile app's counterpart of /labs/toefl-listening's server props, behind the page's pilot switch: the ten full
// Listening tests as cards (the first open to every account, the rest with a plan that opens the TOEFL Workshop; the
// test route, its API and its recordings check again), the student's progress on each, and the TOEFL mocks' listening.
// No test content here. Read-only.
export async function GET(request: Request) {
  try {
    const user = await apiUser(request);
    if (!listeningLabEnabled()) throw new ApiError(404, "Туршилтын хуудас идэвхгүй байна.");
    const [mocks, open, cards] = await Promise.all([mobileLabMocks(user.id, "toefl", "listening"), hasExamWorkshop(user.id, "toefl"), listeningTestCards(user.id)]);
    const tests = toeflListeningTests.map((test, index) => ({
      id: test.id, number: test.number, summary: test.summary, talks: test.talks, questions: testQuestions(test), minutes: testMinutes(test),
      open: open || index < FREE_LISTENING_TESTS, state: cards[test.id] ?? null,
    }));
    return privateJson({ tests, mocks, lockedNote: lockedNote(tests.filter(test => !test.open).length) });
  } catch (error) { return apiFailure(error); }
}
