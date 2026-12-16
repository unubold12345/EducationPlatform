"use client";
// Pieces every layout preview shares: the answer choices, the number field, the passage and the switcher pill.
// Each layout styles them through its own root class (`.xl-booth .xl-opt …`).
import Link from "next/link";
import { useEffect, useState, type RefObject } from "react";
import { layoutOptions } from "./options";
import { letters, type Passage, type Question, type SectionId } from "./sample";
import type { Sitting } from "./use-sitting";

export function ChoiceList({ s, q, strikeMode = false, keys = false }: { s: Sitting; q: Question; strikeMode?: boolean; keys?: boolean }) {
  const chosen = s.answers[q.id];
  const struck = s.struck[q.id] ?? [];
  return <div className="xl-opts" role="radiogroup" aria-label={"Асуулт " + (s.questions.indexOf(q) + 1) + "-ийн хариулт"}>
    {(q.options ?? []).map((option, i) => {
      const selected = chosen === String(i), out = struck.includes(i);
      return <div className="xl-opt" key={i} data-selected={selected ? "" : undefined} data-struck={out ? "" : undefined}>
        <button type="button" role="radio" aria-checked={selected} className="xl-opt-main" onClick={() => s.answer(q.id, selected ? "" : String(i))}>
          {keys ? <kbd className="xl-opt-letter">{letters[i]}</kbd> : <span className="xl-opt-letter" aria-hidden="true">{letters[i]}</span>}
          <span className="xl-opt-text">{option}</span>
        </button>
        {strikeMode ? <button type="button" className="xl-opt-strike" aria-pressed={out} aria-label={(out ? "Буцаах: " : "Хасах: ") + letters[i]} onClick={() => s.strike(q.id, i)}>
          {out ? "Буцаах" : <s>{letters[i]}</s>}
        </button> : null}
      </div>;
    })}
  </div>;
}

export function NumberField({ s, q }: { s: Sitting; q: Question }) {
  const id = "xl-num-" + q.id;
  return <div className="xl-num">
    <label htmlFor={id}>Хариу · бүхэл тоо, аравтын эсвэл энгийн бутархай</label>
    <input id={id} inputMode="decimal" autoComplete="off" maxLength={6} value={s.answers[q.id] ?? ""} onChange={event => s.answer(q.id, event.target.value)} placeholder="—" />
    <p className="xl-num-preview">Таны хариу: <b>{s.answers[q.id]?.trim() || "—"}</b></p>
  </div>;
}

export function Answer({ s, q, strikeMode, keys }: { s: Sitting; q: Question; strikeMode?: boolean; keys?: boolean }) {
  return q.kind === "number" ? <NumberField s={s} q={q} /> : <ChoiceList s={s} q={q} strikeMode={strikeMode} keys={keys} />;
}

/** The statement or the student's notes that a question judges, shown above its prompt. */
export function Statement({ q }: { q: Question }) {
  return q.lines?.length ? <blockquote className="xl-statement">{q.lines.map(line => <p key={line}>{line}</p>)}</blockquote> : null;
}

export function Prompt({ q }: { q: Question }) {
  return <><Statement q={q} /><p className="xl-prompt" lang="en">{q.prompt}</p></>;
}

export function PassageBody({ passage }: { passage: Passage }) {
  return <div className="xl-passage-body" lang="en">{passage.paragraphs.map((text, i) => text.includes("\n")
    ? <ul key={i}>{text.split("\n").map(line => <li key={line}>{line.replace(/^•\s*/, "")}</li>)}</ul>
    : <p key={i}>{text}</p>)}</div>;
}

/** Choosing words in the passage and pressing «Тодруулах» marks them (browser only; the marks go when the passage changes). */
export function useHighlighter(root: RefObject<HTMLElement | null>, enabled = true) {
  const [spot, setSpot] = useState<{ x: number; y: number } | null>(null);
  useEffect(() => {
    if (!enabled) return;
    function onUp() {
      const selection = window.getSelection();
      if (!selection || selection.isCollapsed || !root.current) return setSpot(null);
      const range = selection.getRangeAt(0);
      if (!root.current.contains(range.commonAncestorContainer)) return setSpot(null);
      const box = range.getBoundingClientRect();
      setSpot({ x: box.left + box.width / 2, y: box.top });
    }
    document.addEventListener("mouseup", onUp);
    document.addEventListener("keyup", onUp);
    return () => { document.removeEventListener("mouseup", onUp); document.removeEventListener("keyup", onUp); };
  }, [root, enabled]);
  function mark() {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed) return;
    const range = selection.getRangeAt(0);
    const node = document.createElement("mark");
    node.className = "xl-mark";
    node.append(range.extractContents());
    range.insertNode(node);
    selection.removeAllRanges();
    setSpot(null);
  }
  const button = spot && enabled ? <button type="button" className="xl-mark-button" style={{ left: spot.x, top: spot.y }} onMouseDown={event => event.preventDefault()} onClick={mark}>Тодруулах</button> : null;
  return button;
}

export function TimerText({ s, className = "" }: { s: Sitting; className?: string }) {
  return <span role="timer" aria-label="Үлдсэн хугацаа" className={"xl-time " + className} data-urgent={s.urgent ? "" : undefined}>{s.timerHidden ? "Цаг нуусан" : s.clock}</span>;
}

const names = layoutOptions.map(option => option.name);

/** Preview-only switcher (not part of any design): jump between the five layouts and the two sample sections. */
export function PreviewPill({ option, section }: { option: number; section: SectionId }) {
  const [open, setOpen] = useState(false);
  return <div className="xl-pill" data-open={open ? "" : undefined}>
    <button type="button" className="xl-pill-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>Загвар {option}/5 · {names[option - 1]}</button>
    {open ? <div className="xl-pill-menu">
      <nav aria-label="Загварууд">{names.map((name, i) => <Link key={name} href={`/exam-layouts/${i + 1}?s=${section}`} aria-current={i + 1 === option ? "page" : undefined}><b>{i + 1}</b>{name}</Link>)}</nav>
      <div className="xl-pill-sections" role="group" aria-label="Жишээ хэсэг">
        <Link href={`/exam-layouts/${option}?s=reading`} aria-current={section === "reading" ? "page" : undefined}>Reading</Link>
        <Link href={`/exam-layouts/${option}?s=math`} aria-current={section === "math" ? "page" : undefined}>Math</Link>
      </div>
      <Link className="xl-pill-all" href="/exam-layouts">Бүх загвар</Link>
    </div> : null}
  </div>;
}
