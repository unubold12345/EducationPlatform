import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { figureChoices } from "@/modules/eesh-workshop/catalog";
import { drillValue } from "@/modules/eesh-workshop/contracts";
import { eeshPageInsights, eeshPageMetadata, eeshViewer } from "@/modules/eesh-workshop/page-access";
import { EeshFiguresView } from "@/modules/eesh-workshop/pages-view";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ subject: string }>; searchParams: Promise<{ topic?: string; domain?: string; all?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return eeshPageMetadata((await params).subject, "figures");
}

// Workshop → ЭЕШ → Зураг, график (owner request 2026-11-20): the drill limited to questions with a figure, graph or table.
export default async function EeshFiguresPage({ params, searchParams }: Props) {
  const insights = eeshPageInsights((await params).subject, "figures");
  if (!insights) notFound();
  return <EeshFiguresView insights={insights} choices={figureChoices(insights)} viewer={await eeshViewer(insights)} initial={drillValue(await searchParams)} />;
}
