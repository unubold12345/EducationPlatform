import Link from "next/link";
import type { ReactNode } from "react";
import { FrameHead, WorkshopFrame } from "@/components/workshop-frame";
import type { EeshInsights } from "./contracts";
import { workshopHref, workshopPages, type WorkshopPageId } from "./pages";
import styles from "./eesh.module.css";

// The ЭЕШ workshop frame (2026-11-21): the head of the TOEFL and JLPT reading Workshop pages (owner: those workshops are
// "really well designed so simple and good layout"); no links to the other workshops on a workshop page. The subject's
// overview opens with a hero and lists the subject's workshops as cards; every other page links back to the overview.

export type EeshFrameId = "overview" | "forecast" | "drill" | WorkshopPageId;

export function EeshFrame({ insights, current, eyebrow, title, lead, head, hero, note, children }: {
  insights: EeshInsights; current: EeshFrameId; eyebrow?: string; title?: string; lead?: ReactNode; head?: ReactNode; hero?: ReactNode;
  note?: ReactNode; children: ReactNode;
}) {
  // The time-management page's back link returns to its picker while a run is open (owner 2026-11-24).
  const back = current === "overview" ? { href: "/workspace/workshop?exam=eesh", label: "Workshop · ЭЕШ" }
    : { href: "/labs/eesh/" + insights.subject, label: `${insights.label} · ЭЕШ`, ...(current === "pace" ? { run: "Цагийн менежмент" } : {}) };
  return <WorkshopFrame back={back} head={hero ?? <FrameHead eyebrow={eyebrow ?? `ЭЕШ · ${insights.label}`} title={title ?? insights.label} lead={lead}>{head}</FrameHead>}>
    {children}
    {note ? <p className={styles.note}>{note}</p> : null}
  </WorkshopFrame>;
}

/** The overview's cards of the subject's workshops, like the mock cards of the TOEFL reading page. */
export function EeshWorkshopList({ insights }: { insights: EeshInsights }) {
  const { subject } = insights;
  return <section className={styles.section} aria-labelledby="eesh-workshops">
    <div className={styles.sectionHead}><h2 id="eesh-workshops">Workshop</h2></div>
    <ul className={styles.hub}>{workshopPages(subject).map(page => <li key={page.id}><Link className={styles.hubCard} href={workshopHref(subject, page.id)} prefetch={false}>
      <strong>{page.title}</strong><span className={styles.hubText}>{page.text}</span>
      <span className={styles.hubFoot}><span>{page.tag}</span><span className={styles.hubGo}>Нээх →</span></span>
    </Link></li>)}</ul>
  </section>;
}
