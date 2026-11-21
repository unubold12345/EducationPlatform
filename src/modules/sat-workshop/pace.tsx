"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnswerOptions } from "@/modules/exams/session-tools";
import { ExamFigureView } from "@/modules/exams/figure";
import type { PracticeReveal } from "@/modules/exam-practice/types";
import { clockText, paceSizes, paceSummary, paceTarget, SAT_MODULES, type SatSection } from "./catalog";
import type { PaceItem } from "./service";
import styles from "./sat.module.css";

type Phase = "pick" | "run" | "checking" | "done";
type Problem = { message: string; href?: string };

// Workshop → SAT → Цагийн менежмент (/labs/sat-pace, owner request 2026-11-20): questions from the SAT mocks one at a time
// against the real module's time per question (R&W 71 s, Math 95 s). The clock is the student's own aid in the browser and
// grades nothing; at the end every answer is checked through the practice API, which applies the access and sitting rules.
export function SatPace({ signedIn, open, loginHref }: { signedIn: boolean; open: number; loginHref: string }) {
  const [section, setSection] = useState<SatSection>("rw");
  const [size, setSize] = useState<number>(10);
  const [phase, setPhase] = useState<Phase>("pick");
  const [items, setItems] = useState<PaceItem[]>([]);
  const [index, setIndex] = useState(0);
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [times, setTimes] = useState<number[]>([]);
  const [reveals, setReveals] = useState<Record<string, PracticeReveal>>({});
  const [problem, setProblem] = useState<Problem | null>(null);
  const [now, setNow] = useState(0);
  const [shownAt, setShownAt] = useState(0);
  const target = paceTarget(section);
  const keyOf = (item: PaceItem) => item.slug + "/" + item.id;

  useEffect(() => {
    if (phase !== "run") return;
    const timer = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(timer);
  }, [phase]);

  async function start() {
    setProblem(null);
    try {
      const response = await fetch(`/api/labs/sat-pace?section=${section}&size=${size}`, { cache: "no-store" });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) { setProblem({ message: body.error ?? "Асуулт ачаалж чадсангүй.", href: body.href }); return; }
      if (!body.items?.length) { setProblem({ message: "Нээлттэй асуулт олдсонгүй." }); return; }
      setItems(body.items); setResponses({}); setTimes([]); setReveals({}); setIndex(0);
      const time = Date.now(); setShownAt(time); setNow(time); setPhase("run");
    } catch { setProblem({ message: "Сүлжээний алдаа. Дахин оролдоно уу." }); }
  }
  async function finish(all: number[]) {
    setPhase("checking");
    const next: Record<string, PracticeReveal> = {};
    for (const item of items) {
      try {
        const response = await fetch(`/api/exam-practice/${item.slug}/check`, { method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ questionId: item.id, response: responses[keyOf(item)] ?? "" }) });
        const body = await response.json().catch(() => ({}));
        if (response.ok && body.reveal) next[keyOf(item)] = body.reveal;
      } catch { /* A question that could not be checked shows as not checked. */ }
    }
    setReveals(next); setTimes(all); setPhase("done");
  }
  function advance() {
    const time = Date.now(), all = [...times, (time - shownAt) / 1000];
    setTimes(all);
    if (index + 1 >= items.length) { void finish(all); return; }
    setIndex(index + 1); setShownAt(time); setNow(time);
  }

  if (!signedIn) return <section className={styles.panel}><h2>Нэвтэрч эхлэнэ үү</h2>
    <p>Цагийн дасгал mock-уудын асуултыг ашигладаг тул нэвтэрсэн байх шаардлагатай. Үнэгүй SAT mock-ийн асуултууд бүх хэрэглэгчид нээлттэй.</p>
    <Link className="button" href={loginHref}>Нэвтрэх →</Link></section>;

  // Settings and results side by side (owner pick 2026-11-21, "workshop sidebar"): stacked on narrow pages.
  if (phase === "pick") return <div className={styles.tool}><section className={`${styles.panel} ${styles.setup} ${styles.toolSide}`} aria-label="Тохиргоо">
    <h2>Шинэ дасгал</h2>
    <div className={styles.choiceRow} role="group" aria-label="Хэсэг">
      {(["rw", "math"] as const).map(value => <button key={value} type="button" aria-pressed={section === value}
        onClick={() => { setSection(value); setSize(current => current > 10 ? SAT_MODULES[value].questions : current); }}>{SAT_MODULES[value].label}</button>)}
    </div>
    <div className={styles.choiceRow} role="group" aria-label="Асуултын тоо">
      {paceSizes(section).map(value => <button key={value} type="button" aria-pressed={size === value} onClick={() => setSize(value)}>
        {value === SAT_MODULES[section].questions ? `Бүтэн модуль (${value})` : `${value} асуулт`}</button>)}
    </div>
    <dl className={styles.facts}>
      <div className={styles.fact}><dt>Асуулт бүрт</dt><dd>{clockText(target)}</dd></div>
      <div className={styles.fact}><dt>Нийт хугацаа</dt><dd>{clockText(target * size)}</dd></div>
      <div className={styles.fact}><dt>Бодит модуль</dt><dd>{SAT_MODULES[section].questions} асуулт · {SAT_MODULES[section].seconds / 60} мин</dd></div>
    </dl>
    <p className={styles.muted}>{open > 1 ? `Танд ${open} SAT mock нээлттэй; шалгаагүй асуултуудаас эхэлж сонгоно.` : "Танд үнэгүй SAT mock нээлттэй. SAT багцаар бүх mock-ийн асуулт нээгдэнэ."}</p>
    {problem ? <p className={styles.error} role="alert">{problem.message} {problem.href ? <Link href={problem.href}>Шалгалт руу буцах →</Link> : null}</p> : null}
    <div className={styles.actions}><button type="button" className="button" onClick={() => void start()}>Эхлэх</button></div>
  </section>
    <div className={styles.toolMain}><div className={styles.placeholder}><h2>Хэсгээ сонгоно уу</h2><p>«Эхлэх»-ийг дарахад асуулт энд нэг нэгээр гарч, цаг тэр мөчөөс эхэлнэ.</p></div></div>
  </div>;

  if (phase === "run" || phase === "checking") {
    const item = items[index], key = keyOf(item), value = responses[key] ?? "";
    const elapsed = Math.max(0, (now - shownAt) / 1000), over = elapsed > target;
    return <div className={styles.tool}>
      <div className={`${styles.clock} ${styles.toolSide}`} role="timer" aria-label="Энэ асуултын хугацаа">
        <div className={styles.clockRow}><span>Асуулт {index + 1}/{items.length} · {item.form} · №{item.label}</span><strong data-over={over ? "" : undefined}>{clockText(elapsed)}</strong><span>Зорилт {clockText(target)}</span></div>
        <div className={styles.clockBar} aria-hidden="true"><span data-over={over ? "" : undefined} style={{ width: Math.min(100, (elapsed / target) * 100) + "%" }} /></div>
        <p className={styles.muted}>Буцаж засах боломжгүй: бодит шалгалтын адил шийдвэрээ хурдан гаргана уу.</p>
      </div>
      <section className={`${styles.item} ${styles.toolMain}`} aria-label={"Асуулт " + (index + 1)}>
        <div className={styles.itemHead}><strong lang="en">{item.domain}</strong></div>
        {item.passage ? <p className={styles.passage} lang="en">{item.passage}</p> : null}
        {item.figure ? <ExamFigureView figure={item.figure} /> : null}
        {item.prompt ? <p className={styles.prompt} lang="en">{item.prompt}</p> : null}
        {item.kind === "choice"
          ? <AnswerOptions name={"pace-" + key} selected={value} onSelect={next => setResponses(current => ({ ...current, [key]: next }))} options={item.options.map(text => ({ value: text, content: text }))} />
          : <label className={styles.numberField}><span>Хариу (тоо эсвэл бутархай)</span><input inputMode="decimal" autoComplete="off" maxLength={12} value={value}
            onChange={event => setResponses(current => ({ ...current, [key]: event.target.value }))} /></label>}
        <div className={styles.actions}>
          <button type="button" className="button" disabled={phase === "checking"} onClick={advance}>{phase === "checking" ? "Шалгаж байна…" : index + 1 >= items.length ? "Дуусгах" : "Дараах"}</button>
        </div>
      </section>
    </div>;
  }

  const summary = paceSummary(times, target);
  const correct = items.filter(item => reveals[keyOf(item)]?.correct).length;
  return <div className={styles.tool}>
    <div className={`${styles.panel} ${styles.toolSide}`}>
    <dl className={styles.facts}>
      <div className={styles.fact}><dt>Нийт / төсөв</dt><dd>{clockText(summary.total)} / {clockText(summary.budget)}</dd></div>
      <div className={styles.fact}><dt>Дунджаар</dt><dd>{clockText(summary.mean)} <small className={styles.muted}>зорилт {clockText(target)}</small></dd></div>
      <div className={styles.fact}><dt>Зөв</dt><dd>{correct}/{items.length}</dd></div>
    </dl>
    <p className={styles.tip}>{summary.onPace
      ? `Та хугацаандаа багтлаа. ${summary.over ? `${summary.over} асуултад зорилтоос удаан зарцуулсан ч бусад нь нөхсөн байна.` : "Бүх асуултыг зорилтоос хурдан бодсон байна."}`
      : `Төсвөөс ${clockText(summary.total - summary.budget)} илүү зарцууллаа. ${summary.over} асуулт зорилтоос удаан байлаа. Бодит шалгалтад ${clockText(target * 1.5)}-аас удаан бодлого дээр түр тэмдэглэгээ (flag) хийгээд үргэлжлүүлнэ үү.`}</p>
    <div className={styles.actions}>
      <button type="button" className="button" onClick={() => setPhase("pick")}>Дахин эхлэх</button>
      <span className={styles.muted}>Шалгасан хариултууд тухайн mock-ийн дадлагад хадгалагдана.</span>
    </div>
    </div>
    <div className={`${styles.scroll} ${styles.toolMain}`}><table className={styles.results}>
      <thead><tr><th>№</th><th>Mock</th><th>Чадвар</th><th>Хугацаа</th><th>Үр дүн</th></tr></thead>
      <tbody>{items.map((item, row) => {
        const reveal = reveals[keyOf(item)], time = times[row] ?? 0;
        return <tr key={keyOf(item)}><td>{row + 1}</td><td>{item.form} · №{item.label}</td><td lang="en">{item.domain}</td>
          <td className={time > target ? styles.over : styles.ok}>{clockText(time)}</td>
          <td>{reveal ? (reveal.correct ? <span className={styles.ok}>Зөв</span> : <span className={styles.over}>Буруу{reveal.answer ? ` · ${reveal.answer}` : ""}</span>) : "Шалгаагүй"}</td></tr>;
      })}</tbody>
    </table></div>
  </div>;
}
