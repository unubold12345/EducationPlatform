import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { paceChoices } from "@/modules/eesh-workshop/catalog";
import { drillChoices } from "@/modules/eesh-workshop/contracts";
import { eeshPageInsights, eeshPageMetadata, eeshViewer } from "@/modules/eesh-workshop/page-access";
import { EeshPaceView } from "@/modules/eesh-workshop/pages-view";
import { paceTarget } from "@/modules/eesh-workshop/plan";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ subject: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return eeshPageMetadata((await params).subject, "pace");
}

// Workshop → ЭЕШ → Цагийн менежмент (owner request 2026-11-20): ten drill questions against the latest paper's pace.
export default async function EeshPacePage({ params }: Props) {
  const insights = eeshPageInsights((await params).subject, "pace");
  if (!insights) notFound();
  return <EeshPaceView insights={insights} choices={paceChoices(insights, drillChoices(insights))} viewer={await eeshViewer(insights)} target={paceTarget(insights.formats.at(-1)!)} />;
}
