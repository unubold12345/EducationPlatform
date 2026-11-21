// SAT Workshop (owner request 2026-11-20: "we have SAT Basic and even Pro, but not a single workshop for SAT; make at least
// 6"). Client-safe names, numbers and pure maths; Node's test runner imports this file directly, so keep it erasable
// TypeScript with relative `.ts` imports. Answers of the lesson workshops live in lessons-data.ts and never reach a page.

/**
 * How a workshop opens:
 * - lab: exercise sets by official question type (the lessons rule below), then the SAT mocks' modules, each mock with its
 *   own access (the free mock, a purchase or the SAT plan).
 * - lessons: rules with short practice; the first topic is open to every signed-in student, the rest need the SAT plan.
 * - pace: questions from the mocks the student may practise, against the real module's time per question.
 * - open: a calculator anyone can use.
 */
export type SatWorkshopAccess = "lab" | "lessons" | "pace" | "open";
export type SatWorkshop = { id: string; href: string; title: string; tag: string; text: string; cta: string; access: SatWorkshopAccess; tone: "blue" | "green" | "violet" | "amber" };

export const SAT_WORKSHOPS: readonly SatWorkshop[] = [
  { id: "rw", href: "/labs/sat-rw", title: "Reading & Writing лаб", tag: "Reading & Writing · 3 тест · 285 дасгал", tone: "amber", access: "lab", cta: "Уншиж эхлэх ↗",
    text: "Асуултын төрөл бүрээр дасгал, 3 бүтэн дасгал тест (Module 1, Module 2-ын хөнгөн ба хүнд хувилбар), дээр нь mock-уудын R&W модулиуд." },
  { id: "math", href: "/labs/sat-math", title: "Math лаб", tag: "Math · 3 тест · 246 дасгал", tone: "blue", access: "lab", cta: "Бодож эхлэх ↗",
    text: "Ур чадвар бүрээр Desmos-той дасгал, 3 бүтэн дасгал тест (Module 1, Module 2-ын хөнгөн ба хүнд хувилбар), дээр нь mock-уудын Math модулиуд." },
  { id: "grammar", href: "/labs/sat-grammar", title: "Англи хэлний дүрэм", tag: "Standard English Conventions", tone: "green", access: "lessons", cta: "Дүрэм үзэх ↗",
    text: "Англи хэлний бүх дүрэм A1-ээс C1 хүртэл. SAT mock-д гарсан дүрмийг тэмдэглэсэн, сэдэв бүрийг тэр mock-уудын Standard English Conventions асуултаар давтана." },
  { id: "expression", href: "/labs/sat-expression", title: "Шилжилт ба тэмдэглэл", tag: "Expression of Ideas", tone: "violet", access: "lessons", cta: "Дасгал хийх ↗",
    text: "However, therefore, for example: шилжих үгийг логикоор нь сонгох, тэмдэглэлээс зорилгод тохирох өгүүлбэр сонгох арга." },
  { id: "desmos", href: "/labs/sat-desmos", title: "Desmos ба томьёо", tag: "Math · Desmos", tone: "blue", access: "lessons", cta: "Desmos нээх ↗",
    text: "Шалгалтын Desmos-оор систем, тэг, оройн цэг, параметр, регрессийг хэдхэн секундэд олох арга; томьёоны хуудас." },
  { id: "pace", href: "/labs/sat-pace", title: "Цагийн менежмент", tag: "Pacing · 71 с / 95 с", tone: "amber", access: "pace", cta: "Цаг тавих ↗",
    text: "Mock-ийн асуултыг нэг нэгээр нь бодоод асуулт бүрт зарцуулсан хугацаагаа шалгалтын хурдтай харьцуулна." },
  { id: "score", href: "/labs/sat-score", title: "Онооны төлөвлөгөө", tag: "Score · 400–1600", tone: "green", access: "open", cta: "Төлөвлөх ↗",
    text: "Зорилгын оноондоо хүрэхийн тулд хэсэг бүрт хэдэн асуулт зөв хариулах, Module 1-д хэдийг авч хүнд модуль руу орохыг тооцно." },
];
export const findSatWorkshop = (id: string) => SAT_WORKSHOPS.find(workshop => workshop.id === id);

