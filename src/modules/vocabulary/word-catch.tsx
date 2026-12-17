"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type FormEvent, type KeyboardEvent, type PointerEvent } from "react";
import { Icon } from "@/modules/workspace/icons";
import { VOCABULARY_LIMITS } from "./contracts";
import { cleanCaughtTerm, type InboxAddReply } from "./inbox";
import { failure, sendJson, VOCABULARY_API } from "./api";
import styles from "./word-catch.module.css";

/** Pages can name what the student is working on (a mock's title) on any element; otherwise the tab's title is used. */
export const WORD_SOURCE_ATTRIBUTE = "data-word-source";
/**
 * This browser's choices for the key, applied before paint by the root layout's head script (`app/layout.tsx`):
 * "off" hides it everywhere (the Workspace rail's switch), and the position is "x,y", each 0–1 across the room the key
 * can move in, so it stays on screen whatever the window's size.
 */
export const WORD_CATCH_KEY = "education-word-catch";
export const WORD_CATCH_POSITION_KEY = "education-word-catch-pos";
/** "hidden" once the student ticks «Дахиж харуулахгүй» on the tip that explains the key. */
export const WORD_CATCH_TIP_KEY = "education-word-catch-tip";
/** A page whose tip was already closed elsewhere: the countdown before a timed sitting names the sitting it opens. */
export const WORD_CATCH_TIP_PAGE_KEY = "education-word-catch-tip-page";
const CHANGED = "education-word-catch-change";
const TIP_CHANGED = "education-word-catch-tip-change";
// How far a press may wander before it is a drag rather than a click, and the key's margin from the window's edges
// (the same as `--gap` in word-catch.module.css).
const DRAG_START = 5;
const EDGE = 12;

function pageSource() {
  const named = document.querySelector(`[${WORD_SOURCE_ATTRIBUTE}]`)?.getAttribute(WORD_SOURCE_ATTRIBUTE)?.trim();
  return named || document.title.replace(/\s*\|\s*Edulab\s*$/, "").trim();
}
function selectedText() {
  const text = window.getSelection()?.toString() ?? "";
  return text.length > VOCABULARY_LIMITS.term * 2 ? "" : cleanCaughtTerm(text) ?? "";
}

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

// On or off, shared by the key and the rail's switch, and across this browser's tabs.
function readOn() { return document.documentElement.dataset.wordKey !== "off"; }
function applyOn(on: boolean) {
  const root = document.documentElement;
  if (on) delete root.dataset.wordKey; else root.dataset.wordKey = "off";
  window.dispatchEvent(new Event(CHANGED));
}
function subscribeOn(callback: () => void) {
  const storage = (event: StorageEvent) => { if (event.key === WORD_CATCH_KEY) applyOn(event.newValue !== "off"); };
  window.addEventListener(CHANGED, callback);
  window.addEventListener("storage", storage);
  return () => { window.removeEventListener(CHANGED, callback); window.removeEventListener("storage", storage); };
}
function useWordCatchOn() { return useSyncExternalStore(subscribeOn, readOn, () => true); }

// The tip (owner 2026-12-17): shown on every sitting, practice and Workshop page until the student ticks «Дахиж
// харуулахгүй». The server draws no tip; it appears once the page knows this browser's choice.
function readTipHidden() { try { return localStorage.getItem(WORD_CATCH_TIP_KEY) === "hidden"; } catch { return false; } }
function subscribeTip(callback: () => void) {
  const storage = (event: StorageEvent) => { if (event.key === WORD_CATCH_TIP_KEY) callback(); };
  window.addEventListener(TIP_CHANGED, callback);
  window.addEventListener("storage", storage);
  return () => { window.removeEventListener(TIP_CHANGED, callback); window.removeEventListener("storage", storage); };
}
function useTipHidden() { return useSyncExternalStore(subscribeTip, readTipHidden, () => true); }
function hideTipForGood() {
  try { localStorage.setItem(WORD_CATCH_TIP_KEY, "hidden"); } catch { /* It then closes for this page only. */ }
  window.dispatchEvent(new Event(TIP_CHANGED));
}
function readTipPage() { try { return sessionStorage.getItem(WORD_CATCH_TIP_PAGE_KEY); } catch { return null; } }
const unchanging = () => () => {};
/** The sitting at `path` opens with its tip already closed: the student closed it on the countdown just before. */
export function tipClosedFor(path: string) {
  try { sessionStorage.setItem(WORD_CATCH_TIP_PAGE_KEY, path); } catch { /* The sitting then shows the tip again. */ }
}

