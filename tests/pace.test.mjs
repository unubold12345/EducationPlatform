import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { PACE_COPY, PACE_EESH, PACE_EXAMS, clockText, eeshSubjectOf, isPaceExam, isPaceKey, isPaceSectionId, paceGroups, paceLead, pacePath, paceSummary, paceTargets, runQuery, signedClock } from "../src/modules/pace/catalog.ts";
import { inWorkspace, workspaceTab } from "../src/modules/workspace/paths.ts";

// Workshop → Цагийн менежмент for every exam (owner requests 2026-11-24): a whole timed section of a mock, in order,
// against the real section's time; no random fixed-size sets.
const text = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");

test("the trainer covers SAT, IELTS, TOEFL, JLPT, HSK and TOPIK at one workspace address each", () => {
  assert.deepEqual([...PACE_EXAMS], ["sat", "ielts", "toefl", "jlpt", "hsk", "topik"]);
  assert.ok(isPaceExam("topik") && !isPaceExam("eesh") && !isPaceExam(undefined));
  for (const exam of PACE_EXAMS) {
    assert.equal(pacePath(exam), "/labs/pace/" + exam);
    assert.ok(inWorkspace(pacePath(exam)) && workspaceTab(pacePath(exam)) === "workshop", exam);
    assert.ok(PACE_COPY[exam].tile && PACE_COPY[exam].tag, exam);
  }
  assert.ok(existsSync(new URL("../src/app/labs/pace/[exam]/page.tsx", import.meta.url)));
  assert.match(text("src/lib/return-path.ts"), /\^\\\/labs\\\/pace\\\/\(sat\|ielts\|toefl\|jlpt\|hsk\|topik\)\$/);
  // A tile in every exam's Workshop tab: SAT through its workshop list, IELTS and TOEFL on the page, the language tabs in their workshop.
  assert.match(text("src/modules/sat-workshop/catalog.ts"), /href: "\/labs\/pace\/sat"/);
  const workshop = text("src/app/workspace/workshop/page.tsx");
  assert.match(workshop, /paceTile\("toefl"\)/);
  assert.match(workshop, /paceTile\("ielts"\)/);
  assert.match(text("src/modules/language-decks/workshop.tsx"), /pacePath\(exam\)/);
});

