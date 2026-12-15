import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSession } from "@/lib/session";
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
// display only; the pace API checks the paper's access (free paper, plan, purchase) on every request and refuses the paper
// being sat. The page itself stays open during a timed sitting (owner 2026-12-15).
export default async function EeshPacePage({ params }: Props) {
  const insights = eeshPageInsights((await params).subject, "pace");
  if (!insights) notFound();
  const key = `eesh-${insights.subject}` as PaceEeshKey;
  const session = await getSession();
  return <EeshFrame insights={insights} current="pace" eyebrow={`ЭЕШ · ${insights.label}`} title="Цагийн менежмент">
    {!session ? <p><Link className="button" href={"/login?next=" + encodeURIComponent(pacePath(key))}>Нэвтрэх →</Link></p>
      : <PaceTrainer exam={key} mocks={await paceMocks(session.user.id, key)} />}
  </EeshFrame>;
}
