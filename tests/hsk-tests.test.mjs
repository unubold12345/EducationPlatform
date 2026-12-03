import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import {
  LATE_GRACE_SECONDS, applyTestRequest, blankTestState, clipFile, findHskTest, findHskTestBySlug, gradeTest, hskTests, overTime, publicHskTest,
  questionsOf, readTestRequest, readTestState, recordingsOpen, reviewOf, testSlug, testsOf,
} from "../src/modules/hsk-tests/tests.ts";

// HSK Workshop tests: per level five 听力 and five 阅读 papers (owner request 2026-12-02). Offline: the built tests
// against the HSK 3.0 parts, their pictures and recordings, what the page gets before the end, the marking and every
// step of a sitting as the server applies it.
const text = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const AUDIO = new URL("../assets/hsk-tests/", import.meta.url);
const PICTURES = new URL("../public/hsk-tests/", import.meta.url);
const BLUEPRINT = {
  "reading-1": { types: ["sentence-picture-bank", "question-answer", "gap", "text-question"], counts: [5, 5, 5, 5], seconds: 25 * 60 },
  "reading-2": { types: ["sentence-picture-bank", "gap", "sentence-match", "sentence-match", "text-question"], counts: [5, 5, 5, 5, 5], seconds: 30 * 60 },
  "listening-1": { types: ["word-picture", "question-reply", "dialogue-picture", "statement-question"], counts: [5, 5, 5, 5] },
  "listening-2": { types: ["sentence-picture", "dialogue-picture", "dialogue-picture", "dialogue-question"], counts: [5, 5, 5, 10] },
};
const BANKED = ["dialogue-picture", "sentence-picture-bank", "question-answer", "gap", "sentence-match"];
const countOf = group => group.sets.reduce((sum, set) => sum + set.questions.length, 0);
const setsOf = paper => paper.groups.flatMap(group => group.sets);
const T0 = 1_800_000_000_000;
function step(paper, state, request, now = T0) {
  const outcome = applyTestRequest(paper, state, { attempts: state.attempts, ...request }, now);
  assert.ok("state" in outcome, JSON.stringify(outcome));
  return outcome.state;
}
const keyOf = paper => Object.fromEntries(questionsOf(paper).map(question => [question.id, question.answer]));
const reading = findHskTest("hsk-reading-1-01"), listening = findHskTest("hsk-listening-1-01");
const HAN = /[㐀-鿿]/;

test("twenty tests: five papers per level and skill, in the HSK 3.0 parts", () => {
  assert.equal(hskTests.length, 20);
  for (const skill of ["reading", "listening"]) for (const level of [1, 2]) {
    const papers = testsOf(skill).filter(paper => paper.level === level);
    assert.deepEqual(papers.map(paper => paper.number), [1, 2, 3, 4, 5], `${skill} ${level}`);
    const plan = BLUEPRINT[`${skill}-${level}`];
    for (const paper of papers) {
      assert.equal(paper.id, `hsk-${skill}-${level}-0${paper.number}`);
      assert.equal(testSlug(paper), `hsk${level}-0${paper.number}`);
      assert.equal(findHskTestBySlug(skill, testSlug(paper)), paper);
      assert.deepEqual(paper.groups.map(group => group.type), plan.types, paper.id);
      assert.deepEqual(paper.groups.map(countOf), plan.counts, paper.id);
      assert.deepEqual(paper.groups.map(group => group.number), plan.types.map((_, at) => at + 1), paper.id);
      assert.deepEqual(questionsOf(paper).map(question => question.number), questionsOf(paper).map((_, at) => at + 1), paper.id);
      assert.equal(new Set(questionsOf(paper).map(question => question.id)).size, questionsOf(paper).length, paper.id);
      if (plan.seconds) assert.equal(paper.seconds, plan.seconds, paper.id);
      assert.match(paper.summary, /[А-Яа-яӨөҮү]{3}/, paper.id);
      for (const group of paper.groups) assert.ok(HAN.test(group.title) && HAN.test(group.task.text) && group.task.pinyin && group.note, paper.id);
    }
  }
  assert.deepEqual(testsOf("reading").map(paper => paper.level), [...Array(5).fill(1), ...Array(5).fill(2)]);
  assert.equal(findHskTest("hsk-reading-3-01"), null);
  assert.equal(findHskTest("__proto__"), null);
  assert.equal(findHskTestBySlug("reading", "hsk1-1"), null);
  assert.equal(findHskTestBySlug("reading", "n5-01"), null);
});

