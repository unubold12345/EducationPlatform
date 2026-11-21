// The English grammar handbook (owner request 2026-11-21: "put all possible grammar of English, show which grammar can be
// used in the exam, and let students work with the mocks' exercises on the same grammar"). One book for every English exam:
// the 95 topics of taxonomy.ts in 17 groups, each with a Mongolian rule sheet, an optional form table, an exam tip and 5–8
// original items. The SAT lesson engine is reused (topic shape, `publicTopic`, `checkItem`), so the keys stay in
// handbook/*.ts and a page only ever gets the rules and the questions. Pure and erasable TypeScript (tests import it).
import type { LessonTable, LessonTopic } from "../sat-workshop/lessons.ts";
import { GRAMMAR_GROUPS, GRAMMAR_TOPICS, grammarGroup, type GrammarGroupId, type GrammarTopicMeta } from "./taxonomy.ts";
import type { TopicContent } from "./handbook/types.ts";
import { CONTENT as present } from "./handbook/present.ts";
import { CONTENT as past } from "./handbook/past.ts";
import { CONTENT as future } from "./handbook/future.ts";
import { CONTENT as modals } from "./handbook/modals.ts";
import { CONTENT as passive } from "./handbook/passive.ts";
import { CONTENT as verbPatterns } from "./handbook/verb-patterns.ts";
import { CONTENT as questions } from "./handbook/questions.ts";
import { CONTENT as conditionals } from "./handbook/conditionals.ts";
import { CONTENT as reported } from "./handbook/reported.ts";
import { CONTENT as nouns } from "./handbook/nouns.ts";
import { CONTENT as pronouns } from "./handbook/pronouns.ts";
import { CONTENT as adjectives } from "./handbook/adjectives.ts";
import { CONTENT as clauses } from "./handbook/clauses.ts";
import { CONTENT as linking } from "./handbook/linking.ts";
import { CONTENT as sentence } from "./handbook/sentence.ts";
import { CONTENT as advanced } from "./handbook/advanced.ts";
import { CONTENT as words } from "./handbook/words.ts";

const CONTENT_BY_GROUP: Record<GrammarGroupId, TopicContent[]> = {
  present, past, future, modals, passive, "verb-patterns": verbPatterns, questions, conditionals, reported,
  nouns, pronouns, adjectives, clauses, linking, sentence, advanced, words,
};

/** A handbook topic: the lesson shape (title, English tag, group heading, rules, tip, items) plus its taxonomy entry. */
export type HandbookTopic = LessonTopic & { meta: GrammarTopicMeta; forms?: LessonTable };

const content = new Map(Object.values(CONTENT_BY_GROUP).flat().map(entry => [entry.id, entry]));
export const HANDBOOK: readonly HandbookTopic[] = GRAMMAR_TOPICS.map(meta => {
  const entry = content.get(meta.id);
  if (!entry) throw new Error(`Grammar handbook: no content for ${meta.id}`);
  return {
    id: meta.id, group: grammarGroup(meta.group)!.title, title: meta.title, tag: meta.en, summary: entry.summary,
    points: entry.points, tip: entry.tip, items: entry.items, meta, ...(entry.forms ? { forms: entry.forms } : {}),
  };
});

/** The book key of the lesson view, the check route and the browser progress ("grammar/<topic>/<item>"). */
export const HANDBOOK_BOOK = "grammar";
export const HANDBOOK_STORE = "grammar-handbook-v1";
export function findHandbookTopic(topic: unknown) {
  if (typeof topic !== "string") return undefined;
  const index = HANDBOOK.findIndex(entry => entry.id === topic);
  return index < 0 ? undefined : { topic: HANDBOOK[index], index };
}
/** The first topic of each group is open to every signed-in student; the rest need an English plan (checked on the server). */
const FREE = new Set(GRAMMAR_GROUPS.map(group => GRAMMAR_TOPICS.find(topic => topic.group === group.id)!.id));
export const freeHandbookTopic = (topic: string) => FREE.has(topic);
export const HANDBOOK_ITEMS = HANDBOOK.reduce((sum, topic) => sum + topic.items.length, 0);
