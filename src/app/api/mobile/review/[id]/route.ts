import { apiFailure, apiUser, privateJson } from "@/lib/api";
import { getDb } from "@/lib/db";
import { accessMock } from "@/modules/exams/service";
import { MockAccessRequired } from "@/modules/exams/payments";
import type { ExamState } from "@/modules/exams/types";
import { speakingLabEnabled } from "@/lib/local-pilot";
import { rawBand } from "@/modules/exams/ai-grading/contracts";

type Context = { params: Promise<{ id: string }> };

// The mobile app's counterpart of /workspace/review/[id]: one finished mock of this student with its report,
// read through the page's own access check (`accessMock`), plus the printed choices of the reviewed questions
// and their printed labels from the attempt's own snapshot, the keyed option values of reports saved before
// answerValues existed, and the finish time as the page formats it. The AI Writing and Speaking grades come from
// /api/mock-attempts/[id]/grade, as on the page.
// Where the page sends the student to checkout this answers 402 with `checkout` (the mock's slug); where the
// sitting is still open, and the page continues on the timed screen, 409 with `attempt` (its id) and no report.
// Read-only.
export async function GET(request: Request, context: Context) {
  try {
    const user = await apiUser(request);
    const { id } = await context.params;
    let attempt;
    try { attempt = await accessMock(id, user.id); }
    catch (error) {
      if (error instanceof MockAccessRequired) return privateJson({ error: error.message, checkout: error.slug }, 402);
      throw error;
    }
    if (!attempt.report) return privateJson({ error: "Шалгалт дуусаагүй байна.", attempt: attempt.id }, 409);
    // The printed choices come from this attempt's own snapshot, after access was confirmed above.
    const row = await getDb().mockAttempt.findFirst({ where: { id, userId: user.id }, select: { state: true } });
    const reviewed = new Set(attempt.report.reviews.map(review => review.id));
    const options: Record<string, string[]> = {};
    // Printed option labels where the paper numbers its choices (ЭЕШ English Part II: 1–5), not A–E.
    const labels: Record<string, string[]> = {};
    const keys = new Map<string, string[]>();
    for (const stage of (row?.state as unknown as ExamState | undefined)?.definition.stages ?? []) {
      for (const question of [...stage.questions, ...(stage.variants?.lower ?? []), ...(stage.variants?.higher ?? [])]) {
        if (reviewed.has(question.id) && question.options?.length) options[question.id] = question.options;
        if (reviewed.has(question.id) && question.optionLabels?.length) labels[question.id] = question.optionLabels;
        if (question.kind === "choice") keys.set(question.id, question.answers);
      }
    }
    // Reports saved before answerValues existed: take the keyed option values from the same snapshot (the report
    // already carries this attempt's keys after it finished, as on the page).
    for (const review of attempt.report.reviews) if (!review.answerValues && keys.has(review.id)) review.answerValues = keys.get(review.id);
    const finishedLabel = attempt.finishedAt ? new Intl.DateTimeFormat("mn-MN", { timeZone: "Asia/Ulaanbaatar", dateStyle: "medium", timeStyle: "short" }).format(new Date(attempt.finishedAt)) : "Дууссан";
    // IELTS Listening and Reading bands from the raw scores, as the grades panel converts them (a full 40-question section only).
    const section = (title: string) => attempt.report?.sections.find(item => item.title === title);
    const listening = section("Listening"), reading = section("Academic Reading");
    const bands = attempt.program === "ielts" ? {
      listening: listening ? rawBand("Listening", listening.correct, listening.total) : null,
      reading: reading ? rawBand("Academic Reading", reading.correct, reading.total) : null,
    } : null;
    // The Speaking Lab report card is offered on IELTS results when the Lab's pilot switch is on.
    return privateJson({ attempt, options, labels, finishedLabel, bands, examiner: attempt.program === "ielts" && speakingLabEnabled() });
  } catch (error) { return apiFailure(error); }
}
