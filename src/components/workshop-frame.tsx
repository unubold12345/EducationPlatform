import Link from "next/link";
import type { ReactNode } from "react";
import { RunBackLink } from "./workshop-back";
import styles from "./workshop-frame.module.css";

// A Workshop tool page (ЭЕШ, SAT pacing and score planner), laid out like the TOEFL and JLPT/HSK/TOPIK Workshop pages (owner
// 2026-11-21: those workshops are "really well designed so simple and good layout"): back to Workshop, the eyebrow, the
// title and one line, then the content. A tool keeps its settings in a card on the right, like the JLPT reading page. No
// links to the other workshops on a workshop page (owner request 2026-11-21).

/** `back.run` names the trainer while one of its runs is open (?section=): the link then returns to the trainer's picker. */
export function WorkshopFrame({ back, head, children }: { back: { href: string; label: string; run?: string }; head: ReactNode; children: ReactNode }) {
  return <div className={`wsp-page ${styles.frame}`}>
    {back.run ? <RunBackLink className={styles.back} href={back.href} label={back.label} run={back.run} />
      : <Link className={styles.back} href={back.href} prefetch={false}>← {back.label}</Link>}
    {head}
    {children}
  </div>;
}

/** A frame page's head: eyebrow, title, one line. */
export function FrameHead({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead?: ReactNode; children?: ReactNode }) {
  return <header className={styles.head}><p className={styles.eyebrow}>{eyebrow}</p><h1>{title}</h1>{lead ? <p>{lead}</p> : null}{children}</header>;
}
