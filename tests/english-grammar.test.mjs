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
  // A rule reads the answer and the prompt before the explanation: explanations name the wrong choices' grammar too
  // (all 1,072 indexed questions were read by topic on 2026-12-10; 60 had sat under the wrong one).
  const G = "Дүрэм, хэл зүй";
  const filed = [
    ["conditional-zero-first", { domain: G, prompt: "If you ___ the bus, you ___ late for school.", answerDisplay: "miss / will be", explanation: "Ирээдүйд бодитоор тохиолдож болох тул 1-р төрлийн нөхцөлт өгүүлбэр: “miss / will be”; “would be” нь бодит бус нөхцөлд (2-р төрөл) ордог." }],
    ["conditional-second", { domain: G, prompt: "If I ___ enough money, I ___ a bigger flat.", answerDisplay: "had / would rent", explanation: "Одоогийн бодит бус нөхцөл тул 2-р төрөл; 1-р төрлийн “have / will rent” бодит нөхцөлд ордог." }],
    ["contrast", { domain: G, prompt: "___ she is only twelve, she cooks like a professional.", answerDisplay: "Although", explanation: "Бүтэн өгүүлбэрийг эсрэгцүүлэн холбох тул “Although”; “Unless” нь нөхцөл заадаг." }],
    ["purpose", { domain: G, prompt: "I wrote the address down ___ I wouldn't forget it.", answerDisplay: "so that", explanation: "Зорилго заасан “so that”; “unless” нөхцөл заадаг." }],
    ["cause-result", { domain: G, prompt: "It was raining, ___ we took an umbrella.", answerDisplay: "so", explanation: "Бороо орсон нь шалтгаан, шүхэр авсан нь үр дагавар тул “so” орно." }],
    ["future-continuous-perfect", { domain: G, prompt: "Sorry, I ___ it for my online class then.", answerDisplay: "will be using", explanation: "Тэр үед ашиглаж байх тул ирээдүйн үргэлжилсэн цаг “will be using”; “will be used” нь үйлдэгдэх хэв." }],
    ["past-perfect", { domain: G, prompt: "By the time the guests ___, we ___ all the decorations.", answerDisplay: "arrived / had put up", explanation: "Өмнөх үйлд өнгөрсөн төгссөн цаг ордог; “put up” нь энд өлгөх гэсэн хэлц үйл үг." }],
    ["present-simple", { domain: G, prompt: "Every evening my mother ___ dinner while my father ___ the news.", answerDisplay: "cooks / reads", explanation: "Давтагддаг зуршил тул одоо энгийн цаг; үргэлжилж буй цаг яг одоо болж байгаа үйлд ордог." }],
    ["prepositions-time", { domain: G, prompt: "We arrived home late ___ night.", answerDisplay: "at", explanation: "“night” гэдэг үгтэй “at” угтвар үг тогтвортой хэрэглэгддэг." }],
    ["dependent-prepositions", { domain: G, prompt: "Our success depends ___ the support of our fans.", answerDisplay: "on", explanation: "“depend” үйл үг “on” угтвар үгтэй хэвшдэг; бидний амжилт гэсэн утгатай." }],
    ["prepositions-other", { domain: G, prompt: "It's faster to go there ___ foot than by bus.", answerDisplay: "on", explanation: "Явганаар явахыг “on foot” гэж илэрхийлдэг тогтсон хэллэг." }],
    ["time-clauses", { domain: G, prompt: "Please wait here ___ I come back with the keys.", answerDisplay: "until", explanation: "“until” нь нэг үйл нөгөө үйл болох хүртэл үргэлжлэхийг заадаг." }],
    ["modals-obligation", { domain: G, prompt: "You ___ wear a uniform at our school. It's a rule.", answerDisplay: "must", explanation: "Заавал биелүүлэх үүргийг заадаг тул модаль үйл үг “must”; “can”, “might” нь зөвшөөрөл, боломжийг илэрхийлнэ." }],
    ["modals-past", { domain: G, prompt: "You ___ have told me earlier! Now it's too late.", answerDisplay: "should", explanation: "Хийх ёстой байсан ч хийгээгүй үйлийг зэмлэхдээ “should have”; “must have” бол таамаглал." }],
    ["superlatives", { domain: G, prompt: "This is the ___ film I have ever seen.", answerDisplay: "most interesting", explanation: "The ... I have ever seen — оргил зэрэг. Урт тэмдэг нэрт the most нэмнэ." }],
    ["comparatives", { domain: G, prompt: "Bataa is ___ at drawing than his brother.", answerDisplay: "much better", explanation: "“than” байгаа тул харьцуулах зэрэг; “the best” нь хамгийн дээд зэрэг." }],
    ["relative-non-defining", { domain: G, prompt: "The hotel has two pools, one of ___ is on the roof.", answerDisplay: "which", explanation: "“one of” гэсэн угтвар үгийн дараа харьцангуй төлөөний үг “which” орно." }],
    ["reported-questions", { domain: G, prompt: "\"Have you finished your homework?\" Mum asked me. Mum asked me ___.", answerDisplay: "if I had finished my homework", explanation: "Тийм/үгүй асуултыг “if”-ээр холбож, цагийг ухраана." }],
    ["short-answers", { domain: G, groupInstructions: "Read the short conversation and choose the appropriate response. There are two extra.", answerDisplay: "Not yet.", explanation: "“Have you unpacked your bags?” гэсэн асуултад “Not yet.” гэж хариулна." }],
    ["word-formation", { id: "eesh-english-2023-e4-q16", domain: G, prompt: "The judges [A were] [B impressed] by [C the] young chef's [D creative] [E cook].", answerDisplay: "cook", explanation: "Эзэмшлийн дараа нэр үг “cooking” байх ёстой." }],
    ["possessive-nouns", { source: "sat", domain: "Standard English Conventions", answers: ["birds'"], explanation: "The eggs belong to forty birds, so the plural possessive 'birds'' is correct; 'birds, whose' leaves the clause without a verb." }],
    ["semicolons-colons", { source: "sat", domain: "Standard English Conventions", answers: ["ingredients:"], explanation: "A colon introduces a list after a complete clause. A semicolon must join two independent clauses, and 'ingredients, they are' is a comma splice." }],
    ["commas", { source: "sat", domain: "Standard English Conventions", answers: ["—"], explanation: "A phrase opened with a dash must be closed with a dash." }],
    ["relative-whose-where", { source: "sat", domain: "Standard English Conventions", answers: ["whose"], explanation: "'Whose' marks possession: the wheel's teeth." }],
    ["wish-if-only", { source: "toefl", build: true, answerDisplay: "Thank you, but I wish I had practiced it more.", explanation: "Grammar focus: perfect. Thank you, but I wish I had practiced it more." }],
    ["modals-permission", { source: "toefl", build: true, answerDisplay: "Could you mail this letter for me?", explanation: "Grammar focus: modal. Could you mail this letter for me?" }],
    ["modals-past", { source: "toefl", build: true, answerDisplay: "You should have left the house earlier.", explanation: "Grammar focus: modal. You should have left the house earlier." }],
    ["verb-object-infinitive", { source: "toefl", build: true, answerDisplay: "Would you like me to take a few?", explanation: "Grammar focus: infinitive. Would you like me to take a few?" }],
    ["gerund-infinitive", { source: "toefl", build: true, answerDisplay: "I wanted to get a seat near the front.", explanation: "Grammar focus: infinitive. I wanted to get a seat near the front." }],
    ["unless-provided", { source: "toefl", build: true, answerDisplay: "You will not get a place unless somebody drops out.", explanation: "Grammar focus: conditional. You will not get a place unless somebody drops out." }],
    ["passive-tenses", { source: "toefl", build: true, answerDisplay: "No, the grades have not been posted yet.", explanation: "Grammar focus: passive. No, the grades have not been posted yet." }],
    ["relative-whose-where", { source: "toefl", gap: true, answerDisplay: "whose", explanation: "The complete word is \"whose\"." }],
  ];
  for (const [topic, fields] of filed) assert.equal(grammarTopicOf(q(fields)), topic, fields.prompt ?? fields.answerDisplay ?? String(fields.answers));
  for (const [topic] of filed) assert.ok(known.has(topic), topic);
  // Not grammar: a vocabulary question stays untagged.
  assert.equal(grammarTopicOf(q({ domain: "Үгийн сан", prompt: "Choose the synonym of 'huge'.", options: ["tiny", "enormous", "quiet", "late", "early"], answers: ["enormous"], answerDisplay: "enormous", explanation: "huge = маш том." })), null);
});

test("access is the server's: same origin, signed in, an English plan after each group's first topic, open during a timed sitting", () => {
  const route = text("src/app/api/labs/grammar-lessons/route.ts");
  assert.ok(route.indexOf("checkOrigin(request)") < route.indexOf("apiUser(request)"));
  assert.match(route, /readJson\(request, 1024\)/);
  const service = text("src/modules/english-grammar/service.ts");
  const check = service.slice(service.indexOf("export async function checkHandbookItem"));
  assert.match(check, /input\.book === HANDBOOK_BOOK/);
  assert.ok(check.indexOf("topicOpen(await handbookScope(userId), found.topic.id, \"eesh\")") < check.indexOf("checkItem("), "plan before grading");
  assert.doesNotMatch(check.slice(0, check.indexOf("\n}")), /Sitting/, "the handbook's own exercises stay open during a timed sitting (owner 2026-12-15)");
  assert.doesNotMatch(text("src/modules/english-grammar/handbook-page.tsx"), /sitting/i);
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
