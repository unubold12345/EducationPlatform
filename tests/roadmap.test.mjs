import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { AI_ACTIONS } from "../src/modules/credits/pricing.ts";
import { workspaceTab } from "../src/modules/workspace/paths.ts";

const text = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");

test("the roadmap page, its planner and the daily streak are removed", () => {
  assert.equal(existsSync(new URL("../src/app/workspace/roadmap", import.meta.url)), false, "no roadmap page");
  assert.equal(existsSync(new URL("../src/app/api/workspace/roadmap", import.meta.url)), false, "no roadmap route");
  // Owner request 2026-12-02: the unused planner and its credit action are gone too; the StudyPlan and StudyDay tables stay.
  assert.equal(existsSync(new URL("../src/modules/roadmap", import.meta.url)), false, "no roadmap planner");
  assert.equal(Object.hasOwn(AI_ACTIONS, "roadmap"), false, "no roadmap credit action");
  // Owner request 2026-11-14: no streak route, rail row or Home card.
  assert.equal(existsSync(new URL("../src/app/api/workspace/streak", import.meta.url)), false, "no streak route");
  assert.doesNotMatch(text("src/modules/workspace/shell.tsx"), /Streak/);
  assert.doesNotMatch(text("src/app/workspace/page.tsx"), /Streak/);
  assert.equal(workspaceTab("/workspace/roadmap"), null);
  assert.doesNotMatch(text("src/lib/return-path.ts"), /\/workspace\/roadmap/);
  assert.match(text("prisma/schema.prisma"), /model StudyPlan \{/, "the table stays");
});
