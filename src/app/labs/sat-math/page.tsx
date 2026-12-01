import type { Metadata } from "next";
import { getSession } from "@/lib/session";
import { labMocks } from "@/modules/exam-practice/lab-mocks";
import { DesmosPanel } from "@/modules/sat-workshop/formulas";
import { SatTestsPage } from "@/modules/sat-workshop/test-page";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "SAT Math · Workshop", robots: { index: false, follow: false } };

// Workshop → SAT → Math лаб (owner requests 2026-11-20). Since 2026-12-01 (owner: "just show sat's rw and math example tests
// like ielts and toefl, do not make sidebar", then "remove those too" for the skill sets) three practice tests as cards,
// one a module (first module for everyone, the rest with the SAT plan; ?topic= opens one). The test's Desmos opens beside
// a question only when its button is clicked (owner 2026-11-23). Then the Math modules of the SAT mocks, each opened with
// its own mock access (practice mode narrowed to Math).
export default async function SatMathPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const session = await getSession();
  return <SatTestsPage book="math" path="/labs/sat-math" topic={(await searchParams).topic} tool={<DesmosPanel />} toolOpen={false}
    mocksTitle="Mock-уудын Math модулиуд" mocks={await labMocks(session?.user.id, "sat", "math")} />;
}
