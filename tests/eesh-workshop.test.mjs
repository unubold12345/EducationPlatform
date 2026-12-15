import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { EESH_DRILL_SIZE, SHARED_ENGLISH_DOMAINS, domainTrends, drillChoices, drillEligible, drillFilter, drillHref, drillValue, eeshProgress, formatRuns, pickDrill, topicsOf, weakest } from "../src/modules/eesh-workshop/contracts.ts";
import { eeshInsights, eeshSubjects, eeshTopicIndex } from "../src/modules/eesh-workshop/insights.ts";
import { eeshForecast } from "../src/modules/eesh-workshop/forecast.ts";
import { WORKSHOP_EXAMS } from "../src/modules/language-decks/catalog.ts";
import { inWorkspace, workspaceTab } from "../src/modules/workspace/paths.ts";
import { mocksFor } from "../src/modules/exams/entrance/catalog.ts";
import { findExam } from "../src/modules/exams/definitions.ts";
import { mockPractice } from "../src/modules/exam-practice/form.ts";
import katex from "katex";
import { READING_DOMAINS, READING_TIPS, TASK_SKIP_MAX, paperTasks, pickTask, readSkip, taskCounts, taskFilter, taskItem, taskKey, taskKindFor } from "../src/modules/eesh-workshop/tasks.ts";
import { scorePlan } from "../src/modules/eesh-workshop/plan.ts";
import { ChemError, balance, molarMass, parseFormula, subscripts } from "../src/modules/eesh-workshop/chem.ts";
import { ELEMENTS } from "../src/modules/eesh-workshop/elements.ts";
import { UNIT_TEMPLATES, checkUnit, formatNumber, parseNumber, unitTask } from "../src/modules/eesh-workshop/units.ts";
import { GeneticsError, cross, ratio } from "../src/modules/eesh-workshop/genetics.ts";
import { IDIOMS, PHRASAL_VERBS, WORD_FORMS, spelling } from "../src/modules/eesh-workshop/english-data.ts";
import { EESH_FORMULAS } from "../src/modules/eesh-workshop/formulas-data.ts";
import { workshopPages } from "../src/modules/eesh-workshop/pages.ts";
import { VOCABULARY_LIMITS, readBulkRequest } from "../src/modules/vocabulary/contracts.ts";

const text = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const SUBJECTS = ["math", "physics", "chemistry", "biology", "english"];
// A seeded random source, so the drill's picks are repeatable here.
const seeded = seed => () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const practiceOf = slug => mockPractice(findExam(slug)).form.questions;

test("the ЭЕШ insights are built from the current papers and packs", () => {
  const run = spawnSync(process.execPath, ["scripts/build/build-eesh-insights.mjs", "--check"], { encoding: "utf8" });
  assert.equal(run.status, 0, run.stderr || run.stdout);
});

test("the insights, topic index and forecast carry no question text or answers", () => {
  for (const path of ["src/modules/eesh-workshop/insights.json", "src/modules/eesh-workshop/topic-index.json", "src/modules/eesh-workshop/forecast.json"]) {
    const raw = text(path);
    assert.doesNotMatch(raw, /"(prompt|options|answers?|answerDisplay|explanation|passage)"/);
    for (const subject of SUBJECTS) {
      const paper = findExam(mocksFor(subject)[0].slug);
      for (const question of paper.stages[0].questions.slice(0, 5)) if (question.prompt.length > 24) assert.equal(raw.includes(question.prompt), false, path + " holds a prompt");
    }
  }
  // The client drill gets only names and counts; the insights and service stay on the server.
  assert.doesNotMatch(text("src/modules/eesh-workshop/drill.tsx"), /insights|service|topic-index/);
});

test("each subject's format changes are the ones the papers show", () => {
  const runs = subject => formatRuns(eeshInsights(subject));
  // Mathematics: one format since 2015; 2020 has no paper.
  assert.deepEqual(runs("math").map(run => [run.from, run.to, run.missing, run.format.part1.count, run.format.part2.points]), [[2015, 2026, [2020], 36, 28]]);
  // Physics: 80 + 20 until 2016, 76 + 24 from 2017.
  assert.deepEqual(runs("physics").map(run => [run.from, run.to, run.format.part1.points, run.format.part2.points]), [[2015, 2016, 80, 20], [2017, 2026, 76, 24]]);
  assert.deepEqual(runs("physics")[1].notes, ["I хэсгийн оноо 80 → 76", "II хэсгийн оноо 20 → 24"]);
  // Biology: 46 choice items in 2026, 50 before.
  assert.deepEqual(runs("biology").map(run => [run.from, run.to, run.format.part1.count]), [[2020, 2025, 50], [2026, 2026, 46]]);
  // English: listening (12 points) only in 2018–2019.
  const english = runs("english");
  assert.equal(english[0].format.listening, 12);
  assert.ok(english.find(run => run.from === 2020).notes.includes("Хасагдсан: Сонсож ойлгох"));
  for (const insights of eeshSubjects()) for (const format of insights.formats) {
    assert.equal(format.part1.points + format.part2.points + format.listening, format.points, `${insights.subject} ${format.year}`);
  }
});

