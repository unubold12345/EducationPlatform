import { ApiError, apiFailure, apiUser, privateJson } from "@/lib/api";
import { speakingLabEnabled } from "@/lib/local-pilot";
import { getExam } from "@/modules/content/published";
import { listeningNote, mockBriefingSummary } from "@/modules/exams/briefing-summary";
import { entranceSubjectLabels, findEntranceMeta } from "@/modules/exams/entrance/catalog";
import { findFreeMock } from "@/modules/exams/free/catalog";
import { hskLevel } from "@/modules/exams/hsk/catalog";
import { MOCK_PRICE_TERM } from "@/modules/exams/pricing";
import { toeflMocks } from "@/modules/exams/toefl/catalog";
import { topikLevel, topikMocks, topikName } from "@/modules/exams/topik/catalog";
import type { ExamDefinition, ExamStage } from "@/modules/exams/types";
import { briefingAccess } from "@/modules/subscriptions/briefing-access";
import type { BriefingGate, BriefingReply, BriefingStage } from "../../contracts";

type Context = { params: Promise<{ slug: string }> };

// The mobile app's counterpart of a mock's briefing page (src/app/exams/[slug]/page.tsx and the TOEFL, TOPIK, JLPT, HSK
// and ЭЕШ briefings it hands over to). It loads the mock with getExam() and decides access with briefingAccess(), exactly
// as the page does, and returns only what the page prints: titles, counts, durations, rules and the access state. The
// definition itself (questions, keys, explanations, listening scripts) never leaves the server here.
// Read-only: starting uses POST /api/mock-attempts, which decides again.

function stageDetail(stage: ExamStage) {
  if (stage.kind === "break") return "Асуултгүй завсарлага";
  if (stage.kind === "preparation") return "Бэлтгэлийн минут";
  if (stage.kind === "writing") return stage.questions.length + " даалгавар";
  if (stage.kind === "speaking") return stage.questions.length + " асуулт";
  if (stage.id === "ielts-listening-check") return stage.questions.length + " хариултаа шалгах";
  return (stage.variants ? stage.variants.lower.length : stage.questions.length) + " асуулт";
}
const withNote = (exam: ExamDefinition, stage: ExamStage, detail: string) => { const note = listeningNote(exam, stage); return note ? `${detail} · ${note}` : detail; };
const counted = (exam: ExamDefinition) => exam.stages.map((stage): BriefingStage => ({ id: stage.id, kind: stage.kind, title: stage.title, detail: withNote(exam, stage, stage.questions.length + " асуулт"), minutes: String(stage.seconds / 60) }));
const totalMinutes = (exam: ExamDefinition) => exam.stages.reduce((sum, stage) => sum + stage.seconds, 0) / 60;
const tenths = (seconds: number) => String(Math.round(seconds / 60 * 10) / 10);
const until = new Intl.DateTimeFormat("mn-MN", { timeZone: "Asia/Ulaanbaatar", dateStyle: "medium", timeStyle: "short" });

const STOP = "Шалгалтыг хүссэн үедээ зогсоож болох ч зогсоосон оролдлогын хариу, оноо хадгалагдахгүй.";
const LOCKED = "Хэсэг дуусахаас өмнө цаг алгасах, дууссан хэсэг рүү буцах боломжгүй. " + STOP;
const SAVED = "Хариу автоматаар хадгалагдана. Нээлттэй шалгалтын үеэр дадлага, AI туслах хаалттай.";

const entranceStructure: Record<string, string> = {
  math: "36 сонгох + 4 бодолт",
  physics: "46 сонгох + 4 бодолт",
  chemistry: "40 сонгох + 4 бүтээх даалгавар",
  biology: "A–E сонгох + 4 бүтээх даалгавар",
  english: "Part I + Part II",
};

