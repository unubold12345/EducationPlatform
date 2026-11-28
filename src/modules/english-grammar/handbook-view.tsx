"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnswerOptions } from "@/modules/exams/session-tools";
import { RichText } from "@/modules/exams/rich-text";
import { ToeflPracticeItem } from "@/modules/exams/toefl/practice";
import type { PracticeQuestion, PracticeReveal } from "@/modules/exam-practice/types";
import type { PublicItem } from "@/modules/sat-workshop/lessons";
import { Icon } from "@/modules/workspace/icons";
import { TabButton } from "@/components/book-client";
import { isLongStem, keepInView, LessonRunner, Segments, shortOptions } from "@/components/lesson-runner";
import { EXAM_NAMES, HANDBOOK_PROGRESS_STORE as STORE, type ExamCounts, type HandbookExam, type MockEntryView } from "./handbook-shared";
import styles from "@/components/book-page.module.css";

// The handbook's interactive tabs (owner 2026-11-21: like the JLPT/HSK/TOPIK workshops): «Дасгал», the handbook's own items,
// and «Mock-ийн асуулт», the mocks' questions on the topic checked through that mock's practice mode; both one question at a
// time like the deck quiz. The server sends no key.

/** «Дасгал»: the handbook's items one at a time, or what a locked topic holds. */
export function HandbookPractice({ topicId, items, lockedCount, signedIn, loginHref, plansHref, plans, nextHref }: {
  topicId: string; items: PublicItem[] | null; lockedCount: number; signedIn: boolean; loginHref: string; plansHref: string; plans: string[]; nextHref?: string;
}) {
  if (!items) return <div className={styles.locked}>
    <p><strong>{lockedCount} дасгал</strong> энэ сэдэвт бий. Бүлэг бүрийн эхний сэдэв бүх хэрэглэгчид нээлттэй; бусад нь англи хэлний багцад багтана ({plans.join(", ")}).</p>
    {signedIn ? <Link className={styles.primary} href={plansHref}>Багц харах →</Link> : <Link className={styles.primary} href={loginHref}>Нэвтрэх →</Link>}
  </div>;
  return <LessonRunner key={topicId} book="grammar" topicId={topicId} items={items} signedIn={signedIn} loginHref={loginHref} checkUrl="/api/labs/grammar-lessons" store={STORE}
    after={<><TabButton to="mock" className={styles.secondary}>Mock-ийн асуулт</TabButton>
      {nextHref ? <Link className={styles.primary} href={nextHref} prefetch={false} scroll={false}>Дараах сэдэв →</Link> : null}</>} />;
}

