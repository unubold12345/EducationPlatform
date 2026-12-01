import type { Metadata } from "next";
import { getSession } from "@/lib/session";
import { labMocks } from "@/modules/exam-practice/lab-mocks";
import { LabMockSection } from "@/modules/exam-practice/lab-mock-page";
import { SatLessonPage } from "@/modules/sat-workshop/lesson-page";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "SAT Reading & Writing · Workshop", robots: { index: false, follow: false } };

// Workshop → SAT → Reading & Writing лаб (owner requests 2026-11-20). On top, exercise sets by official question type
// (original look-alikes of the 2023+ practice tests; first set for everyone, the rest with the SAT plan; ?topic= picks the
// set). Below, the R&W modules of the SAT mocks, each opened with its own mock access (practice mode narrowed to R&W).
// Since 2026-12-01 (owner: "just show exercises without any instruction like ielts and toefl workshops") a set shows its
// title and exercises only, no Арга tab.
export default async function SatReadingWritingPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const session = await getSession();
  return <SatLessonPage book="rw" path="/labs/sat-rw" topic={(await searchParams).topic} exercisesOnly belowLabel="Mock-уудын модулиуд"
    below={<LabMockSection title="Mock-уудын Reading & Writing модулиуд" mocks={await labMocks(session?.user.id, "sat", "rw")} />} />;
}
