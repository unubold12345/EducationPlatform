// Homepage facts. Section lengths come from each programme's first mock definition (checked 2026-11-20); mock counts,
// questions and totals are read from the live catalogues so they follow new forms. A format change in a mock builder
// needs the matching `parts` line here.
import { examDefinitions } from "@/modules/exams/definitions";
import { entranceCounts, entranceTotal } from "@/modules/exams/entrance/catalog";
import { jlptMocks } from "@/modules/exams/jlpt/catalog";
import { hskMocks } from "@/modules/exams/hsk/catalog";
import { toeflMocks } from "@/modules/exams/toefl/catalog";
import { topikMocks } from "@/modules/exams/topik/catalog";
import { freeMocksOf } from "@/modules/exams/free/catalog";
import type { ExamProgram } from "@/modules/exams/types";

export type PartKind = "reading" | "listening" | "writing" | "speaking" | "math" | "paper" | "break";
/** `label` is drawn inside the bar; `full`, when set, names the section in the list under it. Labels are Mongolian
 * (or the English section names SAT/IELTS/TOEFL students meet in the mock), never Japanese, Chinese or Korean. */
export type HomePart = { label: string; minutes: number; kind: PartKind; full?: string };
export type HomeLevel = { name: string; stage?: string; parts: HomePart[]; detail: string; mocks: number; minutes: string };
export type HomeExam = { program: ExamProgram; slug: string; href: string; name: string; symbol: string; who: string; levels: HomeLevel[]; mocks: number; free: number };

const definitionCount = (program: ExamProgram) => examDefinitions.filter(exam => exam.program === program).length;
const sum = (parts: HomePart[]) => parts.reduce((total, part) => total + part.minutes, 0);
/** Plain-language difficulty under the level name, for readers who do not know the exam's level names. */
const stages: Record<string, string> = { N5: "Анхан шат", N4: "Анхан-дунд шат", "HSK 1": "Анхан шат", "HSK 2": "Анхан шат", "TOPIK Ⅰ": "Анхан шат", "TOPIK Ⅱ": "Дунд, ахисан шат" };
const level = (name: string, parts: HomePart[], detail: string, mocks: number, minutes?: string): HomeLevel => ({ name, stage: stages[name], parts, detail, mocks, minutes: minutes ?? String(sum(parts)) });
const subjects = entranceCounts();
const jlpt = (name: "N5" | "N4") => jlptMocks.filter(mock => mock.level === name);
const hsk = (n: number) => hskMocks.filter(mock => mock.level === n);
const topik = (n: 1 | 2) => topikMocks.filter(mock => mock.level === n);
const toeflMinutes = toeflMocks.flatMap(mock => [mock.minutes.lower, mock.minutes.higher]);
const toeflTasks = toeflMocks[0] ? Object.values(toeflMocks[0].questions).reduce((a, b) => a + b, 0) : 0;

