// One audio player everywhere (owner request 2026-12-07): the Listening Lab player replaces the browser's own control.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const { playerView, clock, PLAYER_SPEEDS, pausedEarly } = await import("../src/components/audio-player-view.ts");
const text = path => readFileSync(new URL(path, import.meta.url), "utf8");
function sources(dir) {
  return readdirSync(new URL(dir, import.meta.url), { withFileTypes: true }).flatMap(entry =>
    entry.isDirectory() ? sources(dir + entry.name + "/") : /\.tsx$/.test(entry.name) ? [dir + entry.name] : []);
}

test("the clock and the bar cover the whole recording", () => {
  assert.equal(clock(0), "0:00");
  assert.equal(clock(334.9), "5:34");
  assert.deepEqual(playerView({ time: 0, duration: 334 }), { at: 0, length: 334, known: true, progress: 0, label: "0:00 / 5:34" });
  assert.deepEqual(playerView({ time: 167, duration: 334 }), { at: 167, length: 334, known: true, progress: 50, label: "2:47 / 5:34" });
  assert.equal(playerView({ time: 400, duration: 334 }).at, 334);
});

test("a slice of a longer track is shown as its own recording", () => {
  const view = playerView({ time: 30, start: 24, end: 44, duration: 600 });
  assert.deepEqual(view, { at: 6, length: 20, known: true, progress: 30, label: "0:06 / 0:20" });
  assert.equal(playerView({ time: 10, start: 24, end: 44, duration: 600 }).at, 0);
});

test("before the file has loaded the length comes from the page's own figure, if it has one", () => {
  assert.deepEqual(playerView({ time: 0, duration: 0, hint: 75 }), { at: 0, length: 75, known: true, progress: 0, label: "0:00 / 1:15" });
  assert.equal(playerView({ time: 0, duration: 80.4, hint: 75 }).length, 80.4, "the file's own length wins once it is known");
});

test("a recording without a usable length (a browser recording reports Infinity) shows the time only", () => {
  for (const duration of [Infinity, NaN, 0]) {
    const view = playerView({ time: 12, duration });
    assert.deepEqual(view, { at: 12, length: 0, known: false, progress: 0, label: "0:12" }, String(duration));
  }
});

test("speeds are the Listening Lab's", () => {
  assert.deepEqual(PLAYER_SPEEDS, [0.75, 0.9, 1, 1.15]);
});

test("no page uses the browser's own audio control any more", () => {
  const offenders = sources("../src/").filter(file => /<audio\b[^>]*\scontrols\b/.test(text(file)));
  assert.deepEqual(offenders, []);
});

test("every place a student may replay a recording uses the shared player", () => {
  for (const file of ["../src/modules/exam-practice/workspace.tsx", "../src/modules/exams/toefl/practice.tsx", "../src/modules/exams/start-client.tsx",
    "../src/modules/jlpt-tests/test-runner.tsx", "../src/modules/hsk-tests/test-runner.tsx", "../src/modules/topik-tests/test-runner.tsx",
    "../src/modules/toefl-listening/test-runner.tsx", "../src/modules/workspace/review-extras.tsx"]) assert.match(text(file), /<QuestionPlayer\b/, file);
  const player = text("../src/components/audio-player.tsx");
  assert.match(player, /data-practice-audio/);
  assert.match(player, /aria-label="5 секунд буцах"/);
  assert.match(player, /aria-label="Хурд"/);
});

