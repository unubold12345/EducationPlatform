"use client";
import { legacyPlans, subscriptionPlans } from "@/modules/subscriptions/plans";
import { useState } from "react";
import { useRouter } from "next/navigation";

/** Plans on sale can be granted or ended; retired ones only ended (the server refuses a grant). */
const programOptions = [...subscriptionPlans.map(plan => <option key={plan.program} value={plan.program}>{plan.title}</option>), ...legacyPlans.map(plan => <option key={plan.program} value={plan.program}>{plan.shortTitle} (хуучин, зөвхөн дуусгах)</option>)];
/** The content review form (status and note). `inline` shows it directly instead of behind a button. */
export function AdminAction({target,content=false,self=false,inline=false}:{target:string;content?:boolean;self?:boolean;inline?:boolean}) {
  const router=useRouter();const [open,setOpen]=useState(inline);const [busy,setBusy]=useState(false);const [message,setMessage]=useState("");
  return <div className="admin-action">{!inline&&<button className="admin-small-button" onClick={()=>{setOpen(!open);setMessage("");}} aria-expanded={open}>{content?"Хянах":"Удирдах"} ↗</button>}{open&&<form onSubmit={async event=>{
    event.preventDefault();const data=new FormData(event.currentTarget);if(!window.confirm("Энэ өөрчлөлтийг хадгалах уу? Үйлдлийн түүхэнд бүртгэгдэнэ."))return;
    setBusy(true);setMessage("");
    try{const response=await fetch("/api/admin",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:data.get("action"),target,reason:data.get("reason"),...(content?{status:data.get("status")}:{program:data.get("program")})})});const result=await response.json();if(!response.ok)throw Error(result.error);setMessage("Амжилттай хадгаллаа.");router.refresh();}catch(error){setMessage(error instanceof Error?error.message:"Алдаа гарлаа.");}finally{setBusy(false);}
  }}>{content?<input type="hidden" name="action" value="review-content"/>:<label>Үйлдэл<select name="action"><option value="grant-month">Нэг сарын эрх олгох / сунгах</option><option value="expire-plan">Сарын эрхийг дуусгах</option>{!self&&<option value="revoke-sessions">Бүх сессээс гаргах</option>}</select></label>}{content?<label>Хяналтын төлөв<select name="status"><option value="IN_REVIEW">Хянаж байна</option><option value="CHANGES_NEEDED">Засвар шаардлагатай</option><option value="REVIEWED">Хянасан</option><option value="PENDING">Хүлээгдэж байна</option></select></label>:<label>Хөтөлбөр<select name="program">{programOptions}</select></label>}<label>{content?"Хяналтын тэмдэглэл":"Шалтгаан"}<textarea name="reason" required minLength={5} maxLength={1000} rows={3}/></label>{!content&&<p className="fine-print">Эрх олголт нь төлбөрийн баримт үүсгэхгүй. Дууссан ажил болон өмнөх худалдан авалтыг өөрчлөхгүй.</p>}<button className="button primary" disabled={busy}>{busy?"Хадгалж байна…":"Хадгалах"}</button></form>}{message&&<p role="status">{message}</p>}</div>;
}
