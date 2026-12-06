// Regression tests for the proven findings of the 2026-12-05 site review (docs/review-2026-12-05/).
// Each test failed before its fix. The finding id is in the test name.
import test from "node:test";
import assert from "node:assert/strict";
import * as engine from "../src/modules/exams/engine.ts";

const { createExamState, isCorrect, validateExamEdit, editExam, WINDOW_GRACE_SECONDS } = engine;
const dropLateWindowAnswers = (...args) => engine.dropLateWindowAnswers(...args);

const math = (answers, extra = {}) => ({ id: "m", number: "1", kind: "short", matcher: "math", prompt: "", answers, explanation: "", ...extra });
const numeric = answers => ({ id: "n", number: "1", kind: "number", matcher: "numeric", prompt: "", answers, explanation: "" });
const text = answers => ({ id: "t", number: "1", kind: "short", matcher: "text", prompt: "", answers, explanation: "" });

test("B-02: a maths answer typed with Cyrillic look-alike letters is the same answer", () => {
  const fraction = math(["(3x−10)/(x−4)"]);
  assert.equal(isCorrect(fraction, "(3x-10)/(x-4)"), true, "Latin x");
  assert.equal(isCorrect(fraction, "(3х-10)/(х-4)"), true, "Cyrillic х (U+0445)");
  assert.equal(isCorrect(math(["x=2; x=5"]), "х=2; х=5"), true, "Cyrillic х in a list of roots");
  assert.equal(isCorrect(math(["2a+c"]), "2а+с"), true, "Cyrillic а and с");
  assert.equal(isCorrect(math(["x^2-5x+4"]), "(х-1)(х-4)"), true, "an equal expression typed in Cyrillic");
  assert.equal(isCorrect(fraction, "(3х-10)/(х-5)"), false, "a different expression stays wrong");
});

test("B-08: an integer answer for an integer key must be that integer", () => {
  const big = numeric(["399600"]);
  assert.equal(isCorrect(big, "399600"), true);
  assert.equal(isCorrect(big, "399599"), false, "key − 1");
  assert.equal(isCorrect(big, "399639"), false, "inside the old relative tolerance");
  assert.equal(isCorrect(big, "3996*10^2"), true, "the same integer written as a power of ten");
  assert.equal(isCorrect(numeric(["12"]), "12.0"), true, "a trailing zero is the same integer");
  // Unchanged: decimals and fractions keep the four-decimal tolerance.
  assert.equal(isCorrect(numeric(["8/17"]), "0.4706"), true);
  assert.equal(isCorrect(numeric(["62.5"]), "62.50"), true);
  assert.equal(isCorrect(numeric(["3.2e-13"]), "3.2*10^-13"), true);
  assert.equal(isCorrect(math(["54000"]), "53999"), false, "the maths matcher uses the same rule");
});

test("B-03: a curly apostrophe is an apostrophe in a typed text answer", () => {
  assert.equal(isCorrect(text(["Grandad's Old Ale"]), "Grandad’s Old Ale"), true);
  assert.equal(isCorrect(text(["after 11 o'clock"]), "after 11 o‘clock"), true);
  assert.equal(isCorrect(text(["Grandad's Old Ale"]), "Grandads Old Ale"), false, "a missing apostrophe stays wrong");
});

test("B-04 / S-10: a number written in words matches a key written in figures", () => {
  assert.equal(isCorrect(text(["85", "£85", "eighty-five"]), "eighty five"), true);
  assert.equal(isCorrect(text(["20 years"]), "twenty years"), true);
  assert.equal(isCorrect(text(["300"]), "three hundred"), true);
  assert.equal(isCorrect(text(["120"]), "one hundred and twenty"), true);
  assert.equal(isCorrect(text(["200 times"]), "two hundred times"), true);
  assert.equal(isCorrect(text(["50%", "50 per cent"]), "fifty percent"), true);
  assert.equal(isCorrect(text(["40%"]), "forty per cent"), true);
  assert.equal(isCorrect(text(["9.15"]), "nine fifteen"), true, "a time said as two numbers");
  assert.equal(isCorrect(text(["1,500"]), "fifteen hundred"), true);
  // Still wrong: another number, and a key that is a word, not a figure.
  assert.equal(isCorrect(text(["85"]), "eighty six"), false);
  assert.equal(isCorrect(text(["20 years"]), "twenty days"), false);
  assert.equal(isCorrect(text(["9.15"]), "nine fifty"), false);
  assert.equal(isCorrect(text(["raincoat"]), "rain coat"), false, "keys without figures are compared as before");
  assert.equal(isCorrect(text(["someone"]), "some 1"), false);
});

