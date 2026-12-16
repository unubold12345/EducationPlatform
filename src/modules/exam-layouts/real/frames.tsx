"use client";
// Layout 1 as a frame around the real stage pages. Every stage page draws `SheetSitting`; the preview provides this frame
// through `SittingFrame`, so HSK, TOPIK, TOEFL, JLPT, ЭЕШ, SAT and IELTS pages appear inside it unchanged. Layout 5 is
// the sitting itself since 2026-12-17 (sheet.tsx), so its preview uses no frame.
import { createContext, useContext, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { PassageCard, type SheetProps } from "@/modules/exams/sheet";
import type { RealOption } from "./catalog";
import "../booth.css";
import "./real.css";

export const FrameExtras = createContext<{ option: RealOption }>({ option: 1 });

/**
 * The question the frame stands on. A page reports its own `current` (some keep it on the first unanswered item of the
 * page), so after a jump the frame counts from where it jumped until the page reports another question.
 */
function useCursor(current: string) {
  const [cursor, setCursor] = useState<string | null>(null);
  const [seen, setSeen] = useState(current);
  if (seen !== current) { setSeen(current); setCursor(null); }
  return [cursor ?? current, setCursor] as const;
}

/** Layout 1 · Бүхээг: tool bar, the page, and a bottom bar with the question counter, its map and Previous/Next. */
export function BoothFrame({ chrome, heading, groups, current = "", onJump, toggles, tools, note, label, children }: SheetProps) {
  const [menu, setMenu] = useState<"" | "directions" | "more">("");
  const [mapOpen, setMapOpen] = useState(false);
  const [here, setCursor] = useCursor(current);
  const items = groups.flatMap(group => group.items);
  const at = items.findIndex(item => item.id === here);
  const answered = items.filter(item => item.state).length;
  const jump = (id: string) => { if (onJump) { setCursor(id); onJump(id); } };
  const step = (delta: number) => { const next = items[at + delta]; if (next) jump(next.id); };
  const toggle = (name: typeof menu) => setMenu(menu === name ? "" : name);
  return <div className="xl xl-booth xr xr-booth">
    <header className="xb-top">
      <div className="xb-top-left">
        <p className="xb-section">{heading}</p>
        <button type="button" className="xb-link" aria-expanded={menu === "directions"} onClick={() => toggle("directions")}>Заавар ▾</button>
        {menu === "directions" ? <div className="xb-pop xb-pop-left" role="dialog" aria-label="Заавар"><p className="xr-directions">{chrome.instructions}</p><button type="button" className="button small" onClick={() => setMenu("")}>Хаах</button></div> : null}
      </div>
      <div className="xb-clock xr-clock">{chrome.clock}</div>
      <div className="xb-tools">
        {toggles ? <div className="xr-toggles">{toggles}</div> : null}
        {tools ? <div className="xr-toggles">{tools}</div> : null}
        <button type="button" className="xb-tool" aria-expanded={menu === "more"} onClick={() => toggle("more")}><span aria-hidden="true">⋯</span>Бусад</button>
        {menu === "more" ? <div className="xb-pop xb-pop-right xr-more" role="dialog" aria-label="Бусад">
          <p className="xr-status">{chrome.status}</p>
          <ol className="xr-stage-list" aria-label="Хэсгүүд">{chrome.timeline.map((stage, i) => <li key={stage.title + i} data-state={i < chrome.stageIndex ? "done" : i === chrome.stageIndex ? "current" : undefined}><span>{i < chrome.stageIndex ? "✓" : i + 1}</span>{stage.title}</li>)}</ol>
          <div className="xr-end">{chrome.end}</div>
        </div> : null}
      </div>
    </header>

    <main className="xr-body">
      {note ? <p className="xr-note">{note}</p> : null}
      {children}
    </main>

    <footer className="xb-bottom">
      <p className="xb-who">{chrome.title}</p>
      <div className="xb-counter-wrap">
        <button type="button" className="xb-counter" aria-expanded={mapOpen} disabled={!items.length} onClick={() => setMapOpen(!mapOpen)}>
          {!items.length ? `Хэсэг ${chrome.stageIndex + 1} / ${chrome.timeline.length}` : at >= 0 ? `Асуулт ${items[at].label}` : "Асуултууд"} {items.length ? <small>{answered}/{items.length}</small> : null} {items.length ? <span aria-hidden="true">{mapOpen ? "▾" : "▴"}</span> : null}
        </button>
        {mapOpen ? <div className="xb-map xr-map" role="dialog" aria-label="Асуултын зураглал">
          <div className="xb-map-head"><p>{label ?? heading}</p><button type="button" className="xb-link" onClick={() => setMapOpen(false)}>Хаах ✕</button></div>
          <p className="xb-legend"><i data-k="current" />Одоо <i data-k="empty" />Хариулаагүй <i data-k="flag" />Тэмдэгтэй</p>
          <div className="xr-map-groups">{groups.map(group => <section key={group.id}>
            {groups.length > 1 ? <p className="xr-map-group">{group.title}</p> : null}
            <ol className="xb-grid">{group.items.map(item => <li key={item.id}><button type="button" disabled={!onJump} aria-current={item.id === here ? "true" : undefined} data-answered={item.state ? "" : undefined} data-flagged={item.flagged ? "" : undefined}
              aria-label={`Асуулт ${item.label}${item.state ? ", хариулсан" : ", хариулаагүй"}${item.flagged ? ", тэмдэгтэй" : ""}`} onClick={() => { setMapOpen(false); jump(item.id); }}>{item.label}</button></li>)}</ol>
          </section>)}</div>
          <p className="xr-map-count">{answered} / {items.length} хариулсан</p>
        </div> : null}
      </div>
      <div className="xb-steps">
        <button type="button" className="button secondary small" disabled={!onJump || at <= 0} onClick={() => step(-1)}>Өмнөх</button>
        <button type="button" className="button small" disabled={!onJump || at < 0 || at >= items.length - 1} onClick={() => step(1)}>Дараах</button>
      </div>
    </footer>
  </div>;
}

/**
 * A reading text beside its question. Layout 1: side by side with a divider you can drag (stacked on phones).
 * Layout 5: a card above the question that folds away.
 */
export function PassageSplit({ passage, children }: { passage: ReactNode; children: ReactNode }) {
  const { option } = useContext(FrameExtras);
  const [split, setSplit] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  if (!passage) return <div className="xr-single">{children}</div>;
  if (option === 5) return <div className="xr-stack"><PassageCard>{passage}</PassageCard>{children}</div>;
  function drag(event: ReactPointerEvent<HTMLDivElement>) {
    const handle = event.currentTarget;
    handle.setPointerCapture(event.pointerId);
    const move = (e: PointerEvent) => {
      const rect = box.current?.getBoundingClientRect();
      if (rect) setSplit(Math.min(70, Math.max(30, ((e.clientX - rect.left) / rect.width) * 100)));
    };
    const up = () => { handle.removeEventListener("pointermove", move); handle.removeEventListener("pointerup", up); };
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", up);
  }
  return <div ref={box} className="xr-split" style={{ "--xb-left": split + "%" } as CSSProperties}>
    <section className="xr-left" aria-label="Текст">{passage}</section>
    <div className="xb-divider" role="separator" aria-orientation="vertical" aria-label="Хуваагч" aria-valuemin={30} aria-valuemax={70} aria-valuenow={Math.round(split)} tabIndex={0}
      onPointerDown={drag} onKeyDown={event => { if (event.key === "ArrowLeft") setSplit(v => Math.max(30, v - 5)); if (event.key === "ArrowRight") setSplit(v => Math.min(70, v + 5)); }}><span aria-hidden="true" /></div>
    <section className="xr-right">{children}</section>
  </div>;
}
