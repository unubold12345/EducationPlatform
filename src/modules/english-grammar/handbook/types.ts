// One handbook topic's content (owner request 2026-11-21: the full English grammar handbook). The topic's name, group and level
// are in `../taxonomy.ts`; each `handbook/<group>.ts` exports `CONTENT: TopicContent[]` for the topics of its group, in the
// taxonomy's order. Holds the keys: only `../handbook.ts` and the server read these files.
import type { LessonItem, LessonPoint, LessonTable } from "../../sat-workshop/lessons.ts";

export type TopicContent = {
  /** The taxonomy id. */
  id: string;
  /** One or two sentences in Mongolian: what the topic is and when it is used. */
  summary: string;
  /** Optional form table (e.g. tense forms: positive / negative / question). */
  forms?: LessonTable;
  /** 3–6 rules in Mongolian, each with an English ✓ example and, where useful, a ✕ example. */
  points: LessonPoint[];
  /** One exam tip in Mongolian (polite register). */
  tip: string;
  /** 5–8 original multiple-choice items; the key never sits in the same position more than twice in a topic. */
  items: LessonItem[];
};
