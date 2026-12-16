"use client";
// Stage pages for the programmes whose real page is drawn inside a runner that needs a live attempt: SAT and IELTS
// (inline in runner.tsx) and ЭЕШ (entrance/session.tsx). Each keeps the real page's markup, classes and answer
// controls, with the reading text set in `PassageSplit` (layout 1 or 5). JLPT, HSK, TOPIK and TOEFL use the real ones.
import { useMemo, useRef, useState } from "react";
import { SheetSitting, type SheetChrome } from "@/modules/exams/sheet";
import { AnswerOptions, MathTools, PassagePane, useEliminations, usePassageScale, useQuestionShortcuts } from "@/modules/exams/session-tools";
import { ListeningSection } from "@/modules/exams/listening-section";
import { SpeakingRecorder } from "@/modules/exams/speaking-recorder";
import { ExamFigureView } from "@/modules/exams/figure";
import { RichText } from "@/modules/exams/rich-text";
import { GroupPage, SinglePage } from "@/modules/exams/entrance/session";
import type { ExamGroup, PublicQuestion, PublicStage } from "@/modules/exams/types";
import type { PreviewExam } from "./load";
import { PassageSplit } from "./frames";

export const PREVIEW_ATTEMPT = "layout-preview";
export type PageProps = {
  exam: PreviewExam; stage: PublicStage; answers: Record<string, string>; flags: string[]; elapsed: number; remaining: number;
  onChange: (id: string, value: string) => void; onFlag: (id: string) => void; chrome: SheetChrome;
};
const time = (seconds: number) => String(Math.floor(seconds / 60)).padStart(2, "0") + ":" + String(seconds % 60).padStart(2, "0");
const words = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

