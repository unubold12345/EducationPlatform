import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { GRAMMAR_GROUPS, GRAMMAR_TOPICS } from "../src/modules/english-grammar/taxonomy.ts";
import { HANDBOOK, HANDBOOK_BOOK, HANDBOOK_ITEMS, findHandbookTopic, freeHandbookTopic } from "../src/modules/english-grammar/handbook.ts";
import { grammarTopicOf } from "../src/modules/english-grammar/classify.ts";
import { isHandbookExam, usedIn } from "../src/modules/english-grammar/handbook-shared.ts";
import { checkItem, publicTopic, LESSON_BOOK_IDS } from "../src/modules/sat-workshop/lessons.ts";
import { SAT_WORKSHOPS } from "../src/modules/sat-workshop/catalog.ts";
import { workshopPages } from "../src/modules/eesh-workshop/pages.ts";
import { inWorkspace, workspaceTab } from "../src/modules/workspace/paths.ts";

// The English grammar handbook (owner request 2026-11-21: "PUT ALL POSSIBLE GRAMMAR OF ENGLISH. And show which grammars can be
// used in the exam. Then students can work with mock exercises with same grammar used exercises in mocks.").
const text = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const PAGES = ["/labs/grammar", "/labs/sat-grammar", "/labs/eesh/english/grammar"];

test("the map covers English grammar A1–C1 in 17 groups, every topic with content in the taxonomy's order", () => {
  assert.equal(GRAMMAR_GROUPS.length, 17);
  assert.ok(GRAMMAR_TOPICS.length >= 90, `${GRAMMAR_TOPICS.length} topics`);
  assert.equal(new Set(GRAMMAR_TOPICS.map(topic => topic.id)).size, GRAMMAR_TOPICS.length);
  for (const group of GRAMMAR_GROUPS) assert.ok(GRAMMAR_TOPICS.some(topic => topic.group === group.id), group.id);
  for (const level of ["A1", "A2", "B1", "B2", "C1"]) assert.ok(GRAMMAR_TOPICS.some(topic => topic.level === level), level);
  assert.deepEqual(HANDBOOK.map(topic => topic.id), GRAMMAR_TOPICS.map(topic => topic.id));
  assert.equal(HANDBOOK_ITEMS, HANDBOOK.reduce((sum, topic) => sum + topic.items.length, 0));
  // IELTS has no grammar questions: the map marks where a topic earns Writing and Speaking marks instead.
  for (const use of ["task1", "task2", "speaking"]) assert.ok(GRAMMAR_TOPICS.some(topic => topic.ielts?.includes(use)), use);
});

test("every topic is well formed: rules with examples, 5–8 items, one key in range, distinct options, keys spread", () => {
  for (const topic of HANDBOOK) {
    const where = topic.id;
    assert.ok(topic.summary.length >= 20 && topic.tip.length >= 20, where);
    assert.ok(topic.points.length >= 3 && topic.points.length <= 6, where);
    for (const point of topic.points) assert.ok(point.rule && (point.good || point.bad), where);
    if (topic.forms) assert.ok(topic.forms.rows.every(row => row.length === topic.forms.head.length), where + " forms");
    assert.ok(topic.items.length >= 5 && topic.items.length <= 8, `${where}: ${topic.items.length} items`);
    assert.equal(new Set(topic.items.map(item => item.id)).size, topic.items.length, where);
    const count = {};
    for (const item of topic.items) {
      const at = `${where}/${item.id}`;
      assert.equal(item.kind, "choice", at);
      assert.ok([4, 5].includes(item.options.length), at);
      assert.equal(new Set(item.options.map(option => option.trim().toLowerCase())).size, item.options.length, at + " options repeat");
      assert.ok(Number.isInteger(item.answer) && item.answer >= 0 && item.answer < item.options.length, at);
      assert.ok(item.why.length >= 30 && item.why.length <= 420, at + " why");
      // The checked view shows the options without letters, so an explanation never names one.
      assert.doesNotMatch(item.why, /\([A-E]\)|\b(option|choice)\s+[A-E]\b/i, at);
      count[item.answer] = (count[item.answer] ?? 0) + 1;
    }
    const max = Math.ceil(topic.items.length / 4) + 1;
    for (const [key, n] of Object.entries(count)) assert.ok(n <= max, `${where}: key ${key} used ${n} times`);
  }
});

