"use client";
// Layout 4 · «Товхимол» (booklet): the whole section on one scrolling page, like a printed test booklet, with an
// answer row pinned on top that works like a bubble sheet: each bubble fills with the chosen letter, a dot marks a
// flag, and the question in view is underlined. Clicking a bubble scrolls to its question. No next/back buttons.
import { useEffect, useRef } from "react";
import { Answer, PassageBody, Prompt, TimerText } from "./parts";
import { letters, mockTitle, stages, type Question } from "./sample";
import type { Sitting } from "./use-sitting";
import "./booklet.css";

export function Booklet({ s }: { s: Sitting }) {
  const paper = useRef<HTMLElement>(null);
  const go = useRef(s.go);
  const start = useRef(s.question.id);
  useEffect(() => { go.current = s.go; });
  const shared = new Set(s.questions.map(q => q.passage).filter((id, i, all) => id && all.indexOf(id) !== all.lastIndexOf(id)));

  // The question nearest the upper middle of the window is the current one.
  useEffect(() => {
    // Open where the other layouts open: at the sitting's current question.
    document.getElementById("xk-q-" + start.current)?.scrollIntoView({ block: "start" });
    const blocks = Array.from(paper.current?.querySelectorAll<HTMLElement>("[data-qi]") ?? []);
    const observer = new IntersectionObserver(entries => {
      const hit = entries.filter(entry => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (hit) go.current(Number((hit.target as HTMLElement).dataset.qi));
    }, { rootMargin: "-30% 0px -60% 0px" });
    blocks.forEach(block => observer.observe(block));
    return () => observer.disconnect();
  }, []);

  function scrollTo(i: number) {
    document.getElementById("xk-q-" + s.questions[i].id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return <div className="xl xl-booklet">
    <header className="xk-bar">
      <div className="xk-clock"><TimerText s={s} /><button type="button" className="xk-link" onClick={s.toggleTimer}>{s.timerHidden ? "Харуулах" : "Нуух"}</button></div>
      <nav className="xk-sheet" aria-label="Хариултын мөр">{s.questions.map((q, i) => {
        const value = s.answers[q.id]?.trim();
        return <button key={q.id} type="button" onClick={() => scrollTo(i)} aria-current={i === s.index ? "true" : undefined} data-answered={value ? "" : undefined} data-flagged={s.isFlagged(q.id) ? "" : undefined}
          aria-label={"Асуулт " + (i + 1) + (value ? ", хариу " + (q.kind === "choice" ? letters[Number(value)] : value) : ", хариулаагүй") + (s.isFlagged(q.id) ? ", тэмдэгтэй" : "")}>
          <small>{i + 1}</small><span>{value ? q.kind === "choice" ? letters[Number(value)] : "✓" : ""}</span>
        </button>;
      })}</nav>
      <div className="xk-done"><span><b>{s.answered}</b>/{s.questions.length}</span><button type="button" className="button small">Дуусгах</button></div>
    </header>

    <main className="xk-paper" ref={paper}>
      <header className="xk-head">
        <p className="xk-kicker">{mockTitle} · {s.section.stageIndex + 1}/{stages.length} хэсэг</p>
        <h1>{s.section.title}</h1>
        <details className="xk-directions"><summary>Заавар · Directions</summary><p lang="en">{s.section.directions}</p></details>
      </header>
      {s.section.parts.map(part => {
        const items = s.questions.filter(q => q.part === part.id);
        const first = s.questions.indexOf(items[0]) + 1;
        return <section key={part.id} className="xk-part" aria-labelledby={"xk-part-" + part.id}>
          <h2 id={"xk-part-" + part.id}><span>{first}–{first + items.length - 1}</span>{part.title}</h2>
          {items.map((q, n) => <Block key={q.id} s={s} q={q} sharedPassage={Boolean(q.passage && shared.has(q.passage))} firstOfPassage={n === 0 || items[n - 1].passage !== q.passage} />)}
        </section>;
      })}
      <footer className="xk-end"><p>Хэсгийн төгсгөл</p><p className="xk-end-sum">Хариулсан {s.answered} · Хариулаагүй {s.questions.length - s.answered} · Тэмдэгтэй {s.flags.length}</p><button type="button" className="button">Хэсгийг дуусгах</button></footer>
    </main>
  </div>;
}

function Block({ s, q, sharedPassage, firstOfPassage }: { s: Sitting; q: Question; sharedPassage: boolean; firstOfPassage: boolean }) {
  const i = s.questions.indexOf(q);
  const passage = s.passageOf(q);
  return <>
    {passage && sharedPassage && firstOfPassage ? <article className="xk-text" aria-label="Текст"><p className="xk-text-label">Questions {i + 1}–{i + s.questions.filter(item => item.passage === q.passage).length} refer to the following text.</p><h3>{passage.title}</h3><PassageBody passage={passage} /></article> : null}
    <article className="xk-q" id={"xk-q-" + q.id} data-qi={i} data-current={i === s.index ? "" : undefined} aria-label={"Асуулт " + (i + 1)}>
      <span className="xk-num">{i + 1}</span>
      <div className="xk-q-body">
        {passage && !sharedPassage ? <div className="xk-short"><PassageBody passage={passage} /></div> : null}
        <Prompt q={q} />
        <Answer s={s} q={q} />
      </div>
      <button type="button" className="xk-flag" aria-pressed={s.isFlagged(q.id)} aria-label={"Асуулт " + (i + 1) + "-ийг тэмдэглэх"} onClick={() => s.toggleFlag(q.id)}>⚑</button>
    </article>
  </>;
}
