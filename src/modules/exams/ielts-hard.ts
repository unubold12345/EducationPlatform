// Harder-question revision of IELTS Academic Mocks 01–12 (2026-11-27). The recordings, Listening scripts and Reading
// passages are unchanged: each form's file in ./ielts-hard/ replaces question texts, options, keys and explanations by
// position (L1–L40, R1–R40). Revised forms get the next content version and fresh scored IDs, so an answer checked in
// practice against an earlier question cannot lock the new one; open timed attempts keep their own snapshot.
import f01 from "./ielts-hard/01.json" with { type: "json" };
import f02 from "./ielts-hard/02.json" with { type: "json" };
import f03 from "./ielts-hard/03.json" with { type: "json" };
import f04 from "./ielts-hard/04.json" with { type: "json" };
import f05 from "./ielts-hard/05.json" with { type: "json" };
import f06 from "./ielts-hard/06.json" with { type: "json" };
import f07 from "./ielts-hard/07.json" with { type: "json" };
import f08 from "./ielts-hard/08.json" with { type: "json" };
import f09 from "./ielts-hard/09.json" with { type: "json" };
import f10 from "./ielts-hard/10.json" with { type: "json" };
import f11 from "./ielts-hard/11.json" with { type: "json" };
import f12 from "./ielts-hard/12.json" with { type: "json" };
import type { ExamDefinition, ExamQuestion } from "./types.ts";

type Override = {
  /** Replaces the item text and keeps the instruction that is printed once per group. */
  text?: string;
  /** Replaces the instruction. */
  instruction?: string;
  options?: string[]; optionLabels?: string[]; compactOptions?: boolean;
  answers?: string[]; explanation?: string; maxWords?: number; kind?: "choice" | "short";
};
type Form = { listening?: Record<string, Override>; reading?: Record<string, Override> };
const forms: Record<string, Form> = { "01": f01 as unknown as Form, "02": f02 as unknown as Form, "03": f03 as unknown as Form, "04": f04 as unknown as Form, "05": f05 as unknown as Form, "06": f06 as unknown as Form, "07": f07 as unknown as Form, "08": f08 as unknown as Form, "09": f09 as unknown as Form, "10": f10 as unknown as Form, "11": f11 as unknown as Form, "12": f12 as unknown as Form };

// Nouns a candidate would not write with "a" or "an" ("an evidence"); plurals and -ing forms are caught by their ending.
const UNCOUNTABLE = new Set(["advice", "air", "concrete", "equipment", "erosion", "evidence", "furniture", "glass", "information", "insulation", "knowledge", "luggage", "money", "music", "plastic", "research", "sand", "soil", "software", "steel", "storage", "traffic", "water", "wood"]);
const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
/** 0–99 in words, as a candidate would type it ("sixty-five"). */
function numberWords(value: number) {
  if (value < 20) return ONES[value];
  return TENS[Math.floor(value / 10)] + (value % 10 ? `-${ONES[value % 10]}` : "");
}
const within = (answer: string, limit: number) => answer.trim().split(/\s+/).length <= limit;
/** The value of a keyed number below 100, written as digits or as words. */
function smallNumber(answer: string) {
  if (/^\d{1,2}$/.test(answer)) return Number(answer);
  const value = Array.from({ length: 100 }, (_, index) => index).find(index => numberWords(index) === answer.toLowerCase().replace(/\s+/g, "-"));
  return value;
}