test("every question has a key in range, a Mongolian explanation and its choices or bank; no letter is a safe guess", () => {
  for (const paper of hskTests) {
    const spots = [0, 0, 0];
    for (const group of paper.groups) for (const set of group.sets) {
      const banked = BANKED.includes(group.type);
      assert.equal(Boolean(set.bank), banked, `${paper.id} ${set.id}`);
      if (banked) {
        assert.deepEqual(set.bank.map(entry => entry.label), ["A", "B", "C", "D", "E", "F"], `${paper.id} ${set.id}`);
        assert.equal(set.questions.length, 5, `${paper.id} ${set.id}`);
        // Five different answers and one spare.
        assert.equal(new Set(set.questions.map(question => question.answer)).size, 5, `${paper.id} ${set.id}`);
        assert.equal(new Set(set.bank.map(entry => entry.src ?? entry.text)).size, 6, `${paper.id} ${set.id}`);
      } else assert.equal(set.questions.length, 1, `${paper.id} ${set.id}`);
      for (const question of set.questions) {
        const where = `${paper.id} ${question.id}`;
        assert.deepEqual(question.options, banked ? ["A", "B", "C", "D", "E", "F"] : ["A", "B", "C"], where);
        assert.ok(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < question.options.length, where);
        assert.match(question.explanation, /[А-Яа-яӨөҮү]{3}/, where);
        if (banked) assert.equal(question.choices, undefined, where);
        else {
          assert.deepEqual(question.choices.map(choice => choice.label), ["A", "B", "C"], where);
          assert.equal(new Set(question.choices.map(choice => choice.src ?? choice.text)).size, 3, where);
          spots[question.answer]++;
        }
        const printed = [question.line, question.statement, ...(question.choices ?? []).filter(choice => choice.text !== undefined)].filter(Boolean);
        for (const line of printed) assert.ok(HAN.test(line.text) && line.pinyin.trim(), `${where}: ${line.text}`);
        if (paper.skill === "reading") assert.ok(question.line, where);
        if (group.type === "text-question") assert.ok(question.statement, where);
        if (group.type === "gap") assert.ok(question.line.text.includes("（　）") && question.line.pinyin.includes("(  )"), where);
      }
    }
    const threes = spots.reduce((sum, count) => sum + count, 0);
    for (const count of spots) assert.ok(count >= threes * 0.2 && count <= threes * 0.47, `${paper.id} key positions ${spots}`);
    for (const set of setsOf(paper)) if (paper.skill === "reading") assert.equal(set.clip, undefined, paper.id);
  }
});

test("every picture is a drawing of the pack under a hashed name, and the folder holds nothing else", () => {
  const used = new Set();
  for (const paper of hskTests) for (const set of setsOf(paper)) {
    for (const picture of [...(set.bank ?? []), ...set.questions.flatMap(question => question.choices ?? [])].filter(entry => entry.src !== undefined)) {
      assert.match(picture.src, /^\/hsk-tests\/[0-9a-f]{16}\.svg$/, paper.id);
      assert.ok(picture.alt.length > 3 && !HAN.test(picture.alt), `${paper.id}: ${picture.alt}`);
      used.add(picture.src.slice("/hsk-tests/".length));
    }
  }
  assert.deepEqual(readdirSync(PICTURES).sort(), [...used].sort());
  for (const name of used) {
    const svg = readFileSync(new URL(name, PICTURES), "utf8");
    assert.equal(createHash("sha256").update(svg).digest("hex").slice(0, 16), name.slice(0, 16), name);
    assert.ok(svg.startsWith("<svg") && !/<script|href=|<text/i.test(svg), name);
  }
});