test("topic points by year add up to the paper, and the trends compare the first and last three years", () => {
  for (const insights of eeshSubjects()) {
    for (const year of insights.years) assert.equal(Math.round(insights.domains.reduce((sum, domain) => sum + domain.points[String(year)], 0)), 100, `${insights.subject} ${year}`);
    const trend = domainTrends(insights)[0], domain = insights.domains.find(item => item.name === trend.name);
    assert.equal(trend.delta, Math.round((domain.late - domain.early) * 10) / 10);
  }
  const math = eeshInsights("math").domains.find(domain => domain.name === "Тригонометр");
  assert.ok(math.late > math.early, "Trigonometry grew in the mathematics papers");
  // Physics follows each year's own paper (2026-11-20), so its topics are counted by year like the other subjects.
  assert.ok(eeshInsights("physics").topics.some(topic => topic.years.length > 0 && topic.years.length < eeshInsights("physics").years.length));
});

test("every recurring topic is named, ranked by years on the paper, and has a domain", () => {
  for (const insights of eeshSubjects()) {
    assert.ok(insights.topics.length >= 14, insights.subject);
    for (const topic of insights.topics) {
      assert.ok(topic.label && topic.domain && insights.domains.some(domain => domain.name === topic.domain), `${insights.subject} ${topic.id}`);
      assert.ok(topic.years.every(year => insights.years.includes(year)));
    }
    for (let i = 1; i < insights.topics.length; i++) assert.ok(insights.topics[i - 1].years.length >= insights.topics[i].years.length);
  }
});

test("the topic index names a topic for every Part I question of every paper", () => {
  for (const subject of SUBJECTS) for (const meta of mocksFor(subject)) {
    const topics = topicsOf(eeshTopicIndex, subject, meta.slug, meta.year);
    const paper = findExam(meta.slug);
    const partOne = paper.stages[0].questions.filter(question => subject === "english" || question.groupId === "part-1");
    for (const question of partOne) assert.ok(topics[question.number], `${meta.slug} #${question.number}`);
  }
});

test("the built drill counts match the drill rule on the practice questions", () => {
  for (const insights of eeshSubjects()) {
    const english = insights.subject === "english", byDomain = {}, byTopic = {};
    for (const meta of mocksFor(insights.subject)) {
      const topics = topicsOf(eeshTopicIndex, insights.subject, meta.slug, meta.year);
      for (const question of practiceOf(meta.slug).filter(item => drillEligible(item, english))) {
        byDomain[question.domain] = (byDomain[question.domain] ?? 0) + 1;
        if (topics[question.label]) byTopic[topics[question.label]] = (byTopic[topics[question.label]] ?? 0) + 1;
      }
    }
    for (const domain of insights.domains) assert.equal(domain.drill, byDomain[domain.name] ?? 0, `${insights.subject} ${domain.name}`);
    for (const topic of insights.topics) assert.equal(topic.drill, byTopic[topic.id] ?? 0, `${insights.subject} ${topic.id}`);
    const free = practiceOf(insights.free.slug).filter(item => drillEligible(item, english));
    assert.equal(Object.values(insights.free.domains).reduce((a, b) => a + b, 0), free.length);
  }
});

test("the drill takes only questions that stand alone", () => {
  const english = practiceOf(mocksFor("english").at(-1).slug);
  assert.ok(english.filter(question => SHARED_ENGLISH_DOMAINS.includes(question.domain)).every(question => !drillEligible(question, true)));
  assert.ok(english.filter(question => question.passage || question.context || question.wordBank?.length).every(question => !drillEligible(question, true)));
  const math = practiceOf(mocksFor("math")[0].slug);
  assert.equal(math.filter(question => drillEligible(question, false)).length, 36);
  assert.ok(math.filter(question => question.task).every(question => !drillEligible(question, false)), "Part II tasks stay in the full mock");
});

test("the drill spreads ten questions over the years and skips checked ones", () => {
  const insights = eeshInsights("math"), topic = "logarithm";
  const papers = mocksFor("math").map(meta => ({ slug: meta.slug, year: meta.year, form: meta.form, questions: practiceOf(meta.slug), topics: topicsOf(eeshTopicIndex, "math", meta.slug, meta.year), checked: new Set() }));
  const picks = pickDrill(papers, { topic }, false, EESH_DRILL_SIZE, seeded(7));
  assert.equal(picks.length, EESH_DRILL_SIZE);
  assert.ok(picks.every(item => item.topic === topic && item.options.length && !("answers" in item) && !("explanation" in item)));
  // Never the same item number twice in one year (a year's forms are parallel versions of one item).
  assert.equal(new Set(picks.map(item => item.year + ":" + item.label)).size, picks.length);
  const years = insights.topics.find(item => item.id === topic).years.length;
  assert.ok(new Set(picks.map(item => item.year)).size >= Math.min(years, 8), "one year at a time");
  assert.deepEqual(pickDrill(papers, { topic }, false, EESH_DRILL_SIZE, seeded(7)), picks, "repeatable for one random source");
  // Checked questions do not come back.
  const checked = papers.map(paper => ({ ...paper, checked: new Set(picks.filter(item => item.slug === paper.slug).map(item => item.id)) }));
  const again = pickDrill(checked, { topic }, false, EESH_DRILL_SIZE, seeded(7));
  assert.equal(again.filter(item => picks.some(old => old.slug === item.slug && old.id === item.id)).length, 0);
  // A domain drill can use the free paper, which has no year.
  const free = { slug: insights.free.slug, year: null, form: "Үнэгүй", questions: practiceOf(insights.free.slug), topics: {}, checked: new Set() };
  const domain = Object.keys(insights.free.domains)[0];
  const fromFree = pickDrill([free], { domain }, false, EESH_DRILL_SIZE, seeded(3));
  assert.equal(fromFree.length, Math.min(EESH_DRILL_SIZE, insights.free.domains[domain]));
  assert.ok(fromFree.every(item => item.year === null && item.domain === domain));
  // English keeps the task's directions with the question.
  const english = mocksFor("english").map(meta => ({ slug: meta.slug, year: meta.year, form: meta.form, questions: practiceOf(meta.slug), topics: topicsOf(eeshTopicIndex, "english", meta.slug, meta.year), checked: new Set() }));
  const errorId = pickDrill(english, { topic: "error-id" }, true, EESH_DRILL_SIZE, seeded(5));
  assert.ok(errorId.length && errorId.every(item => /underlined/i.test(item.instructions ?? "")));
});

