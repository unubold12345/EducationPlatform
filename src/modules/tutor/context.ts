import { makeReport } from "../exams/engine.ts";
import type { ExamState } from "../exams/types.ts";
import type { TutorContext } from "./contracts.ts";

/**
 * What the mathematics tutor is told about one SAT Math question of a finished attempt, or null when the attempt has
 * no such question. The model cannot see the SVG, and some items give their angles, points or graph only in the
 * figure ("In the figure, lines ℓ and m are parallel"), so it gets the figure's alt text, which never states the key,
 * and the choices ("Which equation defines f?"). A hint drops the answer and explanation afterwards (2026-11-30).
 */
export function tutorContext(state: ExamState, questionId: string): TutorContext | null {
  const q = makeReport(state).reviews.find(item => item.id === questionId && item.id.startsWith("sat-math"));
  if (!q) return null;
  const options = state.definition.stages.flatMap(stage => [...stage.questions, ...Object.values(stage.variants ?? {}).flat()])
    .find(item => item.id === q.id)?.options;
  return {
    title: state.definition.title, prompt: q.prompt, ...(q.figure?.kind === "image" ? { figure: q.figure.alt } : {}),
    ...(options?.length ? { options } : {}), selected: q.selected, answer: q.answer, explanation: q.explanation, review: true,
  };
}
