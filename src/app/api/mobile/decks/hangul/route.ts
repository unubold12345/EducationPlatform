import { apiFailure, apiUser, privateJson } from "@/lib/api";
import { openLanguageDeck } from "@/modules/language-decks/service";
import { deckGate } from "../gate";

// The mobile app's counterpart of /labs/hangul: the page's gate (the TOPIK plan, then no timed sitting) as `gate`,
// otherwise the Hangul syllable chart and the student's progress on it, read by the page's own loader (which checks both
// again). Test grades go to POST /api/labs/words/hangul/review, unchanged. Read-only.
export async function GET(request: Request) {
  try {
    const user = await apiUser(request);
    const gate = await deckGate(user.id, "topik", "Хангыль · 한글");
    if (gate) return privateJson({ gate });
    const { deck, progress, now } = await openLanguageDeck(user.id, "hangul");
    return privateJson({ gate: null, deck, progress, now });
  } catch (error) { return apiFailure(error); }
}