test("the drill accepts only a known topic or domain of the subject", () => {
  const insights = eeshInsights("chemistry");
  const params = query => new URLSearchParams(query);
  assert.deepEqual(drillFilter(insights, params("topic=equilibrium")), { topic: "equilibrium" });
  assert.deepEqual(drillFilter(insights, params("domain=Термохими")), { domain: "Термохими" });
  assert.equal(drillFilter(insights, params("topic=logarithm")), null);
  assert.equal(drillFilter(insights, params("topic=equilibrium&domain=Термохими")), null);
  assert.equal(drillFilter(insights, params("")), null);
  // English reading has no standalone question, so it is not offered.
  assert.equal(drillFilter(eeshInsights("english"), params("topic=reading-mc")), null);
  assert.equal(eeshInsights("history"), undefined);
});

test("weak topics come from the student's checked practice answers", () => {
  const insights = eeshInsights("math"), meta = mocksFor("math")[0];
  const questions = findExam(meta.slug).stages[0].questions.map(question => ({ id: question.id, number: question.number, domain: question.domain }));
  const topics = topicsOf(eeshTopicIndex, "math", meta.slug, meta.year);
  const results = Object.fromEntries(questions.slice(0, 12).map((question, i) => [question.id, { correct: i % 3 === 0 }]));
  results[questions[13].id] = { correct: null };
  results["unknown-id"] = { correct: true };
  const progress = eeshProgress(insights, [{ questions, topics, results }]);
  assert.equal(progress.checked, 12);
  assert.equal(progress.domains.reduce((sum, item) => sum + item.checked, 0), 12);
  assert.ok(progress.topics.every(item => insights.topics.some(topic => topic.id === item.id)));
  const list = weakest([{ checked: 4, correct: 3 }, { checked: 2, correct: 0 }, { checked: 5, correct: 1 }, { checked: 3, correct: 1 }]);
  assert.deepEqual(list, [{ checked: 5, correct: 1 }, { checked: 3, correct: 1 }, { checked: 4, correct: 3 }]);
});

test("ЭЕШ is a Workshop tab whose subject pages sit in the Workspace, and the drill keeps the server checks", () => {
  assert.ok(WORKSHOP_EXAMS.some(exam => exam.id === "eesh" && exam.label === "ЭЕШ"));
  assert.equal(inWorkspace("/labs/eesh/math"), true);
  assert.equal(workspaceTab("/labs/eesh/english"), "workshop");
  const page = text("src/app/workspace/workshop/page.tsx");
  assert.match(page, /exam === "eesh"/);
  assert.match(page, /"\/labs\/eesh\/" \+ insights\.subject/);
  const route = text("src/app/api/labs/eesh-drill/route.ts"), service = text("src/modules/eesh-workshop/service.ts");
  assert.match(route, /apiUser\(request\)/);
  assert.match(route, /drillFilter\(insights, params\)/);
  // The hub lookup only narrows; each paper used is checked again (access, and not the paper being sat), then answers go to
  // the practice check. During a timed sitting the drill stays open without that one paper (owner 2026-12-15).
  assert.match(service, /await requirePractice\(userId, slug\)/);
  assert.match(service, /sources\.filter\(source => source\.slug !== sitting\.slug\)/);
  assert.match(service, /if \(sitting && !usable\.length\) throw new TimedSittingOpen\(sitting\.href\)/);
  assert.match(text("src/modules/eesh-workshop/drill.tsx"), /\/api\/exam-practice\/\$\{item\.slug\}\/check/);
});

