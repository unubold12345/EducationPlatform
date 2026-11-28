import type { ReactNode } from "react";

// The homepage wrapper. Sections used to fade and slide up as they scrolled in; that motion was removed on
// 2026-11-25 (owner: no templated "AI" look), so sections simply sit on the page. `data-reveal` marks stay harmless.
export function HomeMotion({ children, className = "home-page" }: { children: ReactNode; className?: string }) {
  return <div className={"container " + className}>{children}</div>;
}
