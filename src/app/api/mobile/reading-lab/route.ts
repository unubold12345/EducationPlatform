import { ApiError, apiFailure, apiUser, privateJson } from "@/lib/api";
import { readingLabEnabled } from "@/lib/local-pilot";
import { publicGroups } from "@/modules/reading-lab/contracts";
import { FREE_READING_SAMPLES, lockedSample, readingSamples } from "@/modules/reading-lab/samples";
import { readingLibrary } from "@/modules/reading-lab/service";
import { hasExamWorkshop, workshopPlanNames } from "@/modules/subscriptions/mock-access";
import { mobileLabMocks } from "../listening-lab/mock-sections";

// The mobile app's counterpart of /labs/ielts-reading's server props, read by the page's own loaders behind the page's
// own pilot switch and plan rule: the student's saved practices, the library size and how much of it is used, their
// progress on the built-in samples, the samples they may open (the first for everyone, all fifteen with a plan that opens
// the IELTS Workshop), the others as cards only, and the IELTS mocks' reading.
// The website ships the open samples (with their key) in its page props; the app gets them here answer-free, with each
// test's three passages (`sections`). A sample is marked by PATCH /api/labs/ielts-reading/samples/[id], which checks the
// plan again and returns the key with the result, exactly as for a signed-in student on the website. Read-only.
export async function GET(request: Request) {
  try {
    const user = await apiUser(request);
    if (!readingLabEnabled()) throw new ApiError(404, "Туршилтын хуудас идэвхгүй байна.");
    const [library, mocks, open] = await Promise.all([readingLibrary(user.id), mobileLabMocks(user.id, "ielts", "reading"), hasExamWorkshop(user.id, "ielts")]);
    const samples = readingSamples.filter((_, index) => open || index < FREE_READING_SAMPLES);
    const locked = readingSamples.filter(sample => !samples.includes(sample)).map(lockedSample);
    return privateJson({
      samples: samples.map(sample => ({
        id: sample.id, title: sample.title, topic: sample.topic, level: sample.level, summary: sample.summary,
        paragraphs: sample.paragraphs, groups: publicGroups(sample.groups), sections: sample.sections,
      })),
      lockedSamples: locked,
      lockedNote: locked.length ? `Бусад ${locked.length} жишээ ${workshopPlanNames("ielts")} багцад нээгдэнэ.` : null,
      practices: library.practices,
      sampleStates: library.samples,
      limit: library.limit,
      used: library.used,
      mocks,
    });
  } catch (error) { return apiFailure(error); }
}