const windowed = () => createExamState({ slug: "t", title: "t", program: "toefl", version: 1, description: "", stages: [{ id: "listening", title: "L", kind: "questions", seconds: 600, questions: [
  { id: "q1", number: "1", kind: "choice", prompt: "", options: ["A", "B"], answers: ["A"], explanation: "", window: { start: 0, end: 20 } },
  { id: "q2", number: "2", kind: "choice", prompt: "", options: ["A", "B"], answers: ["B"], explanation: "", window: { start: 90, end: 110 } },
] }] }, 0);

test("B-01: a late answer to one windowed question no longer blocks the saves that follow", () => {
  const state = windowed();
  const late = (20 + WINDOW_GRACE_SECONDS + 1) * 1000;
  // The page sends the whole stage draft: q1 arrived too late, q2 is inside its window.
  const body = { revision: 0, stageId: "listening", responses: { q1: "A", q2: "B" }, flags: [] };
  const at = 100_000;
  assert.equal(validateExamEdit(state, body, at), false, "the raw body is still refused");
  const kept = dropLateWindowAnswers(state, body, at);
  assert.deepEqual(kept.responses, { q2: "B" }, "the late change is left out, the timely one stays");
  assert.equal(validateExamEdit(state, kept, at), true);
  editExam(state, kept);
  assert.deepEqual(state.responses, { q2: "B" }, "q1 keeps its saved (empty) value");
  // A late answer on its own is dropped too, so the page's retry is accepted instead of failing for ever.
  const alone = dropLateWindowAnswers(windowed(), { revision: 0, stageId: "listening", responses: { q1: "A" }, flags: [] }, late);
  assert.deepEqual(alone.responses, {});
  // In time: nothing is dropped; an unchanged saved value always passes.
  const fresh = windowed();
  assert.deepEqual(dropLateWindowAnswers(fresh, { revision: 0, stageId: "listening", responses: { q1: "A" }, flags: [] }, 10_000).responses, { q1: "A" });
  editExam(fresh, { responses: { q1: "A" }, flags: [] });
  assert.deepEqual(dropLateWindowAnswers(fresh, body, at).responses, { q1: "A", q2: "B" });
  // Malformed input is returned as it came, for validateExamEdit to refuse.
  assert.equal(dropLateWindowAnswers(fresh, null, at), null);
});

