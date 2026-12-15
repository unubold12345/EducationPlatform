import "server-only";
import { ApiError } from "@/lib/api";
import { hasExamWorkshop } from "@/modules/subscriptions/mock-access";
import { workshopPlansFor } from "@/modules/subscriptions/plans";
import { checkItem, findTopic, freeTopic } from "./lessons";

// SAT Workshop on the server (owner request 2026-11-20). Every rule here is checked again on each request; pages only
// show what these functions decide.

/** Whether an active plan opens the SAT workshops: SAT Basic or Pro, or a retired English / Гадаад хэл plan until it ends. */
export const hasSatWorkshop = (userId: string) => hasExamWorkshop(userId, "sat");
/** The plans to name on a locked topic, from the plan list so a price or plan change shows here too. */
export const satWorkshopPlans = () => workshopPlansFor("sat").map(plan => plan.title);

/**
 * Grades one lesson item. The first topic of a page is open to every signed-in student; the others need the SAT plan.
 * The lessons are the Workshop's own questions, so they stay open during a timed sitting (owner 2026-12-15).
 */
export async function checkLessonItem(userId: string, body: unknown) {
  const input = body && typeof body === "object" ? body as Record<string, unknown> : {};
  const found = findTopic(input.book, input.topic);
  if (!found) throw new ApiError(400, "Сэдэв олдсонгүй.");
  if (!freeTopic(found.index) && !await hasSatWorkshop(userId)) throw new ApiError(403, `Энэ сэдэв ${satWorkshopPlans().join(", ")} багцад багтана.`);
  const result = checkItem(found.topic, input.item, input.response);
  if (!result) throw new ApiError(400, "Хариултын бүтэц буруу байна.");
  return result;
}
