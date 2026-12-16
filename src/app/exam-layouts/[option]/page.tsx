import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LayoutPreview } from "@/modules/exam-layouts/preview";
import { layoutOptions } from "@/modules/exam-layouts/options";

// Layout previews for the owner to choose from (2026-12-16). Local only: a hosted build answers 404.
export async function generateMetadata({ params }: { params: Promise<{ option: string }> }): Promise<Metadata> {
  const option = layoutOptions[Number((await params).option) - 1];
  return { title: option ? `Загвар ${option.n} · ${option.name}` : "Загвар олдсонгүй" };
}

export default async function ExamLayoutPage({ params, searchParams }: { params: Promise<{ option: string }>; searchParams: Promise<{ s?: string }> }) {
  if (process.env.VERCEL) notFound();
  const n = Number((await params).option);
  if (!layoutOptions.some(option => option.n === n)) notFound();
  const section = (await searchParams).s === "math" ? "math" : "reading";
  return <LayoutPreview option={n} section={section} />;
}
