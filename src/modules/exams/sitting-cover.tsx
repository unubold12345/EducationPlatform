"use client";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { WordCatch } from "@/modules/vocabulary/word-catch";
import { holdBack } from "./back-guard";
import styles from "./sitting-cover.module.css";

/** Seconds between pressing start and the timed sitting opening (owner 2026-12-17). */
export const START_COUNTDOWN = 30;

const unchanging = () => () => {};
// The covers go into the Workspace root: its palette and fonts, and outside the sitting's container queries, which pin
// `position: fixed` to the sitting.
function useRoot() {
  return useSyncExternalStore(unchanging, () => document.querySelector<HTMLElement>(".wsp") ?? document.body, () => null);
}

/**
 * The 30 seconds before a timed sitting (owner 2026-12-17: "Add 30 Second timer before exam begins with start now
 * button"). It runs before the sitting is created, so it takes nothing from the exam's time: the server starts the
 * sitting's clock when `POST /api/mock-attempts` creates it, at «Одоо эхлэх» or at zero. The add-word key and its tip
 * are shown here too, where the sitting will have them, so the tip is read before the clock runs.
 */
export function StartCountdown({ onStart, onCancel, onTipClose }: { onStart: () => void; onCancel: () => void; onTipClose: () => void }) {
  const root = useRoot();
  const id = useId();
  const [left, setLeft] = useState(START_COUNTDOWN);
  const [started, setStarted] = useState(false);
  const fired = useRef(false);
  const startNow = useRef<HTMLButtonElement>(null);
  const latest = useRef(onStart);
  useEffect(() => { latest.current = onStart; });

  useEffect(() => {
    const end = Date.now() + START_COUNTDOWN * 1000;
    const tick = () => {
      const rest = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(rest);
      if (rest === 0 && !fired.current) { fired.current = true; setStarted(true); latest.current(); }
    };
    const timer = window.setInterval(tick, 200);
    return () => window.clearInterval(timer);
  }, []);

  // Focus starts on «Одоо эхлэх» unless the key's tip is up; the tip holds it until it is closed.
  useEffect(() => { if (!document.querySelector("[data-word-tip]")) startNow.current?.focus({ preventScroll: true }); }, []);

  function now() {
    if (fired.current) return;
    fired.current = true;
    setStarted(true);
    onStart();
  }
  function tipClosed() {
    onTipClose();
    startNow.current?.focus({ preventScroll: true });
  }

  if (!root) return null;
  return createPortal(<div className={styles.cover} role="dialog" aria-modal="true" aria-labelledby={id + "-title"} aria-describedby={id + "-text"} data-start-countdown=""
    onKeyDown={event => { if (event.key === "Escape" && !started) { event.preventDefault(); onCancel(); } }}>
    <div className={styles.panel}>
      <p className={styles.eyebrow} id={id + "-title"}>Шалгалт эхлэхэд</p>
      <div className={styles.dial} data-soon={left <= 5 ? "" : undefined}>
        <svg viewBox="0 0 120 120" aria-hidden="true"><circle className={styles.track} cx="60" cy="60" r="56" /><circle className={styles.drain} cx="60" cy="60" r="56" pathLength={100} /></svg>
        <span className={styles.count} role="timer" aria-label={`${left} секунд`}>{left}</span>
        <span className={styles.unit} aria-hidden="true">секунд</span>
      </div>
      <p className={styles.text} id={id + "-text"}>Бэлэн болмогц эхлүүлнэ үү. Эхэлсний дараа цаг зогсохгүй; өөр цонх руу шилжвэл дэлгэц хаагдаж, хугацаа үргэлжилнэ.</p>
      <div className={styles.actions}>
        <button ref={startNow} type="button" className={styles.go} onClick={now} disabled={started} aria-busy={started}>{started ? "Нээж байна…" : "Одоо эхлэх"}</button>
        <button type="button" className={styles.cancel} onClick={onCancel} disabled={started}>Болих</button>
      </div>
    </div>
    <WordCatch sitting onTipClose={tipClosed} />
  </div>, root);
}

/**
 * The cover over a running sitting the student has left (owner 2026-12-17: "make whole screen pause with resume button
 * if user goes to other page tab or desktop apps"): another tab, a minimised window or another app hides the questions
 * until «Үргэлжлүүлэх». Only the screen pauses. The sitting's clock is the server's and keeps running (AGENTS.md: no
 * timer bypasses), so the cover shows it. Focus inside the page's own frame (the Desmos calculator) is not leaving.
 */
