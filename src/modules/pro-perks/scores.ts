// Pro coaching (owner rules 2026-11-20): question types, practice score estimates, forecasts, section trends, weak spots and
// study activity for every exam except ЭЕШ, computed from immutable attempt snapshots. Pure and dependency-free: Node's test
// runner imports this file directly, so keep it erasable TypeScript with relative `.ts` imports.
import type { ExamDefinition, ExamQuestion, ExamStage, ExamState } from "../exams/types.ts";
import type { CoachingFamily } from "../subscriptions/plans.ts";
import { verdict } from "../exams/engine.ts";
import { ieltsOverall, rawBand } from "../exams/ai-grading/contracts.ts";
import { TOPIK_LEVELS, topikGrade } from "../exams/topik/catalog.ts";

// ---------- Tracks: one exam level each (JLPT N5 and N4 are scored and compared apart)

export type Track = "sat" | "ielts" | "toefl" | "jlpt-n5" | "jlpt-n4" | "hsk1" | "hsk2" | "topik1" | "topik2";
/** A reference line on the trend: a pass mark, a TOPIK level or a common SAT/IELTS milestone. */
export type ScoreLine = { value: number; label: string; pass?: boolean };
export type TrackMeta = {
  id: Track; label: string; family: CoachingFamily; program: string; prefix: string; pattern: RegExp;
  /** Headline scale: trend axis range, rounding step, and how a value is written. */
  min: number; max: number; step: number; format: "int" | "band" | "pct";
  lines: ScoreLine[];
  /** Badge over the forecast: SAT and JLPT are estimates on the real scale, the rest are practice scores. */
  badge: string;
  /** The dashboard goal ("exam:level") whose booked date this track counts down to. */
  goal: string;
};

/** JLPT N5/N4 scoring sections (0–120 and 0–60) and the published sectional minimums. */
export const JLPT_SECTIONS = { knowledge: { max: 120, min: 38 }, listening: { max: 60, min: 19 } } as const;
/** HSK practice pass share: the 120/200 HSK 1–2 used; HSK 3.0 thresholds are not published (as on the Review page). */
export const HSK_PASS_SHARE = 0.6;

const topikLines = (level: 1 | 2): ScoreLine[] => TOPIK_LEVELS[level].filter(step => step.min <= 200).map(step => ({ value: step.min, label: `${step.level}-р түвшин`, pass: true }));

export const TRACKS: readonly TrackMeta[] = [
  { id: "sat", label: "SAT", family: "english", program: "sat", prefix: "sat-full-", pattern: /^sat-full-\d+$/, min: 400, max: 1600, step: 10, format: "int",
    lines: [1000, 1200, 1300, 1400, 1500].map(value => ({ value, label: String(value) })), badge: "Албан бус тооцоо", goal: "sat:digital" },
  { id: "ielts", label: "IELTS", family: "english", program: "ielts", prefix: "ielts-academic-", pattern: /^ielts-academic-\d+$/, min: 0, max: 9, step: 0.5, format: "band",
    lines: [5.5, 6, 6.5, 7, 7.5, 8].map(value => ({ value, label: value.toFixed(1) })), badge: "Дадлагын тооцоо", goal: "ielts:academic" },
  { id: "toefl", label: "TOEFL", family: "english", program: "toefl", prefix: "toefl-", pattern: /^toefl-\d+$/, min: 0, max: 100, step: 1, format: "pct",
    lines: [], badge: "Дадлагын тооцоо", goal: "toefl:ibt" },
  { id: "jlpt-n5", label: "JLPT N5", family: "asian", program: "jlpt", prefix: "jlpt-n5-", pattern: /^jlpt-n5-\d+$/, min: 0, max: 180, step: 1, format: "int",
    lines: [{ value: 80, label: "Тэнцэх 80", pass: true }], badge: "Албан бус тооцоо", goal: "jlpt:n5" },
  { id: "jlpt-n4", label: "JLPT N4", family: "asian", program: "jlpt", prefix: "jlpt-n4-", pattern: /^jlpt-n4-\d+$/, min: 0, max: 180, step: 1, format: "int",
    lines: [{ value: 90, label: "Тэнцэх 90", pass: true }], badge: "Албан бус тооцоо", goal: "jlpt:n4" },
  { id: "hsk1", label: "HSK 1", family: "asian", program: "hsk", prefix: "hsk1-mock-", pattern: /^hsk1-mock-\d+$/, min: 0, max: 200, step: 1, format: "int",
    lines: [{ value: 120, label: "Тэнцэх 120", pass: true }], badge: "Дадлагын оноо", goal: "hsk:hsk1" },
  { id: "hsk2", label: "HSK 2", family: "asian", program: "hsk", prefix: "hsk2-mock-", pattern: /^hsk2-mock-\d+$/, min: 0, max: 300, step: 1, format: "int",
    lines: [{ value: 180, label: "Тэнцэх 180", pass: true }], badge: "Дадлагын оноо", goal: "hsk:hsk2" },
  { id: "topik1", label: "TOPIK Ⅰ", family: "asian", program: "topik", prefix: "topik1-mock-", pattern: /^topik1-mock-\d+$/, min: 0, max: 200, step: 1, format: "int",
    lines: topikLines(1), badge: "Дадлагын оноо", goal: "topik:topik1" },
  // TOPIK Ⅱ Writing is self-checked and never saved, so the headline is Listening + Reading out of 200 and the level a floor.
  { id: "topik2", label: "TOPIK Ⅱ", family: "asian", program: "topik", prefix: "topik2-mock-", pattern: /^topik2-mock-\d+$/, min: 0, max: 200, step: 1, format: "int",
    lines: topikLines(2), badge: "Дадлагын оноо", goal: "topik:topik2" },
];

