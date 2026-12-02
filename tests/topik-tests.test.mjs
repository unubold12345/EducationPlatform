import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import {
  CHOICES, LATE_GRACE_SECONDS, applyTestRequest, blankTestState, clipFile, findTopikTest, findTopikTestBySlug, gradeTest, overTime, publicTopikTest,
  questionsOf, readTestRequest, readTestState, recordingsOpen, reviewOf, testSlug, testsOf, topikTests,
} from "../src/modules/topik-tests/tests.ts";

// TOPIK Workshop tests: per level five 듣기 and five 읽기 papers (owner request 2026-12-02). Offline: the built tests
// against the paper's blocks, their pictures and recordings, what the page gets before the end, the marking and every
// step of a sitting as the server applies it.
const text = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const AUDIO = new URL("../assets/topik-tests/", import.meta.url);
const PICTURES = new URL("../public/topik-tests/", import.meta.url);
// Per block: its task, its questions and whether they share one recording or text.
const BLUEPRINT = {
  "listening-1": { tasks: ["answer", "continue", "place", "topic", "picture", "match", "woman-idea", "announcement", "interview"], counts: [3, 2, 3, 2, 2, 3, 1, 2, 2], pairs: [7, 8] },
  "reading-1": { tasks: ["topic", "blank", "doc-not", "match", "main-idea", "passage", "passage", "order", "passage", "doc", "passage"], counts: [2, 5, 2, 2, 2, 2, 2, 2, 2, 2, 2], pairs: [5, 6, 8, 9, 10], seconds: 40 * 60 },
  "listening-2": { tasks: ["picture", "next-line", "next-action", "match", "man-idea", "dialogue", "interview", "debate", "lecture", "talk", "lecture"], counts: [2, 3, 2, 3, 3, 2, 2, 2, 2, 2, 2], pairs: [5, 6, 7, 8, 9, 10] },
  "reading-2": { tasks: ["blank-grammar", "similar", "what-about", "match", "order", "blank-content", "passage", "headline", "theme", "insert", "story", "passage"], counts: [2, 2, 2, 3, 2, 2, 2, 2, 2, 2, 2, 2], pairs: [6, 10, 11], seconds: 35 * 60 },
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
const reading = findTopikTest("topik-reading-1-01"), listening = findTopikTest("topik-listening-1-01");
const HANGUL = /[가-힣]/;
const MONGOLIAN = /[А-Яа-яӨөҮү]{3}/;

test("twenty tests: five papers per level and skill, in the paper's blocks", () => {
  assert.equal(topikTests.length, 20);
  for (const skill of ["reading", "listening"]) for (const level of [1, 2]) {
    const papers = testsOf(skill).filter(paper => paper.level === level);
    assert.deepEqual(papers.map(paper => paper.number), [1, 2, 3, 4, 5], `${skill} ${level}`);
    const plan = BLUEPRINT[`${skill}-${level}`];
    for (const paper of papers) {
      assert.equal(paper.id, `topik-${skill}-${level}-0${paper.number}`);
      assert.equal(testSlug(paper), `topik${level}-0${paper.number}`);
      assert.equal(findTopikTestBySlug(skill, testSlug(paper)), paper);
      assert.deepEqual(paper.groups.map(group => group.task), plan.tasks, paper.id);
      assert.deepEqual(paper.groups.map(countOf), plan.counts, paper.id);
      assert.deepEqual(paper.groups.map(group => group.number), plan.tasks.map((_, at) => at + 1), paper.id);
      assert.deepEqual(questionsOf(paper).map(question => question.number), questionsOf(paper).map((_, at) => at + 1), paper.id);
      assert.equal(new Set(questionsOf(paper).map(question => question.id)).size, questionsOf(paper).length, paper.id);
      if (plan.seconds) assert.equal(paper.seconds, plan.seconds, paper.id);
      assert.match(paper.summary, MONGOLIAN, paper.id);
      paper.groups.forEach((group, at) => {
        assert.ok(HANGUL.test(group.instruction) && MONGOLIAN.test(group.note), paper.id);
        const first = group.sets[0].questions[0].number;
        assert.equal(group.range, `${first}～${first + countOf(group) - 1}`, paper.id);
        // A paired block is one set of two questions, each with its printed question line; the others one question per set.
        const pair = plan.pairs.includes(at);
        assert.deepEqual(group.sets.map(set => set.questions.length), pair ? [2] : Array(plan.counts[at]).fill(1), `${paper.id} ${group.range}`);
        for (const question of group.sets.flatMap(set => set.questions)) assert.equal(typeof question.prompt === "string" && HANGUL.test(question.prompt), pair, `${paper.id} ${question.id}`);
      });
    }
  }
  assert.deepEqual(testsOf("reading").map(paper => paper.level), [...Array(5).fill(1), ...Array(5).fill(2)]);
  assert.equal(findTopikTest("topik-reading-3-01"), null);
  assert.equal(findTopikTest("__proto__"), null);
  assert.equal(findTopikTestBySlug("reading", "topik1-1"), null);
  assert.equal(findTopikTestBySlug("reading", "hsk1-01"), null);
});

test("every question has a key in range, a Mongolian explanation and four choices; no place is a safe guess", () => {
  for (const paper of topikTests) {
    const spots = [0, 0, 0, 0];
    for (const group of paper.groups) for (const set of group.sets) for (const question of set.questions) {
      const where = `${paper.id} ${question.id}`;
      assert.ok(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < CHOICES, where);
      assert.match(question.explanation, MONGOLIAN, where);
      const kinds = ["choices", "pictures", "charts"].filter(kind => question[kind]);
      assert.equal(kinds.length, 1, where);
      assert.equal(question[kinds[0]].length, CHOICES, where);
      assert.equal(new Set(question[kinds[0]].map(choice => JSON.stringify(choice))).size, CHOICES, where);
      if (question.sentence !== undefined) {
        // An insertion question: its sentence, the four places in its set's text, the places as choices.
        assert.deepEqual(question.choices, ["㉠", "㉡", "㉢", "㉣"], where);
        assert.ok(HANGUL.test(question.sentence), where);
        for (const place of question.choices) assert.ok(set.passage.includes(`( ${place} )`), where);
      } else {
        spots[question.answer]++;
        if (question.choices) for (const choice of question.choices) assert.ok(choice.trim(), where);
      }
      assert.equal(Boolean(question.pictures || question.charts), group.task === "picture", where);
    }
    const counted = spots.reduce((sum, count) => sum + count, 0);
    for (const count of spots) assert.ok(count >= counted * 0.15 && count <= counted * 0.36, `${paper.id} key positions ${spots}`);
    for (const set of setsOf(paper)) {
      const where = `${paper.id} ${set.id}`;
      if (paper.skill === "reading") {
        assert.equal(set.clip, undefined, where);
        assert.ok(set.passage || set.doc || set.chart, where);
        if (set.doc) assert.ok(set.doc.kind && set.doc.lines.length >= 1, where);
        if (set.chart) assert.ok(set.chart.series.every(series => series.values.length === set.chart.labels.length), where);
      } else assert.ok(!set.passage && !set.doc && !set.chart, where);
    }
  }
});

test("every picture is a drawing of the pack under a hashed name, and the folder holds nothing else", () => {
  const used = new Set();
  for (const paper of topikTests) for (const question of questionsOf(paper)) for (const picture of question.pictures ?? []) {
    assert.match(picture.src, /^\/topik-tests\/[0-9a-f]{16}\.svg$/, paper.id);
    assert.ok(picture.alt.length > 3 && !HANGUL.test(picture.alt), `${paper.id}: ${picture.alt}`);
    used.add(picture.src.slice("/topik-tests/".length));
  }
  assert.deepEqual(readdirSync(PICTURES).sort(), [...used].sort());
  for (const name of used) {
    const svg = readFileSync(new URL(name, PICTURES), "utf8");
    assert.equal(createHash("sha256").update(svg).digest("hex").slice(0, 16), name.slice(0, 16), name);
    assert.ok(svg.startsWith("<svg") && !/<script|href=|<text/i.test(svg), name);
  }
});

test("each listening recording is there, as built: the file, its length, how often it is read and its script", () => {
  const used = new Set();
  for (const paper of testsOf("listening")) {
    let total = 0;
    for (const set of setsOf(paper)) {
      const where = `${paper.id} ${set.id}`;
      assert.equal(set.clip, set.questions[0].id, where);
      const file = clipFile(paper, set.clip);
      assert.equal(file, `${paper.id.slice("topik-".length)}-${set.clip}.mp3`);
      assert.ok(existsSync(new URL(file, AUDIO)), `${where}: ${file} is missing`);
      used.add(file);
      // TOPIK Ⅰ reads everything twice; TOPIK Ⅱ its first ten questions once.
      assert.equal(set.plays, paper.level === 2 && set.questions[0].number <= 10 ? 1 : 2, where);
      assert.ok(set.seconds >= 5 && set.seconds <= 420, `${where}: ${set.seconds} s`);
      assert.ok(set.transcript.length >= 1 && set.transcript.every(line => HANGUL.test(line.text) && /^(남자|여자)$/.test(line.speaker)), where);
      // A script is written as it is spoken.
      for (const line of set.transcript) assert.ok(!/[0-9A-Za-z]/.test(line.text), `${where}: ${line.text}`);
      total += set.seconds;
    }
    // The clock: the recordings plus the answer pauses.
    assert.ok(paper.seconds > total && paper.seconds % 30 === 0 && paper.seconds >= 8 * 60 && paper.seconds <= 50 * 60, `${paper.id}: ${paper.seconds} s for ${total} s of recordings`);
    assert.equal(clipFile(paper, "q99"), null);
    assert.equal(clipFile(paper, "../q01"), null);
    assert.equal(clipFile(paper, undefined), null);
  }
  assert.equal(clipFile(reading, "q01"), null);
  assert.deepEqual(readdirSync(AUDIO).filter(name => name.endsWith(".mp3")).sort(), [...used].sort());
  // The recordings are the ones the offline manifests describe.
  const manifest = JSON.parse(text("MockExmps/topik-workshop-tests/audio/topik-listening-1-01.json"));
  for (const [clip, entry] of Object.entries(manifest.clips)) {
    assert.equal(createHash("sha256").update(readFileSync(new URL(entry.file, AUDIO))).digest("hex"), entry.sha256, clip);
  }
});

test("the page's copy has no keys, explanations or scripts", () => {
  for (const paper of topikTests) {
    const open = publicTopikTest(paper);
    const json = JSON.stringify(open);
    for (const word of ["answer", "explanation", "transcript", "script"]) assert.ok(!json.includes(`"${word}":`), `${paper.id}: ${word}`);
    assert.equal(questionsOf(open).length, questionsOf(paper).length);
    for (const set of setsOf(paper)) {
      const shown = setsOf(open).find(item => item.id === set.id);
      assert.deepEqual([shown.passage, shown.doc, shown.chart, shown.clip], [set.passage, set.doc, set.chart, set.clip], `${paper.id} ${set.id}`);
      for (const question of set.questions) {
        const item = shown.questions.find(entry => entry.id === question.id);
        assert.deepEqual([item.prompt, item.sentence, item.choices, item.pictures, item.charts], [question.prompt, question.sentence, question.choices, question.pictures, question.charts], `${paper.id} ${question.id}`);
      }
      // What is only heard: no whole turn of twelve characters or more is printed anywhere on the page.
      for (const line of set.transcript ?? []) if (line.text.length >= 12) assert.ok(!json.includes(line.text), `${paper.id} ${set.id}: a script line is in the page`);
    }
  }
});

test("only the server's test module and its service read the test files", () => {
  const client = text("src/modules/topik-tests/test-runner.tsx") + text("src/modules/topik-tests/test-list.tsx");
  assert.ok(!/from "\.\/tests\/|\.json"/.test(client));
  assert.deepEqual([...client.matchAll(/import ([^;]*?) from "\.\/tests"/g)].map(match => match[1].startsWith("type ")), [true, true]);
  assert.match(text("src/modules/topik-tests/service.ts"), /^import "server-only";/);
  assert.match(text("src/modules/topik-tests/audio-response.ts"), /^import "server-only";/);
  assert.match(text("src/modules/topik-tests/service.ts"), /hasLanguageStudy\(userId, "topik"\)/);
  assert.match(text("next.config.ts"), /"\/api\/labs\/topik-tests\/\*\/audio":\["\.\/assets\/topik-tests\/\*\.mp3"\]/);
  assert.match(text(".vercelignore"), /^MockExmps\/topik-workshop-tests\/$/m);
  for (const page of ["src/app/labs/reading/[exam]/[test]/page.tsx", "src/app/labs/listening/[exam]/[test]/page.tsx"]) {
    assert.match(text(page), /studyGate\(user\.id, "topik", /);
    assert.match(text(page), /<TopikTestRunner test=\{publicTopikTest\(test\)\}/);
  }
});

test("marking: the key gives full marks and the per-block scores add up", () => {
  for (const paper of topikTests) {
    const full = gradeTest(paper, keyOf(paper), null);
    assert.equal(full.correct, full.total);
    assert.equal(full.total, questionsOf(paper).length);
    assert.deepEqual(full.groups.map(group => group.total), paper.groups.map(countOf));
    const none = gradeTest(paper, {}, 12);
    assert.equal(none.correct, 0);
    assert.equal(none.seconds, 12);
  }
  const wrong = { ...keyOf(listening), q01: (listening.groups[0].sets[0].questions[0].answer + 1) % CHOICES };
  const result = gradeTest(listening, wrong, null);
  assert.equal(result.correct, result.total - 1);
  assert.equal(result.groups[0].correct, result.groups[0].total - 1);
  assert.deepEqual(Object.keys(result.items[0]).sort(), ["answer", "correct", "explanation", "id"]);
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
  state = step(listening, state, { action: "finish", answers: key }, T0 + 300_000);
  assert.deepEqual([state.stage, state.result.correct, state.result.seconds, state.best, state.attempts, state.startedAt], ["done", 20, 300, 20, 1, null]);
  // One script per recording: sixteen questions of their own and two paired sets.
  assert.equal(Object.keys(reviewOf(listening, state)).length, 18);
  // The stored state survives a round trip through JSON.
  assert.deepEqual(readTestState(listening, JSON.parse(JSON.stringify(state))), state);
  state = step(listening, state, { action: "retry" });
  assert.deepEqual([state.stage, state.best, state.attempts, state.result, state.timed], ["ready", 20, 1, null, true]);
  state = step(listening, state, { action: "start", timed: false });
  assert.equal(state.startedAt, null);
  state = step(listening, state, { action: "finish", answers: {} }, T0 + 9_999_999);
  assert.deepEqual([state.result.correct, state.result.seconds, state.best, state.attempts], [0, null, 20, 2]);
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
  assert.equal(step(reading, running, { action: "save", answers: { q01: 3, q25: 0 } }).answers.q01, 3);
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
  assert.equal(step(reading, state, { action: "finish", answers: key }, end + 5000).result.correct, 25);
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
  assert.equal(readTestState(reading, { stage: "running", result: { correct: 25, total: 25, items: [], groups: [] } }).result, null);
});
