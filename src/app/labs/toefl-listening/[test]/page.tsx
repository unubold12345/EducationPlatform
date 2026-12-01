import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { WorkshopLocked } from "@/components/workshop-locked";
import { listeningLabEnabled } from "@/lib/local-pilot";
import { getSession } from "@/lib/session";
import { hasExamWorkshop } from "@/modules/subscriptions/mock-access";
import { ListeningTestRunner } from "@/modules/toefl-listening/test-runner";
import { findListeningTest, freeListeningTest, publicListeningTest } from "@/modules/toefl-listening/tests";
import { listeningTestState } from "@/modules/toefl-listening/tests-service";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ test: string }> };

const testFor = (slug: string) => /^(0[1-9]|10)$/.test(slug) ? findListeningTest("toefl-listening-" + slug) : null;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { test } = await params;
  return { title: `TOEFL Listening Test ${test} · Workshop`, robots: { index: false, follow: false } };
}

// Workshop → TOEFL → Listening → one of the ten full Listening tests (owner request 2026-12-01). Sign-in is needed
// (progress lives on the account); the first test is open to every account, the others need a plan that opens the
// TOEFL Workshop, and the test API and the recordings check the same again. The page sends the test without its key
// or scripts.
export default async function ToeflListeningTestPage({ params }: Props) {
  if (!listeningLabEnabled()) notFound();
  const { test: slug } = await params;
  const test = testFor(slug);
  if (!test) notFound();
  const path = `/labs/toefl-listening/${slug}`;
  // The proxy already sends a guest on /labs/* to sign-in; this is the page's own check.
  const session = await getSession();
  if (!session) redirect("/login?next=" + encodeURIComponent(path));
  if (!freeListeningTest(test.id) && !await hasExamWorkshop(session.user.id, "toefl")) return <WorkshopLocked exam="toefl" title={`TOEFL Listening Test ${slug}`} path={path} signedIn />;
  const { state, review, now } = await listeningTestState(session.user.id, test);
  return <ListeningTestRunner test={publicListeningTest(test)} initial={{ state, review }} serverNow={now} />;
}