const PREPOSITIONS = new Set(["about", "across", "after", "against", "among", "around", "at", "before", "behind", "between", "by", "during", "for", "from", "in", "into", "like", "near", "of", "on", "over", "per", "through", "towards", "under", "via", "with", "without"]);
// Verbs before a gap that take a noun object or complement ("hire horses", "became a teacher").
const NOUN_VERBS = new Set(["became", "become", "becomes", "bring", "buy", "buys", "choose", "chose", "find", "had", "has", "have", "hire", "include", "includes", "install", "introduce", "need", "needs", "offer", "offers", "overlooking", "plant", "prevent", "produce", "produces", "provide", "provides", "sell", "sells", "use", "uses", "visit"]);
// Words that may follow a noun phrase; any other lower-case word after the gap means the gap modifies it ("____ levels").
const AFTER_NOUN = new Set(["about", "after", "and", "are", "as", "at", "because", "before", "but", "by", "can", "could", "did", "do", "does", "during", "for", "from", "had", "has", "have", "if", "in", "into", "is", "may", "might", "must", "of", "on", "or", "should", "since", "so", "than", "that", "then", "to", "until", "was", "were", "when", "where", "which", "while", "who", "will", "with", "would"]);
/**
 * Whether the gap starts a noun phrase that can take its own article (2026-12-03: "the profits" after a printed "the",
 * "a grow faster", "used to a flavour" were accepted). Yes for a gap that stands alone (after a question, a colon, a
 * dash, a bullet or a list number) or follows a preposition or a noun-taking verb; no after a determiner, an adjective,
 * "to" or a noun, or before a noun the gap modifies. Prompts without a marked gap are answered on their own.
 */