test("«Дасгал» opens the drill page at the topic or area's own address, and sign-in returns there", () => {
  const math = eeshInsights("math");
  assert.equal(drillHref("math"), "/labs/eesh/math/drill");
  assert.equal(drillHref("math", "topic:logarithm"), "/labs/eesh/math/drill?topic=logarithm");
  assert.equal(drillHref("math", "domain:Функц, анализ"), "/labs/eesh/math/drill?domain=" + encodeURIComponent("Функц, анализ"));
  // Every picker value survives the trip through its address (the page reads ?topic= before ?domain=).
  for (const choice of drillChoices(math)) {
    const query = Object.fromEntries(new URL(drillHref("math", choice.value), "http://x").searchParams);
    assert.equal(drillValue(query), choice.value);
  }
  assert.equal(drillValue({ topic: "logarithm", domain: "Алгебр" }), "topic:logarithm");
  assert.equal(drillValue({ topic: "" }), undefined);
  assert.ok(drillChoices(math).every(choice => choice.count > 0 || choice.free > 0));
  assert.match(text("src/modules/eesh-workshop/view.tsx"), /href=\{drillHref\(subject, "topic:" \+ topic\.id\)\}/);
  assert.match(text("src/app/labs/eesh/[subject]/page.tsx"), /redirect\(drillHref\(insights\.subject, value\)\)/);
  // Sign-in may return only to the exact Workshop pages of the five subjects (return-path.ts is server-only, so its text is checked).
  assert.ok(text("src/lib/return-path.ts").includes(String.raw`/^\/labs\/eesh\/(math|physics|chemistry|biology|english)\/(drill|part2|reading|figures|years|pace|plan|tools)$/.test(value)`));
});

test("the 2027 forecast follows the latest paper, adds up, and names only known topics and areas", () => {
  for (const subject of SUBJECTS) {
    const forecast = eeshForecast(subject), insights = eeshInsights(subject), latest = insights.formats.at(-1);
    assert.equal(forecast.target, insights.years.at(-1) + 1, subject);
    // Years whose mocks copy another year (physics 2024) are left out of the forecast.
    assert.equal(forecast.years, insights.years.length - forecast.skipped.length, subject);
    const format = Object.fromEntries(Object.entries(latest).filter(([key]) => key !== "year" && key !== "forms"));
    assert.deepEqual(forecast.format, format, subject + " format");
    // Positions: every Part I question of the latest paper and each Part II task.
    const part1 = forecast.positions.filter(position => position.part === 1), part2 = forecast.positions.filter(position => position.part === 2);
    assert.equal(part1.length, latest.part1.count, subject + " Part I positions");
    assert.ok(part2.length >= 1 && part2.length <= latest.part2.count, subject + " Part II tasks");
    assert.ok(Math.abs(forecast.positions.reduce((total, position) => total + position.points, 0) - latest.points) < 0.5, subject + " position points");
    assert.ok(Math.abs(forecast.domains.reduce((total, domain) => total + domain.points, 0) - latest.points) < 0.1 * forecast.domains.length + 0.5, subject + " domain points");
    const topics = new Set(insights.topics.map(topic => topic.id)), areas = new Set(insights.domains.map(domain => domain.name));
    for (const block of forecast.makeup) {
      assert.equal(block.size, forecast.positions.filter(position => position.part === block.part).length, subject + " make-up size");
      assert.equal(block.items.reduce((total, item) => total + item.questions, 0), block.size, subject + " make-up adds up");
      for (const item of block.items) assert.ok(block.by === "topic" ? topics.has(item.key) : areas.has(item.key), subject + " make-up key " + item.key);
    }
    for (const position of forecast.positions) {
      for (const pick of position.picks) assert.ok(topics.has(pick.topic), subject + " pick " + pick.topic);
      for (const area of position.areas) assert.ok(areas.has(area.name), subject + " area " + area.name);
      assert.ok(position.picks.length || position.areas.length, subject + " position " + position.pos + " names something");
      // Exercise types are Mongolian (physics tags and Part II task titles already were; the rest are labelled in the build).
      for (const skill of position.skills) assert.match(skill.label, /[А-Яа-яӨөҮүЁё]/, subject + " skill " + skill.label);
    }
    for (const topic of forecast.topics) {
      assert.ok(topics.has(topic.id), subject + " topic " + topic.id);
      for (const skill of topic.skills) assert.match(skill.label, /[А-Яа-яӨөҮүЁё]/, subject + " skill " + skill.label);
      assert.ok(topic.p >= 0 && topic.p <= 1, subject + " chance " + topic.id);
    }
    for (const domain of forecast.domains) assert.ok(domain.low <= domain.points && domain.points <= domain.high, subject + " range " + domain.name);
    assert.equal(forecast.backtest.years.length, 3, subject + " backtest years");
    for (const run of forecast.backtest.years) assert.ok(run.year < forecast.target && run.makeup > 0 && run.makeup <= 1, subject + " backtest " + run.year);
    for (const year of forecast.skipped) assert.ok(!forecast.backtest.years.some(run => run.year === year), subject + " skipped " + year);
  }
  // Physics 2024 copies 2026 (no 2024 paper was found), so the forecast leaves it out.
  const physics = eeshForecast("physics");
  assert.deepEqual(physics.skipped, [2024]);
  assert.equal(physics.years, eeshInsights("physics").years.length - 1);
});

test("the forecast page is public, shows no provider name, and the subject page links to it", () => {
  const view = text("src/modules/eesh-workshop/forecast-view.tsx"), page = text("src/app/labs/eesh/[subject]/forecast/page.tsx");
  assert.doesNotMatch(view, /deepseek|openai|chatgpt|claude|gemini/i);
  assert.doesNotMatch(view + page, /service|topic-index|getSession/, "names and numbers only, no answers or account data");
  assert.match(page, /notFound\(\)/);
  assert.ok(text("src/modules/eesh-workshop/view.tsx").includes("href={`/labs/eesh/${subject}/forecast`}"), "the subject page links to its forecast");
  assert.equal(eeshForecast("history"), undefined);
});

