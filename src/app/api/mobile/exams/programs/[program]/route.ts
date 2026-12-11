import { ApiError, apiFailure, apiUser, privateJson } from "@/lib/api";
import { getDb } from "@/lib/db";
import { getExam } from "@/modules/content/published";
import { mockPractice, practiceStats } from "@/modules/exam-practice/form";
import type { PracticeResult } from "@/modules/exam-practice/types";
import { examDefinitions } from "@/modules/exams/definitions";
import {
  ENTRANCE_SUBJECT_ORDER, entranceCounts, entranceSubjectFormats, entranceSubjectLabels, entranceYears, isEntranceSubject, mocksForYear,
} from "@/modules/exams/entrance/catalog";
import { freeMocksOf, type FreeMock } from "@/modules/exams/free/catalog";
import { hskLevel, hskMocks, hskSlugs } from "@/modules/exams/hsk/catalog";
import { jlptMocks, jlptSlugs } from "@/modules/exams/jlpt/catalog";
import { MOCK_PRICE_LABEL } from "@/modules/exams/pricing";
import { toeflMocks, toeflSlugs } from "@/modules/exams/toefl/catalog";
import { topikLevel, topikMocks, topikName, topikSlugs } from "@/modules/exams/topik/catalog";
import type { ExamDefinition } from "@/modules/exams/types";
import { hubAccess, hubCardLabel } from "@/modules/subscriptions/mock-access";
import type { EeshReply, FreeTile, HubMock, MocksReply } from "../../contracts";

type Context = { params: Promise<{ program: string }> };

// The mobile app's counterpart of the programme hubs: /exams/sat and /exams/ielts (modules/exams/collection.tsx), the
// /exams/toefl, /exams/jlpt, /exams/hsk and /exams/topik pages, and /exams/eesh (modules/exams/entrance/hub.tsx). Each
// branch reads what its page reads, with the same queries and the same hubAccess() display rule (hubCardLabel, as the
// cards print it). Read-only; the briefing and every start, read and practice request decide access again.

const pad = (number: number) => String(number).padStart(2, "0");
const subjectLabels: Record<string, string> = { math: "Математик", physics: "Физик", chemistry: "Хими", biology: "Биологи", english: "Англи хэл" };
/** The website's freeMockLabel, with the level of an HSK, TOPIK or JLPT paper. */
function freeTile(mock: FreeMock): FreeTile {
  const label = mock.program === "entrance" ? "ЭЕШ · " + (mock.subject ? subjectLabels[mock.subject] : "")
    : mock.program === "jlpt" ? `JLPT ${mock.level ?? ""}`.trim()
      : mock.program === "hsk" ? `HSK ${hskLevel(mock.slug)}`
        : mock.program === "topik" ? topikName(topikLevel(mock.slug))
          : ({ sat: "Digital SAT", ielts: "IELTS Academic", toefl: "TOEFL iBT" } as Record<string, string>)[mock.program] ?? mock.title;
  return { slug: mock.slug, label, meta: `${mock.questions} асуулт · ${mock.minutes} минут${mock.listening ? " · сонсох audio-той" : ""}` };
}

/** The student's practice results, open sittings and hub access for one programme's mocks, as the hub pages read them. */
async function hubRows(userId: string, slugs: string[], examProgram: string) {
  const [practice, attempts, access] = await Promise.all([
    getDb().practiceSession.findMany({ where: { userId, slug: { in: slugs } }, select: { slug: true, results: true } }),
    getDb().mockAttempt.findMany({ where: { userId, slug: { in: slugs }, status: "IN_PROGRESS" }, select: { id: true, slug: true } }),
    // Bought or a plan; the briefing and the API decide again.
    hubAccess(userId, slugs, examProgram),
  ]);
  const results = (slug: string) => {
    const value = practice.find(row => row.slug === slug)?.results;
    return value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, PracticeResult> : null;
  };
  return {
    results,
    row: (slug: string) => {
      const state = access.state(slug);
      return { access: hubCardLabel(state, MOCK_PRICE_LABEL), state, practice: access.practice(slug), activeAttemptId: attempts.find(item => item.slug === slug)?.id ?? null };
    },
    /** Checked questions whose ids start with the mock's prefix (the JLPT, HSK, TOEFL and TOPIK hubs count them so). */
    checked: (slug: string, prefix: string) => Object.keys(results(slug) ?? {}).filter(id => id.startsWith(prefix)).length,
  };
}