function articleSlot(prompt: string): "any" | "the" | false {
  const line = prompt.split("\n").find(text => text.includes("____"));
  if (!line) return "any";
  const [left, right = ""] = line.split("____");
  const before = left.trim().split(/\s+/).pop() ?? "";
  const after = right.trim().split(/\s+/)[0]?.replace(/[^\p{L}'-]/gu, "") ?? "";
  if (after && /^\p{Ll}/u.test(after) && !AFTER_NOUN.has(after)) return false;
  const word = before.toLowerCase().replace(/[^a-z']/g, "");
  if (!before || /[:?]$|^[—–•-]$|^\(?\d+\)$/.test(before) || NOUN_VERBS.has(word)) return "any";
  // "two layers of glass": after "of" a mass or plural reading is the rule, so only "the" is added.
  return PREPOSITIONS.has(word) ? word === "of" ? "the" : "any" : false;
}

/**
 * Forms a marker accepts beside the keyed one, each only where the word limit leaves room: an article before a noun
 * where the gap starts a noun phrase (articleSlot: "the library"; "a"/"an" only before a singular countable one, so never "a shadows" or "an utilities"), a small number as digits or words ("6" / "six"), and an amount with its pound sign when the
 * printed note shows one ("£54"). The Listening revision in ielts-real.ts applies the same rule to its questions.
 */
export function withVariants(question: ExamQuestion) {
  if (question.kind !== "short" || !question.maxWords) return;
  const limit = question.maxWords, extra: string[] = [], money = question.prompt.includes("£"), article = articleSlot(question.prompt);
  for (const answer of question.answers.map(item => item.trim())) {
    const digits = smallNumber(answer);
    if (digits !== undefined) {
      extra.push(String(digits), numberWords(digits), numberWords(digits).replace("-", " "));
      if (money) extra.push(`£${digits}`, `${digits} pounds`, `${numberWords(digits)} pounds`);
      continue;
    }
    if (money && /^\d+$/.test(answer)) { extra.push(`£${answer}`, `${answer} pounds`); continue; }
    const words = answer.split(/\s+/);
    // Names, days and months (capitalised keys) take no article, nor does a verb phrase ("was clear").
    // A key with its own article inside ("answering the phone"), a preposition first ("over 50") or a lone -ing word
    // ("running") is not a noun that takes one either.
    if (!article || /^[\d£A-Z]/.test(answer) || /^(the|a|an|was|were|is|are|be|been|has|have|had|will|would|can|could|should|did|does|do)$/i.test(words[0])
      || PREPOSITIONS.has(words[0].toLowerCase()) || words.slice(1).some(word => /^(the|a|an)$/i.test(word)) || (words.length === 1 && /ing$/i.test(answer))) continue;
    extra.push(`the ${answer}`);
    const last = words[words.length - 1].toLowerCase();
    if (article === "the" || /[^su]s$/.test(last) || /ing$/.test(last) || UNCOUNTABLE.has(last)) continue;
    // "an" by sound: an umbrella, an hour; a unit, a user, a utility.
    extra.push(`${/^(?:[aeio]|u(?!ni|s[eu]|ti)|hour|honest|honour|heir)/i.test(answer) ? "an" : "a"} ${answer}`);
  }
  question.answers = [...new Set([...question.answers, ...extra.filter(item => item && within(item, limit))])];
}

/** Listening prompts are "Part N · Title\nText: Instruction"; Reading prompts are "Instruction\nText" or one line. */
function rewrite(question: ExamQuestion, change: Override, listening: boolean) {
  if (change.text !== undefined || change.instruction !== undefined) {
    if (listening) {
      const newline = question.prompt.indexOf("\n");
      const head = newline >= 0 ? question.prompt.slice(0, newline + 1) : "";
      const body = newline >= 0 ? question.prompt.slice(newline + 1) : question.prompt;
      const split = /^([\s\S]*?):\s*((?:Complete the notes|Choose ONE answer|Choose the correct letter|Label the plan|What [^?\n]*\?\s*Write the correct letter)[\s\S]*)$/.exec(body);
      const text = change.text ?? (split ? split[1] : body);
      const instruction = change.instruction ?? (split ? split[2] : "");
      question.prompt = head + (instruction ? `${text}: ${instruction}` : text);
    } else {
      const newline = question.prompt.lastIndexOf("\n");
      const instruction = change.instruction ?? (newline >= 0 ? question.prompt.slice(0, newline) : "");
      const text = change.text ?? (newline >= 0 ? question.prompt.slice(newline + 1) : question.prompt);
      question.prompt = instruction ? `${instruction}\n${text}` : text;
    }
  }
  if (change.kind === "choice" || change.kind === "short") question.kind = change.kind;
  if (change.options) {
    // A reworded bank keeps its printed letters; a longer or shorter one is lettered again.
    const labels = question.optionLabels;
    question.options = change.options; delete question.optionLabels; delete question.compactOptions;
    if (labels && /^[A-Z]$/.test(labels[0])) question.optionLabels = change.options.map((_, index) => String.fromCharCode(65 + index));
    else if (labels && labels.length === change.options.length) question.optionLabels = labels;
  }
  if (change.optionLabels) question.optionLabels = change.optionLabels;
  if (change.compactOptions) question.compactOptions = true;
  if (question.kind === "choice") delete question.maxWords;
  if (question.kind === "short") { delete question.options; delete question.optionLabels; delete question.compactOptions; }
  if (change.answers) question.answers = change.answers;
  if (change.explanation) question.explanation = change.explanation;
  if (change.maxWords) question.maxWords = change.maxWords;
}

export function hardenIelts(exam: ExamDefinition): ExamDefinition {
  const paper = exam.slug.slice(-2), form = exam.program === "ielts" ? forms[paper] : undefined;
  if (!form || !(Object.keys(form.listening ?? {}).length + Object.keys(form.reading ?? {}).length)) return exam;
  const revised = structuredClone(exam);
  revised.version = exam.version + 1;
  const suffix = `-h${revised.version}`;
  const listening = revised.stages[0].questions, reading = revised.stages[2].questions;
  for (const [questions, changes, isListening] of [[listening, form.listening ?? {}, true], [reading, form.reading ?? {}, false]] as const) {
    questions.forEach((question, index) => {
      const change = changes[String(index + 1)];
      if (change) rewrite(question, change, isListening);
      withVariants(question);
      question.id = question.id.replace(/-v\d+$/, "") + suffix;
    });
  }
  // The answer-check stage shows the same Listening questions.
  revised.stages[1].questions = listening;
  return revised;
}
