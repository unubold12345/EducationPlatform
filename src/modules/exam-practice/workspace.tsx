"use client";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MathScratchpad } from "@/components/math-scratchpad";
import { AnswerOptions, MathTools, PassagePane, QuestionStrip, useEliminations, usePassageScale, useQuestionShortcuts, type StripItem } from "@/modules/exams/session-tools";
import { RichText } from "@/modules/exams/rich-text";
import { ExamFigureView } from "@/modules/exams/figure";
import { AssistantButton, type AssistantConfig, type AssistantTurn } from "@/modules/tutor/panel";
import type { PracticeQuestion, PracticeReveal, PracticeView } from "./types";
import { ListeningPartNav, ListeningPracticeView } from "./listening-view";
import { QuestionPlayer } from "@/components/audio-player";
import { GroupedSectionNav } from "./section-groups";
import { audioPath } from "@/modules/exams/audio-files";
import { JapaneseText } from "@/modules/exams/jlpt/text";
import { JlptPracticeAudio } from "@/modules/exams/jlpt/practice-audio";
import { HskPracticeAudio } from "@/modules/exams/hsk/practice-audio";
import { TopikPracticeAudio } from "@/modules/exams/topik/practice-audio";
import { TopikGroupHead, TopikQuestion, TopikWriting } from "@/modules/exams/topik/view";
import { KoreanText } from "@/modules/exams/topik/text";
import { ChineseText, HskMaterial, HskQuestion, hskPart, transcriptLines } from "@/modules/exams/hsk/view";
import { ToeflPracticeItem } from "@/modules/exams/toefl/practice";
import { examinerName, isTranscript, transcriptText } from "@/modules/exams/speaking-examiner";
import { ExaminerPicker, useExaminerVoice } from "@/modules/exams/speaking-examiner-picker";
import "./practice.css";

const MathText = dynamic(() => import("@/modules/exams/math-text").then(module => module.MathText));
const MathFormula = dynamic(() => import("@/modules/exams/math-text").then(module => module.MathFormula));
// The Speaking Lab's AI examiner for the IELTS Speaking sections, loaded only when the student opens it.
const SpeakingExaminer = dynamic(() => import("@/modules/exams/speaking-examiner-view").then(module => module.SpeakingExaminer), { ssr: false });
const SpeakingReportCard = dynamic(() => import("@/modules/exams/speaking-examiner-view").then(module => module.SpeakingReportCard), { ssr: false });

type Filter = "all" | "open" | "wrong" | "flagged";
const filterNames: Record<Filter, string> = { all: "Бүгд", open: "Шалгаагүй", wrong: "Алдсан", flagged: "Тэмдэгтэй" };

const reviewedByPerson = (question: PracticeQuestion) => question.kind === "essay" || question.kind === "speaking";
const words = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

function stateOf(question: PracticeQuestion, reveal: PracticeReveal | undefined, response: string | undefined): StripItem["state"] {
  if (reveal) return reveal.correct === null ? "review" : reveal.correct ? "correct" : "wrong";
  return response?.replace(/_/g, "").trim() ? "answered" : undefined;
}

/**
 * `lab`: the view is one skill of the mock opened from a Workshop lab (`exam-practice/skills.ts`). The rail then names the
 * lab and links back to it, and "Дахин эхлэх" clears only the questions shown here, not the rest of the mock's practice.
 */
