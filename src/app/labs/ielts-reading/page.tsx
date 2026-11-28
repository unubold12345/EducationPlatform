import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { readingLabEnabled } from "@/lib/local-pilot";
import { getSession } from "@/lib/session";
import { ReadingLab } from "@/modules/reading-lab/client";
import { readingLibrary } from "@/modules/reading-lab/service";
import { FREE_READING_SAMPLES, lockedSample, readingSamples } from "@/modules/reading-lab/samples";
import { labMocks } from "@/modules/exam-practice/lab-mocks";
import { hasExamWorkshop, workshopPlanNames } from "@/modules/subscriptions/mock-access";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Reading Lab · Workshop", robots: { index: false, follow: false } };

// The sample passages are open during a timed mock, like the Listening Lab: they are original, unrelated to any mock and
// use no AI. Since 2026-11-23 (owner request) only the first is free; the other four need a plan that opens the IELTS
// Workshop, so the page sends only the samples the student may open (the sample API checks again) and the rest as cards.
// Making a practice from the student's own material needs a session and credits.
// A signed-in student's practices and sample progress live on the account and are read here.
export default async function ReadingLabPage() {
  if (!readingLabEnabled()) notFound();
  const session = await getSession();
  const userId = session?.user.id ?? null;
  // A Pro student's own books are not read here: they live in Workshop → Номын сан, /labs/library (owner requests 2026-11-23).
  const [library, mocks, open] = await Promise.all([userId ? readingLibrary(userId) : null, labMocks(userId ?? undefined, "ielts", "reading"), userId ? hasExamWorkshop(userId, "ielts") : false]);
  const samples = readingSamples.filter((_, index) => open || index < FREE_READING_SAMPLES);
  const locked = readingSamples.filter(sample => !samples.includes(sample)).map(lockedSample);
  // Since 2026-11-19 (owner request) the IELTS mocks' reading is listed too; a mock opens in the lab mock page.
  return <ReadingLab userKey={userId} samples={samples} lockedSamples={locked} initialPractices={library?.practices ?? []} initialSamples={library?.samples ?? {}} initialLimit={library?.limit} initialUsed={library?.used} mocks={mocks}
    lockedHref={userId ? "/workspace/plans?exam=ielts" : "/login?next=" + encodeURIComponent("/labs/ielts-reading")}
    lockedNote={`Бусад ${locked.length} жишээ ${workshopPlanNames("ielts")} багцад нээгдэнэ.${userId ? "" : " Багцтай бол нэвтэрнэ үү."}`} />;
}
