"use client";
import { useRef,useState } from "react";
import { QuestionPlayer } from "@/components/audio-player";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { MOCK_PRICE_TERM, MOCK_PURCHASE_DAYS } from "./pricing";
import type { ExamProgram } from "./types";
import { ExaminerPicker } from "./speaking-examiner-picker";
import { setExaminerChoice } from "./speaking-examiner-store";
import { MockPick, ubMonthDay, type PickState } from "@/modules/subscriptions/pick-client";
import { tipClosedFor } from "@/modules/vocabulary/word-catch";
import { StartCountdown } from "./sitting-cover";
/** The plan on sale that opens this programme's mocks, for the "or take the plan" link. */
export type PlanOffer = { program: string; title: string; amountMnt: number; regularMnt?: number; picks: number | null };
/** `examiner`: the AI examiner is enabled, so an IELTS mock offers it for the Speaking stages. */
/** `free`: a free mock (open to every signed-in account). `pick`: the Гадаад хэл plan can open it with this month's pick. */
/** `resume`: this mock has a sitting open, so its clock is running and the button goes straight back without the countdown. */
export function ExamStart({slug,program,hasAccess,loggedIn,examiner=false,free=false,pick=null,plan=null,pickedUntil=null,boughtUntil=null,resume=false}:{slug:string;program:ExamProgram;hasAccess:boolean;loggedIn:boolean;examiner?:boolean;free?:boolean;pick?:PickState|null;plan?:PlanOffer|null;pickedUntil?:string|null;boughtUntil?:string|null;resume?:boolean}) {
  const router=useRouter();const busy=useRef(false);
  // The 30 seconds before a new sitting (sitting-cover.tsx); the add-word tip closed there stays closed in the sitting.
  const [counting,setCounting]=useState(false);const tipRead=useRef(false);
  const [pending,setPending]=useState(false),[error,setError]=useState(""),[open,setOpen]=useState("");
  const [audioReady,setAudioReady]=useState(false),[micReady,setMicReady]=useState(false),[micBusy,setMicBusy]=useState(false),[agreed,setAgreed]=useState(false),[withExaminer,setWithExaminer]=useState(true);
  async function testMic(){
    setMicBusy(true);setError("");
    try{if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw Error("unsupported");const stream=await navigator.mediaDevices.getUserMedia({audio:true});stream.getTracks().forEach(t=>t.stop());setMicReady(true);}
    catch{setError("Микрофонд хандах эрх өгч, холболтоо шалгана уу. Speaking хэсэгт бичлэг шаардлагатай.");}finally{setMicBusy(false);}
  }
  async function start(){
    if(busy.current)return;busy.current=true;setPending(true);setError("");setOpen("");
    try{
      const response=await fetch("/api/mock-attempts",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({slug}),signal:AbortSignal.timeout(15000)});
      if(response.status===401){router.push("/login?next="+encodeURIComponent("/exams/"+slug));return;}
      if(response.status===402){router.push("/checkout/"+slug);return;}
      if(response.status===409){const refused=await response.json().catch(()=>({})) as {error?:string;open?:string};if(refused.open){setCounting(false);setOpen(refused.open);setError(refused.error??"Өөр шалгалт нээлттэй байна.");return;}}
      if(!response.ok)throw Error("start");const data=await response.json();
      // The choice stays in this browser; the Speaking stages read it and it can be changed there.
      if(program==="ielts"&&examiner)setExaminerChoice(slug,withExaminer?"on":"off");
      if(tipRead.current)tipClosedFor("/exams/attempts/"+data.id);
      router.push("/exams/attempts/"+data.id);
    }catch{setCounting(false);setError("Шалгалт нээгдсэнгүй. Холболтоо шалгаад дахин оролдоно уу.");}finally{busy.current=false;setPending(false);}
  }
  function begin(){
    if(resume){void start();return;}
    setError("");setOpen("");setCounting(true);
  }
  if(!hasAccess&&free)return <section className="exam-preflight exam-free-gate"><span className="status access-unlocked">Үнэгүй mock</span><h2>Бүртгэлтэй бүх хүнд үнэгүй.</h2><p>Нэвтэрч ороод шууд эхлүүлнэ. Хэдэн ч удаа дахин өгч, цаггүй дадлагын горимд ажиллаж болно.</p><button className="button" onClick={()=>router.push("/login?next="+encodeURIComponent("/exams/"+slug))}>Нэвтэрч эхлэх →</button></section>;
  if(!hasAccess&&pick&&loggedIn)return <MockPick slug={slug} state={pick} checkoutHref={"/checkout/"+slug}/>;
  if(!hasAccess)return <section className="exam-preflight exam-purchase-gate"><span className="status">{MOCK_PRICE_TERM} · НЭГ ШАЛГАЛТЫН ЭРХ</span><h2>Бүх хэсгийг нэг эрхээр.</h2><p>Энэ mock шалгалтын бүх хэсэг, хадгалсан явц, тайлбартай үр дүн болон дахин өгөх боломж {MOCK_PURCHASE_DAYS} хоногийн турш багтана. Бусад шалгалтын эрх тусдаа.</p><button className="button" onClick={()=>router.push(loggedIn?"/checkout/"+slug:"/login?next="+encodeURIComponent("/checkout/"+slug))}>Эрх авах · {MOCK_PRICE_TERM} →</button>{plan?<Link className="text-link subscription-alternative" href={"/subscribe/"+plan.program}>{plan.title} багц{plan.picks?` · сард ${plan.picks} mock`:" · бүх mock"} · {plan.regularMnt&&plan.regularMnt>plan.amountMnt?<s>₮{plan.regularMnt.toLocaleString("en-US")}</s>:null} ₮{plan.amountMnt.toLocaleString("en-US")} / сар ↗</Link>:null}<p className="fine-print">Одоогоор туршилтын төлбөр ашиглаж байна. Бодит мөнгө суутгахгүй. Төлбөр төлөх үед шалгалтын цаг эхлэхгүй.</p></section>;
  const listens=program==="ielts"||program==="toefl"||program==="jlpt"||program==="hsk"||program==="topik";
  const speaks=program==="ielts"||program==="toefl";
  const ready=agreed&&(!listens||audioReady)&&(!speaks||micReady);
  // One column of numbered checks (owner 2026-11-28: the side-by-side checks were cramped in the narrow rail).
  return <section className="exam-preflight preflight-ready">
    <div className="preflight-head"><span className="status access-unlocked">{free?"✓ Үнэгүй mock":pickedUntil?"✓ Энэ сар сонгосон · "+ubMonthDay(pickedUntil)+" хүртэл":boughtUntil?"✓ Эрх нээлттэй · "+ubMonthDay(boughtUntil)+" хүртэл":"✓ Эрх нээлттэй"}</span><h2>Эхлэхээс өмнө</h2><p>Эхэлсний дараа цаг зогсохгүй; хуудсыг хаасан ч хугацаа үргэлжилнэ.</p></div>
    <ol className="preflight-steps equipment-check">
      {listens?<li data-done={audioReady?"":undefined}><h3>Чихэвч</h3><QuestionPlayer className="exam-sound-check" preload="none" tools={false} src="/api/exams/audio-check" label="Headphone sound check"/><label><input type="checkbox" checked={audioReady} onChange={e=>setAudioReady(e.target.checked)}/>Дууг тод сонсож байна</label></li>:null}
      {speaks?<li data-done={micReady?"":undefined}><h3>Микрофон</h3><p>Speaking-ийн бичлэг зөвхөн таны бүртгэлд хадгалагдана.</p><button type="button" className="button secondary" onClick={testMic} disabled={micBusy}>{micReady?"Микрофон бэлэн ✓":micBusy?"Шалгаж байна…":"Микрофон шалгах"}</button></li>:null}
      {speaks&&examiner?<li><h3>Speaking · AI шалгагч</h3><p>AI шалгагч асуултуудыг чанга уншиж, таны хариуг сонсоно. Хариуг бичвэр болгохын тулд дууг манай сервер рүү илгээх (тэндээс яриа таних үйлчилгээнд дамжиж болно) бөгөөд бичвэр нь хариулт болж хадгалагдана.</p><label><input type="checkbox" checked={withExaminer} onChange={e=>setWithExaminer(e.target.checked)}/>Speaking-ийг AI шалгагчтай өгөх</label>{withExaminer?<><p>Шалгагчаа сонгоно уу:</p><ExaminerPicker/></>:null}</li>:null}
      <li data-done={agreed?"":undefined}><h3>Дүрэм</h3><label className="exam-agreement"><input type="checkbox" checked={agreed} onChange={e=>setAgreed(e.target.checked)}/>Хэсгийн хугацаа дуусахад хариу түгжигдэж, дараагийн хэсэг автоматаар эхлэхийг ойлголоо.</label></li>
    </ol>
    <button className="button preflight-go" onClick={begin} disabled={pending||counting||!ready}>{pending&&!counting?"Нээж байна…":"Шалгалт эхлэх / үргэлжлүүлэх →"}</button>
    {error?<p className="error-message" role="alert">{error}{open?<> <Link href={open}>Нээлттэй шалгалт руу очих</Link></>:null}</p>:null}
    {counting?<StartCountdown onStart={()=>void start()} onCancel={()=>setCounting(false)} onTipClose={()=>{tipRead.current=true;}}/>:null}
  </section>;
}
