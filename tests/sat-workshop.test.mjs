import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { SAT_WORKSHOPS, needTable, routeCut, sectionTotal, splitTarget } from "../src/modules/sat-workshop/catalog.ts";
import { LESSON_BOOK_IDS, checkItem, findTopic, freeTopic, lessonBook, lockedTopic, numberValue, publicTopic } from "../src/modules/sat-workshop/lessons.ts";
import { math as skillSets } from "../src/modules/sat-workshop/practice-math.ts";
import { satSectionScore } from "../src/modules/pro-perks/scores.ts";
import { findAnyPlan, findSubscriptionPlan, planWorkshopFor } from "../src/modules/subscriptions/plans.ts";
import { WORKSHOP_EXAMS } from "../src/modules/language-decks/catalog.ts";
import { inWorkspace, workspaceTab } from "../src/modules/workspace/paths.ts";

const text = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");

test("the SAT tab has at least six workshops, each a page under the Workshop tab (owner request 2026-11-20)", () => {
  assert.ok(SAT_WORKSHOPS.length >= 6);
  assert.equal(new Set(SAT_WORKSHOPS.map(workshop => workshop.id)).size, SAT_WORKSHOPS.length);
  for (const workshop of SAT_WORKSHOPS) {
    // Time management is the shared trainer of every exam since 2026-11-24 (/labs/pace/sat); /labs/sat-pace redirects there.
    assert.equal(workshop.href, workshop.id === "pace" ? "/labs/pace/sat" : "/labs/sat-" + workshop.id);
    assert.ok(existsSync(new URL(`../src/app${workshop.id === "pace" ? "/labs/pace/[exam]" : workshop.href}/page.tsx`, import.meta.url)), workshop.href);
    assert.ok(inWorkspace(workshop.href) && workspaceTab(workshop.href) === "workshop", workshop.href);
  }
  assert.ok(WORKSHOP_EXAMS.some(exam => exam.id === "sat"));
  const page = text("src/app/workspace/workshop/page.tsx");
  assert.match(page, /if \(exam === "sat"\)/);
  assert.match(page, /SAT_WORKSHOPS\.map\(workshop =>/);
  // The dashboard's SAT goal links to the tab; sign-in returns to the exact SAT pages only.
  assert.match(text("src/modules/dashboard/exams.ts"), /hub: "\/exams\/sat", workshop: "\/workspace\/workshop\?exam=sat"/);
  assert.match(text("src/lib/return-path.ts"), /\^\\\/labs\\\/sat-\(rw\|math\|grammar\|expression\|desmos\|pace\|score\)\$/);
});

test("SAT Basic and Pro open the SAT workshops; the retired SAT plan keeps its old rule", () => {
  for (const program of ["sat_basic", "sat_pro"]) {
    const plan = findSubscriptionPlan(program);
    assert.ok(planWorkshopFor(plan, "sat"), program);
    assert.ok(!planWorkshopFor(plan, "ielts"), program);
    assert.ok(plan.features.some(feature => feature.startsWith("SAT workshop")), program);
  }
  assert.ok(!planWorkshopFor(findAnyPlan("sat"), "sat"));
  assert.ok(planWorkshopFor(findAnyPlan("english_pro"), "sat"));
});

test("every lesson item is well formed: four distinct options and one key, or a number key that parses", () => {
  let items = 0;
  for (const id of LESSON_BOOK_IDS) {
    const book = lessonBook(id);
    assert.ok(book.topics.length >= 3, id);
    assert.equal(new Set(book.topics.map(topic => topic.id)).size, book.topics.length, id);
    const keys = [];
    for (const topic of book.topics) {
      assert.ok(topic.items.length >= 4 && topic.points.length >= 3 && topic.tip, topic.id);
      assert.equal(new Set(topic.items.map(item => item.id)).size, topic.items.length, topic.id);
      for (const item of topic.items) {
        items++;
        assert.ok(item.prompt && item.why.length > 20, item.id);
        if (item.kind === "choice") {
          assert.equal(item.options.length, 4, item.id);
          assert.equal(new Set(item.options).size, 4, item.id);
          assert.ok(Number.isInteger(item.answer) && item.answer >= 0 && item.answer < 4, item.id);
          keys.push(item.answer);
        } else {
          assert.ok(item.answers.length && item.answers.every(answer => Number.isFinite(numberValue(answer))), item.id);
        }
      }
      // Polite register (2026-11-20 wording rule): no -аарай / -ээрэй instructions.
      assert.doesNotMatch(JSON.stringify(topic), /(аарай|ээрэй|оорой|өөрэй)\b/u, topic.id);
    }
    // Keys are spread over the positions, not always the same letter.
    assert.ok(new Set(keys).size >= 3, id);
  }
  assert.ok(items >= 60, "items " + items);
});

test("a page gets a topic without keys; the checker grades one item, fractions and a Unicode minus included", () => {
  const found = findTopic("desmos", "parabolas");
  assert.ok(found && found.index === 1);
  const open = publicTopic(found.topic);
  assert.doesNotMatch(JSON.stringify(open), /"(answer|answers|why)"/);
  assert.equal(open.items.length, found.topic.items.length);
  assert.doesNotMatch(JSON.stringify(lockedTopic(found.topic)), /"(points|items|answer|why)"/);
  assert.equal(checkItem(found.topic, "q4", "-3/2").correct, true);
  assert.equal(checkItem(found.topic, "q4", "−1.5").correct, true);
  assert.equal(checkItem(found.topic, "q4", "1.5").correct, false);
  assert.equal(checkItem(found.topic, "q4", "abc").correct, false);
  assert.equal(checkItem(found.topic, "nope", "1"), null);
  assert.equal(checkItem(found.topic, "q1", 7), null);
  assert.equal(checkItem(found.topic, "q1", "7".repeat(201)), null);
  const transitions = findTopic("expression", "contrast");
  assert.equal(checkItem(transitions.topic, "t1", "Nevertheless,").correct, true);
  assert.deepEqual(checkItem(transitions.topic, "t1", "Therefore,"), { correct: false, answer: "Nevertheless,", why: transitions.topic.items[0].why });
  assert.equal(findTopic("expression", "toString"), undefined);
  assert.equal(findTopic("constructor", "contrast"), undefined);
  // The SAT-only grammar book moved into the English grammar handbook on 2026-11-21 (/labs/sat-grammar shows it).
  assert.equal(findTopic("grammar", "boundaries"), undefined);
  assert.ok(freeTopic(0) && !freeTopic(1));
  assert.deepEqual([numberValue("0.5"), numberValue(".5"), numberValue("1/0"), numberValue("2/4")].map(value => Number.isNaN(value) ? "NaN" : value), [0.5, 0.5, "NaN", 0.5]);
});

test("the lesson check is the server's: same origin, signed in, the plan after the first topic, open during a timed sitting", () => {
  const route = text("src/app/api/labs/sat-lessons/route.ts");
  assert.ok(route.indexOf("checkOrigin(request)") < route.indexOf("apiUser(request)"));
  assert.match(route, /readJson\(request, 1024\)/);
  const service = text("src/modules/sat-workshop/service.ts");
  const check = service.slice(service.indexOf("export async function checkLessonItem"), service.indexOf("// ---------- Pacing"));
  assert.ok(check.indexOf("freeTopic(found.index)") < check.indexOf("checkItem("), "access before grading");
  assert.doesNotMatch(service, /activeTimedSitting|TimedSittingOpen/, "the lessons stay open during a timed sitting (owner 2026-12-15)");
  assert.match(check, /!freeTopic\(found\.index\) && !await hasSatWorkshop\(userId\)/);
  // The page sends rules and questions of open topics only, and keys never: no client file imports the key file.
  const page = text("src/modules/sat-workshop/lesson-page.tsx");
  assert.match(page, /shown = open \? publicTopic\(chosen\) : null/);
  assert.match(page, /<LessonRunner [^>]*items=\{shown\.items\}/);
  // The R&W and Math labs' module page (test cards since 2026-12-01) does the same.
  const testPage = text("src/modules/sat-workshop/test-page.tsx");
  assert.match(testPage, /shown = open \? publicTopic\(chosen\) : null/);
  assert.match(testPage, /<LessonRunner [^>]*items=\{shown\.items\}/);
  // The shared study pieces (2026-11-21) count as SAT client files too.
  const files = [...readdirSync(new URL("../src/modules/sat-workshop/", import.meta.url)).filter(name => name.includes(".")).map(name => "src/modules/sat-workshop/" + name), "src/components/lesson-runner.tsx"];
  for (const file of files) {
    const source = text(file);
    if (!source.startsWith('"use client"')) continue;
    // Type-only imports are erased; a value import of lessons.ts would bundle lessons-data.ts (the keys) into the browser.
    assert.doesNotMatch(source.replace(/import type [^;]+;/g, ""), /from "\.\/(service|lessons-data|lessons|lesson-page|test-page)"/, file);
  }
});

test("the old SAT pacing address sends students to the shared trainer (owner request 2026-11-24)", () => {
  assert.match(text("src/app/labs/sat-pace/page.tsx"), /redirect\("\/labs\/pace\/sat"\)/);
  assert.ok(!existsSync(new URL("../src/app/api/labs/sat-pace/route.ts", import.meta.url)));
  assert.ok(!existsSync(new URL("../src/modules/sat-workshop/pace.tsx", import.meta.url)));
});

test("the score planner reads the progress page's curve: Module 1 cut, right answers per route, a capped easier route", () => {
  assert.deepEqual([routeCut("rw"), routeCut("math"), sectionTotal("rw"), sectionTotal("math")], [18, 15, 54, 44]);
  // The engine routes Module 2 with the same 65% rule.
  assert.match(text("src/modules/exams/engine.ts"), /Math\.ceil\(scored\.length\*0\.65\)/);
  for (const section of ["rw", "math"]) {
    const table = needTable(section, satSectionScore);
    let last = -1;
    for (let score = 200; score <= 800; score += 10) {
      const need = table[score];
      assert.ok(need.higher !== null && need.higher >= last, section + " " + score);
      last = need.higher;
      assert.ok(satSectionScore(need.higher, sectionTotal(section), "higher") >= score);
      if (need.higher > 0) assert.ok(satSectionScore(need.higher - 1, sectionTotal(section), "higher") < score, "the fewest");
      if (need.lower !== null) assert.ok(need.lower >= need.higher);
    }
    // The easier route stops at 650 (200 + 600 × 0.75).
    assert.notEqual(table[650].lower, null);
    assert.equal(table[660].lower, null);
    assert.equal(table[800].higher, sectionTotal(section));
  }
  for (const [total, lean, expected] of [[1200, 0, { rw: 600, math: 600 }], [1200, 2, { rw: 560, math: 640 }], [1600, 2, { rw: 800, math: 800 }], [400, -2, { rw: 200, math: 200 }], [1555, 0, { rw: 780, math: 780 }]]) {
    assert.deepEqual(splitTarget(total, lean), expected, total + " " + lean);
  }
});

test("the R&W and Math labs hold the practice tests only: balanced keys, tables without keys (owner requests 2026-11-20, 2026-12-01)", () => {
  // Original look-alikes of the 2023+ Digital SAT practice tests (College Board's own tests are not copied). The sets by
  // question type or skill left the labs on 2026-12-01 (owner: "just show sat's rw and math example tests like ielts and
  // toefl", then "remove those too"); practice-rw.ts and practice-math.ts stay in the repo, unused.
  const tests = [1, 2, 3].flatMap(test => ["m1", "easy", "hard"].map(route => `t${test}-${route}`));
  assert.deepEqual(lessonBook("rw").topics.map(topic => topic.id), tests);
  assert.deepEqual(lessonBook("math").topics.map(topic => topic.id), tests);
  const count = id => lessonBook(id).topics.reduce((sum, topic) => sum + topic.items.length, 0);
  // The Workshop tiles name the counts.
  assert.match(SAT_WORKSHOPS.find(workshop => workshop.id === "rw").tag, new RegExp(`· 3 тест · ${count("rw")} дасгал$`));
  assert.match(SAT_WORKSHOPS.find(workshop => workshop.id === "math").tag, new RegExp(`· 3 тест · ${count("math")} дасгал$`));
  for (const id of ["rw", "math"]) {
    const keys = lessonBook(id).topics.flatMap(topic => topic.items.filter(item => item.kind === "choice").map(item => item.answer));
    for (const position of [0, 1, 2, 3]) {
      const share = keys.filter(key => key === position).length / keys.length;
      assert.ok(share >= 0.15 && share <= 0.4, `${id} key ${"ABCD"[position]} ${share}`);
    }
    for (const topic of lessonBook(id).topics) for (const item of topic.items) {
      // Every accepted spelling of a number answer is the same value (or its 4-digit rounding).
      if (item.kind === "number") assert.ok(item.answers.every(answer => Math.abs(numberValue(answer) - numberValue(item.answers[0])) < 1e-3), item.id);
      if (item.table) assert.ok(item.table.rows.every(row => row.length === item.table.head.length), item.id);
    }
  }
  // Blanks in the R&W passages are written as on the test.
  for (const topic of lessonBook("rw").topics) for (const item of topic.items) assert.doesNotMatch(item.passage ?? "", /___ [:;,.]/, item.id);
  // A table reaches the page; the key and the explanation do not (the retired skill sets hold the only tables).
  const data = skillSets.topics.find(topic => topic.id === "data");
  const shown = publicTopic(data).items.find(item => item.id === "t2");
  assert.deepEqual(shown.table.rows.at(-1), ["Total", "108", "92", "200"]);
  assert.ok(!("answers" in shown) && !("why" in shown));
  assert.equal(checkItem(data, "t2", "0.4348").correct, true);
  assert.equal(checkItem(data, "t2", "10/23").correct, true);
  assert.equal(checkItem(data, "t2", "0.43").correct, false);
  assert.equal(findTopic("math", "data"), undefined);
  // Both lab pages are test-card pages with the mocks' modules below; Math has the Desmos calculator beside a question.
  const rwPage = text("src/app/labs/sat-rw/page.tsx"), mathPage = text("src/app/labs/sat-math/page.tsx");
  assert.match(rwPage, /<SatTestsPage book="rw"[\s\S]*labMocks\(session\?\.user\.id, "sat", "rw"\)/);
  assert.match(mathPage, /<SatTestsPage book="math"[\s\S]*tool=\{<DesmosPanel \/>\}[\s\S]*labMocks\(session\?\.user\.id, "sat", "math"\)/);
  // No topic path and no rules tab on these pages.
  assert.doesNotMatch(text("src/modules/sat-workshop/test-page.tsx"), /BookPath|BookTabs|RuleCards/);
});

test("three practice tests in each lab: Module 1 and both Module 2 routes, in the official order (owner request 2026-11-21, \"3x147\")", () => {
  // Original look-alikes written by hand (no AI API), mirroring the 2023+ Digital SAT practice tests: 3 × (81 R&W + 66 Math).
  const modules = id => lessonBook(id).topics.filter(topic => /^t\d-/.test(topic.id));
  const rw = modules("rw"), math = modules("math");
  assert.equal(rw.length + math.length, 18);
  assert.equal([...rw, ...math].reduce((sum, topic) => sum + topic.items.length, 0), 3 * 147);
  for (const [book, list, size] of [["rw", rw, 27], ["math", math, 22]]) {
    for (const topic of list) {
      const test = topic.id[1];
      assert.equal(topic.group, `Дасгал тест ${test}`);
      assert.equal(topic.items.length, size, topic.id);
      assert.deepEqual(topic.items.map(item => item.id), topic.items.map((_, index) => "q" + (index + 1)));
      const choices = topic.items.filter(item => item.kind === "choice");
      for (const position of [0, 1, 2, 3]) assert.ok(choices.filter(item => item.answer === position).length / choices.length >= 0.15, `${book} ${topic.id} key ${"ABCD"[position]}`);
      for (const item of choices) assert.equal(new Set(item.options).size, 4, item.id);
    }
    // Practice Test 1's Module 1 is the free module.
    assert.equal(lessonBook(book).topics.length, 9);
    assert.ok(freeTopic(lessonBook(book).topics.findIndex(topic => topic.id === "t1-m1")));
  }
  // R&W modules follow the test's order: Words in Context first, then the other Craft and Structure and Information and
  // Ideas questions, Standard English Conventions as items 15–21, transitions 22–24 and notes 25–27; all choice items.
  for (const topic of rw) {
    assert.ok(topic.items.every(item => item.kind === "choice"), topic.id);
    assert.ok(topic.items.slice(0, 4).every(item => item.prompt.includes("logical and precise word")), topic.id);
    assert.ok(topic.items.slice(14, 21).every(item => item.prompt.includes("conventions of Standard English")), topic.id);
    assert.ok(topic.items.slice(21, 24).every(item => item.prompt.includes("logical transition")), topic.id);
    assert.ok(topic.items.slice(24).every(item => item.prompt.includes("relevant information from the notes")), topic.id);
    assert.ok(topic.items.slice(4, 14).every(item => !/conventions|transition|notes/.test(item.prompt)), topic.id);
  }
  // Math modules have about a quarter student-produced responses, as on the test.
  for (const topic of math) {
    const typed = topic.items.filter(item => item.kind === "number").length;
    assert.ok(typed >= 5 && typed <= 8, `${topic.id} ${typed}`);
  }
});

test("R&W and Expression option lengths do not give the key away, per module and set group (2026-11-30)", () => {
  // The mocks' rule (tests/additional-exams.test.mjs): always picking "the k-th longest option" (ties split) scores 25%
  // by chance. Before 2026-11-30 "the longest" scored 44–75% in every group and 139 keys were over 1.15 times as long as
  // any wrong choice.
  const odds = item => {
    const lengths = item.options.map(option => option.length), key = lengths[item.answer];
    const below = lengths.filter(length => length < key).length, ties = lengths.filter(length => length === key).length;
    return [0, 1, 2, 3].map(rank => rank >= below && rank < below + ties ? 1 / ties : 0);
  };
  const groups = [
    ...lessonBook("rw").topics.map(topic => [topic.id, [topic]]),
    ["expression", lessonBook("expression").topics],
  ];
  for (const [label, topics] of groups) {
    const items = topics.flatMap(topic => topic.items.filter(item => item.kind === "choice"));
    for (const item of items) {
      const key = item.options[item.answer].length, longest = Math.max(...item.options.filter((_, index) => index !== item.answer).map(option => option.length));
      assert.ok(key <= 1.15 * longest, `${label} ${item.id}: key ${key} characters, longest wrong choice ${longest}`);
    }
    const score = items.map(odds).reduce((sum, row) => sum.map((value, rank) => value + row[rank]));
    assert.ok(Math.max(...score) <= 0.4 * items.length, `${label}, shortest to longest: ${score.map(value => Math.round(100 * value / items.length) + "%").join(" ")}`);
  }
});