export const findTrack = (id: unknown) => TRACKS.find(track => track.id === id) ?? null;
export const isTrack = (value: unknown): value is Track => Boolean(findTrack(value));
/** Full mocks only: the free half-length mocks are not comparable with full sittings. ЭЕШ has no track. */
export const trackOf = (slug: string): Track | null => TRACKS.find(track => track.pattern.test(slug))?.id ?? null;
/** The tracks of these exam programmes (a coaching plan's exams): JLPT gives N5 and N4, HSK 1 and 2, TOPIK Ⅰ and Ⅱ. */
export const tracksOf = (exams: readonly string[]) => TRACKS.filter(track => exams.includes(track.program));
const meta = (track: Track) => findTrack(track)!;

/** A value rounded to the track's step (SAT 10, IELTS 0.5, the rest whole numbers). */
export const roundTo = (track: Track, value: number) => { const step = meta(track).step; return Math.round(value / step) * step; };
/** A headline in the exam's own words. */
export function formatScore(track: Track, value: number | null) {
  if (value === null) return "—";
  const format = meta(track).format;
  return format === "band" ? value.toFixed(1) : format === "pct" ? value + "%" : String(value);
}

// ---------- Question types

/** Every question a definition can ask, with its stage (both adaptive routes). */
function everyQuestion(definition: ExamDefinition) {
  const list: { stage: ExamStage; question: ExamQuestion }[] = [];
  for (const stage of definition.stages) {
    if (stage.kind === "preparation") continue;
    for (const question of [...stage.questions, ...(stage.variants?.lower ?? []), ...(stage.variants?.higher ?? [])]) list.push({ stage, question });
  }
  return list;
}

const has = (options: string[] | undefined, ...values: string[]) => values.every(value => (options ?? []).some(option => option.trim().toUpperCase() === value));

function ieltsType(stage: ExamStage, question: ExamQuestion): string | null {
  const prompt = question.prompt;
  if (stage.id.includes("listening")) {
    if (/label the (plan|map|diagram)/i.test(prompt) || (question.options ?? []).some(option => /^location [a-z]$/i.test(option.trim()))) return "Map / plan labelling";
    if (question.kind === "short") return "Form / note completion";
    if (/each item|each (statement|person|speaker|feature)|match/i.test(prompt)) return "Matching";
    return question.kind === "choice" ? "Multiple choice (listening)" : null;
  }
  if (stage.id.includes("reading")) {
    if (has(question.options, "TRUE", "FALSE", "NOT GIVEN")) return "True / False / Not Given";
    if (has(question.options, "YES", "NO", "NOT GIVEN")) return "Yes / No / Not Given";
    if (/heading/i.test(prompt)) return "Matching headings";
    if (/which paragraph/i.test(prompt)) return "Matching information";
    if (/match each|match the|correct (researcher|person|scientist|writer|expert)/i.test(prompt)) return "Matching features";
    if (question.kind === "short") return "Sentence / summary completion";
    return question.kind === "choice" ? "Multiple choice (reading)" : null;
  }
  return null;
}

