import { ApiError, apiFailure, apiUser, privateJson } from "@/lib/api";
import { findLanguageDeck, isStudyDeck } from "@/modules/language-decks/catalog";
import { openLanguageDeck } from "@/modules/language-decks/service";
import { deckGate } from "../../gate";

type Context = { params: Promise<{ deck: string }> };

// The mobile app's counterpart of /labs/words/[deck] (a JLPT/HSK/TOPIK word deck or a JLPT kanji deck): the page's gate
// (that exam's plan, then no timed sitting) as `gate`, otherwise the deck's words and the student's progress, read by the
// page's own loader, which checks both again. Kana, Hangul and the tone drill are not study decks and answer 404 here, as
// the page does. Grades go to POST /api/labs/words/[deck]/review, unchanged. Read-only.
export async function GET(request: Request, context: Context) {
  try {
    const user = await apiUser(request);
    const { deck: id } = await context.params;
    const info = findLanguageDeck(id);
    if (!info || !isStudyDeck(info)) throw new ApiError(404, "Үгсийн сан олдсонгүй.");
    const gate = await deckGate(user.id, info.exam, info.kind === "kanji" ? info.title : `${info.title} үгсийн сан`);
    if (gate) return privateJson({ gate });
    const { deck, progress, now } = await openLanguageDeck(user.id, id);
    return privateJson({ gate: null, deck, progress, now });
  } catch (error) { return apiFailure(error); }
}
