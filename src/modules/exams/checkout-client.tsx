"use client";
import { useRef,useState,useTransition } from "react";
import { useRouter } from "next/navigation";
import { MOCK_PURCHASE_DAYS } from "./pricing";
import { changedPriceHref, clearPriceWas, postPayment, PriceChangedNotice } from "@/modules/subscriptions/payment-post";

/** `amountMnt` is the price on the pay button; when the server's price is another one nothing is paid and the page is drawn again with it (`was`: the one it showed before). */
export function MockCheckout({slug,amountMnt,was,declined=false,enabled}:{slug:string;amountMnt:number;was?:number;declined?:boolean;enabled:boolean}) {
  const router=useRouter(); const busy=useRef(false);
  const [pending,setPending]=useState(false),[error,setError]=useState(""),[failed,setFailed]=useState(declined&&(was===undefined||was===amountMnt));
  const [moving,startMove]=useTransition();
  async function pay(decision:"success"|"decline") {
    if (busy.current) return; busy.current=true; setPending(true); setError("");
    try {
      let reply=await postPayment<{id:string;status:string}>("/api/mock-payments",{slug,shownMnt:amountMnt});
      if(reply.kind==="ok")reply=await postPayment("/api/mock-payments/"+reply.data.id+"/confirm",{decision,shownMnt:amountMnt});
      if(reply.kind==="login"){router.push("/login?next="+encodeURIComponent("/checkout/"+slug));return;}
      if(reply.kind==="price"){setFailed(false);startMove(()=>router.replace(changedPriceHref("/checkout/"+slug,amountMnt),{scroll:false}));return;}
      if(reply.kind==="refused"){setError(reply.message);return;}
      if(reply.data.status==="PAID"){setFailed(false);clearPriceWas("/checkout/"+slug,was);router.refresh();}
      else {setFailed(true);}
    } catch {setError("Төлбөр баталгаажсангүй. Холболтоо шалгаад дахин оролдоно уу. Давхар эрх үүсэхгүй.");}
    finally{busy.current=false;setPending(false);}
  }
  return <div className="mock-checkout-actions">
    <div className="mock-payment-notice"><span className="status">ТУРШИЛТЫН ТӨЛБӨР</span><h2>Бодит мөнгө суутгахгүй.</h2><p>Энэ нь төлбөрийн туршилтын загвар. Картын мэдээлэл, банкны шилжүүлэг шаардлагагүй. Баталгаажуулснаар зөвхөн энэ mock шалгалтын эрх нээгдэнэ.</p></div>
    {!failed && !error && <PriceChangedNotice was={was} now={amountMnt}/>}
    {failed && <p className="error-message" role="alert">Туршилтын төлбөр амжилтгүй. Эрх нээгдээгүй. Дахин оролдож болно.</p>}
    {error && <p className="error-message" role="alert">{error}</p>}
    {!enabled && <p className="error-message" role="alert">Туршилтын төлбөр энэ орчинд идэвхгүй байна.</p>}
    <button className="button checkout-pay" disabled={pending||moving||!enabled} onClick={()=>pay("success")}>{pending?"Баталгаажуулж байна…":`Туршилтаар төлөх · ₮${amountMnt.toLocaleString("en-US")}`}</button>
    <button className="text-link checkout-decline" disabled={pending||moving||!enabled} onClick={()=>pay("decline")}>Амжилтгүй төлбөр турших</button>
    <p className="fine-print">{MOCK_PURCHASE_DAYS} хоногийн эрх · Төлсөн мөчөөс {MOCK_PURCHASE_DAYS} хоногийн турш энэ шалгалтыг дахин өгч, цаггүй дадлага хийнэ · Хугацаа дуусвал дахин авна · Нөгөө шалгалт тусдаа эрхтэй</p>
  </div>;
}
