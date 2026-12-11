"use client";
import {Fragment,useEffect,useMemo,useRef,useState,useSyncExternalStore,type CSSProperties} from "react";
import Link from "next/link";
import type {LabMock} from "@/modules/exam-practice/lab-mocks";
import {evidenceOf,NARRATOR,numberedQuestions,questionCorrect,questionMarks,recordingPhases,totalMarks,type ListeningDrill,type ListeningLine,type LockedDrill,type NumberedQuestion} from "./drills";
import {blankDrillState,getLab,getServerLab,LISTENING_SPEEDS,setLabDrills,subscribeLab,updateLab,type Answer,type DrillState,type ListeningMode} from "./progress";
import {pausedEarly} from "@/components/audio-player-view";
import styles from "./listening.module.css";

const LETTERS="ABCDEFGHIJKL";
const clock=(seconds:number)=>`${Math.floor(seconds/60)}:${String(Math.floor(seconds%60)).padStart(2,"0")}`;
const scoreOf=(items:NumberedQuestion[],answers:Record<number,Answer>)=>items.reduce((n,q)=>n+questionMarks(q.question,answers[q.index]),0);
const label=(q:NumberedQuestion)=>q.marks>1?`${q.number}–${q.number+q.marks-1}`:String(q.number);
const filled=(value:Answer|undefined)=>Array.isArray(value)?value.length>0:value!==undefined&&value!=="";

// Splits a transcript line around each question's evidence so the answer location can be marked.
function evidenceParts(line:ListeningLine,items:NumberedQuestion[]) {
 const spans=items.flatMap(q=>evidenceOf(q.question).map(e=>({start:line.text.indexOf(e),length:e.length,label:label(q)}))).filter(s=>s.start>=0).sort((a,b)=>a.start-b.start);
 const parts:{text:string;label:string|null}[]=[];let cursor=0;
 for(const span of spans){if(span.start<cursor)continue;if(span.start>cursor)parts.push({text:line.text.slice(cursor,span.start),label:null});parts.push({text:line.text.slice(span.start,span.start+span.length),label:span.label});cursor=span.start+span.length;}
 if(cursor<line.text.length)parts.push({text:line.text.slice(cursor),label:null});
 return parts;
}

/**
 * `drills` are the tests this student may open (sent by the server page: Test 1 for everyone, all ten with a plan that
 * opens the IELTS Workshop); `locked` lists the others by title only, each part linking to `lockedHref` (sign-in or plans).
 */