/**
 * The question type the weak-spot plan groups by: SAT's skill domain, the TOEFL task (its page title), an IELTS task type read
 * from the wording, the JLPT/HSK task (its domain, e.g. "漢字の読み · Ханзын уншлага") and the TOPIK task without its printed
 * question range ("듣기 · Урт яриа"), so blocks of the same kind count together. Null for essays, speaking and anything unknown.
 */
export function questionType(program: string, stage: ExamStage, question: ExamQuestion): string | null {
  if (question.kind === "essay" || question.kind === "speaking") return null;
  if (program === "sat" || program === "jlpt" || program === "hsk") return question.domain || null;
  if (program === "topik") return question.domain ? question.domain.replace(/\s*\[[^\]]*\]/, "").trim() : null;
  if (program === "toefl") return stage.groups?.find(group => group.id === question.groupId)?.title ?? null;
  if (program === "ielts") return ieltsType(stage, question);
  return null;
}

/** Question id → type for one definition (snapshot or current), both routes included. */
export function typeMap(definition: ExamDefinition) {
  const map = new Map<string, string>();
  for (const { stage, question } of everyQuestion(definition)) {
    const type = questionType(definition.program, stage, question);
    if (type && !map.has(question.id)) map.set(question.id, type);
  }
  return map;
}

/** The practice section where a type first appears, for "practise this" links: the task page, or the IELTS section. */
export function sectionFor(definition: ExamDefinition, type: string): string | null {
  for (const { stage, question } of everyQuestion(definition)) {
    if (questionType(definition.program, stage, question) !== type) continue;
    if (definition.program === "ielts") return stage.id.includes("listening") ? "ielts-listening" : stage.id.includes("reading") ? "ielts-reading" : null;
    return question.groupId ?? null;
  }
  return null;
}

// ---------- One sitting

export type ItemResult = { id: string; type: string | null; stage: string; correct: boolean; blank: boolean; points: number };

/** The auto-graded, non-pretest questions this sitting actually asked (its own route), with the result of each. */
export function sittingItems(state: ExamState): ItemResult[] {
  const types = typeMap(state.definition), seen = new Set<string>(), items: ItemResult[] = [];
  for (const stage of state.definition.stages) {
    if (stage.kind === "preparation") continue;
    const questions = stage.variants ? stage.variants[state.routes[stage.id] ?? "lower"] : stage.questions;
    for (const question of questions) {
      if (seen.has(question.id) || question.pretest) continue;
      seen.add(question.id);
      const response = state.responses[question.id] ?? "";
      // The mark the result page shows: the verdict frozen when the sitting finished, else the sitting's own rule
      // (a letter given twice in a "Choose TWO letters" set scores once). Never a fresh grade of an old sitting.
      const correct = state.verdicts?.[question.id] ?? verdict(state, question);
      if (correct === null) continue;
      items.push({ id: question.id, type: types.get(question.id) ?? null, stage: stage.id, correct, blank: !response.trim(), points: question.points ?? 1 });
    }
  }
  return items;
}

const tally = (items: ItemResult[]) => ({ correct: items.filter(item => item.correct).length, total: items.length });
const share = (part: { correct: number; total: number }) => part.total ? part.correct / part.total : null;

// ---------- SAT: an unofficial 200–800 estimate per section (owner decision 2026-11-20: "it gives students motivation")

