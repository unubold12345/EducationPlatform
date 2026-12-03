import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { examDefinitions, findExam } from "../src/modules/exams/definitions.ts";
import { createExamState, isCorrect, makeReport } from "../src/modules/exams/engine.ts";
import { IELTS_REAL_AUDIO_REVISION, audioPath, audioSetOf, listeningFile, listeningParts, listeningPosition } from "../src/modules/exams/audio-files.ts";
import { listeningPartInfo, passagePieces, runSegments } from "../src/modules/exams/listening-prompt.ts";
import { realListeningScripts } from "../src/modules/exams/ielts-real.ts";
import { mockPractice } from "../src/modules/exam-practice/form.ts";

// The recorded-Listening revision (2026-11-29): all twelve IELTS mocks play the owner's recorded sets from
// assets/ielts-real-audio on audio revision 4, with questions and Whisper scripts from src/modules/exams/ielts-real/.
const root = new URL("../", import.meta.url);
const disk = path => new URL(path, root).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const papers = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0"));
const slugOf = paper => `ielts-academic-${paper}`;
const catalog = JSON.parse(readFileSync(disk("src/modules/exams/ielts-real-audio.json"), "utf8"));
const NUMBERS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
/** Lower case, no punctuation, small numbers as digits, so a key can be looked up in what the recording says. */
const heard = text => ` ${text.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9£%']+/g, " ").replace(/\b(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\b/g, word => String(NUMBERS.indexOf(word))).replace(/\s+/g, " ").trim()} `;

test("every IELTS mock plays the recorded Listening revision with a new version and fresh Listening IDs", () => {
  assert.equal(IELTS_REAL_AUDIO_REVISION, 4);
  assert.deepEqual(examDefinitions.filter(exam => exam.program === "ielts").map(exam => exam.slug), papers.map(slugOf));
  for (const paper of papers) {
    const exam = findExam(slugOf(paper)), version = Number(paper) <= 6 ? 4 : 3;
    assert.equal(exam.version, version, paper);
    assert.equal(exam.audioRevision, 4, paper);
    assert.match(exam.description, /four recorded Listening sections, three original/, paper);
    const [listening, check, reading] = exam.stages;
    assert.equal(listening.seconds, 1800);
    assert.equal(listening.questions.length, 40, paper);
    assert.equal(listening.questions, check.questions, paper);
    listening.questions.forEach((question, index) => {
      assert.equal(question.id, `il-${paper}-${index + 1}-r${version}`, paper);
      assert.equal(question.number, String(index + 1), question.id);
      assert.equal(question.domain, "Listening", question.id);
      assert.match(question.prompt, new RegExp(`^Part ${Math.floor(index / 10) + 1} · \\S`), question.id);
    });
    // Reading keeps the harder revision's IDs, so saved Reading work is not affected by this revision.
    for (const question of reading.questions) assert.match(question.id, new RegExp(`-h${version - 1}$`), question.id);
    // Scripts never enter the definition, so attempt snapshots stay small and answer-free stages stay script-free.
    assert.doesNotMatch(JSON.stringify(exam), /"listeningPart":|"scripts":/);
  }
});