export function SittingPause({ clock }: { clock: ReactNode }) {
  const root = useRoot();
  const id = useId();
  const [paused, setPaused] = useState(false);
  const pausedNow = useRef(false);
  const back = useRef<HTMLElement | null>(null);
  const resume = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const leave = () => {
      if (pausedNow.current) return;
      pausedNow.current = true;
      const active = document.activeElement;
      back.current = active instanceof HTMLElement && active !== document.body ? active : null;
      setPaused(true);
    };
    const hidden = () => { if (document.visibilityState === "hidden") leave(); };
    const unfocused = () => { if (document.visibilityState === "hidden" || !document.hasFocus()) leave(); };
    // A blur that only moves focus into a frame on the page leaves the document focused.
    const blur = () => { window.setTimeout(unfocused, 0); };
    // Once focus is in a frame, leaving the browser from there sends the page no blur, so the focus is also checked
    // every second.
    const timer = window.setInterval(unfocused, 1000);
    document.addEventListener("visibilitychange", hidden);
    window.addEventListener("blur", blur);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", hidden);
      window.removeEventListener("blur", blur);
    };
  }, []);

  // While it is up no key reaches the sitting (J/K/F, A–E, arrows): Tab and Enter stay on «Үргэлжлүүлэх».
  useEffect(() => {
    if (!paused) return;
    resume.current?.focus({ preventScroll: true });
    const keys = (event: KeyboardEvent) => {
      const inside = (event.target as Element | null)?.closest?.("[data-sitting-pause]");
      event.stopPropagation();
      if (!inside || event.key === "Tab") {
        event.preventDefault();
        resume.current?.focus({ preventScroll: true });
      }
    };
    window.addEventListener("keydown", keys, true);
    return () => window.removeEventListener("keydown", keys, true);
  }, [paused]);

  function carryOn() {
    pausedNow.current = false;
    setPaused(false);
    if (back.current?.isConnected) back.current.focus({ preventScroll: true });
    back.current = null;
  }

  if (!paused || !root) return null;
  // `data-over-tip`: it covers the add-word tip too, and the tip lets its keys through.
  return createPortal(<div className={`${styles.cover} ${styles.pause}`} role="dialog" aria-modal="true" aria-labelledby={id + "-title"} aria-describedby={id + "-text"}
    data-sitting-pause="" data-over-tip="">
    <div className={styles.panel}>
      <p className={styles.eyebrow} id={id + "-title"}>Дэлгэц түр хаагдлаа</p>
      <div className={styles.clock}>{clock}</div>
      <p className={styles.text} id={id + "-text"}>Шалгалтын цонхноос гарсан тул асуултуудыг нуулаа. Цаг зогсохгүй, хугацаа үргэлжилж байна.</p>
      <div className={styles.actions}>
        <button ref={resume} type="button" className={styles.go} onClick={carryOn}>Үргэлжлүүлэх</button>
      </div>
    </div>
  </div>, root);
}

type Entry = { key: string; index: number };
type NavigationLike = { currentEntry: Entry | null; entries(): Entry[] };
type Leave = { kind: "back"; delta: number } | { kind: "reload" } | { kind: "link"; href: string };

/**
 * Asks before a running sitting is left by accident (owner 2026-12-17: "prevent students accidently exit the exam
 * clicking back button or refresh the page, so it asks confirmation"). Back and Forward (buttons, Alt+arrows, the
 * mouse's side buttons, a phone's back gesture), F5 / Ctrl+R and a same-tab link open this dialog; the sitting stays
 * until «Гарах». Back is caught after the browser has moved: back-guard.tsx hears it before the router, which is kept
 * from following, and the page steps back to the sitting's entry. The browser's own reload button, closing the tab and typing an address cannot be shown a page
 * dialog; the runners' `beforeunload` asks the browser's question for those. Leaving changes nothing on the server: the
 * clock runs on, and the sitting reopens from its exam page.
 */
