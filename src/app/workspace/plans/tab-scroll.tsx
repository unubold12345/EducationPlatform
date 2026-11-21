"use client";
import { useEffect } from "react";

/** On phones the exam tabs are one sideways-scrolling row: bring the chosen tab into view (only that row scrolls, never the page). */
export function ScrollActiveTab({ navId, active }: { navId: string; active: string }) {
  useEffect(() => {
    const nav = document.getElementById(navId);
    const tab = nav?.querySelector<HTMLElement>("[aria-current]");
    if (!nav || !tab || nav.scrollWidth <= nav.clientWidth) return;
    nav.scrollLeft = Math.max(0, tab.offsetLeft - (nav.clientWidth - tab.offsetWidth) / 2);
  }, [navId, active]);
  return null;
}