test("each mock's four recordings have their own folder, route and timing within the 30-minute stage", () => {
  const files = readdirSync(disk("assets/ielts-real-audio")).filter(file => file.endsWith(".mp3"));
  assert.equal(files.length, 48);
  assert.ok(files.reduce((sum, file) => sum + statSync(disk("assets/ielts-real-audio/" + file)).size, 0) < 150 * 1024 * 1024);
  for (const paper of papers) {
    const slug = slugOf(paper), parts = listeningParts(slug, 4);
    assert.deepEqual(parts, catalog[slug].seconds, slug);
    assert.ok(parts.reduce((sum, seconds) => sum + seconds, 0) < 1800, slug);
    for (const part of [1, 2, 3, 4]) {
      const file = listeningFile(slug, part, 4);
      assert.equal(file, `ielts-${paper}-real-part-${part}.mp3`);
      assert.ok(existsSync(disk("assets/ielts-real-audio/" + file)), file);
    }
    assert.equal(listeningFile(slug, 5, 4), undefined);
    assert.equal(listeningFile(slug, 0, 4), undefined);
    assert.equal(audioSetOf(slug, 4), "real", slug);
    assert.equal(audioPath(slug, 4), "/audio/real", slug);
    assert.equal(listeningPosition(slug, parts[0] + parts[1] + 1, 4).part, 3, slug);
    // Attempts started before this revision keep their own recordings.
    assert.equal(audioSetOf(slug, 1), Number(paper) <= 6 ? "base" : "forms", slug);
    assert.doesNotMatch(listeningFile(slug, 1, 2), /-real-/, slug);
  }
  const source = path => readFileSync(disk(path), "utf8");
  assert.match(source("src/modules/exams/audio-response-real.ts"), /"assets", "ielts-real-audio", filename/);
  for (const route of ["src/app/api/mock-attempts/[id]/audio/real", "src/app/api/exam-practice/[slug]/audio/real"]) {
    const real = source(route + "/route.ts");
    assert.match(real, /audio-response-real"/); assert.doesNotMatch(real, /audio-response"/); assert.match(real, /"real"/);
  }
  const config = source("next.config.ts");
  assert.match(config, /"\/api\/mock-attempts\/\*\/audio\/real":\["\.\/assets\/ielts-real-audio\/\*\.mp3"\]/);
  assert.match(config, /"\/api\/exam-practice\/\*\/audio\/real":\["\.\/assets\/ielts-real-audio\/\*\.mp3"\]/);
  // Practice players ask for the form's own audio revision.
  assert.doesNotMatch(source("src/modules/exam-practice/workspace.tsx"), /audioPath\(form\.slug\)/);
});

test("every question is well formed, its keys mark correct, and each part shows its title and instruction once", () => {
  for (const paper of papers) {
    const questions = findExam(slugOf(paper)).stages[0].questions;
    for (const question of questions) {
      assert.ok(question.answers.length, question.id);
      for (const answer of question.answers) assert.equal(isCorrect(question, answer), true, `${question.id}: ${answer}`);
      assert.match(question.explanation, /\S/, question.id);
      if (question.kind === "choice") {
        assert.equal(new Set(question.options).size, question.options.length, question.id);
        assert.ok(question.options.includes(question.answers[0]), question.id);
        // A Choose TWO/THREE question accepts every letter of its set (letters).
        assert.equal(question.answers.length, question.letters ? question.letters.ids.length : 1, question.id);
        assert.equal(question.optionLabels.length, question.options.length, question.id);
        assert.equal(question.maxWords, undefined, question.id);
      } else {
        assert.equal(question.kind, "short", question.id);
        assert.equal(question.prompt.match(/_{3,}/g)?.length, 1, question.id);
        assert.ok(question.maxWords >= 1, question.id);
        assert.ok(question.answers[0].trim().split(/\s+/).length <= question.maxWords, question.id);
        assert.equal(isCorrect(question, "zzzz"), false, question.id);
      }
    }
    for (let part = 0; part < 4; part++) {
      const info = listeningPartInfo(questions.slice(part * 10, part * 10 + 10).map(question => question.prompt));
      assert.ok(info.title && !/^Section \d$/.test(info.title), `${paper} part ${part + 1}: ${info.title}`);
      assert.ok(info.instructions.length >= 1, `${paper} part ${part + 1}`);
      assert.ok(info.parsed.every(parsed => parsed.instruction), `${paper} part ${part + 1}`);
      // A part whose tasks differ prints every instruction, word limit included, above its own questions.
      if (info.instructions.length > 1) assert.ok(info.runs.every(run => run.instruction) && info.runs.at(-1).to === 10, `${paper} part ${part + 1}`);
    }
    // One stem shared by several items is either an ordered list or a lettered "choose TWO/THREE" task.
    const stems = new Map();
    for (const question of questions) { const stem = question.prompt + "|" + (question.options ?? []).join(";"); stems.set(stem, (stems.get(stem) ?? 0) + 1); }
    for (const [stem, count] of stems) assert.equal(count, 1, `${paper}: ${count} items share ${stem.slice(0, 120)}`);
  }
});

