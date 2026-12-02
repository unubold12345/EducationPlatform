import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import {
  LATE_GRACE_SECONDS, applyTestRequest, blankTestState, clipFile, findJlptTest, findJlptTestBySlug, gradeTest, jlptTests, overTime, publicJlptTest,
  questionsOf, readTestRequest, readTestState, recordingsOpen, reviewOf, testSlug, testsOf,
} from "../src/modules/jlpt-tests/tests.ts";

// JLPT Workshop tests: per level five 文法・読解 and five 聴解 papers (owner request 2026-12-01). Offline: the built
// tests against the real blueprint, their recordings, what the page gets before the end, the marking and every step
// of a sitting as the server applies it.
const text = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const AUDIO = new URL("../assets/jlpt-tests/", import.meta.url);
const BLUEPRINT = {
  "reading-N5": { types: ["grammar-form", "sentence-order", "text-grammar", "short-reading", "medium-reading", "information-retrieval"], counts: [9, 4, 4, 2, 2, 1], seconds: 40 * 60 },
  "reading-N4": { types: ["grammar-form", "sentence-order", "text-grammar", "short-reading", "medium-reading", "information-retrieval"], counts: [13, 4, 4, 3, 3, 2], seconds: 55 * 60 },
  "listening-N5": { types: ["task-comprehension", "key-points", "verbal-expressions", "quick-response"], counts: [7, 6, 5, 6] },
  "listening-N4": { types: ["task-comprehension", "key-points", "verbal-expressions", "quick-response"], counts: [8, 7, 5, 8] },
};
const countOf = group => group.sets.reduce((sum, set) => sum + set.questions.length, 0);
const setsOf = paper => paper.groups.flatMap(group => group.sets);
const T0 = 1_800_000_000_000;
function step(paper, state, request, now = T0) {
  const outcome = applyTestRequest(paper, state, { attempts: state.attempts, ...request }, now);
  assert.ok("state" in outcome, JSON.stringify(outcome));
  return outcome.state;
}
const keyOf = paper => Object.fromEntries(questionsOf(paper).map(question => [question.id, question.answer]));
const reading = findJlptTest("jlpt-reading-n5-01"), listening = findJlptTest("jlpt-listening-n5-01");

test("twenty tests: five papers per level and skill, in the real blueprint", () => {
  assert.equal(jlptTests.length, 20);
  for (const skill of ["reading", "listening"]) for (const level of ["N5", "N4"]) {
    const papers = testsOf(skill).filter(paper => paper.level === level);
    assert.deepEqual(papers.map(paper => paper.number), [1, 2, 3, 4, 5], `${skill} ${level}`);
    const plan = BLUEPRINT[`${skill}-${level}`];
    for (const paper of papers) {
      assert.equal(paper.id, `jlpt-${skill}-${testSlug(paper)}`);
      assert.equal(findJlptTestBySlug(skill, testSlug(paper)), paper);
      assert.deepEqual(paper.groups.map(group => group.type), plan.types, paper.id);
      assert.deepEqual(paper.groups.map(countOf), plan.counts, paper.id);
      assert.deepEqual(questionsOf(paper).map(question => question.number), questionsOf(paper).map((_, at) => at + 1), paper.id);
      assert.equal(new Set(questionsOf(paper).map(question => question.id)).size, questionsOf(paper).length, paper.id);
      if (plan.seconds) assert.equal(paper.seconds, plan.seconds, paper.id);
      assert.ok(paper.summary.length > 10, paper.id);
    }
  }
  assert.deepEqual(testsOf("reading").map(paper => paper.level), [...Array(5).fill("N5"), ...Array(5).fill("N4")]);
  assert.equal(findJlptTest("jlpt-reading-n3-01"), null);
  assert.equal(findJlptTest("__proto__"), null);
  assert.equal(findJlptTestBySlug("reading", "n5-1"), null);
});

