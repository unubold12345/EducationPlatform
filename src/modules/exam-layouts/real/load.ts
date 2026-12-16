import "server-only";
import { getExam } from "@/modules/content/published";
import { findExam } from "@/modules/exams/definitions";
import { createExamState, stageFor, stageSeconds } from "@/modules/exams/engine";
import { snapshotAudioRevision } from "@/modules/exams/audio-files";
import type { EntranceSubject, ExamProgram, ExamStage, PublicStage } from "@/modules/exams/types";
import { previewMock } from "./catalog";

export type PreviewExam = {
  slug: string; title: string; program: ExamProgram; subject?: EntranceSubject; audioRevision: number;
  stageIndex: number; timeline: { title: string; seconds: number; kind: ExamStage["kind"] }[]; stage: PublicStage;
};

/**
 * One stage of a listed mock, answer-free: the same fields the sitting API sends (service.ts `publicMock`), on the
 * lower route where a stage has two. The published revision when the database answers, the deployed paper otherwise.
 */
export async function loadPreview(slug: string, at: number): Promise<PreviewExam | null> {
  if (!previewMock(slug)) return null;
  const definition = await getExam(slug).catch(() => findExam(slug));
  if (!definition) return null;
  const state = createExamState(definition, Date.now());
  state.stageIndex = Math.min(Math.max(0, Math.trunc(at) || 0), definition.stages.length - 1);
  const current = stageFor(state)!;
  const stage: PublicStage = {
    id: current.id, title: current.title, seconds: stageSeconds(state, state.stageIndex), kind: current.kind, instructions: current.instructions, passages: current.passages,
    groups: current.variants ? current.groups?.filter(group => current.questions.some(question => question.groupId === group.id)) : current.groups,
    questions: current.questions.map(({ id, number, domain, prompt, passage, options, kind, maxWords, minWords, figure, points, groupId, optionLabels, compactOptions, matcher, context, hsk, toefl, topik, window }) => ({
      id, number, domain, prompt, passage, options, kind, maxWords, minWords, points, groupId, optionLabels, compactOptions, matcher, context,
      ...(figure ? { figure } : {}), ...(hsk ? { hsk } : {}), ...(toefl ? { toefl } : {}), ...(topik ? { topik } : {}), ...(window ? { window } : {}),
    })),
  };
  return {
    slug, title: definition.title, program: definition.program, subject: definition.subject, audioRevision: snapshotAudioRevision(definition) ?? 1,
    stageIndex: state.stageIndex, timeline: definition.stages.map(({ title, kind }, index) => ({ title, seconds: stageSeconds(state, index), kind })), stage,
  };
}