export async function GET(request: Request, { params }: Context) {
  try {
    const user = await apiUser(request);
    const slug = (await params).slug;
    const exam = slug.length <= 80 ? await getExam(slug) : undefined;
    if (!exam) throw new ApiError(404, "Шалгалт олдсонгүй.");
    // Free, bought or a plan; the API checks the same rules again on every request.
    const access = await briefingAccess(user.id, exam.slug, exam.program);
    const gate: BriefingGate = {
      hasAccess: access.hasAccess, practice: access.practice, free: access.free,
      boughtUntil: access.boughtUntil ? until.format(new Date(access.boughtUntil)) : null,
      plan: access.plan ? { program: access.plan.program, title: access.plan.title, amountMnt: access.plan.amountMnt, regularMnt: access.plan.regularMnt ?? access.plan.amountMnt } : null,
      activeAttemptId: access.activeAttemptId ?? null, locked: access.locked ?? null, access: access.access.kind,
    };
    const priced = gate.free ? "Үнэгүй" : MOCK_PRICE_TERM;
    const mockLabel = gate.free ? "үнэгүй хагас mock" : "бүтэн mock";
    const base = { slug: exam.slug, program: exam.program, gate, sources: exam.sources ?? [], examiner: false, notes: [] as string[] };
    let reply: BriefingReply;

    if (exam.program === "jlpt") {
      const level = exam.slug.includes("-n4-") ? "N4" : "N5";
      reply = {
        ...base, kind: "jlpt", header: "JLPT " + level, title: exam.title, description: "",
        eyebrow: `日本語 · ${level} · ${mockLabel}`,
        chips: [`${exam.points} асуулт`, `${totalMinutes(exam)} минут`], facts: [], priceNote: priced, stages: counted(exam),
        rules: [LOCKED, SAVED, "Raw оноо, чадвар бүрийн зөв хариултыг харуулна. Албан JLPT оноо, pass/fail биш."],
        checks: { sound: true, microphone: false },
      };
    } else if (exam.program === "hsk") {
      const level = hskLevel(exam.slug);
      // Each section is out of 100, so an item's worth depends on the section's length (HSK 2: 25 / 25 / 10).
      const perItem = [...new Set(exam.stages.map(stage => Number((100 / Math.max(1, stage.questions.length)).toFixed(2))))].join(" / ");
      reply = {
        ...base, kind: "hsk", header: "HSK " + level, title: exam.title, description: exam.description,
        eyebrow: `汉语水平考试 · HSK ${level} · ${mockLabel}`,
        chips: [`${exam.points} асуулт`, `${totalMinutes(exam)} минут`], facts: [], priceNote: priced, stages: counted(exam),
        rules: [LOCKED, SAVED, `Зөв хариултын тоо (${exam.points}-аас), хэсэг бүрийн 100 онооны дадлагын хөрвүүлэлт (зөв × ${perItem}). Албан HSK оноо, тэнцсэн эсэх биш.`],
        checks: { sound: true, microphone: false },
      };
    } else if (exam.program === "topik") {
      const level = topikLevel(exam.slug);
      const count = exam.stages.reduce((sum, stage) => sum + stage.questions.length, 0);
      const topics = topikMocks.find(mock => mock.slug === exam.slug)?.topics;
      reply = {
        ...base, kind: "topik", header: topikName(level), title: exam.title, description: exam.description,
        eyebrow: `한국어능력시험 · ${topikName(level)} · ${mockLabel}`,
        chips: [`${count} асуулт`, `${totalMinutes(exam)} минут`], facts: topics ? [{ label: "Сэдвүүд", value: topics }] : [], priceNote: priced,
        stages: counted(exam),
        rules: [
          LOCKED + (level === 2 ? " Албан шалгалтын 1-р цагийн адил сонсох, бичих хэсэг дараалан, дараа нь унших." : " Сонсох дуусмагц унших хэсэг эхэлнэ."),
          SAVED,
          (level === 2 ? "Сонсох, унших хэсгийг асуултын оноогоор автоматаар бодно. Бичих хэсгийг дууссаны дараа AI үнэлнэ." : "Асуулт бүрийн албан оноогоор (2, 3, 4) бодно.") + " Албан TOPIK оноо, түвшин биш.",
        ],
        checks: { sound: true, microphone: false },
      };
    } else if (exam.program === "toefl") {
      const mock = toeflMocks.find(item => item.slug === exam.slug);
      const stage = (id: string) => exam.stages.find(item => item.id === id);
      const speaking = exam.stages.filter(item => item.id.startsWith("toefl-s-")).reduce((sum, item) => sum + item.seconds, 0);
      const l2 = stage("toefl-l2");
      const rows: [string, string, string, ExamStage["kind"]][] = [
        ["Reading · Module 1", "Complete the Words, Read in Daily Life, Academic Passage · 35 асуулт", tenths(stage("toefl-r1")?.seconds ?? 0), "questions"],
        ["Reading · Module 2", "Lower эсвэл Upper · 15 асуулт", tenths(stage("toefl-r2")?.seconds ?? 0), "questions"],
        ["Listening · Module 1", "Choose a Response, Conversation, Announcement, Academic Talk · 32 асуулт", tenths(stage("toefl-l1")?.seconds ?? 0), "listening"],
        ["Listening · Module 2", "Lower эсвэл Upper · 15 асуулт", l2?.variantSeconds ? `${tenths(l2.variantSeconds.lower)} / ${tenths(l2.variantSeconds.higher)}` : "", "listening"],
        ["Writing · Build a Sentence", "10 өгүүлбэр", tenths(stage("toefl-w-build")?.seconds ?? 0), "writing"],
        ["Writing · Write an Email", "1 даалгавар", tenths(stage("toefl-w-email")?.seconds ?? 0), "writing"],
        ["Writing · Academic Discussion", "1 даалгавар · 100+ үг", tenths(stage("toefl-w-discussion")?.seconds ?? 0), "writing"],
        ["Speaking", "Listen and Repeat 7 · Take an Interview 4", "≈" + Math.round(speaking / 60), "speaking"],
      ];
      const total = mock ? mock.questions.reading + mock.questions.listening + mock.questions.writing + mock.questions.speaking : exam.points;
      reply = {
        ...base, kind: "toefl", header: "TOEFL iBT", title: exam.title, description: mock?.theme ?? exam.description,
        eyebrow: `TOEFL iBT · 2026 формат · ${mockLabel}`,
        chips: [`${total} асуулт`, mock ? `${mock.minutes.lower}–${mock.minutes.higher} мин` : `${totalMinutes(exam)} мин`], facts: [], priceNote: priced,
        stages: rows.map(([title, detail, minutes, kind], index) => ({ id: "toefl-" + index, kind, title, detail, minutes })),
        rules: [
          "Чихэвч, микрофон шаардлагатай. Чимээгүй газар сууна уу.",
          "Хэсэг бүр өөрийн цагтай; хэсгийг эрт дуусгах, дууссан хэсэг рүү буцах боломжгүй. " + STOP,
          SAVED,
          "Үр дүн: Reading /50, Listening /47, Build a Sentence /10 зөв хариултын тоо. Имэйл, хэлэлцүүлэг, Speaking-ийг шалгалтын дараа AI ETS-ийн 0–5 шалгуураар үнэлнэ.",
        ],
        checks: { sound: true, microphone: true },
      };
    } else if (exam.program === "entrance") {
      const sample = findFreeMock(exam.slug);
      // A free paper is not one of a year's forms, so it reads as "Үнэгүй" instead of a year and form.
      const meta = findEntranceMeta(exam.slug) ?? (sample ? { year: "Үнэгүй", form: "хагас хэмжээ", durationMinutes: sample.minutes, points: sample.points } : undefined);
      if (!meta || !exam.subject) throw new ApiError(404, "Шалгалт олдсонгүй.");
      const stage = exam.stages[0];
      const choice = stage.questions.filter(question => question.kind === "choice").length;
      const typed = stage.questions.length - choice;
      const tasks = stage.groups?.filter(group => group.pageMode === "group").length ?? 0;
      const label = entranceSubjectLabels[exam.subject];
      reply = {
        ...base, kind: "entrance", header: "ЭЕШ · " + label, title: `${meta.year} · ${meta.form}`,
        eyebrow: `ЭЕШ · ${label} · ${meta.year}`, description: exam.description,
        chips: [`${stage.questions.length} даалгавар`, typed ? `${choice} сонгох + ${typed} бичих` : `${choice} хариулт`, `${meta.durationMinutes} минут`, `${meta.points} оноо`],
        facts: [
          ...(tasks ? [{ label: "Бүтэц", value: `${entranceStructure[exam.subject] ?? ""}${typed ? ` · ${typed} дэд асуулт` : ""}` }] : []),
          { label: "Он · хувилбар", value: `${meta.year} · ${meta.form}` },
          { label: "Тооцоолуур", value: exam.subject === "english" ? "Шаардлагагүй" : "Хэрэглэхгүй" },
        ],
        priceNote: gate.free ? "Үнэгүй · бүртгэлтэй бүх хүнд" : `${MOCK_PRICE_TERM} эсвэл ЭЕШ багц`,
        stages: [], rules: ["Зөв хариултын оноо; албан ЭЕШ-ийн оноо биш.", ...(exam.sourceNote ? [exam.sourceNote] : [])],
        checks: { sound: false, microphone: false }, notes: exam.notes ?? [],
      };
    } else {
      const summary = mockBriefingSummary(exam);
      const sat = exam.program === "sat";
      const speakingMinutes = exam.stages.filter(stage => stage.kind === "speaking" || stage.kind === "preparation").reduce((sum, stage) => sum + stage.seconds, 0) / 60;
      const examiner = !sat && speakingLabEnabled();
      reply = {
        ...base, kind: sat ? "sat" : "ielts", header: sat ? "Digital SAT" : "IELTS Academic", examiner,
        title: exam.title, description: exam.description, eyebrow: summary.eyebrow, chips: summary.chips, facts: summary.facts, priceNote: summary.priceNote,
        stages: exam.stages.map((stage): BriefingStage => ({ id: stage.id, kind: stage.kind, title: stage.title, detail: withNote(exam, stage, stageDetail(stage)), minutes: String(stage.seconds / 60) })),
        rules: [
          "Цаг серверт хадгалагдана. Аппаас гарсан ч дахин эхлэхгүй. Хариу автоматаар хадгалагдана.",
          "Одоогийн хэсэгт буцаж, хариугаа засаж болно. Дууссан хэсэг рүү буцахгүй.",
          "Стандарт хугацаа дуусахаас өмнө хэсэг алгасах боломжгүй. " + STOP,
          sat ? "Math-ийн турш тооны машин, томьёоны лавлах болон Desmos нээлттэй." : `Listening бичлэг нэг удаа тоглоно. Speaking нь микрофонтой, ${speakingMinutes} минутын simulation${examiner ? "; AI шалгагчтай ярилцаж өгч болно" : ""}.`,
          sat ? "SAT raw оноо; 1600 хөрвүүлэлтгүй. Албан ёсны College Board оноо биш." : "Listening, Reading-ийн зөв хариултын тоо. Writing, Speaking-ийг шалгалтын дараа AI үнэлж band өгнө.",
        ],
        checks: { sound: !sat, microphone: !sat },
      };
    }
    return privateJson(reply);
  } catch (error) { return apiFailure(error); }
}