test("ЭЕШ subjects use the same trainer on their own Workshop page (owner 2026-11-24)", () => {
  assert.deepEqual(PACE_EESH, ["eesh-math", "eesh-physics", "eesh-chemistry", "eesh-biology", "eesh-english"]);
  for (const key of PACE_EESH) {
    assert.ok(isPaceKey(key) && !isPaceExam(key), key);
    assert.equal(pacePath(key), `/labs/eesh/${eeshSubjectOf(key)}/pace`);
  }
  assert.equal(eeshSubjectOf("sat"), null);
  for (const value of ["eesh-history", "eesh", "eesh-", undefined]) assert.ok(!isPaceKey(value), String(value));
  // A paper list: the free paper first, then the years, newest first; access is the ЭЕШ ("entrance") plan's.
  const service = text("src/modules/pace/service.ts");
  assert.match(service, /freeMocksOf\("entrance"\)\.filter\(mock => mock\.subject === subject\)/);
  assert.match(service, /sort\(\(a, b\) => b\.year - a\.year/);
  assert.match(service, /hubAccess\(userId, list\.map\(mock => mock\.slug\), eeshSubjectOf\(exam\) \? "entrance" : exam\)/);
  assert.match(text("src/app/api/labs/pace/route.ts"), /isPaceKey\(/);
  const page = text("src/app/labs/eesh/[subject]/pace/page.tsx");
  assert.match(page, /<PaceTrainer exam=\{key\} mocks=\{await paceMocks\(session\.user\.id, key\)\} \/>/);
  // The page stays open during a timed sitting (owner 2026-12-15); the API refuses only the paper being sat.
  assert.doesNotMatch(page, /activeTimedSitting/);
  // The old ten-question ЭЕШ pacing set is gone.
  assert.ok(!existsSync(new URL("../src/modules/eesh-workshop/pace.tsx", import.meta.url)));
  assert.deepEqual(paceGroups([{ level: "Үнэгүй туршилт" }, { level: "2025 он" }, { level: "2025 он" }, { level: null }].map((mock, i) => ({ ...mock, slug: "m" + i })))
    .map(group => [group.title, group.mocks.length]), [["Үнэгүй туршилт", 1], ["2025 он", 2], ["Бусад", 1]]);
});

test("a run has its own address, so leaving it returns to the trainer's picker (owner 2026-11-24)", () => {
  assert.equal(runQuery("sat-free", "sat-math-1:higher"), "?mock=sat-free&section=sat-math-1%3Ahigher");
  const trainer = text("src/modules/pace/trainer.tsx");
  // A run pushes ?mock=&section= above the picker; without `section` the picker shows; a reload starts clean.
  assert.match(trainer, /window\.history\.pushState\(null, "", query\)/);
  assert.match(trainer, /const phase: Phase = inRun \? stage : "pick"/);
  assert.match(trainer, /window\.history\.replaceState\(null, "", window\.location\.pathname\)/);
  // The frame's back link goes back in history while a run is open, on both the exam and the ЭЕШ pages.
  const back = text("src/components/workshop-back.tsx");
  assert.match(back, /useSearchParams\(\)\.has\("section"\)/);
  assert.match(back, /window\.history\.back\(\)/);
  assert.match(text("src/app/labs/pace/[exam]/page.tsx"), /run: "Цагийн менежмент"/);
  assert.match(text("src/modules/eesh-workshop/frame.tsx"), /current === "pace" \? \{ run: "Цагийн менежмент" \}/);
});

test("section ids are a stage id, optionally with an adaptive route", () => {
  for (const id of ["sat-rw-1", "sat-math-2:higher", "topik-reading", "x:lower"]) assert.ok(isPaceSectionId(id), id);
  for (const id of ["", "SAT", "a:middle", "a/b", "a".repeat(61), 5, null]) assert.ok(!isPaceSectionId(id), String(id));
});

test("clocks read as an exam clock does", () => {
  assert.equal(clockText(0), "0:00");
  assert.equal(clockText(71), "1:11");
  assert.equal(clockText(4200), "70:00");
  assert.equal(clockText(-5), "0:00");
  assert.equal(signedClock(-65), "+1:05");
  assert.equal(signedClock(65), "1:05");
});

test("targets honour a task's stated minutes and split the rest by points", () => {
  // IELTS Writing: 20 and 40 minutes told in the prompts fill the 60-minute section.
  const ielts = paceTargets([{ prompt: "You should spend about 20 minutes on this task." }, { prompt: "You should spend about 40 minutes on this task." }], 3600);
  assert.deepEqual(ielts, [1200, 2400]);
  // TOPIK writing: 10, 10, 30 and 50 points share 50 minutes by points.
  const topik = paceTargets([{ points: 10 }, { points: 10 }, { points: 30 }, { points: 50 }], 3000);
  assert.deepEqual(topik.map(Math.round), [300, 300, 900, 1500]);
  // An even paper splits evenly and every share adds up to the section.
  const even = paceTargets(Array.from({ length: 27 }, () => ({})), 1920);
  assert.ok(even.every(value => Math.abs(value - 1920 / 27) < 1e-9));
  assert.ok(Math.abs(even.reduce((sum, value) => sum + value, 0) - 1920) < 1e-6);
  // A told time beside ordinary questions: the rest goes to the others.
  assert.deepEqual(paceTargets([{ prompt: "spend about 10 minutes" }, {}, {}], 900), [600, 150, 150]);
  // Told times longer than the section are scaled down to it.
  assert.deepEqual(paceTargets([{ prompt: "spend about 20 minutes" }, { prompt: "spend about 40 minutes" }], 1800), [600, 1200]);
});

test("the schedule lead is the answered questions' budget against the time used", () => {
  assert.equal(paceLead([60, 60, 60], [true, true, false], 100), 20);
  assert.equal(paceLead([60, 60, 60], [true, false, false], 100), -40);
  assert.equal(paceLead([60], [false], 0), 0);
});

test("a finished run counts answers in time, slow questions and the worst part", () => {
  const summary = paceSummary([
    { time: 50, target: 60, answeredAt: 50, correct: true, part: "Passage 1" },
    { time: 200, target: 60, answeredAt: 250, correct: false, part: "Passage 1" },
    { time: 70, target: 60, answeredAt: 320, correct: true, part: "Passage 2" },
    { time: 10, target: 60, answeredAt: null, correct: false, part: "Passage 2" },
    { time: 30, target: 60, answeredAt: 350, correct: null, part: "Passage 2" },
  ], 300);
  assert.equal(summary.total, 360);
  assert.equal(summary.onTime, false);
  assert.equal(summary.answered, 4);
  assert.equal(summary.inTime, 2);
  assert.equal(summary.correct, 2);
  assert.equal(summary.correctInTime, 1);
  assert.equal(summary.graded, 4);
  // Over one and a half times its share and at least 15 seconds over.
  assert.deepEqual(summary.slow, [1]);
  assert.deepEqual(summary.parts.map(part => [part.part, part.questions, part.time, part.target, part.correct, part.graded]), [
    ["Passage 1", 2, 250, 120, 1, 2], ["Passage 2", 3, 110, 180, 1, 2],
  ]);
  assert.equal(summary.worst?.part, "Passage 1");
  // One part, or no part over its share, names none.
  assert.equal(paceSummary([{ time: 10, target: 60, answeredAt: 10, correct: true, part: "A" }], 60).worst, null);
});

test("the pace API gives a whole section by practice mode's access rule and saves nothing", () => {
  const service = text("src/modules/pace/service.ts");
  // Practice access (free mock, purchase, plan, pick) and the open-sitting block on every request.
  assert.match(service, /await requirePractice\(userId, slug\)/);
  // JLPT, HSK and TOPIK need that exam's plan in the API as on the page.
  assert.match(service, /isLanguageExam\(exam\) && !await hasLanguageStudy\(userId, exam\)/);
  assert.match(service, /paceCatalog\(exam\)\.some\(mock => mock\.slug === slug\)/);
  // The section's questions are the practice form's (key-free), in the mock's order, from the published definition.
  assert.match(service, /source\.form\.questions\.filter\(question => ids\.has\(question\.id\)\)/);
  assert.match(service, /await getExam\(slug\)/);
  // Listening keeps the recording's pace and speaking its own clock.
  assert.match(service, /stage\.kind === "questions" \|\| stage\.kind === "writing"/);
  // Marked with the practice grader, every answer checked against the section; nothing written to the database.
  assert.match(service, /validPracticeCheck\(source\.form/);
  assert.doesNotMatch(service, /\bdb\.|applyPracticeCheck|random|shuffle/);
  const route = text("src/app/api/labs/pace/route.ts");
  assert.match(route, /export async function GET[\s\S]*apiUser\(request\)/);
  assert.match(route, /export async function POST[\s\S]*checkOrigin\(request\)[\s\S]*apiUser\(request\)[\s\S]*readJson\(request, 200 \* 1024\)/);
  assert.match(route, /TimedSittingOpen/);
  const page = text("src/app/labs/pace/[exam]/page.tsx");
  assert.match(page, /studyGate\(session\.user\.id, exam/);
  assert.doesNotMatch(page, /activeTimedSitting/);
  assert.match(service, /const source = await requirePractice\(userId, slug\);/, "the mock being sat is refused by the practice rule");
  // The old random 5/10-question SAT set is gone.
  assert.ok(!existsSync(new URL("../src/app/api/labs/sat-pace/route.ts", import.meta.url)));
  assert.doesNotMatch(text("src/modules/pace/trainer.tsx"), /Math\.random|size=/);
});