const collectionText = {
  sat: { title: "Digital SAT шалгалтууд", eyebrow: "Digital SAT · бүтэн mock", name: "Digital SAT", questions: "98", sections: "R&W · Math" },
  ielts: { title: "IELTS Academic шалгалтууд", eyebrow: "IELTS Academic · бүтэн mock", name: "IELTS Academic", questions: "80 + 2 эссэ", sections: "L · R · W · S" },
} as const;
// Timed minutes without the SAT's scheduled break, as collection.tsx counts them.
const minutesOf = (exam: ExamDefinition) => Math.round(exam.stages.filter(stage => stage.kind !== "break").reduce((sum, stage) => sum + stage.seconds, 0) / 60);
// IELTS forms 02–12 name their reading passages: the card's theme line.
const themeOf = (exam: ExamDefinition) => exam.stages.flatMap(stage => stage.passages ?? [])
  .map(passage => passage.title.replace(/^Reading passage \d+\s*·\s*/, "")).filter(title => !/^Reading passage \d+$/.test(title)).join(" · ");

async function collection(userId: string, program: "sat" | "ielts"): Promise<MocksReply> {
  const text = collectionText[program];
  const definitions = examDefinitions.filter(exam => exam.program === program);
  const [exams, rows] = await Promise.all([
    Promise.all(definitions.map(exam => getExam(exam.slug).then(value => value!))),
    hubRows(userId, definitions.map(exam => exam.slug), program),
  ]);
  return {
    kind: "mocks", program, eyebrow: text.eyebrow, title: text.title, level: "",
    levels: [{
      id: "", label: "", free: freeMocksOf(program).map(freeTile),
      mocks: exams.map((exam): HubMock => {
        const number = exam.slug.slice(-2), results = rows.results(exam.slug);
        const stats = results && Object.keys(results).length ? practiceStats(mockPractice(exam).form, results) : null;
        return {
          slug: exam.slug, eyebrow: `${text.name} · Mock ${number}`, title: `Full Mock ${number}`, theme: themeOf(exam),
          meta: [`${text.questions} асуулт`, `${minutesOf(exam)} мин`, text.sections], ...rows.row(exam.slug),
          checked: stats?.checked ?? 0, total: stats?.total ?? 0,
        };
      }),
    }],
  };
}

async function toefl(userId: string): Promise<MocksReply> {
  const rows = await hubRows(userId, toeflSlugs(), "toefl");
  return {
    kind: "mocks", program: "toefl", eyebrow: "TOEFL iBT · 2026 ОНЫ 1-Р САРААС ХЭРЭГЖСЭН ФОРМАТ", title: "TOEFL iBT", level: "",
    levels: [{
      id: "", label: "", free: freeMocksOf("toefl").map(freeTile),
      mocks: toeflMocks.map((mock): HubMock => {
        const total = mock.questions.reading + mock.questions.listening + mock.questions.writing + mock.questions.speaking;
        return {
          slug: mock.slug, eyebrow: `TOEFL iBT · Mock ${pad(mock.number)}`, title: `Mock ${pad(mock.number)}`, theme: mock.theme,
          meta: [`${total} асуулт`, `${mock.minutes.lower}–${mock.minutes.higher} мин`, "R · L · W · S"], ...rows.row(mock.slug),
          checked: rows.checked(mock.slug, "toefl" + pad(mock.number) + "-"), total,
        };
      }),
    }],
  };
}

const jlptThemes: Record<string, string> = {
  "jlpt-n5-01": "Шинэ сурагч, амралтын өдрийн аялал", "jlpt-n5-02": "Гэр, дэлгүүр, гэр бүлийн уулзалт", "jlpt-n5-03": "Өдрийн аялал, өдөр тутмын амьдрал",
  "jlpt-n4-01": "Олон нийтийн үйл ажиллагаа, суралцах төлөвлөгөө", "jlpt-n4-02": "Аялал, ажил, нийтийн үйлчилгээ", "jlpt-n4-03": "Эрүүл мэнд, зарлал, шинэ чадвар",
  "jlpt-n5-04": "Төрсөн өдрийн үдэшлэг, шинэ өрөө", "jlpt-n5-05": "Өвлийн өдрүүд, ханиад, сургуулийн аялал", "jlpt-n5-06": "Хоол хийх, ресторан, хотод өнгөрүүлсэн амралт",
  "jlpt-n4-04": "Шинэ хотод нүүх, хөршүүдтэйгээ танилцах", "jlpt-n4-05": "Спорт клуб, зуны баяр, сайн дурын ажил", "jlpt-n4-06": "Онлайн худалдаа, айлд амьдрах, аяллын төлөвлөгөө",
};

async function jlpt(userId: string, asked: string | null): Promise<MocksReply> {
  const rows = await hubRows(userId, jlptSlugs(), "jlpt");
  const free = freeMocksOf("jlpt");
  return {
    kind: "mocks", program: "jlpt", eyebrow: "日本語能力試験 · ЯПОН ХЭЛ", title: "JLPT N5・N4", level: asked === "N4" ? "N4" : "N5",
    levels: (["N5", "N4"] as const).map(level => ({
      id: level, label: `${level} · ${level === "N5" ? "Анхан шат" : "Суурь шат"}`,
      free: free.filter(mock => mock.level === level).map(freeTile),
      mocks: jlptMocks.filter(mock => mock.level === level).map((mock): HubMock => ({
        slug: mock.slug, eyebrow: `${level} · Mock ${pad(mock.number)}`, title: `Mock ${pad(mock.number)}`, theme: jlptThemes[mock.slug] ?? "",
        meta: [`${mock.questions} асуулт`, `${mock.minutes} мин`, "Япон audio"], ...rows.row(mock.slug),
        checked: rows.checked(mock.slug, `${level}-${pad(mock.number)}-`), total: mock.questions,
      })),
    })),
  };
}