export function ListeningLab({drills,locked=[],lockedHref="/workspace/plans?exam=ielts",lockedNote="",mocks=[]}:{drills:ListeningDrill[];locked?:LockedDrill[];lockedHref?:string;lockedNote?:string;mocks?:LabMock[]}) {
 setLabDrills(drills);
 const lab=useSyncExternalStore(subscribeLab,getLab,getServerLab);
 const drill=drills.find(d=>d.id===lab.drill)??drills[0];
 const items=useMemo(()=>numberedQuestions(drill),[drill]),lines=drill.lines;
 const marks=totalMarks(drill);
 const state=lab.drills[drill.id]??blankDrillState();
 const exam=lab.mode==="exam"&&!state.checked;
 const audio=useRef<HTMLAudioElement>(null);
 const [playing,setPlaying]=useState(false);
 const [time,setTime]=useState(0);
 const [examUsed,setExamUsed]=useState<string|null>(null);
 const [showText,setShowText]=useState(false);
 // The picker opens the current part's test until the student opens another (0 = all closed).
 const [open,setOpen]=useState<number|null>(null);
 // The mock group is one more row of the same accordion: open === MOCKS opens it and closes the tests.
 const MOCKS=-1,mocksOpen=open===MOCKS;
 const mocksChecked=mocks.filter(mock=>mock.checked).length;
 const openTest=open??drill.test;
 const used=examUsed===drill.id;
 const textVisible=state.checked||(lab.mode==="practice"&&showText);
 const duration=drill.duration;
 const active=lines.findLastIndex(line=>line.t<=time+0.05);
 const answered=items.filter(q=>filled(state.answers[q.index])).length;
 // Breaks (reading and checking time) are drawn on the track; the chip names what is playing now.
 const phases=useMemo(()=>recordingPhases(drill),[drill]);
 const phase=phases.find(p=>time<p.end)??phases.at(-1);

 const setDrill=(change:Partial<DrillState>)=>updateLab(l=>({...l,drills:{...l.drills,[l.drill]:{...(l.drills[l.drill]??blankDrillState()),...change}}}));
 const answer=(index:number,value:Answer)=>{if(!state.checked)setDrill({answers:{...state.answers,[index]:value}});};
 // "Choose TWO/THREE": up to as many letters as the item has answers.
 const toggleMulti=(index:number,option:number,most:number)=>{
  const current=Array.isArray(state.answers[index])?state.answers[index] as number[]:[];
  answer(index,current.includes(option)?current.filter(v=>v!==option):current.length<most?[...current,option]:current);
 };

 useEffect(()=>{if(audio.current)audio.current.playbackRate=exam?1:lab.speed;},[lab.speed,exam,drill.id]);
 useEffect(()=>()=>audio.current?.pause(),[]);

 // Exam mode has no pause, but a media key or a headset button can pause the recording from outside the page: it can
 // then be carried on from where it stopped (never replayed), instead of being called finished.
 const stoppedEarly=exam&&used&&time>0&&pausedEarly({paused:!playing,ended:false,currentTime:time,duration});
 const stop=()=>{const a=audio.current;if(a){a.pause();a.currentTime=0;}setPlaying(false);setTime(0);};
 const chooseDrill=(id:string)=>{if(id===drill.id)return;stop();setShowText(false);updateLab(l=>({...l,drill:id}));};
 const chooseMode=(mode:ListeningMode)=>{if(mode===lab.mode)return;stop();setExamUsed(null);setShowText(false);updateLab(l=>({...l,mode}));};
 const toggle=()=>{
  const a=audio.current;if(!a)return;
  if(exam){
   if(playing)return;
   if(used){if(stoppedEarly&&!a.ended)void a.play().catch(()=>{});return;}
   a.currentTime=0;a.playbackRate=1;setExamUsed(drill.id);void a.play().catch(()=>setExamUsed(null));return;
  }
  if(a.paused)void a.play().catch(()=>{});else a.pause();
 };
 const seek=(seconds:number,play=false)=>{
  const a=audio.current;if(!a||exam)return;
  a.currentTime=Math.max(0,Math.min(duration,seconds));setTime(a.currentTime);
  if(play&&a.paused)void a.play().catch(()=>{});
 };
 const check=()=>{stop();setDrill({checked:true,attempts:state.attempts+1,best:Math.max(state.best??0,scoreOf(items,state.answers))});};
 const retry=()=>{stop();setExamUsed(null);setShowText(false);setDrill({answers:{},checked:false});};
 const score=state.checked?scoreOf(items,state.answers):null;

 const renderQuestion=(q:NumberedQuestion)=>{
  const {question,index}=q,value=state.answers[index],ok=state.checked?questionCorrect(question,value):null;
  const result=ok===null?undefined:ok?"good":questionMarks(question,value)>0?"part":"bad";
  return <li key={index} data-result={result}>
   <span className={styles.num}>{label(q)}</span>
   {question.kind==="gap"?<div className={styles.gap}>
    {question.prompt.split("______").map((piece,i,all)=><Fragment key={i}>{piece}{i<all.length-1&&<input type="text" value={typeof value==="string"?value:""} readOnly={state.checked} autoComplete="off" spellCheck={false}
     aria-label={`Асуулт ${q.number}`} maxLength={80} onChange={e=>answer(index,e.currentTarget.value)}/>}</Fragment>)}
    {ok===false&&<span className={styles.fix}>Зөв хариулт: <b>{question.answers[0]}</b></span>}
   </div>:question.kind==="match"?<div className={styles.match}>
    <span>{question.prompt}</span>
    <select value={typeof value==="number"?value:""} disabled={state.checked} aria-label={`Асуулт ${q.number}`} onChange={e=>answer(index,Number(e.currentTarget.value))}>
     <option value="" disabled>—</option>
     {q.group.options!.map((_,o)=><option key={o} value={o}>{LETTERS[o]}</option>)}
    </select>
    {ok===false&&<span className={styles.fix}>Зөв хариулт: <b>{LETTERS[question.answer]}</b></span>}
   </div>:<fieldset className={styles.choice}>
    <legend>{question.prompt}</legend>
    {question.options.map((option,o)=>{
     const chosen=question.kind==="multi"?Array.isArray(value)&&value.includes(o):value===o;
     const correct=question.kind==="multi"?question.answers.includes(o):question.answer===o;
     return <label key={o} data-correct={state.checked&&correct?"":undefined} data-chosen={chosen?"":undefined}>
      {question.kind==="multi"?<input type="checkbox" checked={chosen} disabled={state.checked} onChange={()=>toggleMulti(index,o,question.answers.length)}/>
       :<input type="radio" name={`${drill.id}-${index}`} checked={chosen} disabled={state.checked} onChange={()=>answer(index,o)}/>}
      <span className={styles.letter}>{LETTERS[o]}</span>{option}
     </label>;
    })}
   </fieldset>}
  </li>;
 };

 return <div className={`container page-space ${styles.root}`}>
  <header className={styles.top}>
   <div>
    <p className={styles.kicker}><Link href="/workspace/workshop">Workshop</Link> · Listening</p>
    <h1 className="sr-only">Сонсгол лаб</h1>
   </div>
   <div className={styles.modes} role="tablist" aria-label="Горим">
    {(["practice","exam"] as const).map(mode=><button key={mode} type="button" role="tab" aria-selected={lab.mode===mode} onClick={()=>chooseMode(mode)}>
     {mode==="practice"?"Дадлага":"Шалгалт"}<small>{mode==="practice"?"Давтан сонсох, хурд":"Нэг удаа сонсоно"}</small>
    </button>)}
   </div>
  </header>

  <div className={styles.layout}>
   <nav className={styles.drills} aria-label="Сонсголын тестүүд">
    {/* One row per test; only the open test lists its four parts. */}
    {[...new Set([...drills,...locked].map(d=>d.test))].sort((a,b)=>a-b).map(test=>{
     const parts=drills.filter(d=>d.test===test),tried=parts.filter(d=>lab.drills[d.id]?.best!=null);
     // A locked test (owner 2026-11-23: only Test 1 free): its parts by title, each a link to the plan or sign-in.
     if(!parts.length){
      const shut=locked.filter(d=>d.test===test),isOpen=test===openTest;
      return <div key={test} className={styles.test} data-locked="">
       <button type="button" className={styles.testHead} aria-expanded={isOpen} aria-controls={`listening-test-${test}`} data-test={test} onClick={()=>setOpen(isOpen?0:test)}>
        <span className={styles.testNo} aria-hidden="true">{test}</span>
        <span className={styles.testText}><strong><span className={styles.testWord}>Test </span>{test}</strong><small><span>{shut.length} хэсэг</span></small></span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>
       </button>
       {isOpen&&<div className={styles.testParts} id={`listening-test-${test}`}>
        {shut.map(d=><Link key={d.id} className={styles.mockRow} href={lockedHref} prefetch={false} data-locked="" data-drill-locked={d.id}>
         <span className={styles.part}>Part {d.part}</span>
         <strong>{d.title}</strong>
         <small>{d.skill}</small>
        </Link>)}
        {lockedNote?<p className={styles.lockNote}>{lockedNote}</p>:null}
       </div>}
      </div>;
     }
     const best=tried.reduce((n,d)=>n+(lab.drills[d.id].best??0),0),total=parts.reduce((n,d)=>n+totalMarks(d),0),isOpen=test===openTest;
     return <div key={test} className={styles.test}>
      <button type="button" className={styles.testHead} aria-expanded={isOpen} aria-controls={`listening-test-${test}`} data-test={test} data-current={test===drill.test?"":undefined} onClick={()=>setOpen(isOpen?0:test)}>
       <span className={styles.testNo} aria-hidden="true">{test}</span>
       <span className={styles.testText}><strong><span className={styles.testWord}>Test </span>{test}</strong><small>{tried.length>0?`${tried.length}/${parts.length} хэсэг шалгасан`:`${parts.length} хэсэг · ${total} асуулт`}</small></span>
       {tried.length>0&&<em data-full={tried.length===parts.length&&best===total?"":undefined}>{best}/{total}</em>}
       <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>
      </button>
      {isOpen&&<div className={styles.testParts} id={`listening-test-${test}`}>
       {parts.map(d=>{const s=lab.drills[d.id],marks=totalMarks(d);return <button key={d.id} type="button" aria-current={d.id===drill.id?"true":undefined} onClick={()=>chooseDrill(d.id)} data-drill={d.id}>
        <span className={styles.part}>Part {d.part}</span>
        <strong>{d.title}</strong>
        <small>{d.skill}{s?.best!=null&&<em data-full={s.best===marks?"":undefined}>{s.best}/{marks}</em>}</small>
       </button>;})}
      </div>}
     </div>;
    })}
    {mocks.length?<div className={styles.test}>
     <button type="button" className={styles.testHead} aria-expanded={mocksOpen} aria-controls="listening-mocks" onClick={()=>setOpen(mocksOpen?0:MOCKS)}>
      <span className={styles.testNo} aria-hidden="true">M</span>
      <span className={styles.testText}><strong><span className={styles.longLabel}>IELTS mock-ийн сонсгол</span><span className={styles.shortLabel}>Mock</span></strong><small>{mocksChecked?`${mocksChecked}/${mocks.length} mock эхэлсэн`:`${mocks.length} mock · Part 1–4`}</small></span>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>
     </button>
     {mocksOpen&&<div className={styles.testParts} id="listening-mocks">
      {mocks.map(mock=><Link key={mock.slug} className={styles.mockRow} href={mock.href} prefetch={false} data-locked={mock.open?undefined:""} data-mock={mock.slug}>
       <strong>{mock.title.replace(/^IELTS Academic · /,"").replace(/ · Free Half Mock$/," · үнэгүй")}</strong>
       <small>{mock.open?`${mock.questions} асуулт`:mock.note}{mock.checked?<em data-full={mock.correct===mock.questions?"":undefined}>{mock.correct}/{mock.questions}</em>:null}</small>
      </Link>)}
     </div>}
    </div>:null}
   </nav>

   <section className={styles.work} aria-labelledby="listening-title">
    <div className={styles.brief}>
     <p className={styles.part}>Test {drill.test} · Part {drill.part} · {drill.skill}</p>
     <h2 id="listening-title">{drill.title}</h2>
     <p>{drill.intro}</p>
    </div>

    <div className={styles.player} data-exam={exam?"":undefined}>
     <audio ref={audio} src={`/listening-lab/${drill.id}.mp3`} preload="metadata" key={drill.id}
      onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onTimeUpdate={e=>setTime(e.currentTarget.currentTime)} onEnded={()=>{setPlaying(false);setTime(duration);}}/>
     <button type="button" className={styles.play} onClick={toggle} disabled={exam&&(playing||(used&&!stoppedEarly))} aria-label={playing?"Түр зогсоох":"Тоглуулах"}>
      {playing?<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>
       :<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>}
     </button>
     <div className={styles.track}>
      <div className={styles.rail}>
       <input type="range" min={0} max={duration||1} step={0.1} value={Math.min(time,duration)} disabled={exam} aria-label="Бичлэгийн байрлал"
        onChange={e=>seek(Number(e.currentTarget.value))} style={{"--progress":`${duration?Math.min(100,time/duration*100):0}%`} as CSSProperties}/>
       {duration>0&&phases.filter(p=>p.kind==="break").map(p=><i key={p.start} className={styles.breakMark} aria-hidden="true"
        style={{left:`${p.start/duration*100}%`,width:`${(p.end-p.start)/duration*100}%`}}/>)}
      </div>
      {phase&&<span className={styles.phase} data-kind={phase.kind} data-listening-phase={phase.kind} role="status">
       <i aria-hidden="true"/>{phase.kind==="talk"?"Яриа":phase.kind==="break"?`Завсарлага · ${clock(Math.max(0,Math.ceil(phase.end-time)))}`:"Заавар"}
      </span>}
      <span className={styles.time}>{clock(time)} / {clock(duration)}</span>
     </div>
     {!exam&&<div className={styles.tools}>
      <button type="button" onClick={()=>seek(time-5)} aria-label="5 секунд буцах">↺ 5с</button>
      <select value={lab.speed} aria-label="Хурд" onChange={e=>updateLab(l=>({...l,speed:Number(e.currentTarget.value)}))}>
       {LISTENING_SPEEDS.map(s=><option key={s} value={s}>{s}×</option>)}
      </select>
     </div>}
    </div>
    {exam&&<p className={styles.note} role="status">{stoppedEarly?"Бичлэг түр зогслоо. Тоглуулах товчоор үргэлжлүүлнэ үү; буцааж сонсох боломжгүй.":used&&!playing?"Бичлэг дууслаа. Хариултаа бөглөөд шалгана уу.":playing?"Бичлэг тоглож байна. Шалгалтын горимд зогсоох, буцаах боломжгүй.":"Шалгалтын горим: бичлэг нэг л удаа тоглоно. Асуулт унших хугацаа бичлэгт багтсан байна."}</p>}

    <div className={styles.questions}>
     {drill.groups.map((group,g)=>{
      const groupItems=items.filter(q=>q.group===group),first=groupItems[0],last=groupItems.at(-1)!;
      return <div key={g} className={styles.group}>
       <div className={styles.qhead}>
        <h3>{first===last&&last.marks===1?`Question ${first.number}`:`Questions ${first.number}–${last.number+last.marks-1}`}</h3>
        <p>{group.instruction}{group.limit&&<> <b>{group.limit}</b></>}</p>
       </div>
       {group.heading&&<p className={styles.heading}>{group.heading}</p>}
       {group.options&&<ul className={styles.box}>{group.options.map((option,o)=><li key={o}><span className={styles.letter}>{LETTERS[o]}</span>{option}</li>)}</ul>}
       <ol>{groupItems.map(renderQuestion)}</ol>
      </div>;
     })}
     <div className={styles.actions}>
      {state.checked?<>
       <p className={styles.score} role="status"><strong>{score}/{marks}</strong> зөв{state.best!=null&&state.attempts>1&&<span> · Шилдэг {state.best}/{marks}</span>}</p>
       <button type="button" className="button secondary small" onClick={retry}>Дахин оролдох</button>
      </>:<>
       <p className={styles.muted}>{answered}/{items.length} хариулсан</p>
       <button type="button" className="button small" onClick={check} disabled={!answered}>Хариулт шалгах</button>
      </>}
     </div>
    </div>

    <div className={styles.transcript}>
     <div className={styles.qhead}>
      <h3>Бичлэгийн текст</h3>
      {!state.checked&&lab.mode==="practice"&&<button type="button" className={styles.link} onClick={()=>setShowText(v=>!v)}>{showText?"Текст нуух":"Текст харуулах"}</button>}
     </div>
     {textVisible?<>
      {state.checked&&<p className={styles.muted}>Тэмдэглэсэн хэсэгт хариулт сонсогдсон. Мөр дээр дарж тэр хэсгээс нь дахин сонсоно уу.</p>}
      <ol className={styles.lines}>
       {lines.map((line,i)=><li key={i} data-active={(playing||time>0)&&i===active?"":undefined} data-narrator={line.speaker===NARRATOR?"":undefined}>
        <button type="button" onClick={()=>seek(line.t,true)} disabled={exam}>
         <span className={styles.speaker}>{line.speaker}</span>
         <span>{state.checked?evidenceParts(line,items).map((p,j)=>p.label===null?<Fragment key={j}>{p.text}</Fragment>:<mark key={j}><sup>{p.label}</sup>{p.text}</mark>):line.text}</span>
        </button>
       </li>)}
      </ol>
     </>:<p className={styles.muted}>{lab.mode==="exam"?"Текст хариултаа шалгасны дараа гарна.":"Эхлээд текстгүйгээр сонсож үзнэ үү."}</p>}
    </div>
   </section>
  </div>
 </div>;
}
