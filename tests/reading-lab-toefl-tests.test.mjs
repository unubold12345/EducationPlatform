import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  FREE_TOEFL_TESTS, LATE_GRACE_SECONDS, applyTestRequest, blankTestState, findToeflTest, freeToeflTest, gapRight, gradeModule, moduleIds, overTime,
  publicTestState, publicToeflTest, readTestRequest, readTestState, routeFor, testMinutes, testQuestions, toeflReadingTests,
} from "../src/modules/reading-lab/toefl-tests.ts";

// TOEFL Reading Lab: ten full TOEFL iBT Reading sections (owner request 2026-11-30). Offline: the built tests, the marking,
// the routing and every step of a sitting as the server applies it.
const text = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const DAILY_FORMATS = ["email", "notice", "text_messages", "social_post", "schedule", "flyer", "menu", "memo", "advertisement", "receipt", "webpage", "instructions", "letter", "form", "review"];
const tasksOf = (test, part) => test.modules[part].map(task => task.type);
const countOf = (test, part) => test.modules[part].reduce((sum, task) => sum + task.questions.length, 0);

/** Answers that get exactly `right` questions of a module right (the first ones), the rest wrong. */
function answersFor(test, part, right) {
  const answers = {};
  let index = 0;
  for (const task of test.modules[part]) for (const question of task.questions) {
    const good = index++ < right;
    if (task.type === "words") answers[question.id] = good ? question.answer.slice(question.prefix.length) : "q".repeat(question.missing);
    else answers[question.id] = good ? question.answer : (question.answer + 1) % 4;
  }
  return answers;
}
const T0 = 1_800_000_000_000;
function step(test, state, request, now = T0) {
  const outcome = applyTestRequest(test, state, { attempts: state.attempts, ...request }, now);
  assert.ok("state" in outcome, JSON.stringify(outcome));
  return outcome.state;
}

test("no sitting rewards a length guess: always the longest, 2nd, 3rd or shortest option scores at most 36%", () => {
  for (const test of toeflReadingTests) for (const route of ["lower", "upper"]) {
    const share = [0, 0, 0, 0];
    const questions = [...test.modules.router, ...test.modules[route]].filter(task => task.type !== "words").flatMap(task => task.questions);
    for (const question of questions) {
      const lengths = question.options.map(option => option.length), key = lengths[question.answer];
      const above = lengths.filter(n => n > key).length, ties = lengths.filter(n => n === key).length;
      for (let rank = above; rank < above + ties; rank++) share[rank] += 1 / ties;
    }
    assert.equal(questions.length, 20, test.id);
    assert.ok(Math.max(...share) / questions.length <= 0.36, `${test.id} router + ${route}: ${share.map(value => Math.round(value / questions.length * 100) + "%").join(" ")}`);
  }
});

