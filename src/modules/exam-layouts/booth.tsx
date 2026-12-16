"use client";
// Layout 1 · «Бүхээг» (booth): three bands like the digital SAT's Bluebook and Pearson VUE test centres. A tool bar on
// top (section, clock, tools), the passage and the question side by side with a divider you can drag, and a bottom
// bar with the question counter that opens the question map. After the last question comes a «check your work» page.
import { useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import { Answer, PassageBody, Prompt, TimerText, useHighlighter } from "./parts";
import { letters, mockTitle, stages } from "./sample";
import type { Sitting } from "./use-sitting";
import "./booth.css";

export function Booth({ s }: { s: Sitting }) {
  const [split, setSplit] = useState(50);
  const [strikeMode, setStrikeMode] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [review, setReview] = useState(false);
  const [menu, setMenu] = useState<"" | "directions" | "more" | "calc" | "ref">("");
  const [passageOpen, setPassageOpen] = useState(true);
  const body = useRef<HTMLElement>(null);
  const passageRef = useRef<HTMLElement>(null);
  const [marking, setMarking] = useState(true);
  const highlight = useHighlighter(passageRef, marking);
  const q = s.question;
  const passage = s.passageOf(q);
  const last = s.index === s.questions.length - 1;

  function drag(event: ReactPointerEvent<HTMLDivElement>) {
    const handle = event.currentTarget;
    handle.setPointerCapture(event.pointerId);
    const move = (e: PointerEvent) => {
      const box = body.current?.getBoundingClientRect();
      if (box) setSplit(Math.min(70, Math.max(30, ((e.clientX - box.left) / box.width) * 100)));
    };
    const up = () => { handle.removeEventListener("pointermove", move); handle.removeEventListener("pointerup", up); };
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", up);
  }
  const toggle = (name: typeof menu) => setMenu(menu === name ? "" : name);
  const jump = (i: number) => { setReview(false); setMapOpen(false); s.go(i); };

  return <div className="xl xl-booth">
    <header className="xb-top">
      <div className="xb-top-left">
        <p className="xb-section">{s.section.title}</p>
        <button type="button" className="xb-link" aria-expanded={menu === "directions"} onClick={() => toggle("directions")}>Заавар ▾</button>
        {menu === "directions" ? <div className="xb-pop xb-pop-left" role="dialog" aria-label="Заавар"><p lang="en">{s.section.directions}</p><button type="button" className="button small" onClick={() => setMenu("")}>Хаах</button></div> : null}
      </div>
      <div className="xb-clock">
        <TimerText s={s} />
        <button type="button" className="xb-link" onClick={s.toggleTimer}>{s.timerHidden ? "Харуулах" : "Нуух"}</button>
      </div>
      <div className="xb-tools">
        {s.section.calculator ? <>
          <button type="button" className="xb-tool" aria-pressed={menu === "calc"} onClick={() => toggle("calc")}><span aria-hidden="true">▦</span>Тооны машин</button>
          <button type="button" className="xb-tool" aria-pressed={menu === "ref"} onClick={() => toggle("ref")}><span aria-hidden="true">∑</span>Томьёо</button>
        </> : <button type="button" className="xb-tool" aria-pressed={marking} onClick={() => setMarking(!marking)}><span aria-hidden="true">✎</span>Тодруулах</button>}
        <button type="button" className="xb-tool" aria-expanded={menu === "more"} onClick={() => toggle("more")}><span aria-hidden="true">⋯</span>Бусад</button>
        {menu === "more" ? <div className="xb-pop xb-pop-right" role="menu">
          <button type="button" role="menuitem" onClick={() => { setMenu(""); setReview(true); }}>Хариултаа шалгах</button>
          <button type="button" role="menuitem" className="xb-danger" onClick={() => setMenu("")}>Шалгалтыг дуусгах</button>
        </div> : null}
        {menu === "calc" || menu === "ref" ? <div className="xb-pop xb-pop-right xb-tool-panel" role="dialog" aria-label={menu === "calc" ? "Тооны машин" : "Томьёо"}>
          <p className="xb-panel-title">{menu === "calc" ? "Тооны машин" : "Томьёоны хуудас"}</p>
          <p className="xb-panel-note">{menu === "calc" ? "Desmos график тооны машин энд нээгдэнэ; чирж зөөнө." : "A = πr² · c² = a² + b² · V = lwh · …"}</p>
        </div> : null}
      </div>
    </header>

    <main ref={body} className="xb-body" data-split={passage && !review ? "" : undefined} style={{ "--xb-left": split + "%" } as CSSProperties}>
      {review ? <section className="xb-review" aria-labelledby="xb-review-title">
        <p className="xb-kicker">{stages[s.section.stageIndex]}</p>
        <h1 id="xb-review-title">Хариултаа шалгах</h1>
        <p className="xb-review-sum"><b>{s.answered}</b> хариулсан · <b>{s.questions.length - s.answered}</b> хариулаагүй · <b>{s.flags.length}</b> тэмдэгтэй</p>
        <MapGrid s={s} onPick={jump} />
        <div className="xb-review-actions"><button type="button" className="button secondary" onClick={() => setReview(false)}>← Асуулт руу буцах</button><button type="button" className="button">Хэсгийг дуусгах →</button></div>
      </section> : <>
        {passage ? <section className="xb-passage" data-open={passageOpen ? "" : undefined} aria-label="Текст" ref={passageRef} key={passage.id}>
          <button type="button" className="xb-passage-toggle" aria-expanded={passageOpen} onClick={() => setPassageOpen(!passageOpen)}>Текст {passageOpen ? "▴" : "▾"}</button>
          {passage.title !== "Text" ? <h2 className="xb-passage-title">{passage.title}</h2> : null}
          <PassageBody passage={passage} />
        </section> : null}
        {passage ? <div className="xb-divider" role="separator" aria-orientation="vertical" aria-label="Хуваагч" aria-valuemin={30} aria-valuemax={70} aria-valuenow={Math.round(split)} tabIndex={0}
          onPointerDown={drag} onKeyDown={event => { if (event.key === "ArrowLeft") setSplit(v => Math.max(30, v - 5)); if (event.key === "ArrowRight") setSplit(v => Math.min(70, v + 5)); }}><span aria-hidden="true" /></div> : null}
        <section className="xb-question" aria-label={"Асуулт " + (s.index + 1)}>
          <div className="xb-qhead">
            <span className="xb-qnum">{s.index + 1}</span>
            <button type="button" className="xb-mark" aria-pressed={s.isFlagged(q.id)} onClick={() => s.toggleFlag(q.id)}><span aria-hidden="true">{s.isFlagged(q.id) ? "⚑" : "⚐"}</span>Дараа харах</button>
            {q.kind === "choice" ? <button type="button" className="xb-abc" aria-pressed={strikeMode} aria-label="Хариулт хасах горим" onClick={() => setStrikeMode(!strikeMode)}><s>ABC</s></button> : null}
          </div>
          <Prompt q={q} />
          <Answer s={s} q={q} strikeMode={strikeMode} />
        </section>
      </>}
    </main>

    <footer className="xb-bottom">
      <p className="xb-who">{mockTitle}</p>
      <div className="xb-counter-wrap">
        <button type="button" className="xb-counter" aria-expanded={mapOpen} onClick={() => setMapOpen(!mapOpen)}>{review ? "Тойм" : `Асуулт ${s.index + 1} / ${s.questions.length}`} <span aria-hidden="true">{mapOpen ? "▾" : "▴"}</span></button>
        {mapOpen ? <div className="xb-map" role="dialog" aria-label="Асуултын зураглал">
          <div className="xb-map-head"><p>{s.section.title}</p><button type="button" className="xb-link" onClick={() => setMapOpen(false)}>Хаах ✕</button></div>
          <p className="xb-legend"><i data-k="current" />Одоо <i data-k="empty" />Хариулаагүй <i data-k="flag" />Тэмдэгтэй</p>
          <MapGrid s={s} onPick={jump} current={review ? -1 : s.index} />
          <button type="button" className="button secondary small xb-map-review" onClick={() => { setMapOpen(false); setReview(true); }}>Тойм хуудас руу</button>
        </div> : null}
      </div>
      <div className="xb-steps">
        <button type="button" className="button secondary small" disabled={!review && s.index === 0} onClick={() => review ? setReview(false) : s.prev()}>Өмнөх</button>
        <button type="button" className="button small" onClick={() => review ? undefined : last ? setReview(true) : s.next()}>{review ? "Дараагийн хэсэг" : "Дараах"}</button>
      </div>
    </footer>
    {highlight}
  </div>;
}

function MapGrid({ s, onPick, current = -1 }: { s: Sitting; onPick: (i: number) => void; current?: number }) {
  return <ol className="xb-grid">{s.questions.map((q, i) => {
    const value = s.answers[q.id];
    const label = "Асуулт " + (i + 1) + (value ? ", хариулсан" : ", хариулаагүй") + (s.isFlagged(q.id) ? ", тэмдэгтэй" : "");
    return <li key={q.id}><button type="button" aria-label={label} aria-current={i === current ? "true" : undefined} data-answered={value ? "" : undefined} data-flagged={s.isFlagged(q.id) ? "" : undefined} onClick={() => onPick(i)}>
      {i + 1}{value && q.kind === "choice" ? <small>{letters[Number(value)]}</small> : null}
    </button></li>;
  })}</ol>;
}
