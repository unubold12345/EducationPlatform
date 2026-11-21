import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSession } from "@/lib/session";
import { eeshPageInsights, eeshPageMetadata } from "@/modules/eesh-workshop/page-access";
import { EeshToolsView } from "@/modules/eesh-workshop/pages-view";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ subject: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return eeshPageMetadata((await params).subject, "tools");
}

// Workshop → ЭЕШ → subject tools (owner request 2026-11-20): chemistry balancer, molar mass and elements quiz; physics unit
// conversions; biology Punnett squares; English word forms and phrases. Browser-only on this site's own data; English words
// are saved to the vocabulary bank only through its own API, for a signed-in student.
export default async function EeshToolsPage({ params }: Props) {
  const insights = eeshPageInsights((await params).subject, "tools");
  if (!insights) notFound();
  return <EeshToolsView insights={insights} viewer={{ signedIn: Boolean(await getSession()), open: 0 }} />;
}
