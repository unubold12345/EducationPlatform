import { apiFailure, apiUser, privateJson } from "@/lib/api";
import { pinyinChart } from "@/modules/language-decks/content";
import { openLanguageDeck } from "@/modules/language-decks/service";
import { deckGate } from "../gate";

// The mobile app's counterpart of /labs/pinyin: the page's gate (the HSK plan, then no timed sitting) as `gate`, otherwise
// the pinyin chart, the tone drill's words ("hsk-tones") and the student's progress on them, read by the page's own
// loaders (the deck loader checks both again). Drill grades go to POST /api/labs/words/hsk-tones/review, unchanged.
// Read-only.
export async function GET(request: Request) {
  try {
    const user = await apiUser(request);
    const gate = await deckGate(user.id, "hsk", "Pinyin · аялгуу");
    if (gate) return privateJson({ gate });
    const { deck, progress, now } = await openLanguageDeck(user.id, "hsk-tones");
    return privateJson({ gate: null, chart: pinyinChart(), drill: deck, progress, now });
  } catch (error) { return apiFailure(error); }
}
