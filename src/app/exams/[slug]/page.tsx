import "../briefing.css";
export const dynamic="force-dynamic";
import { getExam } from "@/modules/content/published";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ExamStage } from "@/modules/exams/types";
import { ExamStart } from "@/modules/exams/start-client";
import { getSession } from "@/lib/session";
import { briefingAccess } from "@/modules/subscriptions/briefing-access";
import { mockBriefingSummary, listeningNote } from "@/modules/exams/briefing-summary";
import { PracticeEntry } from "@/modules/exam-practice/entry";
import { JlptBriefing } from "@/modules/exams/jlpt/briefing";
import { HskBriefing } from "@/modules/exams/hsk/briefing";
import { TopikBriefing } from "@/modules/exams/topik/briefing";
import { ToeflBriefing } from "@/modules/exams/toefl/briefing";
import { EntranceBriefing } from "@/modules/exams/entrance/briefing";
import { speakingLabEnabled } from "@/lib/local-pilot";

export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{return{title:(await getExam((await params).slug))?.title??"Шалгалт олдсонгүй"};}

function stageDetail(stage: ExamStage) {
  if (stage.kind === "break") return "Асуултгүй завсарлага";
  if (stage.kind === "preparation") return "Бэлтгэлийн минут";
  if (stage.kind === "writing") return stage.questions.length + " даалгавар";
  if (stage.kind === "speaking") return stage.questions.length + " асуулт";
  if (stage.id === "ielts-listening-check") return stage.questions.length + " хариултаа шалгах";
  return (stage.variants ? stage.variants.lower.length : stage.questions.length) + " асуулт";
}