/** SAT and IELTS: runner.tsx's page (passage, question, answer; the Listening part; the speaking recorder; the break). */
export function StandardPage({ exam, stage, answers, flags, elapsed, remaining, onChange, onFlag, chrome }: PageProps) {
  const [index, setIndex] = useState(0);
  const [tools, setTools] = useState(false);
  const { struck, toggle: strike } = useEliminations(PREVIEW_ATTEMPT);
  const { scale, controls } = usePassageScale();
  const listening = stage.kind === "listening" || stage.id === "ielts-listening-check";
  const math = /^sat-math/.test(stage.id);
  const question = stage.questions[index] ?? stage.questions[0];
  const passage = question?.passage ? stage.passages?.find(p => p.title === question.passage)?.text ?? question.passage : "";
  useQuestionShortcuts(listening ? {} : {
    onPrevious: () => { if (index > 0) setIndex(index - 1); },
    onNext: () => { if (index < stage.questions.length - 1) setIndex(index + 1); },
    onFlag: () => { if (question) onFlag(question.id); },
    onOption: option => { const value = question?.options?.[option]; if (value) onChange(question.id, value); },
  });
  const items = stage.questions.map((q, i) => ({ id: q.id, label: String(i + 1), state: answers[q.id]?.trim() ? "answered" as const : undefined, flagged: flags.includes(q.id) }));
  const groups = stage.kind === "break" || stage.questions.length < 2 ? [] : [{ id: stage.id, title: stage.title, items }];
  const change = (value: string) => { if (question) onChange(question.id, value); };
  return <SheetSitting chrome={chrome} heading={stage.title} groups={groups} current={listening ? undefined : question?.id}
    onJump={listening ? undefined : id => setIndex(stage.questions.findIndex(q => q.id === id))}
    tools={math ? <button type="button" aria-pressed={tools} onClick={() => setTools(v => !v)}>Тооны машин / томьёо</button> : null}
    note={listening ? "Хуудас бичлэгийг дагана. Хариулсан асуулт энд тэмдэглэгдэнэ." : undefined}>
    <div className="exam-workspace">
      {listening ? <ListeningSection version={exam.audioRevision} attemptId={PREVIEW_ATTEMPT} slug={exam.slug} stage={stage} elapsed={stage.kind === "listening" ? elapsed : null} answers={answers} flags={flags} disabled={false} onChange={onChange} onFlag={onFlag} /> : null}
      {stage.kind === "speaking" ? <SpeakingRecorder key={stage.id} onComplete={() => {}} /> : null}
      {tools && math ? <MathTools /> : null}
      {listening ? null : stage.kind === "break" ? <section className="exam-break"><p className="eyebrow">Scheduled break · 10 minutes</p><h2>Амраад, Math хэсэгт бэлдээрэй.</h2><p>Завсарлага дуусмагц дараагийн хэсэг эхэлнэ. Энэ цагийг урагшлуулах эсвэл дахин эхлүүлэх боломжгүй.</p><strong>{time(remaining)}</strong></section>
        : question ? <PassageSplit passage={passage ? <PassagePane title={stage.passages ? question.passage! : "Passage / Information"} text={passage} caption={question.kind === "essay" ? "Academic Writing · Task 1 data" : undefined} tables={exam.program === "sat"} controls={controls} scale={scale} /> : null}>
          <section className="exam-answer-panel">
            <div className="exam-question-number"><strong>{question.kind === "essay" ? "Task" : "Question"} {index + 1} of {stage.questions.length}</strong><button type="button" aria-pressed={flags.includes(question.id)} onClick={() => onFlag(question.id)}>⚑ {flags.includes(question.id) ? "Тэмдэглэсэн" : "Дараа харах"}</button></div>
            <h2 className="keep-case" lang="en">{question.prompt}</h2>
            {question.figure ? <ExamFigureView figure={question.figure} /> : null}
            {question.kind === "choice" ? <AnswerOptions name={question.id} selected={answers[question.id]} disabled={false} onSelect={change} lang="en" struck={struck[question.id]} onStrike={option => strike(question.id, option)} labels={question.optionLabels} options={question.options!.map(option => ({ value: option, content: option }))} />
              : question.kind === "essay" || question.kind === "speaking" ? <div className="exam-written-response">
                <label htmlFor="exam-text">{stage.kind === "speaking" ? "Туслах тэмдэглэл (үнэлгээ нь ярианы бичлэгээр хийгдэнэ)" : stage.kind === "preparation" ? "Нэг минутын төлөвлөгөө" : "Your response"}</label>
                <textarea id="exam-text" lang="en" rows={question.kind === "essay" ? 17 : 5} maxLength={question.kind === "essay" ? 16000 : 4000} value={answers[question.id] ?? ""} onChange={e => change(e.target.value)} />
                <p className="fine-print">{words(answers[question.id] ?? "")} words{question.minWords ? " · Minimum " + question.minWords : ""}</p>
              </div>
              : <div className="exam-short-response"><label htmlFor="exam-short">{question.kind === "number" ? "Numerical response — integer, decimal or fraction" : "Your answer — follow the word/number limit above"}</label><input id="exam-short" lang="en" autoComplete="off" maxLength={question.kind === "number" ? 32 : 120} value={answers[question.id] ?? ""} onChange={e => change(e.target.value)} /></div>}
          </section>
        </PassageSplit> : null}
    </div>
  </SheetSitting>;
}

type EeshPage = { id: string; group?: ExamGroup; indexes: number[] };