test("every typed key is heard in its part's script, and practice reveals that script only after a check", () => {
  for (const paper of papers) {
    const slug = slugOf(paper), exam = findExam(slug), scripts = realListeningScripts(slug);
    assert.equal(scripts.length, 4, slug);
    scripts.forEach((script, index) => {
      const title = listeningPartInfo(exam.stages[0].questions.slice(index * 10, index * 10 + 10).map(question => question.prompt)).title;
      assert.ok(script.startsWith(`Part ${index + 1} · ${title}\n\n`), `${slug} part ${index + 1}`);
      assert.ok(script.length > 1500, `${slug} part ${index + 1}`);
    });
    exam.stages[0].questions.forEach((question, index) => {
      if (question.kind !== "short") return;
      const said = heard(scripts[Math.floor(index / 10)]), squeezed = said.replace(/ /g, "");
      // Heard as written; or, for a date or a spelled code, every word of it heard in that part ("July 15th. 16th.");
      // or a number or code read in groups ("01674 553242", "W-S-6").
      const found = answer => said.includes(heard(answer))
        || heard(answer).trim().split(" ").every(word => said.includes(` ${word} `)) && /\d/.test(answer)
        || /\d/.test(answer) && heard(answer).length >= 6 && squeezed.includes(heard(answer).replace(/ /g, ""));
      assert.ok(question.answers.some(found), `${question.id}: ${question.answers.join(" / ")}`);
    });
    const source = mockPractice(exam);
    assert.equal(source.audioRevision, 4);
    assert.equal(source.form.audioRevision, 4);
    assert.doesNotMatch(JSON.stringify(source.form), /"(answers?|explanation|transcript|listening)":/);
    const third = exam.stages[0].questions[20];
    assert.equal(source.grade(third.id, third.answers[0]).correct, true);
    assert.equal(source.reveal(third.id, { correct: true }).transcript, scripts[2]);
  }
});

test("a fully correct sitting scores 40/40 in Listening", () => {
  for (const paper of papers) {
    const exam = findExam(slugOf(paper)), state = createExamState(exam, 0);
    for (const stage of exam.stages) for (const question of stage.questions) state.responses[question.id] = (question.letters ? question.answers[question.letters.at] : question.answers[0]) ?? "Practice response.";
    assert.deepEqual(makeReport(state).sections[0], { ...makeReport(state).sections[0], correct: 40, total: 40 }, paper);
  }
});

test("common-word keys take the article forms; names keep their capital", () => {
  // Mock 02's answer sheet capitalised every typed key; its fixes file keys the common words in lower case (2026-11-30).
  const two = findExam(slugOf("02")).stages[0].questions, item = n => two[n - 1];
  for (const n of [4, 9, 11, 12, 14, 16, 21, 22, 24, 25, 35, 36, 37, 39]) assert.match(item(n).answers[0], /^[a-z]/, `02 Q${n}`);
  assert.equal(isCorrect(item(21), "a decline"), true);
  assert.equal(isCorrect(item(21), "Decline"), true);
  assert.equal(isCorrect(item(36), "carbohydrate"), true);
  assert.match(item(1).answers[0], /^John Pettersson$/);
  assert.match(findExam(slugOf("01")).stages[0].questions[30].answers[0], /^Norway$/);
});

test("a summary shared by several gap questions is printed once (owner test run 2026-12-01)", () => {
  const listening = paper => JSON.parse(readFileSync(new URL(`src/modules/exams/ielts-real/${paper}.json`, root), "utf8")).listening;
  const shared = paper => {
    const found = [];
    for (let part = 0; part < 4; part++) {
      const questions = listening(paper).slice(part * 10, part * 10 + 10), info = listeningPartInfo(questions.map(question => question.prompt));
      const texts = info.parsed.map(parsed => parsed.text), numbers = questions.map((_, i) => part * 10 + 1 + i), choice = questions.map(question => question.kind === "choice");
      for (const run of info.runs) for (const segment of runSegments(texts, numbers, choice, run.from, run.to)) {
        assert.equal(segment.from >= run.from && segment.to <= run.to, true);
        if (!segment.passage) continue;
        const own = numbers.slice(segment.from, segment.to);
        assert.deepEqual(passagePieces(segment.passage, own).filter(piece => typeof piece !== "string").map(piece => piece.gap), own.map(String));
        found.push(`${own[0]}-${own.at(-1)}`);
      }
    }
    return found;
  };
  assert.deepEqual(shared("02"), ["16-20", "21-25"]);
  assert.deepEqual(shared("01"), ["21-22", "23-25", "26-27"]);
  // Numbering that does not match the gaps stays one question per row.
  assert.deepEqual(runSegments(["A ____ then (5).", "A (3) then ____."], [3, 4], [false, false]), [{ from: 0, to: 2, passage: null }]);
  assert.deepEqual(passagePieces("Go (4) and (9).", [4]), ["Go ", { gap: "4" }, " and ", "(9)", "."]);
});