test("each listening recording is there, as built: the file, its length and its script with pinyin", () => {
  const used = new Set();
  for (const paper of testsOf("listening")) {
    let total = 0;
    for (const group of paper.groups) for (const set of group.sets) {
      const where = `${paper.id} ${set.id}`;
      const bank = group.type === "dialogue-picture";
      assert.equal(set.clip, bank ? `p${group.number}` : set.questions[0].id, where);
      const file = clipFile(paper, set.clip);
      assert.equal(file, `${paper.id.slice(4)}-${set.clip}.mp3`);
      assert.ok(existsSync(new URL(file, AUDIO)), `${where}: ${file} is missing`);
      used.add(file);
      assert.ok(set.seconds >= (bank ? 40 : 4) && set.seconds <= (bank ? 240 : 90), `${where}: ${set.seconds} s`);
      assert.ok(set.transcript.length >= 1 && set.transcript.every(line => line.text.trim() && (line.speaker === null || /^[男女]$/.test(line.speaker))), where);
      for (const line of set.transcript) if (line.speaker) assert.ok(line.pinyin.trim(), `${where}: ${line.text}`);
      if (bank) for (const question of set.questions) assert.ok(question.script.length >= 2, `${where} ${question.id}`);
      total += set.seconds;
    }
    // The clock: the recordings plus the answer pauses.
    assert.ok(paper.seconds > total && paper.seconds % 30 === 0 && paper.seconds >= 6 * 60 && paper.seconds <= 30 * 60, `${paper.id}: ${paper.seconds} s for ${total} s of recordings`);
    assert.equal(clipFile(paper, "q99"), null);
    assert.equal(clipFile(paper, "../q01"), null);
    assert.equal(clipFile(paper, undefined), null);
  }
  assert.equal(clipFile(reading, "q01"), null);
  assert.deepEqual(readdirSync(AUDIO).filter(name => name.endsWith(".mp3")).sort(), [...used].sort());
  // The recordings are the ones the offline manifests describe.
  const manifest = JSON.parse(text("MockExmps/hsk-workshop-tests/audio/hsk-listening-1-01.json"));
  for (const [clip, entry] of Object.entries(manifest.clips)) {
    assert.equal(createHash("sha256").update(readFileSync(new URL(entry.file, AUDIO))).digest("hex"), entry.sha256, clip);
  }
});

test("the page's copy has no keys, explanations or scripts", () => {
  for (const paper of hskTests) {
    const open = publicHskTest(paper);
    const json = JSON.stringify(open);
    for (const word of ["answer", "explanation", "transcript", "script"]) assert.ok(!json.includes(`"${word}"`), `${paper.id}: ${word}`);
    assert.equal(questionsOf(open).length, questionsOf(paper).length);
    for (const set of setsOf(paper)) {
      const shown = setsOf(open).find(item => item.id === set.id);
      assert.deepEqual(shown.bank, set.bank);
      for (const question of set.questions) {
        const item = shown.questions.find(entry => entry.id === question.id);
        assert.deepEqual([item.options, item.line, item.statement, item.choices], [question.options, question.line, question.statement, question.choices], `${paper.id} ${question.id}`);
      }
      // What is only heard: a line of six characters or more that is not also printed as a choice.
      for (const line of set.transcript ?? []) if (line.speaker && line.text.length >= 6) assert.ok(!json.includes(`"${line.text}"`), `${paper.id} ${set.id}: a script line is in the page`);
    }
  }
});

