import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { readingLabEnabled } from "@/lib/local-pilot";
import { getSession } from "@/lib/session";
import { labMocks } from "@/modules/exam-practice/lab-mocks";
import { ReadingLab } from "@/modules/reading-lab/client";
import { readingLibrary } from "@/modules/reading-lab/service";
import { ToeflTestList } from "@/modules/reading-lab/toefl-test-list";
import { FREE_TOEFL_TESTS, testMinutes, testQuestions, toeflReadingTests } from "@/modules/reading-lab/toefl-tests";
import { toeflTestCards } from "@/modules/reading-lab/toefl-tests-service";
import { hasExamWorkshop, workshopPlanNames } from "@/modules/subscriptions/mock-access";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "TOEFL уншлага · Workshop", robots: { index: false, follow: false } };

// Workshop → TOEFL → Reading. Since 2026-11-30 (owner request "make 10 real full toefl reading test") ten full TOEFL
// Reading sections come first: Module 1 and a routed Module 2 each, the first open to every account and the rest with a
// plan that opens the TOEFL Workshop (the test page and its API check again). Then the nine TOEFL mocks' reading
// (2026-11-19), each opened in the lab mock page with the usual access (purchase or the TOEFL plan), and since 2026-11-24
// (owner request "add reading from files for TOEFL reading") the student's own practices in the TOEFL format: Complete the
// Words and academic-passage questions made from a file, page photos, pasted text or a topic, with the IELTS Reading
// Lab's credits, daily limit and practice library (one library for both exams). There are no TOEFL samples.
export default async function ToeflReadingPage() {
  if (!readingLabEnabled()) notFound();
  const session = await getSession();
  const userId = session?.user.id ?? null;
  const [library, mocks, open, cards] = await Promise.all([
    userId ? readingLibrary(userId, "toefl") : null, labMocks(userId ?? undefined, "toefl", "reading"),
    userId ? hasExamWorkshop(userId, "toefl") : false, userId ? toeflTestCards(userId) : null,
  ]);
  const tests = toeflReadingTests.map((test, index) => ({
    id: test.id, number: test.number, summary: test.summary, passages: test.passages, questions: testQuestions(test), minutes: testMinutes(test),
    open: open || index < FREE_TOEFL_TESTS, state: cards?.[test.id] ?? null,
  }));
  const locked = tests.filter(test => !test.open).length;
  return <ReadingLab exam="toefl" userKey={userId} samples={[]} mocks={mocks}
    tests={<ToeflTestList tests={tests} lockedHref={userId ? "/workspace/plans?exam=toefl" : "/login?next=" + encodeURIComponent("/labs/toefl-reading")}
      lockedNote={`Бусад ${locked} тест ${workshopPlanNames("toefl")} багцад нээгдэнэ.${userId ? "" : " Багцтай бол нэвтэрнэ үү."}`} />}
    initialPractices={library?.practices ?? []} initialLimit={library?.limit} initialUsed={library?.used} />;
}
