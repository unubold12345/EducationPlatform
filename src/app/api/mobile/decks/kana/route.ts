import { apiFailure, apiUser, privateJson } from "@/lib/api";
import { openLanguageDeck } from "@/modules/language-decks/service";
import { deckGate } from "../gate";

// The mobile app's counterpart of /labs/kana: the page's gate (the JLPT plan, then no timed sitting) as `gate`, otherwise
// the hiragana and katakana charts and the student's progress on each, read by the page's own loader (which checks both
// again). Test grades go to POST /api/labs/words/kana-hiragana|kana-katakana/review, unchanged. Read-only.
export async function GET(request: Request) {
  try {
    const user = await apiUser(request);
    const gate = await deckGate(user.id, "jlpt", "Хирагана · Катакана");
    if (gate) return privateJson({ gate });
    const [hiragana, katakana] = await Promise.all([openLanguageDeck(user.id, "kana-hiragana"), openLanguageDeck(user.id, "kana-katakana")]);
    return privateJson({
      gate: null, scripts: [hiragana.deck, katakana.deck],
      progress: { [hiragana.deck.id]: hiragana.progress, [katakana.deck.id]: katakana.progress }, now: hiragana.now,
    });
  } catch (error) { return apiFailure(error); }
}
