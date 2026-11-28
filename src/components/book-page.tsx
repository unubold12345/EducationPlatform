import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/modules/workspace/icons";
import type { LessonPoint, LessonTable } from "@/modules/sat-workshop/lessons";
import styles from "./book-page.module.css";

// A Workshop book page on the server (owner 2026-11-21: make the grammar and SAT workshops like the IELTS, TOEFL, JLPT, HSK
// and TOPIK ones): the JLPT/HSK/TOPIK deck page's layout (language-decks/client.tsx) for a book of topics. Back link, a hero
// (eyebrow, title, stats, actions, progress ring), the numbered topic path on the left, the open topic on the right with
// segmented tabs, the previous and next topic, fine print. The interactive parts are in book-client.tsx.

export type BookStat = { label: string; value: ReactNode };
export type PagerLink = { href: string; title: string } | null;

/** The page: back link, hero, then the path beside the lesson (or `children` alone, e.g. during a timed sitting). */
export function BookPage({ back, hero, path, children, below }: {
  back: { href: string; label: string }; hero: ReactNode; path?: ReactNode; children: ReactNode; below?: ReactNode;
}) {
  return <div className={`wsp-page ${styles.page}`}>
    <Link className={styles.back} href={back.href} prefetch={false}><Icon name="arrow" size={15} className={styles.backIcon} />{back.label}</Link>
    {hero}
    {path ? <div className={styles.layout}>{path}<section className={styles.lesson} aria-labelledby="book-lesson-title">{children}</section></div> : children}
    {below ? <div id="book-below" className={styles.below}>{below}</div> : null}
  </div>;
}

/** The hero: what the book is, its numbers, the main actions and (client) the progress ring. */
export function BookHero({ eyebrow, title, lead, stats, actions, ring }: {
  eyebrow: string; title: string; lead?: string; stats: BookStat[]; actions?: ReactNode; ring?: ReactNode;
}) {
  return <header className={styles.hero}>
    <div className={styles.heroMain}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h1>{title}</h1>
      {lead ? <p className={styles.heroLead}>{lead}</p> : null}
      <dl className={styles.heroStats}>{stats.map(stat => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}</dl>
      {actions ? <div className={styles.heroActions}>{actions}</div> : null}
    </div>
    {ring}
  </header>;
}

/** The open topic's head: "N-р сэдэв", the title, one meta line, the summary and where the exams use it. */
export function LessonHead({ eyebrow, title, meta, summary, extra }: { eyebrow: string; title: string; meta?: ReactNode; summary?: string; extra?: ReactNode }) {
  return <div className={styles.lessonHead}>
    <p className={styles.eyebrow}>{eyebrow}</p>
    <h2 id="book-lesson-title">{title}</h2>
    {meta ? <p className={styles.lessonMeta}>{meta}</p> : null}
    {summary ? <p className={styles.lessonSummary}>{summary}</p> : null}
    {extra}
  </div>;
}

/** The rules tab: the form table, the rules as cards (each with its ✓ and ✕ example), the tip, the way on. */
export function RuleCards({ forms, points, tip, tipLabel = "Зөвлөгөө", locked, action }: {
  forms?: LessonTable; points?: LessonPoint[]; tip?: string; tipLabel?: string; locked?: ReactNode; action?: ReactNode;
}) {
  if (!points) return <div className={styles.locked}>{locked}</div>;
  return <>
    {forms ? <section className={styles.forms} aria-label={forms.title ?? "Бүтэц"}>
      <h3 className={styles.cardTitle}>{forms.title ?? "Бүтэц"}</h3>
      <div className={styles.formsTable} lang="en"><table>
        <thead><tr>{forms.head.map((cell, column) => <th key={column} scope="col">{cell}</th>)}</tr></thead>
        <tbody>{forms.rows.map((row, line) => <tr key={line}>{row.map((cell, column) => column === 0 ? <th key={column} scope="row">{cell}</th> : <td key={column}>{cell}</td>)}</tr>)}</tbody>
      </table></div>
    </section> : null}
    <ol className={styles.rules} aria-label="Дүрэм">{points.map((point, index) => <li key={index}>
      <p className={styles.ruleText}><b aria-hidden="true">{index + 1}</b><span>{point.rule}</span></p>
      {point.good || point.bad ? <div className={styles.examples}>
        {point.good ? <p data-kind="good"><b aria-label="Зөв">✓</b><span lang="en">{point.good}</span></p> : null}
        {point.bad ? <p data-kind="bad"><b aria-label="Буруу">✕</b><span lang="en">{point.bad}</span></p> : null}
      </div> : null}
    </li>)}</ol>
    {tip ? <p className={styles.tip}><strong>{tipLabel}. </strong>{tip}</p> : null}
    {action ? <div className={styles.panelActions}>{action}</div> : null}
  </>;
}

/** A locked block: what the topic holds and the plan or sign-in button. */
export function LockedNote({ children }: { children: ReactNode }) {
  return <div className={styles.locked}>{children}</div>;
}

/** The previous and next topic under the lesson. */
export function LessonNav({ prev, next }: { prev?: PagerLink; next?: PagerLink }) {
  if (!prev && !next) return null;
  return <nav className={styles.lessonNav} aria-label="Сэдэв солих">
    {prev ? <Link className={styles.secondary} href={prev.href} prefetch={false} scroll={false} title={prev.title}><span>← Өмнөх сэдэв</span></Link> : <span />}
    {next ? <Link className={styles.secondary} href={next.href} prefetch={false} scroll={false} title={next.title}><span>Дараах сэдэв →</span></Link> : null}
  </nav>;
}

export function Fine({ children }: { children: ReactNode }) {
  return <p className={styles.fine}>{children}</p>;
}

/** Shown instead of the study help during a timed sitting. */
export function SittingNotice({ href, what = "Энэ хэсэг" }: { href: string; what?: string }) {
  return <section className={styles.sitting}><h2>Эхлээд шалгалтаа дуусгана уу</h2>
    <p>Цагтай шалгалт явагдаж байхад {what} нээгдэхгүй. Шалгалт дуусмагц үргэлжлүүлнэ үү.</p>
    <Link className={styles.primary} href={href}>Шалгалт руу буцах →</Link></section>;
}

/** Button and link looks for the pages that use these pieces. */
export const bookButton = { primary: styles.primary, secondary: styles.secondary };