// 2026-11-20 Workshop pages (owner request: "do all the workshops you suggested").
const taskPapersOf = subject => mocksFor(subject).map(meta => {
  const form = mockPractice(findExam(meta.slug)).form;
  return { slug: meta.slug, year: meta.year, form: meta.form, questions: form.questions, passages: form.passages, topics: topicsOf(eeshTopicIndex, subject, meta.slug, meta.year), checked: new Set() };
});
const drillPapersOf = subject => taskPapersOf(subject).map(paper => Object.fromEntries(Object.entries(paper).filter(([key]) => key !== "passages")));

test("the whole-task page serves Part II tasks and English texts whole, unworked ones first", () => {
  const math = taskPapersOf("math"), latest = math.at(-1);
  const tasks = paperTasks(latest, "part2");
  assert.equal(tasks.length, eeshInsights("math").formats.at(-1).part2.count, "one task per Part II position");
  assert.ok(tasks.every(questions => questions.length && questions.every(question => question.task === questions[0].task)));
  const item = pickTask(math, "part2", { all: true }, new Set(), seeded(3));
  assert.ok(item && item.questions.length && item.points === item.questions.reduce((sum, question) => sum + question.points, 0));
  assert.ok(item.questions.every(question => !("answers" in question) && !("explanation" in question) && !("answerDisplay" in question)), "no answers leave the server");
  // A task shown in this visit is skipped; checked parts decide the order: fresh, then partly worked, then nothing.
  const key = taskKey(item);
  for (let seed = 1; seed < 20; seed++) { const next = pickTask(math, "part2", { all: true }, new Set([key]), seeded(seed)); assert.notEqual(taskKey(next), key); }
  const ids = list => list.map(question => question.id);
  const partly = { ...latest, checked: new Set([...ids(tasks[0]), ...ids(tasks[1]).slice(0, 1)]) };
  for (let seed = 1; seed < 20; seed++) assert.ok([tasks[2][0].task, tasks[3][0].task].includes(pickTask([partly], "part2", { all: true }, new Set(), seeded(seed)).title));
  const onlyPartly = { ...latest, checked: new Set([...ids(tasks[0]), ...ids(tasks[2]), ...ids(tasks[3]), ...ids(tasks[1]).slice(0, 1)]) };
  const resumed = pickTask([onlyPartly], "part2", { all: true }, new Set(), seeded(1));
  assert.equal(resumed.title, tasks[1][0].task);
  assert.equal(resumed.questions[0].checked, true);
  assert.equal(pickTask([{ ...latest, checked: new Set(tasks.flat().map(question => question.id)) }], "part2", { all: true }), null);
  // English texts come with their passage, and every text area has tips.
  const english = taskPapersOf("english");
  const reading = pickTask(english, "reading", { domain: "Уншиж ойлгох" }, new Set(), seeded(4));
  assert.ok(reading.passage?.text.length > 200, "a reading task carries its text");
  // Every text task that names a passage carries it in full; the others (sentence completions, definitions, short gapped
  // contexts, dialogues) have their text in the context, the word bank or each question.
  for (const paper of english) for (const questions of paperTasks(paper, "reading")) {
    const item = taskItem(paper, questions), named = questions.find(question => question.passage)?.passage;
    if (named) assert.equal(item.passage?.text, paper.passages.find(passage => passage.title === named)?.text ?? named, paper.slug + " " + item.title);
    else assert.ok(item.context || item.wordBank?.length || questions.every(question => question.prompt), paper.slug + " " + item.title + " has its text");
  }
  for (const domain of READING_DOMAINS) assert.ok(READING_TIPS[domain]?.length);
  // English papers repeat titles across sections (a dialogue «Task 1», a reading «Task 1»): skipping one keeps the other.
  const englishLatest = english.find(paper => { const titles = paperTasks(paper, "reading").map(questions => questions[0].task); return new Set(titles).size < titles.length; });
  assert.ok(englishLatest, "an English paper repeats a task title");
  const textTasks = paperTasks(englishLatest, "reading");
  const dialogue = textTasks.find(questions => textTasks.some(other => other !== questions && other[0].task === questions[0].task));
  const twin = textTasks.find(questions => questions !== dialogue && questions[0].task === dialogue[0].task);
  const twinKeys = new Set([taskKey({ slug: englishLatest.slug, questions: dialogue }), taskKey({ slug: englishLatest.slug, questions: twin })]);
  assert.equal(twinKeys.size, 2, "the two tasks have different keys");
  const sameTitle = pickTask([englishLatest], "reading", { domain: twin[0].domain }, new Set([taskKey({ slug: englishLatest.slug, questions: dialogue })]), seeded(1));
  assert.ok(sameTitle && sameTitle.domain === twin[0].domain, "the twin is still offered");
  assert.equal(readSkip([...twinKeys].join(",")).size, 2, "the keys pass ?skip= validation");
  const counts = taskCounts(english, "reading");
  assert.equal(Object.values(counts.domains).reduce((sum, value) => sum + value, 0), english.reduce((sum, paper) => sum + paperTasks(paper, "reading").length, 0));
  // The kind follows the subject; the filter and the skip list are checked.
  assert.equal(taskKindFor("english", "part2"), null);
  assert.equal(taskKindFor("math", "reading"), null);
  assert.equal(taskKindFor("english", "reading"), "reading");
  const params = query => new URLSearchParams(query);
  assert.deepEqual(taskFilter(eeshInsights("math"), params("all=1")), { all: true });
  assert.equal(taskFilter(eeshInsights("math"), params("topic=equilibrium")), null);
  assert.equal(readSkip(key).size, 1);
  assert.equal(readSkip("x"), null);
  assert.equal(readSkip(Array.from({ length: TASK_SKIP_MAX + 1 }, (_, i) => latest.slug + "|" + i).join(",")), null);
});

