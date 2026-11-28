// Workshop → Цагийн менежмент for SAT, IELTS, TOEFL, JLPT, HSK and TOPIK (owner requests 2026-11-24: "add time management
// workshop for other exams", then "select a section from the mock exams and do it, not random fixed 5, 10 questions").
// The student picks a mock they may practise and one of its timed sections, and works the whole section in order against
// the real section's clock. Client-safe names and pure maths; Node's test runner imports this file directly, so keep it
// erasable TypeScript with relative `.ts` imports. The questions, the access rule and the marking are the server's
// (service.ts); nothing here carries an answer.

import { ENTRANCE_SUBJECT_ORDER, type EntranceSubject } from "../exams/entrance/subjects.ts";

export const PACE_EXAMS = ["sat", "ielts", "toefl", "jlpt", "hsk", "topik"] as const;
export type PaceExam = (typeof PACE_EXAMS)[number];
export const isPaceExam = (value: unknown): value is PaceExam => PACE_EXAMS.includes(value as PaceExam);
/**
 * ЭЕШ runs the same trainer per subject (owner request 2026-11-24: "for ЭЕШ's time management make it like other exams"):
 * a year's paper, whole, on its printed time. The key names the subject's papers; the page stays in the ЭЕШ Workshop.
 */
export type PaceEeshKey = `eesh-${EntranceSubject}`;
export const PACE_EESH = ENTRANCE_SUBJECT_ORDER.map(subject => `eesh-${subject}` as PaceEeshKey);
/** What the trainer runs: an exam's mocks, or one ЭЕШ subject's papers. */
export type PaceKey = PaceExam | PaceEeshKey;
export const isPaceKey = (value: unknown): value is PaceKey => isPaceExam(value) || PACE_EESH.includes(value as PaceEeshKey);
/** The ЭЕШ subject of a key, or null for the other exams. */
export const eeshSubjectOf = (key: PaceKey) => key.startsWith("eesh-") ? key.slice(5) as EntranceSubject : null;
/** The trainer's address: /labs/pace/<exam>, or the ЭЕШ subject's Workshop page. */
export const pacePath = (key: PaceKey) => key.startsWith("eesh-") ? `/labs/eesh/${key.slice(5)}/pace` : "/labs/pace/" + key;

/** The page head and the Workshop tile of each exam. */
export const PACE_COPY: Record<PaceExam, { eyebrow: string; tag: string; lead: string; tile: string }> = {
  sat: {
    eyebrow: "Pacing · Digital SAT", tag: "Pacing · 32 / 35 мин модуль",
    lead: "SAT mock-оос нэг модулийг сонгоод бодит хугацаанд нь (R&W 32 мин, Math 35 мин) эхнээс нь дуустал бодно. Асуулт бүрт зарцуулсан хугацаа, хаана цаг алдсанаа харна.",
    tile: "Mock-ийн R&W эсвэл Math модулийг бодит 32, 35 минутад нь бодоод асуулт бүрийн хугацаагаа шалгалтын хурдтай харьцуулна.",
  },
  ielts: {
    eyebrow: "Pacing · IELTS Academic", tag: "Pacing · Reading 60 мин",
    lead: "IELTS mock-оос Reading (3 текст, 60 мин) эсвэл Writing-ийг (Task 1 · 20 мин, Task 2 · 40 мин) сонгоод бодит хугацаанд нь хийнэ. Текст, асуулт бүрт зарцуулсан хугацаагаа харна.",
    tile: "Mock-ийн Reading-ийг 60 минутад, Writing-ийг 20 + 40 минутад хийж, текст бүрт хэдэн минут зарцуулснаа харна.",
  },
  toefl: {
    eyebrow: "Pacing · TOEFL iBT", tag: "Pacing · Reading, Writing",
    lead: "TOEFL mock-оос Reading модуль эсвэл Writing даалгаврыг сонгоод бодит хугацаанд нь хийнэ: Complete the Words, Daily Life, Academic Passage, Build a Sentence, Email, Discussion.",
    tile: "Mock-ийн Reading модуль, Writing даалгаврыг бодит хугацаанд нь хийж, даалгавар бүрт зарцуулсан хугацаагаа харна.",
  },
  jlpt: {
    eyebrow: "Pacing · JLPT", tag: "Pacing · 文字・語彙, 文法・読解",
    lead: "JLPT mock-оос 文字・語彙 эсвэл 文法・読解 хэсгийг сонгоод бодит хугацаанд нь хийнэ. 問題 бүрт зарцуулсан хугацаагаа харна.",
    tile: "Mock-ийн 文字・語彙, 文法・読解 хэсгийг бодит хугацаанд нь хийж, 問題 бүрт хэдэн минут зарцуулснаа харна.",
  },
  hsk: {
    eyebrow: "Pacing · HSK", tag: "Pacing · 阅读, 书写",
    lead: "HSK mock-оос 阅读 эсвэл 书写 хэсгийг сонгоод бодит хугацаанд нь хийнэ. Хэсэг бүрт зарцуулсан хугацаагаа харна.",
    tile: "Mock-ийн 阅读, 书写 хэсгийг бодит хугацаанд нь хийж, хэсэг бүрт хэдэн минут зарцуулснаа харна.",
  },
  topik: {
    eyebrow: "Pacing · TOPIK", tag: "Pacing · 읽기, 쓰기",
    lead: "TOPIK mock-оос 읽기 эсвэл 쓰기 хэсгийг сонгоод бодит хугацаанд нь хийнэ. Асуулт, блок бүрт зарцуулсан хугацаагаа харна.",
    tile: "Mock-ийн 읽기, 쓰기 хэсгийг бодит хугацаанд нь хийж, блок бүрт хэдэн минут зарцуулснаа харна.",
  },
};

