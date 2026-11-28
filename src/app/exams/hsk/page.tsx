import type { Metadata } from 'next';
import Link from 'next/link';
import { getSession } from '@/lib/session';
import { getDb } from '@/lib/db';
import { hskMocks, hskSlugs } from '@/modules/exams/hsk/catalog';
import { freeMocksOf } from '@/modules/exams/free/catalog';
import { FreeMockTile } from '@/modules/exams/free/tile';
import { MOCK_PRICE_LABEL } from '@/modules/exams/pricing';
import { hubAccess, hubCardLabel } from '@/modules/subscriptions/mock-access';
import '@/modules/exams/hsk/hsk.css';
export const dynamic='force-dynamic';
export const metadata:Metadata={title:'HSK 1–2 · Хятад хэл'};
export default async function HskHub({searchParams}:{searchParams:Promise<{level?:string}>}){
 // One level per tab, as the JLPT hub splits N5 and N4 (owner 2026-11-28).
 const level=(await searchParams).level==='2'?2:1;
 const session=await getSession();
 const userId=session?.user.id;
 const [practice,attempts]=userId?await Promise.all([
  getDb().practiceSession.findMany({where:{userId,slug:{in:hskSlugs()}},select:{slug:true,results:true}}),
  getDb().mockAttempt.findMany({where:{userId,slug:{in:hskSlugs()},status:'IN_PROGRESS'},select:{id:true,slug:true}}),
 ]):[[],[]];
 // Bought, a plan, or this Гадаад хэл month's pick; the briefing and the API decide again.
 const access=await hubAccess(userId,hskSlugs(),'hsk');
 const free=freeMocksOf('hsk').find(mock=>mock.slug.startsWith('hsk'+level+'-'));
 return <div className="container page-space hsk-hub">
  <Link className="text-link" href="/exams">← Бүх шалгалт</Link>
  <header className="hsk-hub-head"><p className="eyebrow">汉语水平考试 · ХЯТАД ХЭЛ</p><h1>HSK 1–2</h1></header>
  <nav className="hsk-levels" aria-label="HSK түвшин">{([1,2] as const).map(value=><Link key={value} aria-current={level===value?'page':undefined} href={'/exams/hsk?level='+value}>HSK {value}</Link>)}</nav>
  {free?<FreeMockTile mock={free}/>:null}
  <section className="hsk-cards" aria-label={'HSK '+level+' mocks'}>{hskMocks.filter(mock=>mock.level===level).map(mock=>{
   const owned=access.practice(mock.slug),active=attempts.find(a=>a.slug===mock.slug);
   const results=practice.find(p=>p.slug===mock.slug)?.results;
   const checked=results&&typeof results==='object'?Object.keys(results).filter(id=>id.startsWith(`hsk${mock.level}-0${mock.number}-`)).length:0;
   return <article className="hsk-card" key={mock.slug}><span className="eyebrow">HSK {mock.level} · Mock 0{mock.number}</span><h2 lang="zh-CN">{mock.titleZh}</h2><p className="hsk-card-pinyin" lang="zh-Latn-pinyin">{mock.titlePinyin}</p><p>{mock.theme}</p><dl><div><dt>Асуулт</dt><dd>{mock.questions}</dd></div><div><dt>Хугацаа</dt><dd>{mock.minutes} мин</dd></div><div><dt>Сонсох</dt><dd>Хятад audio</dd></div><div><dt>Эрх</dt><dd>{hubCardLabel(access.state(mock.slug),MOCK_PRICE_LABEL)}</dd></div></dl>
    {checked>0?<div><progress max={mock.questions} value={checked} aria-label="Дадлагын явц"/><p>{checked}/{mock.questions} шалгасан</p></div>:null}
    <Link className="button" href={active?'/exams/attempts/'+active.id:'/exams/'+mock.slug}>{active?'Шалгалтаа үргэлжлүүлэх':'Танилцах / эхлэх'} →</Link>
    {owned?<Link className="text-link" href={'/exams/'+mock.slug+'/practice'}>{checked?'Дадлагаа үргэлжлүүлэх':'Цаггүй дадлага'} →</Link>:null}
   </article>;
  })}</section>
 </div>;
}
