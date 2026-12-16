"use client";
// Layout 2 · «Хэсгийн мөр» (part strip): the computer-delivered IELTS pattern. A slim bar on top, the part's
// instruction under it, the passage and every question of the part in two panes that scroll on their own, and one
// footer that always lists all parts: the current part opens into its question numbers, the others show a count.
import { useEffect, useRef, useState } from "react";
import { Answer, PassageBody, Prompt, useHighlighter } from "./parts";
import { mockTitle } from "./sample";
import type { Sitting } from "./use-sitting";
import "./strip.css";

export function Strip({ s }: { s: Sitting }) {
  const [size, setSize] = useState(0);
  const [pane, setPane] = useState<"text" | "questions">("questions");
  const passageRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLElement>(null);
  const highlight = useHighlighter(passageRef);
  const q = s.question;
  const part = s.section.parts.find(p => p.id === q.part)!;
  const partQuestions = s.questions.filter(item => item.part === part.id);
  const first = s.questions.indexOf(partQuestions[0]) + 1;
  const passage = s.passageOf(q);
  const minutes = Math.ceil(s.remaining / 60);

  // The footer and the arrows move the active question; bring its block into view in the question pane.
  useEffect(() => {
    const block = listRef.current?.querySelector<HTMLElement>(`[data-q="${s.question.id}"]`);
    block?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [s.question.id]);

  return <div className="xl xl-strip" data-size={size || undefined}>
    <header className="xs-top">
      <p className="xs-who"><b>Edulab</b><span>Тест суралцагч 03 · {mockTitle}</span></p>
      <p className="xs-time" role="timer" aria-label="Үлдсэн хугацаа" data-urgent={s.urgent ? "" : undefined}>{s.timerHidden ? "Цаг нуусан" : s.urgent ? s.clock + " үлдлээ" : minutes + " минут үлдлээ"}</p>
      <div className="xs-icons">
        <button type="button" onClick={s.toggleTimer} aria-label={s.timerHidden ? "Цаг харуулах" : "Цаг нуух"}>{s.timerHidden ? "◷" : "◶"}</button>
        <div className="xs-size" role="group" aria-label="Текстийн хэмжээ">
          {["A", "A+", "A++"].map((label, i) => <button key={label} type="button" aria-pressed={size === i} onClick={() => setSize(i)}>{label}</button>)}
        </div>
      </div>
    </header>
    <div className="xs-band"><b>Part {s.section.parts.indexOf(part) + 1}</b><span lang="en">{passage ? `Read the text and answer questions ${first}–${first + partQuestions.length - 1}.` : `Answer questions ${first}–${first + partQuestions.length - 1}.`}</span></div>
    {passage ? <div className="xs-tabs" role="tablist" aria-label="Харах хэсэг">
      <button type="button" role="tab" aria-selected={pane === "text"} onClick={() => setPane("text")}>Текст</button>
      <button type="button" role="tab" aria-selected={pane === "questions"} onClick={() => setPane("questions")}>Асуултууд {first}–{first + partQuestions.length - 1}</button>
    </div> : null}
    <main className="xs-body" data-split={passage ? "" : undefined} data-pane={pane}>
      {passage ? <section className="xs-passage" aria-label="Текст" ref={passageRef} key={passage.id}>
        {passage.title !== "Text" ? <h2>{passage.title}</h2> : null}
        <PassageBody passage={passage} />
      </section> : null}
      <section className="xs-questions" aria-label="Асуултууд" ref={listRef}>
        {partQuestions.map(item => {
          const i = s.questions.indexOf(item);
          return <article key={item.id} data-q={item.id} className="xs-q" data-active={i === s.index ? "" : undefined} onFocusCapture={() => s.go(i)} onClick={() => s.go(i)}>
            <span className="xs-qnum">{i + 1}</span>
            <div className="xs-qbody"><Prompt q={item} /><Answer s={s} q={item} /></div>
          </article>;
        })}
      </section>
    </main>
    <footer className="xs-foot">
      <nav className="xs-parts" aria-label="Хэсгүүд">{s.section.parts.map((p, pi) => {
        const items = s.questions.filter(item => item.part === p.id);
        const done = items.filter(item => s.answers[item.id]?.trim()).length;
        const current = p.id === part.id;
        return <div key={p.id} className="xs-part" data-current={current ? "" : undefined}>
          <button type="button" className="xs-part-name" onClick={() => s.go(s.questions.indexOf(items[0]))}>Part {pi + 1}</button>
          {current ? <span className="xs-nums">{items.map(item => {
            const i = s.questions.indexOf(item);
            return <button key={item.id} type="button" aria-label={"Асуулт " + (i + 1)} aria-current={i === s.index ? "true" : undefined} data-answered={s.answers[item.id]?.trim() ? "" : undefined} data-flagged={s.isFlagged(item.id) ? "" : undefined} onClick={() => s.go(i)}>{i + 1}</button>;
          })}</span> : <span className="xs-count">{done} / {items.length}</span>}
        </div>;
      })}</nav>
      <label className="xs-review"><input type="checkbox" checked={s.isFlagged(q.id)} onChange={() => s.toggleFlag(q.id)} />Дараа харах</label>
      <div className="xs-arrows">
        <button type="button" aria-label="Өмнөх асуулт" disabled={s.index === 0} onClick={s.prev}>←</button>
        <button type="button" aria-label="Дараагийн асуулт" disabled={s.index === s.questions.length - 1} onClick={s.next}>→</button>
        <button type="button" className="xs-submit" aria-label="Хэсгийг шалгаж дуусгах">✓</button>
      </div>
    </footer>
    {highlight}
  </div>;
}
