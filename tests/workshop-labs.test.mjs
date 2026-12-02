import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { allExamSlugs, findExam } from "../src/modules/exams/definitions.ts";
import { mockPractice } from "../src/modules/exam-practice/form.ts";
import { byLevel, isLabSkill, labFor, labView, mockLevel, sectionSkill } from "../src/modules/exam-practice/skills.ts";
import { inWorkspace, workspaceTab } from "../src/modules/workspace/paths.ts";

const text = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const skillCounts = slug => {
  const { form } = mockPractice(findExam(slug));
  const counts = {};
  for (const section of form.sections) {
    const skill = sectionSkill(form.subject, section) ?? "other";
    counts[skill] = (counts[skill] ?? 0) + form.questions.filter(question => question.section === section.id).length;
  }
  return counts;
};

test("a mock's sections split by skill: the labs open listening, reading, (HSK, TOPIK) writing and SAT R&W / Math, nothing of ЭЕШ", () => {
  // Owner request 2026-11-19: the mocks' listening and reading in the Listening and Reading labs; JLPT/HSK/TOPIK reading and
  // writing in their own workshops.
  const slugs = allExamSlugs();
  for (const slug of slugs.filter(slug => /^ielts-academic-\d\d$/.test(slug))) assert.deepEqual([skillCounts(slug).listening, skillCounts(slug).reading], [40, 40], slug);
  for (const slug of slugs.filter(slug => /^toefl-\d\d$/.test(slug))) assert.deepEqual([skillCounts(slug).listening, skillCounts(slug).reading], [62, 65], slug);
  // JLPT reading is the 読解 part of the second paper (短文, 中文, 情報検索), not its grammar.
  const { form } = mockPractice(findExam("jlpt-n5-01"));
  assert.deepEqual(form.sections.filter(section => sectionSkill("jlpt", section) === "reading").map(section => section.id), ["jlpt-g-4", "jlpt-g-5", "jlpt-g-6"]);
  for (const slug of slugs.filter(slug => /^(jlpt-n[45]|hsk[12]|topik[12])-/.test(slug))) {
    const counts = skillCounts(slug);
    assert.ok(counts.reading > 0 && counts.listening > 0, slug);
    // Writing: HSK 2's 书写 and TOPIK Ⅱ's 쓰기 only; JLPT has no writing paper.
    assert.equal(counts.writing ?? 0, /^hsk2-/.test(slug) ? 10 : /^topik2-/.test(slug) ? 4 : 0, slug);
  }
  // SAT (owner request 2026-11-20): Module 1 and both routes of Module 2 of each section; the free mock has Module 1 only.
  for (const slug of slugs.filter(slug => /^sat-full-\d\d$/.test(slug))) assert.deepEqual(skillCounts(slug), { rw: 81, math: 66 }, slug);
  assert.deepEqual(skillCounts("sat-free"), { rw: 27, math: 22 });
  assert.equal(sectionSkill("eesh-english", { id: "x", title: "Reading", kind: "questions" }), null);
});

