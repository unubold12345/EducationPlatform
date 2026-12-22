import { ApiError,apiUser,checkOrigin,privateJson,readJson } from "@/lib/api";
import { paymentFailure,readShownPrice } from "@/lib/shown-price";
import { isOrderLength } from "@/modules/subscriptions/plans";
import { createSubscriptionOrder } from "@/modules/subscriptions/service";
// Body: { program } for one month, or { program, months: 1 | 3 | "season" } ("season": the plan's season pass). The price
// and the pass's last day are the server's, never the client's; `shownMnt`, the price on the student's page, is only compared
// with it (409 with the new amount when it moved).
export async function POST(request:Request) {
  try {
    checkOrigin(request);const user=await apiUser(request);const input=await readJson(request);
    if(!input||typeof input!=="object"||Array.isArray(input)||!("program" in input)||typeof input.program!=="string"||input.program.length>30)throw new ApiError(400,"Багцаа сонгоно уу.");
    const keys=Object.keys(input);
    if(keys.some(key=>key!=="program"&&key!=="months"&&key!=="shownMnt"))throw new ApiError(400,"Багцаа сонгоно уу.");
    const months="months" in input?input.months:1;
    if(!isOrderLength(months))throw new ApiError(400,"Багцын хугацаа буруу.");
    return privateJson(await createSubscriptionOrder(input.program,user.id,months,readShownPrice(input)));
  }catch(error){return paymentFailure(error);}
}
