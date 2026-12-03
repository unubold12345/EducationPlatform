"use client";
import dynamic from "next/dynamic";
import { AnswerOptions, PassagePane } from "@/modules/exams/session-tools";
import { RichText } from "@/modules/exams/rich-text";
import { ExamFigureView } from "@/modules/exams/figure";
import { JapaneseText } from "@/modules/exams/jlpt/text";
import { TopikGroupHead, TopikQuestion, TopikWriting } from "@/modules/exams/topik/view";
import { HskMaterial, HskQuestion, hskPart } from "@/modules/exams/hsk/view";
import { ToeflPracticeItem } from "@/modules/exams/toefl/practice";
import type { PracticeForm, PracticeQuestion } from "@/modules/exam-practice/types";

const MathText = dynamic(() => import("@/modules/exams/math-text").then(module => module.MathText));
const MathFormula = dynamic(() => import("@/modules/exams/math-text").then(module => module.MathFormula));
const words = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

/**
 * One question of a timed section, printed as practice mode prints it (the same JLPT, HSK, TOPIK, TOEFL and ЭЕШ pieces),
 * without a check button: the trainer marks the whole section at the end. Listening and speaking never reach the trainer.
 */
export function PaceQuestion({ subject, slug, question, passages, value, readings, onChange }: {
  subject: PracticeForm["subject"]; slug: string; question: PracticeQuestion; passages: PracticeForm["passages"];
  value: string; readings: boolean; onChange: (value: string) => void;
}) {
  const jlpt = subject === "jlpt", hsk = subject === "hsk", topik = subject === "topik", toefl = subject === "toefl";
  // ЭЕШ papers: formulas in maths and physics, marked-up English, Mongolian answers (as practice mode prints them).
  const entrance = subject.startsWith("eesh-"), english = subject === "eesh-english", formulas = subject === "eesh-math" || subject === "eesh-physics";
  const part = hsk ? hskPart(question.section, question.hskGroup) : undefined;
  const answerLang = jlpt ? "ja" : hsk ? "zh-CN" : topik ? "ko" : entrance && !english ? "mn" : "en";
  const text = (value: string) => formulas ? <MathText text={value} /> : <RichText text={value} />;
  const taskLabel = jlpt ? "問題" : hsk ? "说明 · Заавар" : english ? (/^\d/.test(question.task ?? "") ? "Task " + question.task : question.task ?? "Task") : "Даалгавар " + (question.task ?? "");
  const essay = question.kind === "essay" || question.kind === "speaking";
  const passage = question.passage ? passages.find(item => item.title === question.passage)?.text ?? question.passage : "";
  const passageTitle = question.passage && passages.some(item => item.title === question.passage) ? question.passage : "Passage / Information";
  const choices = question.kind === "choice" ? question.options ?? [] : [];
  return <div className={"exam-question-layout " + (passage ? "with-passage" : "")}>
    {passage && jlpt ? <aside className="jlpt-passage" aria-label="Унших эх"><JapaneseText text={passage} readings={readings} /></aside> : null}
    {passage && !jlpt ? <PassagePane title={passageTitle} text={passage} caption={essay ? "Academic Writing · Task 1 data" : undefined} tables={subject === "sat"} /> : null}
    <section className="exam-answer-panel">
      {topik ? <div className="practice-topik">{question.topikGroup ? <TopikGroupHead group={question.topikGroup} note={(question.instructions ?? "").split("\n").slice(1).join(" ")} /> : null}
        {question.kind === "essay" ? <TopikWriting question={question} value={value} disabled={false} onChange={onChange} />
          : <TopikQuestion question={question} value={value} disabled={false} onChange={onChange} />}</div> : null}
      {question.instructions && !topik ? <section className="practice-context practice-task"><p className="eyebrow">{taskLabel}</p>
        <div lang={answerLang}>{text(question.instructions)}</div></section> : null}
      {question.groupFigure ? <ExamFigureView figure={question.groupFigure} /> : null}
      {toefl ? <ToeflPracticeItem question={question} value={value} disabled={false} base={"/api/exam-practice/" + slug} onChange={onChange} /> : null}
      {question.context && !toefl ? <section className="practice-context"><p className="eyebrow">{question.contextTitle ?? "Өгөгдөл"}</p><div lang="en"><RichText text={question.context} /></div></section> : null}
      {question.wordBank?.length ? <section className="practice-bank" aria-label="Сонголтын сан"><p className="eyebrow">СОНГОЛТУУД</p><ol>{question.wordBank.map(item => <li key={item.label}><span>{item.label}</span><RichText text={item.text} /></li>)}</ol></section> : null}
      {hsk && part ? <div className="practice-hsk"><HskMaterial group={question.hskGroup} readings={readings} example={false} />
        <HskQuestion question={question} part={part} value={value} disabled={false} readings={readings} onChange={onChange} /></div> : null}
      {!hsk && !topik && question.prompt ? <h2 className="keep-case" lang={answerLang}>{jlpt ? <JapaneseText text={question.prompt} readings={readings} /> : entrance ? text(question.prompt) : question.prompt}</h2> : null}
      {!hsk && question.figure ? <ExamFigureView figure={question.figure} /> : null}
      {!hsk && !topik && choices.length ? <AnswerOptions name={"pace-" + question.id} selected={value} lang={answerLang} labels={question.optionLabels} onSelect={onChange}
        options={choices.map(option => ({ value: option, content: jlpt ? <JapaneseText text={option} readings={readings} /> : subject === "eesh-math" ? <MathFormula text={option} /> : english ? <RichText text={option} /> : option }))} /> : null}
      {essay && !topik ? <div className="exam-written-response"><label htmlFor="pace-text">Your response</label>
        <textarea id="pace-text" lang="en" rows={question.kind === "essay" ? 15 : 5} maxLength={16000} value={value} onChange={event => onChange(event.target.value)} />
        <p className="fine-print">{words(value)} words{question.minWords ? " · Minimum " + question.minWords : ""}</p></div> : null}
      {(question.kind === "short" || question.kind === "number") && !question.toefl && !hsk ? <div className="exam-short-response">
        <label htmlFor="pace-short">{entrance ? "Хариу" : question.kind === "number" ? "Numerical response — integer, decimal or fraction" : "Your answer — follow the word/number limit above"}</label>
        <input id="pace-short" lang={answerLang} autoComplete="off" spellCheck={false} maxLength={question.maxChars ? question.maxChars + (/^\s*[-−]/.test(value) ? 1 : 0) : 160} value={value} onChange={event => onChange(event.target.value)} /></div> : null}
    </section>
  </div>;
}