test("pages get rules and questions only; the check finds a handbook topic and grades it", () => {
  const topic = HANDBOOK[1], item = topic.items[0];
  const shown = JSON.stringify(publicTopic(topic));
  assert.ok(!shown.includes('"answer"') && !shown.includes('"why"'));
  assert.equal(findHandbookTopic(topic.id).index, 1);
  assert.equal(findHandbookTopic("toString"), undefined);
  assert.equal(findHandbookTopic(undefined), undefined);
  assert.equal(checkItem(topic, item.id, item.options[item.answer]).correct, true);
  assert.equal(checkItem(topic, item.id, item.options[(item.answer + 1) % item.options.length]).correct, false);
  // The first topic of each group is open to everyone; one per group.
  assert.equal(HANDBOOK.filter(entry => freeHandbookTopic(entry.id)).length, GRAMMAR_GROUPS.length);
  for (const group of GRAMMAR_GROUPS) assert.ok(freeHandbookTopic(GRAMMAR_TOPICS.find(entry => entry.group === group.id).id), group.id);
  assert.equal(HANDBOOK_BOOK, "grammar");
  assert.ok(isHandbookExam("ielts") && isHandbookExam("eesh") && !isHandbookExam("jlpt"));
  assert.ok(usedIn({ mocks: { eesh: 2, sat: 0, toefl: 0 }, ielts: [] }, "eesh") && !usedIn({ mocks: { eesh: 2, sat: 0, toefl: 0 }, ielts: [] }, "sat"));
  assert.ok(usedIn({ mocks: { eesh: 0, sat: 0, toefl: 0 }, ielts: ["task2"] }, "ielts"));
});

test("the mocks' questions are tagged by their own text: ЭЕШ, SAT and TOEFL samples", () => {
  const q = fields => ({ source: "eesh", domain: "", prompt: "", passage: "", context: "", options: [], answers: [], answerDisplay: "", explanation: "", groupInstructions: "", build: "", gap: "", ...fields });
  const known = new Set(GRAMMAR_TOPICS.map(topic => topic.id));
  const eesh = grammarTopicOf(q({ domain: "Дүрэм, хэл зүй", prompt: "If I ___ you, I would apologise.", options: ["am", "were", "be", "being", "been"], answers: ["were"], answerDisplay: "were",
    explanation: "Одоогийн бодит бус нөхцөл (second conditional): If + past simple, would + verb." }));
  assert.ok(eesh && known.has(eesh) && /conditional/.test(eesh), String(eesh));
  const sat = grammarTopicOf(q({ source: "sat", domain: "Standard English Conventions", prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: ["coast; it", "coast, it", "coast it", "coast, and, it"], answers: ["coast; it"], answerDisplay: "coast; it",
    explanation: "Two independent clauses need a semicolon or a period; a comma alone creates a comma splice." }));
  assert.ok(sat && known.has(sat), String(sat));
  // Not grammar: a vocabulary question stays untagged.
  assert.equal(grammarTopicOf(q({ domain: "Үгийн сан", prompt: "Choose the synonym of 'huge'.", options: ["tiny", "enormous", "quiet", "late", "early"], answers: ["enormous"], answerDisplay: "enormous", explanation: "huge = маш том." })), null);
});

