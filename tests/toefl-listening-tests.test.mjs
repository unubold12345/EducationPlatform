import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import {
  FREE_LISTENING_TESTS, LATE_GRACE_SECONDS, applyTestRequest, blankTestState, clipFile, findListeningTest, freeListeningTest, gradeModule, markedModules, moduleIds,
  openModules, overTime, publicListeningTest, publicTestState, readTestRequest, readTestState, reviewOf, routeFor, testMinutes, testQuestions, toeflListeningTests,
} from "../src/modules/toefl-listening/tests.ts";

// TOEFL Listening Lab: ten full TOEFL iBT Listening sections (owner request 2026-12-01). Offline: the built tests and
// their recordings, the marking, the routing, which recordings and scripts a sitting has opened, and every step of a
// sitting as the server applies it.
const text = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const AUDIO = new URL("../assets/toefl-listening/", import.meta.url);
const ROUTER = [...Array(12).fill("response"), ...Array(4).fill("conversation"), "announcement", "announcement", "talk", "talk"];
const LOWER = [...Array(7).fill("response"), "conversation", "announcement", "announcement", "announcement"];
const UPPER = ["response", "response", "response", "conversation", "announcement", "talk", "talk"];
const tasksOf = (test, part) => test.modules[part].map(task => task.type);
const countOf = (test, part) => test.modules[part].reduce((sum, task) => sum + task.questions.length, 0);

/** Answers that get exactly `right` questions of a module right (the first ones), the rest wrong. */
function answersFor(test, part, right) {
  const answers = {};
  let index = 0;
  for (const task of test.modules[part]) for (const question of task.questions) answers[question.id] = index++ < right ? question.answer : (question.answer + 1) % 4;
  return answers;
}
const T0 = 1_800_000_000_000;
function step(test, state, request, now = T0) {
  const outcome = applyTestRequest(test, state, { attempts: state.attempts, ...request }, now);
  assert.ok("state" in outcome, JSON.stringify(outcome));
  return outcome.state;
}

