import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { listeningLabEnabled } from "@/lib/local-pilot";
import { getSession } from "@/lib/session";
import { labMocks } from "@/modules/exam-practice/lab-mocks";
import { LabMockPage } from "@/modules/exam-practice/lab-mock-page";
import { hasExamWorkshop, workshopPlanNames } from "@/modules/subscriptions/mock-access";
import { ListeningTestList } from "@/modules/toefl-listening/test-list";
import { FREE_LISTENING_TESTS, testMinutes, testQuestions, toeflListeningTests } from "@/modules/toefl-listening/tests";
import { listeningTestCards } from "@/modules/toefl-listening/tests-service";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "TOEFL сонсгол · Workshop", robots: { index: false, follow: false } };

// Workshop → TOEFL → Listening. Since 2026-12-01 (owner request "make 10 full listenings for toefl listening workshop")
// ten full TOEFL Listening sections come first: Module 1 and a routed Module 2 each, with their own recordings, the
// first open to every account and the rest with a plan that opens the TOEFL Workshop (the test page, its API and its
// recordings check again). Then the listening of the nine TOEFL mocks (2026-11-19), each opened in the lab mock page
// (practice mode narrowed to listening) with the usual access (purchase or the TOEFL plan). Guests see both lists.
export default async function ToeflListeningPage() {
  if (!listeningLabEnabled()) notFound();
  const session = await getSession();
  const userId = session?.user.id ?? null;
  const [mocks, open, cards] = await Promise.all([
    labMocks(session?.user.id, "toefl", "listening"), userId ? hasExamWorkshop(userId, "toefl") : false, userId ? listeningTestCards(userId) : null,
  ]);
  const tests = toeflListeningTests.map((test, index) => ({
    id: test.id, number: test.number, summary: test.summary, talks: test.talks, questions: testQuestions(test), minutes: testMinutes(test),
    open: open || index < FREE_LISTENING_TESTS, state: cards?.[test.id] ?? null,
  }));
  const locked = tests.filter(test => !test.open).length;
  return <LabMockPage exam="toefl" eyebrow="Listening · TOEFL iBT" title="TOEFL сонсгол" lead="Жинхэнэ шалгалтын дэг журамтай бүтэн Listening тестүүд, дараа нь mock-уудын Listening хэсэг цаггүй дадлагаар."
    mocksTitle="Mock-уудын Listening (цаггүй)" mocks={mocks}
    before={<ListeningTestList tests={tests} lockedHref={userId ? "/workspace/plans?exam=toefl" : "/login?next=" + encodeURIComponent("/labs/toefl-listening")}
      lockedNote={`Бусад ${locked} тест ${workshopPlanNames("toefl")} багцад нээгдэнэ.${userId ? "" : " Багцтай бол нэвтэрнэ үү."}`} />} />;
}