test("ten tests in the 2026 blueprint: Module 1 of 35, Upper and Lower of 15 each", () => {
  assert.equal(toeflReadingTests.length, 10);
  toeflReadingTests.forEach((test, index) => {
    const ids = new Set();
    assert.equal(test.id, `toefl-reading-${String(index + 1).padStart(2, "0")}`);
    assert.equal(test.number, index + 1);
    assert.deepEqual(test.minutes, { router: 20, lower: 9, upper: 9 });
    assert.deepEqual(test.routing, { upper: 21, of: 35 });
    assert.equal(testQuestions(test), 50);
    assert.equal(testMinutes(test), 29);
    assert.deepEqual(tasksOf(test, "router"), ["words", "words", "daily", "daily", "daily", "daily", "academic"]);
    assert.deepEqual(tasksOf(test, "lower"), ["words", "daily", "daily"]);
    assert.deepEqual(tasksOf(test, "upper"), ["words", "academic"]);
    assert.equal(countOf(test, "router"), 35);
    assert.equal(countOf(test, "lower"), 15);
    assert.equal(countOf(test, "upper"), 15);
    assert.equal(test.passages.length, 2);
    for (const part of ["router", "lower", "upper"]) {
      test.modules[part].flatMap(task => task.questions).forEach((question, at) => {
        assert.equal(question.number, part === "router" ? at + 1 : 36 + at, `${test.id} ${part} numbering`);
        assert.ok(!ids.has(question.id), `${test.id}: question ids are unique: ${question.id}`);
        ids.add(question.id);
        assert.ok(question.explanation.trim().length > 3, `${question.id} has an explanation`);
      });
      for (const task of test.modules[part]) {
        if (task.type === "words") {
          assert.equal(task.questions.length, 10);
          const placed = task.segments.filter(part => typeof part !== "string").map(part => part.q);
          assert.deepEqual(placed, task.questions.map(question => question.id), "every gap sits in the paragraph once, in order");
          for (const question of task.questions) {
            assert.match(question.answer, /^[a-z]+$/i);
            assert.ok(question.answer.toLowerCase().startsWith(question.prefix.toLowerCase()) && question.prefix.length > 0);
            assert.equal(question.missing, question.answer.length - question.prefix.length);
          }
        } else {
          if (task.type === "daily") assert.ok(DAILY_FORMATS.includes(task.format), task.format);
          if (task.type === "academic") assert.equal(task.questions.length, 5);
          for (const question of task.questions) {
            assert.equal(question.options.length, 4);
            assert.equal(new Set(question.options).size, 4, `${question.id} options differ`);
            assert.ok(Number.isInteger(question.answer) && question.answer >= 0 && question.answer <= 3);
            if (question.evidence) {
              // The runner marks evidence inside one block of the text (a paragraph, or a daily text's part between blank lines).
              const blocks = task.type === "daily" ? task.text.split(/\n{2,}/) : task.paragraphs;
              const words = question.evidence.trim().split(/\s+/).map(word => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/['’]/g, "['’]")).join("\\s+");
              assert.ok(blocks.some(block => new RegExp(words).test(block)), `${question.id} evidence is quoted from one block of its text`);
            }
          }
        }
      }
    }
  });
});

test("the page gets each test without keys, explanations or evidence", () => {
  for (const test of toeflReadingTests) {
    const view = publicToeflTest(test);
    const json = JSON.stringify(view);
    for (const part of ["router", "lower", "upper"]) for (const task of view.modules[part]) for (const question of task.questions) {
      assert.deepEqual(Object.keys(question).sort(), task.type === "words" ? ["id", "missing", "number", "prefix"] : ["id", "kind", "number", "options", "prompt"]);
    }
    assert.ok(!/"answer"|"explanation"|"evidence"/.test(json), test.id);
  }
  // The runner bundle reads only types from the test module (a value import would ship every key).
  const runner = text("src/modules/reading-lab/toefl-test-runner.tsx");
  assert.match(runner, /^"use client";/);
  for (const line of runner.split("\n").filter(line => /from "\.\/toefl-tests"/.test(line) || /^import .*toefl-tests/.test(line))) assert.match(line, /^(import type|} from)/, line);
  assert.ok(!/import \{[^}]*\} from "\.\/toefl-tests"/.test(runner.replace(/import type \{[^}]*\} from "\.\/toefl-tests";/g, "")), "no value import from toefl-tests");
  assert.ok(!/toefl-tests\/\d\d\.json/.test(runner));
  assert.match(text("src/modules/reading-lab/toefl-tests-service.ts"), /^import "server-only";/);
});

