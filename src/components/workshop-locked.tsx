import "server-only";
import Link from "next/link";
import { workshopPlanNames } from "@/modules/subscriptions/mock-access";
import styles from "@/modules/language-decks/decks.module.css";

/**
 * Shown instead of a Workshop page that the exam's plan opens (owner 2026-11-23: the TOEFL speaking and writing studios),
 * to a guest or an account without that plan. The same panel as the JLPT/HSK/TOPIK decks' `studyGate`; the page's APIs
 * check the plan again (`requireExamWorkshop`).
 */
export function WorkshopLocked({ exam, title, path, signedIn }: { exam: string; title: string; path: string; signedIn: boolean }) {
  return <div className={`wsp-page ${styles.page}`}>
    <Link className={styles.back} href={"/workspace/workshop?exam=" + exam}>← Workshop</Link>
    <section className={styles.locked}>
      <h1>{title}</h1>
      <p>Энэ хэсэг {workshopPlanNames(exam)} багцад багтана.{signedIn ? "" : " Багцтай бол нэвтэрнэ үү."}</p>
      {signedIn
        ? <Link className={styles.lockedLink} href={"/workspace/plans?exam=" + exam}>Багц харах →</Link>
        : <><Link className={styles.lockedLink} href={"/login?next=" + encodeURIComponent(path)}>Нэвтрэх →</Link>
          <Link className="text-link" href={"/workspace/plans?exam=" + exam}>Багц харах ↗</Link></>}
    </section>
  </div>;
}
