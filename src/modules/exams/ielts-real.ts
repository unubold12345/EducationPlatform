// IELTS Academic 01–12 Listening, revision of 2026-11-29 (owner request): each mock's four Listening parts are
// replaced by one of the owner's recorded sets (MockExmps/ielts/real-listening, kept local). ./ielts-real/NN.json
// holds the forty questions, the part titles and the four scripts, transcribed with Whisper large-v3 and checked
// against the keys. Applied last in definitions.ts: the form gets the next content version, audio revision 4
// (assets/ielts-real-audio) and fresh Listening IDs; Reading, Writing and Speaking are unchanged. Open and finished
// attempts keep their own snapshot, so they keep the questions and recordings they started with.
// Server-side only: the JSON holds answers and scripts.
import f01 from "./ielts-real/01.json" with { type: "json" };
import f02 from "./ielts-real/02.json" with { type: "json" };
import f03 from "./ielts-real/03.json" with { type: "json" };
import f04 from "./ielts-real/04.json" with { type: "json" };
import f05 from "./ielts-real/05.json" with { type: "json" };
import f06 from "./ielts-real/06.json" with { type: "json" };
import f07 from "./ielts-real/07.json" with { type: "json" };
import f08 from "./ielts-real/08.json" with { type: "json" };
import f09 from "./ielts-real/09.json" with { type: "json" };
import f10 from "./ielts-real/10.json" with { type: "json" };
import f11 from "./ielts-real/11.json" with { type: "json" };
import f12 from "./ielts-real/12.json" with { type: "json" };
import { IELTS_REAL_AUDIO_REVISION } from "./audio-files.ts";
import { withVariants } from "./ielts-hard.ts";
import type { ExamDefinition, ExamQuestion } from "./types.ts";

type StoredQuestion = ExamQuestion & { listeningPart?: number };
/** `scripts[n]` is Part n+1 as heard, one turn or sentence group per paragraph. */
type RealForm = { source: string; listening: StoredQuestion[]; scripts: string[] };
const forms: Record<string, RealForm> = Object.fromEntries(
  [f01, f02, f03, f04, f05, f06, f07, f08, f09, f10, f11, f12].map((form, index) => [String(index + 1).padStart(2, "0"), form as unknown as RealForm]),
);
const formOf = (slug: string) => /^ielts-academic-(0[1-9]|1[0-2])$/.exec(slug)?.[1];

export function withRealListening(exam: ExamDefinition): ExamDefinition {
  const paper = exam.program === "ielts" ? formOf(exam.slug) : undefined;
  const form = paper ? forms[paper] : undefined;
  if (!form) return exam;
  const revised = structuredClone(exam);
  revised.version = exam.version + 1;
  revised.audioRevision = IELTS_REAL_AUDIO_REVISION;
  const listening = form.listening.map(stored => {
    const question: StoredQuestion = structuredClone(stored);
    delete question.listeningPart;
    withVariants(question);
    question.id = `${question.id}-r${revised.version}`;
    return question as ExamQuestion;
  });
  pairLetters(listening);
  revised.stages[0].questions = listening;
  // The answer-check stage shows the same Listening questions.
  revised.stages[1].questions = listening;
  revised.description = revised.description.replace(
    /^Original (revised )?practice form (\d+): four synthetic Listening recordings, three (full-length )?Reading passages/,
    (_, rev: string | undefined, number: string, full: string | undefined) => `${rev ? "Revised practice" : "Practice"} form ${number}: four recorded Listening sections, three original ${full ?? ""}Reading passages`,
  );
  return revised;
}

/**
 * "Choose TWO / THREE letters" (answer 1 of N … N of N): the recorded sets asked for the letters in alphabetical order;
 * IELTS accepts them in any order (2026-12-03). Every question of a set takes any keyed letter; the engine scores a
 * letter given more than once in the set once (`letters`). Typed sets ("in the order you hear them") keep their order.
 */
function pairLetters(questions: ExamQuestion[]) {
  for (let i = 0; i < questions.length; i++) {
    const size = Number(/\(answer 1 of (\d)\)/.exec(questions[i].prompt)?.[1] ?? 0);
    const set = questions.slice(i, i + size);
    if (size < 2 || set.length !== size || !set.every((question, at) => question.kind === "choice" && question.prompt.includes(`(answer ${at + 1} of ${size})`))) continue;
    const keys = set.flatMap(question => question.answers), ids = set.map(question => question.id);
    const word = size === 2 ? "two" : "three";
    set.forEach((question, at) => {
      question.answers = keys;
      question.letters = { ids, at };
      question.prompt = question.prompt.replace(`Give the ${word} letters in alphabetical order, one per question.`, `Give the ${word} letters in any order, one per question.`);
      question.explanation = `Answers: ${keys.join("; ")}, in any order. A letter given for more than one of these questions scores once.`;
    });
    i += size - 1;
  }
}

/** The four Listening scripts of a mock on audio revision 4, for practice mode after a question is checked. */
export function realListeningScripts(slug: string): string[] {
  const paper = formOf(slug);
  return paper ? forms[paper]?.scripts ?? [] : [];
}
