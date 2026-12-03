import Link from 'next/link';
import { listeningNote } from "../briefing-summary";
import type { ExamDefinition } from '../types';
import { ExamStart } from '../start-client';
import type { BriefingAccess } from '@/modules/subscriptions/briefing-access';
import { PracticeEntry } from '@/modules/exam-practice/entry';
import { MOCK_PRICE_TERM } from '../pricing';
import { hskLevel } from './catalog';
import './hsk.css';
export function HskBriefing({exam,gate,loggedIn}:{exam:ExamDefinition;gate:BriefingAccess;loggedIn:boolean}){
 const minutes=exam.stages.reduce((sum,stage)=>sum+stage.seconds,0)/60;
 // Each section is out of 100, so an item's worth depends on the section's length (HSK 3.0 HSK 2: 25 / 25 / 10).
 const perItem=[...new Set(exam.stages.map(stage=>Number((100/Math.max(1,stage.questions.length)).toFixed(2))))].join(' / ');
 const level=hskLevel(exam.slug);
 return <div className="container page-space hsk-hub">
  <Link className="text-link" href={'/exams/hsk?level='+level}>← HSK {level}</Link>
  <header className="hsk-hub-head"><p className="eyebrow">汉语水平考试 · HSK {level} · {gate.free?'үнэгүй хагас mock':'бүтэн mock'}</p><h1>{exam.title}</h1><p>{exam.description}. {exam.stages.map(stage=>(stage.title.split(' · ')[1]??stage.title).toLowerCase()).join(' → ')}. Албан бүтцээр бэлдэж, алдсан хэсгээ цаггүй горимд давтана уу.</p></header>
  {/* Review finding 20 (2026-12-03): the free paper predates the HSK 3.0 forms beside it. */}
  {gate.free?<p className="notice hsk-format-note" role="note">Энэ үнэгүй хагас mock нь хуучин HSK 2.0 хэлбэрээр (зураг тааруулах даалгавар) бэлтгэгдсэн. Төлбөртэй mock-ууд HSK 3.0-ийн шинэ бүтэцтэй; HSK 3.0 олон улсад 2026 оны 12-р сарын 13-нд нэвтэрнэ.</p>:null}
  <div className="exam-briefing-layout"><section><h2>Хэсэг ба хугацаа</h2><ol className="exam-stage-plan">{exam.stages.map(stage=><li key={stage.id}><div><strong>{stage.title}</strong>{listeningNote(exam,stage)?<p>{listeningNote(exam,stage)}</p>:null}</div><span>{stage.questions.length} асуулт · {stage.seconds/60} мин</span></li>)}</ol>
  </section><aside className="exam-start-rail"><p className="exam-start-facts">{exam.points} асуулт · {minutes} минут · {gate.free?'Үнэгүй':MOCK_PRICE_TERM}</p>{gate.activeAttemptId?<Link className="button" href={'/exams/attempts/'+gate.activeAttemptId}>Нээлттэй шалгалтаа үргэлжлүүлэх →</Link>:null}<ExamStart slug={exam.slug} program="hsk" hasAccess={gate.hasAccess} loggedIn={loggedIn} free={gate.free} pick={gate.pick} plan={gate.plan} pickedUntil={gate.pickedUntil}/><PracticeEntry slug={exam.slug} hasAccess={gate.practice} locked={gate.locked}/></aside></div>
  <section><h2>Эхлэхээс өмнө</h2><ul><li>Хэсэг дуусахаас өмнө цаг алгасах, дууссан хэсэг рүү буцах боломжгүй. Шалгалтыг хүссэн үедээ зогсоож болох ч зогсоосон оролдлогын хариу, оноо хадгалагдахгүй.</li><li>Хариу автоматаар хадгалагдана. Нээлттэй шалгалтын үеэр дадлага, AI туслах хаалттай.</li><li>Зөв хариултын тоо ({exam.points}-аас), хэсэг бүрийн 100 онооны дадлагын хөрвүүлэлт (зөв × {perItem}). Албан HSK оноо, тэнцсэн эсэх биш.</li></ul></section>
  <details><summary>Бүтцийн эх сурвалж</summary>{exam.sources.map(source=><p key={source.url}><a className="text-link" href={source.url} target="_blank" rel="noopener noreferrer">{source.label} ↗</a></p>)}</details>
 </div>;
}
