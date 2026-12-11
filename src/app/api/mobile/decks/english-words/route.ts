import { apiFailure, apiUser, privateJson } from "@/lib/api";
import { activeTimedSitting } from "@/modules/exams/active-sitting";
import { findEnglishWordLevel, isEnglishWordLevel } from "@/modules/english-words/catalog";
import { englishWordAccess, englishWordPlans, openEnglishWords } from "@/modules/english-words/service";
import { SITTING_TEXT, type DeckGate } from "../gate";

// The mobile app's counterpart of /labs/english-words?level=: which levels the student may open (`access`), the page's
// gate for the asked level (a plan that opens it, then no timed sitting) as `gate`, otherwise that level's lessons, the
// ids of its words already in the Vocabulary bank and the bank's size, read by the page's own loader (which checks both
// again). No free words. Words are added by POST /api/labs/english-words, unchanged. Read-only.
export async function GET(request: Request) {
  try {
    const user = await apiUser(request);
    const asked = new URL(request.url).searchParams.get("level");
    const level = isEnglishWordLevel(asked) ? asked : "basic";
    const access = await englishWordAccess(user.id);
    const { heading, text } = findEnglishWordLevel(level);
    if (!access[level]) {
      const gate: DeckGate = { status: "locked", title: heading, text: `${text}. Энэ хэсэг ${englishWordPlans(level).join(", ")} багцад багтана.` };
      return privateJson({ level, access, gate });
    }
    const sitting = await activeTimedSitting(user.id);
    if (sitting) return privateJson({ level, access, gate: { status: "sitting", title: heading, text: SITTING_TEXT, href: sitting.href } satisfies DeckGate });
    const { deck, saved, total, limit } = await openEnglishWords(user.id, level);
    return privateJson({ level, access, gate: null, deck, saved, bank: { total, limit } });
  } catch (error) { return apiFailure(error); }
}
