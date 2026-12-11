import { ApiError, apiFailure, apiUser, privateJson } from "@/lib/api";
import { getDb } from "@/lib/db";
import { getExam } from "@/modules/content/published";
import { entranceSubjectFormats } from "@/modules/exams/entrance/subjects";
import { isFreeMock } from "@/modules/exams/free/catalog";
import { mockPaymentsEnabled, purchaseActive } from "@/modules/exams/payments";
import { MOCK_PRICE_LABEL, MOCK_PURCHASE_DAYS } from "@/modules/exams/pricing";
import { toeflMocks } from "@/modules/exams/toefl/catalog";
import type { ExamDefinition } from "@/modules/exams/types";
import { mockAccess } from "@/modules/subscriptions/mock-access";

const labels: Record<string, string> = {
  toefl: "TOEFL iBT", topik: "TOPIK · Солонгос хэл", hsk: "HSK · Хятад хэл", jlpt: "JLPT · N5/N4", entrance: "ЭЕШ · mock", sat: "Digital SAT", ielts: "IELTS Academic",
};
const minutes = (exam: ExamDefinition) => exam.stages.reduce((sum, stage) => sum + stage.seconds, 0) / 60;
/** The checkout page's one-line format of the paper. */
function format(exam: ExamDefinition) {
  if (exam.program === "topik") return `${exam.stages.reduce((sum, stage) => sum + stage.questions.length, 0)} асуулт · Солонгос audio-той сонсох · ${exam.stages.length > 2 ? "Бичих · " : ""}Унших · ${minutes(exam)} минут`;
  if (exam.program === "hsk") return `${exam.points} асуулт · Хятад audio-той сонсох · Унших · ${minutes(exam)} минут`;
  if (exam.program === "jlpt") return "Үгийн сан · Хэлзүй, унших · Япон Listening audio";
  if (exam.program === "entrance") return entranceSubjectFormats[exam.subject ?? "math"];
  if (exam.program === "sat") return "98 асуулт · Reading & Writing, Math · Стандарт цаг, завсарлага";
  // TOEFL from its catalogue (the website's checkout page still prints the IELTS line for it).
  const toefl = exam.program === "toefl" ? toeflMocks.find(mock => mock.slug === exam.slug) : undefined;
  if (toefl) return `${toefl.questions.reading + toefl.questions.listening + toefl.questions.writing + toefl.questions.speaking} асуулт · Reading, Listening, Writing, Speaking · ${toefl.minutes.lower}–${toefl.minutes.higher} мин`;
  return "40 Listening + 40 Reading · 2 Writing task · Speaking бичлэг";
}

// The mobile app's counterpart of /checkout/[slug] (src/app/checkout/[slug]/page.tsx): the same exam lookup, the
// student's own purchase row and the one access rule, as JSON. `state` names which of the page's three screens to
// show. A purchase counts only while it runs (purchaseActive: a 7-day one lapses and is bought again). Read-only; the
// order is created and confirmed through /api/mock-payments.
export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const user = await apiUser(request);
    const { slug } = await params;
    const exam = slug.length > 80 ? undefined : await getExam(slug);
    if (!exam) throw new ApiError(404, "Шалгалт олдсонгүй.");
    const summary = { slug: exam.slug, title: exam.title };
    // A free mock is never sold: every signed-in account sits it at no cost.
    if (isFreeMock(exam.slug)) return privateJson({ state: "free", exam: summary });
    const order = await getDb().mockPurchase.findUnique({ where: { userId_examSlug: { userId: user.id, examSlug: exam.slug } } });
    const access = await mockAccess(user.id, exam.slug, exam.program);
    const paid = Boolean(order && purchaseActive(order));
    if ((access.kind === "plan" || access.kind === "picked") && !paid) return privateJson({ state: "included", exam: summary, picked: access.kind === "picked" });
    const until = new Intl.DateTimeFormat("mn-MN", { timeZone: "Asia/Ulaanbaatar", dateStyle: "long", timeStyle: "short" });
    return privateJson({
      state: "checkout",
      exam: { ...summary, label: labels[exam.program] ?? labels.ielts, format: format(exam) },
      priceLabel: MOCK_PRICE_LABEL, days: MOCK_PURCHASE_DAYS,
      // The receipt of a running order; an unpaid or lapsed order only says whether its last test payment was declined.
      receipt: paid && order ? { id: order.id, amountMnt: order.amountMnt, legacy: order.provider === "LEGACY", until: order.expiresAt ? until.format(order.expiresAt) : null } : null,
      expired: Boolean(order && order.status === "PAID" && !paid),
      declined: order?.status === "DECLINED",
      picksLeft: access.kind === "pickable" && !paid ? access.month.limit - access.month.used : null,
      enabled: mockPaymentsEnabled(),
    });
  } catch (error) { return apiFailure(error); }
}
