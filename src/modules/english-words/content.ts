// Node-only deck content; never import this loader from a client component. The files sit with the other decks in
// assets/language-decks, which the build already traces for every route (next.config.ts).
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ENGLISH_WORD_LEVELS, type EnglishDeck, type EnglishWord, type EnglishWordLevel } from "./catalog.ts";
import { termKey } from "../vocabulary/contracts.ts";

const cache = new Map<EnglishWordLevel, { deck: EnglishDeck; byId: Map<string, EnglishWord> }>();

function load(level: EnglishWordLevel) {
  let found = cache.get(level);
  if (!found) {
    const file = JSON.parse(readFileSync(join(process.cwd(), "assets", "language-decks", `english-${level}.json`), "utf8")) as { lessons: EnglishDeck["lessons"] };
    const deck: EnglishDeck = { level, lessons: file.lessons };
    found = { deck, byId: new Map(deck.lessons.flatMap(lesson => lesson.words.map(word => [word.id, word] as const))) };
    cache.set(level, found);
  }
  return found;
}

export const englishDeck = (level: EnglishWordLevel): EnglishDeck => load(level).deck;
/** The level's words for these ids, in the order asked; an id that is not in the level is left out. */
export const englishWords = (level: EnglishWordLevel, ids: readonly string[]): EnglishWord[] =>
  ids.flatMap(id => load(level).byId.get(id) ?? []);
export const englishWordCount = (level: EnglishWordLevel) => load(level).byId.size;

let definitions: Map<string, string> | undefined;
/** A deck word's English definition by its folded term (no word is in both levels), for the Vocabulary bank; null otherwise. */
export function englishDefinition(term: string) {
  definitions ??= new Map(ENGLISH_WORD_LEVELS.flatMap(level => [...load(level.id).byId.values()].map(word => [termKey(word.term), word.definition] as const)));
  return definitions.get(termKey(term)) ?? null;
}