test("access is the server's: same origin, signed in, an English plan after each group's first topic, no timed sitting", () => {
  const route = text("src/app/api/labs/grammar-lessons/route.ts");
  assert.ok(route.indexOf("checkOrigin(request)") < route.indexOf("apiUser(request)"));
  assert.match(route, /readJson\(request, 1024\)/);
  const service = text("src/modules/english-grammar/service.ts");
  const check = service.slice(service.indexOf("export async function checkHandbookItem"));
  assert.match(check, /input\.book === HANDBOOK_BOOK/);
  assert.ok(check.indexOf("topicOpen(await handbookScope(userId), found.topic.id, \"eesh\")") < check.indexOf("checkItem("), "plan before grading");
  assert.ok(check.indexOf("grammarSitting(userId)") < check.indexOf("checkItem("), "sitting before grading");
  assert.match(service, /startsAt: \{ lte: now \}, endsAt: \{ gt: now \}/);
  // The ЭЕШ plan opens only the topics the ЭЕШ papers use (owner 2026-12-04); an IELTS, TOEFL or SAT plan opens them all.
  assert.match(service, /return plans\.some\(plan => planCovers\(plan, "entrance"\)\) \? "eesh" : null;/);
  assert.match(service, /freeHandbookTopic\(topic\) \|\| scope === "all" \|\| \(scope === "eesh" && page === "eesh" && mockCounts\(topic\)\.eesh > 0\)/);
  // The page passes its own exam, so the ЭЕШ plan opens nothing extra on the IELTS, TOEFL, SAT or unfiltered pages.
  assert.match(text("src/modules/english-grammar/handbook-page.tsx"), /open: topicOpen\(scope, topic\.id, exam\)/);
  // A mock question opens only with that mock's own practice access, checked again for every question.
  const question = service.slice(service.indexOf("export async function topicMockQuestion"));
  assert.ok(question.indexOf("topicHasRef(") < question.indexOf("requirePractice("), "the question must be on the topic");
  const mockRoute = text("src/app/api/labs/grammar-mock/route.ts");
  assert.match(mockRoute, /apiUser\(request\)/);
  // No client file imports the content (the keys), the mock index or the service as values.
  for (const dir of ["src/modules/english-grammar/", "src/components/"]) {
    for (const file of readdirSync(new URL("../" + dir, import.meta.url)).filter(name => /\.tsx?$/.test(name))) {
      const source = text(dir + file);
      if (!source.startsWith('"use client"')) continue;
      assert.doesNotMatch(source.replace(/import type [^;]+;/g, ""), /english-grammar\/(handbook|mock-index|service)["/]|from "\.\/(handbook|mock-index|service)(\.ts)?"/, dir + file);
    }
  }
});

test("the handbook pages sit in the Workshop tab, return after sign-in, and replace the old grammar books", () => {
  for (const href of PAGES) assert.ok(inWorkspace(href) && workspaceTab(href) === "workshop", href);
  // Sign-in returns to the same topic (the login link always carries ?topic=); the rule is an exact pattern in return-path.ts.
  const returns = text("src/lib/return-path.ts");
  const rule = new RegExp(returns.match(/if \(\/(\^\\\/labs\\\/\(grammar\|[^\n]+?\$)\/\.test\(value\)\)/)[1]);
  for (const href of ["/labs/grammar?topic=passive-forms&exam=ielts", "/labs/sat-grammar?topic=modifiers", "/labs/eesh/english/grammar?topic=articles"]) assert.match(href, rule, href);
  for (const href of ["/labs/grammar?topic=../admin", "/labs/eesh/math/grammar?topic=articles", "//evil.example/labs/grammar"]) assert.doesNotMatch(href, rule, href);
  assert.match(text("src/app/labs/ielts-grammar/page.tsx"), /redirect\(/);
  assert.match(text("src/app/labs/toefl-grammar/page.tsx"), /redirect\(/);
  const workshop = text("src/app/workspace/workshop/page.tsx");
  assert.match(workshop, /href=\{`\/labs\/grammar\?exam=\$\{exam\}`\}/);
  assert.match(workshop, /grammarTile\("ielts"/);
  assert.match(workshop, /grammarTile\("toefl"/);
  assert.match(text("src/app/labs/sat-grammar/page.tsx"), /loadHandbook\(\{ topic: .*exam: "sat"/);
  assert.match(text("src/app/labs/eesh/[subject]/grammar/page.tsx"), /loadHandbook\(\{ topic: .*exam: "eesh"/);
  // The SAT-only grammar book moved into the handbook.
  assert.ok(!LESSON_BOOK_IDS.includes("grammar"));
  assert.equal(SAT_WORKSHOPS.find(workshop => workshop.id === "grammar").href, "/labs/sat-grammar");
  // ЭЕШ: English only, after the reading page; other subjects have none.
  assert.deepEqual(workshopPages("english").slice(0, 2).map(page => page.id), ["reading", "grammar"]);
  for (const subject of ["math", "physics", "chemistry", "biology"]) assert.ok(!workshopPages(subject).some(page => page.id === "grammar"), subject);
});
