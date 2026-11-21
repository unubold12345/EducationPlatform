import type { Metadata } from "next";
import { DesmosPanel, FormulaSheet } from "@/modules/sat-workshop/formulas";
import { SatLessonPage } from "@/modules/sat-workshop/lesson-page";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Desmos ба томьёо · SAT Workshop", robots: { index: false, follow: false } };

// Workshop → SAT → Desmos ба томьёо (owner request 2026-11-20): Desmos methods with practice beside the test's calculator,
// then the formula sheet. ?topic= picks the topic.
export default async function SatDesmosPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  return <SatLessonPage book="desmos" path="/labs/sat-desmos" topic={(await searchParams).topic} tool={<DesmosPanel />} below={<FormulaSheet />} belowLabel="Томьёоны хуудас" />;
}
