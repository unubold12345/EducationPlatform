import type { Metadata } from "next";
import { needTable, routeCut, SAT_MODULES, sectionTotal } from "@/modules/sat-workshop/catalog";
import { SatPlanner, type PlannerData } from "@/modules/sat-workshop/planner";
import { SatPage } from "@/modules/sat-workshop/shell";
import { satSectionScore } from "@/modules/pro-perks/scores";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Онооны төлөвлөгөө · SAT Workshop", robots: { index: false, follow: false } };

// Workshop → SAT → Онооны төлөвлөгөө (owner request 2026-11-20): open to everyone. The tables use the same unofficial curve
// as the Pro progress page, so a plan made here matches the estimate a finished mock gets there.
export default function SatScorePage() {
  const data = Object.fromEntries((["rw", "math"] as const).map(section => [section, {
    table: needTable(section, satSectionScore), total: sectionTotal(section), cut: routeCut(section), module: SAT_MODULES[section].questions,
  }])) as PlannerData;
  return <SatPage current="score" eyebrow="Score · 400–1600" title="Онооны төлөвлөгөө"
    lead="Зорилгын оноогоо сонгоход хэсэг бүрт хэдэн асуулт зөв хариулах, Module 1-д хэдийг авч хүнд модуль руу орохыг харуулна.">
    <SatPlanner data={data} />
  </SatPage>;
}
