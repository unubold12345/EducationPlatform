import "server-only";
import type { EeshInsights } from "@/modules/eesh-workshop/contracts";
import { mocksFor } from "@/modules/exams/entrance/catalog";
import { hubAccess } from "@/modules/subscriptions/mock-access";

/**
 * How many of the subject's papers this student may practise: the count eeshViewer gives the ЭЕШ Workshop pages
 * (src/modules/eesh-workshop/page-access.ts), which reads the browser session and cannot serve the app. A count only: the
 * drill, task and check APIs decide on every question.
 */
export async function openPapers(userId: string, insights: EeshInsights) {
  const papers = mocksFor(insights.subject);
  const access = await hubAccess(userId, papers.map(paper => paper.slug), "entrance");
  return papers.filter(paper => access.practice(paper.slug)).length;
}