/** One timed section of a mock the trainer can run: a stage, or one route of an adaptive stage ("sat-rw-2:higher"). */
export type PaceSection = { id: string; title: string; seconds: number; questions: number; writing: boolean };
/** A mock in the picker. `level` heads its group (JLPT N5, 2026 он); `href` is its briefing, where a locked mock is bought or picked. */
export type PaceMock = {
  slug: string; title: string; theme?: string; level: string | null; open: boolean; note: string; href: string; sections: PaceSection[];
};
/** Mocks grouped by `level` in list order (each group once). */
export function paceGroups(mocks: readonly PaceMock[]) {
  const groups = new Map<string, PaceMock[]>();
  for (const mock of mocks) groups.set(mock.level ?? "Бусад", [...(groups.get(mock.level ?? "Бусад") ?? []), mock]);
  return [...groups].map(([title, list]) => ({ title, mocks: list }));
}
/** The query a run adds to the trainer's address (?mock=&section=), so Back and the page's back link return to the picker. */
export function runQuery(slug: string, section: string) {
  return "?mock=" + encodeURIComponent(slug) + "&section=" + encodeURIComponent(section);
}

/** A section id from a request: a stage id, optionally with the route of an adaptive stage. */
export const isPaceSectionId = (value: unknown): value is string => typeof value === "string" && /^[a-z0-9-]{1,60}(:(lower|higher))?$/.test(value);

/** "1:11" from seconds; minutes run past 59 ("70:00"), as an exam clock does. */
export function clockText(seconds: number) {
  const whole = Math.max(0, Math.round(seconds));
  return Math.floor(whole / 60) + ":" + String(whole % 60).padStart(2, "0");
}
/** "+1:05" for time over, "1:05" otherwise. */
export const signedClock = (seconds: number) => (seconds < 0 ? "+" : "") + clockText(Math.abs(seconds));

/**
 * Each question's share of the section's time. A task that says how long to spend ("You should spend about 20 minutes")
 * gets that; the rest is split by points, so a 50-point TOPIK essay gets five times a 10-point sentence and an even
 * paper splits evenly. Shares add up to the section's time.
 */
export function paceTargets(questions: readonly { points?: number; prompt?: string }[], seconds: number): number[] {
  const told = questions.map(question => {
    const match = /spend about (\d{1,3}) minutes/i.exec(question.prompt ?? "");
    return match ? Number(match[1]) * 60 : null;
  });
  const fixed = told.reduce<number>((sum, value) => sum + (value ?? 0), 0);
  // Stated times longer than the section are scaled down to it.
  const scale = fixed > seconds && fixed > 0 ? seconds / fixed : 1;
  const rest = Math.max(0, seconds - fixed * scale);
  const weights = questions.map((question, index) => told[index] === null ? Math.max(0.25, question.points ?? 1) : 0);
  const weight = weights.reduce((sum, value) => sum + value, 0);
  return questions.map((_, index) => told[index] !== null ? told[index]! * scale : weight ? rest * weights[index] / weight : 0);
}

/**
 * How the run stands: the budget of the questions answered so far against the time used. Positive means ahead of the
 * real pace, negative behind.
 */
export function paceLead(targets: readonly number[], answered: readonly boolean[], elapsed: number) {
  const earned = targets.reduce((sum, target, index) => sum + (answered[index] ? target : 0), 0);
  return earned - elapsed;
}

export type PaceOutcome = { time: number; target: number; answeredAt: number | null; correct: boolean | null; part: string };
export type PacePart = { part: string; questions: number; time: number; target: number; correct: number; graded: number };
/**
 * A finished run in numbers: the whole time against the section's, what was answered before the clock ran out and how
 * much of it was right, the slow questions (over one and a half times their share) and each part's time against its
 * share. Pure, so the trainer and the tests share it.
 */
export function paceSummary(outcomes: readonly PaceOutcome[], seconds: number) {
  const total = outcomes.reduce((sum, item) => sum + item.time, 0);
  const answered = outcomes.filter(item => item.answeredAt !== null);
  const inTime = answered.filter(item => item.answeredAt! <= seconds);
  const graded = outcomes.filter(item => item.correct !== null);
  const parts: PacePart[] = [];
  for (const item of outcomes) {
    let part = parts.find(entry => entry.part === item.part);
    if (!part) { part = { part: item.part, questions: 0, time: 0, target: 0, correct: 0, graded: 0 }; parts.push(part); }
    part.questions++; part.time += item.time; part.target += item.target;
    if (item.correct !== null) { part.graded++; if (item.correct) part.correct++; }
  }
  const worst = parts.length > 1 ? parts.reduce((best, part) => part.time - part.target > best.time - best.target ? part : best, parts[0]) : null;
  return {
    total, seconds, onTime: total <= seconds, answered: answered.length, inTime: inTime.length,
    correct: graded.filter(item => item.correct).length,
    correctInTime: inTime.filter(item => item.correct === true).length,
    graded: graded.length,
    slow: outcomes.flatMap((item, index) => item.time > item.target * 1.5 && item.time - item.target >= 15 ? [index] : []),
    parts,
    /** The part that went furthest over its share, when it did. */
    worst: worst && worst.time > worst.target ? worst : null,
  };
}