// ---------- The real test's modules (College Board: Reading and Writing 2 × 27 questions in 32 minutes, Math 2 × 22 in 35).

export type SatSection = "rw" | "math";
export const isSatSection = (value: unknown): value is SatSection => value === "rw" || value === "math";
export const SAT_MODULES: Record<SatSection, { label: string; questions: number; seconds: number }> = {
  rw: { label: "Reading & Writing", questions: 27, seconds: 32 * 60 },
  math: { label: "Math", questions: 22, seconds: 35 * 60 },
};
/** Seconds per question at the real pace, rounded down: R&W 71, Math 95. */
export const paceTarget = (section: SatSection) => Math.floor(SAT_MODULES[section].seconds / SAT_MODULES[section].questions);
/** The pacing trainer's set sizes: a short set, ten, or a whole module. */
export const paceSizes = (section: SatSection) => [5, 10, SAT_MODULES[section].questions] as const;
export const isPaceSize = (section: SatSection, value: number) => (paceSizes(section) as readonly number[]).includes(value);

/** "1:11" from seconds. */
export function clockText(seconds: number) {
  const whole = Math.max(0, Math.round(seconds));
  return Math.floor(whole / 60) + ":" + String(whole % 60).padStart(2, "0");
}
/**
 * A pacing set's summary: total and mean time, how many questions went over the target and by how much the slowest did.
 * Pure, so the trainer and the tests share it.
 */
export function paceSummary(times: readonly number[], target: number) {
  const total = times.reduce((sum, time) => sum + time, 0);
  const over = times.filter(time => time > target).length;
  const slowest = times.length ? Math.max(...times) : 0;
  return { total, mean: times.length ? total / times.length : 0, over, slowest, budget: target * times.length, onPace: total <= target * times.length };
}

// ---------- Score planner. On these mocks Module 2 is routed by Module 1 (engine.ts: right answers ≥ ceil(65% of the
// scored questions) opens the harder route); the section score is the unofficial curve of the Pro progress page.

/** Right answers in Module 1 that open the harder Module 2 on these mocks: R&W 18 of 27, Math 15 of 22. */
export const routeCut = (section: SatSection) => Math.ceil(SAT_MODULES[section].questions * 0.65);
/** Questions in a whole section (both modules). */
export const sectionTotal = (section: SatSection) => SAT_MODULES[section].questions * 2;

/** One section's plan: right answers needed on each route for a target section score (null when the route cannot reach it). */
export type SectionNeed = { higher: number | null; lower: number | null };
/**
 * For each section score 200–800 (step 10), the fewest right answers out of the section that reach it on each route,
 * given a scoring function (the server passes `satSectionScore`, so the planner and the progress page agree).
 */
export function needTable(section: SatSection, score: (correct: number, total: number, route: "lower" | "higher") => number | null) {
  const total = sectionTotal(section), table: Record<number, SectionNeed> = {};
  for (let target = 200; target <= 800; target += 10) {
    const first = (route: "lower" | "higher") => {
      for (let correct = 0; correct <= total; correct++) if ((score(correct, total, route) ?? 0) >= target) return correct;
      return null;
    };
    table[target] = { higher: first("higher"), lower: first("lower") };
  }
  return table;
}
/** A total target split between the sections: the student's lean (−2 R&W-heavy … +2 Math-heavy) moves 20 points a step. */
export function splitTarget(total: number, lean: number) {
  const clamped = Math.min(1600, Math.max(400, Math.round(total / 10) * 10));
  const half = clamped / 2, shift = Math.max(-2, Math.min(2, Math.round(lean))) * 20;
  let math = Math.round((half + shift) / 10) * 10, rw = clamped - math;
  if (math > 800) { rw += math - 800; math = 800; }
  if (rw > 800) { math += rw - 800; rw = 800; }
  if (math < 200) { rw -= 200 - math; math = 200; }
  if (rw < 200) { math -= 200 - rw; rw = 200; }
  return { rw, math };
}