export const homeExams: HomeExam[] = [
  { program: "sat", slug: "sat", href: "/exams/sat", name: "SAT", symbol: "x²", who: "Америкийн их сургууль", free: freeMocksOf("sat").length, mocks: definitionCount("sat"), levels: [
    level("Digital SAT", [{ label: "R&W 1", full: "Reading & Writing 1", minutes: 32, kind: "reading" }, { label: "R&W 2", full: "Reading & Writing 2", minutes: 32, kind: "reading" }, { label: "Завсарлага", minutes: 10, kind: "break" }, { label: "Math 1", minutes: 35, kind: "math" }, { label: "Math 2", minutes: 35, kind: "math" }], "98 асуулт. 2 дахь модуль эхний модулийн тань дүнгээр хүндэрнэ эсвэл хөнгөрнө", definitionCount("sat")),
  ] },
  { program: "ielts", slug: "ielts", href: "/exams/ielts", name: "IELTS", symbol: "Aa", who: "Гадаадад суралцах, ажиллах", free: freeMocksOf("ielts").length, mocks: definitionCount("ielts"), levels: [
    level("Academic", [{ label: "Listening", minutes: 32, kind: "listening" }, { label: "Reading", minutes: 60, kind: "reading" }, { label: "Writing", minutes: 60, kind: "writing" }, { label: "Speaking", minutes: 12, kind: "speaking" }], "Сонсох, унших тус бүр 40 асуулт, 2 бичвэр, 3 хэсэг ярилцлага. Writing, Speaking-ийг AI үнэлнэ", definitionCount("ielts")),
  ] },
  { program: "toefl", slug: "toefl", href: "/exams/toefl", name: "TOEFL", symbol: "T", who: "Англи хэлээр сургалт явуулдаг их сургууль", free: freeMocksOf("toefl").length, mocks: toeflMocks.length, levels: [
    level("iBT 2026", [{ label: "Reading", minutes: 29, kind: "reading" }, { label: "Listening", minutes: 27, kind: "listening" }, { label: "Writing", minutes: 23, kind: "writing" }, { label: "Speaking", minutes: 7, kind: "speaking" }], `${toeflTasks} даалгавар. Reading, Listening-ийн 2 дахь модуль таны түвшинд тохирох тул нийт хугацаа бага зэрэг өөрчлөгдөнө`, toeflMocks.length, toeflMinutes.length ? `${Math.min(...toeflMinutes)}–${Math.max(...toeflMinutes)}` : undefined),
  ] },
  { program: "entrance", slug: "eesh", href: "/exams/eesh", name: "ЭЕШ", symbol: "∑", who: "Монголын их, дээд сургууль", free: freeMocksOf("entrance").length, mocks: entranceTotal, levels: [
    level("Математик, физик, хими", [{ label: "Нэг тест, 100 оноо", minutes: 100, kind: "paper" }], `Хичээл тус бүр нэг тест, завсарлагагүй. Mock: математик ${subjects.math}, физик ${subjects.physics}, хими ${subjects.chemistry}; 2015–2026 оны ЭЕШ-ийн бүтцээр`, subjects.math + subjects.physics + subjects.chemistry),
    level("Биологи, англи хэл", [{ label: "Нэг тест, 100 оноо", minutes: 80, kind: "paper" }], `Хичээл тус бүр нэг тест. Mock: биологи ${subjects.biology}, англи хэл ${subjects.english}`, subjects.biology + subjects.english),
  ] },
  { program: "jlpt", slug: "jlpt", href: "/exams/jlpt", name: "JLPT", symbol: "あ", who: "Япон хэл", free: freeMocksOf("jlpt").length, mocks: jlptMocks.length, levels: [
    level("N5", [{ label: "Үгийн сан", minutes: 20, kind: "reading" }, { label: "Хэлзүй, унших", minutes: 40, kind: "reading" }, { label: "Сонсох", minutes: 30, kind: "listening" }], `${jlpt("N5")[0]?.questions ?? 0} асуулт. Хамгийн эхний түвшин: үг, ханз унших, энгийн өгүүлбэр, богино яриа`, jlpt("N5").length),
    level("N4", [{ label: "Үгийн сан", minutes: 25, kind: "reading" }, { label: "Хэлзүй, унших", minutes: 55, kind: "reading" }, { label: "Сонсох", minutes: 35, kind: "listening" }], `${jlpt("N4")[0]?.questions ?? 0} асуулт. N5-ын дараагийн түвшин: хэсгүүд нь адил, текст, яриа нь урт`, jlpt("N4").length),
  ] },
  { program: "hsk", slug: "hsk", href: "/exams/hsk", name: "HSK", symbol: "汉", who: "Хятад хэл", free: freeMocksOf("hsk").length, mocks: hskMocks.length, levels: [
    level("HSK 1", [{ label: "Сонсох", minutes: 15, kind: "listening" }, { label: "Унших", minutes: 25, kind: "reading" }], `${hsk(1)[0]?.questions ?? 0} асуулт. Хятад үг бүрийн дуудлагыг латинаар (pinyin) хамт бичсэн`, hsk(1).length),
    level("HSK 2", [{ label: "Сонсох", minutes: 20, kind: "listening" }, { label: "Унших", minutes: 30, kind: "reading" }, { label: "Бичих", minutes: 10, kind: "writing" }], `${hsk(2)[0]?.questions ?? 0} асуулт. Бичих хэсэгт хятад үсэг (ханз) бичнэ`, hsk(2).length),
  ] },
  { program: "topik", slug: "topik", href: "/exams/topik", name: "TOPIK", symbol: "한", who: "Солонгос хэл", free: freeMocksOf("topik").length, mocks: topikMocks.length, levels: [
    level("TOPIK Ⅰ", [{ label: "Сонсох", minutes: 40, kind: "listening" }, { label: "Унших", minutes: 60, kind: "reading" }], `${topik(1)[0]?.questions ?? 0} асуулт, бүгд сонгох. Оноогоор 1 эсвэл 2-р түвшин тогтооно`, topik(1).length),
    level("TOPIK Ⅱ", [{ label: "Сонсох", minutes: 60, kind: "listening" }, { label: "Бичих", minutes: 50, kind: "writing" }, { label: "Унших", minutes: 70, kind: "reading" }], `${topik(2)[0]?.questions ?? 0} асуулт; бичих хэсэгт богино хариулт, эссэ. Оноогоор 3–6-р түвшин тогтооно`, topik(2).length),
  ] },
];

/** Every full mock on the site (free half mocks not included). */
export const totalMocks = homeExams.reduce((total, exam) => total + exam.mocks, 0);
export const freeMockTotal = homeExams.reduce((total, exam) => total + exam.free, 0);
/** The time axis of the structure chart, in minutes: the longest paper (TOPIK Ⅱ, 180) fills the row. */
export const AXIS_MINUTES = 180;

export const partKinds: { kind: PartKind; label: string }[] = [
  { kind: "reading", label: "Унших" }, { kind: "listening", label: "Сонсох" }, { kind: "writing", label: "Бичих" },
  { kind: "speaking", label: "Ярих" }, { kind: "math", label: "Математик" }, { kind: "paper", label: "ЭЕШ тест" }, { kind: "break", label: "Завсарлага" },
];

export function clock(minutes: string) {
  // "144" → "2ц 24м"; a range like "86–88" stays in minutes.
  if (!/^\d+$/.test(minutes)) return minutes + " мин";
  const value = Number(minutes), hours = Math.floor(value / 60), rest = value % 60;
  return hours ? `${hours}ц${rest ? ` ${rest}м` : ""}` : `${rest} мин`;
}