test("the figures and year-by-year pages use the drill's own rules", () => {
  const physics = drillPapersOf("physics");
  const figures = pickDrill(physics, { all: true }, false, EESH_DRILL_SIZE, seeded(9), "figures");
  assert.equal(figures.length, EESH_DRILL_SIZE);
  assert.ok(figures.every(item => item.figure));
  const math = drillPapersOf("math"), insights = eeshInsights("math");
  const free = { slug: insights.free.slug, year: null, form: "Үнэгүй", questions: practiceOf(insights.free.slug), topics: {}, checked: new Set() };
  const years = pickDrill([...math, free], { topic: "logarithm" }, false, EESH_DRILL_SIZE, seeded(2), "years");
  const list = years.map(item => item.year);
  assert.ok(list.every(year => year !== null), "the free paper has no year");
  assert.deepEqual(list, [...new Set(list)].sort(), "one question per year, oldest first");
  assert.ok(list.length >= 5);
  assert.deepEqual(drillFilter(insights, new URLSearchParams("all=1")), { all: true });
  // The drill API takes a mixed set only for the figures page, and the year-by-year set for one topic.
  const route = text("src/app/api/labs/eesh-drill/route.ts");
  assert.match(route, /"all" in filter && mode !== "figures"/);
  assert.match(route, /mode === "years" && !\("topic" in filter\)/);
});

test("Цагийн менежмент is the shared trainer: a whole paper on its printed time (owner 2026-11-24)", () => {
  const page = text("src/app/labs/eesh/[subject]/pace/page.tsx");
  assert.match(page, /<EeshFrame insights=\{insights\} current="pace"/);
  assert.match(page, /<PaceTrainer exam=\{key\}/);
  // The ten-question drill set and its own trainer are gone; the drill API refuses mode=pace.
  assert.ok(!existsSync(new URL("../src/modules/eesh-workshop/pace.tsx", import.meta.url)));
  assert.doesNotMatch(text("src/modules/eesh-workshop/contracts.ts"), /"pace"/);
  assert.doesNotMatch(text("src/modules/eesh-workshop/plan.ts"), /paceTarget|paceSummary/);
});

test("the score planner ranks topics by the points they can add and reaches the target", () => {
  const forecast = eeshForecast("math"), total = forecast.format.points;
  const topics = forecast.topics.map(({ id, label, domain, points, p, drill }) => ({ id, label, domain, points, p, drill }));
  const blind = scorePlan({ total, topics, progress: null, target: 70 });
  assert.ok(Math.abs(blind.estimate - total * 0.5) < 0.01, "50% when nothing is known");
  assert.ok(blind.rows.every((row, i) => i === 0 || blind.rows[i - 1].gain >= row.gain));
  assert.ok(blind.reachable);
  const reached = blind.estimate + blind.rows.filter(row => blind.focus.includes(row.id)).reduce((sum, row) => sum + row.gain, 0);
  assert.ok(reached >= 70);
  assert.deepEqual(scorePlan({ total, topics, progress: null, target: 0 }).focus, []);
  const top = blind.rows[0];
  const progress = { checked: 4, topics: [{ id: top.id, label: top.label, checked: 4, correct: 4 }], domains: [{ name: top.domain, checked: 4, correct: 4 }] };
  const known = scorePlan({ total, topics, progress, target: 70 }).rows.find(row => row.id === top.id);
  assert.equal(known.known, "topic");
  assert.equal(known.gain, 0, "a topic at 100% adds nothing");
  assert.ok(forecast.topics.reduce((sum, topic) => sum + topic.points, 0) <= total + 0.5);
});