// Share of scored questions right → section score on the harder second-module route. Shaped like the curves of public
// practice tests; these forms are not equated with real tests, so the result is always labelled unofficial.
const SAT_CURVE: [number, number][] = [[0, 200], [0.1, 260], [0.2, 330], [0.3, 400], [0.4, 460], [0.5, 510], [0.6, 560], [0.7, 610], [0.8, 670], [0.9, 730], [1, 800]];
/** The easier second module caps the section (as on the real adaptive test): its gain above 200 is scaled by this. */
export const SAT_LOWER_ROUTE_SCALE = 0.75;
/** How far either way the estimate may be from a real score, per section and for the total. */
export const SAT_MARGIN = { section: 40, total: 60 } as const;

export function satSectionScore(correct: number, total: number, route: "lower" | "higher" | null) {
  if (!(total > 0)) return null;
  const value = Math.min(1, Math.max(0, correct / total));
  let score = SAT_CURVE.at(-1)![1];
  for (let i = 1; i < SAT_CURVE.length; i++) {
    const [x0, y0] = SAT_CURVE[i - 1], [x1, y1] = SAT_CURVE[i];
    if (value <= x1) { score = y0 + ((value - x0) / (x1 - x0)) * (y1 - y0); break; }
  }
  if (route === "lower") score = 200 + (score - 200) * SAT_LOWER_ROUTE_SCALE;
  return Math.round(score / 10) * 10;
}

// ---------- Scores: every track reports the same shape

/** One section of a sitting's score. `raw` is right/asked; `blank` counts unanswered questions (a pacing signal). */
export type ScorePart = { key: string; label: string; value: number | null; max: number; format: "int" | "band" | "pct" | "five"; raw?: [number, number]; blank?: number; note?: string };
/** Pass or level against the published marks (JLPT, HSK, TOPIK); null for SAT, IELTS and TOEFL. */
export type ScoreStatus = { passed: boolean; label: string };
export type MockScore = {
  track: Track; headline: number | null; parts: ScorePart[]; status: ScoreStatus | null;
  /** The headline leaves out a section still waiting for its AI grade (IELTS Writing/Speaking). */
  partial: boolean;
};
/** AI grades of the sitting's Writing and Speaking, when done: IELTS bands or TOEFL 0–5 averages. */
export type SittingGrades = { writing: number | null; speaking: number | null };

const part = (key: string, label: string, items: ItemResult[], max: number, value: number | null, format: ScorePart["format"], note?: string): ScorePart => {
  const counts = tally(items);
  return { key, label, value, max, format, raw: [counts.correct, counts.total], blank: items.filter(item => item.blank).length, ...(note ? { note } : {}) };
};
const aiPart = (key: string, label: string, value: number | null, max: number, format: ScorePart["format"]): ScorePart =>
  ({ key, label, value, max, format, ...(value === null ? { note: "AI үнэлгээ хүлээгдэж байна" } : {}) });

