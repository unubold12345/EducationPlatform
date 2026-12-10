"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

// The homepage's exam explorer (2026-12-10): one exam at a time, picked from a list or with the keys 1-7 while the list
// is on screen (Raycast's keycaps). Every panel stays in the page, hidden when not chosen, so /#programs and the
// program-<id> anchors keep working. Section bars are drawn to scale in Linear's status colours, one per kind of part.
type Plan = { program: string; title: string; price: string; regular?: string };
type Part = { label: string; minutes: number; kind: string };
type Level = { name: string; stage?: string; time: string; detail: string; parts: Part[] };
export type ExplorerExam = { program: string; href: string; name: string; symbol: string; who: string; mocks: number; free: number; levels: Level[]; basic?: Plan; pro?: Plan };

export function HomeExplorer({ exams }: { exams: ExplorerExam[] }) {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // Number keys switch exams only while the explorer is at least partly visible and nothing editable has focus.
  useEffect(() => {
    let visible = false;
    const node = root.current;
    const observer = new IntersectionObserver(entries => { visible = entries.some(entry => entry.isIntersecting); }, { threshold: .2 });
    if (node) observer.observe(node);
    function onKey(event: globalThis.KeyboardEvent) {
      if (!visible || event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      const index = Number(event.key) - 1;
      if (Number.isInteger(index) && index >= 0 && index < exams.length) setActive(index);
    }
    window.addEventListener("keydown", onKey);
    // A link to one exam (/#program-ielts) opens that exam's panel.
    function fromHash() {
      const index = exams.findIndex(exam => location.hash === "#program-" + exam.program);
      if (index < 0) return;
      setActive(index);
      requestAnimationFrame(() => document.getElementById("program-" + exams[index].program)?.scrollIntoView());
    }
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => { observer.disconnect(); window.removeEventListener("keydown", onKey); window.removeEventListener("hashchange", fromHash); };
  }, [exams]);

  function onTabKey(event: KeyboardEvent<HTMLDivElement>) {
    const back = event.key === "ArrowUp" || event.key === "ArrowLeft", forward = event.key === "ArrowDown" || event.key === "ArrowRight";
    const to = event.key === "Home" ? 0 : event.key === "End" ? exams.length - 1 : back ? (active - 1 + exams.length) % exams.length : forward ? (active + 1) % exams.length : -1;
    if (to < 0) return;
    event.preventDefault();
    setActive(to);
    tabs.current[to]?.focus();
  }

  return <div className="hx-explorer" ref={root}>
    {/* Without JavaScript the list cannot switch panels, so every exam is shown one below another. */}
    <noscript dangerouslySetInnerHTML={{ __html: "<style>.hx-explorer{grid-template-columns:1fr!important}.hx-list{display:none!important}.hx-panel[hidden]{display:block!important}</style>" }} />
    <div className="hx-list" role="tablist" aria-label="Шалгалтууд" aria-orientation="vertical" onKeyDown={onTabKey}>
      {exams.map((exam, index) => <button key={exam.program} ref={node => { tabs.current[index] = node; }} type="button" role="tab" id={"program-tab-" + exam.program}
        aria-selected={index === active} aria-controls={"program-" + exam.program} tabIndex={index === active ? 0 : -1} onClick={() => setActive(index)}>
        <kbd aria-hidden="true">{index + 1}</kbd>
        <span className="hx-list-symbol" aria-hidden="true">{exam.symbol}</span>
        <span className="hx-list-name">{exam.name}</span>
        <span className="hx-list-count">{exam.mocks}<span className="sr-only"> mock</span></span>
      </button>)}
      <p className="hx-keys" aria-hidden="true"><kbd>1</kbd>–<kbd>7</kbd> товчоор солино</p>
    </div>
    {exams.map((exam, index) => <article key={exam.program} className="hx-panel" role="tabpanel" id={"program-" + exam.program} aria-labelledby={"program-tab-" + exam.program} hidden={index !== active}>
      <header className="hx-panel-head">
        <span className="hx-panel-symbol" aria-hidden="true">{exam.symbol}</span>
        <div><h3>{exam.name}</h3><p>{exam.who}</p></div>
      </header>
      <dl className="hx-stats">
        <div><dt>Бүтэн mock</dt><dd>{exam.mocks}</dd></div>
        <div><dt>Үнэгүй хагас mock</dt><dd>{exam.free || "—"}</dd></div>
        <div><dt>Сарын багц</dt><dd>{exam.basic ? exam.basic.price : "—"}</dd></div>
      </dl>
      <div className="hx-levels">{exam.levels.map(level => <div className="hx-level" key={level.name}>
        <p className="hx-level-head"><strong>{level.name}</strong>{level.stage ? <span>{level.stage}</span> : null}<time>{level.time}</time></p>
        <ol className="hx-bar" aria-label={`${exam.name} ${level.name}, нийт ${level.time}`}>
          {level.parts.map((part, partIndex) => <li key={partIndex} data-kind={part.kind} style={{ "--m": part.minutes } as CSSProperties} title={`${part.label}, ${part.minutes} мин`}><span className="sr-only">{part.label}, {part.minutes} минут</span></li>)}
        </ol>
        <ul className="hx-parts" aria-hidden="true">{level.parts.map((part, partIndex) => <li key={partIndex} data-kind={part.kind}><i />{part.label}<b>{part.minutes} мин</b></li>)}</ul>
        <p className="hx-level-detail">{level.detail}</p>
      </div>)}</div>
      <div className="hx-panel-actions">
        <Link className="button" href={exam.href}>{exam.name}-ийн mock-ууд<span aria-hidden="true">→</span></Link>
        {exam.basic ? <Link className="button secondary" href={"/subscribe/" + exam.basic.program}>{exam.basic.title}, {exam.basic.price} / сар</Link> : null}
      </div>
    </article>)}
  </div>;
}
