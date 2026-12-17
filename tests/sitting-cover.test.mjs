// The start and the screen of a timed sitting (owner requests 2026-12-17): a 30-second countdown before the sitting
// exists, a cover over a sitting the student has left, and a question before Back, F5 or a link leaves it. None of them
// touches the server's clock (AGENTS.md: no timer bypasses); tests/sitting_start_smoke.py drives them in a browser.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const text = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");

test("the countdown runs before the sitting is created, and an open sitting goes straight back", () => {
  const cover = text("src/modules/exams/sitting-cover.tsx");
  assert.match(cover, /export const START_COUNTDOWN = 30;/);
  assert.match(cover, /if \(rest === 0 && !fired\.current\) \{ fired\.current = true; setStarted\(true\); latest\.current\(\); \}/, "zero opens the sitting once");
  assert.doesNotMatch(cover, /fetch\(|sendJson|XMLHttpRequest|sendBeacon/, "the countdown and the cover call no route; the start button does");
  for (const path of ["src/modules/exams/start-client.tsx", "src/modules/exams/entrance/start-client.tsx"]) {
    const start = text(path);
    // The button only opens the countdown; the sitting (and its clock) is created when the countdown calls start().
    assert.match(start, /onClick=\{begin\}/, path);
    assert.match(start, /<StartCountdown onStart=\{\(\) ?=> ?void start\(\)\}/, path);
    assert.equal(start.match(/fetch\("\/api\/mock-attempts"/g)?.length, 1, path);
    // The add-word tip closed on the countdown stays closed in the sitting it opens.
    assert.match(start, /tipClosedFor\("\/exams\/attempts\/" ?\+ ?data\.id\)/, path);
  }
  assert.match(text("src/modules/exams/start-client.tsx"), /function begin\(\)\{\s*if\(resume\)\{void start\(\);return;\}/);
  assert.match(text("src/modules/exams/entrance/start-client.tsx"), /if \(activeAttemptId\) \{ void start\(\); return; \}/);
  assert.match(text("src/app/exams/[slug]/page.tsx"), /resume=\{Boolean\(activeAttemptId\)\}/);
  for (const program of ["hsk", "jlpt", "toefl", "topik"]) assert.match(text(`src/modules/exams/${program}/briefing.tsx`), /resume=\{Boolean\(gate\.activeAttemptId\)\}/, program);
});

test("leaving a sitting covers it until «Үргэлжлүүлэх» while its clock keeps running", () => {
  const cover = text("src/modules/exams/sitting-cover.tsx");
  assert.match(cover, /document\.addEventListener\("visibilitychange", hidden\)/);
  assert.match(cover, /window\.addEventListener\("blur", blur\)/);
  assert.match(cover, /!document\.hasFocus\(\)/, "focus inside the page's own frame (Desmos) is not leaving");
  assert.match(cover, /window\.addEventListener\("keydown", keys, true\)/, "no key reaches the sitting while it is covered");
  assert.match(cover, /<div className=\{styles\.clock\}>\{clock\}<\/div>/, "the cover shows the running clock");
  assert.match(text("src/modules/exams/sheet.tsx"), /<SittingPause clock=\{chrome\.clock\} \/>/);
});

test("Back, reload and links ask before a running sitting is left", () => {
  const hub = text("src/modules/exams/back-guard.tsx");
  // The guard's popstate listener is added when the module loads, before the App Router's, which unmounts the page.
  assert.match(hub, /window\.addEventListener\("popstate", event => made\.guard\?\.\(event\), true\)/);
  assert.match(text("src/app/layout.tsx"), /<BackGuardRoot \/>/);
  const cover = text("src/modules/exams/sitting-cover.tsx");
  assert.match(cover, /const release = holdBack\(moved\);/);
  assert.match(cover, /event\.stopImmediatePropagation\(\);/, "the router does not follow Back");
  assert.match(cover, /window\.history\.go\(-delta\);/, "the page steps back to the sitting");
  assert.match(cover, /event\.key === "F5"/);
  assert.match(cover, /role="alertdialog"/);
  for (const path of ["src/modules/exams/runner.tsx", "src/modules/exams/entrance/session.tsx"]) {
    const runner = text(path);
    assert.match(runner, /<SittingLeaveGuard clock=\{clock\} onLeave=\{\(?going\)? ?=> ?\{ ?leaving\.current ?= ?going; ?\}\} ?\/>/, path);
    // The browser's own question for its reload button, closing the tab and a typed address, while the sitting runs.
    assert.match(runner, /if ?\(leaving\.current\) ?return; ?if ?\(!latest\.current\.finishedAt ?\|\| ?generation\.current ?!== ?savedGeneration\.current\) ?event\.preventDefault\(\);/, path);
  }
});
