import "server-only";
import { ApiError } from "@/lib/api";
import { practiceDuringMockAllowed } from "@/lib/local-pilot";
import { activeTimedSitting } from "@/modules/exams/active-sitting";
import { TimedSittingOpen } from "@/modules/exam-practice/service";
import { hasExamWorkshop } from "@/modules/subscriptions/mock-access";
import { workshopPlansFor } from "@/modules/subscriptions/plans";
import { checkItem, findTopic, freeTopic } from "./lessons";

// SAT Workshop on the server (owner request 2026-11-20). Every rule here is checked again on each request; pages only
// show what these functions decide.

/** Whether an active plan opens the SAT workshops: SAT Basic or Pro, or a retired English / Гадаад хэл plan until it ends. */
export const hasSatWorkshop = (userId: string) => hasExamWorkshop(userId, "sat");
/** The plans to name on a locked topic, from the plan list so a price or plan change shows here too. */
export const satWorkshopPlans = () => workshopPlansFor("sat").map(plan => plan.title);

/** A rule sheet is help for the exam itself, so it stays closed during a timed sitting, like the word decks and AI help. */
async function requireNoSitting(userId: string) {
  const sitting = practiceDuringMockAllowed() ? null : await activeTimedSitting(userId);
  if (sitting) throw new TimedSittingOpen(sitting.href);
}

/** Grades one lesson item. The first topic of a page is open to every signed-in student; the others need the SAT plan. */
export async function checkLessonItem(userId: string, body: unknown) {
  const input = body && typeof body === "object" ? body as Record<string, unknown> : {};
  const found = findTopic(input.book, input.topic);
  if (!found) throw new ApiError(400, "Сэдэв олдсонгүй.");
  if (!freeTopic(found.index) && !await hasSatWorkshop(userId)) throw new ApiError(403, `Энэ сэдэв ${satWorkshopPlans().join(", ")} багцад багтана.`);
  await requireNoSitting(userId);
  const result = checkItem(found.topic, input.item, input.response);
  if (!result) throw new ApiError(400, "Хариултын бүтэц буруу байна.");
  return result;
}
