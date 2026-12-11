import { ApiError, apiFailure, apiUser, privateJson } from "@/lib/api";
import { practiceDuringMockAllowed } from "@/lib/local-pilot";
import { eeshPageInsights } from "@/modules/eesh-workshop/page-access";
import { activeTimedSitting } from "@/modules/exams/active-sitting";
import { isLanguageExam } from "@/modules/language-decks/catalog";
import { eeshSubjectOf, isPaceKey, PACE_COPY, type PaceExam } from "@/modules/pace/catalog";
import { paceMocks } from "@/modules/pace/service";
import { deckGate, SITTING_TEXT, type DeckGate } from "../../decks/gate";

type Context = { params: Promise<{ exam: string }> };
const TITLE = "Цагийн менежмент";

// The mobile app's counterpart of /labs/pace/<exam> (SAT, IELTS, TOEFL, JLPT, HSK, TOPIK) and /labs/eesh/<subject>/pace
// (key eesh-<subject>): the page's checks in the page's order as `gate` (JLPT, HSK and TOPIK: the exam's plan, then no
// timed sitting, as studyGate; then, for every exam, no timed sitting unless the local override allows practice), otherwise
// the picker's mocks with their sections, read by the page's loader (paceMocks, display only). A run is loaded and marked
// by GET and POST /api/labs/pace, unchanged, which check access, the plan and the sitting again. Read-only.
export async function GET(request: Request, context: Context) {
  try {
    const user = await apiUser(request);
    const { exam } = await context.params;
    if (!isPaceKey(exam)) throw new ApiError(404, "Хуудас олдсонгүй.");
    const subject = eeshSubjectOf(exam);
    const insights = subject ? eeshPageInsights(subject, "pace") : undefined;
    if (subject && !insights) throw new ApiError(404, "Хуудас олдсонгүй.");
    const eyebrow = insights ? `ЭЕШ · ${insights.label}` : PACE_COPY[exam as PaceExam].eyebrow;
    if (!subject && isLanguageExam(exam)) {
      const gate = await deckGate(user.id, exam, TITLE);
      if (gate) return privateJson({ exam, eyebrow, gate });
    }
    const sitting = practiceDuringMockAllowed() ? null : await activeTimedSitting(user.id);
    if (sitting) return privateJson({ exam, eyebrow, gate: { status: "sitting", title: TITLE, text: SITTING_TEXT, href: sitting.href } satisfies DeckGate });
    return privateJson({ exam, eyebrow, gate: null, mocks: await paceMocks(user.id, exam) });
  } catch (error) { return apiFailure(error); }
}
