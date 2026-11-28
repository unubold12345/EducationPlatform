import { apiFailure, apiUser, checkOrigin, privateJson, readJson } from "@/lib/api";
import { ENGLISH_WORDS_BODY_BYTES } from "@/modules/english-words/catalog";
import { addEnglishWords } from "@/modules/english-words/service";

// Workshop → IELTS / TOEFL / SAT → English word decks: add a word or a lesson's words to the Vocabulary bank. The plan,
// timed-sitting and bank checks are in the service; the words come from the server's deck.
export async function POST(request: Request) {
  try {
    checkOrigin(request);
    const user = await apiUser(request);
    return privateJson(await addEnglishWords(user.id, await readJson(request, ENGLISH_WORDS_BODY_BYTES)));
  } catch (error) {
    return apiFailure(error);
  }
}
