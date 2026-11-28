import { AI_GROUPS, type FullGroup, type FullQuestion, type Passage } from "./contracts.ts";

type Unnumbered<T> = T extends unknown ? Omit<T, "id"> : never;
export type DraftGroup = Omit<FullGroup, "questions"> & { questions: Unnumbered<FullQuestion>[] };
export type DraftPassage = Passage & { groups: DraftGroup[] };

export function statements(items: [prompt: string, answer: 0 | 1 | 2, explanation: string, evidence?: string][]): DraftGroup {
  return {
    ...AI_GROUPS.tfng,
    questions: items.map(([prompt, answer, explanation, evidence]) => ({
      kind: "tfng", prompt, answer, explanation, ...(evidence ? { evidence } : {}),
    })),
  };
}

export function completion(items: [prompt: string, answer: string | string[], evidence: string, explanation: string][]): DraftGroup {
  return {
    ...AI_GROUPS.gap,
    questions: items.map(([prompt, answer, evidence, explanation]) => ({
      kind: "gap", prompt, answers: typeof answer === "string" ? [answer] : answer, evidence, explanation,
    })),
  };
}

export function choices(items: [prompt: string, options: [string, string, string, string], answer: number, evidence: string, explanation: string][]): DraftGroup {
  return {
    ...AI_GROUPS.choice,
    questions: items.map(([prompt, options, answer, evidence, explanation]) => ({
      kind: "choice", prompt, options, answer, evidence, explanation,
    })),
  };
}

export function information(items: [prompt: string, answer: number, evidence: string, explanation: string][]): DraftGroup {
  return {
    instruction: "Which paragraph contains the following information? You may use any letter more than once.",
    labels: "paragraph",
    questions: items.map(([prompt, answer, evidence, explanation]) => ({
      kind: "match", prompt, answer, evidence, explanation,
    })),
  };
}
