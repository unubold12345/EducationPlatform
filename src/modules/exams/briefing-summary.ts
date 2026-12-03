import { MOCK_PRICE_TERM } from "./pricing.ts";
import type { ExamDefinition, ExamStage } from "./types.ts";
import { entranceSubjectLabels, subjectFromSlug } from "./entrance/subjects.ts";
import { isFreeMock } from "./free/catalog.ts";
import { salePlanFor } from "../subscriptions/plans.ts";
import { listeningParts } from "./audio-files.ts";

/** A recorded Listening stage's track length and what the rest of its official window is for (2026-12-03): the
 * section keeps the official time, and the learner knows the remainder is for checking answers. */
export function listeningNote(exam: Pick<ExamDefinition, "slug" | "program" | "audioRevision">, stage: ExamStage): string | undefined {
  if (!["ielts", "jlpt", "hsk", "topik"].includes(exam.program) || !(stage.kind === "listening" || /-l$/.test(stage.id))) return undefined;
  const parts = listeningParts(exam.slug, exam.audioRevision ?? 1);
  // 4 × 450 s is listeningParts' stand-in for a paper without a timing catalogue: say nothing rather than guess.
  if (!parts.length || parts.every(part => part === 450)) return undefined;
  const seconds = parts.reduce((sum, part) => sum + part, 0);
  const rest = Math.round((stage.seconds - seconds) / 60);
  return rest >= 2 ? `бичлэг ≈ ${Math.round(seconds / 60)} мин, үлдсэн ≈ ${rest} мин хариугаа шалгах` : undefined;
}

export type BriefingFact = { label: string; value: string };

export type MockBriefingSummary = {
  eyebrow: string;
  chips: string[];
  facts: BriefingFact[];
  priceNote: string;
  scoreNote: string;
  totalSeconds: number;
  breakSeconds: number;
  deliveredQuestions: number;
};

export function formatExamDuration(seconds: number) {
  const totalMinutes = Math.round(seconds / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return hours ? `${hours}ц${minutes ? " " + minutes + "м" : ""}` : `${minutes}м`;
}

function questionsFor(stage: ExamStage) {
  return stage.variants ? stage.variants.lower.length : stage.questions.length;
}

function uniqueQuestionCount(stages: ExamStage[], kinds: ExamStage["kind"][]) {
  const ids = new Set<string>();
  stages.filter(stage => kinds.includes(stage.kind)).forEach(stage => stage.questions.forEach(question => ids.add(question.id)));
  return ids.size;
}

export function mockBriefingSummary(exam: ExamDefinition): MockBriefingSummary {
  const totalSeconds = exam.stages.reduce((sum, stage) => sum + stage.seconds, 0);
  const breakSeconds = exam.stages.filter(stage => stage.kind === "break").reduce((sum, stage) => sum + stage.seconds, 0);
  const activeSeconds = totalSeconds - breakSeconds;

  // A free half mock is open to every signed-in account; other mocks come with their exam's own plan (owner rule 2026-11-20).
  const free = isFreeMock(exam.slug);
  const family = salePlanFor(exam.program)?.shortTitle.replace(/ Basic$/, "");
  const priceNote = free ? "Үнэгүй · бүртгэлтэй бүх хүнд" : `${MOCK_PRICE_TERM} эсвэл ${family ?? "сарын"} багц`;
  if (exam.program === "sat") {
    const deliveredQuestions = exam.stages.reduce((sum, stage) => sum + questionsFor(stage), 0);
    const modules = exam.stages.filter(stage => stage.kind === "questions").length;
    const pause = breakSeconds ? ` + ${breakSeconds / 60}м завсарлага` : "";
    return {
      eyebrow: free ? "Үнэгүй хагас mock · Digital SAT" : "Бүтэн mock · Digital SAT",
      chips: [`${deliveredQuestions} асуулт`, `${modules} модуль`, `${formatExamDuration(activeSeconds)}${pause}`, "Raw оноо"],
      facts: [
        { label: "Асуулт", value: `${deliveredQuestions}` },
        { label: "Модуль", value: `${modules}${pause}` },
        { label: "Хугацаа", value: `${formatExamDuration(totalSeconds)} нийт` },
        { label: "Үр дүн", value: "Raw оноо" },
      ],
      priceNote,
      scoreNote: "SAT raw оноо; 1600 хөрвүүлэлтгүй.",
      totalSeconds,
      breakSeconds,
      deliveredQuestions,
    };
  }

  if (exam.program === "entrance") {
    const questions = exam.stages.flatMap(stage => stage.questions);
    const choices = questions.filter(question => question.kind === "choice").length;
    const tasks = exam.stages.flatMap(stage => stage.groups ?? []).filter(group => group.pageMode === "group").length;
    const subject = exam.subject ?? subjectFromSlug(exam.slug) ?? "math";
    const label = entranceSubjectLabels[subject].toUpperCase();
    const structure = subject === "english" ? "Part I + Part II" : `${choices} сонгох + ${tasks} ${subject === "math" || subject === "physics" ? "бодолт" : "бүтээх"}`;
    return {
      eyebrow: `ЭЕШ · ${label} · mock`,
      chips: [`${questions.length} хариулт`, structure, `${formatExamDuration(totalSeconds)}`, `${exam.points ?? 100} оноо`],
      facts: [
        { label: "Хариулт", value: `${questions.length}` },
        { label: "Бүтэц", value: structure },
        { label: "Хугацаа", value: `${formatExamDuration(totalSeconds)}` },
        { label: "Оноо", value: `${exam.points ?? 100}` },
      ],
      priceNote: `${MOCK_PRICE_TERM} эсвэл ЭЕШ багц`,
      scoreNote: "Зөв хариултын оноо; албан ЭЕШ-ийн оноо биш.",
      totalSeconds,
      breakSeconds,
      deliveredQuestions: questions.length,
    };
  }

  const readingListening = uniqueQuestionCount(exam.stages, ["listening", "questions"]);
  const writingTasks = exam.stages.filter(stage => stage.kind === "writing").reduce((sum, stage) => sum + stage.questions.length, 0);
  const speakingStages = exam.stages.filter(stage => stage.kind === "speaking").length;
  return {
    eyebrow: free ? "Үнэгүй хагас mock · IELTS Academic" : "Бүтэн mock · IELTS Academic",
    chips: [`${readingListening} асуулт`, `${writingTasks} бичих даалгавар`, `${speakingStages} Speaking хэсэг`, "AI band"],
    facts: [
      { label: "Асуулт", value: `${readingListening} + ${writingTasks} даалгавар` },
      { label: "Чадвар", value: "4" },
      { label: "Хугацаа", value: formatExamDuration(totalSeconds) },
      { label: "Үр дүн", value: free ? "Оноо + AI band" : "4 чадварын band" },
    ],
    priceNote,
    scoreNote: "Writing, Speaking-ийг шалгалтын дараа AI үнэлж band өгнө.",
    totalSeconds,
    breakSeconds,
    deliveredQuestions: readingListening,
  };
}