type Loaded = { slug: string; title: string; question: PracticeQuestion; response: string; reveal: PracticeReveal | null };
/** «Mock-ийн асуулт»: the mocks' questions on this topic one at a time (a long text beside the question), with an exam switch. */
export function HandbookMock({ topicId, entries, lockedMocks, signedIn, loginHref, plansHref, exam }: {
  topicId: string; entries: MockEntryView[]; lockedMocks: ExamCounts; signedIn: boolean; loginHref: string; plansHref: string; exam: HandbookExam | null;
}) {
  const exams = (["eesh", "sat", "toefl"] as const).filter(name => entries.some(entry => entry.exam === name));
  const [pick, setPick] = useState<"eesh" | "sat" | "toefl" | undefined>(exam && exam !== "ielts" && exams.includes(exam) ? exam : exams[0]);
  const list = entries.filter(entry => entry.exam === pick);
  const [at, setAt] = useState(0);
  const [states, setStates] = useState<Record<string, MockEntryView["state"]>>(() => Object.fromEntries(entries.map(entry => [entry.slug + "/" + entry.id, entry.state])));
  const [loaded, setLoaded] = useState<Record<string, Loaded>>({});
  const [value, setValue] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const box = useRef<HTMLElement>(null);
  const entry = list[Math.min(at, list.length - 1)];
  const keyOf = (item: MockEntryView) => item.slug + "/" + item.id;
  const current = entry ? loaded[keyOf(entry)] : undefined;
  useEffect(() => {
    if (!entry || !signedIn || loaded[keyOf(entry)]) return;
    // The error is cleared by whatever moved to this question (the bar, «Үргэлжлүүлэх», the exam switch).
    const controller = new AbortController();
    fetch(`/api/labs/grammar-mock?topic=${encodeURIComponent(topicId)}&slug=${encodeURIComponent(entry.slug)}&id=${encodeURIComponent(entry.id)}`, { signal: controller.signal })
      .then(async response => {
        const body = await response.json().catch(() => ({}));
        if (!response.ok) { setError(body.error ?? "Асуултыг ачаалж чадсангүй."); return; }
        setLoaded(state => ({ ...state, [keyOf(entry)]: body as Loaded }));
        setValue(state => ({ ...state, [keyOf(entry)]: (body as Loaded).response ?? "" }));
      }).catch(() => { if (!controller.signal.aborted) setError("Сүлжээний алдаа. Дахин оролдоно уу."); });
    return () => controller.abort();
  }, [entry, signedIn, loaded, topicId]);
  const lockedTotal = lockedMocks.eesh + lockedMocks.sat + lockedMocks.toefl;
  const lockedCounts = (["eesh", "sat", "toefl"] as const).filter(name => lockedMocks[name]).map(name => `${EXAM_NAMES[name]} ${lockedMocks[name]}`).join(", ");
  const lockedLine = lockedTotal ? <p className={styles.lockedLine}>Таны нээгээгүй mock-д энэ сэдвийн {lockedCounts} асуулт бий. <Link href={plansHref}>Багц харах →</Link></p> : null;
  if (!signedIn) return <div className={styles.locked}><p>Mock-уудад энэ сэдвээр <strong>{entries.length + lockedTotal}</strong> асуулт гарсан. Нэвтэрч, өөрийн нээлттэй mock-ийн асуултаар дасгал хийнэ үү.</p>
    <Link className={styles.primary} href={loginHref}>Нэвтрэх →</Link></div>;
  if (!entry) return lockedTotal
    ? <div className={styles.locked}><p>Энэ сэдвийн {lockedCounts} асуулт таны нээгээгүй mock-д байна. Тэр mock-уудыг багцаар нээнэ үү.</p><Link className={styles.primary} href={plansHref}>Багц харах →</Link></div>
    : <div className={styles.locked}><p>Энэ сэдвээр mock-д асуулт гараагүй байна. «Дасгал» хэсгийг ашиглана уу.</p></div>;

  const key = keyOf(entry), reveal = current?.reveal ?? null, answer = value[key] ?? "", question = current?.question;
  const base = `/api/exam-practice/${encodeURIComponent(entry.slug)}`;
  const go = (index: number) => { setAt(index); setError(""); keepInView(box.current); };
  async function check() {
    if (!question || !answer || busy) return;
    setBusy(true); setError("");
    try {
      const response = await fetch(base + "/check", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ questionId: entry.id, response: answer }), signal: AbortSignal.timeout(15000) });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) { setError(body.error ?? "Шалгаж чадсангүй."); return; }
      const next = body.reveal as PracticeReveal;
      setLoaded(state => ({ ...state, [key]: { ...state[key], reveal: next } }));
      setStates(state => ({ ...state, [key]: next.correct === null ? "review" : next.correct ? "correct" : "wrong" }));
    } catch { setError("Сүлжээний алдаа. Дахин оролдоно уу."); } finally { setBusy(false); }
  }
  async function retry() {
    setBusy(true); setError("");
    try {
      const response = await fetch(base, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ retry: [entry.id] }), signal: AbortSignal.timeout(15000) });
      if (!response.ok) { const body = await response.json().catch(() => ({})); setError(body.error ?? "Дахин эхлүүлж чадсангүй."); return; }
      setLoaded(state => ({ ...state, [key]: { ...state[key], reveal: null } })); setValue(state => ({ ...state, [key]: "" }));
      setStates(state => ({ ...state, [key]: null }));
    } catch { setError("Сүлжээний алдаа. Дахин оролдоно уу."); } finally { setBusy(false); }
  }
  const english = entry.exam === "eesh";
  const text = (content: string) => english ? <RichText text={content} /> : content;
  const choices = question?.kind === "choice" ? question.options ?? [] : [];
  // A reading text (the mock's context or passage) goes beside the question, as on the exam screen; TOEFL items keep their own layout.
  const long = question && !question.toefl ? [question.context, question.passage].filter(Boolean).join("\n") : "";
  const split = Boolean(question && !question.toefl && isLongStem(long, null));
  const instructions = question?.instructions ? <p className={styles.instructions} lang="en">{text(question.instructions)}</p> : null;
  const reading = question && !question.toefl ? <>
    {question.context ? <div className={styles.context} lang="en"><RichText text={question.context} /></div> : null}
    {question.passage ? <p className={split ? styles.passage : styles.sentence} lang="en">{question.passage}</p> : null}
  </> : null;
  const result = reveal ? (reveal.correct === null ? undefined : reveal.correct ? "correct" : "wrong") : undefined;
  return <>
    {exams.length > 1 ? <div className={styles.toggles} role="group" aria-label="Шалгалт">{exams.map(name => <button key={name} type="button" className={styles.toggle} aria-pressed={pick === name}
      onClick={() => { setPick(name); setAt(0); setError(""); }}>{EXAM_NAMES[name]} · {entries.filter(item => item.exam === name).length}</button>)}</div> : null}
    <section ref={box} className={styles.quiz} aria-label={`${EXAM_NAMES[entry.exam]} mock-ийн асуулт`} aria-busy={!question}>
      <div className={styles.quizTop}>
        <strong>{EXAM_NAMES[entry.exam]} · {at + 1} / {list.length}</strong>
        <Segments states={list.map(item => states[keyOf(item)] ?? null)} at={at} onPick={go} label={index => list[index].source} />
        <span className={styles.quizScore}>{entry.source}</span>
      </div>
      <div className={styles.quizBody} data-split={split ? "" : undefined}>
        {split ? <div className={styles.quizText}>{instructions}{reading}</div> : null}
        <div className={styles.quizMain}>
          {!question ? <p className={styles.muted}>{error ? "" : "Ачаалж байна…"}</p> : <>
            {split ? null : <>{instructions}{reading}</>}
            {question.toefl ? <ToeflPracticeItem question={question} value={answer} disabled={Boolean(reveal)} base={base} onChange={next => setValue(state => ({ ...state, [key]: next }))} /> : null}
            {question.prompt && !question.toefl ? <p className={styles.question} lang="en">{text(question.prompt)}</p> : null}
            {choices.length ? <div className={styles.choices} data-wide={shortOptions(choices) ? undefined : ""}>
              <AnswerOptions name={`mock-${entry.slug}-${entry.id}`} selected={answer} disabled={Boolean(reveal) || busy} labels={question.optionLabels}
                onSelect={next => setValue(state => ({ ...state, [key]: next }))} correctValue={reveal ? reveal.answerValue ?? reveal.answer : undefined}
                options={choices.map(option => ({ value: option, content: text(option) }))} /></div> : null}
            {(question.kind === "short" || question.kind === "number") && !question.toefl ? <label className={styles.numberField}><span>Хариу</span>
              <input lang="en" autoComplete="off" spellCheck={false} maxLength={160} disabled={Boolean(reveal)} value={answer} onChange={event => setValue(state => ({ ...state, [key]: event.target.value }))}
                onKeyDown={event => { if (event.key === "Enter") void check(); }} /></label> : null}
          </>}
          {error ? <p className={styles.error} role="alert">{error}</p> : null}
        </div>
      </div>
      <footer className={styles.answerBar} data-state={result} aria-live="polite">
        <div className={styles.answerText}>
          {reveal ? <>
            <strong>{result ? <Icon name={reveal.correct ? "check" : "close"} size={20} /> : null}{reveal.correct === null ? "Шалгасан" : reveal.correct ? "Зөв" : "Буруу"}</strong>
            {!reveal.correct ? <p>Зөв хариу: <b lang="en">{reveal.answer}</b></p> : null}
            {reveal.explanation ? <p>{reveal.explanation}</p> : null}
          </> : null}
        </div>
        <div className={styles.answerActions}>
          {reveal ? <>
            <button type="button" className={styles.secondary} disabled={busy} onClick={() => void retry()}>Дахин оролдох</button>
            {at < list.length - 1 ? <button type="button" className={styles.primary} onClick={() => go(at + 1)}>Үргэлжлүүлэх</button> : null}
          </> : question ? <>
            {at < list.length - 1 ? <button type="button" className={styles.secondary} onClick={() => go(at + 1)}>Алгасах</button> : null}
            <button type="button" className={styles.primary} disabled={busy || !answer} onClick={() => void check()}>{busy ? "Шалгаж байна…" : "Шалгах"}</button>
          </> : null}
        </div>
      </footer>
      <p className={styles.quizFoot}>Хариу тухайн mock-ийн дадлагын горимд хадгалагдана.</p>
    </section>
    {lockedLine}
  </>;
}
