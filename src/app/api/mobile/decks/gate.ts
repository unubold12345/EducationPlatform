import "server-only";
import { activeTimedSitting } from "@/modules/exams/active-sitting";
import type { LanguageExam } from "@/modules/language-decks/catalog";
import { hasLanguageStudy, languageStudyPlans } from "@/modules/language-decks/service";

/**
 * What a Workshop deck page shows instead of the deck: `locked` names the plans on sale that open it, `sitting` links back
 * to the open timed sitting. The wording is the pages' (src/modules/language-decks/gate.tsx and the English words page),
 * which render it as markup and cannot be imported here, so it is repeated and must follow them.
 */
export type DeckGate =
  | { status: "locked"; title: string; text: string }
  | { status: "sitting"; title: string; text: string; href: string };

export const SITTING_TEXT = "Цагтай шалгалт явагдаж байхад энэ хэсэг нээгдэхгүй.";

/** The page's studyGate as data, with the same two checks in the same order: that exam's plan, then no timed sitting. */
export async function deckGate(userId: string, exam: LanguageExam, title: string): Promise<DeckGate | null> {
  if (!await hasLanguageStudy(userId, exam)) return { status: "locked", title, text: `Энэ хэсэг ${languageStudyPlans(exam).join(", ")} багцад багтана.` };
  const sitting = await activeTimedSitting(userId);
  if (sitting) return { status: "sitting", title, text: SITTING_TEXT, href: sitting.href };
  return null;
}
