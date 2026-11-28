import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FrameHead, WorkshopFrame } from "@/components/workshop-frame";
import { SittingNotice } from "@/components/book-page";
import { practiceDuringMockAllowed } from "@/lib/local-pilot";
import { getSession } from "@/lib/session";
import { activeTimedSitting } from "@/modules/exams/active-sitting";
import { isLanguageExam } from "@/modules/language-decks/catalog";
import { studyGate } from "@/modules/language-decks/gate";
import { isPaceExam, PACE_COPY } from "@/modules/pace/catalog";
import { paceMocks } from "@/modules/pace/service";
import { PaceTrainer } from "@/modules/pace/trainer";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Цагийн менежмент · Workshop", robots: { index: false, follow: false } };

// Workshop → <exam> → Цагийн менежмент (owner requests 2026-11-24): one timed section of a mock the student may practise,
// whole and in order, against the real section's time. The list is display only; the pace API checks access, the plan
// (JLPT, HSK, TOPIK) and the open sitting again on every request.
export default async function PacePage({ params }: { params: Promise<{ exam: string }> }) {
  const { exam } = await params;
  if (!isPaceExam(exam)) notFound();
  const copy = PACE_COPY[exam];
  // During a run the back link returns to this page's picker (owner 2026-11-24).
  const back = { href: "/workspace/workshop?exam=" + exam, label: "Workshop · " + exam.toUpperCase(), run: "Цагийн менежмент" };
  const head = <FrameHead eyebrow={copy.eyebrow} title="Цагийн менежмент" lead={copy.lead} />;
  const session = await getSession();
  if (!session) return <WorkshopFrame back={back} head={head}>
    <p><Link className="button" href={"/login?next=" + encodeURIComponent("/labs/pace/" + exam)}>Нэвтрэх →</Link></p>
  </WorkshopFrame>;
  // JLPT, HSK and TOPIK workshops need that exam's plan (and close during a timed sitting), like their other pages.
  if (isLanguageExam(exam)) {
    const gate = await studyGate(session.user.id, exam, "Цагийн менежмент");
    if (gate) return gate;
  }
  const sitting = practiceDuringMockAllowed() ? null : await activeTimedSitting(session.user.id);
  return <WorkshopFrame back={back} head={head}>
    {sitting ? <SittingNotice href={sitting.href} what="Цагийн менежмент" /> : <PaceTrainer exam={exam} mocks={await paceMocks(session.user.id, exam)} />}
  </WorkshopFrame>;
}
