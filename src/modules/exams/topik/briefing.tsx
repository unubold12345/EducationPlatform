import Link from 'next/link';
import { listeningNote } from "../briefing-summary";
import type { ExamDefinition } from '../types';
import { ExamStart } from '../start-client';
import type { BriefingAccess } from '@/modules/subscriptions/briefing-access';
import { PracticeEntry } from '@/modules/exam-practice/entry';
import { MOCK_PRICE_TERM } from '../pricing';
import { topikLevel, topikMocks, topikName } from './catalog';
import './topik.css';

export function TopikBriefing({exam,gate,loggedIn}:{exam:ExamDefinition;gate:BriefingAccess;loggedIn:boolean}){
 const level=topikLevel(exam.slug);
 const minutes=exam.stages.reduce((sum,stage)=>sum+stage.seconds,0)/60;
 const count=exam.stages.reduce((sum,stage)=>sum+stage.questions.length,0);
 // The hub card shows three lines of the topic list; the whole list is here.
 const topics=topikMocks.find(mock=>mock.slug===exam.slug)?.topics;
 return <div className="container page-space topik-hub">
  <Link className="text-link" href="/exams/topik">← TOPIK</Link>
  <header className="topik-hub-head"><p className="eyebrow" lang="ko">한국어능력시험 · {topikName(level)} · бүтэн mock</p><h1>{exam.title}</h1><p>{exam.description}. Албан PBT шалгалтын хэсэг, хугацаа, заавар, асуултын дараалал, оноогоор.</p>{topics?<p><strong>Сэдвүүд:</strong> {topics}</p>:null}</header>
  <div className="exam-briefing-layout"><section><h2>Хэсэг ба хугацаа</h2><ol className="exam-stage-plan">{exam.stages.map(stage=><li key={stage.id}><div><strong>{stage.title}</strong>{listeningNote(exam,stage)?<p>{listeningNote(exam,stage)}</p>:null}</div><span>{stage.questions.length} асуулт · {stage.seconds/60} мин</span></li>)}</ol>
  </section><aside className="exam-start-rail"><p className="exam-start-facts">{count} асуулт · {minutes} минут · {gate.free?'Үнэгүй':MOCK_PRICE_TERM}</p>{gate.activeAttemptId?<Link className="button" href={'/exams/attempts/'+gate.activeAttemptId}>Нээлттэй шалгалтаа үргэлжлүүлэх →</Link>:null}<ExamStart slug={exam.slug} program="topik" hasAccess={gate.hasAccess} loggedIn={loggedIn} free={gate.free} pick={gate.pick} plan={gate.plan} pickedUntil={gate.pickedUntil} resume={Boolean(gate.activeAttemptId)}/><PracticeEntry slug={exam.slug} hasAccess={gate.practice} locked={gate.locked}/></aside></div>
  <section><h2>Эхлэхээс өмнө</h2><ul><li>Хэсэг дуусахаас өмнө цаг алгасах, дууссан хэсэг рүү буцах боломжгүй. Шалгалтыг хүссэн үедээ зогсоож болох ч зогсоосон оролдлогын хариу, оноо хадгалагдахгүй.{level===2?' Албан шалгалтын 1-р цагийн адил сонсох, бичих хэсэг дараалан, дараа нь унших.':' Сонсох дуусмагц унших хэсэг эхэлнэ.'}</li><li>Хариу автоматаар хадгалагдана. Нээлттэй шалгалтын үеэр дадлага, AI туслах хаалттай.</li><li>{level===2?'Сонсох, унших хэсгийг асуултын оноогоор автоматаар бодно. Бичих хэсгийг дууссаны дараа жишиг хариу, шалгуураар өөрөө үнэлж, AI-тай задлаж болно.':'Асуулт бүрийн албан оноогоор (2, 3, 4) бодно.'} Албан TOPIK оноо, түвшин биш.</li></ul></section>
  <details><summary>Бүтцийн эх сурвалж</summary>{exam.sources.map(source=><p key={source.url}><a className="text-link" href={source.url} target="_blank" rel="noopener noreferrer">{source.label} ↗</a></p>)}</details>
 </div>;
}
