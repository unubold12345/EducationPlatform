"use client";
import {useEffect,useRef,useState,useSyncExternalStore} from "react";
import Link from "next/link";
import {countParagraphs,countWords,examTasks,findWritingPrompt,MIN_WORDS,ownTopic,writingPrompts,writingTasks,type WritingAction,type WritingExam,type WritingFix,type WritingKind,type WritingPrompt,type WritingReply,type WritingTask} from "./contracts";
import {SpellEditor} from "./spell-editor";
import {blankDraft,getServerStudio,getStudio,subscribeStudio,updateStudio,type Draft,type ToeflView} from "./progress";
import styles from "./writing.module.css";
import {CreditCost,useCredits} from "@/modules/credits/client";
import {ExpertPanel,type ExpertInitial} from "./expert-client";
import {ProcessingOverlay} from "@/modules/workspace/processing";
import {STRONG_LIMITS,scoreScale,scoreText,type SavedExpertReview} from "./expert";
import {BuildPractice} from "./build-client";
import type {BuildSet} from "./build-sentence";
import {ToeflWritingTask} from "@/modules/exams/toefl/view";
import type {ToeflGroup} from "@/modules/exams/types";

const KIND_LABEL:Record<WritingKind,string>={grammar:"Дүрэм",spelling:"Үсэг",punctuation:"Цэг тэмдэг",vocabulary:"Үг",style:"Найруулга"};
const BUSY_LABEL:Record<WritingAction,string>={ideas:"Санаа боловсруулж байна",grammar:"Дүрэм шалгаж байна",feedback:"Шалгуур бүрээр нарийвчлан үнэлж байна · ~1 мин"};
const clock=(seconds:number)=>`${seconds<0?"+":""}${Math.floor(Math.abs(seconds)/60)}:${String(Math.floor(Math.abs(seconds)%60)).padStart(2,"0")}`;

// A TOEFL bank prompt as the mocks print it: the email situation with its points, or the professor and two classmates.
const toeflGroup=(prompt:WritingPrompt):ToeflGroup=>prompt.task==="email"
 ?{layout:"email",scenario:prompt.text,to:prompt.to??"",subject:prompt.subject??"",bullets:prompt.points??[]}
 :{layout:"discussion",course:prompt.course??"",professor:{name:prompt.professor??"",post:prompt.text},students:prompt.students??[]};

// Replaces the first occurrence without String.replace, whose "$" patterns would corrupt student text.
function replaceOnce(text:string,original:string,better:string){const at=text.indexOf(original);return at<0?text:text.slice(0,at)+better+text.slice(at+original.length);}

function segments(essay:string,fixes:{fix:WritingFix;index:number}[]) {
 const spans=fixes.map(({fix,index})=>({start:essay.indexOf(fix.original),end:essay.indexOf(fix.original)+fix.original.length,index})).filter(s=>s.start>=0).sort((a,b)=>a.start-b.start);
 const parts:{text:string;index:number|null}[]=[];let cursor=0;
 for(const span of spans){if(span.start<cursor)continue;if(span.start>cursor)parts.push({text:essay.slice(cursor,span.start),index:null});parts.push({text:essay.slice(span.start,span.end),index:span.index});cursor=span.end;}
 if(cursor<essay.length)parts.push({text:essay.slice(cursor),index:null});
 return parts;
}

function Timer({minutes}:{minutes:number}) {
 const [state,setState]=useState<{elapsed:number;since:number|null}>({elapsed:0,since:null});
 const [now,setNow]=useState(0);
 useEffect(()=>{if(state.since===null)return;const id=window.setInterval(()=>setNow(Date.now()),500);return()=>window.clearInterval(id);},[state.since]);
 const elapsed=state.elapsed+(state.since===null?0:Math.max(0,now-state.since)/1000);
 const shown=minutes?minutes*60-elapsed:elapsed;
 const toggle=()=>{const t=Date.now();setNow(t);setState(s=>s.since===null?{...s,since:t}:{elapsed:s.elapsed+(t-s.since)/1000,since:null});};
 return <div className={styles.timer} data-over={minutes>0&&shown<0?"":undefined}>
  <button type="button" onClick={toggle} aria-label={state.since===null?"Цаг эхлүүлэх":"Цаг зогсоох"}>{state.since===null?"▶":"❚❚"}</button>
  <span aria-live="off">{clock(shown)}</span>
  {(elapsed>0)&&<button type="button" onClick={()=>setState({elapsed:0,since:null})} aria-label="Цаг шинэчлэх">↺</button>}
 </div>;
}