export function mockScore(state: ExamState, grades: SittingGrades = { writing: null, speaking: null }): MockScore | null {
  const track = trackOf(state.definition.slug);
  if (!track) return null;
  const items = sittingItems(state);
  const of = (test: (stage: string) => boolean) => items.filter(item => test(item.stage));
  if (track === "sat") {
    const rwItems = of(stage => stage.startsWith("sat-rw")), mathItems = of(stage => stage.startsWith("sat-math"));
    const rwRoute = state.routes["sat-rw-2"] ?? "lower", mathRoute = state.routes["sat-math-2"] ?? "lower";
    const rw = tally(rwItems), math = tally(mathItems);
    const rwScore = satSectionScore(rw.correct, rw.total, rwRoute), mathScore = satSectionScore(math.correct, math.total, mathRoute);
    if (rwScore === null || mathScore === null) return null;
    const route = (value: string) => value === "higher" ? "хүнд модуль" : "хөнгөн модуль";
    return { track, headline: rwScore + mathScore, partial: false, status: null, parts: [
      part("rw", "Reading & Writing", rwItems, 800, rwScore, "int", route(rwRoute)),
      part("math", "Math", mathItems, 800, mathScore, "int", route(mathRoute)),
    ] };
  }
  if (track === "ielts") {
    const listening = of(stage => stage.includes("listening")), reading = of(stage => stage.includes("reading"));
    const l = tally(listening), r = tally(reading);
    const bands = { listening: rawBand("Listening", l.correct, l.total), reading: rawBand("Academic Reading", r.correct, r.total) };
    const overall = ieltsOverall([bands.listening, bands.reading, grades.writing, grades.speaking]);
    const known = [bands.listening, bands.reading].filter((value): value is number => value !== null);
    const headline = overall ?? (known.length ? Math.round((known.reduce((a, b) => a + b, 0) / known.length) * 2) / 2 : null);
    return { track, headline, partial: overall === null, status: null, parts: [
      part("listening", "Listening", listening, 9, bands.listening, "band"),
      part("reading", "Reading", reading, 9, bands.reading, "band"),
      aiPart("writing", "Writing", grades.writing, 9, "band"),
      aiPart("speaking", "Speaking", grades.speaking, 9, "band"),
    ] };
  }
  if (track === "toefl") {
    // ETS publishes no raw-to-band table, so the site keeps percentages and the AI's 0–5 averages.
    const reading = of(stage => stage.startsWith("toefl-r")), listening = of(stage => stage.startsWith("toefl-l")), build = of(stage => stage.startsWith("toefl-w"));
    const pct = (list: ItemResult[]) => { const value = share(tally(list)); return value === null ? null : Math.round(value * 100); };
    const r = pct(reading), l = pct(listening), known = [r, l].filter((value): value is number => value !== null);
    return { track, headline: known.length ? Math.round(known.reduce((a, b) => a + b, 0) / known.length) : null, partial: false, status: null, parts: [
      part("reading", "Reading", reading, 100, r, "pct"),
      part("listening", "Listening", listening, 100, l, "pct"),
      ...(build.length ? [part("build", "Build a Sentence", build, 100, pct(build), "pct")] : []),
      aiPart("writing", "Writing (AI)", grades.writing, 5, "five"),
      aiPart("speaking", "Speaking (AI)", grades.speaking, 5, "five"),
    ] };
  }
  if (track === "jlpt-n5" || track === "jlpt-n4") {
    // Unofficial: the share right on each JLPT scoring section's scale. Real JLPT scores are equated, these forms are not.
    const knowledgeItems = of(stage => stage === "jlpt-v" || stage === "jlpt-g"), listeningItems = of(stage => stage === "jlpt-l");
    const scaled = (list: ItemResult[], max: number) => { const value = share(tally(list)); return value === null ? null : Math.round(value * max); };
    const knowledge = scaled(knowledgeItems, JLPT_SECTIONS.knowledge.max), listening = scaled(listeningItems, JLPT_SECTIONS.listening.max);
    if (knowledge === null || listening === null) return null;
    const total = knowledge + listening, pass = meta(track).lines[0].value;
    const short = [total < pass ? `нийт ${pass}` : "", knowledge < JLPT_SECTIONS.knowledge.min ? `үгийн сан·хэлзүй·унших ${JLPT_SECTIONS.knowledge.min}` : "",
      listening < JLPT_SECTIONS.listening.min ? `сонсох ${JLPT_SECTIONS.listening.min}` : ""].filter(Boolean);
    return { track, headline: total, partial: false, status: { passed: !short.length, label: short.length ? short.join(", ") + " хүрээгүй" : "Тэнцэх түвшинд" }, parts: [
      part("knowledge", "Үгийн сан · Хэлзүй · Унших", knowledgeItems, JLPT_SECTIONS.knowledge.max, knowledge, "int", `доод босго ${JLPT_SECTIONS.knowledge.min}`),
      part("listening", "Сонсох", listeningItems, JLPT_SECTIONS.listening.max, listening, "int", `доод босго ${JLPT_SECTIONS.listening.min}`),
    ] };
  }
  if (track === "hsk1" || track === "hsk2") {
    // HSK practice score: 100 per section, the Review page's rule.
    const names: Record<string, string> = { "hsk-l": "听力 · Сонсох", "hsk-r": "阅读 · Унших", "hsk-w": "书写 · Бичих" };
    const parts = state.definition.stages.filter(stage => names[stage.id]).map(stage => {
      const list = of(id => id === stage.id), counts = tally(list);
      return part(stage.id, names[stage.id], list, 100, counts.total ? Math.round((counts.correct * 100) / counts.total) : null, "int");
    }).filter(item => item.raw![1] > 0);
    if (!parts.length) return null;
    const total = parts.reduce((sum, item) => sum + (item.value ?? 0), 0), max = parts.length * 100;
    const passed = total >= max * HSK_PASS_SHARE;
    return { track, headline: total, partial: false, parts, status: { passed, label: passed ? "Тэнцэх түвшинд" : `Тэнцэх ${Math.round(max * HSK_PASS_SHARE)} хүрээгүй` } };
  }
  // TOPIK: points as printed (2–4 a question), Listening and Reading out of 100 each.
  const level: 1 | 2 = track === "topik2" ? 2 : 1;
  const section = (stageId: string, label: string) => {
    const list = of(id => id === stageId);
    const earned = list.filter(item => item.correct).reduce((sum, item) => sum + item.points, 0), max = list.reduce((sum, item) => sum + item.points, 0);
    return { ...part(stageId, label, list, max || 100, list.length ? earned : null, "int"), max: max || 100 };
  };
  const parts = [section("topik-l", "듣기 · Сонсох"), section("topik-r", "읽기 · Унших")];
  if (parts.some(item => item.value === null)) return null;
  const total = parts.reduce((sum, item) => sum + item.value!, 0), grade = topikGrade(level, total);
  return { track, headline: total, partial: false, parts, status: { passed: grade !== null, label: grade ? `${grade}-р түвшин` + (level === 2 ? " (бичихгүйгээр)" : "") : "Түвшин хүрээгүй" } };
}

