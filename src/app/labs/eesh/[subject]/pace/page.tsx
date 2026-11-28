import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SittingNotice } from "@/components/book-page";
import { practiceDuringMockAllowed } from "@/lib/local-pilot";
import { getSession } from "@/lib/session";
import { activeTimedSitting } from "@/modules/exams/active-sitting";
import { EeshFrame } from "@/modules/eesh-workshop/frame";
import { eeshPageInsights, eeshPageMetadata } from "@/modules/eesh-workshop/page-access";
import { pacePath, type PaceEeshKey } from "@/modules/pace/catalog";
import { paceMocks } from "@/modules/pace/service";
import { PaceTrainer } from "@/modules/pace/trainer";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ subject: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return eeshPageMetadata((await params).subject, "pace");
}

// Workshop → ЭЕШ → Цагийн менежмент. Since 2026-11-24 (owner: "for ЭЕШ's time management make it like other exams") the
// shared trainer: one of the subject's papers, whole, on its printed time, instead of ten drill questions. The list is
// display only; the pace API checks the paper's access (free paper, plan, purchase) and the open sitting on every request.
export default async function EeshPacePage({ params }: Props) {
  const insights = eeshPageInsights((await params).subject, "pace");
  if (!insights) notFound();
  const key = `eesh-${insights.subject}` as PaceEeshKey, latest = insights.formats.at(-1)!;
  const lead = `Mock-оос нэгийг сонгоод бүтэн тестийг бодит хугацаанд нь (${latest.year} он: ${latest.minutes} минут) эхнээс нь дуустал хийнэ. Асуулт, хэсэг бүрт зарцуулсан хугацаагаа харна.`;
  const session = await getSession();
  const sitting = session && !practiceDuringMockAllowed() ? await activeTimedSitting(session.user.id) : null;
  return <EeshFrame insights={insights} current="pace" eyebrow={`ЭЕШ · ${insights.label}`} title="Цагийн менежмент" lead={lead}>
    {!session ? <p><Link className="button" href={"/login?next=" + encodeURIComponent(pacePath(key))}>Нэвтрэх →</Link></p>
      : sitting ? <SittingNotice href={sitting.href} what="Цагийн менежмент" />
        : <PaceTrainer exam={key} mocks={await paceMocks(session.user.id, key)} />}
  </EeshFrame>;
}
