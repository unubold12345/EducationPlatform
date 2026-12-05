import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { allExamSlugs, findExam } from "../src/modules/exams/definitions.ts";
import { createExamState } from "../src/modules/exams/engine.ts";
import {
  FORECAST_MIN, HSK_PASS_SHARE, SAT_LOWER_ROUTE_SCALE, TRACKS, activity, daysUntil, forecast, formatScore, mockScore, nextLine, partTrends, passRate,
  previousMonth, questionType, satSectionScore, sectionFor, sittingItems, trackOf, tracksOf, typeMap, typeStats, ubDate, ubMonth, weakest,
} from "../src/modules/pro-perks/scores.ts";
import { typeTip } from "../src/modules/pro-perks/tips.ts";
import { COACHING_PROGRAMS, coachingExams, coachingPlansFor, subscriptionPlans } from "../src/modules/subscriptions/plans.ts";
import { workspaceTab } from "../src/modules/workspace/paths.ts";

const text = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const tracked = allExamSlugs().filter(slug => trackOf(slug));

test("coaching per exam (owner rule 2026-11-20): SAT, IELTS and TOEFL Pro open their own exam; the retired family Pro plans keep theirs; Basic none", () => {
  assert.deepEqual([...COACHING_PROGRAMS].sort(), ["asian_pro", "english_pro", "ielts_pro", "language", "sat_pro", "toefl_pro"]);
  assert.deepEqual(coachingExams("sat_pro"), ["sat"]);
  assert.deepEqual(coachingExams("ielts_pro"), ["ielts"]);
  assert.deepEqual(coachingExams("toefl_pro"), ["toefl"]);
  assert.deepEqual(coachingExams("english_pro"), ["sat", "ielts", "toefl"]);
  assert.deepEqual(coachingExams("asian_pro"), ["jlpt", "hsk", "topik"]);
  assert.deepEqual([...coachingExams("language")].sort(), ["hsk", "ielts", "jlpt", "sat", "toefl", "topik"]);
  for (const program of ["sat_basic", "ielts_basic", "toefl_basic", "jlpt_basic", "hsk_basic", "topik_basic", "english_basic", "asian_basic", "entrance", "language_basic"]) assert.deepEqual(coachingExams(program), [], program);
  // The Pro plans on sale for a "take Pro" link; JLPT, HSK and TOPIK have none yet.
  assert.deepEqual(coachingPlansFor(["sat", "ielts", "toefl"]).map(plan => plan.program), ["sat_pro", "ielts_pro", "toefl_pro"]);
  assert.deepEqual(coachingPlansFor(["jlpt"]), []);
  assert.deepEqual(tracksOf(["jlpt", "hsk", "topik"]).map(track => track.id), ["jlpt-n5", "jlpt-n4", "hsk1", "hsk2", "topik1", "topik2"]);
  assert.deepEqual(tracksOf(["ielts"]).map(track => track.id), ["ielts"]);
  assert.match(subscriptionPlans.find(plan => plan.program === "sat_pro").features.join("|"), /Онооны таамаг.*Сул талын төлөвлөгөө.*SAT сэдвийн/);
  for (const program of ["ielts_pro", "toefl_pro"]) assert.match(subscriptionPlans.find(plan => plan.program === program).features.join("|"), /Онооны таамаг.*Сул талын төлөвлөгөө/);
  for (const plan of subscriptionPlans) assert.doesNotMatch(plan.features.join("|") + plan.description, /номын сан/i, plan.program);
});

test("tracks: full mocks of every exam except ЭЕШ; free half mocks are left out", () => {
  const cases = { "sat-full-03": "sat", "ielts-academic-12": "ielts", "toefl-09": "toefl", "jlpt-n5-02": "jlpt-n5", "jlpt-n4-06": "jlpt-n4",
    "hsk1-mock-01": "hsk1", "hsk2-mock-04": "hsk2", "topik1-mock-02": "topik1", "topik2-mock-03": "topik2" };
  for (const [slug, track] of Object.entries(cases)) assert.equal(trackOf(slug), track, slug);
  for (const slug of ["sat-free", "ielts-academic-free", "jlpt-n5-free", "hsk1-free", "eesh-math-2024-a"]) assert.equal(trackOf(slug), null, slug);
  assert.ok(!allExamSlugs().some(slug => slug.startsWith("eesh") && trackOf(slug)));
  assert.deepEqual([...new Set(tracked.map(trackOf))].sort(), TRACKS.map(track => track.id).sort());
});

