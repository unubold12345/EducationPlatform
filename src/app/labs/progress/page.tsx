import type { Metadata } from "next";
import Link from "next/link";
import { requireUser } from "@/lib/session";
import { coachingAccess, progressReport } from "@/modules/pro-perks/service";
import { CoachingLocked, ProgressView } from "@/modules/pro-perks/progress";
import styles from "@/modules/pro-perks/pro.module.css";

export const metadata: Metadata = { title: "Ахиц ба таамаг · Workshop", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const WORKSHOP_TABS = ["ielts", "toefl", "sat"];

// Workshop → IELTS / TOEFL / SAT → Ахиц ба таамаг (owner request 2026-11-23; it was a Workspace rail tab at
// /workspace/progress, which now redirects here). Pro coaching (owner rules 2026-11-20): score forecast, section trends, pass
// marks, weak-spot plan, monthly report and study days for every exam except ЭЕШ. The plans are checked here on the server;
// only the exams they cover are read, and without one the page shows what Pro adds and reads no results.
export default async function ProgressPage({ searchParams }: { searchParams: Promise<{ exam?: string }> }) {
  const exam = (await searchParams).exam;
  const user = await requireUser("/labs/progress");
  const access = await coachingAccess(user.id);
  return <div className={"wsp-page " + styles.page}>
    <Link className="wsp-back" href={"/workspace/workshop" + (exam && WORKSHOP_TABS.includes(exam) ? "?exam=" + exam : "")}>← Workshop</Link>
    <header className={styles.head}>
      <div><h1>Ахиц ба таамаг</h1><p className={styles.muted}>Бүтэн mock болон дадлагын хариултаар тооцоолно. Дадлагын тооцоо, албан ёсны оноо биш.</p></div>
      {access ? <div className={styles.badges}>{access.plans.map(plan => <span key={plan.program} className={styles.badge}>{plan.title}</span>)}</div> : null}
    </header>
    {access ? <ProgressView report={await progressReport(user.id, access.exams)} exam={exam} covered={access.exams} /> : <CoachingLocked feature="progress" />}
  </div>;
}
