import "server-only";
import type { Metadata } from "next";
import { getSession } from "@/lib/session";
import { mocksFor } from "@/modules/exams/entrance/catalog";
import { hubAccess } from "@/modules/subscriptions/mock-access";
import type { EeshInsights } from "./contracts";
import { eeshInsights } from "./insights";
import { workshopPage, type WorkshopPageId } from "./pages";

/** Who is viewing a Workshop page: signed in or not, and how many of the subject's mocks they may practise. Only counts:
 * the drill, task and check APIs decide on every question. */
export async function eeshViewer(insights: EeshInsights) {
  const session = await getSession();
  if (!session) return { userId: null, signedIn: false, open: 0 } as const;
  const papers = mocksFor(insights.subject);
  const access = await hubAccess(session.user.id, papers.map(paper => paper.slug), "entrance");
  return { userId: session.user.id, signedIn: true, open: papers.filter(paper => access.practice(paper.slug)).length } as const;
}
/** The subject's insights when this Workshop page exists for it (English has no Part II page, maths no tools...). */
export function eeshPageInsights(subject: string, id: WorkshopPageId) {
  const insights = eeshInsights(subject);
  return insights && workshopPage(insights.subject, id) ? insights : undefined;
}
export function eeshPageMetadata(subject: string, id: WorkshopPageId): Metadata {
  const insights = eeshPageInsights(subject, id);
  return { title: insights ? `${insights.label} · ${workshopPage(insights.subject, id)!.title} · ЭЕШ Workshop` : "ЭЕШ Workshop", robots: { index: false, follow: false } };
}