/** The part of the window the key may use: beside the Workspace rail and below the phone's top bar (word-catch.module.css). */
function room(dock: HTMLElement) {
  const style = getComputedStyle(dock);
  return { left: parseFloat(style.getPropertyValue("--left")) || 0, top: parseFloat(style.getPropertyValue("--top")) || 0 };
}

type Side = "left" | "right" | "above" | "below";

/**
 * Where the box or the tip opens: beside the key on a wide screen, above or below it on a phone, always inside the
 * key's room. `side` is where it sits from the key, for the tip's arrow.
 */
function boxSpot(key: DOMRect, start: number): { style: CSSProperties; side: Side } {
  const { clientWidth: width, clientHeight: height } = document.documentElement;
  const size = Math.min(320, width - start - EDGE * 2);
  const phone = width < 560;
  const centre = key.left + key.width / 2;
  const left = phone ? centre - size / 2 : centre > (start + width) / 2 ? key.left - EDGE - size : key.right + EDGE;
  const spot: CSSProperties = { left: clamp(left, start + EDGE, width - size - EDGE), width: size };
  const below = key.top + key.height / 2 < height / 2;
  if (phone) { if (below) spot.top = key.bottom + EDGE; else spot.bottom = height - key.top + EDGE; }
  else if (below) spot.top = Math.max(EDGE, key.top);
  else spot.bottom = Math.max(EDGE, height - key.bottom);
  const side: Side = phone ? below ? "below" : "above" : left < key.left ? "left" : "right";
  return { style: spot, side };
}

type Drag = { pointer: number; startX: number; startY: number; grabX: number; grabY: number; left: number; top: number; moved: boolean };

/**
 * The add-word key (owner requests 2026-12-17: "add word to vocabulary option during exam, practice exam, workshop
 * exercises", then "make an 3d like cool widget. can drag anywhere in the page. Can disabled in the workshop sidebar"):
 * one keycap that floats over a timed sitting, practice and the Workshop, is dragged anywhere and stays where it was put.
 * Pressing it opens one input; the word waits in Vocabulary → «Хүлээгдэж буй үгс» until the student gives it a
 * translation, so nothing is translated here. Text selected on the page fills the input.
 */