async function hsk(userId: string, asked: string | null): Promise<MocksReply> {
  const rows = await hubRows(userId, hskSlugs(), "hsk");
  const free = freeMocksOf("hsk");
  return {
    kind: "mocks", program: "hsk", eyebrow: "汉语水平考试 · ХЯТАД ХЭЛ", title: "HSK 1–2", level: asked === "2" ? "2" : "1",
    levels: ([1, 2] as const).map(level => ({
      id: String(level), label: `HSK ${level}`,
      free: free.filter(mock => mock.slug.startsWith(`hsk${level}-`)).map(freeTile),
      mocks: hskMocks.filter(mock => mock.level === level).map((mock): HubMock => ({
        slug: mock.slug, eyebrow: `HSK ${level} · Mock ${pad(mock.number)}`, title: mock.titleZh, subtitle: mock.titlePinyin, theme: mock.theme,
        meta: [`${mock.questions} асуулт`, `${mock.minutes} мин`, "Хятад audio"], ...rows.row(mock.slug),
        checked: rows.checked(mock.slug, `hsk${level}-${pad(mock.number)}-`), total: mock.questions,
      })),
    })),
  };
}

async function topik(userId: string, asked: string | null): Promise<MocksReply> {
  const rows = await hubRows(userId, topikSlugs(), "topik");
  const free = freeMocksOf("topik");
  return {
    kind: "mocks", program: "topik", eyebrow: "한국어능력시험 · СОЛОНГОС ХЭЛ", title: "TOPIK Ⅰ–Ⅱ", level: asked === "2" ? "2" : "1",
    levels: ([1, 2] as const).map(level => ({
      id: String(level), label: `${topikName(level)} · ${level === 1 ? "1–2" : "3–6"}-р түвшин`,
      free: free.filter(mock => topikLevel(mock.slug) === level).map(freeTile),
      mocks: topikMocks.filter(mock => mock.level === level).map((mock): HubMock => ({
        slug: mock.slug, eyebrow: `${topikName(level)} · Mock ${pad(mock.number)}`, title: mock.theme, subtitle: mock.topics || undefined, theme: "",
        meta: [`${mock.questions} асуулт`, `${mock.minutes} мин`, mock.audio ? "Солонгос audio" : "Audio бэлтгэгдэж байна"], ...rows.row(mock.slug),
        checked: rows.checked(mock.slug, `topik${level}-${pad(mock.number)}-`), total: mock.questions,
      })),
    })),
  };
}

function eesh(requested: string | null): EeshReply {
  if (requested !== null && !isEntranceSubject(requested)) throw new ApiError(404, "Шалгалт олдсонгүй.");
  const subject = requested ?? "math";
  const counts = entranceCounts();
  const years = entranceYears(subject);
  return {
    kind: "eesh", program: "eesh", subject, eyebrow: `ЭЛСЭЛТИЙН ЕРӨНХИЙ ШАЛГАЛТ · ${Math.min(...years)}–${Math.max(...years)}`, title: "ЭЕШ-ийн бүтэн mock",
    subjects: ENTRANCE_SUBJECT_ORDER.map(item => ({ subject: item, label: entranceSubjectLabels[item], count: counts[item], format: entranceSubjectFormats[item] })),
    free: freeMocksOf("entrance").filter(mock => mock.subject === subject).map(freeTile),
    years: years.map(year => ({
      year,
      mocks: mocksForYear(subject, year).map(mock => ({ slug: mock.slug, form: mock.form, questionCount: mock.questionCount, points: mock.points, durationMinutes: mock.durationMinutes })),
    })),
  };
}

export async function GET(request: Request, { params }: Context) {
  try {
    const user = await apiUser(request);
    const program = (await params).program;
    const query = new URL(request.url).searchParams;
    const level = query.get("level");
    if (program === "sat" || program === "ielts") return privateJson(await collection(user.id, program));
    if (program === "toefl") return privateJson(await toefl(user.id));
    if (program === "jlpt") return privateJson(await jlpt(user.id, level));
    if (program === "hsk") return privateJson(await hsk(user.id, level));
    if (program === "topik") return privateJson(await topik(user.id, level));
    if (program === "eesh") return privateJson(eesh(query.get("subject")));
    throw new ApiError(404, "Шалгалт олдсонгүй.");
  } catch (error) { return apiFailure(error); }
}