// `build`: the TOEFL studio's Build a Sentence sets, sent by the page only for a plan that opens the TOEFL Workshop. Without
// them (a free account, owner 2026-12-04) the studio is Write an Email and Academic Discussion, paid with AI credits.
export function WritingStudio({signedIn,expert=null,exam="ielts",build=null}:{signedIn:boolean;expert?:ExpertInitial|null;exam?:WritingExam;build?:BuildSet[]|null}) {
 const studio=useSyncExternalStore(subscribeStudio,getStudio,getServerStudio);
 // The TOEFL studio (2026-11-19) keeps its own tab: Build a Sentence (no AI) or one of its two written tasks.
 const toefl=exam==="toefl",tab:WritingTask|"build"=toefl?(studio.toefl==="build"&&!build?"email":studio.toefl):studio.task,building=tab==="build";
 const task:WritingTask=tab==="build"?"email":tab,info=writingTasks[task],draft=studio.drafts[task]??blankDraft(task);
 const home=toefl?"/labs/toefl-writing":"/labs/ielts-writing";
 const tabs:{key:WritingTask|"build";label:string;note:string}[]=[...(toefl&&build?[{key:"build" as const,label:"Build a Sentence",note:"10 өгүүлбэр"}]:[]),...examTasks(exam).map(key=>({key,label:writingTasks[key].label,note:writingTasks[key].note}))];
 const prompt=draft.promptId?findWritingPrompt(draft.promptId):undefined;
 const [busy,setBusy]=useState<WritingAction|null>(null);
 const {apply:applyCredits}=useCredits();
 const [error,setError]=useState("");
 const [view,setView]=useState<"write"|"marks">("write");
 const [active,setActive]=useState<number|null>(null);
 const [spellCount,setSpellCount]=useState<number|null>(null);
 const [latest,setLatest]=useState<SavedExpertReview|null>(null);
 const editor=useRef<HTMLTextAreaElement>(null);
 const coachBody=useRef<HTMLDivElement>(null);
 const words=countWords(draft.essay),paragraphs=countParagraphs(draft.essay);
 // The sidebar holds the quick checks only; a full review (and any saved before 2026-11-18) shows in the report below.
 const reply=draft.action==="feedback"?null:draft.reply;
 const stale=!!reply&&draft.action!=="ideas"&&draft.checked!==draft.essay;
 const fixes=(reply?.fixes??[]).map((fix,index)=>({fix,index,done:!draft.essay.includes(fix.original),skipped:draft.dismissed.includes(fix.original)}));
 const open=fixes.filter(f=>!f.done&&!f.skipped);

 const edit=(change:Partial<Draft>)=>updateStudio(s=>({...s,drafts:{...s.drafts,[task]:{...(s.drafts[task]??blankDraft(task)),...change}}}));
 const switchTask=(next:WritingTask|"build")=>{if(busy)return;setError("");setView("write");setActive(null);updateStudio(s=>toefl?{...s,toefl:next as ToeflView}:{...s,task:next as WritingTask});};
 const choosePrompt=(id:string)=>{
  if(id===draft.promptId)return;
  if(draft.essay.trim()&&!window.confirm("Сэдэв солиход одоогийн бичвэр арилна. Үргэлжлүүлэх үү?"))return;
  setError("");setView("write");edit(blankDraft(task,id));
 };
 const shuffle=()=>{const pool=writingPrompts.filter(p=>p.task===task&&p.id!==draft.promptId);choosePrompt(pool[Math.floor(Math.random()*pool.length)].id);};
 const restart=()=>{if(draft.essay.trim()&&!window.confirm("Бичвэрээ устгаад шинээр эхлэх үү?"))return;setError("");setView("write");edit({...blankDraft(task,draft.promptId??undefined),topic:draft.topic});};
 const apply=(fix:WritingFix)=>{edit({essay:replaceOnce(draft.essay,fix.original,fix.better)});setActive(null);};
 const applyAll=()=>{let essay=draft.essay;for(const {fix} of open)essay=replaceOnce(essay,fix.original,fix.better);edit({essay});setView("write");};
 const insert=(phrase:string)=>{
  const el=editor.current,start=el?.selectionStart??draft.essay.length,end=el?.selectionEnd??start;
  const before=draft.essay.slice(0,start),pad=before&&!/\s$/.test(before)?" ":"";
  edit({essay:before+pad+phrase+draft.essay.slice(end)});setView("write");
  requestAnimationFrame(()=>{const at=start+pad.length+phrase.length;editor.current?.focus();editor.current?.setSelectionRange(at,at);});
 };

 async function run(action:WritingAction) {
  if(busy||!signedIn)return;
  const least=action==="feedback"?STRONG_LIMITS.minWords:MIN_WORDS[action];
  if(words<least){setError(`${action==="feedback"?"Бүрэн үнэлгээнд":"Дүрэм шалгахад"} дор хаяж ${least} үг хэрэгтэй.`);return;}
  if(ownTopic(task)&&action!=="grammar"&&!draft.topic.trim()){setError(action==="ideas"?"Санаа авахын тулд эхлээд сэдвээ бичнэ үү.":"Бүрэн үнэлгээнд эхлээд сэдвээ бичнэ үү.");return;}
  setBusy(action);setError("");
  const essay=draft.essay;
  try{
   // The full review is the examiner review on DeepSeek; ideas and grammar stay quick checks.
   const response=await fetch(action==="feedback"?"/api/labs/ielts-writing/review":"/api/labs/ielts-writing",{method:"POST",headers:{"Content-Type":"application/json"},
    body:JSON.stringify(action==="feedback"?{task,promptId:ownTopic(task)?null:draft.promptId,topic:ownTopic(task)?draft.topic:"",essay,language:studio.language}:{task,promptId:draft.promptId,topic:ownTopic(task)?draft.topic:"",essay,action,language:studio.language}),
    signal:AbortSignal.timeout(action==="feedback"?235_000:120_000)});
   const data=await response.json().catch(()=>({}));
   if(!response.ok){setError(typeof data.error==="string"?data.error:"Түр алдаа гарлаа. Дахин оролдоно уу.");return;}
   applyCredits(data);
   if(action==="feedback"){
    // The full review opens only in the report section below; the sidebar keeps the last quick check.
    const saved:SavedExpertReview|null=data.review??null;
    if(!saved){setError("Түр алдаа гарлаа. Дахин оролдоно уу.");return;}
    setLatest(saved);
    updateStudio(s=>{
     const current=s.drafts[task]??blankDraft(task);
     const title=ownTopic(task)?(current.topic.trim()||"Free writing").slice(0,80):findWritingPrompt(current.promptId!)?.theme??"Essay";
     return {...s,history:[...s.history,{date:new Date().toISOString(),task,title,words:countWords(essay),overall:saved.review.overall,bands:saved.review.bands}].slice(-30)};
    });
    return;
   }
   const result:WritingReply={fixes:data.fixes??[],words:data.words??[],report:data.report??null,ideas:data.ideas??null};
   updateStudio(s=>{
    const current=s.drafts[task]??blankDraft(task);
    return {...s,drafts:{...s.drafts,[task]:{...current,reply:result,action,checked:essay,dismissed:[]}}};
   });
   setActive(null);coachBody.current?.scrollTo({top:0});
   if(action!=="ideas"&&result.fixes.length)setView("marks");
  }catch(reason){setError(reason instanceof Error&&reason.name==="TimeoutError"?"Үнэлгээний хугацаа хэтэрлээ. Доорх хадгалсан үнэлгээнүүдээс шалгаад дахин оролдоно уу.":"Сүлжээний алдаа гарлаа. Бичвэр тань хадгалагдсан хэвээр байна.");}
  finally{setBusy(null);}
 }

 const target=info.target,progress=target?Math.min(1,words/target):0;
 const history=studio.history.filter(e=>e.task===task).slice(-8);
 // Bring a fix card into view inside the sidebar only, so the page itself never jumps.
 const reveal=(index:number)=>{
  const box=coachBody.current,card=document.getElementById(`fix-${index}`);
  if(!box||!card)return;
  const top=card.getBoundingClientRect().top-box.getBoundingClientRect().top,bottom=top+card.offsetHeight;
  if(top<0||bottom>box.clientHeight)box.scrollTo({top:box.scrollTop+top-12,behavior:"smooth"});
 };

 return <div className={`container page-space ${styles.root}`}>
  <header className={styles.top}>
   <div><p className={styles.kicker}><Link href={toefl?"/workspace/workshop?exam=toefl":"/workspace/workshop"}>Workshop</Link> · {toefl?"TOEFL Essay Studio":"Essay Studio"}</p><h1 className="sr-only">{toefl?"TOEFL Writing. ":"Бич. "}<span>Дараа нь сайжруул.</span></h1></div>
   <div className={styles.tasks} role="tablist" aria-label="Бичгийн төрөл">
    {tabs.map(entry=><button key={entry.key} type="button" role="tab" aria-selected={tab===entry.key} disabled={!!busy} onClick={()=>switchTask(entry.key)}>{entry.label}<small>{entry.note}</small></button>)}
   </div>
  </header>

  {building&&build?<BuildPractice sets={build}/>:<>

  <section className={styles.prompt} aria-label="Даалгавар">
   <div className={styles.promptMeta}>
    {prompt&&<span className={styles.theme}>{prompt.theme}</span>}
    <span>{target?`${target}+ үг · ${info.minutes} минут`:"Үгийн хязгааргүй"}</span>
    {prompt&&<div className={styles.promptTools}>
     <select aria-label="Сэдэв сонгох" value={draft.promptId!} disabled={!!busy} onChange={event=>choosePrompt(event.target.value)}>{writingPrompts.filter(p=>p.task===task).map((p,i)=><option key={p.id} value={p.id}>{String(i+1).padStart(2,"0")} · {p.theme}</option>)}</select>
     <button type="button" className={styles.ghost} disabled={!!busy} onClick={shuffle}>↻ Өөр сэдэв</button>
    </div>}
   </div>
   {prompt?(prompt.task==="email"||prompt.task==="discussion"?<div className={`toefl-practice ${styles.toeflTask}`}><ToeflWritingTask group={toeflGroup(prompt)}/></div>:<p className={styles.promptText}>{prompt.text}</p>):<input className={styles.topic} value={draft.topic} maxLength={400} onChange={event=>edit({topic:event.target.value})} placeholder="Юуны тухай бичих вэ? Жишээ нь: My favourite place in Ulaanbaatar" aria-label="Өөрийн сэдэв"/>}
  </section>

  <div className={styles.main}>
   <section className={styles.paper} aria-label="Бичвэр">
    <div className={styles.paperBar}>
     <div className={styles.views} role="tablist" aria-label="Харагдац">
      <button type="button" role="tab" aria-selected={view==="write"} onClick={()=>setView("write")}>Бичих</button>
      <button type="button" role="tab" aria-selected={view==="marks"} disabled={!open.length} onClick={()=>setView("marks")}>Тэмдэглэгээ{open.length?<em>{open.length}</em>:null}</button>
     </div>
     <div className={styles.barTools}>
      <label className={styles.spell} title="Harper · бичвэр энэ төхөөрөмжөөс гарахгүй">
       <span aria-hidden="true">abc</span>{studio.spelling!=="off"&&spellCount!==null&&<em data-clean={spellCount===0?"":undefined}>{spellCount===0?"✓":spellCount}</em>}
       <select aria-label="Автомат зөв бичиг" value={studio.spelling} onChange={event=>{const value=event.target.value;updateStudio(s=>({...s,spelling:value==="us"?"us":value==="off"?"off":"uk"}));}}>
        <option value="uk">UK</option><option value="us">US</option><option value="off">Унтраах</option>
       </select>
      </label>
      <Timer key={task} minutes={info.minutes}/>
     </div>
    </div>
    {view==="write"||!open.length
     ?<SpellEditor value={draft.essay} onChange={essay=>edit({essay})} dialect={studio.spelling} words={studio.words} onCount={setSpellCount}
       onAddWord={word=>updateStudio(s=>({...s,words:[...s.words.filter(w=>w.toLowerCase()!==word.toLowerCase()),word].slice(-300)}))}
       editorRef={editor} disabled={!!busy&&busy!=="ideas"} label="Таны бичвэр"
       placeholder={task==="letter"?"Dear Sir or Madam,\n\nI am writing to…":task==="email"?`Dear ${prompt?.to??"…"},\n\nI am writing to…`:task==="discussion"?"In my opinion, …":"Эндээс бичиж эхэлнэ үү. Бичвэр тань энэ төхөөрөмж дээр автоматаар хадгалагдана."}
       onKeyDown={event=>{if(event.key==="Enter"&&(event.ctrlKey||event.metaKey)){event.preventDefault();void run("feedback");}}}/>
     :<div className={styles.marked} aria-label="Засвар тэмдэглэсэн бичвэр">{segments(draft.essay,open).map((part,i)=>part.index===null?<span key={i}>{part.text}</span>:<mark key={i} data-kind={reply!.fixes[part.index].kind} data-active={active===part.index?"":undefined} onClick={()=>{const at=part.index!;setActive(at);reveal(at);}}>{part.text}</mark>)}</div>}
    <footer className={styles.meter}>
     <div className={styles.count}>
      {target>0&&<span className={styles.bar} aria-hidden="true"><i style={{transform:`scaleX(${progress})`}} data-done={words>=target?"":undefined}/></span>}
      <span><strong>{words}</strong>{target?` / ${target}`:""} үг · {paragraphs} догол мөр</span>
      {draft.essay&&<button type="button" className={styles.link} onClick={restart} disabled={!!busy}>Шинээр эхлэх</button>}
     </div>
     <div className={styles.actions}>
      {signedIn?<>
       <button type="button" className={styles.secondary} disabled={!!busy} onClick={()=>void run("grammar")}>Дүрэм шалгах <CreditCost action="writing-grammar" compact/></button>
       <button type="button" className={styles.primary} disabled={!!busy} onClick={()=>void run("feedback")} title="Ctrl + Enter">{busy==="feedback"?"Үнэлж байна…":"Бүрэн үнэлгээ"} <CreditCost action="writing-review" compact/><kbd>⌃↵</kbd></button>
      </>:<Link className={styles.primary} href={"/login?next="+encodeURIComponent(home)}>Нэвтэрч AI-аар шалгуулах →</Link>}
     </div>
    </footer>
   </section>

   <aside className={styles.coach} aria-label="AI туслах" aria-busy={!!busy}>
    <div className={styles.coachHead}>
     <span className={styles.spark} aria-hidden="true">✦</span>
     <div><h2>AI туслах</h2><p>{busy&&busy!=="feedback"?BUSY_LABEL[busy]:stale?"Бичвэр өөрчлөгдсөн · дахин шалгаж болно":reply?"Сүүлийн шалгалтын үр дүн":"Бичиж дуусаад шалгуулаарай"}</p></div>
     <select className={styles.language} aria-label="Тайлбарын хэл" value={studio.language} onChange={event=>updateStudio(s=>({...s,language:event.target.value==="en"?"en":"mn"}))}><option value="mn">MN</option><option value="en">EN</option></select>
    </div>
    {error&&<p className={styles.error} role="alert">{error}</p>}
    <div className={styles.coachBody} ref={coachBody} aria-live="polite">
     {busy&&busy!=="feedback"?<div className={styles.skeleton} aria-label={BUSY_LABEL[busy]}><i/><i/><i/><i/></div>
     :!reply?<div className={styles.empty}>
      <ol>
       <li><b>01</b><span><strong>Санаа ав</strong>Сэдвийн төлөвлөгөө, хэрэгтэй хэллэгүүд.</span></li>
       <li><b>02</b><span><strong>Бич</strong>Цаг тавиад, зорилтот үгийн тоонд хүр.</span></li>
       <li><b>03</b><span><strong>Шалгуул</strong>Алдаа бүрийг нэг товшилтоор засна.</span></li>
      </ol>
      {signedIn&&<button type="button" className={styles.secondary} onClick={()=>void run("ideas")}>✦ Санаа авах <CreditCost action="writing-ideas" compact/></button>}
     </div>
     :draft.action==="ideas"&&reply.ideas?<div className={styles.ideas}>
      <p className={styles.angle}>{reply.ideas.angle}</p>
      <ol className={styles.outline}>{reply.ideas.outline.map((item,i)=><li key={i}>{item}</li>)}</ol>
      <h3>Хэрэгтэй хэллэг <small>· дарж оруулна</small></h3>
      <div className={styles.phrases}>{reply.ideas.phrases.map(p=><button key={p} type="button" onClick={()=>insert(p)}>{p}</button>)}</div>
     </div>
     :<>
      {/* The list scrolls inside the sidebar; the count and "fix all" stay at its top. */}
      <div className={styles.fixesHead}>
       <h3>Засвар{open.length?<em>{open.length}</em>:null}</h3>
       {open.length>1&&<button type="button" className={styles.link} onClick={applyAll}>Бүгдийг засах ({open.length})</button>}
      </div>
      <div className={styles.fixes}>
       {!fixes.length&&<p className={styles.clean}>✓ Алдаа олдсонгүй. Сайн байна!</p>}
       {fixes.map(({fix,index,done,skipped})=><article key={index} id={`fix-${index}`} className={styles.fix} data-state={done?"done":skipped?"skipped":undefined} data-active={active===index?"":undefined} onMouseEnter={()=>setActive(index)} onMouseLeave={()=>setActive(null)}>
        <span className={styles.kind} data-kind={fix.kind}>{KIND_LABEL[fix.kind]}</span>
        <p className={styles.diff}><s>{fix.original}</s><span aria-hidden="true">→</span><ins>{fix.better||"(устгах)"}</ins></p>
        {fix.why&&<p className={styles.why}>{fix.why}</p>}
        {done?<span className={styles.status}>✓ Засагдсан</span>:skipped?<button type="button" className={styles.link} onClick={()=>edit({dismissed:draft.dismissed.filter(d=>d!==fix.original)})}>Буцаах</button>
         :<div className={styles.fixActions}><button type="button" className={styles.apply} onClick={()=>apply(fix)}>Засах</button><button type="button" className={styles.link} onClick={()=>edit({dismissed:[...draft.dismissed,fix.original]})}>Алгасах</button></div>}
       </article>)}
      </div>
     </>}
    </div>
    <p className={styles.note}>Илгээхэд даалгавар, бичвэр тань AI руу очно. {toefl?"Оноо (0–5) нь албан ёсны TOEFL оноо биш, дадлагын тооцоо.":"Band нь албан ёсны IELTS үнэлгээ биш, дадлагын тооцоо."}</p>
   </aside>
  </div>

  <ProcessingOverlay open={busy==="feedback"} title="Бүрэн үнэлгээ хийж байна…" detail="AI дөрвөн шалгуур бүрээр үнэлж, засвар, жишээ хариулт бичиж байна. Ихэвчлэн 1 минут орно. Үр дүн доорх хэсэгт нээгдэнэ."/>
  <ExpertPanel exam={exam} signedIn={signedIn} initial={expert} latest={latest} onApply={fix=>{apply(fix);setView("write");}}
   draft={{task,promptId:ownTopic(task)?null:draft.promptId,topic:ownTopic(task)?draft.topic:"",essay:draft.essay,language:studio.language}}/>

  {history.length>0&&<section className={styles.history} aria-label="Сүүлийн үнэлгээнүүд">
   <h2>Ахиц</h2>
   <ol>{history.map(e=><li key={e.date} title={`${e.title} · ${e.words} үг`}><i style={{height:`${(e.overall/scoreScale(e.task))*100}%`}}/><strong>{scoreText(e.overall,e.task)}</strong><span>{new Date(e.date).toLocaleDateString("mn-MN",{month:"2-digit",day:"2-digit"})}</span></li>)}</ol>
  </section>}
  </>}
 </div>;
}
