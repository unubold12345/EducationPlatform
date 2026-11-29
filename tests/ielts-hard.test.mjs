import test from "node:test";
import assert from "node:assert/strict";
import { examDefinitions, findExam } from "../src/modules/exams/definitions.ts";
import { createExamState, expireStages, isCorrect, makeReport, stageFor } from "../src/modules/exams/engine.ts";
import { listeningScripts } from "../src/modules/exams/ielts-listening.ts";
import { additionalListeningScripts } from "../src/modules/exams/ielts-additional-listening.ts";
import { ieltsFormScripts } from "../src/modules/exams/ielts-forms.ts";
import { mockPractice } from "../src/modules/exam-practice/form.ts";

// The harder-question revision (ielts-hard/NN.json) of the twelve IELTS Academic mocks: recordings, scripts and
// passages are unchanged, so every key and every quoted piece of evidence must still be found in them.
const slugs = Array.from({ length: 12 }, (_, i) => `ielts-academic-${String(i + 1).padStart(2, "0")}`);
const flat = turn => Array.isArray(turn) ? turn.map(flat).join("\n") : turn.text;
const plain = text => text.toLowerCase().replace(/[’‘]/g, "'").replace(/[“”]/g, '"');
function scriptsOf(slug) {
  const paper = Number(slug.slice(-2));
  if (paper === 1) return listeningScripts.map(part => part.halves.map(flat).join("\n"));
  if (paper <= 6) return additionalListeningScripts(paper).map(part => part.halves.map(flat).join("\n"));
  return ieltsFormScripts(slug);
}

test("every IELTS mock carries the harder revision with a new version and fresh scored IDs", () => {
  for (const slug of slugs) {
    const exam = findExam(slug), paper = Number(slug.slice(-2)), version = paper <= 6 ? 3 : 2;
    assert.equal(exam.version, version, slug);
    const [listening, check, reading] = exam.stages;
    assert.equal(listening.questions.length, 40, slug);
    assert.equal(reading.questions.length, 40, slug);
    assert.deepEqual(listening.questions, check.questions, slug);
    const ids = [...listening.questions, ...reading.questions].map(question => question.id);
    assert.equal(new Set(ids).size, 80, slug);
    for (const id of ids) assert.match(id, new RegExp(`-h${version}$`), id);
    // Writing and Speaking keep their IDs: saved essays and recordings are not affected by this revision.
    for (const stage of exam.stages.slice(3)) for (const question of stage.questions) assert.doesNotMatch(question.id, /-h\d$/, question.id);
    const state = createExamState(exam, 0);
    while (!state.finishedAt) { for (const question of stageFor(state).questions) if (question.answers.length) state.responses[question.id] = question.answers[0]; expireStages(state, Date.parse(state.deadline)); }
    assert.deepEqual(makeReport(state).sections.slice(0, 2).map(section => [section.correct, section.total]), [[40, 40], [40, 40]], slug);
    assert.doesNotMatch(JSON.stringify(mockPractice(exam).form), /"answers"|"transcript"|"explanation"/, slug);
  }
  assert.equal(examDefinitions.filter(exam => exam.program === "ielts").length, 12);
});