test("each lab opens only its exams' skills, and the lab view keeps the student's other answers and flags", () => {
  assert.deepEqual(labFor("listening", "ielts"), { title: "Сонсгол лаб", href: "/labs/ielts-listening", asian: false });
  assert.deepEqual(labFor("reading", "toefl"), { title: "TOEFL уншлага", href: "/labs/toefl-reading", asian: false });
  assert.deepEqual(labFor("reading", "hsk"), { title: "Унших workshop", href: "/labs/reading/hsk", asian: true });
  assert.deepEqual(labFor("writing", "topik"), { title: "Бичих workshop", href: "/labs/writing/topik", asian: true });
  assert.deepEqual(labFor("rw", "sat"), { title: "SAT Reading & Writing", href: "/labs/sat-rw", asian: false });
  assert.deepEqual(labFor("math", "sat"), { title: "SAT Math", href: "/labs/sat-math", asian: false });
  // JLPT 聴解, HSK 听力, TOPIK 듣기 (owner request 2026-11-21): their own listening workshop behind the exam's plan.
  for (const subject of ["jlpt", "hsk", "topik"]) assert.deepEqual(labFor("listening", subject), { title: "Сонсох workshop", href: "/labs/listening/" + subject, asian: true });
  for (const [skill, subject] of [["writing", "jlpt"], ["listening", "sat"], ["listening", "eesh-english"], ["reading", "sat"], ["writing", "ielts"], ["writing", "toefl"], ["reading", "eesh-english"], ["rw", "ielts"], ["math", "eesh-math"], ["math", "toefl"]]) {
    assert.equal(labFor(skill, subject), null, skill + " " + subject);
  }
  assert.ok(isLabSkill("listening") && !isLabSkill("speaking") && !isLabSkill("toString"));
  const { form } = mockPractice(findExam("ielts-academic-01"));
  const view = { form, responses: { a: "1" }, flags: ["x"], reveals: {} };
  const reading = labView(view, "reading");
  assert.deepEqual(reading.form.sections.map(section => section.id), ["ielts-reading"]);
  assert.ok(reading.form.questions.every(question => question.section === "ielts-reading") && reading.form.questions.length === 40);
  assert.equal(reading.responses, view.responses);
  assert.equal(reading.flags, view.flags);
  assert.equal(labView({ ...view, form: mockPractice(findExam("sat-full-01")).form }, "reading"), null);
  const math = labView({ ...view, form: mockPractice(findExam("sat-full-01")).form }, "math");
  assert.deepEqual(math.form.sections.map(section => section.id), ["sat-math-1", "sat-math-2:lower", "sat-math-2:higher"]);
});

test("the lab mock page is practice mode narrowed to a skill: the same access, sitting block and, for JLPT/HSK/TOPIK, the plan", () => {
  const page = text("src/app/labs/mock/[skill]/[slug]/page.tsx");
  assert.match(page, /if \(!isLabSkill\(skill\)\) notFound\(\);/);
  assert.match(page, /view = await practiceView\(user\.id, slug\)/);
  assert.match(page, /error instanceof TimedSittingOpen/);
  assert.match(page, /status === 402\) redirect\("\/exams\/" \+ slug\)/);
  assert.match(page, /if \(!lab \|\| !narrowed\) notFound\(\);/);
  assert.ok(page.indexOf("if (lab.asian)") < page.indexOf("<PracticeWorkspace"), "the Ази хэл plan is checked before the page renders");
  assert.match(page, /studyGate\(user\.id/);
  // In a lab, "Дахин эхлэх" retries only the questions shown, never the whole practice session (DELETE).
  const workspace = text("src/modules/exam-practice/workspace.tsx");
  const start = workspace.indexOf("async function resetAll"), reset = workspace.slice(start, workspace.indexOf('method:"DELETE"', start));
  assert.ok(reset.includes("if(lab){") && /await retry\(ids\);[^\n]*return;/.test(reset), "the lab branch returns before the DELETE");
  // The lists read access from the hub rule and send a locked mock to its briefing, not into the lab.
  const lists = text("src/modules/exam-practice/lab-mocks.ts");
  assert.match(lists, /hubAccess\(userId, slugs, exam\)/);
  assert.match(lists, /href: kind !== "locked" && userId \? `\/labs\/mock\/\$\{skill\}\/\$\{mock\.slug\}` : "\/exams\/" \+ mock\.slug/);
  const writing = text("src/app/labs/writing/[exam]/page.tsx");
  assert.match(writing, /const gate = await studyGate\(user\.id, exam, page\.title\);\n\s*if \(gate\) return gate;\n\s*return <LabMockPage/);
  // Only HSK and TOPIK, by own key: /labs/writing/toString is a 404, not a page.
  assert.match(writing, /Object\.hasOwn\(WRITING, value\)/);
  assert.match(writing, /if \(!isWritingExam\(exam\)\) notFound\(\);/);
  // Owner rule 2026-11-23: Test 1 for everyone, Tests 2–5 with the IELTS Workshop plan; the browser gets only those tests.
  const listeningPage = text("src/app/labs/ielts-listening/page.tsx");
  assert.match(listeningPage, /labMocks\(session\?\.user\.id,"ielts","listening"\)/);
  assert.match(listeningPage, /const drills=listeningDrills\.filter\(drill=>open\|\|drill\.test===FREE_LISTENING_TEST\);/);
  assert.match(listeningPage, /<ListeningLab drills=\{drills\} locked=\{locked\} mocks=\{mocks\}/);
  assert.doesNotMatch(text("src/modules/listening-lab/client.tsx"), /drill-data|listeningDrills/);
  assert.doesNotMatch(text("src/modules/listening-lab/progress.ts"), /drill-data|listeningDrills/);
  // Inside the reading page's own column, under the AI texts (after the JLPT full tests, 2026-12-01).
  assert.match(text("src/app/labs/reading/[exam]/page.tsx"), /<LanguageReading userId=\{user\.id\} exam=\{exam\}>\s*\{tests\}\s*<LabMockSection title="Mock-ийн уншлага" mocks=\{await labMocks\(user\.id, exam, "reading"\)\} \/>\s*<\/LanguageReading>/);
  assert.match(text("src/app/labs/toefl-listening/page.tsx"), /labMocks\(session\?\.user\.id, "toefl", "listening"\)/);
  // TOEFL Reading lists the same mocks beside the student's own TOEFL practices (2026-11-24).
  assert.match(text("src/app/labs/toefl-reading/page.tsx"), /labMocks\(userId \?\? undefined, "toefl", "reading"\)/);
  // The JLPT/HSK/TOPIK listening workshop: the plan and the sitting gate before the list, own keys only (no /toString page).
  const listening = text("src/app/labs/listening/[exam]/page.tsx");
  assert.match(listening, /const gate = await studyGate\(user\.id, exam, page\.title\);\r?\n\s*if \(gate\) return gate;\r?\n[^]*?return <LabMockPage[^]*?groups=\{byLevel\(await labMocks\(user\.id, exam, "listening"\)\)\}/);
  assert.match(listening, /Object\.hasOwn\(LISTENING, value\)/);
  assert.match(listening, /if \(!isListeningExam\(exam\)\) notFound\(\);/);
  assert.ok(listening.indexOf("requireUser(") < listening.indexOf("studyGate("), "sign-in before the plan");
});

