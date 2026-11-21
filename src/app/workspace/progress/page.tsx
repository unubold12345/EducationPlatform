import type { Metadata } from "next";
import { requireUser } from "@/lib/session";
import { coachingAccess, progressReport } from "@/modules/pro-perks/service";
import { CoachingLocked, ProgressView } from "@/modules/pro-perks/progress";
import styles from "@/modules/pro-perks/pro.module.css";

export const metadata: Metadata = { title: "Ахиц ба таамаг" };
export const dynamic = "force-dynamic";

// Pro coaching (owner rules 2026-11-20): score forecast, section trends, pass marks, weak-spot plan, monthly report and study
// days for every exam except ЭЕШ. The plans are checked here on the server; only the exams they cover are read, and
// without one the page shows what Pro adds and reads no results.
export default async function ProgressPage({ searchParams }: { searchParams: Promise<{ exam?: string }> }) {
  const user = await requireUser("/workspace/progress");
  const access = await coachingAccess(user.id);
  return <div className={"wsp-page " + styles.page}>
    <header className={styles.head}>
      <div><h1>Ахиц ба таамаг</h1><p className={styles.muted}>Бүтэн mock болон дадлагын хариултаар тооцоолно (ЭЕШ-ээс бусад). Дадлагын тооцоо, албан ёсны оноо биш.</p></div>
      {access ? <span className={styles.badge}>{access.plans.map(plan => plan.title).join(" · ")}</span> : null}
    </header>
    {access ? <ProgressView report={await progressReport(user.id, access.exams)} exam={(await searchParams).exam} /> : <CoachingLocked feature="progress" />}
  </div>;
}