test("ten tests in the 2026 blueprint: Module 1 of 32, Upper and Lower of 15 each", () => {
  assert.equal(toeflListeningTests.length, 10);
  const titles = new Set();
  toeflListeningTests.forEach((test, index) => {
    const ids = new Set(), clips = new Set();
    assert.equal(test.id, `toefl-listening-${String(index + 1).padStart(2, "0")}`);
    assert.equal(test.number, index + 1);
    assert.deepEqual(test.routing, { upper: 20, of: 32 });
    assert.equal(testQuestions(test), 47);
    assert.deepEqual(tasksOf(test, "router"), ROUTER);
    assert.deepEqual(tasksOf(test, "lower"), LOWER);
    assert.deepEqual(tasksOf(test, "upper"), UPPER);
    assert.equal(countOf(test, "router"), 32);
    assert.equal(countOf(test, "lower"), 15);
    assert.equal(countOf(test, "upper"), 15);
    assert.equal(test.talks.length, 4);
    for (const title of test.talks) { assert.ok(!titles.has(title), `talk topics differ: ${title}`); titles.add(title); }
    for (const part of ["router", "lower", "upper"]) {
      // A module's clock: every recording once, 20 s per Choose a Response item, 25 s per question of a set, 2 s per page, rounded up to half a minute.
      const tasks = test.modules[part];
      const needed = tasks.reduce((sum, task) => sum + task.seconds + 2 + (task.type === "response" ? 20 : 25 * task.questions.length), 0);
      assert.equal(test.seconds[part], Math.ceil(needed / 30) * 30, `${test.id} ${part} clock`);
      tasks.flatMap(task => task.questions).forEach((question, at) => {
        assert.equal(question.number, part === "router" ? at + 1 : 33 + at, `${test.id} ${part} numbering`);
        assert.ok(!ids.has(question.id), `${test.id}: question ids are unique: ${question.id}`);
        ids.add(question.id);
        assert.ok(/[А-Яа-яӨөҮү]/.test(question.explanation), `${question.id} has a Mongolian explanation`);
        assert.equal(question.options.length, 4);
        assert.equal(new Set(question.options).size, 4, `${question.id} options differ`);
        assert.ok(Number.isInteger(question.answer) && question.answer >= 0 && question.answer <= 3);
      });
      for (const task of tasks) {
        assert.match(task.clip, new RegExp(`^${part[0]}-\\d\\d$`));
        assert.equal(task.clip, `${part[0]}-${String(task.questions[0].number).padStart(2, "0")}`);
        assert.ok(!clips.has(task.clip));
        clips.add(task.clip);
        assert.ok(task.seconds > 1 && task.seconds < 200, `${test.id} ${task.clip} length`);
        assert.ok(task.transcript.length > 0 && task.transcript.every(line => line.text.trim() && !/\d/.test(line.text)), `${test.id} ${task.clip} script is spoken words only`);
        assert.equal(task.questions.length, task.type === "response" ? 1 : task.type === "talk" ? 4 : 2);
        if (task.type === "response") {
          assert.equal(task.questions[0].prompt, "", "the spoken sentence is never printed");
          assert.equal(task.setting, undefined);
        } else {
          assert.match(task.setting, /^Listen to /);
          if (task.type === "conversation") assert.equal(new Set(task.transcript.map(line => line.speaker)).size, 2);
          for (const question of task.questions) {
            assert.ok(question.prompt.trim().length > 8);
            if (question.evidence) {
              // The review marks evidence inside one line of the script.
              const words = question.evidence.trim().split(/\s+/).map(word => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/['’]/g, "['’]")).join("\\s+");
              assert.ok(task.transcript.some(line => new RegExp(words).test(line.text)), `${question.id} evidence is quoted from one line of its script`);
            }
          }
        }
        if (task.type === "talk") assert.ok(task.title && test.talks.includes(task.title));
      }
    }
  });
});

test("every recording exists, matches its manifest and its script, and nothing else is in the folder", () => {
  const expected = new Set();
  for (const item of toeflListeningTests) {
    const number = String(item.number).padStart(2, "0");
    const manifest = JSON.parse(text(`MockExmps/toefl-listening-lab/audio/test-${number}.json`));
    const records = new Map(manifest.recordings.map(record => [record.id, record]));
    for (const part of ["router", "lower", "upper"]) for (const task of item.modules[part]) {
      const found = clipFile(item, task.clip);
      assert.deepEqual(found, { module: part, file: `${number}-${task.clip}.mp3` });
      expected.add(found.file);
      const record = records.get(task.clip);
      assert.ok(record, `${found.file} is in the manifest`);
      assert.ok(existsSync(new URL(found.file, AUDIO)), `${found.file} exists`);
      assert.equal(createHash("sha256").update(readFileSync(new URL(found.file, AUDIO))).digest("hex"), record.sha256, `${found.file} hash`);
      assert.equal(record.seconds, task.seconds, `${found.file} length`);
      assert.deepEqual(record.segments.map(segment => segment.text), task.transcript.map(line => line.text), `${found.file} was recorded from the current script`);
    }
  }
  assert.equal(expected.size, 10 * (20 + 11 + 7));
  assert.deepEqual(readdirSync(AUDIO).filter(name => !expected.has(name)), []);
});

test("no sitting rewards a length guess, and the keys are spread", () => {
  for (const item of toeflListeningTests) {
    for (const route of ["lower", "upper"]) {
      const share = [0, 0, 0, 0];
      const questions = [...item.modules.router, ...item.modules[route]].flatMap(task => task.questions);
      for (const question of questions) {
        const lengths = question.options.map(option => option.length), key = lengths[question.answer];
        const above = lengths.filter(n => n > key).length, ties = lengths.filter(n => n === key).length;
        for (let rank = above; rank < above + ties; rank++) share[rank] += 1 / ties;
      }
      assert.equal(questions.length, 47, item.id);
      assert.ok(Math.max(...share) / questions.length <= 0.36, `${item.id} router + ${route}: ${share.map(value => Math.round(value / questions.length * 100) + "%").join(" ")}`);
    }
    for (const part of ["router", "lower", "upper"]) {
      const keys = item.modules[part].flatMap(task => task.questions.map(question => question.answer));
      for (const letter of [0, 1, 2, 3]) {
        const share = keys.filter(key => key === letter).length / keys.length;
        assert.ok(share >= 0.15 && share <= 0.36, `${item.id} ${part}: key ${"ABCD"[letter]} is ${Math.round(share * 100)}%`);
      }
      assert.ok(!keys.some((key, at) => at >= 3 && keys[at - 1] === key && keys[at - 2] === key && keys[at - 3] === key), `${item.id} ${part}: no four identical keys in a row`);
    }
  }
});

test("the page gets each test without keys, explanations, evidence, scripts or a talk's topic on its task", () => {
  for (const item of toeflListeningTests) {
    const view = publicListeningTest(item);
    const json = JSON.stringify(view);
    for (const part of ["router", "lower", "upper"]) for (const task of view.modules[part]) {
      assert.deepEqual(Object.keys(task).sort(), task.type === "response" ? ["clip", "questions", "seconds", "type"] : ["clip", "questions", "seconds", "setting", "type"]);
      for (const question of task.questions) assert.deepEqual(Object.keys(question).sort(), ["id", "kind", "number", "options", "prompt"]);
    }
    assert.ok(!/"answer"|"explanation"|"evidence"|"transcript"|"title"|"subject"/.test(json), item.id);
    // Not one spoken sentence reaches the page.
    for (const task of item.modules.router.slice(0, 14)) assert.ok(!json.includes(JSON.stringify(task.transcript[0].text).slice(1, -1)), `${item.id} ${task.clip} script stays on the server`);
  }
  // The runner bundle reads only types from the test module (a value import would ship every key and script).
  const runner = text("src/modules/toefl-listening/test-runner.tsx");
  assert.match(runner, /^"use client";/);
  assert.ok(!/import \{[^}]*\} from "\.\/tests"/.test(runner.replace(/import type \{[^}]*\} from "\.\/tests";/g, "")), "no value import from tests");
  assert.ok(!/tests\/\d\d\.json/.test(runner));
  assert.ok(!/from "\.\/tests"/.test(text("src/modules/toefl-listening/test-list.tsx").replace(/import type \{[^}]*\} from "\.\/tests";/g, "")));
  assert.match(text("src/modules/toefl-listening/tests-service.ts"), /^import "server-only";/);
  assert.match(text("src/modules/toefl-listening/audio-response.ts"), /^import "server-only";/);
});

