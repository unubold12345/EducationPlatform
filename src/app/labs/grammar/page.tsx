import type { Metadata } from "next";
import { HandbookBook, loadHandbook } from "@/modules/english-grammar/handbook-page";
import { EXAM_NAMES, isHandbookExam } from "@/modules/english-grammar/handbook-shared";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Англи хэлний дүрэм · Workshop", robots: { index: false, follow: false } };

// Workshop → IELTS / TOEFL → Англи хэлний дүрэм (owner request 2026-11-21): the whole grammar handbook, each topic with the
// exams that use it and the mocks' own questions on it, laid out like the JLPT/HSK/TOPIK word decks. ?topic= picks the topic,
// ?exam= presets the filter, the Mock tab and the way back.
export default async function GrammarHandbookPage({ searchParams }: { searchParams: Promise<{ topic?: string; exam?: string }> }) {
  const { topic, exam: asked } = await searchParams;
  const exam = isHandbookExam(asked) ? asked : null;
  const data = await loadHandbook({ topic, exam, path: "/labs/grammar" });
  return <HandbookBook data={data} back={{ href: "/workspace/workshop" + (exam ? "?exam=" + exam : ""), label: "Workshop" }}
    eyebrow={exam ? `${EXAM_NAMES[exam]} · дүрэм` : "Англи хэл · дүрэм"} />;
}
