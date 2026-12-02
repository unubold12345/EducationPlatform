import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/session";
import { isLanguageExam } from "@/modules/language-decks/catalog";
import { studyGate } from "@/modules/language-decks/gate";
import { LanguageReading } from "@/modules/language-reading/client";
import { labMocks } from "@/modules/exam-practice/lab-mocks";
import { LabMockSection } from "@/modules/exam-practice/lab-mock-page";
import { HskTestList } from "@/modules/hsk-tests/test-list";
import { hskTestCardList } from "@/modules/hsk-tests/service";
import { JlptTestList } from "@/modules/jlpt-tests/test-list";
import { jlptTestCardList } from "@/modules/jlpt-tests/service";
import { TopikTestList } from "@/modules/topik-tests/test-list";
import { topikTestCardList } from "@/modules/topik-tests/service";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ exam: string }> };

const TITLE = { jlpt: "JLPT", hsk: "HSK", topik: "TOPIK" } as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { exam } = await params;
  return { title: isLanguageExam(exam) ? `${TITLE[exam]} унших дасгал · Workshop` : "Workshop", robots: { index: false, follow: false } };
}

// Workshop → JLPT / HSK / TOPIK → Унших дасгал (owner request 2026-11-19): AI-written short texts to read with furigana,
// pinyin or romanization and a Mongolian translation, no questions. Paid like the decks (that exam's plan: JLPT, HSK or TOPIK) and
// closed during a timed sitting; the generate route checks both again and charges credits. Under it, the reading
// sections of the exam's mocks open in the lab mock page (owner request 2026-11-19: their own reading workshop).
export default async function LanguageReadingPage({ params }: Props) {
  const { exam } = await params;
  if (!isLanguageExam(exam)) notFound();
  const user = await requireUser(`/workspace/workshop?exam=${exam}`);
  const gate = await studyGate(user.id, exam, `${TITLE[exam]} · Унших дасгал`);
  if (gate) return gate;
  // JLPT (owner request 2026-12-01), HSK and TOPIK (2026-12-02): the full 文法・読解 / 阅读 / 읽기 tests come between the reader and the mocks' reading.
  const tests = exam === "jlpt" ? <JlptTestList skill="reading" tests={await jlptTestCardList(user.id, "reading")} />
    : exam === "hsk" ? <HskTestList skill="reading" tests={await hskTestCardList(user.id, "reading")} />
      : <TopikTestList skill="reading" tests={await topikTestCardList(user.id, "reading")} />;
  return <LanguageReading userId={user.id} exam={exam}>
    {tests}
    <LabMockSection title="Mock-ийн уншлага" mocks={await labMocks(user.id, exam, "reading")} />
  </LanguageReading>;
}