test("every question has a key in range, an explanation in Mongolian and choices of the right number", () => {
  for (const paper of jlptTests) {
    const spots = [0, 0, 0, 0];
    for (const group of paper.groups) for (const set of group.sets) for (const question of set.questions) {
      const where = `${paper.id} ${question.id}`;
      const heard = group.type === "verbal-expressions" || group.type === "quick-response";
      assert.equal(question.options.length, heard ? 3 : 4, where);
      assert.equal(Boolean(question.spoken), heard, where);
      assert.equal(new Set(question.options).size, question.options.length, where);
      assert.ok(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < question.options.length, where);
      assert.match(question.explanation, /[А-Яа-яӨөҮү]{3}/, where);
      if (group.type === "sentence-order") assert.ok(question.solution && question.prompt.includes("★"), where);
      if (!heard) spots[question.answer]++;
    }
    // No answer position is a safe guess on a paper.
    const fours = spots.reduce((sum, count) => sum + count, 0);
    for (const count of spots) assert.ok(count >= fours * 0.15 && count <= fours * 0.36, `${paper.id} key positions ${spots}`);
    for (const set of setsOf(paper)) {
      if (paper.skill === "reading") assert.equal(set.clip, undefined, paper.id);
      else assert.equal(set.questions.length, 1, `${paper.id} ${set.id}`);
    }
  }
});

test("each listening question has its recording, as built: the file, its length and its script", () => {
  const used = new Set();
  for (const paper of testsOf("listening")) {
    let total = 0;
    for (const set of setsOf(paper)) {
      const where = `${paper.id} ${set.id}`;
      assert.equal(set.clip, set.questions[0].id, where);
      const file = clipFile(paper, set.clip);
      assert.equal(file, `${paper.id.slice(5)}-${set.clip}.mp3`);
      assert.ok(existsSync(new URL(file, AUDIO)), `${where}: ${file} is missing`);
      used.add(file);
      assert.ok(set.seconds >= 8 && set.seconds <= 150, `${where}: ${set.seconds} s`);
      assert.ok(set.transcript.length >= 2 && set.transcript.every(line => line.text.trim() && (line.speaker === null || /^[男女]２?$/.test(line.speaker))), where);
      total += set.seconds;
    }
    // The clock: the recordings plus the answer pauses, between 12 and 45 minutes.
    assert.ok(paper.seconds > total && paper.seconds % 30 === 0 && paper.seconds >= 12 * 60 && paper.seconds <= 45 * 60, `${paper.id}: ${paper.seconds} s for ${total} s of recordings`);
    assert.equal(clipFile(paper, "q99"), null);
    assert.equal(clipFile(paper, "../q01"), null);
    assert.equal(clipFile(paper, undefined), null);
  }
  assert.equal(clipFile(reading, "q01"), null);
  assert.deepEqual(readdirSync(AUDIO).filter(name => name.endsWith(".mp3")).sort(), [...used].sort());
  // The recordings are the ones the offline manifests describe.
  const manifest = JSON.parse(text("MockExmps/jlpt-workshop-tests/audio/jlpt-listening-n5-01.json"));
  for (const [clip, entry] of Object.entries(manifest.clips)) {
    assert.equal(createHash("sha256").update(readFileSync(new URL(entry.file, AUDIO))).digest("hex"), entry.sha256, clip);
  }
});

test("the page's copy has no keys, explanations, scripts, heard questions or spoken choices", () => {
  for (const paper of jlptTests) {
    const open = publicJlptTest(paper);
    const json = JSON.stringify(open);
    for (const word of ["answer", "explanation", "transcript", "solution"]) assert.ok(!json.includes(`"${word}"`), `${paper.id}: ${word}`);
    assert.equal(questionsOf(open).length, questionsOf(paper).length);
    const printed = new Set(questionsOf(paper).filter(question => !question.spoken).flatMap(question => question.options));
    for (const group of paper.groups) for (const set of group.sets) for (const question of set.questions) {
      const shown = questionsOf(open).find(item => item.id === question.id);
      if (question.spoken) {
        assert.deepEqual(shown.options, ["1", "2", "3"]);
        // (A spoken choice may happen to be a printed choice of another question.)
        for (const option of question.options) if (!printed.has(option)) assert.ok(!json.includes(option), `${paper.id} ${question.id}: a spoken choice is in the page`);
      } else assert.deepEqual(shown.options, question.options);
      if (group.type === "task-comprehension" || group.type === "key-points" || group.type === "quick-response") assert.equal(shown.prompt, "");
      else assert.equal(shown.prompt, question.prompt);
      for (const line of set.transcript ?? []) if (line.text.length > 12 && line.text !== question.prompt) assert.ok(!json.includes(line.text), `${paper.id} ${question.id}: a script line is in the page`);
    }
  }
});

