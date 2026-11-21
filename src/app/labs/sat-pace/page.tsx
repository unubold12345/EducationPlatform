import type { Metadata } from "next";
import { practiceDuringMockAllowed } from "@/lib/local-pilot";
import { getSession } from "@/lib/session";
import { activeTimedSitting } from "@/modules/exams/active-sitting";
import { examDefinitions } from "@/modules/exams/definitions";
import { freeMocksOf } from "@/modules/exams/free/catalog";
import { hubAccess } from "@/modules/subscriptions/mock-access";
import { SatPace } from "@/modules/sat-workshop/pace";
import { SatPage, SittingPanel } from "@/modules/sat-workshop/shell";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Цагийн менежмент · SAT Workshop", robots: { index: false, follow: false } };

// Workshop → SAT → Цагийн менежмент (owner request 2026-11-20): questions from the SAT mocks the student may practise,
// against the real module's time per question. The count of open mocks is display only; the pace API decides.
export default async function SatPacePage() {
  const session = await getSession();
  const sitting = session && !practiceDuringMockAllowed() ? await activeTimedSitting(session.user.id) : null;
  const full = examDefinitions.filter(exam => exam.program === "sat").map(exam => exam.slug);
  const access = session ? await hubAccess(session.user.id, full, "sat") : null;
  const open = freeMocksOf("sat").length + (access ? full.filter(slug => access.practice(slug)).length : 0);
  return <SatPage current="pace" eyebrow="Pacing · Digital SAT" title="Цагийн менежмент"
    lead="Бодит шалгалтад Reading & Writing-ийн асуулт бүрт дунджаар 71 секунд, Math-д 95 секунд ногддог. Асуултуудыг нэг нэгээр нь бодож, хаана цаг алдаж байгаагаа харна уу.">
    {sitting ? <SittingPanel href={sitting.href} /> : <SatPace signedIn={Boolean(session)} open={open} loginHref={"/login?next=" + encodeURIComponent("/labs/sat-pace")} />}
  </SatPage>;
}
