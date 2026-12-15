import "server-only";
import Link from "next/link";
import type { LanguageExam } from "./catalog";
import { hasLanguageStudy, languageStudyPlans } from "./service";
import styles from "./decks.module.css";

/**
 * The page-side check shared by the deck, Kana and Pinyin pages: the plan (that exam's plan: JLPT, HSK or TOPIK; the retired
 * Ази хэл and Гадаад хэл plans until they end). Returns the panel to show instead of the page, or null when the student may
 * study. The review route checks the same again. A timed sitting no longer closes these pages (owner 2026-12-15).
 */
export async function studyGate(userId: string, exam: LanguageExam, title: string) {
  const back = <Link className={styles.back} href={"/workspace/workshop?exam=" + exam}>← Workshop</Link>;
  if (!await hasLanguageStudy(userId, exam)) {
    return <div className={`wsp-page ${styles.page}`}>{back}<section className={styles.locked}><h1>{title}</h1>
      <p>Энэ хэсэг {languageStudyPlans(exam).join(", ")} багцад багтана.</p>
      <Link className={styles.lockedLink} href="/workspace/plans">Багц харах →</Link></section></div>;
  }
  return null;
}