test("B-01: the save path drops late windowed answers before it validates the body", async () => {
  const { readFileSync } = await import("node:fs");
  const service = readFileSync(new URL("../src/modules/exams/service.ts", import.meta.url), "utf8");
  const save = service.slice(service.indexOf("export async function accessMock"), service.indexOf("const frozen=freezeVerdicts(state);"));
  assert.match(save, /const edit=dropLateWindowAnswers\(state,input,now\);\s*if\(!validateExamEdit\(state,edit,now\)\)throw new ApiError\(400,/);
  assert.match(save, /editExam\(state,edit\);/);
  assert.doesNotMatch(save, /validateExamEdit\(state,input,now\)|editExam\(state,input\)/);
});

test("B-06: Pro progress marks a sitting as its result page does", async () => {
  const { findExam } = await import("../src/modules/exams/definitions.ts");
  const { sittingItems } = await import("../src/modules/pro-perks/scores.ts");
  const { expireStages, freezeVerdicts, makeReport } = engine;
  const state = createExamState(findExam("ielts-academic-03"), 0);
  // Every key typed; in each "Choose TWO/THREE letters" set the first letter is repeated in every box.
  for (const stage of state.definition.stages) for (const q of stage.questions) {
    if (q.kind === "essay" || q.kind === "speaking") continue;
    state.responses[q.id] = q.letters ? stage.questions.find(item => item.id === q.letters.ids[0]).answers[0] : q.answers[0];
  }
  expireStages(state, Date.parse(state.deadline) + 86_400_000);
  assert.ok(state.finishedAt);
  const page = () => makeReport(state).reviews.filter(review => review.correct === true).length;
  const progress = () => sittingItems(state).filter(item => item.correct).length;
  const repeated = state.definition.stages.flatMap(stage => stage.questions).filter(q => q.letters && q.letters.at > 0).length;
  assert.ok(repeated >= 3, "the form has letter sets");
  assert.equal(progress(), page(), "a letter given twice scores once in both places");
  // Exact-version grading: once the verdicts are frozen, Pro progress reads them instead of grading again.
  freezeVerdicts(state);
  const first = Object.keys(state.verdicts).find(id => state.verdicts[id] === true);
  state.verdicts[first] = false;
  assert.equal(sittingItems(state).find(item => item.id === first).correct, false, "the frozen verdict is used");
});

test("S-20 / W-02: a \"which statements are correct\" question without its statements is dropped", async () => {
  const { parseGeneratedExam } = await import("../src/modules/my-exams/contracts.ts");
  const filler = Array.from({ length: 5 }, (_, i) => ({ kind: "choice", prompt: `Filler question number ${i} about cells?`, options: [`a${i}`, `b${i}`, `c${i}`, `d${i}`], answer: 1, explanation: "Because the text says so." }));
  const parsed = question => parseGeneratedExam(JSON.stringify({ title: "T", questions: [question, ...filler] }), { count: 6, fallbackTitle: "F", language: "en", random: () => 0.3 });
  const kept = question => parsed(question).questions.find(item => !item.prompt.startsWith("Filler"));
  const roman = ["I only", "I and II", "II and III", "I, II and III"];
  const explanation = "Statements I and II are true, III is not.";

  // No statements at all: this was shown as a plain choice question with nothing to judge.
  assert.equal(kept({ kind: "statements", prompt: "Which of the statements about mitochondria are correct?", options: roman, answer: 1, explanation }), undefined);
  // The same reply without a kind, or marked "choice", as seen live in Mongolian.
  assert.equal(kept({ prompt: "Дараах мэдэгдлүүдийн аль нь зөв бэ?", options: ["Зөвхөн I", "II ба III", "I, II ба III", "I ба II"], answer: 3, explanation: "Гурав дахь мэдэгдэл буруу тул I ба II зөв." }), undefined);
  assert.equal(kept({ kind: "choice", prompt: "Which statements are correct?", options: roman, answer: 1, explanation }), undefined);
  // Statements numbered 1–3 while the options name I–III.
  assert.equal(kept({ kind: "statements", prompt: "Which statements are correct?\n1. Mitochondria make ATP.\n2. Ribosomes make lipids.\n3. The nucleus holds DNA.", options: roman, answer: 1, explanation }), undefined);
  // Two statements, but the options name a third.
  assert.equal(kept({ kind: "statements", prompt: "Which statements are correct?\nI. Mitochondria make ATP.\nII. Ribosomes make lipids.", options: roman, answer: 0, explanation }), undefined);

  // Kept: a complete statements question, and ordinary questions whose options merely are Roman numerals.
  const whole = kept({ kind: "statements", prompt: "Which statements are correct?\nI. Mitochondria make ATP.\nII. Ribosomes make lipids.\nIII. The nucleus holds DNA.", options: ["I only", "I and III", "II and III", "I, II and III"], answer: 1, explanation });
  assert.equal(whole.kind, "statements");
  assert.match(whole.prompt, /III\. The nucleus holds DNA\./);
  const quadrant = kept({ kind: "choice", prompt: "In which quadrant does the point (−2; 3) lie?", options: ["I", "II", "III", "IV"], answer: 1, explanation: "x is negative and y is positive." });
  assert.deepEqual(quadrant.options.slice().sort(), ["I", "II", "III", "IV"]);
  assert.ok(kept({ kind: "choice", prompt: "Who ruled after Henry II?", options: ["Richard I", "Henry III", "Edward I", "John"], answer: 0, explanation: "Richard I followed Henry II in 1189." }));
});

test("S-21: the study assistant is told about every exam and ЭЕШ subject the site has", async () => {
  const { chatMessages } = await import("../src/modules/workspace/chat-contract.ts");
  const [system] = chatMessages({ subject: "general", mode: "ask", language: "mn", message: "Та ямар шалгалтад тусалдаг вэ?", history: [] });
  const intro = system.content.split("\n")[0];
  for (const exam of ["Digital SAT", "IELTS Academic", "TOEFL iBT", "JLPT N5/N4", "HSK 1–2", "TOPIK I–II"]) assert.ok(intro.includes(exam), `${exam} is named`);
  for (const subject of ["mathematics", "physics", "chemistry", "biology", "English"]) assert.ok(intro.includes(subject), `ЭЕШ ${subject} is named`);
});

test("S-01: /programs shows the same mock total as the homepage and names every exam", async () => {
  const { readFileSync } = await import("node:fs");
  const page = readFileSync(new URL("../src/app/programs/page.tsx", import.meta.url), "utf8");
  assert.match(page, /<strong>\{totalMocks\}<\/strong><span>Бүтэн mock шалгалт<\/span>/, "the total comes from the homepage's own figure");
  assert.doesNotMatch(page, /examDefinitions\.length \+ entranceTotal/, "no second sum that can fall behind");
  for (const exam of ["jlpt", "hsk", "toefl", "topik"]) assert.ok(page.includes(`href="/exams/${exam}"`), `${exam} is linked`);
  assert.match(page, /TOEFL iBT · \{toeflMocks\.length\} mock/);
  assert.match(page, /TOPIK I–II · \{topikMocks\.length\} mock/);
});

test("S-02: the homepage counts the Reading Lab texts instead of quoting an old number", async () => {
  const { readFileSync } = await import("node:fs");
  const home = readFileSync(new URL("../src/components/home-sheet.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(home, /"5 текст/);
  assert.match(home, /title: "Reading Lab", text: `\$\{readingSamples\.length\} текст, 7 төрлийн асуулт, өөрийн материалаас дасгал`/);
});

test("A-02: every response carries the framing, sniffing, referrer and permissions headers", async () => {
  const { default: config } = await import("../next.config.ts");
  assert.equal(typeof config.headers, "function", "next.config.ts sets response headers");
  const rules = await config.headers();
  const all = rules.find(rule => rule.source === "/:path*");
  assert.ok(all, "one rule covers every path");
  const header = key => all.headers.find(item => item.key.toLowerCase() === key.toLowerCase())?.value;
  // No other site may frame a page (checkout, a sitting, the admin page); the site may frame itself.
  assert.match(header("Content-Security-Policy"), /(^|; )frame-ancestors 'self'(;|$)/);
  assert.equal(header("X-Frame-Options"), "SAMEORIGIN");
  assert.equal(header("X-Content-Type-Options"), "nosniff");
  assert.equal(header("Referrer-Policy"), "strict-origin-when-cross-origin");
  // The Speaking Lab and the mocks record on the site's own pages; nothing embedded may.
  assert.match(header("Permissions-Policy"), /(^|, )microphone=\(self\)(,|$)/);
  assert.match(header("Permissions-Policy"), /camera=\(\)/);
  assert.match(header("Permissions-Policy"), /geolocation=\(\)/);
  // A script or style policy needs nonces for the inline theme script first: not claimed here.
  assert.doesNotMatch(header("Content-Security-Policy"), /script-src|default-src/);
});

// ---- Second round, 2026-12-07 (owner: "fix them"): the findings that were still open. Each failed before its fix. ----
const { readFileSync: readSource } = await import("node:fs");
const source = path => readSource(new URL("../" + path, import.meta.url), "utf8");

test("B-06 (practice): a letter given in two boxes of a Choose TWO set scores once in practice too", async () => {
  const { findExam } = await import("../src/modules/exams/definitions.ts");
  const { applyPracticeCheck, currentProgress, mockPractice, practiceStats } = await import("../src/modules/exam-practice/form.ts");
  const exam = findExam("ielts-academic-03");
  const pair = exam.stages.flatMap(stage => stage.questions).filter(question => question.letters && question.letters.ids.length === 2).slice(0, 2);
  assert.equal(pair.length, 2, "the form has a Choose TWO set");
  const [first, second] = pair[0].letters.ids;
  const letter = pair[0].answers[0], other = pair[0].answers[1];
  const practice = mockPractice(exam);
  let progress = applyPracticeCheck(practice, { responses: {}, flags: [], results: {} }, first, letter);
  assert.equal(progress.results[first].correct, true);
  progress = applyPracticeCheck(practice, progress, second, letter);
  assert.equal(progress.results[second].correct, false, "the same letter again earns nothing");
  assert.equal(practiceStats(practice.form, currentProgress(practice, progress).results).correct, 1, "and it stays one mark when the saved checks are re-marked");
  // Two different keyed letters still score both, in either order.
  let both = applyPracticeCheck(practice, { responses: {}, flags: [], results: {} }, second, letter);
  both = applyPracticeCheck(practice, both, first, other);
  assert.deepEqual([both.results[first].correct, both.results[second].correct], [true, true]);
});

test("S-11: a bare-number maths key takes \"x=4\", a unit after the number and a mixed number", () => {
  const four = math(["4"]), eighteen = math(["18"]), mixed = math(["43/6"]);
  assert.equal(isCorrect(four, "x=4"), true);
  assert.equal(isCorrect(four, "х=4"), true, "Cyrillic х");
  assert.equal(isCorrect(four, "x = 4"), true);
  assert.equal(isCorrect(four, "x=5"), false);
  assert.equal(isCorrect(eighteen, "18 см"), true);
  assert.equal(isCorrect(eighteen, "18см"), true);
  assert.equal(isCorrect(eighteen, "18 cm"), true);
  assert.equal(isCorrect(eighteen, "81 см"), false);
  assert.equal(isCorrect(mixed, "7 1/6"), true, "seven and one sixth");
  assert.equal(isCorrect(mixed, "7 1/5"), false);
  // Not loosened: a letter after the number is a variable unless it is a unit, and an expression key is untouched.
  assert.equal(isCorrect(four, "4x"), false);
  assert.equal(isCorrect(four, "y=4x"), false);
  assert.equal(isCorrect(math(["x=4"]), "4"), false, "a key that names its variable still wants it");
  assert.equal(isCorrect(math(["2x"]), "2 см"), false);
  assert.equal(isCorrect(math(["18"], { exactForm: true }), "18 см"), true);
});

test("W-03: an old-shape match or order question whose options do not arrange exactly the listed items is dropped", async () => {
  const { parseGeneratedExam } = await import("../src/modules/my-exams/contracts.ts");
  const filler = Array.from({ length: 5 }, (_, i) => ({ kind: "choice", prompt: `Filler question number ${i} about cells?`, options: [`a${i}`, `b${i}`, `c${i}`, `d${i}`], answer: 1, explanation: "Because the text says so." }));
  const kept = question => parseGeneratedExam(JSON.stringify({ title: "T", questions: [question, ...filler] }), { count: 6, fallbackTitle: "F", language: "en", random: () => 0.3 }).questions.find(item => !item.prompt.startsWith("Filler"));
  const items = "Match each organelle with its job.\n1. Mitochondrion\n2. Ribosome\n3. Nucleus\na) holds DNA\nb) makes ATP\nc) makes proteins";
  assert.equal(kept({ kind: "match", prompt: items, options: ["1-b, 2-c, 3-a, 4-d", "1-a, 2-b, 3-c, 4-d", "1-c, 2-a, 3-b, 4-d", "1-b, 2-a, 3-c, 4-d"], answer: 0, explanation: "Mitochondria make ATP." }), undefined, "options name a fourth pair");
  const steps = "Put the stages in order.\n1. Anaphase\n2. Prophase\n3. Telophase\n4. Metaphase";
  assert.equal(kept({ kind: "order", prompt: steps, options: ["2 → 4 → 1", "1 → 2 → 3", "4 → 2 → 1", "2 → 1 → 4"], answer: 0, explanation: "Prophase comes first." }), undefined, "options leave a step out");
  // Kept: the same questions with whole arrangements.
  assert.equal(kept({ kind: "match", prompt: items, options: ["1-b, 2-c, 3-a", "1-a, 2-b, 3-c", "1-c, 2-a, 3-b", "1-b, 2-a, 3-c"], answer: 0, explanation: "Mitochondria make ATP." })?.kind, "match");
  assert.equal(kept({ kind: "order", prompt: steps, options: ["2 → 4 → 1 → 3", "1 → 2 → 3 → 4", "4 → 2 → 1 → 3", "2 → 1 → 4 → 3"], answer: 0, explanation: "Prophase comes first." })?.kind, "order");
});

/** A ZIP whose entries declare `size` bytes each; `data` is the deflated body every entry carries. */
function zipOf(names, size, data) {
  const parts = [], central = [];
  let offset = 0;
  for (const name of names) {
    const file = Buffer.from(name);
    const local = Buffer.alloc(30); local.writeUInt32LE(0x04034b50, 0); local.writeUInt16LE(20, 4); local.writeUInt16LE(8, 8);
    local.writeUInt32LE(data.length, 18); local.writeUInt32LE(size, 22); local.writeUInt16LE(file.length, 26);
    const entry = Buffer.alloc(46); entry.writeUInt32LE(0x02014b50, 0); entry.writeUInt16LE(20, 4); entry.writeUInt16LE(20, 6); entry.writeUInt16LE(8, 10);
    entry.writeUInt32LE(data.length, 20); entry.writeUInt32LE(size, 24); entry.writeUInt16LE(file.length, 28); entry.writeUInt32LE(offset, 42);
    parts.push(local, file, data); central.push(entry, file);
    offset += 30 + file.length + data.length;
  }
  const directory = Buffer.concat(central), end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(names.length, 8); end.writeUInt16LE(names.length, 10); end.writeUInt32LE(directory.length, 12); end.writeUInt32LE(offset, 16);
  return new Uint8Array(Buffer.concat([...parts, directory, end]));
}

test("A-01: a PPTX with too many or too heavy slides is refused before any slide is unpacked", async () => {
  const { pptxText } = await import("../src/modules/documents/office.ts");
  const { deflateRawSync } = await import("node:zlib");
  const slides = count => ["ppt/presentation.xml", ...Array.from({ length: count }, (_, i) => `ppt/slides/slide${i + 1}.xml`)];
  const code = run => { try { run(); return "read"; } catch (error) { return error.code; } };
  // Slides whose body cannot be unpacked: reaching "corrupt" means the reader tried to unpack them.
  const broken = Buffer.from([0xff, 0xff, 0xff, 0xff]);
  assert.equal(code(() => pptxText(zipOf(slides(61), 1000, broken))), "too-many-slides", "61 slides: counted, not unpacked");
  assert.equal(code(() => pptxText(zipOf(slides(10), 4_000_000, broken))), "too-large", "40 MB of slide XML in all");
  // An ordinary deck is still read.
  const body = Buffer.from("<p:sld><a:p><a:r><a:t>Photosynthesis</a:t></a:r></a:p></p:sld>");
  assert.match(pptxText(zipOf(slides(3), body.length, deflateRawSync(body))), /Photosynthesis/);
});

test("A-07: a demo account is never an admin on a hosted site, whatever the demo switch says", async () => {
  const { adminEmailAllowed } = await import("../src/modules/admin/demo-rule.ts");
  const hosted = { BETTER_AUTH_URL: "https://edulab.example", AUTH_HOSTED_PILOT: "true" };
  assert.equal(adminEmailAllowed("qa-demo-02@example.invalid", { ...hosted, AUTH_HOSTED_DEMO_ACCOUNTS: "true" }), false);
  assert.equal(adminEmailAllowed("qa-demo-02@example.invalid", hosted), false, "demo switch off");
  assert.equal(adminEmailAllowed("teacher@school.mn", hosted), true);
  assert.equal(adminEmailAllowed("qa-demo-02@example.invalid", { BETTER_AUTH_URL: "http://localhost:3001" }), true, "local testing is unchanged");
});

test("B-12: the HSK result note does not give the old HSK 2 a 300-point pass mark", () => {
  const note = source("src/modules/workspace/review-extras.tsx");
  assert.doesNotMatch(note, /Хуучин HSK \{level\}-ийн тэнцэх босго/);
  assert.match(note, /Хуучин HSK-д тэнцэх босго 60% байсан/);
});

test("B-09: the daily-cap message of AI grading does not promise a restart the page never makes", () => {
  const service = source("src/modules/exams/ai-grading/service.ts");
  assert.doesNotMatch(service, /Маргааш энэ хуудсыг нээхэд үргэлжилнэ/);
  assert.match(service, /Маргааш «Дахин оролдох» товчийг дарна уу/);
});

test("S-22: a message sent during the short pause after a reply is not told the day's limit is used up", async () => {
  const { chatRefusal, WORKSPACE_AI_DAILY_LIMIT } = await import("../src/modules/workspace/chat-contract.ts");
  assert.match(chatRefusal(3), /Өмнөх хүсэлт/);
  assert.doesNotMatch(chatRefusal(3), /хязгаар/);
  assert.match(chatRefusal(WORKSPACE_AI_DAILY_LIMIT), new RegExp(`Өнөөдрийн ${WORKSPACE_AI_DAILY_LIMIT} хүсэлтийн хязгаарт хүрлээ`));
  assert.match(source("src/modules/workspace/chat-service.ts"), /chatRefusal\(/);
});

test("W-01: a hold left by a stopped request is given back, and the two long retries fit their routes", () => {
  const credits = source("src/modules/credits/service.ts");
  // Under the wallet lock and before the balance is read (proved on the local ledger: artifacts w01.mts, 2026-12-07).
  assert.match(credits, /FOR UPDATE`;\s+await releaseStaleHolds\(tx, userId, now\);\s+const \{ buckets, planBuckets \}/);
  assert.match(source("src/modules/vocabulary/service.ts"), /attempt && Date\.now\(\) - started > RETRY_BEFORE_MS/);
  assert.match(source("src/modules/writing-lab/service.ts"), /attempt&&Date\.now\(\)-started>RETRY_BEFORE_MS/);
});

test("A-05: the per-account sign-in limit decides and counts in one statement", () => {
  const throttle = source("src/lib/account-throttle.ts");
  assert.doesNotMatch(throttle, /findUnique/, "a read followed by a write lets a burst of parallel attempts all pass");
  assert.match(throttle, /UPDATE "RateLimit" SET "count" = CASE/);
});

test("B-14: a SAT fraction key takes its truncated decimal that ends in zero (8/17 as 0.470), not the shorter 0.47", async () => {
  const { satGridAnswers } = await import("../src/modules/exams/builders.ts");
  const item = satGridAnswers({ id: "g", number: "18", kind: "number", prompt: "", answers: ["8/17"], explanation: "" });
  for (const typed of ["8/17", "0.470", "0.471", ".4705", ".4706"]) assert.equal(isCorrect(item, typed), true, typed);
  for (const typed of ["0.47", ".47", "0.4", "0.472", "0.469"]) assert.equal(isCorrect(item, typed), false, typed);
  // A key that needs no such form is unchanged: 3/7 has no decimal ending in zero, 1/8 is exact.
  assert.deepEqual(satGridAnswers({ id: "g", number: "1", kind: "number", prompt: "", answers: ["3/7"], explanation: "" }).answers, ["3/7", "0.4285", "0.4286", "0.428", "0.429"]);
  assert.equal(isCorrect(satGridAnswers({ id: "g", number: "1", kind: "number", prompt: "", answers: ["1/8"], explanation: "" }), ".125"), true);
});

// Content notes of the 2026-12-05 review, each read against its source on 2026-12-07.
const { readdirSync: listDir } = await import("node:fs");
const paper = path => JSON.parse(readSource(new URL("../assets/entrance-mocks/" + path, import.meta.url), "utf8"));

test("ЭЕШ physics: the Lorentz-force direction takes the ways a student writes it, and no other direction", () => {
  const files = listDir(new URL("../assets/entrance-mocks/physics/", import.meta.url)).filter(name => name.endsWith(".json"));
  const items = files.flatMap(name => paper("physics/" + name).questions).filter(q => q.matcher === "text" && q.answers.includes("тойргийн төв рүү"));
  assert.equal(items.length, 30);
  for (const item of items) {
    for (const typed of ["төв рүү", "Тойргийн төв рүү чиглэнэ.", "төв рүү чиглэсэн", "тойргийн төв рүү чиглэсэн", "төврүү", "зүүн тийш чиглэсэн", "зүүн тийшээ чиглэнэ"]) assert.equal(isCorrect(item, typed), true, item.id + " " + typed);
    for (const typed of ["баруун", "баруун тийш чиглэнэ", "дээш", "доош", "төвөөс гадагш", "төвөөс зугтах", "чиглэнэ"]) assert.equal(isCorrect(item, typed), false, item.id + " " + typed);
  }
});

test("ЭЕШ papers: no multiple of π is printed with a leading 1, and chemistry 2026 item 39 explains from its table", () => {
  for (const subject of ["math", "physics", "chemistry", "biology"]) for (const name of listDir(new URL(`../assets/entrance-mocks/${subject}/`, import.meta.url)).filter(name => name.endsWith(".json")))
    assert.doesNotMatch(readSource(new URL(`../assets/entrance-mocks/${subject}/${name}`, import.meta.url), "utf8"), /(?<![\d.,/])1π/, name);
  const item = paper("chemistry/eesh-chemistry-2026-c1.json").questions.find(q => q.id.endsWith("-q39"));
  assert.doesNotMatch(item.explanation, /уусмалдаа дамжуул/, "the table gives no conduction in solution");
  assert.match(item.explanation, /хайлмалдаа дамжуул/);
});

test("free ЭЕШ biology 2.2: no cell's prompt prints another cell's answer", () => {
  const exam = JSON.parse(readSource(new URL("../assets/free-mocks/eesh-biology-free.json", import.meta.url), "utf8"));
  const cells = exam.questions.filter(q => q.id.includes("task-2"));
  assert.equal(cells.length, 6);
  for (const cell of cells) for (const other of cells) if (other !== cell) for (const answer of other.answers) assert.ok(!new RegExp(`(?<![\d.])${answer.replace(".", "\.")}(?![\d.])`).test(cell.prompt), `${cell.id} prints ${answer}, the answer of ${other.id}`);
});

test("IELTS Academic 03 Listening: a spelled-out postcode and telephone number are right however they are grouped", () => {
  const { listening } = JSON.parse(readSource(new URL("../src/modules/exams/ielts-real/03.json", import.meta.url), "utf8"));
  const item = number => listening.find(q => String(q.number) === String(number));
  for (const typed of ["WS6 2YH", "ws62yh", "WS6-2YH", "WS62 YH"]) assert.equal(isCorrect(item(4), typed), true, typed);
  for (const typed of ["01674 553242", "01674553242", "01674-553242", "01674 553 242", "01674 55 3242"]) assert.equal(isCorrect(item(5), typed), true, typed);
  for (const typed of ["WS6 2YN", "WS6", "01674 553243", "0167 553242"]) assert.equal(isCorrect(item(4), typed) || isCorrect(item(5), typed), false, typed);
  for (const typed of ["impact", "impacts", "effect", "effects"]) assert.equal(isCorrect(item(33), typed), true, typed);
  for (const typed of ["affect", "importance"]) assert.equal(isCorrect(item(33), typed), false, typed);
});

test("SAT Reading and Writing is written in US spelling, as the SAT is", () => {
  const source = readSource(new URL("../src/modules/exams/sat-reading.ts", import.meta.url), "utf8");
  const british = /(?:metres?|colour\w*|catalogue[ds]?|(?:organis|recognis|emphasis|standardis|specialis|characteris|criticis|digitis|summaris|analys|realis|minimis|maximis|generalis|prioritis|utilis|memoris|apologis|categoris|modernis|urbanis|industrialis|civilis|fertilis|stabilis|symbolis|theoris|visualis|popularis|optimis(?=e|a|i))\w*|neighbourhoods?|centres?|travell\w*|behaviour\w*|favour\w*|honour\w*|labour\w*|harbour\w*|rubbish|programmes?|grey|defence|licence|kilometres?|litres?|theatres?|fibre|whilst|learnt|maths)/gi;
  const found = [...new Set((source.match(british) ?? []).map(word => word.toLowerCase()))].filter(word => !["emphasis", "analysis", "analyses", "analyst", "analysts"].includes(word));
  assert.deepEqual(found, []);
});
