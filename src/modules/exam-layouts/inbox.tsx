"use client";
// Layout 5 · «Жагсаалт» (list and detail): the issue list of Linear or a mail app. On the left every question is a
// row with its skill, the first words of its prompt and the chosen answer, grouped by part, with filters (all,
// unanswered, flagged) and J/K keys; on the right the open question, its text folded above it. Phones show one pane.
import { useEffect, useState } from "react";
import { Answer, PassageBody, Prompt, TimerText } from "./parts";
import { letters, mockTitle, stages } from "./sample";
import type { Sitting } from "./use-sitting";
import "./inbox.css";

type Filter = "all" | "open" | "flagged";

export function Inbox({ s }: { s: Sitting }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [view, setView] = useState<"list" | "detail">("detail");
  const [passageOpen, setPassageOpen] = useState(true);
  const q = s.question;
  const passage = s.passageOf(q);
  const part = s.section.parts.find(p => p.id === q.part)!;
  const open = s.questions.length - s.answered;
  const shown = (id: string) => filter === "all" || (filter === "open" ? !s.answers[id]?.trim() : s.isFlagged(id));

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
      const target = event.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      const key = event.key.toLowerCase();
      if (key === "j") s.next();
      else if (key === "k") s.prev();
      else if (key === "f") s.toggleFlag(s.question.id);
      else return;
      event.preventDefault();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [s]);

  const pick = (i: number) => { s.go(i); setView("detail"); };

  return <div className="xl xl-inbox" data-view={view}>
    <header className="xi-top">
      <p className="xi-title"><b>Edulab</b><span>{mockTitle}</span></p>
      <ol className="xi-stages" aria-label="Хэсгүүд">{stages.map((stage, i) => <li key={stage} data-state={i < s.section.stageIndex ? "done" : i === s.section.stageIndex ? "current" : undefined} title={stage}>
        <span>{i < s.section.stageIndex ? "✓" : i + 1}</span><em>{stage.replace("Reading and Writing", "R&W")}</em>
      </li>)}</ol>
      <div className="xi-top-right"><button type="button" className="xi-timer" onClick={s.toggleTimer} aria-label={s.timerHidden ? "Цаг харуулах" : "Цаг нуух"}><TimerText s={s} /></button><button type="button" className="button small secondary">Дуусгах</button></div>
    </header>

    <div className="xi-body">
      <aside className="xi-list" aria-label="Асуултын жагсаалт">
        <div className="xi-list-head">
          <p>{s.section.title}</p>
          <div className="xi-meter" aria-label={`${s.answered} / ${s.questions.length} хариулсан`}><i style={{ width: (s.answered / s.questions.length) * 100 + "%" }} /></div>
        </div>
        <div className="xi-filters" role="group" aria-label="Шүүх">
          <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>Бүгд <b>{s.questions.length}</b></button>
          <button type="button" aria-pressed={filter === "open"} onClick={() => setFilter("open")}>Хариулаагүй <b>{open}</b></button>
          <button type="button" aria-pressed={filter === "flagged"} onClick={() => setFilter("flagged")}>Тэмдэгтэй <b>{s.flags.length}</b></button>
        </div>
        <div className="xi-groups">
          {s.section.parts.map(p => {
            const rows = s.questions.filter(item => item.part === p.id && shown(item.id));
            if (!rows.length) return null;
            return <section key={p.id}>
              <h2>{p.title}</h2>
              <ul>{rows.map(item => {
                const i = s.questions.indexOf(item);
                const value = s.answers[item.id]?.trim();
                return <li key={item.id}><button type="button" className="xi-row" aria-current={i === s.index ? "true" : undefined} onClick={() => pick(i)}>
                  <span className="xi-row-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="xi-row-text"><b>{item.skill}</b><span>{item.lines?.[0] ?? item.prompt}</span></span>
                  {s.isFlagged(item.id) ? <span className="xi-row-flag" aria-label="тэмдэгтэй">⚑</span> : null}
                  <kbd className="xi-row-ans" data-answered={value ? "" : undefined}>{value ? item.kind === "choice" ? letters[Number(value)] : value : "—"}</kbd>
                </button></li>;
              })}</ul>
            </section>;
          })}
          {s.questions.every(item => !shown(item.id)) ? <p className="xi-empty">Энд асуулт алга.</p> : null}
        </div>
        <p className="xi-keys"><kbd>J</kbd><kbd>K</kbd> шилжих · <kbd>F</kbd> тэмдэглэх</p>
      </aside>

      <main className="xi-detail" key={q.id}>
        <div className="xi-crumb">
          <button type="button" className="xi-back" onClick={() => setView("list")}>☰ Жагсаалт <b>{s.answered}/{s.questions.length}</b></button>
          <p><span>{part.title}</span><span aria-hidden="true">›</span><b>Асуулт {s.index + 1}</b></p>
        </div>
        <div className="xi-sheet">
          {passage ? <section className="xi-passage" data-open={passageOpen ? "" : undefined} aria-label="Текст">
            <button type="button" className="xi-passage-toggle" aria-expanded={passageOpen} onClick={() => setPassageOpen(!passageOpen)}><span>{passage.title === "Text" ? "Текст" : passage.title}</span><span aria-hidden="true">{passageOpen ? "Нуух" : "Харах"}</span></button>
            {passageOpen ? <div className="xi-passage-scroll"><PassageBody passage={passage} /></div> : null}
          </section> : null}
          <p className="xi-skill">{q.skill}</p>
          <Prompt q={q} />
          <Answer s={s} q={q} />
        </div>
        <div className="xi-actions">
          <button type="button" className="xl-chip" aria-pressed={s.isFlagged(q.id)} onClick={() => s.toggleFlag(q.id)}><span className="xl-flag-mark" aria-hidden="true">⚑</span>{s.isFlagged(q.id) ? "Тэмдэглэсэн" : "Тэмдэглэх"}<kbd>F</kbd></button>
          <span className="xi-spacer" />
          <button type="button" className="button small secondary" disabled={s.index === 0} onClick={s.prev}>Өмнөх <kbd>K</kbd></button>
          <button type="button" className="button small" disabled={s.index === s.questions.length - 1} onClick={s.next}>Дараах <kbd>J</kbd></button>
        </div>
      </main>
    </div>
  </div>;
}
