import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { requireUser } from "@/lib/session";
import { getDb } from "@/lib/db";
import { ApiError } from "@/lib/api";
import { accessMock } from "@/modules/exams/service";
import { MockAccessRequired } from "@/modules/exams/payments";
import type { ExamState } from "@/modules/exams/types";
import { ReviewView } from "@/modules/workspace/review";
import { speakingLabEnabled } from "@/lib/local-pilot";
export const metadata: Metadata = { title: "Review" };

export default async function ReviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireUser("/workspace/review");
  let attempt;
  try { attempt = await accessMock(id, user.id); }
  catch (error) {
    if (error instanceof MockAccessRequired) redirect("/checkout/" + error.slug);
    if (error instanceof ApiError && error.status === 404) notFound();
    // A stopped sitting keeps nothing to review: back to the list, which says so.
    if (error instanceof ApiError && error.status === 410) redirect("/workspace/review?ended=1");
    throw error;
  }
  // A sitting that is still open continues on the Workspace's timed screen.
  if (!attempt.report) redirect("/exams/attempts/" + attempt.id);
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
  // Reports saved before answerValues existed: take the keyed option values from the same snapshot.
  for (const review of attempt.report.reviews) if (!review.answerValues && keys.has(review.id)) review.answerValues = keys.get(review.id);
  // Format once on the server: browser locale support can differ from Node and break hydration.
  const finishedLabel = attempt.finishedAt ? new Intl.DateTimeFormat("mn-MN", { timeZone: "Asia/Ulaanbaatar", dateStyle: "medium", timeStyle: "short" }).format(new Date(attempt.finishedAt)) : "Дууссан";
  // The Speaking Lab report card is offered on IELTS results when the Lab's pilot switch is on.
  return <ReviewView attempt={attempt} options={options} labels={labels} finishedLabel={finishedLabel} examiner={attempt.program === "ielts" && speakingLabEnabled()} />;
}