export default async function ExamPage({params}:{params:Promise<{slug:string}>}){
  const exam=await getExam((await params).slug);if(!exam)notFound();
  const session=await getSession();
  // Free, bought, a plan, or this Гадаад хэл plan month's pick; the API checks the same rules again on every request.
  const gate=await briefingAccess(session?.user.id??null,exam.slug,exam.program);
  const {hasAccess,activeAttemptId}=gate;
  if(exam.program==="jlpt")return <JlptBriefing exam={exam} gate={gate} loggedIn={Boolean(session)}/>;
  if(exam.program==="hsk")return <HskBriefing exam={exam} gate={gate} loggedIn={Boolean(session)}/>;
  if(exam.program==="topik")return <TopikBriefing exam={exam} gate={gate} loggedIn={Boolean(session)}/>;
  if(exam.program==="toefl")return <ToeflBriefing exam={exam} gate={gate} loggedIn={Boolean(session)}/>;
  if(exam.program==="entrance")return <EntranceBriefing exam={exam} hasAccess={hasAccess} practice={gate.practice} free={gate.free} loggedIn={Boolean(session)} activeAttemptId={activeAttemptId}/>;
  const summary=mockBriefingSummary(exam);
  const sat=exam.program==="sat";
  const collection=sat?{href:"/exams/sat",title:"Digital SAT"}:{href:"/exams/ielts",title:"IELTS Academic"};

  return <div className="container page-space exam-detail exam-briefing-page">
    <div className="briefing-breadcrumb" role="navigation" aria-label="Шалгалтын зам">
      <Link className="text-link" href="/exams">← Бүх шалгалт</Link>
      <span aria-hidden="true">/</span>
      <Link className="text-link" href={collection.href}>{collection.title}</Link>
    </div>

    <div className="exam-briefing-layout">
      <div className={"exam-briefing-copy " + exam.program}>
        <p className="eyebrow">{summary.eyebrow}</p>
        <h1>{exam.title}</h1>
        <p>{exam.description}</p>
        <ul className="briefing-chips" aria-label="Шалгалтын товч">{summary.chips.map(chip => <li key={chip}>{chip}</li>)}</ul>
      </div>

      <aside className="exam-briefing-rail" aria-label="Шалгалтын товч ба эхлэх">
        <div className="briefing-facts">
          <div className="briefing-facts-head"><span className="eyebrow">ШАЛГАЛТЫН ТОВЧ</span><span className={hasAccess ? "status access-unlocked" : "status"}>{hasAccess ? "✓ Эрх нээлттэй" : "Эрх шаардлагатай"}</span></div>
          <dl>{summary.facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>
          <p className="briefing-price">{summary.priceNote}</p>
          {activeAttemptId ? <Link className="briefing-resume" href={"/exams/attempts/" + activeAttemptId}>Нээлттэй оролдлого · үргэлжлүүлэх <span aria-hidden="true">→</span></Link> : null}
        </div>
        <div className="briefing-start"><ExamStart slug={exam.slug} program={exam.program} hasAccess={hasAccess} loggedIn={Boolean(session)} examiner={exam.program==="ielts"&&speakingLabEnabled()} free={gate.free} pick={gate.pick} plan={gate.plan} pickedUntil={gate.pickedUntil} boughtUntil={gate.boughtUntil} resume={Boolean(activeAttemptId)}/><PracticeEntry slug={exam.slug} hasAccess={gate.practice} locked={gate.locked}/></div>
      </aside>

      <section className="briefing-section exam-stages" aria-labelledby="exam-stages-heading">
        <div className="briefing-section-head"><span aria-hidden="true">01</span><div><p className="eyebrow">ДАРААЛАЛ БА ХУГАЦАА</p><h2 id="exam-stages-heading">Хэсэг ба хугацаа</h2></div></div>
        <ol className="exam-stage-plan briefing-timeline">{exam.stages.map((stage, index) => <li key={stage.id} data-kind={stage.kind}>
          <span className="timeline-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <div><strong>{stage.title}</strong><p>{stageDetail(stage)}{listeningNote(exam,stage)?` · ${listeningNote(exam,stage)}`:""}</p></div>
          <span className="timeline-duration">{stage.seconds / 60} мин</span>
        </li>)}</ol>
      </section>
    </div>

    <section className="briefing-section exam-rules" aria-labelledby="exam-rules-heading">
        <div className="briefing-section-head"><span aria-hidden="true">02</span><div><p className="eyebrow">ЭХЛЭХЭЭС ӨМНӨ</p><h2 id="exam-rules-heading">Шалгалтын горим</h2></div></div>
        <div className="briefing-rule-grid">
          <div><h3>Цаг ба хадгалалт</h3><ul><li>Цаг серверт хадгалагдана. Refresh хийсэн ч дахин эхлэхгүй.</li><li>Хариу автоматаар хадгалагдана. Цаг дуусахад эцэслэгдэнэ.</li><li>Нээлттэй оролдлого байвал үргэлжилнэ.</li></ul></div>
          <div><h3>Хэсгийн дүрэм</h3><ul><li>Одоогийн хэсэгт буцаж, хариугаа засаж болно. Дууссан хэсэг рүү буцахгүй.</li><li>Стандарт хугацаа дуусахаас өмнө хэсэг алгасах боломжгүй. Шалгалтыг хүссэн үедээ зогсоож болох ч зогсоосон оролдлогын хариу, оноо хадгалагдахгүй.</li><li>Хариулаагүй асуулт байж болно.</li>{sat ? <li>Math-ийн турш тооны машин, томьёоны лавлах болон Desmos нээлттэй.</li> : <li>Listening бичлэг нэг удаа тоглоно. Speaking нь микрофонтой, {exam.stages.filter(stage=>stage.kind==="speaking"||stage.kind==="preparation").reduce((sum,stage)=>sum+stage.seconds,0)/60} минутын simulation{speakingLabEnabled()?"; AI шалгагчтай ярилцаж өгч болно":""}.</li>}</ul></div>
          <div><h3>Үр дүн</h3><ul>{sat ? <><li>SAT raw оноо; 1600 хөрвүүлэлтгүй.</li><li>Албан ёсны College Board оноо биш.</li></> : <><li>Listening, Reading-ийн зөв хариултын тоо.</li><li>Writing, Speaking-ийг шалгалтын дараа AI үнэлж band өгнө.</li></>}<li>Эцсийн дүн таны бүртгэлд хадгалагдана.</li></ul></div>
        </div>    </section>

    <details className="briefing-notes">
      <summary>Бүтцийн эх сурвалж</summary>
      <div className="briefing-sources">{exam.sources.map(source => <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">{source.label} ↗</a>)}</div>
    </details>
  </div>;
}
