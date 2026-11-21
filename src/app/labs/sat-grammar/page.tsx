import type { Metadata } from "next";
import { HandbookBook, loadHandbook } from "@/modules/english-grammar/handbook-page";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Англи хэлний дүрэм · SAT Workshop", robots: { index: false, follow: false } };

// Workshop → SAT → Англи хэлний дүрэм (owner request 2026-11-21): the whole English grammar handbook inside the SAT workshop,
// its path filtered to the topics the SAT mocks' Standard English Conventions questions test, the Mock tab on those questions.
// ?topic= picks the topic. Replaces the SAT-only grammar lesson book of 2026-11-20.
export default async function SatGrammarPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const data = await loadHandbook({ topic: (await searchParams).topic, exam: "sat", path: "/labs/sat-grammar" });
  return <HandbookBook data={data} back={{ href: "/workspace/workshop?exam=sat", label: "Workshop" }} eyebrow="SAT · дүрэм" filterLink={false}
    lead="Standard English Conventions асуултад гардаг дүрмийг SAT шүүлтүүрээр тэмдэглэсэн. Сэдэв бүрийг SAT mock-уудын асуултаар давтана уу." />;
}
