// Admin usage report: counting rules (owner request 2026-12-06). Built from tables the site already keeps.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const { usagePeriod, usageView, funnelRows, examRows, dayKeys, dayRows, sinceDate } = await import("../src/modules/admin/usage-rules.ts");
const text = path => readFileSync(new URL(path, import.meta.url), "utf8");

test("the period is 7, 30 or 90 days, 30 unless asked; the view is one of four", () => {
  assert.equal(usagePeriod(""), 30);
  assert.equal(usagePeriod("7"), 7);
  assert.equal(usagePeriod("90"), 90);
  assert.equal(usagePeriod("365"), 30);
  assert.equal(usagePeriod("abc"), 30);
  assert.equal(usageView(""), "funnel");
  for (const view of ["exams", "tools", "days"]) assert.equal(usageView(view), view);
  assert.equal(usageView("users"), "funnel");
});

// The steps do not strictly follow one another (a plan can be bought before any mock is finished), so there is no
// "share of the step before": on real data it read 250%.
test("the funnel shows each step as a share of sign-ups only", () => {
  const rows = funnelRows({ signedUp: 200, verified: 150, started: 90, finished: 45, paid: 9 });
  assert.deepEqual(rows.map(row => row.count), [200, 150, 90, 45, 9]);
  assert.deepEqual(rows.map(row => row.ofAll), ["100%", "75%", "45%", "23%", "5%"]);
  assert.ok(rows.every(row => !("ofPrevious" in row)));
  assert.equal(rows.length, 5);
  assert.ok(rows.every(row => row.label));
});

test("an empty funnel shows dashes, never a division by zero", () => {
  const rows = funnelRows({ signedUp: 0, verified: 0, started: 0, finished: 0, paid: 0 });
  assert.deepEqual(rows.map(row => row.ofAll), ["—", "—", "—", "—", "—"]);
});

test("sittings are counted per exam: started, finished, stopped, still open, students", () => {
  const programOf = slug => slug.startsWith("sat") ? "sat" : slug.startsWith("eesh") ? "entrance" : undefined;
  const rows = examRows([
    { slug: "sat-full-01", status: "SUBMITTED", userId: "a" }, { slug: "sat-full-02", status: "SUBMITTED", userId: "a" },
    { slug: "sat-full-01", status: "IN_PROGRESS", userId: "b" }, { slug: "sat-free", status: "ABANDONED", userId: "c" },
    { slug: "eesh-math-2024-m1", status: "SUBMITTED", userId: "a" }, { slug: "retired-mock", status: "SUBMITTED", userId: "d" },
  ], programOf);
  assert.deepEqual(rows[0], { key: "sat", label: "SAT", started: 4, finished: 2, stopped: 1, open: 1, students: 3, finishRate: "50%" });
  assert.deepEqual(rows[1], { key: "entrance", label: "ЭЕШ", started: 1, finished: 1, stopped: 0, open: 0, students: 1, finishRate: "100%" });
  assert.deepEqual(rows[2], { key: "other", label: "Бусад", started: 1, finished: 1, stopped: 0, open: 0, students: 1, finishRate: "100%" });
  assert.equal(rows.length, 3, "exams nobody sat are left out");
  assert.deepEqual(examRows([], programOf), []);
});

test("days are Ulaanbaatar days, newest first", () => {
  // 2026-12-06 17:30 UTC is already 7 December in Ulaanbaatar (UTC+8).
  const now = new Date("2026-12-06T17:30:00Z");
  assert.deepEqual(dayKeys(now, 3), ["2026-12-07", "2026-12-06", "2026-12-05"]);
  assert.equal(dayKeys(now, 30).length, 30);
  // The period starts at Ulaanbaatar midnight of its first day.
  assert.equal(sinceDate(now, 3).toISOString(), "2026-12-04T16:00:00.000Z");
});

test("each day counts its own events; people who signed in are counted once a day", () => {
  const now = new Date("2026-12-06T17:30:00Z");
  const at = iso => new Date(iso);
  const rows = dayRows(now, 3, {
    signUps: [at("2026-12-06T16:30:00Z"), at("2026-12-05T02:00:00Z")],
    signIns: [{ userId: "a", at: at("2026-12-06T16:10:00Z") }, { userId: "a", at: at("2026-12-06T17:00:00Z") }, { userId: "b", at: at("2026-12-06T17:05:00Z") }, { userId: "a", at: at("2026-12-06T03:00:00Z") }],
    started: [at("2026-12-06T03:00:00Z"), at("2026-12-06T04:00:00Z")],
    finished: [at("2026-12-06T05:00:00Z")],
    aiActions: [at("2026-12-04T17:00:00Z")],
    payments: [at("2026-11-30T00:00:00Z")],
  });
  assert.deepEqual(rows, [
    { day: "2026-12-07", signUps: 1, signedIn: 2, started: 0, finished: 0, aiActions: 0, payments: 0 },
    { day: "2026-12-06", signUps: 0, signedIn: 1, started: 2, finished: 1, aiActions: 0, payments: 0 },
    { day: "2026-12-05", signUps: 1, signedIn: 0, started: 0, finished: 0, aiActions: 1, payments: 0 },
  ]);
});

test("the report is an admin tab that follows the real / test data switch and reads no page tracking", () => {
  const ui = text("../src/modules/admin/ui.tsx"), page = text("../src/app/admin/page.tsx"), data = text("../src/modules/admin/usage.ts");
  assert.match(ui, /\["usage", "Хэрэглээ"\]/);
  assert.match(page, /scopedTabs:readonly AdminTab\[\]=\[[^\]]*"usage"/);
  assert.match(page, /tab==="usage"/);
  assert.match(data, /adminUserScope|userFilter/);
  // No cookie, no script on student pages, nothing sent to another service.
  assert.doesNotMatch(data, /fetch\(|cookies\(|headers\(/);
});
