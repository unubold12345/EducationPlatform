import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { WorkshopLocked } from "@/components/workshop-locked";
import { readingLabEnabled } from "@/lib/local-pilot";
import { getSession } from "@/lib/session";
import { hasExamWorkshop } from "@/modules/subscriptions/mock-access";
import { ToeflTestRunner } from "@/modules/reading-lab/toefl-test-runner";
import { findToeflTest, freeToeflTest, publicToeflTest } from "@/modules/reading-lab/toefl-tests";
import { toeflTestState } from "@/modules/reading-lab/toefl-tests-service";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ test: string }> };

const testFor = (slug: string) => /^(0[1-9]|10)$/.test(slug) ? findToeflTest("toefl-reading-" + slug) : null;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { test } = await params;
  return { title: `TOEFL Reading Test ${test} · Workshop`, robots: { index: false, follow: false } };
}

// Workshop → TOEFL → Reading → one of the ten full Reading tests (owner request 2026-11-30). Sign-in is needed (progress
// lives on the account); the first test is open to every account, the others need a plan that opens the TOEFL Workshop,
// and the test API checks the same again. The page sends the test without its key.
export default async function ToeflReadingTestPage({ params }: Props) {
  if (!readingLabEnabled()) notFound();
  const { test: slug } = await params;
  const test = testFor(slug);
  if (!test) notFound();
  const path = `/labs/toefl-reading/${slug}`;
  // The proxy already sends a guest on /labs/* to sign-in; this is the page's own check.
  const session = await getSession();
  if (!session) redirect("/login?next=" + encodeURIComponent(path));
  if (!freeToeflTest(test.id) && !await hasExamWorkshop(session.user.id, "toefl")) return <WorkshopLocked exam="toefl" title={`TOEFL Reading Test ${slug}`} path={path} signedIn />;
  const { state, now } = await toeflTestState(session.user.id, test);
  return <ToeflTestRunner test={publicToeflTest(test)} initialState={state} serverNow={now} />;
}
