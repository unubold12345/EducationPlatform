import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { readingLabEnabled } from "@/lib/local-pilot";
import { getSession } from "@/lib/session";
import { labMocks } from "@/modules/exam-practice/lab-mocks";
import { ReadingLab } from "@/modules/reading-lab/client";
import { readingLibrary } from "@/modules/reading-lab/service";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "TOEFL уншлага · Workshop", robots: { index: false, follow: false } };

// Workshop → TOEFL → Reading. The nine TOEFL mocks' reading (owner request 2026-11-19), each opened in the lab mock page
// with the usual access (purchase or the TOEFL plan), and since 2026-11-24 (owner request "add reading from files for TOEFL
// reading") the student's own practices in the TOEFL format: Complete the Words and academic-passage questions made from a
// file, page photos, pasted text or a topic, with the IELTS Reading Lab's credits, daily limit and practice library (one
// library for both exams). There are no TOEFL samples.
export default async function ToeflReadingPage() {
  if (!readingLabEnabled()) notFound();
  const session = await getSession();
  const userId = session?.user.id ?? null;
  const [library, mocks] = await Promise.all([userId ? readingLibrary(userId, "toefl") : null, labMocks(userId ?? undefined, "toefl", "reading")]);
  return <ReadingLab exam="toefl" userKey={userId} samples={[]} mocks={mocks}
    initialPractices={library?.practices ?? []} initialLimit={library?.limit} initialUsed={library?.used} />;
}
