import { ApiError, apiFailure, apiUser, privateJson } from "@/lib/api";
import { byLevel } from "@/modules/exam-practice/skills";
import { hskTestCardList } from "@/modules/hsk-tests/service";
import { jlptTestCardList } from "@/modules/jlpt-tests/service";
import { isLanguageExam, type LanguageExam } from "@/modules/language-decks/catalog";
import { topikTestCardList } from "@/modules/topik-tests/service";
import { topikReviewLibrary } from "@/modules/topik-writing/service";
import { deckGate } from "../../../decks/gate";
import { mobileLabMocks } from "../../../listening-lab/mock-sections";

type Context = { params: Promise<{ exam: string; skill: string }> };

// The mobile app's counterpart of the JLPT/HSK/TOPIK Workshop pages /labs/reading/[exam], /labs/listening/[exam] and
// /labs/writing/[exam] (HSK and TOPIK only; JLPT has no writing paper and answers 404, as the page does). The page's gate
// (that exam's plan, then no timed sitting) comes back as `gate`, with nothing else. Otherwise: the Workshop tests of the
// skill with this student's progress (the pages' own card lists), the mocks' part of that skill (`mobileLabMocks`, the
// pages' labMocks with the practice section the app opens; the listening page groups them by level), and on the TOPIK
// writing page the student's saved Writing Studio reviews (the page's own first read). The AI reading texts at the top of
// the reading page are not sent: they are a separate feature. Each test's runner reads GET
// /api/mobile/language-tests/[exam]/[skill]/[test]; its PATCH and recordings are the website's routes. Read-only.
const TITLE: Record<LanguageExam, string> = { jlpt: "JLPT", hsk: "HSK", topik: "TOPIK" };
const SKILLS = { reading: "Унших дасгал", listening: "Сонсох", writing: "Бичих" } as const;
type Skill = keyof typeof SKILLS;
const isSkill = (value: string): value is Skill => Object.hasOwn(SKILLS, value);
const cards = (userId: string, exam: LanguageExam, skill: "reading" | "listening") =>
  exam === "jlpt" ? jlptTestCardList(userId, skill) : exam === "hsk" ? hskTestCardList(userId, skill) : topikTestCardList(userId, skill);

export async function GET(request: Request, context: Context) {
  try {
    const user = await apiUser(request);
    const { exam, skill } = await context.params;
    if (!isLanguageExam(exam) || !isSkill(skill) || (skill === "writing" && exam === "jlpt")) throw new ApiError(404, "Хуудас олдсонгүй.");
    const gate = await deckGate(user.id, exam, `${TITLE[exam]} · ${SKILLS[skill]}`);
    if (gate) return privateJson({ gate });
    if (skill === "writing") {
      const [mocks, reviews] = await Promise.all([mobileLabMocks(user.id, exam, "writing"), exam === "topik" ? topikReviewLibrary(user.id) : Promise.resolve(null)]);
      return privateJson({ gate: null, exam, skill, tests: [], reviews, mocks: [{ title: exam === "topik" ? "Mock-уудын бичих хэсэг" : null, mocks }] });
    }
    const [tests, mocks] = await Promise.all([cards(user.id, exam, skill), mobileLabMocks(user.id, exam, skill)]);
    return privateJson({
      gate: null, exam, skill, tests, reviews: null,
      mocks: skill === "listening" ? byLevel(mocks) : [{ title: "Mock-ийн уншлага", mocks }],
    });
  } catch (error) { return apiFailure(error); }
}
