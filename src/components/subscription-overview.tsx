import Link from "next/link";
import { getDb } from "@/lib/db";
import { findAnyPlan, findSubscriptionPlan, planHomeHref } from "@/modules/subscriptions/plans";

// The plan rows inside the profile's "Багц ба эрх" card (the card and its heading belong to the page), active plans first.
export async function SubscriptionOverview({userId}:{userId:string}) {
  const rows=await getDb().subscription.findMany({where:{userId},orderBy:{createdAt:"asc"}});const now=new Date();
  const date=new Intl.DateTimeFormat("mn-MN",{timeZone:"Asia/Ulaanbaatar",dateStyle:"medium"});
  const isActive=(row:{startsAt:Date;endsAt:Date})=>row.startsAt<=now&&row.endsAt>now;
  const ordered=[...rows].sort((a,b)=>Number(isActive(b))-Number(isActive(a)));
  return <div className="subscription-overview">
    {ordered.length?<div className="profile-rows">{ordered.map(row=>{const plan=findAnyPlan(row.program);const onSale=Boolean(findSubscriptionPlan(row.program));const active=isActive(row);return <article className={"subscription-row profile-row profile-plan "+(active?"is-active":"is-expired")} key={row.id}>
      <div><div className="profile-plan-head"><h3>{plan?.title??row.program}</h3><span className={"ws-pill "+(active?"ok":"")}>{active?"Идэвхтэй":"Дууссан"}</span></div><p>{date.format(row.endsAt)} хүртэл</p></div>
      {/* Retired plans (IELTS, SAT, Гадаад хэл) cannot be renewed; the plans page offers the plans that replace them. */}
      <div className="profile-plan-actions"><Link className="text-link" href={planHomeHref(row.program)}>Нээх</Link><Link className="text-link" href={onSale?"/subscribe/"+row.program:"/workspace/plans"}>{onSale?"Сунгах":"Шинэ багц сонгох"}</Link></div>
    </article>})}</div>:<div className="profile-empty"><p>Идэвхтэй багц байхгүй байна.</p><Link className="text-link" href="/workspace/plans">Багц сонгох</Link></div>}
  </div>;
}
