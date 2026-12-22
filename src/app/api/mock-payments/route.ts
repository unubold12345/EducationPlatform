import { ApiError,apiUser,checkOrigin,privateJson,readJson } from "@/lib/api";
import { paymentFailure,readShownPrice } from "@/lib/shown-price";
import { createMockOrder } from "@/modules/exams/payments";
export async function POST(request:Request) {
  try {
    checkOrigin(request); const user=await apiUser(request); const input=await readJson(request);
    if (!input||typeof input!=="object"||Array.isArray(input)||Object.keys(input).some(key=>key!=="slug"&&key!=="shownMnt")||!("slug" in input)||typeof input.slug!=="string"||input.slug.length>80) throw new ApiError(400,"Шалгалтаа сонгоно уу.");
    return privateJson(await createMockOrder(input.slug,user.id,readShownPrice(input)));
  } catch(error) { return paymentFailure(error); }
}