test("the chemistry tools balance equations exactly and read formulas", () => {
  assert.equal(balance("Fe + O2 = Fe2O3").text, "4Fe + 3O2 → 2Fe2O3");
  assert.equal(balance("C3H8 + O2 -> CO2 + H2O").text, "C3H8 + 5O2 → 3CO2 + 4H2O");
  const coefficients = equation => { const result = balance(equation); return [...result.reactants, ...result.products].map(item => item.coefficient); };
  assert.deepEqual(coefficients("KMnO4 + HCl = KCl + MnCl2 + Cl2 + H2O"), [2, 16, 2, 2, 5, 8]);
  assert.deepEqual(coefficients("Cu + HNO3 = Cu(NO3)2 + NO + H2O"), [3, 8, 3, 2, 4]);
  assert.deepEqual(coefficients("2Al + 3H2SO4 = Al2(SO4)3 + H2"), [2, 3, 1, 3], "typed coefficients are ignored");
  assert.throws(() => balance("H2 + O2 = NaCl"), ChemError);
  assert.throws(() => balance("H2 + O2"), ChemError);
  assert.throws(() => parseFormula("Xy2"), ChemError);
  assert.deepEqual(Object.fromEntries(parseFormula("Ca(OH)2")), { Ca: 1, O: 2, H: 2 });
  assert.deepEqual(Object.fromEntries(parseFormula("CO")), { C: 1, O: 1 });
  assert.deepEqual(Object.fromEntries(parseFormula("Co")), { Co: 1 });
  assert.deepEqual(Object.fromEntries(parseFormula("CuSO4·5H2O")), { Cu: 1, S: 1, O: 9, H: 10 });
  assert.ok(Math.abs(molarMass("CuSO4*5H2O").total - 249.68) < 0.1);
  assert.ok(Math.abs(molarMass("H2SO4").total - 98.07) < 0.05);
  assert.equal(subscripts("Al2(SO4)3"), "Al₂(SO₄)₃");
  assert.equal(ELEMENTS.length, 88);
  assert.equal(new Set(ELEMENTS.map(element => element.symbol)).size, ELEMENTS.length);
  assert.ok(ELEMENTS.every((element, i) => element.mn && element.mass > 0 && element.period >= 1 && element.period <= 7 && (i === 0 || element.z > ELEMENTS[i - 1].z)));
  assert.ok(ELEMENTS.filter(element => element.common).length >= 30);
});

test("the unit drills read every way of writing a number and check each conversion", () => {
  assert.equal(parseNumber("3.6·10^6"), 3.6e6);
  assert.equal(parseNumber("3,6×10⁻⁶"), 3.6e-6);
  assert.equal(parseNumber("2.5e-3"), 2.5e-3);
  assert.equal(parseNumber("10^5"), 1e5);
  assert.equal(parseNumber(" 20 "), 20);
  assert.equal(parseNumber("abc"), null);
  assert.equal(formatNumber(3600000), "3.6·10⁶");
  assert.equal(formatNumber(0.0001), "1·10⁻⁴");
  for (const template of UNIT_TEMPLATES) {
    const task = unitTask(seeded(4), template.id);
    assert.equal(task.id, template.id);
    assert.equal(checkUnit(task, String(task.answer)), true, template.id);
    assert.equal(checkUnit(task, formatNumber(task.answer)), true, template.id + " in its own display form");
    assert.equal(checkUnit(task, String(task.answer * 1.2 + 5)), false, template.id);
  }
  assert.equal(unitTask(seeded(1), "kmh-ms").answer, unitTask(seeded(1), "kmh-ms").value / 3.6);
});

test("the Punnett square gives the textbook ratios", () => {
  const mono = cross("Aa", "Aa");
  assert.deepEqual(mono.genotypes.map(item => [item.genotype, item.count]).sort(), [["AA", 1], ["Aa", 2], ["aa", 1]]);
  assert.equal(ratio(mono.phenotypes.map(item => item.count)), "3 : 1");
  const di = cross("AaBb", "AaBb");
  assert.equal(di.total, 16);
  assert.equal(ratio(di.phenotypes.map(item => item.count)), "9 : 3 : 3 : 1");
  assert.equal(di.phenotypes[0].phenotype, "A_B_");
  assert.deepEqual(cross("AA", "aa").grid, [["Aa"]], "a homozygous parent gives one gamete");
  assert.equal(ratio(cross("AaBb", "aabb").phenotypes.map(item => item.count)), "1 : 1 : 1 : 1");
  assert.equal(cross("AaBbCc", "AaBbCc").total, 64);
  assert.throws(() => cross("Aab", "Aa"), GeneticsError);
  assert.throws(() => cross("Ab", "Ab"), GeneticsError);
  assert.throws(() => cross("Aa", "Bb"), GeneticsError);
  assert.throws(() => cross("AaBbCcDd", "AaBbCcDd"), GeneticsError);
});

