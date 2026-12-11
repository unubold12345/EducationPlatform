import { ApiError, apiFailure, apiUser, privateJson } from "@/lib/api";
import { eeshPageInsights } from "@/modules/eesh-workshop/page-access";
import { findHandbookTopic, HANDBOOK } from "@/modules/english-grammar/handbook";
import { isHandbookExam, usedIn, type HandbookExam } from "@/modules/english-grammar/handbook-shared";
import { allMockCounts, mockCounts } from "@/modules/english-grammar/mock-index";
import { grammarSitting, handbookPlans, handbookScope, topicMocks, topicOpen } from "@/modules/english-grammar/service";
import { grammarGroup, IELTS_USE_LABELS } from "@/modules/english-grammar/taxonomy";
import { lockedTopic, publicTopic } from "@/modules/sat-workshop/lessons";
import { SITTING_TEXT, type DeckGate } from "../decks/gate";

// Which tab of the plans page a locked topic's button opens (the page's PLANS_HREF).
const PLANS_EXAM: Record<HandbookExam | "all", string | null> = { all: null, eesh: "entrance", sat: "sat", toefl: "toefl", ielts: "ielts" };
const NONE = { eesh: 0, sat: 0, toefl: 0 };

// The mobile app's counterpart of the English grammar handbook pages, read the way their loader (loadHandbook in
// src/modules/english-grammar/handbook-page.tsx, which reads the browser session and cannot serve the app) reads them, with
// the same service functions: ?exam= is the page (ielts | toefl for /labs/grammar?exam=, sat for /labs/sat-grammar, eesh
// for /labs/eesh/english/grammar, none for /labs/grammar alone) and holds that exam's topics only; ?topic= picks the topic,
// the exam's first when missing or not used by it. A timed sitting closes the page (`gate`). Each group's first topic is
// open to every account, the rest follow the plan (`topicOpen` with the page's exam); a locked topic sends its names,
// summary and counts only, an open one its rules and key-free items (`publicTopic`). The Mock tab lists the topic's mock
// questions under each mock's own access (`topicMocks`); a question is read by GET /api/labs/grammar-mock and checked
// through that mock's practice routes, and the handbook's items by POST /api/labs/grammar-lessons, all unchanged. Read-only.
export async function GET(request: Request) {
  try {
    const user = await apiUser(request);
    const params = new URL(request.url).searchParams;
    const asked = params.get("exam");
    const exam = isHandbookExam(asked) ? asked : null;
    if (exam === "eesh" && !eeshPageInsights("english", "grammar")) throw new ApiError(404, "Хуудас олдсонгүй.");
    const sitting = await grammarSitting(user.id);
    if (sitting) return privateJson({ exam, gate: { status: "sitting", title: "Англи хэлний дүрэм", text: SITTING_TEXT, href: sitting.href } satisfies DeckGate });

    const scope = await handbookScope(user.id), counts = allMockCounts();
    const every = HANDBOOK.map(topic => ({
      ...lockedTopic(topic), group: topic.meta.group, groupTitle: grammarGroup(topic.meta.group).title, level: topic.meta.level,
      open: topicOpen(scope, topic.id, exam), mocks: counts[topic.id] ?? NONE, ielts: topic.meta.ielts ?? [],
    }));
    const entries = exam ? every.filter(entry => usedIn(entry, exam)) : every;
    const index = Math.max(0, entries.findIndex(entry => entry.id === params.get("topic")));
    const entry = entries[index], topic = findHandbookTopic(entry.id)!.topic;
    const all = await topicMocks(user.id, topic.id);
    const mocks = !exam ? all : exam === "ielts" ? { entries: [], locked: NONE }
      : { entries: all.entries.filter(item => item.exam === exam), locked: { ...NONE, [exam]: all.locked[exam] } };
    const shown = entry.open ? publicTopic(topic) : null;
    return privateJson({
      exam, gate: null, entries, index,
      topic: {
        id: topic.id, title: topic.title, tag: topic.tag, level: topic.meta.level, group: grammarGroup(topic.meta.group).title,
        summary: topic.summary, count: topic.items.length,
        ...(shown ? { forms: topic.forms ?? null, points: shown.points, tip: shown.tip, items: shown.items } : {}),
      },
      open: entry.open,
      // Where the topic shows up: the mocks' question counts and the IELTS parts it earns marks in (the page's ExamUse).
      uses: { ...mockCounts(topic.id), ielts: (topic.meta.ielts ?? []).map(use => IELTS_USE_LABELS[use]) },
      mocks, plans: handbookPlans(topic.id, exam), plansExam: PLANS_EXAM[exam ?? "all"],
    });
  } catch (error) { return apiFailure(error); }
}
