import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/session";
import { studyGate } from "@/modules/language-decks/gate";
import { labMocks } from "@/modules/exam-practice/lab-mocks";
import { LabMockPage } from "@/modules/exam-practice/lab-mock-page";
import { byLevel } from "@/modules/exam-practice/skills";
import { HskTestList } from "@/modules/hsk-tests/test-list";
import { hskTestCardList } from "@/modules/hsk-tests/service";
import { JlptTestList } from "@/modules/jlpt-tests/test-list";
import { jlptTestCardList } from "@/modules/jlpt-tests/service";
import { TopikTestList } from "@/modules/topik-tests/test-list";
import { topikTestCardList } from "@/modules/topik-tests/service";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ exam: string }> };

const LISTENING = {
  jlpt: { title: "JLPT · Сонсох", eyebrow: "聴解 · N5 · N4", lead: "JLPT mock-уудын 聴解 хэсэг цаггүй: 課題理解, ポイント理解, 発話表現, 即時応答. Асуулт бүрийн бичлэгийг хэдэн ч удаа сонсоод хариулж, шалгасны дараа текстийг нь уншина." },
  hsk: { title: "HSK · Сонсох", eyebrow: "听力 · HSK 1 · 2", lead: "HSK mock-уудын 听力 хэсэг цаггүй: зураг, яриа, асуулт. Асуулт бүрийн бичлэгийг хэдэн ч удаа сонсоод хариулж, шалгасны дараа pinyin-тэй текстийг нь уншина." },
  topik: { title: "TOPIK · Сонсох", eyebrow: "듣기 · TOPIK Ⅰ · Ⅱ", lead: "TOPIK mock-уудын 듣기 хэсэг цаггүй: асуулт бүрийн бичлэгийг хэдэн ч удаа сонсоод хариулж, шалгасны дараа текстийг нь уншина." },
} as const;
const TESTS_LEAD: Partial<Record<keyof typeof LISTENING, string>> = {
  jlpt: "Жинхэнэ шалгалтын бүтэцтэй бүтэн 聴解 тестүүд: шинэ бичлэг, шалгалтын горимд нэг л удаа сонсоно. Доор нь: ",
  hsk: "HSK 3.0-ийн бүтэцтэй бүтэн 听力 тестүүд: шинэ хоолой, шалгалтын горимд нэг л удаа сонсоно. Доор нь: ",
  topik: "Жинхэнэ TOPIK-ийн даалгаврын төрлүүдтэй бүтэн 듣기 тестүүд: шинэ хоолой, шалгалтын горимд нэг л удаа сонсоно. Доор нь: ",
};
const isListeningExam = (value: string): value is keyof typeof LISTENING => Object.hasOwn(LISTENING, value);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { exam } = await params;
  return { title: isListeningExam(exam) ? `${LISTENING[exam].title} · Workshop` : "Workshop", robots: { index: false, follow: false } };
}

// Workshop → JLPT / HSK / TOPIK → Сонсох дасгал (owner request 2026-11-21): the listening of the exam's mocks, grouped by level,
// each opened in the lab mock page (practice mode narrowed to listening: per-question audio, checks, the transcript after a
// check). Like the reading and writing workshops it needs that exam's plan and is closed during a timed sitting; the lab
// mock page and the practice routes check the mock's own access again.
export default async function ListeningWorkshopPage({ params }: Props) {
  const { exam } = await params;
  if (!isListeningExam(exam)) notFound();
  const user = await requireUser(`/workspace/workshop?exam=${exam}`);
  const page = LISTENING[exam];
  const gate = await studyGate(user.id, exam, page.title);
  if (gate) return gate;
  // JLPT (owner request 2026-12-01), HSK and TOPIK (2026-12-02): the full 聴解 / 听力 / 듣기 tests, with their own recordings, come before the mocks' listening.
  const tests = exam === "jlpt" ? <JlptTestList skill="listening" tests={await jlptTestCardList(user.id, "listening")} />
    : exam === "hsk" ? <HskTestList skill="listening" tests={await hskTestCardList(user.id, "listening")} />
      : <TopikTestList skill="listening" tests={await topikTestCardList(user.id, "listening")} />;
  return <LabMockPage exam={exam} eyebrow={page.eyebrow} title={page.title} lead={(TESTS_LEAD[exam] ?? "") + page.lead}
    before={tests} groups={byLevel(await labMocks(user.id, exam, "listening"))} />;
}
