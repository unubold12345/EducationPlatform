import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { layoutOptions } from "@/modules/exam-layouts/options";
import { previewMock, realOptions, type RealOption } from "@/modules/exam-layouts/real/catalog";
import { loadPreview } from "@/modules/exam-layouts/real/load";
import { RealSitting } from "@/modules/exam-layouts/real/sitting";

// A real mock in layout 1 or 5 (owner 2026-12-16: "1, 5 are good, but i want to preview all exams"). Local only.
export const dynamic = "force-dynamic";
type Params = { params: Promise<{ option: string; slug: string }>; searchParams: Promise<{ stage?: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { option, slug } = await params;
  const found = previewMock(slug);
  const name = layoutOptions.find(item => item.n === Number(option))?.name;
  return { title: found && name ? `Загвар ${option} · ${found.program.name} ${found.mock.label}` : "Загвар олдсонгүй" };
}

export default async function RealLayoutPage({ params, searchParams }: Params) {
  if (process.env.VERCEL) notFound();
  const { option, slug } = await params;
  const n = Number(option);
  if (!realOptions.includes(n as RealOption)) notFound();
  const exam = await loadPreview(slug, Number((await searchParams).stage ?? 0));
  if (!exam) notFound();
  return <RealSitting key={exam.slug + ":" + exam.stageIndex + ":" + n} option={n as RealOption} exam={exam} />;
}
