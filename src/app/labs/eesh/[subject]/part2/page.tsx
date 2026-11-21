import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { taskChoices } from "@/modules/eesh-workshop/catalog";
import { drillValue } from "@/modules/eesh-workshop/contracts";
import { eeshPageInsights, eeshPageMetadata, eeshViewer } from "@/modules/eesh-workshop/page-access";
import { EeshTaskView } from "@/modules/eesh-workshop/pages-view";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ subject: string }>; searchParams: Promise<{ topic?: string; domain?: string; all?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return eeshPageMetadata((await params).subject, "part2");
}

// Workshop → ЭЕШ → II хэсгийн даалгавар (owner request 2026-11-20): one whole Part II task at a time with its sub-questions.
// Names and counts only here; /api/labs/eesh-task picks a task this account may practise and the check API grades it.
export default async function EeshPart2Page({ params, searchParams }: Props) {
  const insights = eeshPageInsights((await params).subject, "part2");
  if (!insights) notFound();
  return <EeshTaskView insights={insights} kind="part2" choices={taskChoices(insights, "part2")} viewer={await eeshViewer(insights)} initial={drillValue(await searchParams)} />;
}
