import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { taskChoices } from "@/modules/eesh-workshop/catalog";
import { drillValue } from "@/modules/eesh-workshop/contracts";
import { eeshPageInsights, eeshPageMetadata, eeshViewer } from "@/modules/eesh-workshop/page-access";
import { EeshTaskView } from "@/modules/eesh-workshop/pages-view";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ subject: string }>; searchParams: Promise<{ topic?: string; domain?: string; all?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return eeshPageMetadata((await params).subject, "reading");
}

// Workshop → ЭЕШ → Англи хэл → Текст ба даалгавар (owner request 2026-11-20): a whole reading, dialogue or word-bank task
// with tips for its question type. English only; the task and check APIs decide what this account may see.
export default async function EeshReadingPage({ params, searchParams }: Props) {
  const insights = eeshPageInsights((await params).subject, "reading");
  if (!insights) notFound();
  return <EeshTaskView insights={insights} kind="reading" choices={taskChoices(insights, "reading")} viewer={await eeshViewer(insights)} initial={drillValue(await searchParams)} />;
}