// ---------- Forecast and trend

/** Sittings needed before a forecast is shown. */
export const FORECAST_MIN = 2;
/** Weighted mean of the last three headline scores (newest counts most), rounded to the track's step. */
export function forecast(track: Track, values: number[]): number | null {
  const recent = values.slice(-3);
  if (values.length < FORECAST_MIN || !recent.length) return null;
  const weights = recent.map((_, index) => index + 1);
  return roundTo(track, recent.reduce((sum, value, index) => sum + value * weights[index], 0) / weights.reduce((a, b) => a + b, 0));
}

/** The first reference line above a score (the next pass mark, level or milestone) and how far it is; null at the top. */
export function nextLine(track: Track, value: number | null): (ScoreLine & { gap: number }) | null {
  if (value === null) return null;
  const line = meta(track).lines.find(item => item.value > value);
  return line ? { ...line, gap: roundTo(track, line.value - value) } : null;
}

/** Of the last five sittings with a pass mark, how many passed (JLPT, HSK, TOPIK). */
export const PASS_WINDOW = 5;
export function passRate(statuses: (ScoreStatus | null)[]) {
  const recent = statuses.filter((value): value is ScoreStatus => value !== null).slice(-PASS_WINDOW);
  return recent.length ? { passed: recent.filter(item => item.passed).length, total: recent.length } : null;
}

/** Each section across sittings (oldest first): first, best, latest, the mean of the last three, and the change since the first. */
export type PartTrend = { key: string; label: string; max: number; format: ScorePart["format"]; first: number; best: number; latest: number; recent: number; change: number; blank: number; asked: number };
export function partTrends(scores: MockScore[]): PartTrend[] {
  const order: string[] = [], byKey = new Map<string, { label: string; max: number; format: ScorePart["format"]; values: number[]; blank: number; asked: number }>();
  for (const score of scores) for (const item of score.parts) {
    if (!byKey.has(item.key)) { order.push(item.key); byKey.set(item.key, { label: item.label, max: item.max, format: item.format, values: [], blank: 0, asked: 0 }); }
    const entry = byKey.get(item.key)!;
    if (item.value !== null) entry.values.push(item.value);
    entry.blank += item.blank ?? 0; entry.asked += item.raw?.[1] ?? 0;
    entry.max = Math.max(entry.max, item.max);
  }
  const round = (format: ScorePart["format"], value: number) => format === "band" ? Math.round(value * 2) / 2 : format === "five" ? Math.round(value * 10) / 10 : Math.round(value);
  return order.map(key => byKey.get(key)!).filter(entry => entry.values.length).map((entry, index) => {
    const values = entry.values, recent = values.slice(-3);
    return { key: order[index], label: entry.label, max: entry.max, format: entry.format, first: values[0], best: Math.max(...values), latest: values.at(-1)!,
      recent: round(entry.format, recent.reduce((a, b) => a + b, 0) / recent.length), change: round(entry.format, values.at(-1)! - values[0]), blank: entry.blank, asked: entry.asked };
  });
}