test("revised keys are options or words of the source, within the word limit, with evidence that exists", () => {
  for (const slug of slugs) {
    const exam = findExam(slug), scripts = scriptsOf(slug), [listening, , reading] = exam.stages;
    const sourceOf = (question, index, isListening) => isListening ? scripts[Math.floor(index / 10)] : reading.passages.find(passage => passage.title === question.passage).text;
    for (const [questions, isListening] of [[listening.questions, true], [reading.questions, false]]) {
      questions.forEach((question, index) => {
        const id = `${slug} ${isListening ? "L" : "R"}${index + 1}`, source = plain(sourceOf(question, index, isListening));
        assert.ok(question.answers.length, id);
        for (const answer of question.answers) assert.equal(isCorrect(question, answer), true, `${id}: ${answer}`);
        if (question.kind === "choice") {
          assert.equal(new Set(question.options).size, question.options.length, id);
          assert.ok(question.options.includes(question.answers[0]), id);
          assert.equal(question.answers.length, 1, id);
          assert.equal(question.maxWords, undefined, id);
          if (question.optionLabels) assert.equal(question.optionLabels.length, question.options.length, id);
        } else {
          assert.equal(question.kind, "short", id);
          const key = question.answers[0];
          assert.ok(key.split(/\s+/).length <= question.maxWords, id);
          if (!/^\d/.test(key)) assert.match(source, new RegExp(`(^|[^a-z])${key.toLowerCase().replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&")}([^a-z]|$)`), `${id}: ${key}`);
          // An article is accepted only where the limit leaves room for it.
          assert.equal(isCorrect(question, `the ${key}`), key.split(/\s+/).length < question.maxWords && !/^[\d£A-Z]/.test(key) && !question.answers.some(answer => /^\d+$/.test(answer)), id);
          // A keyed number is accepted as digits and as words.
          if (/^\d{1,2}$/.test(key)) assert.ok(question.answers.some(answer => /^[a-z]+(-[a-z]+)?$/.test(answer)), id);
        }
        for (const quote of question.explanation.matchAll(/“([^”]+)”/g)) for (const piece of quote[1].split(/…|\.\.\./)) {
          const text = plain(piece).trim().replace(/[.,;:]$/, "");
          if (text.length > 12) assert.ok(source.includes(text), `${id} evidence: ${piece}`);
        }
      });
    }
  }
});

test("statement items print their own instruction, and articles are accepted only where they are English", () => {
  for (const slug of slugs) {
    const reading = findExam(slug).stages[2];
    for (const question of reading.questions) {
      const bank = (question.options ?? []).join(",");
      if (bank === "TRUE,FALSE,NOT GIVEN") assert.match(question.prompt, /agree with the information[\s\S]*TRUE, FALSE or NOT GIVEN\.\n/, `${slug} ${question.id}`);
      if (bank === "YES,NO,NOT GIVEN") assert.match(question.prompt, /views of the writer[\s\S]*YES, NO or NOT GIVEN\.\n/, `${slug} ${question.id}`);
    }
    assert.ok(reading.passages.every(passage => / · \S/.test(passage.title)), slug);
    for (const stage of findExam(slug).stages.slice(0, 3)) for (const question of stage.questions) for (const answer of question.answers) {
      assert.doesNotMatch(answer, /^an? \S*[^su\s]s$/i, `${slug} ${question.id}: ${answer}`);
      assert.doesNotMatch(answer, /^an [^aeiouh]|^an u(ni|s[eu]|ti)|^a [aeio]/i, `${slug} ${question.id}: ${answer}`);
    }
  }
  const lockers = findExam("ielts-academic-02").stages[0].questions.find(question => question.answers[0] === "lockers");
  assert.equal(isCorrect(lockers, "the lockers"), true);
  assert.equal(isCorrect(lockers, "a lockers"), false);
});

test("the right option cannot be picked by its length or position", () => {
  for (const slug of slugs) {
    const exam = findExam(slug);
    // A bank (TRUE/FALSE/NOT GIVEN, paragraphs, a plan, headings, people) is shared by several items; a multiple-choice item has its own options.
    const choices = [...exam.stages[0].questions, ...exam.stages[2].questions].filter(question => question.kind === "choice");
    const shared = new Map();
    for (const question of choices) { const bank = question.options.join("|"); shared.set(bank, (shared.get(bank) ?? 0) + 1); }
    const items = choices.filter(question => shared.get(question.options.join("|")) === 1 && question.options.length <= 4);
    assert.ok(items.length >= 10, `${slug}: ${items.length} multiple-choice items`);
    const longest = items.filter(question => question.answers[0].length === Math.max(...question.options.map(option => option.length))).length;
    assert.ok(longest / items.length <= 0.4, `${slug}: the key is the longest option in ${longest} of ${items.length}`);
    const positions = new Set(items.map(question => question.options.indexOf(question.answers[0])));
    assert.ok(positions.size >= 3, slug);
    assert.doesNotMatch(JSON.stringify(items.map(question => question.options)), /\b(fictional|imagined)\b/i, slug);
  }
});