export function WordCatch({ sitting = false, onTipClose }: { sitting?: boolean; onTipClose?: () => void }) {
  const on = useWordCatchOn();
  const pathname = usePathname();
  const tipHidden = useTipHidden();
  const closedPage = useSyncExternalStore(unchanging, readTipPage, () => null);
  // Closing the tip without the tick hides it on this page only; the next sitting, practice or Workshop page shows it again.
  const [tipClosedOn, setTipClosedOn] = useState<string | null>(null);
  const [never, setNever] = useState(false);
  const tipRef = useRef<HTMLElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const holeRef = useRef<HTMLSpanElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [term, setTerm] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<{ tone: "ok" | "bad"; text: string } | null>(null);
  const [dragging, setDragging] = useState(false);
  const [spot, setSpot] = useState<CSSProperties>({});
  // Each added word lights the key's lamp and sends up a "+1".
  const [added, setAdded] = useState(0);
  const dock = useRef<HTMLDivElement>(null);
  const key = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const drag = useRef<Drag | null>(null);
  const dropped = useRef(false);
  // The selection is read when the key is pressed, before the press can move focus away from the text.
  const picked = useRef("");
  const id = useId();
  // Forced (owner 2026-12-17: "darkens the other screen that user cannot do anything untill presses the close button"):
  // the whole page dims behind it except the key, and only «Ойлголоо» closes it.
  const tip = on && !tipHidden && tipClosedOn !== pathname && closedPage !== pathname && !open && !dragging;

  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    input.current?.select();
    // A press anywhere else closes the box; what was typed stays for the next time.
    const away = (event: globalThis.PointerEvent) => { if (!dock.current?.contains(event.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  useLayoutEffect(() => {
    if (!open) return;
    const place = () => { if (key.current && dock.current) setSpot(boxSpot(key.current.getBoundingClientRect(), room(dock.current).left).style); };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [open]);

  // The tip is placed like the box, then its arrow is turned to the key and set level with it; the lit hole in the dark
  // layer sits over the key.
  useLayoutEffect(() => {
    if (!tip) return;
    const place = () => {
      const note = tipRef.current, cap = key.current, hole = holeRef.current;
      if (!note || !cap || !dock.current) return;
      const keyRect = cap.getBoundingClientRect();
      if (hole) Object.assign(hole.style, { left: `${keyRect.left - 7}px`, top: `${keyRect.top - 7}px`, width: `${keyRect.width + 14}px`, height: `${keyRect.height + 14}px` });
      const { style, side } = boxSpot(keyRect, room(dock.current).left);
      for (const edge of ["left", "top", "bottom", "width"] as const) note.style[edge] = typeof style[edge] === "number" ? `${style[edge]}px` : "";
      note.dataset.side = side;
      const box = note.getBoundingClientRect();
      note.style.setProperty("--arrow-x", `${clamp(keyRect.left + keyRect.width / 2 - box.left, 20, box.width - 20)}px`);
      note.style.setProperty("--arrow-y", `${clamp(keyRect.top + keyRect.width / 2 - box.top, 20, box.height - 20)}px`);
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [tip]);

  // While it is up nothing else answers: focus waits on «Ойлголоо», a key aimed anywhere else is dropped and sends focus
  // back, and the page does not scroll under the dark layer. The pause screen of a sitting (`data-over-tip`) may cover it.
  useEffect(() => {
    if (!tip) return;
    const close = () => closeRef.current?.focus({ preventScroll: true });
    close();
    const blocked = (event: globalThis.KeyboardEvent) => {
      const target = event.target as Element | null;
      if (tipRef.current?.contains(target) || target?.closest?.("[data-over-tip]")) return;
      event.preventDefault();
      event.stopPropagation();
      close();
    };
    const still = (event: Event) => event.preventDefault();
    const layer = spotRef.current;
    window.addEventListener("keydown", blocked, true);
    layer?.addEventListener("wheel", still, { passive: false });
    layer?.addEventListener("touchmove", still, { passive: false });
    return () => {
      window.removeEventListener("keydown", blocked, true);
      layer?.removeEventListener("wheel", still);
      layer?.removeEventListener("touchmove", still);
    };
  }, [tip]);

  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(0), 1800);
    return () => window.clearTimeout(timer);
  }, [added]);

  if (!on) return null;

  function closeTip() {
    if (never) hideTipForGood();
    setTipClosedOn(pathname);
    onTipClose?.();
  }
  // Tab stays between the tick and «Ойлголоо»; Escape does not close it (only the button does).
  function tipKeys(event: KeyboardEvent) {
    event.stopPropagation();
    if (event.key === "Escape") { event.preventDefault(); return; }
    if (event.key !== "Tab" || !tipRef.current) return;
    const stops = [...tipRef.current.querySelectorAll<HTMLElement>("input, button")];
    const first = stops[0], last = stops[stops.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
  }
  function toggle() {
    if (open) { setOpen(false); return; }
    if (picked.current) setTerm(picked.current);
    picked.current = "";
    setNote(null);
    setOpen(true);
  }
  function close() {
    setOpen(false);
    key.current?.focus();
  }
  // The page's own keys (J/K, A–E, arrows, F) never see what is typed here.
  function keys(event: KeyboardEvent) {
    event.stopPropagation();
    if (event.key === "Escape") { event.preventDefault(); close(); }
  }

  function press(event: PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0) return;
    if (!open) picked.current = selectedText();
    const rect = dock.current!.getBoundingClientRect();
    drag.current = { pointer: event.pointerId, startX: event.clientX, startY: event.clientY, grabX: event.clientX - rect.left, grabY: event.clientY - rect.top, ...room(dock.current!), moved: false };
    // Held from the press, so a quick flick that leaves the key in one frame still moves it.
    event.currentTarget.setPointerCapture(event.pointerId);
  }
  function move(event: PointerEvent<HTMLButtonElement>) {
    const now = drag.current;
    if (!now || now.pointer !== event.pointerId) { tilt(event); return; }
    if (!now.moved) {
      if (Math.hypot(event.clientX - now.startX, event.clientY - now.startY) < DRAG_START) return;
      now.moved = true;
      setDragging(true);
      setOpen(false);
      flat(event.currentTarget);
    }
    // The position lives in two custom properties on the page root, so the key follows the pointer without a render.
    const rect = dock.current!.getBoundingClientRect();
    const { clientWidth: width, clientHeight: height } = document.documentElement;
    const span = (whole: number, size: number) => Math.max(1, whole - size - EDGE * 2);
    const root = document.documentElement.style;
    root.setProperty("--wc-x", clamp((event.clientX - now.grabX - now.left - EDGE) / span(width - now.left, rect.width), 0, 1).toFixed(4));
    root.setProperty("--wc-y", clamp((event.clientY - now.grabY - now.top - EDGE) / span(height - now.top, rect.height), 0, 1).toFixed(4));
  }
  function release(event: PointerEvent<HTMLButtonElement>) {
    const now = drag.current;
    drag.current = null;
    if (!now?.moved) return;
    dropped.current = event.type === "pointerup";
    setDragging(false);
    const root = document.documentElement.style;
    try { localStorage.setItem(WORD_CATCH_POSITION_KEY, `${root.getPropertyValue("--wc-x")},${root.getPropertyValue("--wc-y")}`); }
    catch { /* The key then stays put for this page only. */ }
  }
  // A drag ends with a click on the key; that click is not a press.
  function click() {
    if (dropped.current) { dropped.current = false; return; }
    toggle();
  }
  // The cap leans toward a mouse resting on it.
  function tilt(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--tilt-x", `${((rect.top + rect.height / 2 - event.clientY) / rect.height * 18).toFixed(1)}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${((event.clientX - rect.left - rect.width / 2) / rect.width * 18).toFixed(1)}deg`);
  }
  function flat(target: HTMLElement) {
    target.style.removeProperty("--tilt-x");
    target.style.removeProperty("--tilt-y");
  }

  async function add(event: FormEvent) {
    event.preventDefault();
    const clean = cleanCaughtTerm(term);
    if (busy || !clean) return;
    setBusy(true); setNote(null);
    try {
      const reply = await sendJson<InboxAddReply>(VOCABULARY_API + "/inbox", { term: clean, source: pageSource() });
      setNote({ tone: "ok", text: reply.already ? `“${reply.word.term}” жагсаалтад аль хэдийн байна.` : `“${reply.word.term}” нэмэгдлээ · ${reply.pending} үг хүлээгдэж байна.` });
      if (!reply.already) setAdded(count => count + 1);
      setTerm("");
    } catch (reason) {
      setNote({ tone: "bad", text: failure(reason, "Үгийг нэмж чадсангүй. Дахин оролдоно уу.") });
    } finally {
      setBusy(false);
      // Focus stays in the box for the next word (and for Escape).
      input.current?.focus();
    }
  }

  return <div ref={dock} className={styles.dock} data-word-catch="" data-dragging={dragging ? "" : undefined} data-lit={added ? "" : undefined} data-tip={tip ? "" : undefined}>
    <button ref={key} type="button" className={styles.key} aria-expanded={open} aria-controls={id} aria-label="Үг нэмэх"
      title="Үг нэмэх · чирж зөөнө" onPointerDown={press} onPointerMove={move} onPointerUp={release} onPointerCancel={release}
      onPointerLeave={event => { if (!drag.current) flat(event.currentTarget); }} onClick={click}>
      <span className={styles.wall} aria-hidden="true" />
      <span className={styles.cap} aria-hidden="true">
        <span className={styles.lamp} />
        <span className={styles.glyph}>Аа</span>
        <span className={styles.plus}><Icon name="plus" size={11} /></span>
      </span>
      {added ? <span key={added} className={styles.pop} aria-hidden="true">+1</span> : null}
    </button>
    {open ? <div id={id} className={styles.box} style={spot} role="dialog" aria-modal="false" aria-label="Үг нэмэх" onKeyDown={keys}>
      <form className={styles.form} onSubmit={add}>
        <input ref={input} value={term} onChange={event => setTerm(event.target.value)} maxLength={VOCABULARY_LIMITS.term}
          placeholder="Үг эсвэл хэллэг" aria-label="Нэмэх үг" autoComplete="off" autoCapitalize="off" spellCheck={false} enterKeyHint="done" readOnly={busy} />
        <button type="submit" className={styles.add} disabled={busy || !term.trim()} aria-busy={busy}>Нэмэх</button>
      </form>
      {note ? <p className={note.tone === "bad" ? styles.bad : styles.ok} role={note.tone === "bad" ? "alert" : "status"}>{note.text}</p> : null}
      {/* A timed sitting stays on its page: the list is opened from Vocabulary afterwards. */}
      {!sitting ? <Link className={styles.more} href="/workspace/vocabulary#pending">Орчуулаад санд хадгалах</Link> : null}
      <p className={styles.hint}>Товчийг чирж зөөнө. Хажуу цэснээс унтраана.</p>
    </div> : null}
    {/* A press on the dark layer does nothing and keeps focus in the tip. A sitting's keys (J/K/F) wait while a dialog is up. */}
    {tip ? <div ref={spotRef} className={styles.spot} data-word-tip="" onMouseDown={event => { if (!tipRef.current?.contains(event.target as Node)) event.preventDefault(); }}>
      <span ref={holeRef} className={styles.hole} aria-hidden="true" />
      <section ref={tipRef} className={styles.tip} role="dialog" aria-modal="true" aria-labelledby={id + "-tip"} aria-describedby={id + "-tip-text"} onKeyDown={tipKeys}>
        <p className={styles.tipTitle} id={id + "-tip"}>Үг нэмэх товч</p>
        <p id={id + "-tip-text"}>Мэдэхгүй үг таарвал энэ товчоор үгийн сандаа нэмнэ үү. Текстээс үг тэмдэглээд товчийг дарвал үг өөрөө бичигдэнэ.</p>
        <p className={styles.hint}>Нэмсэн үг «Үгсийн сан» → «Хүлээгдэж буй үгс» хэсэгт орчуулгаа хүлээнэ. Товчийг чирж зөөнө, хажуу цэснээс унтраана.</p>
        <div className={styles.tipFoot}>
          <label><input type="checkbox" checked={never} onChange={event => setNever(event.target.checked)} />Дахиж харуулахгүй</label>
          <button ref={closeRef} type="button" className={styles.add} onClick={closeTip}>Ойлголоо</button>
        </div>
      </section>
    </div> : null}
  </div>;
}

/** The Workspace rail's switch for the key: off hides it on every page of this browser, sittings included. */
export function WordCatchSwitch() {
  const on = useWordCatchOn();
  function flip() {
    applyOn(!on);
    try { localStorage.setItem(WORD_CATCH_KEY, on ? "off" : "on"); } catch { /* The choice then lasts for this page only. */ }
  }
  return <button type="button" role="switch" aria-checked={on} className="wsp-nav-item wsp-word-switch" onClick={flip}
    title="Шалгалт, дадлага, Workshop дээрх үг нэмэх товч">
    <Icon name="pen" /><span>Үг нэмэх товч</span><i aria-hidden="true" />
  </button>;
}
