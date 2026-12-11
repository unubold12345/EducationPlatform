import { ApiError, apiFailure, apiUser, privateJson } from "@/lib/api";
import { listeningLabEnabled } from "@/lib/local-pilot";
import { listeningDrills } from "@/modules/listening-lab/drill-data";
import { FREE_LISTENING_TEST, totalMarks, type LockedDrill } from "@/modules/listening-lab/drills";
import { hasExamWorkshop, workshopPlanNames } from "@/modules/subscriptions/mock-access";
import { mobileLabMocks } from "./mock-sections";

// The mobile app's counterpart of /labs/ielts-listening's server props, behind the page's pilot switch and plan rule:
// the tests the student may open (Test 1 for everyone, all ten with a plan that opens the IELTS Workshop), the others by
// title only, and the IELTS mocks' listening. Like the page, an open test is sent whole (questions, key, transcript)
// because the lab marks it on the device, as the browser does; a locked test's content never leaves the server, and its
// recording is refused by /listening-lab/[file]. Read-only.
export async function GET(request: Request) {
  try {
    const user = await apiUser(request);
    if (!listeningLabEnabled()) throw new ApiError(404, "Туршилтын хуудас идэвхгүй байна.");
    const [open, mocks] = await Promise.all([hasExamWorkshop(user.id, "ielts"), mobileLabMocks(user.id, "ielts", "listening")]);
    const drills = listeningDrills.filter(drill => open || drill.test === FREE_LISTENING_TEST);
    const locked: LockedDrill[] = listeningDrills.filter(drill => !drills.includes(drill))
      .map(drill => ({ id: drill.id, test: drill.test, part: drill.part, title: drill.title, skill: drill.skill, marks: totalMarks(drill) }));
    const tests = [...new Set(locked.map(drill => drill.test))];
    return privateJson({
      drills, locked, mocks,
      lockedNote: tests.length ? `Test ${tests[0]}–${tests.at(-1)} ${workshopPlanNames("ielts")} багцад нээгдэнэ.` : null,
    });
  } catch (error) { return apiFailure(error); }
}
