"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnswerOptions } from "@/modules/exams/session-tools";
import { ExamFigureView } from "@/modules/exams/figure";
import type { PracticeReveal } from "@/modules/exam-practice/types";
import type { DrillQuestion } from "./service";
import styles from "./pro.module.css";

type Problem = { message: string; href?: string; plan?: boolean };

// SAT Pro → weak-spot plan → SAT skill drill (/workspace/progress/drill?type=<domain>). The server picks ten unchecked
// questions of the skill from different full mocks; each answer is checked by the practice API and stays in that mock's
// practice record, so it also counts in the weak-spot plan.
export function SatDrill({ domain, domains }: { domain: string; domains: readonly string[] }) {
  const [items, setItems] = useState<DrillQuestion[] | null>(null);
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [reveals, setReveals] = useState<Record<string, PracticeReveal>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [checking, setChecking] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [problem, setProblem] = useState<Problem | null>(null);
  const started = useRef(false);
  const keyOf = (item: DrillQuestion) => item.slug + "/" + item.id;

  async function load() {
    setLoading(true); setProblem(null);
    try {
      const response = await fetch("/api/workspace/progress/drill?type=" + encodeURIComponent(domain), { cache: "no-store" });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) { setItems(null); setProblem({ message: body.error ?? "Асуулт ачаалж чадсангүй.", href: body.href, plan: response.status === 402 }); return; }
      setItems(body.items); setResponses({}); setReveals({}); setErrors({});
    } catch {
      setProblem({ message: "Сүлжээний алдаа. Дахин оролдоно уу." });
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    void load();
    // Loads once for the skill the address names; another skill is another address.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function check(item: DrillQuestion) {
    const key = keyOf(item);
    setChecking(key); setErrors(current => ({ ...current, [key]: "" }));
    try {
      const response = await fetch(`/api/exam-practice/${item.slug}/check`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ questionId: item.id, response: responses[key] ?? "" }) });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) { setErrors(current => ({ ...current, [key]: body.error ?? "Шалгаж чадсангүй." })); return; }
      setReveals(current => ({ ...current, [key]: body.reveal }));
    } catch {
      setErrors(current => ({ ...current, [key]: "Сүлжээний алдаа. Дахин оролдоно уу." }));
    } finally {
      setChecking(null);
    }
  }

  const checked = items ? items.filter(item => reveals[keyOf(item)]).length : 0;
  const correct = items ? items.filter(item => reveals[keyOf(item)]?.correct === true).length : 0;
  return <div className={styles.drill}>
    <nav className={styles.chips} aria-label="SAT чадвар">{domains.map(item => <Link key={item} href={"/workspace/progress/drill?type=" + encodeURIComponent(item)} aria-current={item === domain ? "page" : undefined} lang="en">{item}</Link>)}</nav>
    {problem ? <p className={styles.error} role="alert">{problem.message}{" "}
      {problem.plan ? <Link href="/subscribe/sat_pro">SAT Pro →</Link> : problem.href ? <Link href={problem.href}>Шалгалт руу буцах →</Link> : null}</p> : null}
    {loading && !items ? <p className={styles.muted} role="status">Асуулт ачаалж байна…</p> : null}
    {items && !items.length ? <p className={styles.empty}>Энэ чадварын бүх асуултыг дадлагаар шалгасан байна. Өөр чадвар сонгоорой.</p> : null}
    {items?.length ? <>
      <div className={styles.drillStatus} role="status"><span><strong>{checked}/{items.length}</strong> шалгасан · <strong>{correct}</strong> зөв</span><span className={styles.meter} aria-hidden="true"><span style={{ width: (checked / items.length) * 100 + "%" }} /></span></div>
      <ol className={styles.drillItems}>{items.map((item, index) => {
        const key = keyOf(item), reveal = reveals[key], value = responses[key] ?? "";
        return <li key={key} className={styles.drillItem} data-result={reveal ? (reveal.correct ? "correct" : "wrong") : undefined} aria-labelledby={"drill-" + index}>
          <div className={styles.drillHead}><strong id={"drill-" + index}>{index + 1}. {item.form} · №{item.label}</strong><span lang="en">{item.domain}</span></div>
          {item.passage ? <p className={styles.passage} lang="en">{item.passage}</p> : null}
          {item.prompt ? <p className={styles.prompt} lang="en">{item.prompt}</p> : null}
          {item.figure ? <ExamFigureView figure={item.figure} /> : null}
          {item.kind === "choice"
            ? <AnswerOptions name={"drill-" + key} selected={value} disabled={Boolean(reveal)} onSelect={next => setResponses(current => ({ ...current, [key]: next }))}
              correctValue={reveal ? reveal.answerValue ?? reveal.answer : undefined} options={item.options.map(text => ({ value: text, content: text }))} />
            : <label className={styles.numberField}><span>Хариу (тоо эсвэл бутархай)</span><input inputMode="decimal" autoComplete="off" maxLength={12} value={value} disabled={Boolean(reveal)}
              onChange={event => setResponses(current => ({ ...current, [key]: event.target.value }))} /></label>}
          {reveal ? <div className={styles.feedback} role="status">
            <strong data-ok={reveal.correct ? "" : undefined}>{reveal.correct ? "Зөв" : value ? "Буруу" : "Хариулаагүй"}</strong>
            {reveal.answer ? <p>Зөв хариу: <b lang="en">{reveal.answer}</b></p> : null}
            {reveal.explanation ? <p>{reveal.explanation}</p> : null}
          </div> : null}
          {errors[key] ? <p className={styles.error} role="alert">{errors[key]}</p> : null}
          <div className={styles.drillActions}>
            {reveal ? null : <button type="button" className="button" disabled={checking === key} onClick={() => void check(item)}>{checking === key ? "Шалгаж байна…" : value ? "Шалгах" : "Хариуг харах"}</button>}
            <Link className="text-link" href={`/exams/${item.slug}/practice`} prefetch={false}>Бүтэн mock-ийн дадлагад нээх ↗</Link>
          </div>
        </li>;
      })}</ol>
      {checked === items.length ? <div className={styles.done}><p><strong>{correct}/{items.length} зөв</strong></p><button type="button" className="button" disabled={loading} onClick={() => void load()}>Шинэ 10 асуулт</button></div> : null}
    </> : null}
  </div>;
}