export type PracticeLab = { title: string; href: string };
export function PracticeWorkspace({initial,speakingLab,initialSection,lab}:{initial:PracticeView;speakingLab?:boolean;initialSection?:string;lab?:PracticeLab}) {
  const {form}=initial;
  const url="/api/exam-practice/"+form.slug;
  const [responses,setResponses]=useState(initial.responses),[flags,setFlags]=useState(initial.flags),[reveals,setReveals]=useState(initial.reveals);
  const [currentId,setCurrentId]=useState(()=>{const list=form.questions.filter(q=>q.section===initialSection);return ((list.length?list:form.questions).find(question=>!initial.reveals[question.id])??list[0]??form.questions[0]).id;});
  const [readings,setReadings]=useState(true);
  const [filter,setFilter]=useState<Filter>("all"),[status,setStatus]=useState("Хадгалсан"),[error,setError]=useState(""),[checking,setChecking]=useState(false),[tools,setTools]=useState(false);
  const [conversations,setConversations]=useState<Record<string,AssistantTurn[]>>({});
  // Opened by a click, which is also what lets the browser play the examiner's voice.
  const [examiner,setExaminer]=useState(false);
  const examinerVoice=useExaminerVoice();
  const pending=useRef<Record<string,string>>({}),flagsDirty=useRef(false),flagsLatest=useRef(initial.flags),timer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined),saving=useRef<Promise<boolean>|null>(null),heading=useRef<HTMLDivElement>(null);
  const {struck,toggle}=useEliminations("practice-"+form.slug);
  // After «Шалгах» the result is brought into view: in the study split's card it can open under the action bar (2026-11-24).
  const showResult=useRef(false);
  const revealed=useCallback((node:HTMLElement|null)=>{
    if(!node||!showResult.current)return;
    showResult.current=false;
    node.scrollIntoView({block:"nearest",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
  },[]);
  const {scale,controls}=usePassageScale();

  const question=form.questions.find(item=>item.id===currentId)??form.questions[0];
  const section=form.sections.find(item=>item.id===question.section)!;
  const sectionQuestions=useMemo(()=>form.questions.filter(item=>item.section===question.section),[form.questions,question.section]);
  const reveal=reveals[question.id];
  const examinerOffered=Boolean(speakingLab)&&form.subject==="ielts"&&section.kind==="speaking";
  const examining=examinerOffered&&examiner;
  const examinerStage=useMemo(()=>({id:section.id,kind:"speaking",questions:sectionQuestions.map(item=>({id:item.id,prompt:item.prompt??""}))}),[section.id,sectionQuestions]);
  const spoken=useMemo(()=>form.questions.filter(item=>item.kind==="speaking"&&isTranscript(responses[item.id])).map(item=>transcriptText(responses[item.id])).filter(Boolean),[form.questions,responses]);

  const flush=useCallback(async():Promise<boolean>=>{
    clearTimeout(timer.current);
    if(saving.current)await saving.current;
    const body=pending.current,dirty=flagsDirty.current;
    if(!Object.keys(body).length&&!dirty){setStatus("Хадгалсан");return true;}
    pending.current={};flagsDirty.current=false;setStatus("Хадгалж байна…");
    const run=(async()=>{
      try{
        const response=await fetch(url,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({responses:body,...(dirty?{flags:flagsLatest.current}:{})}),signal:AbortSignal.timeout(15000)});
        const data=await response.json();
        if(!response.ok)throw Error(data.error);
        if(!Object.keys(pending.current).length)setStatus("Хадгалсан");
        setError("");return true;
      }catch(reason){
        pending.current={...body,...pending.current};flagsDirty.current=flagsDirty.current||dirty;
        setStatus("Хадгалагдаагүй");setError(reason instanceof Error&&reason.message&&reason.name!=="TimeoutError"?reason.message:"Холболтоо шалгана уу. Хариу хадгалагдаагүй байна.");return false;
      }finally{saving.current=null;}
    })();
    saving.current=run;return run;
  },[url]);
  useEffect(()=>{
    function beforeUnload(event:BeforeUnloadEvent){if(Object.keys(pending.current).length||flagsDirty.current)event.preventDefault();}
    window.addEventListener("beforeunload",beforeUnload);
    return()=>{
      window.removeEventListener("beforeunload",beforeUnload);clearTimeout(timer.current);
      // Leaving by an in-app link unmounts the page before the 600 ms save runs; the tab lives on, so send it now.
      const body=pending.current,dirty=flagsDirty.current;
      if(!Object.keys(body).length&&!dirty)return;
      pending.current={};flagsDirty.current=false;
      const text=JSON.stringify({responses:body,...(dirty?{flags:flagsLatest.current}:{})});
      void fetch(url,{method:"PATCH",headers:{"Content-Type":"application/json"},body:text,keepalive:text.length<60000}).catch(()=>{});
    };
  },[url]);
  function queueSave(){setStatus("Хадгалж байна…");clearTimeout(timer.current);timer.current=setTimeout(()=>void flush(),600);}
  function changeFor(target:PracticeQuestion,value:string){
    if(reveals[target.id]&&!reviewedByPerson(target))return;
    pending.current={...pending.current,[target.id]:value};setResponses(current=>({...current,[target.id]:value}));queueSave();
  }
  function change(value:string){changeFor(question,value);}
  function flagFor(id:string){
    const next=flagsLatest.current.includes(id)?flagsLatest.current.filter(item=>item!==id):[...flagsLatest.current,id];
    flagsLatest.current=next;flagsDirty.current=true;setFlags(next);queueSave();
  }
  function toggleFlag(){flagFor(question.id);}
  // Checks several questions in order through the same per-question endpoint (used for a Listening part).
  async function checkMany(ids:string[]){
    if(checking||!ids.length)return;
    setChecking(true);setError("");
    try{
      for(const id of ids){
        if(reveals[id])continue;
        const rest={...pending.current};delete rest[id];pending.current=rest;
        const response=await fetch(url+"/check",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({questionId:id,response:responses[id]??""}),signal:AbortSignal.timeout(15000)});
        const data=await response.json();
        if(!response.ok)throw Error(data.error);
        setReveals(current=>({...current,[id]:data.reveal}));
      }
    }catch(reason){setError(reason instanceof Error&&reason.message&&reason.name!=="TimeoutError"?reason.message:"Холболтоо шалгаад дахин оролдоно уу.");}
    finally{setChecking(false);}
  }
  async function check(){
    if(checking||(reveal&&!reviewedByPerson(question)))return;
    setChecking(true);setError("");
    try{
      const value=responses[question.id]??"";
      const rest={...pending.current};delete rest[question.id];pending.current=rest;
      const response=await fetch(url+"/check",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({questionId:question.id,response:value}),signal:AbortSignal.timeout(15000)});
      const data=await response.json();
      if(!response.ok)throw Error(data.error);
      showResult.current=true;setReveals(current=>({...current,[question.id]:data.reveal}));
    }catch(reason){setError(reason instanceof Error&&reason.message&&reason.name!=="TimeoutError"?reason.message:"Холболтоо шалгаад дахин оролдоно уу.");}
    finally{setChecking(false);}
  }
  async function retry(ids:string[]){
    if(!ids.length)return;
    setError("");await flush();
    try{
      const response=await fetch(url,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({retry:ids}),signal:AbortSignal.timeout(15000)});
      const data=await response.json();
      if(!response.ok)throw Error(data.error);
      setReveals(current=>Object.fromEntries(Object.entries(current).filter(([id])=>!ids.includes(id))));
      setResponses(current=>Object.fromEntries(Object.entries(current).filter(([id])=>!ids.includes(id))));
    }catch(reason){setError(reason instanceof Error&&reason.message?reason.message:"Холболтоо шалгана уу.");}
  }
  async function resetAll(){
    if(lab){
      const ids=form.questions.filter(item=>reveals[item.id]||responses[item.id]!==undefined).map(item=>item.id);
      if(!ids.length||!confirm("Энд харагдаж буй асуултуудын хариу, шалгасан үр дүн устана. Үргэлжлүүлэх үү?"))return;
      await retry(ids);setFilter("all");setCurrentId(form.questions[0].id);return;
    }
    if(!confirm("Энэ шалгалтын дадлагын бүх хариу, шалгасан үр дүн устана. Үргэлжлүүлэх үү?"))return;
    clearTimeout(timer.current);pending.current={};flagsDirty.current=false;
    try{
      const response=await fetch(url,{method:"DELETE",signal:AbortSignal.timeout(15000)});
      const data=await response.json();
      if(!response.ok)throw Error(data.error);
      setResponses({});setFlags([]);flagsLatest.current=[];setReveals({});setConversations({});setFilter("all");setCurrentId(form.questions[0].id);setStatus("Хадгалсан");setError("");
    }catch(reason){setError(reason instanceof Error&&reason.message?reason.message:"Холболтоо шалгана уу.");}
  }

  const visible=useMemo(()=>sectionQuestions.filter(item=>{
    if(filter==="open")return !reveals[item.id];
    if(filter==="wrong")return reveals[item.id]?.correct===false;
    if(filter==="flagged")return flags.includes(item.id);
    return true;
  }),[sectionQuestions,filter,reveals,flags]);
  // The question in view always stays on the strip, so checking it never makes it vanish.
  const strip=visible.some(item=>item.id===question.id)?visible:[...visible,question].sort((a,b)=>sectionQuestions.indexOf(a)-sectionQuestions.indexOf(b));
  const stripIndex=strip.findIndex(item=>item.id===question.id);
  const previous=strip[stripIndex-1],next=strip[stripIndex+1];
  const nextSection=form.sections[form.sections.indexOf(section)+1];

  function go(id:string){setCurrentId(id);setTools(false);requestAnimationFrame(()=>{heading.current?.focus({preventScroll:true});heading.current?.scrollIntoView({block:"nearest"});});}
  function openSection(id:string){const list=form.questions.filter(item=>item.section===id);go((list.find(item=>!reveals[item.id])??list[0]).id);}
  const choices=question.kind==="choice"?question.options??[]:[];
  // IELTS Listening shows a whole part in the Listening Lab layout, so single-question shortcuts are off there.
  const listening=form.subject!=="jlpt"&&form.subject!=="hsk"&&form.subject!=="topik"&&sectionQuestions.length>1&&sectionQuestions.every(item=>item.audioPart);
  useQuestionShortcuts(listening||examining?{}:{
    onPrevious:()=>{if(previous)go(previous.id);},
    onNext:()=>{if(next)go(next.id);},
    onFlag:toggleFlag,
    onOption:index=>{if(choices[index]&&!reveal)change(choices[index]);},
    onSubmit:()=>{if(!reveal)void check();},
  });

  const summary=useMemo(()=>{
    const known=form.questions.filter(item=>reveals[item.id]);
    const graded=known.filter(item=>reveals[item.id].correct!==null);
    return {checked:known.length,graded:graded.length,correct:graded.filter(item=>reveals[item.id].correct).length,
      points:graded.reduce((sum,item)=>sum+(item.points??1),0),
      earned:graded.filter(item=>reveals[item.id].correct).reduce((sum,item)=>sum+(item.points??1),0)};
  },[form.questions,reveals]);
  const wrongHere=sectionQuestions.filter(item=>reveals[item.id]?.correct===false).map(item=>item.id);
  const passage=question.passage?form.passages.find(item=>item.title===question.passage)?.text??question.passage:"";
  const passageTitle=question.passage&&form.passages.some(item=>item.title===question.passage)?question.passage:"Passage / Information";
  const value=responses[question.id]??"";
  const person=reviewedByPerson(question);
  // Math and physics mocks are Mongolian; the English paper keeps its English questions and answers. Every ЭЕШ explanation is Mongolian.
  const mathPaper=form.subject==="eesh-math",physicsPaper=form.subject==="eesh-physics",entrance=form.subject.startsWith("eesh-");
  const toefl=form.subject==="toefl";
  const jlpt=form.subject==="jlpt",hsk=form.subject==="hsk",topik=form.subject==="topik",part=hsk?hskPart(question.section,question.hskGroup):undefined;
  const answerLang=jlpt?"ja":hsk?"zh-CN":topik?"ko":entrance&&form.subject!=="eesh-english"?"mn":"en",explainLang=entrance?"mn":"en";
  const hasAnswer=Boolean(value.replace(/_/g,"").trim());
  const optionContent=(option:string)=>jlpt?<JapaneseText text={option} readings={readings}/>:mathPaper?<MathFormula text={option}/>:form.subject==="eesh-english"?<RichText text={option}/>:option;

  const assistant:AssistantConfig={
    url:url+"/assistant",payload:{questionId:question.id},plain:true,beforeSend:flush,credits:"practice-assistant",
    label:section.title+" · "+(person?"Даалгавар ":"Асуулт ")+question.label,
    greeting:person?"Сайн уу! Санаа, бүтэц эсвэл бичсэн зүйлийнхээ талаар асууна уу.":reveal?"Энэ асуултыг хамт ойлгоё. Юу нь эргэлзээтэй байна?":"Сайн уу! Хариуг шууд хэлэхгүй, харин өөрөө олоход тань тусална.",
    note:"Илгээхэд энэ даалгавар, таны хадгалсан хариу AI руу очно. Албан ёсны үнэлгээ биш.",
    suggestions:person?[["hint","Санаа, бүтэц"],["review","Бичсэнд минь санал өг"],["followup","Төстэй даалгавар"]]:reveal?[["review","Алдаагаа ойлгох"],["explain","Алхам алхмаар"],["followup","Төстэй асуулт"]]:[["hint","Санаа өгөх"],["explain","Арга заах"],["followup","Төстэй асуулт"]],
  };

  // The answer's check: the result, key, explanation and transcript, then the check and AI help buttons. Both layouts put it
  // in the question card under the answer (the study split had it in a third column until the owner asked, 2026-11-24, for
  // the columns' heights to match).
  const feedback=reveal?<section ref={revealed} className="practice-feedback" data-result={reveal.correct===null?"review":reveal.correct?"correct":"wrong"} role="status">
    <strong>{reveal.correct===null?"Зөвлөмж":reveal.correct?"Зөв":hasAnswer?"Буруу":"Хариулаагүй"}</strong>
    {reveal.answer&&topik&&person?<div className="topik-model"><p>Жишиг хариу:</p><div lang="ko">{reveal.answer.split("\n").map((line,i)=><p key={i}><KoreanText text={line} inline/></p>)}</div></div>:null}
    {reveal.answer&&!(topik&&person)?<p>Зөв хариу: <b lang={answerLang}>{mathPaper?<MathFormula text={reveal.answer}/>:reveal.answer}</b></p>:null}
    {reveal.explanation?<p lang={explainLang}>{mathPaper||physicsPaper?<MathText text={reveal.explanation}/>:reveal.explanation}</p>:null}
    {reveal.transcript?<details className="practice-transcript"><summary>Бичлэгийн текст</summary><div lang={answerLang}>{hsk?transcriptLines(reveal.transcript).map((line,i)=><p key={i}><ChineseText line={line} readings={readings}/></p>):reveal.transcript.split(topik?"\n":"\n\n").map((line,i)=><p key={i}>{line}</p>)}</div></details>:null}
    {person?null:<button type="button" className="text-link" onClick={()=>void retry([question.id])}>Энэ асуултыг дахин ажиллах</button>}
  </section>:null;
  const checkActions=<div className="practice-actions">
    {reveal?null:<button type="button" className="button" disabled={checking} onClick={()=>void check()}>{checking?"Шалгаж байна…":person?"Зөвлөмж харах":hasAnswer?"Шалгах":"Хариуг харах"}</button>}
    <AssistantButton config={assistant} turns={conversations[question.id]??[]} setTurns={update=>setConversations(current=>({...current,[question.id]:update(current[question.id]??[])}))}/>
  </div>;

  // ЭЕШ keeps its own practice layout (the owner's pick, 2026-11-19).
  // The add-word box names the mock a caught word came from (vocabulary/word-catch.tsx).
  const wordSource=(lab?"Workshop · "+lab.title:"Дадлага")+" · "+form.title;
  if(entrance)return <div className="exam-session practice-session" data-word-source={wordSource}>
    <div className="exam-toolbar">
      <div><p className="eyebrow">Дадлагын горим · Цаггүй · {form.title}</p><h1>{section.title}</h1></div>
      <div className="practice-score">{entrance?<><strong>{summary.earned}<span> / {summary.points} оноо</span></strong><small>{summary.correct} / {summary.graded} зөв · {summary.checked} / {form.questions.length} шалгасан</small></>:<><strong>{summary.correct}<span> / {summary.graded}</span></strong><small>зөв · {summary.checked} / {form.questions.length} шалгасан</small></>}</div>
    </div>
    <div className="exam-session-meta">
      <p role="status">{status}</p>
      <p className="practice-progress">{sectionQuestions.filter(item=>reveals[item.id]).length} / {sectionQuestions.length} энэ хэсэгт</p>
      <div>
        {jlpt?<button type="button" className="text-link" aria-pressed={readings} onClick={()=>setReadings(!readings)}>ふりがな {readings?"✓":"—"}</button>:null}
        {hsk?<button type="button" className="text-link" aria-pressed={readings} onClick={()=>setReadings(!readings)}>Pinyin {readings?"✓":"—"}</button>:null}
        {section.math&&form.subject==="sat"?<button className="text-link" onClick={()=>setTools(open=>!open)}>Тооны машин / томьёо</button>:null}
        <Link className="text-link" href={form.briefingHref}>Цагтай шалгалт</Link>
        <button className="text-link" onClick={()=>void resetAll()}>Дахин эхлэх</button>
      </div>
    </div>
    {error?<div className="container error-message" role="alert"><p>{error}</p></div>:null}
    <div className="container exam-workspace">
      <nav className="practice-sections" aria-label="Хэсгүүд">{form.sections.map(item=>{
        const list=form.questions.filter(q=>q.section===item.id);
        return <button key={item.id} type="button" aria-current={item.id===section.id?"true":undefined} onClick={()=>openSection(item.id)}><span>{item.title}</span><small>{list.filter(q=>reveals[q.id]).length} / {list.length}</small></button>;
      })}</nav>
      {section.hint||(section.kind==="speaking"&&speakingLab)?<p className="practice-hint">{section.hint}{section.kind==="speaking"&&speakingLab?<> <Link className="text-link" href="/labs/ielts-speaking">Speaking Lab-д чанга ярьж дасгал хийх →</Link></>:null}</p>:null}
      {examinerOffered&&!examining?<div className="practice-examiner-offer"><div><strong>AI шалгагчтай ярих</strong><p>{examinerName(examinerVoice)} энэ хэсгийн асуултуудыг чанга уншиж, таны хариуг сонсоод бичвэр болгон хадгална. Цаггүй; хэсгийг дахин хийж болно. Хариуг бичвэр болгохын тулд дууг манай сервер рүү илгээнэ (тэндээс яриа таних үйлчилгээнд дамжиж болно).</p><ExaminerPicker/></div><button type="button" className="button" onClick={()=>setExaminer(true)}>AI шалгагчтай эхлэх →</button></div>:null}
      {examining?<SpeakingExaminer base={url} recordId={"practice:"+form.slug} stage={examinerStage} answers={responses} disabled={false}
        onChange={(id,value)=>{const target=sectionQuestions.find(item=>item.id===id);if(target)changeFor(target,value);}}
        onRestart={ids=>{for(const id of ids){const target=sectionQuestions.find(item=>item.id===id);if(target)changeFor(target,"");}}}
        onLeave={()=>setExaminer(false)}/>:null}
      {examinerOffered?<SpeakingReportCard base={url} recordId={"practice:"+form.slug} transcripts={spoken} note="дадлагын үр дүнд орохгүй"/>:null}
      {examining?null:listening?<ListeningPracticeView audio={url+audioPath(form.slug,form.audioRevision??1)} questions={sectionQuestions} currentId={question.id} responses={responses} reveals={reveals} flags={flags} checking={checking}
        onSelect={setCurrentId} onChange={(id,value)=>{const target=sectionQuestions.find(item=>item.id===id);if(target)changeFor(target,value);}} onFlag={flagFor}
        onCheck={ids=>void checkMany(ids)} onRetry={ids=>void retry(ids)}
        assistant={<AssistantButton config={assistant} turns={conversations[question.id]??[]} setTurns={update=>setConversations(current=>({...current,[question.id]:update(current[question.id]??[])}))}/>}/>:<>
      <div className="practice-filter" role="group" aria-label="Асуулт шүүх">
        {(Object.keys(filterNames) as Filter[]).map(name=><button key={name} type="button" aria-pressed={filter===name} onClick={()=>setFilter(name)}>{filterNames[name]}</button>)}
        {wrongHere.length?<button type="button" className="practice-retry-all" onClick={()=>void retry(wrongHere)}>Алдсан {wrongHere.length} асуултаа дахин ажиллах</button>:null}
      </div>
      <QuestionStrip current={question.id} onSelect={go} items={strip.map(item=>({id:item.id,label:item.label,state:stateOf(item,reveals[item.id],responses[item.id]),flagged:flags.includes(item.id)}))}/>
      {section.math?<MathScratchpad key={"practice-"+form.slug} attemptId={"practice-"+form.slug}/>:null}
      {tools?<MathTools/>:null}
      {jlpt&&question.audioPart?<JlptPracticeAudio key={question.id} slug={form.slug} questionId={question.id} part={question.audioPart} revision={form.audioRevision}/>:null}
      {hsk&&question.audioPart?<HskPracticeAudio key={question.id} slug={form.slug} questionId={question.id} part={question.audioPart} revision={form.audioRevision}/>:null}
      {topik&&question.audioPart?<TopikPracticeAudio key={question.id} slug={form.slug} questionId={question.id} part={question.audioPart}/>:null}
      {!jlpt&&!hsk&&!topik&&question.audioPart?<section className="practice-audio"><div><strong>Listening · Part {question.audioPart} / {Math.max(...form.questions.map(item=>item.audioPart??0))}</strong></div><QuestionPlayer key={question.audioPart} preload="none" src={url+audioPath(form.slug,form.audioRevision??1)+"?part="+question.audioPart} label={"Listening recording part "+question.audioPart}/></section>:null}
      <div className={"exam-question-layout "+(passage?"with-passage":"")}>
        {passage&&jlpt?<aside className="jlpt-passage" aria-label="Унших эх"><JapaneseText text={passage} readings={readings}/></aside>:null}
        {passage&&!jlpt?<PassagePane title={passageTitle} text={passage} caption={question.kind==="essay"?"Academic Writing · Task 1 data":undefined} tables={form.subject==="sat"} controls={controls} scale={scale}/>:null}
        <section className="exam-answer-panel">
          <div className="exam-question-number" ref={heading} tabIndex={-1}><strong>{person?"Task":answerLang==="en"?"Question":"Даалгавар"} {question.label}{hsk||topik?"":" / "+sectionQuestions.length}{question.points?<span className="practice-points"> · {question.points} оноо</span>:null}</strong><button aria-pressed={flags.includes(question.id)} onClick={toggleFlag}>⚑ {flags.includes(question.id)?"Тэмдэглэсэн":"Дараа харах"}</button></div>
          {topik?<div className="practice-topik">{question.topikGroup?<TopikGroupHead group={question.topikGroup} note={(question.instructions??"").split("\n").slice(1).join(" ")}/>:null}{question.kind==="essay"?<TopikWriting question={question} value={value} disabled={false} onChange={change}/>:<TopikQuestion question={question} value={value} disabled={Boolean(reveal)} correct={reveal?.answerValue} onChange={change}/>}</div>:null}
          {question.instructions&&!topik?<section className="practice-context practice-task"><p className="eyebrow">{jlpt?"問題":hsk?"说明 · Заавар":form.subject==="eesh-english"?(/^\d/.test(question.task??"")?"Task "+question.task:question.task??"Task"):"Даалгавар "+(question.task??"")}</p><div lang={answerLang}>{mathPaper||physicsPaper?<MathText text={question.instructions}/>:<RichText text={question.instructions}/>}</div></section>:null}
          {question.groupFigure?<ExamFigureView figure={question.groupFigure}/>:null}
          {toefl?<ToeflPracticeItem question={question} value={value} disabled={Boolean(reveal)} base={url} onChange={change}/>:null}
          {question.context&&!toefl?<section className="practice-context"><p className="eyebrow">{question.contextTitle??"Өгөгдөл"}</p><div lang="en"><RichText text={question.context}/></div></section>:null}
          {question.wordBank?.length?<section className="practice-bank" aria-label="Сонголтын сан"><p className="eyebrow">СОНГОЛТУУД</p><ol>{question.wordBank.map(item=><li key={item.label}><span>{item.label}</span><RichText text={item.text}/></li>)}</ol></section>:null}
          {hsk&&part?<div className="practice-hsk"><HskMaterial group={question.hskGroup} readings={readings} example={false}/><HskQuestion question={question} part={part} value={value} disabled={Boolean(reveal)} readings={readings} correct={reveal?.answerValue} onChange={change}/></div>:null}
          {!hsk&&!topik&&question.prompt?<h2 className="keep-case" lang={answerLang}>{mathPaper||physicsPaper?<MathText text={question.prompt}/>:jlpt?<JapaneseText text={question.prompt} readings={readings}/>:form.subject==="eesh-english"?<RichText text={question.prompt}/>:question.prompt}</h2>:null}
          {!hsk&&question.figure?<ExamFigureView figure={question.figure}/>:null}
          {!hsk&&!topik&&choices.length?<AnswerOptions name={question.id} selected={value} disabled={Boolean(reveal)} lang={answerLang} labels={question.optionLabels} onSelect={change} struck={struck[question.id]} onStrike={option=>toggle(question.id,option)} correctValue={reveal?.answerValues??reveal?.answerValue??reveal?.answer} options={choices.map(option=>({value:option,content:optionContent(option)}))}/>:null}
          {person&&!topik?<div className="exam-written-response"><label htmlFor="practice-text">{question.kind==="speaking"?"Санаа, тэмдэглэл":"Your response"}</label><textarea id="practice-text" lang="en" rows={question.kind==="essay"?15:5} maxLength={question.kind==="essay"?16000:4000} value={value} onChange={event=>change(event.target.value)}/><p className="fine-print">{words(value)} words{question.minWords?" · Minimum "+question.minWords:""}</p></div>:null}
          {(question.kind==="short"||question.kind==="number")&&!question.toefl&&!hsk?<div className="exam-short-response"><label htmlFor="practice-short">{entrance?"Хариу":question.kind==="number"?"Numerical response — integer, decimal or fraction":"Your answer — follow the word/number limit above"}</label><input id="practice-short" lang={answerLang} autoComplete="off" spellCheck={false} disabled={Boolean(reveal)} maxLength={question.maxChars?question.maxChars+(/^\s*[-−]/.test(value)?1:0):160} value={value} onChange={event=>change(event.target.value)}/></div>:null}

          {feedback}
          {checkActions}
          <div className="question-actions"><button className="button secondary" disabled={!previous} onClick={()=>previous&&go(previous.id)}>← Өмнөх</button>{next?<button className="button" onClick={()=>go(next.id)}>Дараах →</button>:nextSection?<button className="button" onClick={()=>openSection(nextSection.id)}>Дараагийн хэсэг →</button>:<Link className="button" href="/workspace">Дуусгах →</Link>}</div>
        </section>
      </div>
      </>}
    </div>
    <footer className="exam-session-footer"><Link href="/workspace">Workspace →</Link><p>Дадлагын үр дүн шалгалтын түүхэнд орохгүй · Албан ёсны оноо биш</p></footer>
  </div>;;

  // Every other programme: "study split" (owner's pick, 2026-11-19) — the parts and answer grid on the left, the question
  // with its check, answer, explanation, transcript and AI help on the right. The rail and the question column share one
  // height, and a passage and its question card scroll side by side at that height (owner 2026-11-24).
  const results=sectionQuestions.filter(item=>reveals[item.id]).length;
  const split=Boolean(passage)&&!listening&&!examining;
  return <div className="exam-session practice-session study-session" data-word-source={wordSource}>
    {error?<div className="error-message study-error" role="alert"><p>{error}</p></div>:null}
    <div className="study-split">
      <aside className="study-rail" aria-label="Дадлагын явц">
        <div className="study-rail-head"><p className="eyebrow">{lab?"Workshop · "+lab.title:"Дадлага · Цаггүй"}</p><strong>{form.title}</strong></div>
        <div className="practice-score">{entrance?<><strong>{summary.earned}<span> / {summary.points} оноо</span></strong><small>{summary.correct} / {summary.graded} зөв · {summary.checked} / {form.questions.length} шалгасан</small></>:<><strong>{summary.correct}<span> / {summary.graded}</span></strong><small>зөв · {summary.checked} / {form.questions.length} шалгасан</small></>}</div>
        <p className="study-save" role="status">{status}</p>
        <p className="study-label">Хэсгүүд</p>
        {toefl?<GroupedSectionNav sections={form.sections} questions={form.questions} reveals={reveals} current={section.id} onOpen={openSection}/>:<nav className="practice-sections" aria-label="Хэсгүүд">{form.sections.map(item=>{
        const list=form.questions.filter(q=>q.section===item.id);
        return <button key={item.id} type="button" aria-current={item.id===section.id?"true":undefined} onClick={()=>openSection(item.id)}><span>{item.title}</span><small>{list.filter(q=>reveals[q.id]).length} / {list.length}</small><i aria-hidden="true" style={{inlineSize:(list.length?100*list.filter(q=>reveals[q.id]).length/list.length:0)+"%"}}/></button>;
      })}</nav>}
        {listening||examining?null:<>
        <p className="study-label">Асуултууд</p>
        <div className="practice-filter" role="group" aria-label="Асуулт шүүх">
        {(Object.keys(filterNames) as Filter[]).map(name=><button key={name} type="button" aria-pressed={filter===name} onClick={()=>setFilter(name)}>{filterNames[name]}</button>)}
      </div>
      <QuestionStrip current={question.id} onSelect={go} items={strip.map(item=>({id:item.id,label:item.label,state:stateOf(item,reveals[item.id],responses[item.id]),flagged:flags.includes(item.id)}))}/>
        <p className="study-legend"><i data-state="correct"/>зөв <i data-state="wrong"/>алдсан <i data-state="answered"/>хариулсан</p>
        {wrongHere.length?<button type="button" className="practice-retry-all" onClick={()=>void retry(wrongHere)}>Алдсан {wrongHere.length} асуултаа дахин ажиллах</button>:null}
        </>}
        {listening&&!examining?<><p className="study-label">Listening parts</p><ListeningPartNav questions={sectionQuestions} currentId={question.id} reveals={reveals} onSelect={setCurrentId}/></>:null}
        <div className="study-switches">{jlpt?<button type="button" aria-pressed={readings} onClick={()=>setReadings(!readings)}>ふりがな {readings?"✓":"—"}</button>:null}
        {hsk?<button type="button" aria-pressed={readings} onClick={()=>setReadings(!readings)}>Pinyin {readings?"✓":"—"}</button>:null}
        {section.math&&form.subject==="sat"?<button type="button" aria-pressed={tools} onClick={()=>setTools(open=>!open)}>Тооны машин / томьёо</button>:null}</div>
        <div className="study-links">{lab?<Link className="text-link" href={lab.href}>← {lab.title}</Link>:null}<Link className="text-link" href={form.briefingHref}>Цагтай шалгалт</Link><button type="button" className="text-link" onClick={()=>void resetAll()}>Дахин эхлэх</button>{lab?null:<Link className="text-link" href="/workspace">Workspace</Link>}</div>
        <p className="study-keys fine-print">Товч: ← → асуулт · A–E сонголт · Enter шалгах · F тэмдэг</p>
      </aside>
      <section className={"study-main exam-workspace"+(listening||examining?"":" has-card")+(split?" has-passage":"")} aria-label={section.title}>
        <header className="study-head"><p className="eyebrow">{form.title}</p><h1>{section.title}</h1><p className="practice-progress">{results} / {sectionQuestions.length} энэ хэсэгт шалгасан</p></header>
        {section.hint||(section.kind==="speaking"&&speakingLab)?<p className="practice-hint">{section.hint}{section.kind==="speaking"&&speakingLab?<> <Link className="text-link" href="/labs/ielts-speaking">Speaking Lab-д чанга ярьж дасгал хийх →</Link></>:null}</p>:null}
      {examinerOffered&&!examining?<div className="practice-examiner-offer"><div><strong>AI шалгагчтай ярих</strong><p>{examinerName(examinerVoice)} энэ хэсгийн асуултуудыг чанга уншиж, таны хариуг сонсоод бичвэр болгон хадгална. Цаггүй; хэсгийг дахин хийж болно. Хариуг бичвэр болгохын тулд дууг манай сервер рүү илгээнэ (тэндээс яриа таних үйлчилгээнд дамжиж болно).</p><ExaminerPicker/></div><button type="button" className="button" onClick={()=>setExaminer(true)}>AI шалгагчтай эхлэх →</button></div>:null}
      {examining?<SpeakingExaminer base={url} recordId={"practice:"+form.slug} stage={examinerStage} answers={responses} disabled={false}
        onChange={(id,value)=>{const target=sectionQuestions.find(item=>item.id===id);if(target)changeFor(target,value);}}
        onRestart={ids=>{for(const id of ids){const target=sectionQuestions.find(item=>item.id===id);if(target)changeFor(target,"");}}}
        onLeave={()=>setExaminer(false)}/>:null}
      {examinerOffered?<SpeakingReportCard base={url} recordId={"practice:"+form.slug} transcripts={spoken} note="дадлагын үр дүнд орохгүй"/>:null}
        {examining?null:listening?<ListeningPracticeView audio={url+audioPath(form.slug,form.audioRevision??1)} questions={sectionQuestions} currentId={question.id} responses={responses} reveals={reveals} flags={flags} checking={checking}
        onSelect={setCurrentId} onChange={(id,value)=>{const target=sectionQuestions.find(item=>item.id===id);if(target)changeFor(target,value);}} onFlag={flagFor}
        onCheck={ids=>void checkMany(ids)} onRetry={ids=>void retry(ids)}
        assistant={<AssistantButton config={assistant} turns={conversations[question.id]??[]} setTurns={update=>setConversations(current=>({...current,[question.id]:update(current[question.id]??[])}))}/>}/>:<>
        {section.math?<MathScratchpad key={"practice-"+form.slug} attemptId={"practice-"+form.slug}/>:null}
      {tools?<MathTools/>:null}
      {jlpt&&question.audioPart?<JlptPracticeAudio key={question.id} slug={form.slug} questionId={question.id} part={question.audioPart} revision={form.audioRevision}/>:null}
      {hsk&&question.audioPart?<HskPracticeAudio key={question.id} slug={form.slug} questionId={question.id} part={question.audioPart} revision={form.audioRevision}/>:null}
      {topik&&question.audioPart?<TopikPracticeAudio key={question.id} slug={form.slug} questionId={question.id} part={question.audioPart}/>:null}
      {!jlpt&&!hsk&&!topik&&question.audioPart?<section className="practice-audio"><div><strong>Listening · Part {question.audioPart} / {Math.max(...form.questions.map(item=>item.audioPart??0))}</strong></div><QuestionPlayer key={question.audioPart} preload="none" src={url+audioPath(form.slug,form.audioRevision??1)+"?part="+question.audioPart} label={"Listening recording part "+question.audioPart}/></section>:null}
      <div className={"exam-question-layout "+(passage?"with-passage":"")}>
          {passage&&jlpt?<aside className="jlpt-passage" aria-label="Унших эх"><JapaneseText text={passage} readings={readings}/></aside>:null}
        {passage&&!jlpt?<PassagePane title={passageTitle} text={passage} caption={question.kind==="essay"?"Academic Writing · Task 1 data":undefined} tables={form.subject==="sat"} controls={controls} scale={scale}/>:null}
        <section className="exam-answer-panel">
            <div className="exam-question-number" ref={heading} tabIndex={-1}><strong>{person?"Task":answerLang==="en"?"Question":"Даалгавар"} {question.label}{hsk||topik?"":" / "+sectionQuestions.length}{question.points?<span className="practice-points"> · {question.points} оноо</span>:null}</strong><button aria-pressed={flags.includes(question.id)} onClick={toggleFlag}>⚑ {flags.includes(question.id)?"Тэмдэглэсэн":"Дараа харах"}</button></div>
          {topik?<div className="practice-topik">{question.topikGroup?<TopikGroupHead group={question.topikGroup} note={(question.instructions??"").split("\n").slice(1).join(" ")}/>:null}{question.kind==="essay"?<TopikWriting question={question} value={value} disabled={false} onChange={change}/>:<TopikQuestion question={question} value={value} disabled={Boolean(reveal)} correct={reveal?.answerValue} onChange={change}/>}</div>:null}
          {question.instructions&&!topik?<section className="practice-context practice-task"><p className="eyebrow">{jlpt?"問題":hsk?"说明 · Заавар":form.subject==="eesh-english"?(/^\d/.test(question.task??"")?"Task "+question.task:question.task??"Task"):"Даалгавар "+(question.task??"")}</p><div lang={answerLang}>{mathPaper||physicsPaper?<MathText text={question.instructions}/>:<RichText text={question.instructions}/>}</div></section>:null}
          {question.groupFigure?<ExamFigureView figure={question.groupFigure}/>:null}
          {toefl?<ToeflPracticeItem question={question} value={value} disabled={Boolean(reveal)} base={url} onChange={change}/>:null}
          {question.context&&!toefl?<section className="practice-context"><p className="eyebrow">{question.contextTitle??"Өгөгдөл"}</p><div lang="en"><RichText text={question.context}/></div></section>:null}
          {question.wordBank?.length?<section className="practice-bank" aria-label="Сонголтын сан"><p className="eyebrow">СОНГОЛТУУД</p><ol>{question.wordBank.map(item=><li key={item.label}><span>{item.label}</span><RichText text={item.text}/></li>)}</ol></section>:null}
          {hsk&&part?<div className="practice-hsk"><HskMaterial group={question.hskGroup} readings={readings} example={false}/><HskQuestion question={question} part={part} value={value} disabled={Boolean(reveal)} readings={readings} correct={reveal?.answerValue} onChange={change}/></div>:null}
          {!hsk&&!topik&&question.prompt?<h2 className="keep-case" lang={answerLang}>{mathPaper||physicsPaper?<MathText text={question.prompt}/>:jlpt?<JapaneseText text={question.prompt} readings={readings}/>:form.subject==="eesh-english"?<RichText text={question.prompt}/>:question.prompt}</h2>:null}
          {!hsk&&question.figure?<ExamFigureView figure={question.figure}/>:null}
          {!hsk&&!topik&&choices.length?<AnswerOptions name={question.id} selected={value} disabled={Boolean(reveal)} lang={answerLang} labels={question.optionLabels} onSelect={change} struck={struck[question.id]} onStrike={option=>toggle(question.id,option)} correctValue={reveal?.answerValues??reveal?.answerValue??reveal?.answer} options={choices.map(option=>({value:option,content:optionContent(option)}))}/>:null}
          {person&&!topik?<div className={"exam-written-response"+(question.kind==="essay"?" is-essay":"")}><label htmlFor="practice-text">{question.kind==="speaking"?"Санаа, тэмдэглэл":"Your response"}</label><textarea id="practice-text" lang="en" rows={question.kind==="essay"?15:5} maxLength={question.kind==="essay"?16000:4000} value={value} onChange={event=>change(event.target.value)}/><p className="fine-print">{words(value)} words{question.minWords?" · Minimum "+question.minWords:""}</p></div>:null}
          {(question.kind==="short"||question.kind==="number")&&!question.toefl&&!hsk?<div className="exam-short-response"><label htmlFor="practice-short">{entrance?"Хариу":question.kind==="number"?"Numerical response — integer, decimal or fraction":"Your answer — follow the word/number limit above"}</label><input id="practice-short" lang={answerLang} autoComplete="off" spellCheck={false} disabled={Boolean(reveal)} maxLength={question.maxChars?question.maxChars+(/^\s*[-−]/.test(value)?1:0):160} value={value} onChange={event=>change(event.target.value)}/></div>:null}
          {feedback}
          {/* One bar at the card's foot: check and AI help, then previous / next. It stays in view while a long card scrolls. */}
          <div className="study-card-foot">{checkActions}
            <div className="question-actions"><button className="button secondary" disabled={!previous} onClick={()=>previous&&go(previous.id)}>← Өмнөх</button>{next?<button className="button" onClick={()=>go(next.id)}>Дараах →</button>:nextSection?<button className="button" onClick={()=>openSection(nextSection.id)}>Дараагийн хэсэг →</button>:<Link className="button" href="/workspace">Дуусгах →</Link>}</div>
          </div>
        </section>
      </div>
      </>}
      </section>
    </div>
  </div>;
}
