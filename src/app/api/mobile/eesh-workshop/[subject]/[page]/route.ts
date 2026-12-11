import { ApiError, apiFailure, apiUser, privateJson } from "@/lib/api";
import { practiceDuringMockAllowed } from "@/lib/local-pilot";
import { figureChoices, taskChoices } from "@/modules/eesh-workshop/catalog";
import { drillChoices, type DrillChoice, type EeshInsights } from "@/modules/eesh-workshop/contracts";
import { eeshForecast } from "@/modules/eesh-workshop/forecast";
import { EESH_FORMULAS, type FormulaSubject } from "@/modules/eesh-workshop/formulas-data";
import { eeshInsights } from "@/modules/eesh-workshop/insights";
import { workshopPage, type WorkshopPageId } from "@/modules/eesh-workshop/pages";
import { eeshStudentProgress } from "@/modules/eesh-workshop/service";
import { activeTimedSitting } from "@/modules/exams/active-sitting";
import { SITTING_TEXT, type DeckGate } from "../../../decks/gate";
import { openPapers } from "../../viewer";

type Context = { params: Promise<{ subject: string; page: string }> };
type Page = "drill" | "forecast" | Exclude<WorkshopPageId, "pace" | "grammar">;
const PAGES: readonly Page[] = ["drill", "forecast", "part2", "reading", "figures", "years", "plan", "formulas", "tools"];
const PRACTICE = new Set<Page>(["drill", "figures", "years", "part2", "reading"]);
// The years page's notice for an account without an open paper (src/modules/eesh-workshop/pages-view.tsx renders it as
// markup and cannot be imported here, so it is repeated and must follow it).
const YEARS_LOCKED = "Жилээр харьцуулахад бүх оны mock хэрэгтэй тул ЭЕШ багц эсвэл mock-ийн эрх шаардлагатай. Үнэгүй туршилтаас сэдвээр дасгал хийж болно.";

/** The page exists for this subject: the drill and the forecast for every subject, the Workshop pages as pages.ts lists
 * them (English has no Part II, figures or formulas; maths has no tools). The time-management trainer and the grammar
 * handbook have their own endpoints (pace/[exam], grammar). */
function pageOf(insights: EeshInsights, page: string): Page | null {
  if (!(PAGES as readonly string[]).includes(page)) return null;
  if (page === "drill" || page === "forecast") return page as Page;
  return workshopPage(insights.subject, page as WorkshopPageId) ? page as Page : null;
}
/** The years page's topics: drill questions in at least three years; `count` is the years the topic appeared. */
const yearChoices = (insights: EeshInsights): DrillChoice[] => insights.topics.filter(topic => topic.drill > 0 && topic.years.length >= 3)
  .map(topic => ({ value: "topic:" + topic.id, label: topic.label, group: topic.domain, count: topic.years.length, free: 0 }));

// The mobile app's counterpart of the ЭЕШ Workshop pages under /labs/eesh/<subject>/ (drill, figures, years, part2,
// reading, forecast, plan, formulas, tools), each read the way its page reads it, with the same names-and-counts-only rule:
// - drill, figures, years, part2, reading: the picker's choices with their counts across all papers and in the free paper
//   (drillChoices, figureChoices, the years topics, taskChoices) and how many papers the student may practise. Nothing of a
//   question is sent here: the questions come from GET /api/labs/eesh-drill and /api/labs/eesh-task and every answer is
//   checked by POST /api/exam-practice/<slug>/check, all unchanged, which check the papers' access and the open sitting on
//   each request. The app is told up front (`gate`) what those APIs would answer: an open timed sitting (unless the local
//   override allows practice), and on the years page an account with no open paper (the page's plan notice).
// - forecast: the subject's built 2027 forecast (topic names, chances, points, exercise-type labels; no question text) and
//   the topic names it refers to. Public like the page.
// - plan: the forecast's points per topic and the student's checked answers by topic and area (eeshStudentProgress), for
//   the planner's estimate (scorePlan, synced to the app).
// - formulas: the subject's formula sheet ordered by the insights' topic order, with each topic's facts. Public.
// - tools: nothing beyond the page's existence; the tools run on the device on the site's own data.
// Read-only.
export async function GET(request: Request, context: Context) {
  try {
    const user = await apiUser(request);
    const params = await context.params;
    const insights = eeshInsights(params.subject);
    const page = insights ? pageOf(insights, params.page) : null;
    const forecast = insights ? eeshForecast(insights.subject) : undefined;
    if (!insights || !page || ((page === "forecast" || page === "plan") && !forecast)) throw new ApiError(404, "Хуудас олдсонгүй.");
    const title = page === "drill" ? "Сэдвээр дасгал" : page === "forecast" ? `${forecast!.target} оны таамаг` : workshopPage(insights.subject, page)!.title;
    const head = { subject: insights.subject, label: insights.label, page, title };

    if (PRACTICE.has(page)) {
      const open = await openPapers(user.id, insights);
      if (page === "years" && !open) return privateJson({ ...head, gate: { status: "locked", title, text: YEARS_LOCKED } satisfies DeckGate });
      const sitting = practiceDuringMockAllowed() ? null : await activeTimedSitting(user.id);
      if (sitting) return privateJson({ ...head, gate: { status: "sitting", title, text: SITTING_TEXT, href: sitting.href } satisfies DeckGate });
      const choices = page === "drill" ? drillChoices(insights) : page === "figures" ? figureChoices(insights) : page === "years" ? yearChoices(insights) : taskChoices(insights, page as "part2" | "reading");
      return privateJson({
        ...head, gate: null, open, total: insights.papers, choices, years: insights.years,
        // The drill page shows the chosen topic's facts under its heading.
        ...(page === "drill" ? { topics: insights.topics.map(({ id, label, domain, years, recent, drill }) => ({ id, label, domain, years, recent, drill })) } : {}),
      });
    }
    if (page === "forecast") return privateJson({
      ...head, forecast, names: Object.fromEntries(insights.topics.map(topic => [topic.id, { label: topic.label, drill: topic.drill }])),
    });
    if (page === "plan") {
      const progress = await eeshStudentProgress(user.id, insights);
      return privateJson({
        ...head, target: forecast!.target, total: forecast!.format.points, progress, taskPage: insights.subject === "english" ? "reading" : "part2",
        topics: forecast!.topics.map(topic => ({ id: topic.id, label: topic.label, domain: topic.domain, points: topic.points, p: topic.p, drill: topic.drill })),
      });
    }
    if (page === "formulas") {
      const sections = EESH_FORMULAS[insights.subject as FormulaSubject] ?? [];
      const rank = new Map(insights.topics.map((topic, index) => [topic.id, index]));
      const byTopic = new Map(insights.topics.map(topic => [topic.id, topic]));
      return privateJson({
        ...head, years: insights.years.length,
        sections: sections.filter(section => byTopic.has(section.topic)).sort((a, b) => rank.get(a.topic)! - rank.get(b.topic)!).map(section => {
          const topic = byTopic.get(section.topic)!;
          return { topic: topic.id, label: topic.label, domain: topic.domain, years: topic.years.length, recent: topic.recent, drill: topic.drill, items: section.items };
        }),
      });
    }
    return privateJson(head);
  } catch (error) { return apiFailure(error); }
}
