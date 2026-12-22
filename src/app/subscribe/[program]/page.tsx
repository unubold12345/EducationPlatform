import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/session";
import { getDb } from "@/lib/db";
import { mockPilotPaymentsEnabled } from "@/lib/local-pilot";
import { pricedPlan } from "@/modules/subscriptions/prices";
import { planHomeHref, SEASON_TERM, termLabel, type OrderLength } from "@/modules/subscriptions/plans";
import { SubscriptionCheckout } from "@/modules/subscriptions/checkout-client";
import { readPriceWas } from "@/modules/subscriptions/price-was";
import "../subscribe.css";
export const metadata:Metadata={title:"Багцын эрх нээх"};

const money=(value:number)=>"₮"+value.toLocaleString("en-US");
/**
 * /subscribe/<program>?term=3: one plan on sale, bought for one billing month or three (owner rule 2026-11-20), or with
 * ?term=season as its season pass while that is sold (ЭЕШ until the summer 2027 exam, owner request 2026-12-15). ?was=<amount>:
 * the price this page showed when a payment was stopped because it had changed.
 */
export default async function SubscribePage({params,searchParams}:{params:Promise<{program:string}>;searchParams:Promise<{term?:string;was?:string|string[]}>}) {
  const plan=await pricedPlan((await params).program);if(!plan)notFound();
  const {term:asked,was}=await searchParams;
  const href=(value:OrderLength):`/subscribe/${string}`=>`/subscribe/${plan.program}${value===1?"":"?term="+value}`;
  const user=await requireUser(href(asked==="3"?3:asked===SEASON_TERM&&plan.season?SEASON_TERM:1));
  const current=await getDb().subscription.findUnique({where:{userId_program:{userId:user.id,program:plan.program}}});const now=new Date();const active=Boolean(current&&current.startsAt<=now&&current.endsAt>now);
  // The season pass is offered while it is sold and adds time: not to a plan that already runs to its last day.
  const season=plan.season&&!(active&&current!.endsAt>=plan.season.endsAt)?plan.season:null;
  const months:OrderLength=asked==="3"?3:asked===SEASON_TERM&&season?SEASON_TERM:1;
  // The checkout keeps its receipt while the page is drawn again after a payment, when a bought pass is no longer offered.
  const checkoutKey=asked===SEASON_TERM&&plan.season?SEASON_TERM:months;
  const monthly=plan.terms[0];
  // What is charged now for the chosen length: a plan length, or the season pass.
  const term=months===SEASON_TERM?season!:plan.terms.find(item=>item.months===months)!;
  const date=(value:Date,long=false)=>new Intl.DateTimeFormat("mn-MN",long?{timeZone:"Asia/Ulaanbaatar",dateStyle:"long",timeStyle:"short"}:{timeZone:"Asia/Ulaanbaatar",dateStyle:"medium"}).format(value);
  const scope=plan.mockPicks?`Багцын сар бүр ${plan.mockPicks} mock сонгоно; сонгосон mock-оо тэр сардаа хэдэн ч удаа өгч, дадлага хийнэ. `:plan.program==="entrance"?"Зөвхөн ЭЕШ хөтөлбөрийн эрх. ":`Зөвхөн ${plan.shortTitle.replace(/ (Basic|Pro)$/,"")}-ийн mock, workshop; бусад шалгалт тусдаа багцтай. `;
  return <div className="container page-space checkout-page subscribe-page"><Link className="text-link subscribe-back" href="/workspace/plans">← Бүх багц</Link>
    <header className="wsp-page-head"><div><h1>{plan.title}</h1><p>{plan.tier==="pro"?"Pro багц":"Багц"} · {season?`1, 3 сар эсвэл ${season.label}.`:"1 эсвэл 3 сарын эрх."}</p></div></header>
    {current&&<div className={"subscription-current "+(active?"active":"expired")}><span className="status">{active?"ИДЭВХТЭЙ":"ХУГАЦАА ДУУССАН"}</span><p>Хүчинтэй хүртэл: <strong>{date(current.endsAt,true)}</strong></p><Link href={planHomeHref(plan.program)}>{plan.program==="entrance"?"Хөтөлбөр рүү ↗":"Шалгалт руу ↗"}</Link></div>}
    <div className="checkout-layout"><section className="checkout-summary"><span className="subject-symbol" aria-hidden="true">{plan.symbol}</span><h2>{plan.title}</h2><p>{plan.description}</p><ul className="subscription-includes">{plan.features.map(feature=><li key={feature}>✓ {feature}</li>)}</ul>
      <nav className="subscribe-terms" aria-label="Хугацаа" data-count={season?3:2}>{plan.terms.map(item=>{const save=item.months>1?Math.round((1-item.amountMnt/(monthly.amountMnt*item.months))*100):0;return <Link key={item.months} href={href(item.months)} replace scroll={false} aria-current={item.months===months?"page":undefined} data-term={item.months}>
        <strong>{termLabel(item.months)}</strong>
        <span>{item.onSale?<s>{money(item.regularMnt)}</s>:null} {money(item.amountMnt)}</span>
        <small>{item.months>1?`сард ${money(Math.round(item.amountMnt/item.months/100)*100)}${save>0?` · ${save}% хэмнэнэ`:""}`:"нэг календарь сар"}</small>
      </Link>;})}
      {season?<Link href={href(SEASON_TERM)} replace scroll={false} aria-current={months===SEASON_TERM?"page":undefined} data-term={SEASON_TERM}>
        <strong>{season.label}</strong>
        <span>{season.onSale?<s>{money(season.regularMnt)}</s>:null} {money(season.amountMnt)}</span>
        <small>{date(season.endsAt)} хүртэл · сараар авахаас {money(season.insteadMnt-season.amountMnt)} хямд</small>
      </Link>:null}</nav>
      <div className="checkout-total"><span>{months===SEASON_TERM?`${season!.label} · ${date(season!.endsAt)} хүртэл`:months===1?"Нэг календарь сар":`${months} календарь сар`}{term.onSale?<small className="plan-sale-tag"> · хямдарсан{term.saleEndsAt?" · "+date(term.saleEndsAt)+" хүртэл":""}</small>:null}</span><strong>{term.onSale?<s className="plan-was">{money(term.regularMnt)}</s>:null} {money(term.amountMnt)}</strong></div>
      <p className="fine-print">{scope}Хугацаа дууссан ч эхэлсэн оролдлогоо дуусгаж, өөрийн үр дүнг харж болно. Шинэ шалгалт эхлэхэд идэвхтэй эрх шаардлагатай.{months!==1?" AI кредит сар бүрийн эхэнд нэмэгдэнэ.":""}{months===SEASON_TERM?` Хэзээ ч авсан эрх ${date(season!.endsAt)}-нд дуусна.`:""}</p></section>
      <section className="checkout-panel"><SubscriptionCheckout key={checkoutKey} program={plan.program} months={months} until={months===SEASON_TERM?date(season!.endsAt):undefined} amountMnt={term.amountMnt} was={readPriceWas(was)} renew={active} enabled={mockPilotPaymentsEnabled()}/><Link className="checkout-cancel" href="/workspace/plans">← Цуцлах</Link></section></div></div>;
}
