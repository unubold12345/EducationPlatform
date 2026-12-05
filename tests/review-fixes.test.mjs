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
