"use client";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { AnswerOptions } from "@/modules/exams/session-tools";
import { RichText } from "@/modules/exams/rich-text";
import { ExamFigureView } from "@/modules/exams/figure";
import type { PracticeReveal } from "@/modules/exam-practice/types";
import { drillHref, drillQuery, type DrillChoice } from "./contracts";
import { READING_TIPS, taskKey, type TaskItem, type TaskKind } from "./tasks";
import styles from "./eesh.module.css";

const MathText = dynamic(() => import("@/modules/exams/math-text").then(module => module.MathText));
const MathFormula = dynamic(() => import("@/modules/exams/math-text").then(module => module.MathFormula));

type Problem = { kind: "login" | "plan" | "sitting" | "other"; message: string; href?: string };

// Workshop → ЭЕШ → Part II (/labs/eesh/<subject>/part2) and English texts (/labs/eesh/english/reading), owner request
// 2026-11-20: one whole task at a time with every sub-question. The server picks an unworked task from the papers this
// student may practise; each sub-question is checked by the practice API and stays in that mock's practice record.
export function EeshTask({ subject, kind, choices, signedIn, open, total, initial }: { subject: string; kind: TaskKind; choices: DrillChoice[]; signedIn: boolean; open: number; total: number; initial?: string }) {
  const page = kind === "part2" ? "part2" : "reading";
  const usable = choices.filter(choice => open ? choice.count > 0 : choice.free > 0);
  const start = usable.find(choice => choice.value === initial) ?? usable[0];
  const router = useRouter();
  const [choice, setChoice] = useState(start?.value ?? "");
  const [task, setTask] = useState<TaskItem | null>(null);
  const [none, setNone] = useState(false);
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [reveals, setReveals] = useState<Record<string, PracticeReveal>>({});
  const [itemErrors, setItemErrors] = useState<Record<string, string>>({});
  const [checking, setChecking] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [problem, setProblem] = useState<Problem | null>(null);
  const seen = useRef<string[]>([]);
  const started = useRef(false);
  const selectId = useId();
  const math = subject === "math" || subject === "physics", english = subject === "english", lang = english ? "en" : "mn";
  const text = (value: string) => math ? <MathText text={value} /> : <RichText text={value} />;

  async function load(value = choice) {
    if (!value) return;
    setLoading(true); setProblem(null); setNone(false);
    try {
      const skip = seen.current.slice(-30).map(encodeURIComponent).join(",");
      const response = await fetch(`/api/labs/eesh-task?subject=${subject}&kind=${kind}&${drillQuery(value)}${skip ? "&skip=" + skip : ""}`, { cache: "no-store" });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) {
        setTask(null);
        setProblem({ kind: response.status === 401 ? "login" : response.status === 402 ? "plan" : response.status === 403 && body.href ? "sitting" : "other", message: body.error ?? "Даалгавар ачаалж чадсангүй.", href: body.href });
        return;
      }
      const next: TaskItem | null = body.task;
      setTask(next); setNone(!next); setResponses({}); setReveals({}); setItemErrors({});
      if (next) seen.current.push(taskKey(next));
    } catch {
      setProblem({ kind: "other", message: "Сүлжээний алдаа. Дахин оролдоно уу." });
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    if (started.current || !signedIn || !initial || start?.value !== initial) return;
    started.current = true;
    void load(start.value);
    // Runs once for the value the page was opened with.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function check(id: string) {
    if (!task) return;
    setChecking(id); setItemErrors(current => ({ ...current, [id]: "" }));
    try {
      const response = await fetch(`/api/exam-practice/${task.slug}/check`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ questionId: id, response: responses[id] ?? "" }) });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) { setItemErrors(current => ({ ...current, [id]: body.error ?? "Шалгаж чадсангүй." })); return; }
      setReveals(current => ({ ...current, [id]: body.reveal }));
    } catch {
      setItemErrors(current => ({ ...current, [id]: "Сүлжээний алдаа. Дахин оролдоно уу." }));
    } finally {
      setChecking(null);
    }
  }
  async function checkAll() {
    if (!task) return;
    for (const question of task.questions) if (!reveals[question.id]) await check(question.id);
  }

  const login = "/login?next=" + encodeURIComponent(drillHref(subject, undefined, page));
  const startTask = () => { if (choice === initial) void load(); else { setLoading(true); router.push(drillHref(subject, choice, page), { scroll: false }); } };
  const groups = [...new Set(usable.map(item => item.group))];
  const noun = kind === "part2" ? "даалгавар" : "текст";

  if (!signedIn) return <div className={styles.drill}><p className={styles.access}><Link href={login}>Нэвтэрч</Link> орсны дараа дасгал хийнэ. Үнэгүй бүртгэлд үнэгүй туршилтын {noun} нээлттэй.</p></div>;
  if (!usable.length) return <div className={styles.drill}><p className={styles.access}>Таны нээлттэй mock-д ийм {noun} байхгүй байна. <Link href="/workspace/plans">ЭЕШ багц</Link> бүх mock-ийн {noun}ийг нээнэ.</p></div>;

  const checkedCount = task ? task.questions.filter(question => reveals[question.id]).length : 0;
  const earned = task ? task.questions.filter(question => reveals[question.id]?.correct).reduce((sum, question) => sum + question.points, 0) : 0;
  const tips = task && english ? READING_TIPS[task.domain] : undefined;
  // The JLPT reading page's layout (owner 2026-11-21): the questions on the left, the settings in a card on the right; the
  // settings come first on a narrow page.
  return <div className={styles.split}>
    <div className={styles.splitSide}>
    <h2 className={styles.sideTitle}>{kind === "part2" ? "Шинэ даалгавар" : "Шинэ текст"}</h2>
    <div className={styles.picker}>
      <div className={styles.field}><label htmlFor={selectId}>{english ? "Төрөл, сэдэв" : "Сэдэв"}</label><select id={selectId} value={choice} onChange={event => setChoice(event.target.value)}>
        {groups.map(group => <optgroup key={group} label={group}>{usable.filter(item => item.group === group).map(item => <option key={item.value} value={item.value}>{item.label} · {open ? item.count : item.free}</option>)}</optgroup>)}
      </select></div>
      <button type="button" className="button" disabled={loading || !choice} onClick={startTask}>{loading ? "Ачаалж байна…" : task ? `Дараагийн ${noun}` : `${kind === "part2" ? "Даалгавар" : "Текст"} авах`}</button>
    </div>
    <p className={styles.access}>{open ? `Таны нээлттэй ${open}/${total} mock-оос сонгоно. Ажиллаагүй ${noun} эхэлж гарна.` : <>Үнэгүй туршилтаас. Бүх {total} mock-ийн {noun}ийг <Link href="/workspace/plans">ЭЕШ багц</Link> эсвэл тухайн mock-ийн эрх нээнэ.</>}</p>
    {problem ? <p className={styles.error} role="alert">{problem.message}{" "}
      {problem.kind === "login" ? <Link href={login}>Нэвтрэх →</Link> : problem.kind === "plan" ? <Link href="/workspace/plans">Багц харах →</Link> : problem.kind === "sitting" && problem.href ? <Link href={problem.href}>Шалгалт руу буцах →</Link> : null}</p> : null}
    {task ? <div className={styles.status} role="status"><span><strong>{checkedCount}/{task.questions.length}</strong> шалгасан · {earned}/{task.points} оноо</span><span className={styles.progress}><span style={{ width: (checkedCount / task.questions.length) * 100 + "%" }} /></span></div> : null}
    {tips ? <details className={styles.tips} open><summary>Энэ төрлийн даалгаврын зөвлөгөө</summary><ul>{tips.map(tip => <li key={tip}>{tip}</li>)}</ul></details> : null}
    </div>
    <div className={styles.splitMain}>
    {!task && !none ? <div className={styles.placeholder} role={loading ? "status" : undefined}><h2>{loading ? "Ачаалж байна…" : "Сэдвээ сонгоно уу"}</h2>{loading ? null : <p>«{kind === "part2" ? "Даалгавар" : "Текст"} авах» товчийг дарахад {kind === "part2" ? "даалгавар" : "текст"} энд бүтнээрээ гарна.</p>}</div> : null}
    {none ? <p className={styles.empty}>Энэ сэдвийн нээлттэй {noun}ийг бүгдийг нь ажилласан байна. Өөр сэдэв сонгох эсвэл mock-ийн дадлагад «дахин ажиллах»-аар нээнэ үү.</p> : null}
    {task ? <article className={styles.taskCard} aria-labelledby="task-title">
      <div className={styles.itemHead}><strong id="task-title">{task.year ?? "Үнэгүй туршилт"} · {task.form} · {kind === "part2" ? "Даалгавар " + task.title : task.title}</strong><span>{task.domain} · {task.questions.length} асуулт · {task.points} оноо</span></div>
      {task.instructions ? <div className={kind === "part2" ? styles.statement : styles.task} lang={english ? "en" : "mn"}>{text(task.instructions)}</div> : null}
      {task.figure ? <div className={styles.figureFrame}><ExamFigureView figure={task.figure} /></div> : null}
      {task.context ? <section className={styles.textBlock}><p className={styles.eyebrow}>{task.contextTitle ?? "Өгөгдөл"}</p><div lang={lang}><RichText text={task.context} /></div></section> : null}
      {task.passage ? <section className={styles.textBlock} aria-label={task.passage.title}><p className={styles.eyebrow}>{task.passage.title}</p><div className={styles.passage} lang={lang}><RichText text={task.passage.text} /></div></section> : null}
      {task.wordBank?.length ? <section className={styles.textBlock} aria-label="Сонголтын сан"><p className={styles.eyebrow}>Сонголтууд</p><ol className={styles.bank}>{task.wordBank.map(item => <li key={item.label}><span>{item.label}</span><RichText text={item.text} /></li>)}</ol></section> : null}
      <ol className={styles.items}>{task.questions.map(question => {
        const reveal = reveals[question.id], value = responses[question.id] ?? "", inputId = "task-" + question.id;
        return <li key={question.id} className={styles.item} data-result={reveal ? (reveal.correct ? "correct" : "wrong") : undefined} data-short={question.options?.every(text => text.length <= 30) ? "" : undefined} aria-labelledby={inputId + "-label"}>
          <div className={styles.itemHead}><strong id={inputId + "-label"}>{question.label}</strong><span>{question.points} оноо{question.checked && !reveal ? " · өмнө шалгасан" : ""}</span></div>
          {question.prompt ? <div className={styles.prompt} lang={lang}>{text(question.prompt)}</div> : null}
          {question.figure ? <ExamFigureView figure={question.figure} /> : null}
          {question.kind === "choice" && question.options?.length ? <AnswerOptions name={inputId} selected={value} disabled={Boolean(reveal) || question.checked} lang={lang} labels={question.optionLabels} compact={question.compactOptions}
            onSelect={next => setResponses(current => ({ ...current, [question.id]: next }))} correctValue={reveal ? reveal.answerValue ?? reveal.answer : undefined}
            options={question.options.map(option => ({ value: option, content: subject === "math" ? <MathFormula text={option} /> : <RichText text={option} /> }))} />
            : <div className={styles.answer}><label htmlFor={inputId}>Хариу</label><input id={inputId} lang={lang} autoComplete="off" spellCheck={false} inputMode={question.kind === "number" ? "decimal" : undefined} maxLength={160} disabled={Boolean(reveal) || question.checked} value={value} onChange={event => setResponses(current => ({ ...current, [question.id]: event.target.value }))} onKeyDown={event => { if (event.key === "Enter" && !reveal) void check(question.id); }} /></div>}
          {reveal ? <div className={styles.feedback} role="status">
            <strong data-ok={reveal.correct ? "" : undefined} data-bad={reveal.correct ? undefined : ""}>{reveal.correct ? "Зөв" : question.checked && !value ? "Өмнөх хариу" : value ? "Буруу" : "Хариулаагүй"}</strong>
            {reveal.answer ? <p>Зөв хариу: <b lang={lang}>{subject === "math" ? <MathFormula text={reveal.answer} /> : reveal.answer}</b></p> : null}
            {reveal.explanation ? <p lang="mn">{math ? <MathText text={reveal.explanation} /> : reveal.explanation}</p> : null}
          </div> : null}
          {itemErrors[question.id] ? <p className={styles.error} role="alert">{itemErrors[question.id]}</p> : null}
          {reveal ? null : <div className={styles.itemActions}><button type="button" className="button" disabled={checking !== null} onClick={() => void check(question.id)}>{checking === question.id ? "Шалгаж байна…" : question.checked ? "Хариуг харах" : value ? "Шалгах" : "Хариуг харах"}</button></div>}
        </li>;
      })}</ol>
      <div className={styles.status} role="status"><span><strong>{checkedCount}/{task.questions.length}</strong> шалгасан · {earned}/{task.points} оноо</span>
        <span className={styles.itemActions}>
          {checkedCount < task.questions.length ? <button type="button" className="button" disabled={checking !== null} onClick={() => void checkAll()}>Бүгдийг шалгах</button> : <button type="button" className="button" disabled={loading} onClick={startTask}>Дараагийн {noun}</button>}
          <Link className="text-link" href={`/exams/${task.slug}/practice`} prefetch={false}>Бүтэн mock-ийн дадлагад нээх ↗</Link>
        </span>
      </div>
    </article> : null}
    </div>
  </div>;
}
