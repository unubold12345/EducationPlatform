import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HandbookBook, loadHandbook } from "@/modules/english-grammar/handbook-page";
import { eeshPageInsights, eeshPageMetadata } from "@/modules/eesh-workshop/page-access";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ subject: string }>; searchParams: Promise<{ topic?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return eeshPageMetadata((await params).subject, "grammar");
}

// Workshop → ЭЕШ → English → Англи хэлний дүрэм (owner request 2026-11-21): the whole English grammar handbook, its path
// filtered to the topics the ЭЕШ English papers test and the Mock tab on those papers' questions, laid out like the
// JLPT/HSK/TOPIK word decks. ?topic= picks the topic. English only; back to the English overview.
export default async function EeshGrammarPage({ params, searchParams }: Props) {
  const insights = eeshPageInsights((await params).subject, "grammar");
  if (!insights) notFound();
  const data = await loadHandbook({ topic: (await searchParams).topic, exam: "eesh", path: "/labs/eesh/english/grammar" });
  return <HandbookBook data={data} back={{ href: "/labs/eesh/" + insights.subject, label: insights.label + " · ЭЕШ" }} eyebrow="ЭЕШ · дүрэм" filterLink={false}
    lead={`${insights.papers} ЭЕШ хувилбарын дүрмийн асуултыг сэдэв бүрээр ангилсан. Сэдвээ сонгоод дүрмээ уншиж, дараа нь тэр хувилбаруудын асуултаар давтана уу.`} />;
}
