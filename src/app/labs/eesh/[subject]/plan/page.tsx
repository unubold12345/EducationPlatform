import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { eeshForecast } from "@/modules/eesh-workshop/forecast";
import { eeshPageInsights, eeshPageMetadata, eeshViewer } from "@/modules/eesh-workshop/page-access";
import { EeshPlanView } from "@/modules/eesh-workshop/pages-view";
import { eeshStudentProgress } from "@/modules/eesh-workshop/service";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ subject: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return eeshPageMetadata((await params).subject, "plan");
}

// Workshop → ЭЕШ → Онооны төлөвлөгөө (owner request 2026-11-20): the forecast's points per topic and the student's own
// checked answers, ranked by the points each topic could add toward a target. An estimate only; the page says so.
export default async function EeshPlanPage({ params }: Props) {
  const insights = eeshPageInsights((await params).subject, "plan");
  const forecast = insights && eeshForecast(insights.subject);
  if (!insights || !forecast) notFound();
  const viewer = await eeshViewer(insights);
  const progress = viewer.userId ? await eeshStudentProgress(viewer.userId, insights) : null;
  return <EeshPlanView insights={insights} forecast={forecast} progress={progress} viewer={viewer} />;
}