test("only the server's test module and its service read the test files", () => {
  const client = text("src/modules/jlpt-tests/test-runner.tsx") + text("src/modules/jlpt-tests/test-list.tsx");
  assert.ok(!/from "\.\/tests\/|\.json"/.test(client));
  assert.deepEqual([...client.matchAll(/import ([^;]*?) from "\.\/tests"/g)].map(match => match[1].startsWith("type ")), [true, true]);
  assert.match(text("src/modules/jlpt-tests/service.ts"), /^import "server-only";/);
  assert.match(text("src/modules/jlpt-tests/audio-response.ts"), /^import "server-only";/);
  assert.match(text("next.config.ts"), /"\/api\/labs\/jlpt-tests\/\*\/audio":\["\.\/assets\/jlpt-tests\/\*\.mp3"\]/);
  assert.match(text(".vercelignore"), /^MockExmps\/jlpt-workshop-tests\/$/m);
});

test("marking: the key gives full marks, per 問題 scores add up, the reply brings what was only heard", () => {
  for (const paper of jlptTests) {
    const full = gradeTest(paper, keyOf(paper), null);
    assert.equal(full.correct, full.total);
    assert.equal(full.total, questionsOf(paper).length);
    assert.deepEqual(full.groups.map(group => group.total), paper.groups.map(countOf));
    const none = gradeTest(paper, {}, 12);
    assert.equal(none.correct, 0);
    assert.equal(none.seconds, 12);
  }
  const wrong = { ...keyOf(listening), q01: (listening.groups[0].sets[0].questions[0].answer + 1) % 4 };
  const result = gradeTest(listening, wrong, null);
  assert.equal(result.correct, result.total - 1);
  assert.equal(result.groups[0].correct, result.groups[0].total - 1);
  const spoken = questionsOf(listening).find(question => question.spoken);
  assert.deepEqual(result.items.find(item => item.id === spoken.id).options, spoken.options);
  assert.ok(result.items.find(item => item.id === "q01").prompt);
  assert.equal(gradeTest(reading, { constructor: 0, __proto__: 1 }, null).correct, 0);
});

test("a sitting: start, save, finish, retry; the best score and the attempt count are kept", () => {
  let state = blankTestState();
  assert.equal(recordingsOpen(state), false);
  assert.deepEqual(reviewOf(listening, state), {});
  state = step(listening, state, { action: "start", timed: true });
  assert.deepEqual([state.stage, state.timed, state.startedAt], ["running", true, T0]);
  assert.equal(recordingsOpen(state), true);
  assert.deepEqual(reviewOf(listening, state), {});
  const key = keyOf(listening);
  state = step(listening, state, { action: "save", answers: { q01: key.q01 } }, T0 + 5000);
  assert.deepEqual(state.answers, { q01: key.q01 });
  assert.equal(applyTestRequest(listening, state, { action: "save", answers: { q01: key.q01 }, attempts: 0 }, T0 + 6000).changed, false);
  state = step(listening, state, { action: "finish", answers: key }, T0 + 600_000);
  assert.deepEqual([state.stage, state.result.correct, state.result.seconds, state.best, state.attempts, state.startedAt], ["done", 24, 600, 24, 1, null]);
  assert.equal(Object.keys(reviewOf(listening, state)).length, 24);
  // The stored state survives a round trip through JSON.
  assert.deepEqual(readTestState(listening, JSON.parse(JSON.stringify(state))), state);
  state = step(listening, state, { action: "retry" });
  assert.deepEqual([state.stage, state.best, state.attempts, state.result, state.timed], ["ready", 24, 1, null, true]);
  state = step(listening, state, { action: "start", timed: false });
  assert.equal(state.startedAt, null);
  state = step(listening, state, { action: "finish", answers: {} }, T0 + 9_999_999);
  assert.deepEqual([state.result.correct, state.result.seconds, state.best, state.attempts], [0, null, 24, 2]);
});

