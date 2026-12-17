"use client";
/**
 * The page's first `popstate` listener, for the leave question of a running sitting (sitting-cover.tsx, owner
 * 2026-12-17). Listeners on `window` run in the order they were added, and the App Router, whose listener is added when
 * the app starts, unmounts the page inside it; so this one is added when this module loads, before the router's. The
 * root layout renders `BackGuardRoot` so the module loads with every first page.
 */
type Guard = (event: PopStateEvent) => void;
type Hub = { guard: Guard | null };

const hub: Hub = typeof window === "undefined" ? { guard: null } : (() => {
  // Kept on `window` so a module reload in development finds the listener it already added.
  const holder = window as unknown as { __edulabBackGuard?: Hub };
  if (!holder.__edulabBackGuard) {
    const made: Hub = { guard: null };
    window.addEventListener("popstate", event => made.guard?.(event), true);
    holder.__edulabBackGuard = made;
  }
  return holder.__edulabBackGuard;
})();

/** Puts `guard` first in line for Back and Forward; the returned function takes it away again. */
export function holdBack(guard: Guard) {
  hub.guard = guard;
  return () => { if (hub.guard === guard) hub.guard = null; };
}

export function BackGuardRoot() {
  return null;
}