/** ЭЕШ: entrance/session.tsx's pages (one question, or a group page) and its answer-sheet sections. */
export function EeshPage({ exam, stage, answers, flags, onChange, onFlag, chrome }: PageProps) {
  const questions = stage.questions;
  const subject = exam.subject ?? "math";
  const [index, setIndex] = useState(0), [focusId, setFocusId] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const pages = useMemo<EeshPage[]>(() => {
    const result: EeshPage[] = [];
    const seen = new Set<number>();
    for (const group of stage.groups ?? []) {
      const indexes = questions.map((question, at) => question.groupId === group.id ? at : -1).filter(at => at >= 0);
      if (!indexes.length) continue;
      indexes.forEach(at => seen.add(at));
      if (group.pageMode === "group") result.push({ id: "g-" + group.id, group, indexes });
      else indexes.forEach(at => result.push({ id: "q-" + questions[at].id, group, indexes: [at] }));
    }
    questions.forEach((question, at) => { if (!seen.has(at)) result.push({ id: "q-" + question.id, indexes: [at] }); });
    return result;
  }, [stage, questions]);
  const sections = useMemo(() => {
    const order: string[] = [];
    const map = new Map<string, { title: string; items: PublicQuestion[] }>();
    for (const group of stage.groups?.length ? stage.groups : [{ id: "all", title: stage.title } as ExamGroup]) {
      const title = group.section ?? group.title ?? stage.title;
      if (!map.has(title)) { map.set(title, { title, items: [] }); order.push(title); }
      questions.forEach(question => { if (question.groupId === group.id) map.get(title)!.items.push(question); });
    }
    const known = new Set(order.flatMap(title => map.get(title)!.items.map(item => item.id)));
    const rest = questions.filter(item => !known.has(item.id));
    if (rest.length) { map.set("rest", { title: "Бусад", items: rest }); order.push("rest"); }
    return order.map(title => map.get(title)!).filter(section => section.items.length);
  }, [stage, questions]);
  const pageIndex = Math.max(0, pages.findIndex(page => page.indexes.includes(index)));
  const page = pages[pageIndex] ?? { id: "q-" + questions[0]?.id, indexes: [0] };
  const activeId = focusId && page.indexes.some(at => questions[at].id === focusId) ? focusId : questions[page.indexes[0]]?.id;
  const activeQuestion = questions.find(question => question.id === activeId);
  const passage = activeQuestion?.passage ? stage.passages?.find(item => item.title === activeQuestion.passage)?.text ?? activeQuestion.passage : "";
  const goTo = (at: number) => {
    if (at < 0 || at >= questions.length) return;
    setIndex(at); setFocusId(questions[at].id);
    requestAnimationFrame(() => document.getElementById("eesh-q-" + questions[at].id)?.scrollIntoView({ block: "nearest" }));
  };
  useQuestionShortcuts({
    onPrevious: () => { const target = pages[pageIndex - 1]; if (target) goTo(target.indexes[0]); },
    onNext: () => { const target = pages[pageIndex + 1]; if (target) goTo(target.indexes[0]); },
    onFlag: () => { if (activeId) onFlag(activeId); },
    onOption: option => { if (activeQuestion?.kind !== "choice") return; const value = activeQuestion.options?.[option]; if (value) onChange(activeQuestion.id, value); },
  });
  const groups = sections.map(section => ({ id: section.title, title: section.title, items: section.items.map(question => ({ id: question.id, label: question.number ?? "", state: answers[question.id]?.trim() ? "answered" as const : undefined, flagged: flags.includes(question.id) })) }));
  const pageQuestions = page.indexes.map(at => ({ question: questions[at], at }));
  const group = page.group;
  return <SheetSitting chrome={chrome} heading={stage.title} groups={groups} current={activeId} onJump={id => goTo(questions.findIndex(q => q.id === id))}>
    <div className="xr-eesh" lang={subject === "english" ? "en" : "mn"}>
      <PassageSplit passage={passage ? <aside className="eesh-passage" aria-label="Унших эх">
        <header><p className="eyebrow">ЭХ ТЕКСТ</p><h2>{activeQuestion?.passage}</h2></header>
        <div className="eesh-passage-text"><RichText text={passage} /></div>
      </aside> : null}>
        <div className="eesh-page-body">
          {page.indexes.length > 1 || group?.pageMode === "group"
            ? <GroupPage group={group} items={pageQuestions} answers={answers} flags={flags} conflict={false} subject={subject} onChange={onChange} onFlag={onFlag} onFocus={setFocusId} />
            : pageQuestions[0] ? <SinglePage question={pageQuestions[0].question} group={group} answers={answers} flags={flags} conflict={false} subject={subject} onChange={onChange} onFlag={onFlag} onFocus={setFocusId} heading={heading} /> : null}
        </div>
      </PassageSplit>
    </div>
  </SheetSitting>;
}
