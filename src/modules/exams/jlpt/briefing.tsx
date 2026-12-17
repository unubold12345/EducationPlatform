import Link from 'next/link';
import { listeningNote } from "../briefing-summary";
import type { ExamDefinition } from '../types';
import { ExamStart } from '../start-client';
import type { BriefingAccess } from '@/modules/subscriptions/briefing-access';
import { PracticeEntry } from '@/modules/exam-practice/entry';
import { MOCK_PRICE_TERM } from '../pricing';
import './jlpt.css';
export function JlptBriefing({exam,gate,loggedIn}:{exam:ExamDefinition;gate:BriefingAccess;loggedIn:boolean}){
 const level=exam.slug.includes('-n4-')?'N4':'N5';
 return <div className="container page-space jlpt-hub">
  <Link className="text-link" href={'/exams/jlpt?level='+level}>← JLPT {level}</Link>
  <header className="jlpt-hub-head"><p className="eyebrow">日本語 · {level} · {gate.free?'үнэгүй хагас mock':'бүтэн mock'}</p><h1>{exam.title}</h1><p>Үгийн сан → хэлзүй, унших → сонсох. Албан бүтцээр бэлдэж, алдсан чадвараа цаггүй горимд давтана уу.</p></header>
  <div className="exam-briefing-layout"><section><h2>Хэсэг ба хугацаа</h2><ol className="exam-stage-plan">{exam.stages.map(stage=><li key={stage.id}><div><strong>{stage.title}</strong>{listeningNote(exam,stage)?<p>{listeningNote(exam,stage)}</p>:null}</div><span>{stage.questions.length} асуулт · {stage.seconds/60} мин</span></li>)}</ol>
  </section><aside className="exam-start-rail"><p className="exam-start-facts">{exam.points} асуулт · {exam.stages.reduce((sum,stage)=>sum+stage.seconds,0)/60} минут · {gate.free?'Үнэгүй':MOCK_PRICE_TERM}</p>{gate.activeAttemptId?<Link className="button" href={'/exams/attempts/'+gate.activeAttemptId}>Нээлттэй шалгалтаа үргэлжлүүлэх →</Link>:null}<ExamStart slug={exam.slug} program="jlpt" hasAccess={gate.hasAccess} loggedIn={loggedIn} free={gate.free} pick={gate.pick} plan={gate.plan} pickedUntil={gate.pickedUntil} resume={Boolean(gate.activeAttemptId)}/><PracticeEntry slug={exam.slug} hasAccess={gate.practice} locked={gate.locked}/></aside></div>
  <section><h2>Эхлэхээс өмнө</h2><ul><li>Хэсэг дуусахаас өмнө цаг алгасах, дууссан хэсэг рүү буцах боломжгүй. Шалгалтыг хүссэн үедээ зогсоож болох ч зогсоосон оролдлогын хариу, оноо хадгалагдахгүй.</li><li>Хариу автоматаар хадгалагдана. Нээлттэй шалгалтын үеэр дадлага, AI туслах хаалттай.</li><li>Raw оноо, чадвар бүрийн зөв хариултыг харуулна. Албан JLPT оноо, pass/fail биш.</li></ul></section>
  <details><summary>Бүтцийн эх сурвалж</summary>{exam.sources.map(source=><p key={source.url}><a className="text-link" href={source.url} target="_blank" rel="noopener noreferrer">{source.label} ↗</a></p>)}</details>
 </div>;
}