test("a request that does not fit the stage or the attempt is stale; answers out of shape are invalid", () => {
  const ready = blankTestState();
  assert.deepEqual(applyTestRequest(reading, ready, { action: "save", answers: {}, attempts: 0 }, T0), { stale: true });
  assert.deepEqual(applyTestRequest(reading, ready, { action: "finish", answers: {}, attempts: 0 }, T0), { stale: true });
  assert.deepEqual(applyTestRequest(reading, ready, { action: "start", timed: true, attempts: 1 }, T0), { stale: true });
  const running = step(reading, ready, { action: "start", timed: true });
  assert.deepEqual(applyTestRequest(reading, running, { action: "start", timed: true, attempts: 0 }, T0), { stale: true });
  for (const answers of [null, [], { q99: 0 }, { q01: 4 }, { q01: -1 }, { q01: "1" }, { q01: 1.5 }]) {
    assert.deepEqual(applyTestRequest(reading, running, { action: "save", answers, attempts: 0 }, T0), { invalid: true }, JSON.stringify(answers));
    assert.deepEqual(applyTestRequest(reading, running, { action: "finish", answers, attempts: 0 }, T0), { invalid: true }, JSON.stringify(answers));
  }
  // A spoken question has three choices.
  const spoken = questionsOf(listening).find(question => question.spoken);
  const sitting = step(listening, blankTestState(), { action: "start", timed: false });
  assert.deepEqual(applyTestRequest(listening, sitting, { action: "save", answers: { [spoken.id]: 3 }, attempts: 0 }, T0), { invalid: true });
  const done = step(reading, running, { action: "finish", answers: {} });
  assert.deepEqual(applyTestRequest(reading, done, { action: "finish", answers: {}, attempts: 0 }, T0), { stale: true });
  assert.deepEqual(applyTestRequest(reading, done, { action: "save", answers: {}, attempts: 1 }, T0), { stale: true });
});

test("after the clock (and its grace) answers no longer change: the submit is marked from what was saved in time", () => {
  const key = keyOf(reading);
  let state = step(reading, blankTestState(), { action: "start", timed: true });
  state = step(reading, state, { action: "save", answers: { q01: key.q01 } }, T0 + 60_000);
  const end = T0 + reading.seconds * 1000;
  assert.equal(overTime(reading, state, end + LATE_GRACE_SECONDS * 1000), false);
  assert.equal(overTime(reading, state, end + LATE_GRACE_SECONDS * 1000 + 1), true);
  const late = end + LATE_GRACE_SECONDS * 1000 + 1;
  const saved = applyTestRequest(reading, state, { action: "save", answers: key, attempts: 0 }, late);
  assert.equal(saved.changed, false);
  assert.deepEqual(saved.state.answers, { q01: key.q01 });
  const finished = step(reading, state, { action: "finish", answers: key }, late);
  assert.deepEqual([finished.result.correct, finished.result.seconds], [1, reading.seconds]);
  // In the grace the page's own submit still counts.
  assert.equal(step(reading, state, { action: "finish", answers: key }, end + 5000).result.correct, 22);
  // Off the clock there is no end.
  const free = step(reading, blankTestState(), { action: "start", timed: false });
  assert.equal(overTime(reading, free, T0 + 10 ** 10), false);
});

test("requests and stored states are read defensively", () => {
  assert.deepEqual(readTestRequest({ action: "start", timed: false, attempts: 2 }), { action: "start", timed: false, attempts: 2 });
  assert.deepEqual(readTestRequest({ action: "retry", attempts: 0 }), { action: "retry", attempts: 0 });
  for (const body of [null, [], "start", {}, { action: "start", attempts: 0 }, { action: "start", timed: "yes", attempts: 0 }, { action: "start", timed: true }, { action: "start", timed: true, attempts: -1 },
    { action: "save", attempts: 0 }, { action: "retry", attempts: 0, answers: {} }, { action: "finish", answers: {}, attempts: 0, result: {} }, { action: "grade", attempts: 0 }]) {
    assert.equal(readTestRequest(body), null, JSON.stringify(body));
  }
  assert.deepEqual(readTestState(reading, null), blankTestState());
  assert.deepEqual(readTestState(reading, { stage: "done", best: 9, attempts: 3 }), { ...blankTestState(), best: 9, attempts: 3 });
  const odd = readTestState(reading, { stage: "running", timed: 1, startedAt: "now", answers: { q01: 9 }, best: 999, attempts: 1.5 });
  assert.deepEqual(odd, { ...blankTestState(), stage: "running", timed: false });
  // A stored result cannot be handed to another stage.
  assert.equal(readTestState(reading, { stage: "running", result: { correct: 22, total: 22, items: [], groups: [] } }).result, null);
});
