import { ApiError,apiUser,checkOrigin,privateJson,readJson } from "@/lib/api";
import { paymentFailure,readShownPrice } from "@/lib/shown-price";
import { confirmSubscriptionOrder } from "@/modules/subscriptions/service";
export async function POST(request:Request,{params}:{params:Promise<{id:string}>}) {
  try {
    checkOrigin(request);const user=await apiUser(request);const input=await readJson(request);const {id}=await params;
    if(id.length>100||!input||typeof input!=="object"||Array.isArray(input)||Object.keys(input).some(key=>key!=="decision"&&key!=="shownMnt")||!("decision" in input)||(input.decision!=="success"&&input.decision!=="decline"))throw new ApiError(400,"Төлбөрийн сонголтоо шалгана уу.");
    return privateJson(await confirmSubscriptionOrder(id,user.id,input.decision,readShownPrice(input)));
  }catch(error){return paymentFailure(error);}
}
