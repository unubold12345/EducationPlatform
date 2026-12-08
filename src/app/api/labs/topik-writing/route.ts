import { apiFailure, apiUser, checkOrigin, privateJson, readJson } from "@/lib/api";
import { TOPIK_LIMITS } from "@/modules/topik-writing/contracts";
import { topikWriting } from "@/modules/topik-writing/service";

// The TOPIK Writing Studio's check and full review. A 53–54 review thinks before it writes: usually about a minute,
// stopped at 200 seconds.
export const maxDuration = 240;

export async function POST(request: Request) {
  try { checkOrigin(request); const user = await apiUser(request); return privateJson(await topikWriting(user.id, await readJson(request, TOPIK_LIMITS.bodyBytes))); }
  catch (error) { return apiFailure(error); }
}
