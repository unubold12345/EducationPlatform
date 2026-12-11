import { ApiError, apiFailure, apiUser, privateJson } from "@/lib/api";
import { practiceDuringMockAllowed } from "@/lib/local-pilot";
import { activeTimedSitting } from "@/modules/exams/active-sitting";
import { freeTopic, isLessonBook, lessonBook, lockedTopic, publicTopic } from "@/modules/sat-workshop/lessons";
import { hasSatWorkshop, satWorkshopPlans } from "@/modules/sat-workshop/service";
import { SITTING_TEXT, type DeckGate } from "../../decks/gate";
import { mobileLabMocks } from "../../listening-lab/mock-sections";
import { FORMULA_SHEET } from "../formulas";

type Context = { params: Promise<{ book: string }> };

// The R&W and Math labs' card labels (src/modules/sat-workshop/test-page.tsx, which renders them as markup and cannot be
// imported here, so they are repeated and must follow it).
const ROUTE: Record<string, string> = { m1: "Эхний модуль", easy: "Хоёр дахь модуль · хөнгөн", hard: "Хоёр дахь модуль · хүнд" };
const TYPES = {
  rw: "Craft and Structure · Information and Ideas · Standard English Conventions · Expression of Ideas",
  math: "Algebra · Advanced Math · Problem-Solving and Data Analysis · Geometry and Trigonometry",
};

// The mobile app's counterpart of the SAT Workshop book pages: /labs/sat-rw and /labs/sat-math (three practice tests as
// module cards, then the SAT mocks' R&W or Math modules; ?topic= opens one module) and /labs/sat-expression and
// /labs/sat-desmos (a lesson book; ?topic= picks the topic, the first one by default; Desmos adds the formula sheet). The
// pages' own rules, checked the same way: a timed sitting closes the page (`gate`), the first topic is open to every
// signed-in student and the rest need the SAT plan, and only an open topic's rules and questions are sent, key-free
// (`publicTopic`); a locked one sends its title, tag, summary and count. Items are graded one at a time by
// POST /api/labs/sat-lessons, unchanged, which checks the plan and the sitting again. Read-only.
export async function GET(request: Request, context: Context) {
  try {
    const user = await apiUser(request);
    const { book: id } = await context.params;
    if (!isLessonBook(id)) throw new ApiError(404, "Workshop олдсонгүй.");
    const book = lessonBook(id), lab = id === "rw" || id === "math";
    const head = { id, title: book.title, eyebrow: `SAT · ${book.eyebrow}` };
    const sitting = practiceDuringMockAllowed() ? null : await activeTimedSitting(user.id);
    if (sitting) return privateJson({ book: head, gate: { status: "sitting", title: book.title, text: SITTING_TEXT, href: sitting.href } satisfies DeckGate });

    const plan = await hasSatWorkshop(user.id);
    const topics = book.topics.map((topic, index) => {
      const route = topic.id.slice(topic.id.indexOf("-") + 1);
      return { ...lockedTopic(topic), open: freeTopic(index) || plan,
        ...(lab ? { test: Number(topic.id.slice(1, topic.id.indexOf("-"))), route: ROUTE[route] ?? "" } : {}) };
    });
    // A lab without a known ?topic= is its card list; a lesson book falls back to its first topic, as the pages do.
    const asked = new URL(request.url).searchParams.get("topic");
    const found = book.topics.findIndex(topic => topic.id === asked);
    const index = lab ? found : Math.max(0, found);
    const chosen = index >= 0 ? { index, topic: topics[index].open ? publicTopic(book.topics[index]) : null } : null;
    return privateJson({
      book: head, gate: null, plans: satWorkshopPlans(), topics, chosen,
      ...(lab && !chosen ? { types: TYPES[id], mocks: await mobileLabMocks(user.id, "sat", id) } : {}),
      ...(id === "desmos" ? { formulas: FORMULA_SHEET } : {}),
    });
  } catch (error) { return apiFailure(error); }
}
