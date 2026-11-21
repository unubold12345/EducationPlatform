import "server-only";
import { getDb } from "@/lib/db";
import { ApiError } from "@/lib/api";
import { mockPilotPaymentsEnabled } from "@/lib/local-pilot";
import { addCalendarMonths, findAnyPlan, isPlanTerm, PRO_OF, type PlanTerm } from "./plans";
import { pricedTerm } from "./prices";
import { hasSubscription } from "./access";
import { notify } from "@/modules/notifications/service";
import { planPaidNotice } from "@/modules/notifications/rules";

const fields={id:true,program:true,months:true,amountMnt:true,currency:true,provider:true,status:true,createdAt:true,paidAt:true,periodStart:true,periodEnd:true} as const;
/** One open order per student, plan and length: the one-month key is the plan's (as before plan lengths), three months add ":3m". */
const openKey=(userId:string,program:string,months:PlanTerm)=>userId+":"+program+(months===1?"":":"+months+"m");
export async function createSubscriptionOrder(program:string,userId:string,months:PlanTerm=1) {
  if(!mockPilotPaymentsEnabled())throw new ApiError(403,"Туршилтын төлбөр идэвхгүй байна.");
  if(!isPlanTerm(months))throw new ApiError(400,"Багцын хугацаа буруу.");
  const priced=await pricedTerm(program,months);if(!priced)throw new ApiError(404,"Багц олдсонгүй.");
  const {plan,term}=priced;
  // A Pro already covers everything its Basic does; selling the Basic on top of an active Pro (of the same exam, or a retired
  // family Pro) would only waste the student's money.
  for(const pro of PRO_OF[plan.program]??[])if(await hasSubscription(userId,pro))throw new ApiError(409,`Танд ${findAnyPlan(pro)?.shortTitle??"Pro"} идэвхтэй байна. Basic багц шаардлагагүй.`);
  const activeKey=openKey(userId,plan.program,months);
  // An unpaid order follows the current price; paid orders keep the amount they were paid at.
  await getDb().subscriptionOrder.updateMany({where:{activeKey,status:{not:"PAID"},amountMnt:{not:term.amountMnt}},data:{amountMnt:term.amountMnt}});
  return getDb().subscriptionOrder.upsert({where:{activeKey},update:{},create:{userId,program:plan.program,months,amountMnt:term.amountMnt,activeKey},select:fields});
}
export async function confirmSubscriptionOrder(id:string,userId:string,decision:"success"|"decline") {
  if(!mockPilotPaymentsEnabled())throw new ApiError(403,"Туршилтын төлбөр идэвхгүй байна.");
  return getDb().$transaction(async tx=>{
    const order=await tx.subscriptionOrder.findFirst({where:{id,userId},select:fields});
    if(!order)throw new ApiError(404,"Захиалга олдсонгүй.");
    if(order.status==="PAID")return order;
    const priced=await pricedTerm(order.program,order.months,tx);
    if(!priced||order.amountMnt!==priced.term.amountMnt||order.currency!=="MNT"||order.provider!=="MOCK")throw new ApiError(409,"Захиалгын мэдээлэл зөрүүтэй байна.");
    if(decision==="decline") {
      await tx.subscriptionOrder.updateMany({where:{id,userId,status:{not:"PAID"}},data:{status:"DECLINED"}});
      return tx.subscriptionOrder.findUniqueOrThrow({where:{id},select:fields});
    }
    const changed=await tx.subscriptionOrder.updateMany({where:{id,userId,status:{not:"PAID"}},data:{status:"PAID",activeKey:null,paidAt:new Date()}});
    if(changed.count) {
      const current=await tx.subscription.findUnique({where:{userId_program:{userId,program:order.program}}});
      const now=new Date();const active=current&&current.startsAt<=now&&current.endsAt>now;
      // A renewal adds the bought months after the current end, so no paid day is lost.
      const start=active?current.endsAt:now;const end=addCalendarMonths(start,priced.term.months);
      await tx.subscription.upsert({where:{userId_program:{userId,program:order.program}},create:{userId,program:order.program,startsAt:start,endsAt:end},update:{startsAt:active?current.startsAt:start,endsAt:end}});
      await tx.subscriptionOrder.update({where:{id},data:{periodStart:start,periodEnd:end}});
      await notify(tx,userId,planPaidNotice(priced.plan.title,end,Boolean(active),id));
    }
    return tx.subscriptionOrder.findUniqueOrThrow({where:{id},select:fields});
  });
}