test("every auto-graded question of every tracked full mock has a type with its own tip", () => {
  const missing = [], types = new Set();
  for (const slug of tracked) {
    const definition = findExam(slug);
    const map = typeMap(definition);
    for (const stage of definition.stages) for (const question of [...stage.questions, ...(stage.variants?.lower ?? []), ...(stage.variants?.higher ?? [])]) {
      if (stage.kind === "preparation" || question.kind === "essay" || question.kind === "speaking") continue;
      const type = map.get(question.id);
      if (!type) missing.push(slug + "/" + question.id); else types.add(type);
    }
  }
  assert.deepEqual(missing, []);
  for (const type of types) assert.doesNotMatch(typeTip(type), /цаггүй дадлагаар давтаж/, "generic tip for " + type);
  // The IELTS wording rules find every task family the forms use.
  // No "Map / plan labelling": the recorded Listening sets (2026-11-29) have no plan; the type stays for older attempts.
  for (const type of ["True / False / Not Given", "Yes / No / Not Given", "Matching headings", "Matching information", "Sentence / summary completion", "Form / note completion"]) assert.ok(types.has(type), type);
  // TOPIK blocks of the same kind count together.
  assert.ok(types.has("읽기 · Бичвэр унших") && ![...types].some(type => /^(듣기|읽기) \[/.test(type)));
});

test("question types: SAT domain, TOEFL task page, IELTS wording, JLPT/HSK domain, TOPIK block kind; AI-graded work has none", () => {
  const stage = { id: "ielts-reading", title: "", seconds: 1, kind: "questions", instructions: "", questions: [] };
  assert.equal(questionType("ielts", stage, { id: "a", domain: "Academic Reading", prompt: "x", kind: "choice", options: ["TRUE", "FALSE", "NOT GIVEN"], answers: [], explanation: "" }), "True / False / Not Given");
  assert.equal(questionType("ielts", stage, { id: "b", domain: "Academic Reading", prompt: "Choose the correct heading for paragraph B", kind: "choice", options: ["i", "ii"], answers: [], explanation: "" }), "Matching headings");
  assert.equal(questionType("sat", stage, { id: "c", domain: "Algebra", prompt: "x", kind: "number", answers: [], explanation: "" }), "Algebra");
  assert.equal(questionType("topik", stage, { id: "t", domain: "듣기 [27～28] · Урт яриа", prompt: "x", kind: "choice", answers: [], explanation: "" }), "듣기 · Урт яриа");
  assert.equal(questionType("topik", stage, { id: "w", domain: "쓰기 [54] · Эссэ", prompt: "x", kind: "essay", answers: [], explanation: "" }), null);
  assert.equal(questionType("ielts", { ...stage, id: "ielts-writing" }, { id: "d", domain: "Writing", prompt: "x", kind: "essay", answers: [], explanation: "" }), null);
  const toefl = findExam("toefl-02");
  assert.equal(typeMap(toefl).get("toefl02-r1-01"), "Complete the Words");
  assert.equal(sectionFor(toefl, "Read in Daily Life"), "toefl02-r1-g3");
  assert.equal(sectionFor(findExam("ielts-academic-04"), "Form / note completion"), "ielts-listening");
  // Asian practice sections are the printed blocks (group ids), which the practice page opens with ?section=.
  const jlpt = findExam("jlpt-n4-01"), topik = findExam("topik2-mock-01");
  const jlptGroup = sectionFor(jlpt, "文法 · Хэлзүй"), topikGroup = sectionFor(topik, "듣기 · Лекц");
  assert.ok(jlpt.stages.some(item => item.groups?.some(group => group.id === jlptGroup)), String(jlptGroup));
  assert.ok(topik.stages.some(item => item.groups?.some(group => group.id === topikGroup)), String(topikGroup));
});

test("SAT estimate: monotone, 200–800, the easier route is capped", () => {
  assert.equal(satSectionScore(0, 50, "higher"), 200);
  assert.equal(satSectionScore(50, 50, "higher"), 800);
  assert.equal(satSectionScore(50, 50, "lower"), Math.round((200 + 600 * SAT_LOWER_ROUTE_SCALE) / 10) * 10);
  assert.equal(satSectionScore(25, 50, "higher"), 510);
  assert.equal(satSectionScore(3, 0, "higher"), null);
  let previous = 0;
  for (let correct = 0; correct <= 44; correct++) {
    const score = satSectionScore(correct, 44, "higher");
    assert.ok(score >= previous && score % 10 === 0 && score >= 200 && score <= 800);
    assert.ok(satSectionScore(correct, 44, "lower") <= score);
    previous = score;
  }
});

/** A finished snapshot answering `share` of the questions right (the rest wrong, or blank when `blank`). */
function answered(slug, share, route = "higher", blank = false) {
  const definition = findExam(slug);
  const state = createExamState(definition, Date.parse("2026-11-01T02:00:00Z"));
  for (const stage of definition.stages) if (stage.variants) state.routes[stage.id] = route;
  let index = 0;
  for (const stage of definition.stages) {
    const questions = stage.variants ? stage.variants[route] : stage.questions;
    for (const question of questions) {
      if (!question.answers.length) continue;
      const right = index++ % 10 < share * 10;
      // A "Choose TWO letters" box takes its own letter of the set: the same letter twice scores once.
      if (right) state.responses[question.id] = question.answers[question.letters?.at ?? 0];
      else if (!blank) state.responses[question.id] = question.options?.find(option => !question.answers.includes(option)) ?? "zzz-wrong";
    }
  }
  state.finishedAt = "2026-11-10T03:00:00Z";
  return state;
}
const part = (score, key) => score.parts.find(item => item.key === key);

test("English sitting scores come from the snapshot: SAT sections, IELTS bands with AI grades, TOEFL percentages", () => {
  const perfect = mockScore(answered("sat-full-02", 1));
  assert.equal(perfect.track, "sat");
  assert.equal(perfect.headline, 1600);
  assert.equal(part(perfect, "rw").raw[0], part(perfect, "rw").raw[1]);
  const lower = mockScore(answered("sat-full-02", 1, "lower"));
  assert.ok(lower.headline < 1600 && part(lower, "rw").note === "хөнгөн модуль");
  assert.ok(sittingItems(answered("sat-full-02", 1)).every(item => item.type));

  const ielts = mockScore(answered("ielts-academic-05", 1), { writing: 6.5, speaking: 7 });
  assert.equal(part(ielts, "listening").value, 9);
  assert.equal(part(ielts, "reading").value, 9);
  assert.equal(ielts.headline, 8);
  assert.equal(ielts.partial, false);
  const waiting = mockScore(answered("ielts-academic-05", 1));
  assert.equal(waiting.headline, 9);
  assert.equal(waiting.partial, true);

  const toefl = mockScore(answered("toefl-03", 0.5), { writing: 3.5, speaking: null });
  assert.equal(toefl.track, "toefl");
  assert.ok(part(toefl, "reading").value > 30 && part(toefl, "reading").value < 70, String(part(toefl, "reading").value));
  assert.equal(part(toefl, "writing").value, 3.5);
  assert.equal(toefl.status, null);
  assert.equal(mockScore(answered("sat-free", 1)), null);
});

test("JLPT: unofficial 0–120 + 0–60, pass needs the total and both sectional minimums", () => {
  const perfect = mockScore(answered("jlpt-n4-02", 1));
  assert.equal(perfect.headline, 180);
  assert.deepEqual(perfect.parts.map(item => [item.key, item.value, item.max]), [["knowledge", 120, 120], ["listening", 60, 60]]);
  assert.equal(perfect.status.passed, true);
  const half = mockScore(answered("jlpt-n5-03", 0.5));
  assert.ok(half.headline >= 85 && half.headline <= 95, String(half.headline));
  assert.equal(half.status.passed, true); // N5 passes at 80 with 38 and 19
  const low = mockScore(answered("jlpt-n4-02", 0.3));
  assert.equal(low.status.passed, false);
  assert.match(low.status.label, /^нийт 90.* хүрээгүй$/);
  assert.equal(nextLine("jlpt-n4", low.headline).value, 90);
  assert.equal(nextLine("jlpt-n4", 150), null);
});

test("HSK: 100 per section, pass at 60%; HSK 2 adds writing", () => {
  const one = mockScore(answered("hsk1-mock-02", 1));
  assert.deepEqual(one.parts.map(item => item.key), ["hsk-l", "hsk-r"]);
  assert.equal(one.headline, 200);
  assert.equal(one.status.passed, true);
  const two = mockScore(answered("hsk2-mock-01", 0.5));
  assert.deepEqual(two.parts.map(item => item.key), ["hsk-l", "hsk-r", "hsk-w"]);
  assert.equal(two.status.passed, two.headline >= 300 * HSK_PASS_SHARE);
  assert.equal(TRACKS.find(track => track.id === "hsk2").lines[0].value, 180);
});

test("TOPIK: printed points, Listening + Reading, the level reached (TOPIK Ⅱ without writing)", () => {
  const perfect = mockScore(answered("topik1-mock-01", 1));
  assert.equal(perfect.headline, 200);
  assert.deepEqual(perfect.parts.map(item => [item.key, item.value, item.max]), [["topik-l", 100, 100], ["topik-r", 100, 100]]);
  assert.equal(perfect.status.label, "2-р түвшин");
  const two = mockScore(answered("topik2-mock-02", 1));
  assert.equal(two.headline, 200);
  assert.match(two.status.label, /^5-р түвшин \(бичихгүйгээр\)/);
  assert.equal(mockScore(answered("topik1-mock-01", 0)).status.passed, false);
  assert.deepEqual(TRACKS.find(track => track.id === "topik2").lines.map(line => line.value), [120, 150, 190]);
});

test("forecast, next line, pass rate and section trends", () => {
  assert.equal(FORECAST_MIN, 2);
  assert.equal(forecast("sat", [1200]), null);
  assert.equal(forecast("sat", [1000, 1300]), 1200);
  assert.equal(forecast("sat", [900, 1000, 1100, 1300]), 1180);
  assert.equal(forecast("ielts", [6, 6.5, 7]), 6.5);
  assert.equal(forecast("toefl", [50, 70]), 63);
  assert.equal(forecast("jlpt-n5", [70, 85]), 80);
  assert.deepEqual(nextLine("sat", 1180), { value: 1200, label: "1200", gap: 20 });
  assert.equal(nextLine("ielts", 6.2).gap, 0.5);
  assert.equal(nextLine("toefl", 60), null);
  assert.equal(formatScore("ielts", 6), "6.0");
  assert.equal(formatScore("toefl", 61), "61%");
  assert.deepEqual(passRate([null, { passed: true, label: "" }, { passed: false, label: "" }]), { passed: 1, total: 2 });
  assert.equal(passRate([null, null]), null);
  const scores = [answered("jlpt-n5-01", 0.4, "higher", true), answered("jlpt-n5-02", 0.6), answered("jlpt-n5-03", 0.8)].map(state => mockScore(state));
  const [knowledge, listening] = partTrends(scores);
  assert.equal(knowledge.key, "knowledge");
  assert.equal(knowledge.first, scores[0].parts[0].value);
  assert.equal(knowledge.latest, scores[2].parts[0].value);
  assert.equal(knowledge.best, Math.max(...scores.map(score => score.parts[0].value)));
  assert.ok(knowledge.change > 0 && listening.blank > 0 && listening.asked > listening.blank);
});

test("calendar: Ulaanbaatar days, exam countdown, study streaks", () => {
  assert.equal(ubDate("2026-11-19T16:30:00Z"), "2026-11-20");
  assert.equal(daysUntil("2026-12-05", new Date("2026-11-20T03:00:00Z")), 15);
  assert.equal(daysUntil("2026-11-19", new Date("2026-11-20T03:00:00Z")), -1);
  const now = new Date("2026-11-20T04:00:00Z"); // a Friday in UB
  const result = activity(["2026-11-19T02:00:00Z", "2026-11-18T02:00:00Z", "2026-11-18T05:00:00Z", "2026-11-10T02:00:00Z", "2025-01-01T00:00:00Z"], now);
  assert.equal(result.days.length, 12 * 7);
  assert.equal(new Date(result.days[0].date + "T00:00:00Z").getUTCDay(), 1, "columns start on Monday");
  assert.equal(result.streak, 2); // yesterday and the day before; today not yet
  assert.equal(result.longest, 2);
  assert.equal(result.activeDays, 3);
  assert.equal(result.total, 4);
  assert.equal(result.days.find(day => day.date === "2026-11-18").count, 2);
  assert.equal(result.days.find(day => day.date === "2026-11-22").count, -1, "days after today are empty");
  assert.equal(activity([], now).streak, 0);
});

test("weak spots: at least three answers, weakest first, perfect types never listed", () => {
  const results = [
    ...Array.from({ length: 4 }, (_, i) => ({ type: "Algebra", correct: i === 0 })),
    ...Array.from({ length: 5 }, () => ({ type: "Geometry and Trigonometry", correct: true })),
    ...Array.from({ length: 2 }, () => ({ type: "Advanced Math", correct: false })),
    ...Array.from({ length: 3 }, (_, i) => ({ type: "Craft and Structure", correct: i < 2 })),
    { type: null, correct: false },
  ];
  const stats = typeStats(results);
  assert.deepEqual(stats.map(stat => stat.type), ["Algebra", "Craft and Structure", "Geometry and Trigonometry"]);
  assert.deepEqual(weakest(stats).map(stat => stat.type), ["Algebra", "Craft and Structure"]);
});

test("Ulaanbaatar months", () => {
  assert.equal(ubMonth("2026-11-30T17:00:00Z"), "2026-12");
  assert.equal(ubMonth("2026-11-30T15:59:00Z"), "2026-11");
  assert.equal(previousMonth("2026-01"), "2025-12");
  assert.equal(previousMonth("2026-11"), "2026-10");
});

test("pages and APIs check the plan on the server; the library is removed", () => {
  // Owner request 2026-11-23: «Ахиц ба таамаг» is a Workshop page for IELTS, TOEFL and SAT, not a rail tab.
  assert.equal(workspaceTab("/labs/progress"), "workshop");
  assert.equal(workspaceTab("/labs/progress/drill"), "workshop");
  assert.equal(workspaceTab("/workspace/progress"), null);
  assert.doesNotMatch(text("src/modules/workspace/shell.tsx"), /progress/);
  for (const page of ["page.tsx", "drill/page.tsx"]) assert.match(text("src/app/workspace/progress/" + page), /redirect\("\/labs\/progress/);
  for (const exam of ["ielts", "toefl", "sat"]) assert.match(text("src/app/workspace/workshop/page.tsx"), new RegExp(`progressTile\\("${exam}"\\)`));
  assert.equal(workspaceTab("/workspace/library"), null);
  assert.match(text("src/app/labs/progress/page.tsx"), /const access = await coachingAccess\(user\.id\)[\s\S]*progressReport\(user\.id, access\.exams\)/);
  assert.match(text("src/app/labs/progress/drill/page.tsx"), /coachingPlan\(user\.id, \["sat"\]\)/);
  assert.match(text("src/modules/pro-perks/service.ts"), /export async function satDrill[\s\S]*await requireCoaching\(userId, \["sat"\]\)[\s\S]*await requirePractice\(userId, slug\)/);
  // The report reads only the exams the plans cover.
  assert.match(text("src/modules/pro-perks/service.ts"), /const tracks = tracksOf\(exams\)/);
  // A covered exam without results is listed as not started instead of disappearing.
  assert.match(text("src/modules/pro-perks/service.ts"), /if \(!sittings\.length && !results\.length\) \{ notStarted\.push\(/);
  // Owner request 2026-11-22: the Library (graded classics and students' own books) is removed.
  for (const path of ["src/app/workspace/library", "src/app/api/workspace/library", "src/app/api/books", "src/modules/books", "src/modules/pro-perks/library", "src/modules/pro-perks/reader.tsx"]) assert.ok(!existsSync(new URL("../" + path, import.meta.url)), path);
  assert.doesNotMatch(text("src/modules/workspace/shell.tsx") + text("src/lib/return-path.ts"), /workspace\/library/);
  assert.doesNotMatch(text("prisma/schema.prisma"), /model Book\b/);
});
