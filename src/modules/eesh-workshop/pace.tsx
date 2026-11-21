"use client";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useId, useState } from "react";
import { AnswerOptions } from "@/modules/exams/session-tools";
import { RichText } from "@/modules/exams/rich-text";
import { ExamFigureView } from "@/modules/exams/figure";
import type { PracticeReveal } from "@/modules/exam-practice/types";
import { drillHref, drillQuery, type DrillChoice, type DrillItem } from "./contracts";
import { clockText, paceSummary } from "./plan";
import styles from "./eesh.module.css";

const MathText = dynamic(() => import("@/modules/exams/math-text").then(module => module.MathText));
const MathFormula = dynamic(() => import("@/modules/exams/math-text").then(module => module.MathFormula));

type Phase = "pick" | "run" | "checking" | "done";

// Workshop → ЭЕШ → Цагийн менежмент (/labs/eesh/<subject>/pace, owner request 2026-11-20): ten questions one at a time
// against the ЭЕШ pace for this subject. The clock is the student's own practice aid in the browser; it grades nothing.
// At the end every answer is checked through the practice API, like the drill, and the time per question is compared
// with the target.
export function EeshPace({ subject, choices, signedIn, open, total, target }: { subject: string; choices: DrillChoice[]; signedIn: boolean; open: number; total: number; target: number }) {
  const usable = choices.filter(choice => open ? choice.count > 0 : choice.free > 0);
  const [choice, setChoice] = useState(usable.find(item => item.value === "all")?.value ?? usable[0]?.value ?? "");
  const [phase, setPhase] = useState<Phase>("pick");
  const [items, setItems] = useState<DrillItem[]>([]);
  const [index, setIndex] = useState(0);
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [times, setTimes] = useState<number[]>([]);
  const [reveals, setReveals] = useState<Record<string, PracticeReveal>>({});
  const [error, setError] = useState("");
  const [now, setNow] = useState(0);
  // When the current question appeared (state, not a ref: the clock reads it while rendering).
  const [shownAt, setShownAt] = useState(0);
  const selectId = useId();
  const math = subject === "math" || subject === "physics", english = subject === "english", lang = english ? "en" : "mn";
  const keyOf = (item: DrillItem) => item.slug + "/" + item.id;

  useEffect(() => {
    if (phase !== "run") return;
    const timer = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(timer);
  }, [phase]);

  async function start() {
    setError("");
    try {
      const response = await fetch(`/api/labs/eesh-drill?subject=${subject}&${drillQuery(choice)}&mode=pace`, { cache: "no-store" });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) { setError(body.error ?? "Асуулт ачаалж чадсангүй."); return; }
      if (!body.items?.length) { setError("Энэ сонголтын нээлттэй асуултыг бүгдийг нь шалгасан байна. Өөр чиглэл сонгоно уу."); return; }
      setItems(body.items); setResponses({}); setTimes([]); setReveals({}); setIndex(0);
      const time = Date.now(); setShownAt(time); setNow(time); setPhase("run");
    } catch { setError("Сүлжээний алдаа. Дахин оролдоно уу."); }
  }
  async function finish(all: number[]) {
    setPhase("checking");
    const next: Record<string, PracticeReveal> = {};
    for (const item of items) {
      try {
        const response = await fetch(`/api/exam-practice/${item.slug}/check`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ questionId: item.id, response: responses[keyOf(item)] ?? "" }) });
        const body = await response.json().catch(() => ({}));
        if (response.ok) next[keyOf(item)] = body.reveal;
      } catch { /* an unchecked question shows as not checked */ }
      setReveals({ ...next });
    }
    setTimes(all); setPhase("done");
  }
  function advance() {
    const spent = (Date.now() - shownAt) / 1000, all = [...times, spent];
    setTimes(all);
    if (index + 1 >= items.length) { void finish(all); return; }
    const time = Date.now(); setIndex(index + 1); setShownAt(time); setNow(time);
  }

  if (!signedIn) return <div className={styles.drill}><p className={styles.access}><Link href={"/login?next=" + encodeURIComponent(drillHref(subject, undefined, "pace"))}>Нэвтэрч</Link> орсны дараа хэмнэлийн дасгал хийнэ.</p></div>;
  const prompt = (text: string) => math ? <MathText text={text} /> : <RichText text={text} />;
  const option = (text: string) => subject === "math" ? <MathFormula text={text} /> : <RichText text={text} />;

  // The JLPT reading page's layout (owner 2026-11-21): the questions on the left, the settings in a card on the right; the
  // settings come first on a narrow page.
  if (phase === "pick") return <div className={styles.split}>
    <div className={styles.splitSide}>
    <h2 className={styles.sideTitle}>Шинэ дасгал</h2>
    <div className={styles.picker}>
      <div className={styles.field}><label htmlFor={selectId}>Чиглэл</label><select id={selectId} value={choice} onChange={event => setChoice(event.target.value)}>
        {usable.map(item => <option key={item.value} value={item.value}>{item.label} · {open ? item.count : item.free}</option>)}
      </select></div>
      <button type="button" className="button" disabled={!choice} onClick={() => void start()}>10 асуулт эхлүүлэх</button>
    </div>
    <p className={styles.access}>Зорилт: нэг асуултад {target} секунд (ЭЕШ-ийн I хэсгийн хэмнэл). Асуулт бүрийг нэг нэгээр нь харуулж, зарцуулсан хугацааг тэмдэглэнэ. Хариуг төгсгөлд нь шалгана. {open ? `Таны нээлттэй ${open}/${total} mock-оос.` : "Үнэгүй туршилтаас."}</p>
    {error ? <p className={styles.error} role="alert">{error}</p> : null}
    </div>
    <div className={styles.splitMain}><div className={styles.placeholder}><h2>Чиглэлээ сонгоно уу</h2><p>«10 асуулт эхлүүлэх»-ийг дарахад асуулт энд нэг нэгээр гарч, цаг тэр мөчөөс эхэлнэ.</p></div></div>
  </div>;

  if (phase === "run") {
    const item = items[index], key = keyOf(item), value = responses[key] ?? "";
    const spent = Math.max(0, (now - shownAt) / 1000), used = times.reduce((sum, time) => sum + time, 0) + spent;
    return <div className={styles.split}>
      <div className={styles.splitSide}>
      <div className={styles.paceBar} role="timer" aria-live="off">
        <span><strong>{index + 1}/{items.length}</strong> асуулт</span>
        <span className={styles.paceClock} data-over={spent > target ? "" : undefined}>Энэ асуулт {clockText(spent)} <small>/ {clockText(target)}</small></span>
        <span>Нийт {clockText(used)} <small>/ {clockText(target * items.length)}</small></span>
      </div>
      <div className={styles.progress} aria-hidden="true"><span style={{ width: Math.min(100, (spent / target) * 100) + "%" }} /></div>
      </div>
      <div className={styles.splitMain}>
      <article className={styles.item} data-short={item.options.every(text => text.length <= 30) ? "" : undefined} aria-labelledby="pace-q">
        <div className={styles.itemHead}><strong id="pace-q">{item.year ?? "Үнэгүй туршилт"} · {item.form} · №{item.label}</strong><span>{item.domain} · {item.points} оноо</span></div>
        {item.instructions ? <div className={styles.task} lang="en"><RichText text={item.instructions} /></div> : null}
        {item.prompt ? <div className={styles.prompt} lang={lang}>{prompt(item.prompt)}</div> : null}
        {item.figure ? <ExamFigureView figure={item.figure} /> : null}
        <AnswerOptions name={"pace-" + key} selected={value} lang={lang} labels={item.optionLabels} compact={item.compactOptions}
          onSelect={next => setResponses(current => ({ ...current, [key]: next }))} options={item.options.map(text => ({ value: text, content: option(text) }))} />
        <div className={styles.itemActions}>
          <button type="button" className="button" onClick={advance}>{index + 1 >= items.length ? "Дуусгах" : value ? "Дараах →" : "Алгасах →"}</button>
        </div>
      </article>
      </div>
    </div>;
  }

  if (phase === "checking") return <div className={styles.drill}><p className={styles.access} role="status">Хариултуудыг шалгаж байна… {Object.keys(reveals).length}/{items.length}</p></div>;

  const rows = items.map((item, i) => ({ item, seconds: times[i] ?? 0, answered: Boolean(responses[keyOf(item)]), correct: reveals[keyOf(item)]?.correct ?? null }));
  const summary = paceSummary(rows, target);
  return <div className={styles.split}>
    <div className={styles.splitSide}>
    <h2 className={styles.sideTitle}>Дүн</h2>
    <dl className={styles.facts}>
      <div className={styles.fact}><dt>Нийт хугацаа</dt><dd>{clockText(summary.total)}</dd><small>зорилт {clockText(summary.budget)}</small></div>
      <div className={styles.fact}><dt>Дундаж</dt><dd>{summary.average} сек</dd><small>зорилт {target} сек</small></div>
      <div className={styles.fact}><dt>Зөв</dt><dd>{summary.correct}/{rows.length}</dd><small>алгассан {summary.skipped}</small></div>
      <div className={styles.fact}><dt>Удаан асуулт</dt><dd>{summary.slow}</dd><small>зорилтоос 1.5 дахин урт</small></div>
    </dl>
    <ul className={styles.advice}>{summary.advice.map(line => <li key={line}>{line}</li>)}</ul>
    <div className={styles.done}><p><strong>{summary.correct}/{rows.length} зөв</strong> · {clockText(summary.total)}</p><button type="button" className="button" onClick={() => setPhase("pick")}>Дахин эхлэх</button></div>
    </div>
    <div className={styles.splitMain}>
    <div className={styles.scroll}><table className={styles.table}>
      <thead><tr><th scope="col">№</th><th scope="col">Асуулт</th><th scope="col">Хугацаа</th><th scope="col">Дүн</th></tr></thead>
      <tbody>{rows.map((row, i) => <tr key={keyOf(row.item)}>
        <td>{i + 1}</td><td>{row.item.year ?? "Үнэгүй"} · {row.item.form} · №{row.item.label}<small className={styles.cellNote}>{row.item.domain}</small></td>
        <td className={styles.trend}><span className={row.seconds > target * 1.5 ? styles.down : row.seconds <= target ? styles.up : styles.flat}>{clockText(row.seconds)}</span></td>
        <td>{row.correct === true ? "Зөв" : row.correct === false ? (row.answered ? "Буруу" : "Алгассан") : "Шалгаагүй"}</td>
      </tr>)}</tbody>
    </table></div>
    <details className={styles.more}><summary>Хариу, тайлбарыг харах</summary>
      <ol className={styles.items}>{rows.map(({ item }) => {
        const reveal = reveals[keyOf(item)];
        return <li key={keyOf(item)} className={styles.item} data-result={reveal ? (reveal.correct ? "correct" : "wrong") : undefined}>
          <div className={styles.itemHead}><strong>{item.year ?? "Үнэгүй туршилт"} · №{item.label}</strong><span>{item.domain}</span></div>
          {item.prompt ? <div className={styles.prompt} lang={lang}>{prompt(item.prompt)}</div> : null}
          {item.figure ? <ExamFigureView figure={item.figure} /> : null}
          {reveal ? <div className={styles.feedback}>
            {reveal.answer ? <p>Зөв хариу: <b lang={lang}>{subject === "math" ? <MathFormula text={reveal.answer} /> : reveal.answer}</b>{responses[keyOf(item)] ? <> · таны хариу: <span lang={lang}>{responses[keyOf(item)]}</span></> : null}</p> : null}
            {reveal.explanation ? <p lang="mn">{math ? <MathText text={reveal.explanation} /> : reveal.explanation}</p> : null}
          </div> : null}
        </li>;
      })}</ol>
    </details>
    </div>
  </div>;
}