test("the English drills are complete and their words fit the vocabulary bank", () => {
  assert.ok(WORD_FORMS.length >= 80 && PHRASAL_VERBS.length >= 60 && IDIOMS.length >= 30);
  for (const item of WORD_FORMS) assert.equal(item.sentence.split("___").length, 2, item.answer);
  for (const list of [WORD_FORMS.map(item => item.answer), PHRASAL_VERBS.map(item => item.term), IDIOMS.map(item => item.term)]) assert.equal(new Set(list).size, list.length);
  assert.equal(spelling("Modernize"), spelling("modernise"));
  assert.equal(spelling("color "), spelling("colour"));
  assert.equal(spelling("traveled"), spelling("travelled"));
  assert.notEqual(spelling("modern"), spelling("modernise"));
  // What «Үгийн санд хадгалах» sends passes the bank's own validation, in each of the tool's decks.
  const tools = text("src/modules/eesh-workshop/tools.tsx");
  const decks = [...tools.matchAll(/deck(?:Name)?[:=] ?"(ЭЕШ: [^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(decks.sort(), ["ЭЕШ: phrasal verbs", "ЭЕШ: үгийн хэлбэр", "ЭЕШ: хэлц үг"].sort());
  const words = [
    ...WORD_FORMS.map(item => ({ term: item.answer, translation: item.mn, example: item.sentence.replace("___", item.answer) })),
    ...[...PHRASAL_VERBS, ...IDIOMS].map(item => ({ term: item.term, translation: item.mn, example: item.example })),
  ];
  for (let start = 0; start < words.length; start += VOCABULARY_LIMITS.importWords) {
    for (const deckName of decks) assert.ok(readBulkRequest({ action: "add", words: words.slice(start, start + VOCABULARY_LIMITS.importWords), deckId: null, deckName, sourceName: "ЭЕШ Workshop" }));
  }
  assert.match(tools, /fetch\("\/api\/workspace\/vocabulary\/words"/);
  assert.doesNotMatch(tools, /fetch\("\/api\/(?!workspace\/vocabulary\/words)/, "the tools call no other API");
});

test("every formula sheet renders in KaTeX and follows the subject's topics", () => {
  for (const [subject, sections] of Object.entries(EESH_FORMULAS)) {
    const topics = new Set(eeshInsights(subject).topics.map(topic => topic.id));
    assert.ok(sections.length >= 10, subject);
    for (const section of sections) {
      assert.ok(topics.has(section.topic), subject + ": " + section.topic);
      assert.ok(section.items.length >= 2 && section.items.length <= 8, section.topic);
      for (const item of section.items) {
        assert.doesNotMatch(item.tex, /[Ѐ-ӿ]/, "Mongolian goes in the note: " + item.tex);
        assert.doesNotThrow(() => katex.renderToString(item.tex, { throwOnError: true, strict: "error" }), item.tex);
        // Formal register: no «алга» and no «-аарай» endings (as whole words; «салгагдах» is fine).
        if (item.note) assert.ok(item.note.length <= 140 && !/(?<![а-яөү])алга(?![а-яөү])|(аарай|ээрэй|оорой|өөрэй)(?![а-яөү])/i.test(item.note), item.note);
      }
    }
  }
  assert.equal(EESH_FORMULAS.english, undefined);
});

test("each subject gets its Workshop pages, and every page keeps the checks on the server", () => {
  const ids = subject => workshopPages(subject).map(page => page.id);
  assert.deepEqual(ids("math"), ["part2", "figures", "years", "pace", "plan", "formulas"]);
  assert.deepEqual(ids("english"), ["reading", "grammar", "years", "pace", "plan", "tools"]);
  for (const subject of ["physics", "chemistry", "biology"]) assert.deepEqual(ids(subject), ["part2", "figures", "years", "pace", "plan", "formulas", "tools"]);
  const all = ["part2", "reading", "grammar", "figures", "years", "pace", "plan", "formulas", "tools"];
  for (const id of all) {
    const page = text(`src/app/labs/eesh/[subject]/${id}/page.tsx`);
    assert.match(page, new RegExp(`eeshPageInsights\\(\\(await params\\)\\.subject, "${id}"\\)`), id);
    assert.match(page, /notFound\(\)/, id);
    assert.match(page, /robots|eeshPageMetadata/, id);
    assert.doesNotMatch(page, /answerDisplay|\.explanation|\.answers\b/, id);
  }
  assert.match(text("src/modules/eesh-workshop/page-access.ts"), /robots: \{ index: false, follow: false \}/);
  // Whole tasks: signed in, a known kind and filter, the paper checked again, answers through the practice check.
  const route = text("src/app/api/labs/eesh-task/route.ts"), service = text("src/modules/eesh-workshop/service.ts");
  assert.match(route, /apiUser\(request\)/);
  assert.match(route, /taskFilter\(insights, params\)/);
  assert.match(route, /readSkip\(params\.get\("skip"\)\)/);
  assert.match(service, /if \(task\) await requirePractice\(userId, task\.slug\)/);
  assert.match(text("src/modules/eesh-workshop/task.tsx"), /\/api\/exam-practice\/\$\{task\.slug\}\/check/);
  // The client pieces get names, counts and their own data only.
  for (const file of ["task.tsx", "plan-view.tsx", "tools.tsx"]) assert.doesNotMatch(text("src/modules/eesh-workshop/" + file), /insights|service|topic-index|catalog/, file);
  // No links to the other workshops on a workshop page (owner request 2026-11-21): the overview lists the subject's
  // Workshop pages, every other page links back to the overview.
  const frame = text("src/modules/eesh-workshop/frame.tsx");
  assert.match(frame, /workshopPages\(subject\)\.map\(page => <li key=\{page\.id\}><Link className=\{styles\.hubCard\} href=\{workshopHref\(subject, page\.id\)\}/);
  assert.match(frame, /href: "\/labs\/eesh\/" \+ insights\.subject/);
  assert.match(text("src/modules/eesh-workshop/view.tsx"), /<EeshWorkshopList insights=\{insights\} \/>/);
  for (const file of ["view.tsx", "pages-view.tsx", "forecast-view.tsx"]) assert.match(text("src/modules/eesh-workshop/" + file), /<EeshFrame /, file);
});
