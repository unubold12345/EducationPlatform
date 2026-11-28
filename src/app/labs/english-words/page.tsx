import type { Metadata } from "next";
import Link from "next/link";
import { requireUser } from "@/lib/session";
import { activeTimedSitting } from "@/modules/exams/active-sitting";
import { englishWordsPath, findEnglishWordLevel, isEnglishWordExam, isEnglishWordLevel } from "@/modules/english-words/catalog";
import { EnglishWords } from "@/modules/english-words/client";
import { englishWordAccess, englishWordPlans, openEnglishWords } from "@/modules/english-words/service";
import styles from "@/modules/language-decks/decks.module.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Академик үгс · Workshop", robots: { index: false, follow: false } };

type Props = { searchParams: Promise<{ exam?: string; level?: string }> };

// Workshop → IELTS / TOEFL / SAT → «Академик үгс» (owner request 2026-11-28): one level's lessons and the add-to-Vocabulary
// buttons. ?level=pro opens the Pro deck; ?exam= only picks the tab the back link returns to. Basic needs an IELTS, TOEFL or SAT
// plan, Pro a Pro plan of those exams, and neither opens during a timed sitting; the add route checks all of it again.
export default async function EnglishWordsPage({ searchParams }: Props) {
  const query = await searchParams;
  const exam = isEnglishWordExam(query.exam) ? query.exam : "ielts";
  const level = isEnglishWordLevel(query.level) ? query.level : "basic";
  // Sign-in returns to the exam's Workshop tab (the login page only returns to /workspace, /exams and checkout paths).
  const user = await requireUser(`/workspace/workshop?exam=${exam}`);
  const access = await englishWordAccess(user.id);
  const back = <Link className={styles.back} href={"/workspace/workshop?exam=" + exam}>← Workshop</Link>;
  if (!access[level]) {
    return <div className={`wsp-page ${styles.page}`}>{back}<section className={styles.locked} data-english-words-locked={level}>
      <h1>{findEnglishWordLevel(level).heading}</h1>
      <p>{findEnglishWordLevel(level).text}. Энэ хэсэг {englishWordPlans(level).join(", ")} багцад багтана.</p>
      <Link className={styles.lockedLink} href="/workspace/plans">Багц харах →</Link>
      {level === "pro" && access.basic ? <Link href={englishWordsPath(exam)}>Basic академик үгс руу →</Link> : null}
    </section></div>;
  }
  const sitting = await activeTimedSitting(user.id);
  if (sitting) {
    return <div className={`wsp-page ${styles.page}`}>{back}<section className={styles.locked}><h1>{findEnglishWordLevel(level).heading}</h1>
      <p>Цагтай шалгалт явагдаж байхад энэ хэсэг нээгдэхгүй.</p><Link className={styles.lockedLink} href={sitting.href}>Шалгалт руу буцах →</Link></section></div>;
  }
  const { deck, saved, total, limit } = await openEnglishWords(user.id, level);
  return <EnglishWords exam={exam} deck={deck} access={access} initialSaved={saved} bank={{ total, limit }} />;
}
