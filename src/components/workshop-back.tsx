"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

/**
 * A trainer page's back link (owner 2026-11-24: leaving a time-management exercise went to the Workshop, not back to the
 * trainer). While a run is open its address carries ?section=, and the link steps back to the trainer's picker, which is
 * always the history entry under a run; otherwise it is the frame's usual link.
 */
export function RunBackLink({ className, href, label, run }: { className: string; href: string; label: string; run: string }) {
  const inRun = useSearchParams().has("section"), pathname = usePathname();
  if (inRun) return <a className={className} href={pathname} onClick={event => { event.preventDefault(); window.history.back(); }}>← {run}</a>;
  return <Link className={className} href={href} prefetch={false}>← {label}</Link>;
}
