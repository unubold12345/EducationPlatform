import type { Metadata } from "next";
import { getSession } from "@/lib/session";
import { labMocks } from "@/modules/exam-practice/lab-mocks";
import { LabMockSection } from "@/modules/exam-practice/lab-mock-page";
import { DesmosPanel } from "@/modules/sat-workshop/formulas";
import { SatLessonPage } from "@/modules/sat-workshop/lesson-page";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "SAT Math · Workshop", robots: { index: false, follow: false } };

// Workshop → SAT → Math лаб (owner requests 2026-11-20). On top, exercise sets by official skill (original look-alikes of the
// 2023+ practice tests; first set for everyone, the rest with the SAT plan; ?topic= picks the set). The test's Desmos opens
// beside them only when its button is clicked (owner 2026-11-23: not shown on every exercise by itself).
// Below, the Math modules of the SAT mocks, each opened with its own mock access (practice mode narrowed to Math).
// Since 2026-12-01 (owner: "just show exercises without any instruction like ielts and toefl workshops, keep the desmos")
// a set shows its title and exercises only, no Арга tab; the Desmos button stays.
export default async function SatMathPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const session = await getSession();
  return <SatLessonPage book="math" path="/labs/sat-math" topic={(await searchParams).topic} tool={<DesmosPanel />} toolOpen={false} exercisesOnly belowLabel="Mock-уудын модулиуд"
    below={<LabMockSection title="Mock-уудын Math модулиуд" mocks={await labMocks(session?.user.id, "sat", "math")} />} />;
}
