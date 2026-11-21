import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { drillValue } from "@/modules/eesh-workshop/contracts";
import { eeshPageInsights, eeshPageMetadata, eeshViewer } from "@/modules/eesh-workshop/page-access";
import { EeshYearsView } from "@/modules/eesh-workshop/pages-view";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ subject: string }>; searchParams: Promise<{ topic?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return eeshPageMetadata((await params).subject, "years");
}

// Workshop → ЭЕШ → Жилээр харьцуулах (owner request 2026-11-20): one question of a topic from each year, in year order.
export default async function EeshYearsPage({ params, searchParams }: Props) {
  const insights = eeshPageInsights((await params).subject, "years");
  if (!insights) notFound();
  const { topic } = await searchParams;
  return <EeshYearsView insights={insights} viewer={await eeshViewer(insights)} initial={drillValue({ topic })} />;
}