export function SittingLeaveGuard({ clock, onLeave }: { clock: ReactNode; onLeave: (going: boolean) => void }) {
  const root = useRoot();
  const id = useId();
  const router = useRouter();
  const [ask, setAsk] = useState<Leave | null>(null);
  const allow = useRef(false);
  const back = useRef<HTMLElement | null>(null);
  const stay = useRef<HTMLButtonElement>(null);
  const leaveButton = useRef<HTMLButtonElement>(null);
  const latest = useRef(onLeave);
  const giveBack = useRef(0);
  useEffect(() => { latest.current = onLeave; });

  useEffect(() => {
    const open = (leave: Leave) => {
      setAsk(current => {
        if (!current) {
          const active = document.activeElement;
          back.current = active instanceof HTMLElement && active !== document.body ? active : null;
        }
        return leave;
      });
    };
    // Where the Navigation API is missing (older Safari and Firefox), a move is taken to be Back.
    const navigation = (window as unknown as { navigation?: NavigationLike }).navigation;
    const home = navigation?.currentEntry?.key;
    let returning = false;
    const moved = (event: PopStateEvent) => {
      if (allow.current) return;
      // Before the router's own listener: it does not follow, so the sitting stays mounted.
      event.stopImmediatePropagation();
      let delta = -1;
      const here = navigation?.currentEntry;
      if (navigation && home && here) {
        if (here.key === home) return;
        const at = navigation.entries().find(entry => entry.key === home)?.index;
        if (at !== undefined) delta = here.index - at;
      } else if (returning) { returning = false; return; }
      returning = true;
      window.history.go(-delta);
      open({ kind: "back", delta });
    };
    const keys = (event: KeyboardEvent) => {
      if (event.key === "F5" || ((event.ctrlKey || event.metaKey) && !event.altKey && (event.code === "KeyR" || event.key.toLowerCase() === "r"))) {
        event.preventDefault();
        event.stopPropagation();
        open({ kind: "reload" });
      }
    };
    const clicks = (event: MouseEvent) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
      const to = new URL(link.href, window.location.href);
      const here = new URL(window.location.href);
      if (to.origin === here.origin && to.pathname === here.pathname && to.search === here.search) return;
      event.preventDefault();
      event.stopPropagation();
      open({ kind: "link", href: to.href });
    };
    const release = holdBack(moved);
    window.addEventListener("keydown", keys, true);
    window.addEventListener("click", clicks, true);
    return () => {
      window.clearTimeout(giveBack.current);
      release();
      window.removeEventListener("keydown", keys, true);
      window.removeEventListener("click", clicks, true);
    };
  }, []);

  // While it is open nothing reaches the sitting; Tab moves between its two buttons and Escape stays.
  useEffect(() => {
    if (!ask) return;
    stay.current?.focus({ preventScroll: true });
    const keys = (event: KeyboardEvent) => {
      const inside = (event.target as Element | null)?.closest?.("[data-leave-ask]");
      event.stopPropagation();
      if (event.key === "Escape") { event.preventDefault(); setAsk(null); return; }
      if (!inside || event.key === "Tab") {
        event.preventDefault();
        (document.activeElement === stay.current ? leaveButton.current : stay.current)?.focus({ preventScroll: true });
      }
    };
    window.addEventListener("keydown", keys, true);
    return () => window.removeEventListener("keydown", keys, true);
  }, [ask]);

  // Focus goes back where it was once the dialog has closed.
  useEffect(() => {
    if (ask || !back.current) return;
    if (back.current.isConnected) back.current.focus({ preventScroll: true });
    back.current = null;
  }, [ask]);

  function leave() {
    if (!ask) return;
    allow.current = true;
    onLeave(true);
    // A leave that did not happen (no entry to go to, a refused navigation) gives the guard back after 3 seconds.
    window.clearTimeout(giveBack.current);
    giveBack.current = window.setTimeout(() => { allow.current = false; latest.current(false); }, 3000);
    back.current = null;
    setAsk(null);
    if (ask.kind === "back") window.history.go(ask.delta);
    else if (ask.kind === "reload") window.location.reload();
    else if (new URL(ask.href).origin === window.location.origin) { const to = new URL(ask.href); router.push(to.pathname + to.search + to.hash); }
    else window.location.assign(ask.href);
  }

  if (!ask || !root) return null;
  const reload = ask.kind === "reload";
  // `data-over-tip`: it is over the add-word tip as well, and the tip lets its keys through.
  return createPortal(<div className={styles.veil}>
    <section className={styles.ask} role="alertdialog" aria-modal="true" aria-labelledby={id + "-title"} aria-describedby={id + "-text"} data-leave-ask="" data-over-tip="">
      <h2 className={styles.eyebrow} id={id + "-title"}>{reload ? "Хуудсыг дахин ачаалах уу?" : "Шалгалтаас гарах уу?"}</h2>
      <div className={`${styles.clock} ${styles.small}`}>{clock}</div>
      <p className={styles.text} id={id + "-text"}>{reload
        ? "Хариултууд хадгалагдсан хэвээр үлдэнэ. Хуудас ачаалах хооронд цаг зогсохгүй."
        : "Гарсан ч цаг зогсохгүй, хугацаа үргэлжилнэ. Хариултууд хадгалагдсан тул шалгалтын хуудаснаас буцаж орж үргэлжлүүлж болно."}</p>
      <div className={styles.actions}>
        <button ref={stay} type="button" className={styles.go} onClick={() => setAsk(null)}>Шалгалтад үлдэх</button>
        <button ref={leaveButton} type="button" className={styles.cancel} onClick={leave}>{reload ? "Дахин ачаалах" : "Гарах"}</button>
      </div>
    </section>
  </div>, root);
}