test("access and ids: the first test is free, unknown ids and clips are refused", () => {
  assert.equal(FREE_LISTENING_TESTS, 1);
  assert.equal(freeListeningTest("toefl-listening-01"), true);
  assert.equal(freeListeningTest("toefl-listening-02"), false);
  for (const id of ["toefl-listening-11", "toefl-listening-1", "../toefl-listening-01", "toefl-reading-01", "", null, 3]) assert.equal(findListeningTest(id), null);
  assert.equal(findListeningTest("toefl-listening-10")?.number, 10);
  const first = toeflListeningTests[0];
  for (const clip of ["r-00", "r-33", "x-01", "../r-01", "r-01.mp3", "02-r-01", "", null, 5, ["r-01"]]) assert.equal(clipFile(first, clip), null, String(clip));
  assert.match(text("src/app/labs/toefl-listening/[test]/page.tsx"), /hasExamWorkshop\(session\.user\.id, "toefl"\)/);
  const service = text("src/modules/toefl-listening/tests-service.ts");
  assert.match(service, /requireExamWorkshop\(userId, "toefl"/);
  assert.match(service, /openModules\(readTestState\(test, row\?\.state\)\)\.includes\(found\.module\)/);
  const route = text("src/app/api/labs/toefl-listening/tests/[id]/route.ts");
  assert.match(route, /checkOrigin\(request\)/);
  assert.match(route, /apiUser\(request\)/);
  assert.match(text("src/modules/toefl-listening/audio-response.ts"), /apiUser\(request\)/);
  assert.match(text("next.config.ts"), /"\/api\/labs\/toefl-listening\/tests\/\*\/audio":\["\.\/assets\/toefl-listening\/\*\.mp3"\]/);
  assert.match(text(".vercelignore"), /^MockExmps\/toefl-listening-lab\/$/m);
});

test("marking and routing at 20", () => {
  const item = toeflListeningTests[0];
  for (const right of [0, 19, 20, 32]) {
    const grade = gradeModule(item, "router", answersFor(item, "router", right));
    assert.equal(grade.correct, right);
    assert.equal(grade.total, 32);
    assert.equal(routeFor(item, grade.correct), right >= 20 ? "upper" : "lower");
  }
  const grade = gradeModule(item, "upper", {});
  assert.equal(grade.correct, 0);
  assert.ok(grade.items.every(entry => entry.explanation && /^[A-D]$/.test(entry.answer)));
});

test("recordings and scripts open with the sitting: Module 1, then the routed module, everything after the end", () => {
  const item = toeflListeningTests[2];
  let state = blankTestState();
  assert.deepEqual(openModules(state), []);
  assert.deepEqual(reviewOf(item, state), {});
  state = step(item, state, { action: "start", timed: true });
  assert.deepEqual(openModules(state), ["router"]);
  state = step(item, state, { action: "route", answers: answersFor(item, "router", 10) }, T0 + 1000);
  assert.deepEqual(openModules(state), ["router", "lower"]);
  assert.deepEqual(markedModules(state), [], "no script before the test is finished");
  assert.deepEqual(reviewOf(item, state), {});
  state = step(item, state, { action: "finish", answers: {} }, T0 + 2000);
  assert.deepEqual(openModules(state), ["router", "lower", "upper"], "the other Module 2 can be practised");
  assert.deepEqual(markedModules(state), ["router", "lower"]);
  const review = reviewOf(item, state);
  assert.deepEqual(Object.keys(review).sort(), [...item.modules.router, ...item.modules.lower].map(task => task.clip).sort());
  assert.ok(Object.keys(review).every(clip => !clip.startsWith("u-")), "the unmarked module's scripts stay on the server");
  assert.equal(review["r-25"].title, item.modules.router.at(-2).title);
  state = step(item, state, { action: "extra", answers: answersFor(item, "upper", 3) }, T0 + 3000);
  assert.deepEqual(markedModules(state), ["router", "lower", "upper"]);
  assert.ok("u-33" in reviewOf(item, state));
});

test("a timed sitting: start, saves, routed Module 2, result, the other Module 2, retry", () => {
  const item = toeflListeningTests[1];
  let state = blankTestState();
  state = step(item, state, { action: "start", timed: true });
  assert.equal(state.stage, "router");
  assert.equal(state.startedAt, T0);
  const router = answersFor(item, "router", 24);
  state = step(item, state, { action: "save", part: "router", answers: router }, T0 + 60_000);
  assert.deepEqual(state.answers, router);
  assert.ok("invalid" in applyTestRequest(item, state, { action: "save", part: "router", answers: { [moduleIds(item, "upper")[0]]: 1 }, attempts: 0 }, T0));
  for (const value of [4, -1, 1.5, "1", null]) assert.ok("invalid" in applyTestRequest(item, state, { action: "save", part: "router", answers: { [moduleIds(item, "router")[20]]: value }, attempts: 0 }, T0), String(value));
  assert.equal(applyTestRequest(item, state, { action: "save", part: "router", answers: router, attempts: 0 }, T0).changed, false);
  assert.ok("stale" in applyTestRequest(item, state, { action: "save", part: "module2", answers: {}, attempts: 0 }, T0));
  assert.ok("stale" in applyTestRequest(item, state, { action: "start", timed: true, attempts: 0 }, T0));
  assert.ok("stale" in applyTestRequest(item, state, { action: "save", part: "router", answers: router, attempts: 1 }, T0), "another attempt count is stale");
  // Route: 24 right → Upper; the page does not see the Module 1 score yet.
  state = step(item, state, { action: "route", answers: router }, T0 + 15 * 60_000);
  assert.equal(state.stage, "module2");
  assert.equal(state.route, "upper");
  assert.equal(state.routerCorrect, 24);
  assert.equal(state.routerSeconds, 900);
  assert.equal(state.startedAt, T0 + 15 * 60_000);
  assert.ok(!("routerCorrect" in publicTestState(state)));
  assert.ok("stale" in applyTestRequest(item, state, { action: "route", answers: router, attempts: 0 }, T0), "a second route is stale");
  const upper = answersFor(item, "upper", 10);
  state = step(item, state, { action: "finish", answers: upper }, T0 + 20 * 60_000);
  assert.equal(state.stage, "done");
  assert.equal(state.attempts, 1);
  assert.equal(state.best, 34);
  assert.deepEqual({ route: state.result.route, router: state.result.router, module2: state.result.module2, correct: state.result.correct, total: state.result.total }, { route: "upper", router: 24, module2: 10, correct: 34, total: 47 });
  assert.deepEqual(state.result.seconds, { router: 900, module2: 300 });
  assert.equal(state.result.items.length, 47);
  assert.equal(state.startedAt, null);
  // The other Module 2 (Lower), once.
  const lower = answersFor(item, "lower", 12);
  state = step(item, state, { action: "save", part: "extra", answers: lower });
  assert.deepEqual(state.extra, { answers: lower, result: null });
  state = step(item, state, { action: "extra", answers: lower });
  assert.equal(state.extra.result.correct, 12);
  assert.ok("stale" in applyTestRequest(item, state, { action: "extra", answers: lower, attempts: 1 }, T0));
  assert.equal(state.best, 34, "practice does not change the best score");
  // Retry keeps the best score, the attempt count and the clock setting.
  state = step(item, state, { action: "retry" });
  assert.deepEqual(state, { ...blankTestState(), timed: true, best: 34, attempts: 1 });
  assert.deepEqual(openModules(state), [], "a new attempt closes the recordings again");
  // A lower second attempt keeps the best.
  state = step(item, state, { action: "start", timed: false });
  assert.equal(state.startedAt, null);
  state = step(item, state, { action: "route", answers: answersFor(item, "router", 5) });
  assert.equal(state.route, "lower");
  assert.equal(state.routerSeconds, null);
  state = step(item, state, { action: "finish", answers: {} });
  assert.equal(state.result.correct, 5);
  assert.equal(state.best, 34);
  assert.equal(state.attempts, 2);
  assert.deepEqual(state.result.seconds, { router: null, module2: null });
});

test("a timed module's clock: late saves change nothing, a late submit is marked from what was saved in time", () => {
  const item = toeflListeningTests[0];
  let state = step(item, blankTestState(), { action: "start", timed: true });
  const early = answersFor(item, "router", 22);
  state = step(item, state, { action: "save", part: "router", answers: early }, T0 + 60_000);
  const deadline = T0 + (item.seconds.router + LATE_GRACE_SECONDS) * 1000;
  assert.equal(overTime(item, state, deadline), false);
  assert.equal(overTime(item, state, deadline + 1), true);
  const all = answersFor(item, "router", 32);
  const late = applyTestRequest(item, state, { action: "save", part: "router", answers: all, attempts: 0 }, deadline + 1000);
  assert.equal(late.changed, false);
  state = step(item, state, { action: "route", answers: all }, T0 + 3 * 3600_000);
  assert.equal(state.routerCorrect, 22, "the late answers are not marked");
  assert.equal(state.routerSeconds, item.seconds.router, "time is capped at the module's clock");
  // Inside the grace the submitted answers count.
  let other = step(item, blankTestState(), { action: "start", timed: true });
  other = step(item, other, { action: "route", answers: all }, deadline - 1000);
  assert.equal(other.routerCorrect, 32);
  // Module 2 has its own clock from the route (Upper's, here); an untimed sitting has none.
  assert.equal(state.route, "upper");
  state = step(item, state, { action: "finish", answers: answersFor(item, "upper", 15) }, state.startedAt + (item.seconds.upper + LATE_GRACE_SECONDS + 5) * 1000);
  assert.equal(state.result.module2, 0);
  assert.equal(state.result.seconds.module2, item.seconds.upper);
  let untimed = step(item, blankTestState(), { action: "start", timed: false });
  assert.equal(overTime(item, untimed, T0 + 99 * 3600_000), false);
  untimed = step(item, untimed, { action: "route", answers: all }, T0 + 99 * 3600_000);
  assert.equal(untimed.routerCorrect, 32);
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
});

test("stored state is read defensively", () => {
  const item = toeflListeningTests[0];
  for (const junk of [null, undefined, "x", [], { stage: "done" }, { stage: "module2", route: "sideways" }, { stage: "router", answers: { nope: 1 } }]) {
    const state = readTestState(item, junk);
    assert.ok(["ready", "router"].includes(state.stage), JSON.stringify(junk));
  }
  let state = step(item, blankTestState(), { action: "start", timed: true });
  state = step(item, state, { action: "route", answers: answersFor(item, "router", 30) }, T0 + 1000);
  // Stored as the service stores it: stamped with the key revision (workshops/rekey-state.ts).
  assert.deepEqual(readTestState(item, JSON.parse(JSON.stringify({ ...state, keys: 2 }))), state);
  const stray = readTestState(item, { ...state, keys: 2, answers: { ...state.answers, "not-a-question": 2 } });
  assert.ok(!("not-a-question" in stray.answers));
  // A Reading test's row never reads as a Listening sitting's answers.
  assert.deepEqual(readTestState(item, { stage: "router", answers: { r1: "abc" } }).answers, {});
  assert.ok(testMinutes(item) >= 25 && testMinutes(item) <= 45, "Module 1 + Upper is about half an hour");
});

test("progress saved before the 2026-12-03 re-key reads in the current option order; saved progress is stamped", () => {
  const moves = JSON.parse(readFileSync("src/modules/toefl-listening/rekey.json", "utf8"));
  const LETTERS = "ABCD";
  let checked = 0;
  for (const item of toeflListeningTests) {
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
  assert.match(readFileSync("src/modules/toefl-listening/tests-service.ts", "utf8"), /asJson\(\{ \.\.\.outcome\.state, keys: KEY_REVISION \}\)[\s\S]*asJson\(\{ \.\.\.outcome\.state, keys: KEY_REVISION \}\)/);
});

test("the re-keyed tests keep chance-level answer letters and differ from each other (2026-12-03)", () => {
  const LETTERS = "ABCD";
  const quartets = keys => Array.from({ length: Math.floor(keys.length / 4) }, (_, at) => new Set(keys.slice(at * 4, at * 4 + 4)).size === 4).filter(Boolean).length;
  const sequences = {};
  for (const item of toeflListeningTests) for (const [name, tasks] of Object.entries(item.modules)) {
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
  const runner = readFileSync("src/modules/toefl-listening/test-runner.tsx", "utf8"), route = readFileSync("src/app/api/labs/toefl-listening/tests/[id]/route.ts", "utf8");
  assert.match(runner, /headers: \{ "Content-Type": "application\/json", \[KEY_HEADER\]: String\(KEY_REVISION\) \}/);
  assert.match(runner, /response\.status === 409\) \{ setStale\(true\)/);
  assert.match(route, /if \(request\.headers\.get\(KEY_HEADER\) !== String\(KEY_REVISION\)\) throw new ApiError\(409, KEY_RELOAD\);/);
  assert.ok(route.indexOf("apiUser(request)") < route.indexOf("KEY_HEADER)"), "signed-in check first");
});
