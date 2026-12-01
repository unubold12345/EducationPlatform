import type { Metadata } from "next";
import { getSession } from "@/lib/session";
import { labMocks } from "@/modules/exam-practice/lab-mocks";
import { SatTestsPage } from "@/modules/sat-workshop/test-page";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "SAT Reading & Writing · Workshop", robots: { index: false, follow: false } };

// Workshop → SAT → Reading & Writing лаб (owner requests 2026-11-20). Since 2026-12-01 (owner: "just show sat's rw and math
// example tests like ielts and toefl, do not make sidebar", then "remove those too" for the question-type sets) three
// practice tests as cards, one a module (first module for everyone, the rest with the SAT plan; ?topic= opens one), then
// the R&W modules of the SAT mocks, each opened with its own mock access (practice mode narrowed to R&W).
export default async function SatReadingWritingPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const session = await getSession();
  return <SatTestsPage book="rw" path="/labs/sat-rw" topic={(await searchParams).topic}
    mocksTitle="Mock-уудын Reading & Writing модулиуд" mocks={await labMocks(session?.user.id, "sat", "rw")} />;
}
