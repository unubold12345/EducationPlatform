import type { Metadata } from "next";
import { SatLessonPage } from "@/modules/sat-workshop/lesson-page";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Шилжилт ба тэмдэглэл · SAT Workshop", robots: { index: false, follow: false } };

// Workshop → SAT → Шилжилт ба тэмдэглэл (owner request 2026-11-20): Expression of Ideas (transitions, rhetorical synthesis). ?topic= picks the topic.
export default async function SatExpressionPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  return <SatLessonPage book="expression" path="/labs/sat-expression" topic={(await searchParams).topic} />;
}