test("only the server's test module and its service read the test files", () => {
  const client = text("src/modules/hsk-tests/test-runner.tsx") + text("src/modules/hsk-tests/test-list.tsx");
  assert.ok(!/from "\.\/tests\/|\.json"/.test(client));
  assert.deepEqual([...client.matchAll(/import ([^;]*?) from "\.\/tests"/g)].map(match => match[1].startsWith("type ")), [true, true]);
  assert.match(text("src/modules/hsk-tests/service.ts"), /^import "server-only";/);
  assert.match(text("src/modules/hsk-tests/audio-response.ts"), /^import "server-only";/);
  assert.match(text("src/modules/hsk-tests/service.ts"), /hasLanguageStudy\(userId, "hsk"\)/);
  assert.match(text("next.config.ts"), /"\/api\/labs\/hsk-tests\/\*\/audio":\["\.\/assets\/hsk-tests\/\*\.mp3"\]/);
  assert.match(text(".vercelignore"), /^MockExmps\/hsk-workshop-tests\/$/m);
  for (const page of ["src/app/labs/reading/[exam]/[test]/page.tsx", "src/app/labs/listening/[exam]/[test]/page.tsx"]) {
    assert.match(text(page), /studyGate\(user\.id, "hsk", /);
    assert.match(text(page), /<HskTestRunner test=\{publicHskTest\(test\)\}/);
  }
});

test("marking: the key gives full marks and the per-part scores add up", () => {
  for (const paper of hskTests) {
    const full = gradeTest(paper, keyOf(paper), null);
    assert.equal(full.correct, full.total);
    assert.equal(full.total, questionsOf(paper).length);
    assert.deepEqual(full.groups.map(group => group.total), paper.groups.map(countOf));
    const none = gradeTest(paper, {}, 12);
    assert.equal(none.correct, 0);
    assert.equal(none.seconds, 12);
  }
  const wrong = { ...keyOf(listening), q01: (listening.groups[0].sets[0].questions[0].answer + 1) % 3 };
  const result = gradeTest(listening, wrong, null);
  assert.equal(result.correct, result.total - 1);
  assert.equal(result.groups[0].correct, result.groups[0].total - 1);
  assert.deepEqual(Object.keys(result.items[0]).sort(), ["answer", "correct", "explanation", "id"]);
  assert.equal(gradeTest(reading, { constructor: 0, __proto__: 1 }, null).correct, 0);
});

test("a sitting: start, save, finish, retry; the best score and the attempt count are kept", () => {
  // Read as the server reads it: a test past revision 1 (HSK 1 listening since 2026-12-03) stamps its revision on the state.
  let state = readTestState(listening, null);
  assert.equal(state.revision, listening.revision);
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
  state = step(listening, state, { action: "finish", answers: key }, T0 + 300_000);
  assert.deepEqual([state.stage, state.result.correct, state.result.seconds, state.best, state.attempts, state.startedAt], ["done", 20, 300, 20, 1, null]);
  // One script per recording: fifteen questions of their own and the picture-bank part.
  assert.equal(Object.keys(reviewOf(listening, state)).length, 16);
  // The stored state survives a round trip through JSON (a bank answer may be F, the sixth).
  assert.deepEqual(readTestState(listening, JSON.parse(JSON.stringify(state))), state);
  assert.ok(state.result.items.some(item => item.answer >= 3));
  state = step(listening, state, { action: "retry" });
  assert.deepEqual([state.stage, state.best, state.attempts, state.result, state.timed], ["ready", 20, 1, null, true]);
  state = step(listening, state, { action: "start", timed: false });
  assert.equal(state.startedAt, null);
  state = step(listening, state, { action: "finish", answers: {} }, T0 + 9_999_999);
  assert.deepEqual([state.result.correct, state.result.seconds, state.best, state.attempts], [0, null, 20, 2]);
});

test("progress stored on another revision of a test starts afresh and keeps the best score", () => {
  // HSK 1 listening is revision 2 since 2026-12-03 (Part 2 became question and reply): answers stored before belong to other questions.
  assert.equal(listening.revision, 2);
  assert.equal(reading.revision, undefined);
  const stored = { stage: "running", timed: false, startedAt: null, answers: { q06: 1 }, result: null, best: 17, attempts: 3 };
  assert.deepEqual(readTestState(listening, stored), { ...blankTestState(), best: 17, attempts: 3, revision: 2 });
  assert.deepEqual(readTestState(listening, { ...stored, revision: 2 }).answers, { q06: 1 });
  assert.deepEqual(readTestState(reading, { ...stored, answers: { q01: 1 } }).answers, { q01: 1 });
  assert.equal(readTestState(reading, { ...stored, revision: 2 }).stage, "ready");
});

test("a request that does not fit the stage or the attempt is stale; answers out of shape are invalid", () => {
  const ready = blankTestState();
  assert.deepEqual(applyTestRequest(reading, ready, { action: "save", answers: {}, attempts: 0 }, T0), { stale: true });
  assert.deepEqual(applyTestRequest(reading, ready, { action: "finish", answers: {}, attempts: 0 }, T0), { stale: true });
  assert.deepEqual(applyTestRequest(reading, ready, { action: "start", timed: true, attempts: 1 }, T0), { stale: true });
  const running = step(reading, ready, { action: "start", timed: true });
  assert.deepEqual(applyTestRequest(reading, running, { action: "start", timed: true, attempts: 0 }, T0), { stale: true });
  // q01 chooses from a bank of six, q16 (a text) from three.
  for (const answers of [null, [], { q99: 0 }, { q01: 6 }, { q16: 3 }, { q01: -1 }, { q01: "1" }, { q01: 1.5 }]) {
    assert.deepEqual(applyTestRequest(reading, running, { action: "save", answers, attempts: 0 }, T0), { invalid: true }, JSON.stringify(answers));
    assert.deepEqual(applyTestRequest(reading, running, { action: "finish", answers, attempts: 0 }, T0), { invalid: true }, JSON.stringify(answers));
  }
  assert.equal(step(reading, running, { action: "save", answers: { q01: 5, q16: 2 } }).answers.q01, 5);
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
  assert.equal(step(reading, state, { action: "finish", answers: key }, end + 5000).result.correct, 20);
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
  assert.equal(readTestState(reading, { stage: "running", result: { correct: 20, total: 20, items: [], groups: [] } }).result, null);
});