// ---------- Weak spots

export type TypeStat = { type: string; correct: number; total: number; share: number };
/** Answers a type needs before it can be called weak (like the ЭЕШ weak topics). */
export const WEAK_MIN_ANSWERS = 3;
export const WEAK_COUNT = 3;

/** Accuracy per question type, weakest first; types with too few answers are left out. */
export function typeStats(results: { type: string | null; correct: boolean }[]): TypeStat[] {
  const map = new Map<string, { correct: number; total: number }>();
  for (const result of results) {
    if (!result.type) continue;
    const entry = map.get(result.type) ?? { correct: 0, total: 0 };
    entry.total++; if (result.correct) entry.correct++;
    map.set(result.type, entry);
  }
  return [...map].filter(([, value]) => value.total >= WEAK_MIN_ANSWERS)
    .map(([type, value]) => ({ type, ...value, share: value.correct / value.total }))
    .sort((a, b) => a.share - b.share || b.total - a.total || a.type.localeCompare(b.type));
}
/** The three weakest types that are not already perfect. */
export const weakest = (stats: TypeStat[]) => stats.filter(stat => stat.share < 1).slice(0, WEAK_COUNT);

// ---------- Calendar (Ulaanbaatar, UTC+08, no daylight saving)

const ubShift = (iso: string) => new Date(new Date(iso).getTime() + 8 * 3600_000);
/** "YYYY-MM-DD" of an instant in Ulaanbaatar. */
export const ubDate = (iso: string) => ubShift(iso).toISOString().slice(0, 10);
/** "YYYY-MM" of an instant in Ulaanbaatar. */
export const ubMonth = (iso: string) => ubDate(iso).slice(0, 7);
export function previousMonth(month: string) {
  const [year, value] = month.split("-").map(Number);
  return value === 1 ? `${year - 1}-12` : `${year}-${String(value - 1).padStart(2, "0")}`;
}
const dayIndex = (date: string) => Math.round(Date.parse(date + "T00:00:00Z") / 86400_000);
const fromIndex = (index: number) => new Date(index * 86400_000).toISOString().slice(0, 10);
/** Whole days from today (UB) to a "YYYY-MM-DD" date; negative once it has passed. */
export const daysUntil = (date: string, now: Date) => dayIndex(date) - dayIndex(ubDate(now.toISOString()));

/** Study activity: one cell per day for the last `weeks` weeks (Monday-first columns), with active days and streaks. */
export const ACTIVITY_WEEKS = 12;
export type Activity = { days: { date: string; count: number }[]; activeDays: number; streak: number; longest: number; total: number };
export function activity(instants: string[], now: Date, weeks = ACTIVITY_WEEKS): Activity {
  const today = dayIndex(ubDate(now.toISOString()));
  const monday = today - ((new Date(today * 86400_000).getUTCDay() + 6) % 7);
  const start = monday - (weeks - 1) * 7;
  const counts = new Map<number, number>();
  for (const instant of instants) { const index = dayIndex(ubDate(instant)); if (index >= start && index <= today) counts.set(index, (counts.get(index) ?? 0) + 1); }
  const days = [];
  for (let index = start; index < monday + 7; index++) days.push({ date: fromIndex(index), count: index > today ? -1 : counts.get(index) ?? 0 });
  let longest = 0, run = 0;
  for (let index = start; index <= today; index++) { run = counts.has(index) ? run + 1 : 0; longest = Math.max(longest, run); }
  // Today still counts as part of a streak that ran until yesterday.
  let streak = 0;
  for (let index = counts.has(today) ? today : today - 1; counts.has(index); index--) streak++;
  return { days, activeDays: counts.size, streak, longest, total: [...counts.values()].reduce((a, b) => a + b, 0) };
}