test("the listening workshop groups the mocks by level, free mock first, and every JLPT/HSK/TOPIK mock has listening per question", () => {
  assert.deepEqual(["jlpt-n5-free", "jlpt-n4-01", "hsk1-free", "hsk2-mock-06", "topik1-mock-01", "topik2-mock-03", "toefl-01"].map(mockLevel),
    ["JLPT N5", "JLPT N4", "HSK 1", "HSK 2", "TOPIK Ⅰ", "TOPIK Ⅱ", null]);
  const groups = byLevel(["jlpt-n5-free", "jlpt-n4-free", "jlpt-n5-01", "jlpt-n5-02", "jlpt-n4-01"].map(slug => ({ slug })));
  assert.deepEqual(groups.map(group => [group.title, group.mocks.map(mock => mock.slug)]),
    [["JLPT N5", ["jlpt-n5-free", "jlpt-n5-01", "jlpt-n5-02"]], ["JLPT N4", ["jlpt-n4-free", "jlpt-n4-01"]]]);
  // Each listening question carries its audio part, so practice mode can play its own slice of the recording.
  for (const slug of allExamSlugs().filter(slug => /^(jlpt-n[45]|hsk[12]|topik[12])-/.test(slug))) {
    const view = labView({ form: mockPractice(findExam(slug)).form, responses: {}, flags: [], reveals: {} }, "listening");
    assert.ok(view && view.form.questions.length >= 10, slug);
    assert.ok(view.form.questions.every(question => question.audioPart), slug);
  }
});

test("the new lab pages sit in the Workspace under the Workshop tab", () => {
  for (const path of ["/labs/toefl-listening", "/labs/toefl-reading", "/labs/writing/hsk", "/labs/listening/jlpt", "/labs/mock/listening/topik2-mock-01", "/labs/mock/listening/ielts-academic-01", "/labs/mock/reading/toefl-01", "/labs/mock/rw/sat-full-01", "/labs/sat-grammar"]) {
    assert.equal(inWorkspace(path), true, path);
    assert.equal(workspaceTab(path), "workshop", path);
  }
});
