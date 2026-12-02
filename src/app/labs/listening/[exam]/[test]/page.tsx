import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/session";
import { studyGate } from "@/modules/language-decks/gate";
import { HskTestRunner } from "@/modules/hsk-tests/test-runner";
import { findHskTestBySlug, publicHskTest } from "@/modules/hsk-tests/tests";
import { hskTestState } from "@/modules/hsk-tests/service";
import { JlptTestRunner } from "@/modules/jlpt-tests/test-runner";
import { findJlptTestBySlug, publicJlptTest } from "@/modules/jlpt-tests/tests";
import { jlptTestState } from "@/modules/jlpt-tests/service";
import { TopikTestRunner } from "@/modules/topik-tests/test-runner";
import { findTopikTestBySlug, publicTopikTest } from "@/modules/topik-tests/tests";
import { topikTestState } from "@/modules/topik-tests/service";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ exam: string; test: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { exam, test } = await params;
  return { title: `${exam === "hsk" ? "HSK 听力" : exam === "topik" ? "TOPIK 듣기" : "JLPT 聴解"} ${test.toUpperCase()} · Workshop`, robots: { index: false, follow: false } };
}

// Workshop → JLPT / HSK → Сонсох дасгал → one of the full tests (JLPT 聴解: owner request 2026-12-01; HSK 听力:
// 2026-12-02). Like the page it hangs under it needs that exam's plan and is closed during a timed mock; the test API
// checks both again. The page sends the test without its key, explanations or scripts; the recordings open when the
// test starts.
export default async function LanguageListeningTestPage({ params }: Props) {
  const { exam, test: slug } = await params;
  if (exam === "hsk") {
    const test = findHskTestBySlug("listening", slug);
    if (!test) notFound();
    const user = await requireUser("/workspace/workshop?exam=hsk");
    const gate = await studyGate(user.id, "hsk", `HSK ${test.level} 听力 · Test ${String(test.number).padStart(2, "0")}`);
    if (gate) return gate;
    const { state, review, now } = await hskTestState(user.id, test);
    return <HskTestRunner test={publicHskTest(test)} initial={{ state, review }} serverNow={now} />;
  }
  if (exam === "topik") {
    // TOPIK 듣기: owner request 2026-12-02.
    const test = findTopikTestBySlug("listening", slug);
    if (!test) notFound();
    const user = await requireUser("/workspace/workshop?exam=topik");
    const gate = await studyGate(user.id, "topik", `TOPIK ${test.level === 1 ? "Ⅰ" : "Ⅱ"} 듣기 · Test ${String(test.number).padStart(2, "0")}`);
    if (gate) return gate;
    const { state, review, now } = await topikTestState(user.id, test);
    return <TopikTestRunner test={publicTopikTest(test)} initial={{ state, review }} serverNow={now} />;
  }
  const test = exam === "jlpt" ? findJlptTestBySlug("listening", slug) : null;
  if (!test) notFound();
  const user = await requireUser("/workspace/workshop?exam=jlpt");
  const gate = await studyGate(user.id, "jlpt", `JLPT ${test.level} 聴解 · Test ${String(test.number).padStart(2, "0")}`);
  if (gate) return gate;
  const { state, review, now } = await jlptTestState(user.id, test);
  return <JlptTestRunner test={publicJlptTest(test)} initial={{ state, review }} serverNow={now} />;
}
