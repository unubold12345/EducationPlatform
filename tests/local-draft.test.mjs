// Answers a sitting page holds on the device until the server has them (owner request 2026-12-06).
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const { holdAnswers, heldAnswers, releaseAnswers, resumeHeld, HELD_MAX_AGE_MS, closesInMs, savePace, unsentAnswers } = await import("../src/modules/exams/local-draft.ts");

function memory() {
  const map = new Map();
  return { getItem: key => map.has(key) ? map.get(key) : null, setItem: (key, value) => { map.set(key, String(value)); }, removeItem: key => { map.delete(key); }, map };
}
const NOW = Date.parse("2026-12-06T10:00:00Z");
const held = (over = {}) => ({ stageId: "sat-rw-1", revision: 4, responses: { q1: "A", q2: "an unsent essay" }, flags: ["q2"], at: NOW, ...over });

test("held answers come back for the same sitting and are gone once released", () => {
  const store = memory();
  holdAnswers(store, "attempt-1", held());
  assert.deepEqual(heldAnswers(store, "attempt-1", NOW + 1000), held());
  assert.equal(heldAnswers(store, "attempt-2", NOW), null);
  releaseAnswers(store, "attempt-1");
  assert.equal(heldAnswers(store, "attempt-1", NOW), null);
  assert.equal(store.map.size, 0);
});

test("a day-old or damaged entry is dropped, and storage that refuses is not an error", () => {
  const store = memory();
  holdAnswers(store, "attempt-1", held());
  assert.equal(heldAnswers(store, "attempt-1", NOW + HELD_MAX_AGE_MS + 1), null);
  assert.equal(store.map.size, 0, "the expired entry is removed");
  for (const bad of ["not json", "[]", JSON.stringify({ ...held(), responses: { q1: 5 } }), JSON.stringify({ ...held(), flags: "q1" }), JSON.stringify({ ...held(), revision: "4" })]) {
    store.setItem("education-exam-held:attempt-1", bad);
    assert.equal(heldAnswers(store, "attempt-1", NOW), null, bad);
  }
  const refusing = { getItem() { throw new Error("denied"); }, setItem() { throw new Error("quota"); }, removeItem() { throw new Error("denied"); } };
  holdAnswers(refusing, "attempt-1", held());
  releaseAnswers(refusing, "attempt-1");
  assert.equal(heldAnswers(refusing, "attempt-1", NOW), null);
  assert.equal(heldAnswers(null, "attempt-1", NOW), null);
});

const server = (over = {}) => ({ stageId: "sat-rw-1", revision: 4, responses: { q1: "", q3: "saved" }, flags: [], questionIds: ["q1", "q2", "q3"], ...over });

test("the same stage and revision: every held change is restored, flags too", () => {
  const result = resumeHeld(held({ responses: { q1: "A", q2: "an unsent essay", q3: "" } }), server());
  assert.equal(result.kind, "restore");
  assert.deepEqual(result.responses, { q1: "A", q2: "an unsent essay", q3: "" });
  assert.deepEqual(result.flags, ["q2"]);
  assert.equal(result.count, 3);
});

test("nothing differs: there is nothing to restore", () => {
  assert.equal(resumeHeld(null, server()).kind, "none");
  assert.equal(resumeHeld(held({ responses: { q1: "", q3: "saved" }, flags: [] }), server()).kind, "none");
});

test("the server moved on (another tab or device saved): held answers only fill blanks", () => {
  const result = resumeHeld(held({ responses: { q1: "A", q3: "older text" } }), server({ revision: 6 }));
  assert.equal(result.kind, "restore");
  assert.deepEqual(result.responses, { q1: "A", q3: "saved" });
  assert.deepEqual(result.flags, [], "the server's flags are kept");
  assert.equal(result.count, 1);
  assert.equal(resumeHeld(held({ responses: { q3: "older text" } }), server({ revision: 6 })).kind, "none");
});

test("answers for questions the stage does not have are ignored", () => {
  const result = resumeHeld(held({ responses: { q1: "A", other: "x" } }), server());
  assert.deepEqual(result.responses, { q1: "A", q3: "saved" });
  assert.equal(result.count, 1);
});

test("the stage closed meanwhile: nothing is restored, the unsent answers are handed back to download", () => {
  const closed = resumeHeld(held(), server({ stageId: "sat-rw-2", responses: { q1: "A" }, questionIds: ["m1"] }));
  assert.equal(closed.kind, "late");
  assert.deepEqual(closed.responses, { q2: "an unsent essay" });
  assert.equal(closed.count, 1);
  assert.equal(resumeHeld(held(), server({ stageId: null, responses: { q1: "A", q2: "an unsent essay" } })).kind, "none");
});

test("both sitting pages hold answers on every change and release them when the server has them", () => {
  for (const file of ["../src/modules/exams/runner.tsx", "../src/modules/exams/entrance/session.tsx"]) {
    const source = readFileSync(new URL(file, import.meta.url), "utf8");
    assert.match(source, /holdAnswers\(/, file);
    assert.match(source, /releaseAnswers\(/, file);
    assert.match(source, /resumeHeld\(/, file);
  }
});

test("a save is paced by what closes first: the stage, or the window of an unsent answer", () => {
  const questions = [{ id: "l1", window: { start: 0, end: 40 } }, { id: "l2", window: { start: 60, end: 90 } }, { id: "r1" }];
  const at = (elapsed, draft, saved = {}) => closesInMs({ stageLeftMs: 600000, elapsedSeconds: elapsed, questions, draft, saved, graceSeconds: 5 });
  assert.equal(at(30, {}), 600000, "nothing unsent");
  assert.equal(at(30, { r1: "x" }), 600000, "an unsent answer without a window waits for the stage");
  assert.equal(at(30, { l1: "A" }), 15000, "window end 40 s + 5 s grace");
  assert.equal(at(30, { l1: "A" }, { l1: "A" }), 600000, "already saved");
  assert.equal(at(50, { l1: "A" }), 600000, "a window that has closed is no longer waited for");
  assert.equal(at(70, { l1: "A", l2: "B" }), 25000);
  assert.equal(closesInMs({ stageLeftMs: 8000, elapsedSeconds: 70, questions, draft: { l2: "B" }, saved: {}, graceSeconds: 5 }), 8000);
});

test("near a close a stalled save is given up sooner and tried again faster", () => {
  assert.deepEqual(savePace(600000), { timeoutMs: 15000, retryMs: 1500 });
  assert.deepEqual(savePace(30000), { timeoutMs: 15000, retryMs: 1500 });
  assert.deepEqual(savePace(29999), { timeoutMs: 6000, retryMs: 300 });
  assert.deepEqual(savePace(4999), { timeoutMs: 6000, retryMs: 100 });
});

test("when a stage closes, the answers that never reached the server are kept for a download", () => {
  assert.deepEqual(unsentAnswers(["q1", "q2", "q3", "q4"], { q1: "A", q2: "B", q3: " ", q4: "same" }, { q1: "", q2: "C", q3: "x", q4: "same" }), { q1: "A", q2: "B" });
  assert.deepEqual(unsentAnswers(["q1"], { q1: "A", other: "x" }, {}), { q1: "A" });
  assert.deepEqual(unsentAnswers(["q1"], {}, { q1: "A" }), {});
  for (const file of ["../src/modules/exams/runner.tsx", "../src/modules/exams/entrance/session.tsx"]) assert.match(readFileSync(new URL(file, import.meta.url), "utf8"), /unsentAnswers\(/, file);
});
