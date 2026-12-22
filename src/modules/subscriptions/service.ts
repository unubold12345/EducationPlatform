import "server-only";
import { getDb } from "@/lib/db";
import { ApiError } from "@/lib/api";
import { mockPilotPaymentsEnabled } from "@/lib/local-pilot";
import { checkShownPrice, PriceChanged } from "@/lib/shown-price";
import { addCalendarMonths, findAnyPlan, isOrderLength, PRO_OF, SEASON_TERM, type OrderLength } from "./plans";
import { pricedSeason, pricedTerm } from "./prices";
import { hasSubscription } from "./access";
import { notify } from "@/modules/notifications/service";
import { planPaidNotice } from "@/modules/notifications/rules";

const fields={id:true,program:true,months:true,amountMnt:true,currency:true,provider:true,status:true,createdAt:true,paidAt:true,periodStart:true,periodEnd:true,until:true} as const;
/** One open order per student, plan and length: the one-month key is the plan's (as before plan lengths), three months add ":3m", a season pass ":season". */
const openKey=(userId:string,program:string,length:OrderLength)=>userId+":"+program+(length===1?"":length===SEASON_TERM?":season":":"+length+"m");
const passDate=(value:Date)=>new Intl.DateTimeFormat("mn-MN",{timeZone:"Asia/Ulaanbaatar",dateStyle:"medium"}).format(value);
/** A season pass adds nothing to a plan that already runs to its last day. */
const passUseless=(current:{startsAt:Date;endsAt:Date}|null,until:Date,now:Date)=>Boolean(current&&current.startsAt<=now&&current.endsAt>=until);
/**
 * `length` is 1 or 3 billing months, or "season" for the plan's season pass: access until the pass's fixed last day
 * (`until` on the order), whatever day it is bought. `shownMnt` is the price on the student's page: another price now
 * refuses the order (`PriceChanged`) instead of charging an amount they have not seen.
 */
export async function createSubscriptionOrder(program:string,userId:string,length:OrderLength=1,shownMnt?:number) {
  if(!mockPilotPaymentsEnabled())throw new ApiError(403,"Туршилтын төлбөр идэвхгүй байна.");
  if(!isOrderLength(length))throw new ApiError(400,"Багцын хугацаа буруу.");
  const season=length===SEASON_TERM?await pricedSeason(program):undefined,term=length===SEASON_TERM?undefined:await pricedTerm(program,length);
  const plan=season?.plan??term?.plan,amountMnt=season?.season.amountMnt??term?.term.amountMnt;
  if(!plan||amountMnt===undefined)throw new ApiError(404,length===SEASON_TERM?"Энэ багц одоогоор зарагдахгүй байна.":"Багц олдсонгүй.");
  // A Pro already covers everything its Basic does; selling the Basic on top of an active Pro (of the same exam, or a retired
  // family Pro) would only waste the student's money.
  for(const pro of PRO_OF[plan.program]??[])if(await hasSubscription(userId,pro))throw new ApiError(409,`Танд ${findAnyPlan(pro)?.shortTitle??"Pro"} идэвхтэй байна. Basic багц шаардлагагүй.`);
  const until=season?.season.endsAt??null;
  if(until&&passUseless(await getDb().subscription.findUnique({where:{userId_program:{userId,program:plan.program}}}),until,new Date()))throw new ApiError(409,`Таны эрх ${passDate(until)} хүртэл хүчинтэй байна. Энэ багц шаардлагагүй.`);
  checkShownPrice(shownMnt,amountMnt);
  const activeKey=openKey(userId,plan.program,length);
  // An unpaid order follows the current price; paid orders keep the amount they were paid at.
  await getDb().subscriptionOrder.updateMany({where:{activeKey,status:{not:"PAID"},amountMnt:{not:amountMnt}},data:{amountMnt}});
  return getDb().subscriptionOrder.upsert({where:{activeKey},update:{},create:{userId,program:plan.program,months:length===SEASON_TERM?1:length,until,amountMnt,activeKey},select:fields});
}
export async function confirmSubscriptionOrder(id:string,userId:string,decision:"success"|"decline",shownMnt?:number) {
  if(!mockPilotPaymentsEnabled())throw new ApiError(403,"Туршилтын төлбөр идэвхгүй байна.");
  return getDb().$transaction(async tx=>{
    const order=await tx.subscriptionOrder.findFirst({where:{id,userId},select:fields});
    if(!order)throw new ApiError(404,"Захиалга олдсонгүй.");
    if(order.status==="PAID")return order;
    // A season pass order (`until` set) is priced and ended by the pass; its `months` is not used.
    const season=order.until?await pricedSeason(order.program,tx):undefined,term=order.until?undefined:await pricedTerm(order.program,order.months,tx);
    const plan=season?.plan??term?.plan,amountMnt=season?.season.amountMnt??term?.term.amountMnt;
    if(!plan||amountMnt===undefined||(order.until&&order.until.getTime()!==season?.season.endsAt.getTime())||order.currency!=="MNT"||order.provider!=="MOCK")throw new ApiError(409,"Захиалгын мэдээлэл зөрүүтэй байна.");
    // Charged only when the order, the price now and the price on the student's page are one amount.
    if(order.amountMnt!==amountMnt)throw new PriceChanged(amountMnt);
    checkShownPrice(shownMnt,amountMnt);
    if(decision==="decline") {
      await tx.subscriptionOrder.updateMany({where:{id,userId,status:{not:"PAID"}},data:{status:"DECLINED"}});
      return tx.subscriptionOrder.findUniqueOrThrow({where:{id},select:fields});
    }
    if(order.until&&passUseless(await tx.subscription.findUnique({where:{userId_program:{userId,program:order.program}}}),order.until,new Date()))throw new ApiError(409,`Таны эрх ${passDate(order.until)} хүртэл хүчинтэй байна. Энэ багц шаардлагагүй.`);
    const changed=await tx.subscriptionOrder.updateMany({where:{id,userId,status:{not:"PAID"}},data:{status:"PAID",activeKey:null,paidAt:new Date()}});
    if(changed.count) {
      const current=await tx.subscription.findUnique({where:{userId_program:{userId,program:order.program}}});
      const now=new Date();const active=current&&current.startsAt<=now&&current.endsAt>now;
      // A renewal adds the bought months after the current end, so no paid day is lost. A season pass runs to its own last
      // day instead: an active plan is extended to that day.
      const start=active?current.endsAt:now;const end=order.until??addCalendarMonths(start,term!.term.months);
      await tx.subscription.upsert({where:{userId_program:{userId,program:order.program}},create:{userId,program:order.program,startsAt:start,endsAt:end},update:{startsAt:active?current.startsAt:start,endsAt:end}});
      await tx.subscriptionOrder.update({where:{id},data:{periodStart:start,periodEnd:end}});
      await notify(tx,userId,planPaidNotice(plan.title,end,Boolean(active),id));
    }
    return tx.subscriptionOrder.findUniqueOrThrow({where:{id},select:fields});
  });
}
