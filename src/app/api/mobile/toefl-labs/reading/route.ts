import { ApiError, apiFailure, apiUser, privateJson } from "@/lib/api";
import { readingLabEnabled } from "@/lib/local-pilot";
import { readingLibrary } from "@/modules/reading-lab/service";
import { FREE_TOEFL_TESTS, testMinutes, testQuestions, toeflReadingTests } from "@/modules/reading-lab/toefl-tests";
import { toeflTestCards } from "@/modules/reading-lab/toefl-tests-service";
import { hasExamWorkshop } from "@/modules/subscriptions/mock-access";
import { mobileLabMocks } from "../../listening-lab/mock-sections";
import { lockedNote } from "../gate";

// The mobile app's counterpart of /labs/toefl-reading's server props, behind the page's pilot switch: the full Reading
// tests as cards (the first open to every account, the rest with a plan that opens the TOEFL Workshop; the test route and
// its API check again) with the student's progress, the TOEFL mocks' reading, and the student's own TOEFL-style practices
// with the library size and how much of it is used (`readingLibrary(…, "toefl")`, as the page loads it). New practices
// go to POST /api/labs/ielts-reading with exam=toefl, unchanged. No test content here. Read-only.
export async function GET(request: Request) {
  try {
    const user = await apiUser(request);
    if (!readingLabEnabled()) throw new ApiError(404, "Туршилтын хуудас идэвхгүй байна.");
    const [library, mocks, open, cards] = await Promise.all([
      readingLibrary(user.id, "toefl"), mobileLabMocks(user.id, "toefl", "reading"), hasExamWorkshop(user.id, "toefl"), toeflTestCards(user.id),
    ]);
    const tests = toeflReadingTests.map((test, index) => ({
      id: test.id, number: test.number, summary: test.summary, passages: test.passages, questions: testQuestions(test), minutes: testMinutes(test),
      open: open || index < FREE_TOEFL_TESTS, state: cards[test.id] ?? null,
    }));
    return privateJson({
      tests, mocks, lockedNote: lockedNote(tests.filter(test => !test.open).length),
      practices: library.practices, limit: library.limit, used: library.used,
    });
  } catch (error) { return apiFailure(error); }
}
