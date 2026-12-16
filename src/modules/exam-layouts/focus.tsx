"use client";
// Layout 3 · «Нэг асуулт» (focus): one question at a time in a single centred column, as in the Duolingo English Test
// and Typeform. A segmented progress line on top, the passage folded into the column above the question, keycaps and
// keyboard control (A–D, Enter, ←/→, F flag, T text, G map), and the question map as a full-screen sheet.
import { useEffect, useState } from "react";
import { Answer, PassageBody, Prompt, TimerText } from "./parts";
import { letters, stages } from "./sample";
import type { Sitting } from "./use-sitting";
import "./focus.css";

export function Focus({ s }: { s: Sitting }) {
  const [mapOpen, setMapOpen] = useState(false);
  const [passageOpen, setPassageOpen] = useState(true);
  const q = s.question;
  const passage = s.passageOf(q);
  const last = s.index === s.questions.length - 1;

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
      const target = event.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) {
        if (event.key === "Enter" && !last) { event.preventDefault(); s.next(); }
        return;
      }
      const key = event.key.toLowerCase();
      if (key === "escape" && mapOpen) setMapOpen(false);
      else if (key === "g") setMapOpen(open => !open);
      else if (mapOpen) return;
      else if (key === "arrowleft") s.prev();
      else if (key === "arrowright" || (key === "enter" && !last && target?.tagName !== "BUTTON")) s.next();
      else if (key === "f") s.toggleFlag(q.id);
      else if (key === "t" && passage) setPassageOpen(open => !open);
      else if (q.kind === "choice" && /^[a-d1-4]$/.test(key)) {
        const option = /\d/.test(key) ? Number(key) - 1 : key.charCodeAt(0) - 97;
        if (option < (q.options?.length ?? 0)) s.answer(q.id, String(option));
      } else return;
      event.preventDefault();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [s, q, passage, last, mapOpen]);

  return <div className="xl xl-focus">
    <div className="xf-progress" aria-hidden="true">{s.questions.map((item, i) => <i key={item.id} data-answered={s.answers[item.id]?.trim() ? "" : undefined} data-flagged={s.isFlagged(item.id) ? "" : undefined} data-current={i === s.index ? "" : undefined} />)}</div>
    <header className="xf-top">
      <p className="xf-section"><span>{stages[s.section.stageIndex]}</span></p>
      <div className="xf-top-right">
        <button type="button" className="xf-timer" onClick={s.toggleTimer} aria-label={s.timerHidden ? "Цаг харуулах" : "Цаг нуух"}><TimerText s={s} /></button>
        <button type="button" className="xf-map-button" aria-expanded={mapOpen} onClick={() => setMapOpen(true)}>{s.answered}/{s.questions.length}<kbd>G</kbd></button>
      </div>
    </header>

    <main className="xf-stage">
      <article className="xf-card" key={q.id} aria-labelledby="xf-count">
        <p className="xf-meta" id="xf-count"><b>{String(s.index + 1).padStart(2, "0")}</b><span>/ {s.questions.length}</span><em>{q.skill}</em></p>
        {passage ? <section className="xf-passage" data-open={passageOpen ? "" : undefined} aria-label="Текст">
          <button type="button" className="xf-passage-toggle" aria-expanded={passageOpen} onClick={() => setPassageOpen(!passageOpen)}>
            <span>{passage.title === "Text" ? "Текст" : passage.title}</span><kbd>T</kbd>
          </button>
          {passageOpen ? <div className="xf-passage-scroll"><PassageBody passage={passage} /></div> : null}
        </section> : null}
        <Prompt q={q} />
        <Answer s={s} q={q} keys />
        <div className="xf-actions">
          <button type="button" className="xf-flag" aria-pressed={s.isFlagged(q.id)} onClick={() => s.toggleFlag(q.id)}><span aria-hidden="true">⚑</span>{s.isFlagged(q.id) ? "Тэмдэглэсэн" : "Тэмдэглэх"}<kbd>F</kbd></button>
          <span className="xf-spacer" />
          <button type="button" className="xf-back" aria-label="Өмнөх асуулт" disabled={s.index === 0} onClick={s.prev}>←</button>
          <button type="button" className="button xf-next" onClick={() => last ? setMapOpen(true) : s.next()}>{last ? "Шалгах" : "Дараах"}<kbd>↵</kbd></button>
        </div>
      </article>
    </main>

    {mapOpen ? <div className="xf-overlay" role="dialog" aria-modal="true" aria-label="Асуултын зураглал" onClick={event => { if (event.target === event.currentTarget) setMapOpen(false); }}>
      <div className="xf-sheet">
        <div className="xf-sheet-head">
          <div><p className="xf-sheet-kicker">{s.section.title}</p><h2>{s.answered} / {s.questions.length} хариулсан</h2></div>
          <button type="button" className="xl-chip" onClick={() => setMapOpen(false)}>Хаах <kbd>Esc</kbd></button>
        </div>
        <ol className="xf-tiles">{s.questions.map((item, i) => {
          const value = s.answers[item.id]?.trim();
          return <li key={item.id}><button type="button" aria-current={i === s.index ? "true" : undefined} data-answered={value ? "" : undefined} data-flagged={s.isFlagged(item.id) ? "" : undefined} onClick={() => { s.go(i); setMapOpen(false); }}>
            <span className="xf-tile-n">{i + 1}</span>
            <span className="xf-tile-a">{value ? item.kind === "choice" ? letters[Number(value)] : value : "—"}</span>
            <span className="xf-tile-skill">{item.skill}</span>
          </button></li>;
        })}</ol>
        <div className="xf-sheet-foot"><p>Хариулаагүй {s.questions.length - s.answered} · Тэмдэгтэй {s.flags.length}</p><button type="button" className="button">Хэсгийг дуусгах</button></div>
      </div>
    </div> : null}
  </div>;
}