// Exam rules stay: a recording that plays once, on the server's clock, has no pause, seek, replay or speed.
test("the locked players of timed sittings and exam mode gain no replay controls", () => {
  for (const file of ["../src/modules/exams/listening-section.tsx", "../src/modules/exams/toefl/section.tsx"]) {
    const source = text(file);
    assert.doesNotMatch(source, /playbackRate|QuestionPlayer|PracticePlayer|5 секунд буцах/, file);
  }
  for (const file of ["../src/modules/jlpt-tests/test-runner.tsx", "../src/modules/hsk-tests/test-runner.tsx", "../src/modules/topik-tests/test-runner.tsx", "../src/modules/toefl-listening/test-runner.tsx"]) {
    const source = text(file), once = source.slice(source.indexOf("function OncePlayer"));
    const body = once.slice(0, once.indexOf("\n}\n"));
    assert.ok(body.length > 200, file);
    assert.doesNotMatch(body, /playbackRate|QuestionPlayer|5 секунд буцах|type="range"/, file);
    // Strict (exam) mode still gets the once-only player, practice mode the shared one.
    assert.match(source, /strict \? <OncePlayer[\s\S]{0,700}?: <QuestionPlayer/, file);
  }
});

// Exam mode's once-only recording wears the same bar, as a display: it shows where the recording is and takes no input.
test("the once-only player of exam mode shows the same bar and still takes no input", () => {
  const player = text("../src/components/audio-player.tsx"), from = player.indexOf("export function LockedBar");
  assert.ok(from > 0, "LockedBar exists");
  const bar = player.slice(from, player.indexOf("\n}\n", from));
  assert.match(bar, /data-exam=""/);
  assert.match(bar, /type="range"[^>]*\bdisabled readOnly\b/);
  assert.doesNotMatch(bar, /onChange|onClick|onInput|playbackRate|<button|<select|<audio/);
  for (const file of ["../src/modules/jlpt-tests/test-runner.tsx", "../src/modules/hsk-tests/test-runner.tsx", "../src/modules/topik-tests/test-runner.tsx", "../src/modules/toefl-listening/test-runner.tsx"]) {
    const source = text(file), once = source.slice(source.indexOf("function OncePlayer"));
    assert.match(once.slice(0, once.indexOf("\n}\n")), /<LockedBar\b/, file);
  }
});

// A locked recording can be paused from outside the page: a keyboard's play/pause key, a headset button, earbuds taken
// out. Without a way back it stayed silent while the clock ran (found 2026-12-07 with a pause sent by script).
test("a recording paused before its end is told apart from one that finished", () => {
  assert.equal(pausedEarly({ paused: true, ended: false, currentTime: 12, duration: 60 }), true);
  assert.equal(pausedEarly({ paused: true, ended: false, currentTime: 3, duration: NaN }), true, "length not known yet");
  assert.equal(pausedEarly({ paused: true, ended: true, currentTime: 60, duration: 60 }), false, "it ended");
  assert.equal(pausedEarly({ paused: true, ended: false, currentTime: 59.9, duration: 60 }), false, "the pause that comes with the end");
  assert.equal(pausedEarly({ paused: false, ended: false, currentTime: 12, duration: 60 }), false, "still playing");
});

test("every locked player offers a way back after such a pause", () => {
  const sitting = text("../src/modules/exams/listening-section.tsx"), locked = sitting.slice(sitting.indexOf("export function LockedListeningPlayer"));
  assert.match(locked.slice(0, locked.indexOf("\n}\n")), /onPause=\{[^}]*pausedEarly\([^}]*setBlocked\(true\)/);
  const toefl = text("../src/modules/exams/toefl/section.tsx"), clip = toefl.slice(toefl.indexOf("function ClipPlayer"));
  assert.match(clip.slice(0, clip.indexOf("\n}\n")), /onPause=\{[^}]*pausedEarly\([^}]*setBlocked\(true\)/);
  for (const file of ["../src/modules/jlpt-tests/test-runner.tsx", "../src/modules/hsk-tests/test-runner.tsx", "../src/modules/topik-tests/test-runner.tsx", "../src/modules/toefl-listening/test-runner.tsx"]) {
    const source = text(file), once = source.slice(source.indexOf("function OncePlayer"));
    assert.match(once.slice(0, once.indexOf("\n}\n")), /onPause=\{[^}]*pausedEarly\([^}]*"blocked"/, file);
  }
  assert.match(text("../src/modules/listening-lab/client.tsx"), /pausedEarly\(/);
});
