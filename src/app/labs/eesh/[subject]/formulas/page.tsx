import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EESH_FORMULAS, type FormulaSubject } from "@/modules/eesh-workshop/formulas-data";
import { eeshPageInsights, eeshPageMetadata } from "@/modules/eesh-workshop/page-access";
import { EeshFormulasView } from "@/modules/eesh-workshop/pages-view";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ subject: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return eeshPageMetadata((await params).subject, "formulas");
}

// Workshop → ЭЕШ → Томьёоны хуудас (owner request 2026-11-20): this site's formula sheet, ranked by how often each topic
// appeared on the papers. Public; no exam content.
export default async function EeshFormulasPage({ params }: Props) {
  const insights = eeshPageInsights((await params).subject, "formulas");
  const sections = insights ? EESH_FORMULAS[insights.subject as FormulaSubject] : undefined;
  if (!insights || !sections) notFound();
  return <EeshFormulasView insights={insights} sections={sections} />;
}