test("access and ids: the first test is free, unknown ids are refused", () => {
  assert.equal(FREE_TOEFL_TESTS, 1);
  assert.equal(freeToeflTest("toefl-reading-01"), true);
  assert.equal(freeToeflTest("toefl-reading-02"), false);
  for (const id of ["toefl-reading-11", "toefl-reading-1", "../toefl-reading-01", "", null, 3]) assert.equal(findToeflTest(id), null);
  assert.equal(findToeflTest("toefl-reading-10")?.number, 10);
  const page = text("src/app/labs/toefl-reading/[test]/page.tsx");
  assert.match(page, /hasExamWorkshop\(session\.user\.id, "toefl"\)/);
  assert.match(text("src/modules/reading-lab/toefl-tests-service.ts"), /requireExamWorkshop\(userId, "toefl"/);
  const route = text("src/app/api/labs/toefl-reading/tests/[id]/route.ts");
  assert.match(route, /checkOrigin\(request\)/);
  assert.match(route, /apiUser\(request\)/);
});

test("marking: letters or the whole word, any case; choices by index; routing at 21", () => {
  const gap = { prefix: "pla", answer: "plants" };
  for (const typed of ["nts", "NTS", "plants", " n t s ", "Plants"]) assert.equal(gapRight(gap, typed), true, typed);
  for (const typed of ["", "   ", "nt", "plant", "ntss", 3, null]) assert.equal(gapRight(gap, typed), false, String(typed));
  const test = toeflReadingTests[0];
  for (const right of [0, 20, 21, 35]) {
    const grade = gradeModule(test, "router", answersFor(test, "router", right));
    assert.equal(grade.correct, right);
    assert.equal(grade.total, 35);
    assert.equal(routeFor(test, grade.correct), right >= 21 ? "upper" : "lower");
  }
  const grade = gradeModule(test, "upper", {});
  assert.equal(grade.correct, 0);
  assert.ok(grade.items.every(item => item.explanation && (/^[A-D]$/.test(item.answer) || /^[a-z]+$/i.test(item.answer))));
});

test("a timed sitting: start, saves, routed Module 2, result, the other Module 2, retry", () => {
  const test = toeflReadingTests[1];
  let state = blankTestState();
  state = step(test, state, { action: "start", timed: true });
  assert.equal(state.stage, "router");
  assert.equal(state.startedAt, T0);
  // A save keeps only Module 1 answers; another module's id is refused; the same answers change nothing.
  const router = answersFor(test, "router", 24);
  state = step(test, state, { action: "save", part: "router", answers: router }, T0 + 60_000);
  assert.deepEqual(state.answers, router);
  assert.ok("invalid" in applyTestRequest(test, state, { action: "save", part: "router", answers: { [moduleIds(test, "upper")[0]]: 1 }, attempts: 0 }, T0));
  assert.ok("invalid" in applyTestRequest(test, state, { action: "save", part: "router", answers: { [moduleIds(test, "router")[20]]: 4 }, attempts: 0 }, T0));
  assert.equal(applyTestRequest(test, state, { action: "save", part: "router", answers: router, attempts: 0 }, T0).changed, false);
  assert.ok("stale" in applyTestRequest(test, state, { action: "save", part: "module2", answers: {}, attempts: 0 }, T0));
  assert.ok("stale" in applyTestRequest(test, state, { action: "start", timed: true, attempts: 0 }, T0));
  assert.ok("stale" in applyTestRequest(test, state, { action: "save", part: "router", answers: router, attempts: 1 }, T0), "another attempt count is stale");
  // Route: 24 right → Upper; the page does not see the Module 1 score yet.
  state = step(test, state, { action: "route", answers: router }, T0 + 15 * 60_000);
  assert.equal(state.stage, "module2");
  assert.equal(state.route, "upper");
  assert.equal(state.routerCorrect, 24);
  assert.equal(state.routerSeconds, 900);
  assert.equal(state.startedAt, T0 + 15 * 60_000);
  assert.ok(!("routerCorrect" in publicTestState(state)));
  assert.ok("stale" in applyTestRequest(test, state, { action: "route", answers: router, attempts: 0 }, T0), "a second route is stale");
  const upper = answersFor(test, "upper", 10);
  state = step(test, state, { action: "finish", answers: upper }, T0 + 20 * 60_000);
  assert.equal(state.stage, "done");
  assert.equal(state.attempts, 1);
  assert.equal(state.best, 34);
  assert.deepEqual({ route: state.result.route, router: state.result.router, module2: state.result.module2, correct: state.result.correct, total: state.result.total }, { route: "upper", router: 24, module2: 10, correct: 34, total: 50 });
  assert.deepEqual(state.result.seconds, { router: 900, module2: 300 });
  assert.equal(state.result.items.length, 50);
  assert.equal(state.startedAt, null);
  // The other Module 2 (Lower), once.
  const lower = answersFor(test, "lower", 12);
  state = step(test, state, { action: "save", part: "extra", answers: lower });
  assert.deepEqual(state.extra, { answers: lower, result: null });
  state = step(test, state, { action: "extra", answers: lower });
  assert.equal(state.extra.result.correct, 12);
  assert.ok("stale" in applyTestRequest(test, state, { action: "extra", answers: lower, attempts: 1 }, T0));
  assert.equal(state.best, 34, "practice does not change the best score");
  // Retry keeps the best score, the attempt count and the clock setting.
  state = step(test, state, { action: "retry" });
  assert.deepEqual(state, { ...blankTestState(), timed: true, best: 34, attempts: 1 });
  // A lower second attempt keeps the best.
  state = step(test, state, { action: "start", timed: false });
  assert.equal(state.startedAt, null);
  state = step(test, state, { action: "route", answers: answersFor(test, "router", 5) });
  assert.equal(state.route, "lower");
  assert.equal(state.routerSeconds, null);
  state = step(test, state, { action: "finish", answers: {} });
  assert.equal(state.result.correct, 5);
  assert.equal(state.best, 34);
  assert.equal(state.attempts, 2);
  assert.deepEqual(state.result.seconds, { router: null, module2: null });
});

test("a timed module's clock: late saves change nothing, a late submit is marked from what was saved in time", () => {
  const test = toeflReadingTests[0];
  let state = step(test, blankTestState(), { action: "start", timed: true });
  const early = answersFor(test, "router", 22);
  state = step(test, state, { action: "save", part: "router", answers: early }, T0 + 19 * 60_000);
  const deadline = T0 + (20 * 60 + LATE_GRACE_SECONDS) * 1000;
  assert.equal(overTime(test, state, deadline), false);
  assert.equal(overTime(test, state, deadline + 1), true);
  const all = answersFor(test, "router", 35);
  const late = applyTestRequest(test, state, { action: "save", part: "router", answers: all, attempts: 0 }, deadline + 1000);
  assert.equal(late.changed, false);
  state = step(test, state, { action: "route", answers: all }, T0 + 3 * 3600_000);
  assert.equal(state.routerCorrect, 22, "the late answers are not marked");
  assert.equal(state.routerSeconds, 1200, "time is capped at the module's clock");
  // Inside the grace the submitted answers count.
  let other = step(test, blankTestState(), { action: "start", timed: true });
  other = step(test, other, { action: "route", answers: all }, deadline - 1000);
  assert.equal(other.routerCorrect, 35);
  // Module 2 has its own clock from the route; an untimed sitting has none.
  state = step(test, state, { action: "finish", answers: answersFor(test, "upper", 15) }, state.startedAt + (9 * 60 + LATE_GRACE_SECONDS + 5) * 1000);
  assert.equal(state.result.module2, 0);
  assert.equal(state.result.seconds.module2, 540);
  let untimed = step(test, blankTestState(), { action: "start", timed: false });
  assert.equal(overTime(test, untimed, T0 + 99 * 3600_000), false);
  untimed = step(test, untimed, { action: "route", answers: all }, T0 + 99 * 3600_000);
  assert.equal(untimed.routerCorrect, 35);
});

test("requests: exact shapes only", () => {
  assert.deepEqual(readTestRequest({ action: "start", timed: true, attempts: 0 }), { action: "start", timed: true, attempts: 0 });
  assert.deepEqual(readTestRequest({ action: "retry", attempts: 2 }), { action: "retry", attempts: 2 });
  assert.equal(readTestRequest({ action: "save", part: "router", answers: {}, attempts: 0 })?.action, "save");
  for (const bad of [
    null, [], {}, { action: "start", timed: "yes", attempts: 0 }, { action: "start", timed: true }, { action: "start", timed: true, attempts: -1 },
    { action: "start", timed: true, attempts: 0, extra: 1 }, { action: "save", part: "upper", answers: {}, attempts: 0 }, { action: "route", attempts: 0 },
    { action: "grade", attempts: 0 }, { action: "retry", attempts: 1.5 },
  ]) assert.equal(readTestRequest(bad), null, JSON.stringify(bad));
  // Typed letters: only letters, apostrophes and spaces, at most the gap's length; choices 0–3.
  const test = toeflReadingTests[0];
  const state = step(test, blankTestState(), { action: "start", timed: false });
  const [gapId] = moduleIds(test, "router");
  const gap = test.modules.router[0].questions[0];
  for (const value of ["<b>", "x".repeat(gap.missing + 1), 2]) assert.ok("invalid" in applyTestRequest(test, state, { action: "save", part: "router", answers: { [gapId]: value }, attempts: 0 }, T0), String(value));
  const saved = applyTestRequest(test, state, { action: "save", part: "router", answers: { [gapId]: "" }, attempts: 0 }, T0);
  assert.equal(saved.changed, false, "an empty gap is dropped");
});

test("stored state is read defensively", () => {
  const test = toeflReadingTests[0];
  for (const junk of [null, undefined, "x", [], { stage: "done" }, { stage: "module2", route: "sideways" }, { stage: "router", answers: { nope: 1 } }]) {
    const state = readTestState(test, junk);
    assert.ok(["ready", "router"].includes(state.stage), JSON.stringify(junk));
  }
  let state = step(test, blankTestState(), { action: "start", timed: true });
  state = step(test, state, { action: "route", answers: answersFor(test, "router", 30) }, T0 + 1000);
  // Stored as the service stores it: stamped with the key revision (workshops/rekey-state.ts).
  assert.deepEqual(readTestState(test, JSON.parse(JSON.stringify({ ...state, keys: 2 }))), state);
  const stray = readTestState(test, { ...state, keys: 2, answers: { ...state.answers, "not-a-question": 2 } });
  assert.ok(!("not-a-question" in stray.answers));
});

test("progress saved before the 2026-12-03 re-key reads in the current option order; saved progress is stamped", () => {
  const moves = JSON.parse(readFileSync("src/modules/reading-lab/toefl-rekey.json", "utf8"));
  const LETTERS = "ABCD";
  let checked = 0;
  for (const item of toeflReadingTests) {
    const map = moves[item.id] ?? {};
    const questions = Object.values(item.modules).flat().flatMap(task => task.questions).filter(question => Object.hasOwn(map, question.id));
    assert.ok(questions.length >= 5, item.id);
    // Each move swaps the key with one other option: `was` is a swap, and the key text is the one the old order keyed.
    for (const question of questions) {
      const was = map[question.id];
      assert.deepEqual([...was].sort(), [0, 1, 2, 3]);
      assert.equal(was.filter((from, at) => from !== at).length, 2, question.id);
      assert.notEqual(was[question.answer], question.answer, question.id + " moved its key");
    }
    // A finished test saved in the old order, every moved question answered right.
    const old = Object.fromEntries(questions.map(question => [question.id, map[question.id][question.answer]]));
    const items = questions.map(question => ({ id: question.id, correct: true, answer: LETTERS[map[question.id][question.answer]], explanation: "old" }));
    const stored = { stage: "done", route: "lower", routerCorrect: 10, answers: old, best: 20, attempts: 1,
      result: { route: "lower", router: 10, module2: 10, correct: 20, total: 47, seconds: { router: 600, module2: 300 }, items } };
    const state = readTestState(item, stored);
    for (const question of questions) {
      assert.equal(state.answers[question.id], question.answer, question.id);
      const result = state.result.items.find(entry => entry.id === question.id);
      assert.equal(result.answer, LETTERS[question.answer]);
      assert.equal(result.explanation, question.explanation);
      checked++;
    }
    // Saved again (stamped `keys: 2`), it is read as stored: nothing moves twice.
    const again = readTestState(item, { ...stored, answers: state.answers, result: state.result, keys: 2 });
    assert.deepEqual(again.answers, state.answers);
  }
  assert.ok(checked > 100);
  assert.match(readFileSync("src/modules/reading-lab/toefl-tests-service.ts", "utf8"), /asJson\(\{ \.\.\.outcome\.state, keys: KEY_REVISION \}\)[\s\S]*asJson\(\{ \.\.\.outcome\.state, keys: KEY_REVISION \}\)/);
});

test("the re-keyed tests keep chance-level answer letters and differ from each other (2026-12-03)", () => {
  const LETTERS = "ABCD";
  const quartets = keys => Array.from({ length: Math.floor(keys.length / 4) }, (_, at) => new Set(keys.slice(at * 4, at * 4 + 4)).size === 4).filter(Boolean).length;
  const sequences = {};
  for (const item of toeflReadingTests) for (const [name, tasks] of Object.entries(item.modules)) {
    const keys = tasks.flatMap(task => task.questions).filter(question => Number.isInteger(question.answer) && question.options?.length === 4).map(question => LETTERS[question.answer]).join("");
    assert.ok(quartets(keys) <= (keys.length < 8 ? 0 : keys.length <= 15 ? 1 : 2), item.id + " " + name + " " + keys);
    (sequences[name] ??= []).push(keys);
  }
  for (const list of Object.values(sequences)) for (let a = 0; a < list.length; a++) for (let b = a + 1; b < list.length; b++) {
    if (list[a].length < 12) { assert.notEqual(list[a], list[b]); continue; }
    assert.ok([...list[a]].filter((letter, at) => letter === list[b][at]).length / list[a].length <= 0.4 && list[a].slice(0, 4) !== list[b].slice(0, 4));
  }
});

test("a page opened before the re-key is refused with the reload note instead of saving in the old option order", () => {
  const runner = readFileSync("src/modules/reading-lab/toefl-test-runner.tsx", "utf8"), route = readFileSync("src/app/api/labs/toefl-reading/tests/[id]/route.ts", "utf8");
  assert.match(runner, /headers: \{ "Content-Type": "application\/json", \[KEY_HEADER\]: String\(KEY_REVISION\) \}/);
  assert.match(runner, /response\.status === 409\) \{ setStale\(true\)/);
  assert.match(route, /if \(request\.headers\.get\(KEY_HEADER\) !== String\(KEY_REVISION\)\) throw new ApiError\(409, KEY_RELOAD\);/);
  assert.ok(route.indexOf("apiUser(request)") < route.indexOf("KEY_HEADER)"), "signed-in check first");
});
