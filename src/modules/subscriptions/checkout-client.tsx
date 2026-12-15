"use client";
import { useRef,useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { formatBillingDate, planHomeHref } from "./plans";
type Receipt={id:string;periodEnd:string;amountMnt:number;status:string};
/**
 * Simulated payment for one plan length; the server prices the order and adds `months` billing months. "season" is the
 * plan's season pass: the server ends it on the pass's fixed day, shown here as `until` (already formatted).
 */
export function SubscriptionCheckout({program,months=1,until,amountMnt,renew,enabled}:{program:string;months?:1|3|"season";until?:string;amountMnt:number;renew:boolean;enabled:boolean}) {
  const router=useRouter();const orderId=useRef<string|null>(null);const busy=useRef(false);
  const [pending,setPending]=useState(false),[error,setError]=useState(""),[receipt,setReceipt]=useState<Receipt|null>(null);
  const back="/subscribe/"+program+(months===1?"":"?term="+months);
  const length=months===1?"сар":months+" сар",season=months==="season";
  async function pay(decision:"success"|"decline") {
    if(busy.current)return;busy.current=true;setPending(true);setError("");
    try {
      if(!orderId.current) {
        const response=await fetch("/api/subscriptions/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(months===1?{program}:{program,months}),signal:AbortSignal.timeout(15000)});
        if(response.status===401){router.push("/login?next="+encodeURIComponent(back));return;}
        if(!response.ok)throw Error("order");orderId.current=(await response.json()).id;
      }
      const response=await fetch("/api/subscriptions/orders/"+orderId.current+"/confirm",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({decision}),signal:AbortSignal.timeout(15000)});
      if(response.status===401){router.push("/login?next="+encodeURIComponent(back));return;}
      if(!response.ok)throw Error("payment");const result=await response.json();
      if(result.status==="PAID"){setReceipt(result);router.refresh();}
      else setError("Туршилтын төлбөр амжилтгүй. Багцын эрх өөрчлөгдөөгүй. Дахин оролдож болно.");
    }catch{setError("Баталгаажуулж чадсангүй. Дахин оролдоход энэ захиалгыг шалгана, давхар сар нэмэхгүй.");}
    finally{busy.current=false;setPending(false);}
  }
  if(receipt)return <div className="subscription-receipt"><span className="success-seal" aria-hidden="true">✓</span><h2>{season?`${until} хүртэлх эрх нээгдлээ.`:months===1?"Сарын эрх нээгдлээ.":`${months} сарын эрх нээгдлээ.`}</h2><p>Туршилтын төлбөр баталгаажлаа. Бодит мөнгө суутгаагүй.</p><dl><div><dt>Төлбөр</dt><dd>₮{receipt.amountMnt.toLocaleString("en-US")}</dd></div><div><dt>Хүчинтэй хүртэл</dt><dd>{formatBillingDate(receipt.periodEnd)}</dd></div><div><dt>Захиалга</dt><dd>{receipt.id}</dd></div></dl><Link className="button" href={planHomeHref(program)}>Бэлтгэлээ эхлэх →</Link><Link className="text-link" href="/workspace/profile">Миний багцууд ↗</Link>{season?null:<button className="text-link renew-again" onClick={()=>{orderId.current=null;setReceipt(null);router.refresh();}}>{months===1?"Дахин нэг сар сунгах":`Дахин ${months} сар сунгах`}</button>}</div>;
  return <div className="subscription-payment"><div className="mock-payment-notice"><span className="status">ТУРШИЛТЫН ТӨЛБӨР</span><h2>Бодит мөнгө суутгахгүй.</h2><p>Карт, банкны мэдээлэл шаардахгүй. Нэг удаагийн баталгаажуулалтаар {season?`${until} хүртэлх эрх`:months===1?"нэг календарь сар":`${months} календарь сар`} нээгдэнэ. Автоматаар сунгах, мөнгө суутгахгүй.</p></div><p className="subscription-renew-note">{season?(renew?`Одоогийн эрх тань ${until} хүртэл сунгагдана.`:`Баталгаажуулсан мөчөөс ${until} хүртэл хүчинтэй.`):renew?`Үлдсэн хугацаагаа алдахгүй. Одоогийн дуусах өдрөөс ${length} нэмэгдэнэ.`:`Баталгаажуулсан мөчөөс ${length}ын хугацаа эхэлнэ.`}</p>{error&&<p className="error-message" role="alert">{error}</p>}<button className="button checkout-pay" disabled={pending||!enabled} onClick={()=>pay("success")}>{pending?"Баталгаажуулж байна…":`${season?(renew?`${until} хүртэл сунгах`:`${until} хүртэл эрх нээх`):renew?`${months===1?"Нэг":months} сар сунгах`:`${months===1?"Сарын":`${months} сарын`} эрх нээх`} · ₮${amountMnt.toLocaleString("en-US")}`}</button><button className="text-link checkout-decline" disabled={pending||!enabled} onClick={()=>pay("decline")}>Амжилтгүй төлбөр турших</button>{!enabled&&<p className="error-message">Туршилтын төлбөр идэвхгүй байна.</p>}</div>;
}
