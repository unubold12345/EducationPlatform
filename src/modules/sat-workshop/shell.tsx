import type { ReactNode } from "react";
import { FrameHead, WorkshopFrame } from "@/components/workshop-frame";
import { SittingNotice } from "@/components/book-page";

/**
 * A SAT Workshop tool page (pacing, score planner), laid out like the TOEFL and JLPT reading Workshop pages (owner
 * 2026-11-21): a back link to the SAT tab of Workshop (which lists the SAT workshops), the page's head, then the tool with
 * its settings in a card on the right. No links to the other SAT workshops on the page.
 */
export function SatPage({ eyebrow, title, lead, children }: { current?: string; eyebrow: string; title: string; lead: string; children: ReactNode }) {
  return <WorkshopFrame back={{ href: "/workspace/workshop?exam=sat", label: "Workshop · SAT" }} head={<FrameHead eyebrow={eyebrow} title={title} lead={lead} />}>
    {children}
  </WorkshopFrame>;
}

/** Shown instead of a page that would help during a timed sitting (rules, pacing, Desmos). */
export function SittingPanel({ href }: { href: string }) {
  return <SittingNotice href={href} what="SAT workshop" />;
}
