"use client";
import { useRef,useState,useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { formatBillingDate, planHomeHref } from "./plans";
import { changedPriceHref, clearPriceWas, postPayment, PriceChangedNotice } from "./payment-post";
type Order={id:string;periodEnd:string;amountMnt:number;status:string};
/** What was bought is kept with the receipt: the page is drawn again after a payment and may offer another length by then. */
type Receipt=Order&{months:1|3|"season";until?:string};
/**
 * Simulated payment for one plan length; the server prices the order and adds `months` billing months. "season" is the
 * plan's season pass: the server ends it on the pass's fixed day, shown here as `until` (already formatted). `amountMnt` is
 * the price on the pay button; it goes with both requests, and when the server's price is another one nothing is paid and the
 * page is drawn again with the new price (`was`: the one it showed before).
 */
export function SubscriptionCheckout({program,months=1,until,amountMnt,was,renew,enabled}:{program:string;months?:1|3|"season";until?:string;amountMnt:number;was?:number;renew:boolean;enabled:boolean}) {
  const router=useRouter();const orderId=useRef<string|null>(null);const busy=useRef(false);
  const [pending,setPending]=useState(false),[error,setError]=useState(""),[receipt,setReceipt]=useState<Receipt|null>(null);
  const [moving,startMove]=useTransition();
  const back="/subscribe/"+program+(months===1?"":"?term="+months);
  const length=months===1?"сар":months+" сар",season=months==="season";
  async function pay(decision:"success"|"decline") {
    if(busy.current)return;busy.current=true;setPending(true);setError("");
    try {
      let reply=orderId.current?null:await postPayment<Order>("/api/subscriptions/orders",{program,...(months===1?{}:{months}),shownMnt:amountMnt});
      if(!reply||reply.kind==="ok") {
        if(reply)orderId.current=reply.data.id;
        reply=await postPayment<Order>("/api/subscriptions/orders/"+orderId.current+"/confirm",{decision,shownMnt:amountMnt});
      }
      if(reply.kind==="login"){router.push("/login?next="+encodeURIComponent(back));return;}
      // A refused order was not paid, so the next press starts from a fresh one.
      if(reply.kind!=="ok")orderId.current=null;
      if(reply.kind==="price"){startMove(()=>router.replace(changedPriceHref(back,amountMnt),{scroll:false}));return;}
      if(reply.kind==="refused"){setError(reply.message);return;}
      const result=reply.data;
      if(result.status==="PAID"){setReceipt({...result,months,until});clearPriceWas(back,was);router.refresh();}
      else setError("Туршилтын төлбөр амжилтгүй. Багцын эрх өөрчлөгдөөгүй. Дахин оролдож болно.");
    }catch{setError("Баталгаажуулж чадсангүй. Дахин оролдоход энэ захиалгыг шалгана, давхар сар нэмэхгүй.");}
    finally{busy.current=false;setPending(false);}
  }
  if(receipt)return <div className="subscription-receipt"><span className="success-seal" aria-hidden="true">✓</span><h2>{receipt.months==="season"?`${receipt.until} хүртэлх эрх нээгдлээ.`:receipt.months===1?"Сарын эрх нээгдлээ.":`${receipt.months} сарын эрх нээгдлээ.`}</h2><p>Туршилтын төлбөр баталгаажлаа. Бодит мөнгө суутгаагүй.</p><dl><div><dt>Төлбөр</dt><dd>₮{receipt.amountMnt.toLocaleString("en-US")}</dd></div><div><dt>Хүчинтэй хүртэл</dt><dd>{formatBillingDate(receipt.periodEnd)}</dd></div><div><dt>Захиалга</dt><dd>{receipt.id}</dd></div></dl><Link className="button" href={planHomeHref(program)}>Бэлтгэлээ эхлэх →</Link><Link className="text-link" href="/workspace/profile">Миний багцууд ↗</Link>{receipt.months==="season"?null:<button className="text-link renew-again" onClick={()=>{orderId.current=null;setReceipt(null);router.refresh();}}>{receipt.months===1?"Дахин нэг сар сунгах":`Дахин ${receipt.months} сар сунгах`}</button>}</div>;
  return <div className="subscription-payment"><div className="mock-payment-notice"><span className="status">ТУРШИЛТЫН ТӨЛБӨР</span><h2>Бодит мөнгө суутгахгүй.</h2><p>Карт, банкны мэдээлэл шаардахгүй. Нэг удаагийн баталгаажуулалтаар {season?`${until} хүртэлх эрх`:months===1?"нэг календарь сар":`${months} календарь сар`} нээгдэнэ. Автоматаар сунгах, мөнгө суутгахгүй.</p></div><p className="subscription-renew-note">{season?(renew?`Одоогийн эрх тань ${until} хүртэл сунгагдана.`:`Баталгаажуулсан мөчөөс ${until} хүртэл хүчинтэй.`):renew?`Үлдсэн хугацаагаа алдахгүй. Одоогийн дуусах өдрөөс ${length} нэмэгдэнэ.`:`Баталгаажуулсан мөчөөс ${length}ын хугацаа эхэлнэ.`}</p>{error?<p className="error-message" role="alert">{error}</p>:<PriceChangedNotice was={was} now={amountMnt}/>}<button className="button checkout-pay" disabled={pending||moving||!enabled} onClick={()=>pay("success")}>{pending?"Баталгаажуулж байна…":`${season?(renew?`${until} хүртэл сунгах`:`${until} хүртэл эрх нээх`):renew?`${months===1?"Нэг":months} сар сунгах`:`${months===1?"Сарын":`${months} сарын`} эрх нээх`} · ₮${amountMnt.toLocaleString("en-US")}`}</button><button className="text-link checkout-decline" disabled={pending||moving||!enabled} onClick={()=>pay("decline")}>Амжилтгүй төлбөр турших</button>{!enabled&&<p className="error-message">Туршилтын төлбөр идэвхгүй байна.</p>}</div>;
}
