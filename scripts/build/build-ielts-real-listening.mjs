// Builds the recorded-Listening revision of IELTS Academic 01–12 (src/modules/exams/ielts-real/NN.json).
// Input : <source>/mock-NN/listening.json   the owner's converted question sets (MockExmps/ielts/real-listening, local only)
//         <whisper>/ielts-NN-real-part-P.json  Whisper large-v3 transcripts (scripts/audio/transcribe-ielts-real-listening.py)
//         scripts/build/ielts-real-listening-fixes/NN.json  part titles, item repairs and transcript corrections for mock NN
// Output: src/modules/exams/ielts-real/NN.json  { source, listening[40], scripts[4] } (server-side, keys and scripts)
//
// Run: node scripts/build/build-ielts-real-listening.mjs [--source DIR] [--whisper DIR] [--only 01,02] [--check]
// The audio itself is copied unchanged into assets/ielts-real-audio (see src/modules/exams/ielts-real-audio.json).
// --check writes nothing and lists short-answer keys that the transcript does not contain. --only builds just those mocks.
// The transcripts are artifacts/ielts-real-whisper3: pass 2 (one Whisper call per VAD chunk) with the chunks where
// Whisper dropped speech transcribed again.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = resolve(process.cwd());
const arg = (name, fallback) => { const at = process.argv.indexOf(name); return at > 0 ? resolve(process.argv[at + 1]) : fallback; };
const SOURCE = arg("--source", join(ROOT, "MockExmps", "ielts", "real-listening"));
const WHISPER = arg("--whisper", join(ROOT, "artifacts", "ielts-real-whisper3"));
const OUT = join(ROOT, "src", "modules", "exams", "ielts-real");
const CHECK = process.argv.includes("--check");
const pad = number => String(number).padStart(2, "0");
const ONLY = process.argv.includes("--only") ? process.argv[process.argv.indexOf("--only") + 1].split(",").map(Number) : null;
const fixesOf = mock => { const file = join(ROOT, "scripts", "build", "ielts-real-listening-fixes", `${mock}.json`); return existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {}; };
const problems = [];

// ---------------------------------------------------------------- scripts

const NARRATOR = /^(?:(?:Test|Section|Part) (?:\d+|one|two|three|four)\b|Listening\.?$|IELTS\b|You will hear|You'll hear|Now we shall begin|We shall now begin|You should answer the questions|Listen carefully|Now listen|First,? you have|You (?:now )?have (?:some time|another|\d+|half a minute|a minute|one minute|thirty|forty|twenty)|Before (?:you hear|the talk|the conversation|we begin)|That is the end|This is the end|Now turn to|Look at questions?|Questions? \d+|In this section|As you listen|Now look at|Now you have|Now check|On this occasion|You will see that|There will be time)/i;
const ABBREVIATION = /\b(?:Mr|Mrs|Ms|Dr|St|Prof|Mt|vs|etc|No|approx)\.$/i;

// Whisper capitalises the first word of every chunk. A chunk that starts mid-sentence gets the word's lower-case
// form back when that form occurs mid-sentence somewhere in the twelve recordings (so names keep their capital).
const lowerForms = new Set();
function learnLowerForms(segments) {
  for (const word of segments.flatMap(segment => segment.words)) if (/^[a-z]/.test(word.w.trim())) lowerForms.add(word.w.trim().replace(/[^a-z'-]/g, ""));
}

function sentencesOf(segments) {
  const words = segments.flatMap(segment => segment.words.map((word, index) => ({ ...word, chunkStart: index === 0 })));
  words.forEach((word, index) => {
    const before = words[index - 1]?.w.trim(), text = word.w.trim(), bare = text.replace(/[^A-Za-z'-]/g, "");
    if (word.chunkStart && before && !/[.?!]["”’)]?$/.test(before) && /^[A-Z][a-z]/.test(text) && bare !== "I" && lowerForms.has(bare.toLowerCase()))
      word.w = word.w.replace(/[A-Z]/, letter => letter.toLowerCase());
  });
  const sentences = [];
  let current = [];
  words.forEach((word, index) => {
    current.push(word);
    const next = words[index + 1], gap = next ? next.s - word.e : Infinity, text = word.w.trim();
    if ((/[.?!]["”’)]?$/.test(text) && !ABBREVIATION.test(text)) || gap >= 1.2) {
      sentences.push({ start: current[0].s, end: word.e, gapAfter: gap, text: current.map(item => item.w).join("").trim() });
      current = [];
    }
  });
  return sentences;
}

/** Dialogue parts: one sentence per line. Talks: paragraphs broken at long pauses. Announcements stay on their own lines. */
function scriptOf(segments, dialogue, corrections) {
  const lines = [];
  let paragraph = [], announcement = [];
  const flush = () => { if (paragraph.length) lines.push(paragraph.join(" ")); paragraph = []; };
  const flushAnnouncement = () => { if (announcement.length) lines.push(announcement.join(" ")); announcement = []; };
  for (const sentence of sentencesOf(segments)) {
    if (NARRATOR.test(sentence.text)) { flush(); announcement.push(sentence.text); continue; }
    flushAnnouncement();
    if (dialogue) { lines.push(sentence.text); continue; }
    paragraph.push(sentence.text);
    if (sentence.gapAfter >= 0.9 || paragraph.join(" ").length >= 420) flush();
  }
  flush(); flushAnnouncement();
  let text = lines.join("\n");
  for (const [from, to] of corrections ?? []) {
    if (!text.includes(from)) problems.push(`correction not found: ${JSON.stringify(from)}`);
    text = text.split(from).join(to);
  }
  return text;
}

// ---------------------------------------------------------------- questions

const WORDS = { 1: "ONE WORD", 2: "NO MORE THAN TWO WORDS", 3: "NO MORE THAN THREE WORDS" };
const isNumber = token => /^[£$]?\d[\d.,:/]*(?:am|pm|%|m2|km|cm|kg)?$/i.test(token);
const wordCount = answer => answer.trim().split(/\s+/).filter(token => !isNumber(token)).length;
const hasNumber = answer => answer.trim().split(/\s+/).some(isNumber);

const TASKS = [
  [/^Complete the notes\b/i, "Complete the notes."], [/^Complete the form\b/i, "Complete the form."],
  [/^Complete the table\b/i, "Complete the table."], [/^Complete the (?:following )?sentences?\b/i, "Complete the sentences."],
  [/^Complete the summary\b/i, "Complete the summary."], [/^Complete the flow ?-?chart\b/i, "Complete the flow-chart."],
  [/^Answer the (?:following )?questions?\b/i, "Answer the questions."],
];
const letters = count => { const list = "ABCDEFGHIJ".slice(0, count).split(""); return list.length <= 2 ? list.join(" or ") : `${list.slice(0, -1).join(", ")} or ${list.at(-1)}`; };

/** Splits "Part N · Title\nText: Instruction" (the source's shape) into its pieces. */
function piecesOf(question) {
  const [head, ...rest] = question.prompt.split("\n");
  const body = rest.join("\n");
  const at = body.lastIndexOf(": ");
  return { head, text: (at >= 0 ? body.slice(0, at) : body).trim(), instruction: (at >= 0 ? body.slice(at + 2) : "").trim() };
}

const MONTHS = "January February March April May June July August September October November December".split(" ");
const suffix = day => (day % 100 >= 11 && day % 100 <= 13) ? "th" : ({ 1: "st", 2: "nd", 3: "rd" }[day % 10] ?? "th");
const ORDINALS = ["", "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth"];
const SPELLINGS = [["flavor", "flavour"], ["color", "colour"], ["behavior", "behaviour"], ["center", "centre"], ["theater", "theatre"], ["meter", "metre"], ["program", "programme"]];
/**
 * The usual written forms of a keyed time, date, ordinal, large number, hyphenated word or British/American spelling,
 * kept within the item's word limit. A marker accepts any of them, as the printed key's own alternatives.
 */
function answerVariants(answers, maxWords) {
  const out = [], price = answers.some(answer => /^£/.test(answer.trim()));
  for (const raw of answers.map(answer => answer.trim())) {
    out.push(raw);
    if (/[’‘]/.test(raw)) out.push(raw.replace(/[’‘]/g, "'"));
    const time = /^(\d{1,2})[.:](\d{2})(\s*(?:am|pm|a\.m\.|p\.m\.))?$/i.exec(raw);
    // A price keyed "4.45" with "£4.45" beside it is not a clock time.
    if (time && !price) out.push(`${time[1]}:${time[2]}${time[3] ?? ""}`, `${time[1]}.${time[2]}${time[3] ?? ""}`);
    const dayMonth = /^(\d{1,2})(?:st|nd|rd|th)? (?:of )?([A-Za-z]+)$/i.exec(raw), monthDay = /^([A-Za-z]+) (\d{1,2})(?:st|nd|rd|th)?$/i.exec(raw);
    const [day, month] = dayMonth ? [Number(dayMonth[1]), dayMonth[2]] : monthDay ? [Number(monthDay[2]), monthDay[1]] : [0, ""];
    {
      const name = MONTHS.find(item => item.toLowerCase() === month.toLowerCase());
      if (name && day >= 1 && day <= 31) out.push(`${day} ${name}`, `${day}${suffix(day)} ${name}`, `${name} ${day}`, `${name} ${day}${suffix(day)}`, `${day}${suffix(day)} of ${name}`, `the ${day}${suffix(day)} of ${name}`);
    }
    out.push(raw.replace(/\b(\d{1,2})(?:st|nd|rd|th)\b/gi, (written, number) => ORDINALS[Number(number)] ?? written));
    for (const [index, word] of ORDINALS.entries()) if (index && new RegExp(`\\b${word}\\b`, "i").test(raw)) out.push(raw.replace(new RegExp(`\\b${word}\\b`, "i"), `${index}${suffix(index)}`));
    if (/^\d{1,3}(?:,\d{3})+$/.test(raw)) out.push(raw.replace(/,/g, ""));
    // 12000 → 12,000; not years, phone numbers or codes.
    if (/^[1-9]\d{4,6}$/.test(raw)) out.push(raw.replace(/\B(?=(\d{3})+(?!\d))/g, ","));
    if (/[a-z]-[a-z]/i.test(raw)) out.push(raw.replace(/-/g, " "), raw.replace(/-/g, ""));
    for (const [us, uk] of SPELLINGS) {
      if (new RegExp(us, "i").test(raw) && !new RegExp(uk, "i").test(raw)) out.push(raw.replace(new RegExp(us, "gi"), uk));
      else if (new RegExp(uk, "i").test(raw)) out.push(raw.replace(new RegExp(uk, "gi"), us));
    }
  }
  const seen = new Set();
  return out.filter(answer => {
    const key = answer.toLowerCase();
    if (seen.has(key) || answer.split(/\s+/).length > maxWords) return false;
    seen.add(key);
    return true;
  });
}

const ORDINAL = ["", "one", "two", "three", "four", "five"];
const NUMBER_WORD = ["", "ONE", "TWO", "THREE", "FOUR", "FIVE"];
/**
 * The source splits a "choose TWO/THREE letters" task, and a typed list ("What THREE items ...?"), into items with one
 * stem, each keyed to one answer. The engine marks every item on its own, so each item gets a fixed place: letters in
 * alphabetical order, typed answers in the order they are heard. Matching tasks (one stem, a row label lost) are not
 * changed here; their row labels come from the fixes file.
 */
function orderSameStemGroups(questions, script) {
  const groups = new Map();
  for (const question of questions) {
    const key = `${question.listeningPart}|${question.text}|${(question.options ?? []).join(";")}`;
    groups.set(key, [...(groups.get(key) ?? []), question]);
  }
  const heard = plain(script.join("\n"));
  for (const group of groups.values()) {
    if (group.length < 2) continue;
    const first = group[0], count = group.length, stem = first.text.replace(/\s*_{3,}\s*$/, "").trim();
    if (first.kind === "choice" && /Choose (?:TWO|THREE) letters?/i.test(first.instruction)) {
      const keys = group.map(question => question.answers[0]).sort((a, b) => first.options.indexOf(a) - first.options.indexOf(b));
      if (new Set(keys).size !== count) { problems.push(`${first.number}: repeated key in a letters group`); continue; }
      const range = `A–${String.fromCharCode(64 + first.options.length)}`;
      group.forEach((question, index) => {
        question.answers = [keys[index]];
        question.text = `${stem} (answer ${index + 1} of ${count})`;
        question.instruction = `Choose ${NUMBER_WORD[count]} letters, ${range}. Give the ${ORDINAL[count]} letters in alphabetical order, one per question.`;
        question.explanation = `Answer: ${keys[index]}. The ${ORDINAL[count]} correct letters are given in alphabetical order.`;
        question.ordered = true;
      });
    } else if (first.kind === "short") {
      const at = question => Math.min(...question.answers.map(answer => { const found = heard.indexOf(plain(answer)); return found < 0 ? Infinity : found; }));
      const sorted = [...group].sort((a, b) => at(a) - at(b));
      if (sorted.some(question => at(question) === Infinity)) problems.push(`${first.number}: list key not heard, order kept`);
      const answers = (at(sorted[0]) === Infinity ? group : sorted).map(question => ({ answers: question.answers, explanation: question.explanation }));
      group.forEach((question, index) => {
        Object.assign(question, answers[index]);
        question.text = `${stem} (answer ${index + 1} of ${count}) ____`;
        question.listOrder = true;
        question.ordered = true;
      });
    }
  }
}

function buildQuestions(mock, source, fix, scripts) {
  const questions = source.map(question => ({ ...question, ...piecesOf(question) }));
  for (const question of questions) {
    // "(22) (22)": the converter printed a neighbouring gap's number twice.
    question.text = question.text.replace(/\((\d+)\)\s*\(\1\)/g, "($1)");
  }
  orderSameStemGroups(questions, scripts);
  for (const question of questions) {
    const change = fix.items?.[question.number];
    if (change) {
      for (const key of ["text", "instruction", "options", "answers", "explanation", "kind", "maxWords"]) if (change[key] !== undefined) question[key] = change[key];
      if (change.options && !change.optionLabels) question.optionLabels = change.options.map((_, index) => String.fromCharCode(65 + index));
      if (change.optionLabels) question.optionLabels = change.optionLabels;
      if (change.compactOptions !== undefined) question.compactOptions = change.compactOptions;
    }
  }
  // A task group: consecutive items of one part with the same source instruction.
  const groups = [];
  for (const question of questions) {
    const last = groups.at(-1);
    if (last && last[0].listeningPart === question.listeningPart && last[0].instruction === question.instruction && last[0].kind === question.kind && !fix.items?.[question.number]?.newGroup) last.push(question);
    else groups.push([question]);
  }
  for (const group of groups) {
    const first = group[0], printed = first.instruction;
    if (first.kind === "short") {
      const keys = group.map(question => question.answers[0]);
      const limit = group.find(question => question.maxWords)?.maxWords;
      const fixed = fix.groups?.[first.number]?.instruction;
      let words = Math.max(1, ...keys.map(wordCount)), number = keys.some(hasNumber);
      if (/ONE WORD/i.test(printed)) words = 1; else if (/TWO WORDS/i.test(printed)) words = Math.max(words, 2); else if (/THREE WORDS/i.test(printed)) words = Math.max(words, 3);
      if (/NUMBER/i.test(printed)) number = true;
      if (words > 3) problems.push(`${mock}:${first.number} key longer than three words: ${keys.join(" | ")}`);
      const task = TASKS.find(([pattern]) => pattern.test(printed))?.[1] ?? (/\?\s*$/.test(first.text) || /^(?:What|Which|Where|When|Who|How|Why|List)\b/.test(first.text) ? "Answer the questions." : "Complete the notes.");
      const instruction = fixed ?? `${task}${group.some(question => question.listOrder) ? " Write the answers in the order you hear them." : ""} Write ${WORDS[Math.min(words, 3)]}${number ? " AND/OR A NUMBER" : ""} for each answer.`;
      for (const question of group) {
        question.instruction = instruction;
        question.maxWords = limit && limit >= words ? limit : Math.min(words, 3) + (number ? 1 : 0);
        delete question.options; delete question.optionLabels; delete question.compactOptions;
      }
    } else {
      for (const question of group) {
        if (fix.groups?.[first.number]?.instruction) { question.instruction = fix.groups[first.number].instruction; continue; }
        if (/^Choose the correct letter/i.test(question.instruction) || question.instruction === "") question.instruction = `Choose the correct letter, ${letters(question.options.length)}.`;
        delete question.maxWords;
      }
    }
  }
  return questions.map(question => {
    const title = fix.titles?.[question.listeningPart - 1] ?? `Section ${question.listeningPart}`;
    const out = {
      id: question.id, number: question.number, domain: "Listening", listeningPart: question.listeningPart, kind: question.kind,
      prompt: `Part ${question.listeningPart} · ${title}\n${question.text}: ${question.instruction}`,
      ...(question.kind === "choice" ? { options: question.options, optionLabels: question.optionLabels ?? question.options.map((_, index) => String.fromCharCode(65 + index)), ...(question.compactOptions ? { compactOptions: true } : {}) } : { maxWords: question.maxWords }),
      answers: question.kind === "short" ? answerVariants(question.answers, question.maxWords) : [...new Set(question.answers.map(answer => answer.trim()))],
      explanation: question.explanation,
    };
    if (out.kind === "choice" && !out.answers.every(answer => out.options.includes(answer))) problems.push(`${mock}:${out.number} key is not an option`);
    if (out.kind === "short" && (out.prompt.match(/_{3,}/g) ?? []).length !== 1) problems.push(`${mock}:${out.number} gap count`);
    return out;
  });
}

// ---------------------------------------------------------------- key check

const plain = text => ` ${text.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9£'%]+/g, " ").replace(/\s+/g, " ").trim()} `;
function missing(questions, scripts) {
  const misses = [];
  for (const question of questions) {
    if (question.kind !== "short") continue;
    const heard = plain(scripts[question.listeningPart - 1]);
    if (!question.answers.some(answer => heard.includes(plain(answer)))) misses.push(`${question.number} [${question.answers.join(" / ")}]`);
  }
  return misses;
}

// ---------------------------------------------------------------- main

if (!CHECK) mkdirSync(OUT, { recursive: true });
for (let paper = 1; paper <= 12; paper++) for (let part = 1; part <= 4; part++) {
  const file = join(WHISPER, `ielts-${pad(paper)}-real-part-${part}.json`);
  if (existsSync(file)) learnLowerForms(JSON.parse(readFileSync(file, "utf8")).segments);
}
for (let paper = 1; paper <= 12; paper++) {
  if (ONLY && !ONLY.includes(paper)) continue;
  const mock = pad(paper), fix = fixesOf(mock);
  const sourceFile = join(SOURCE, `mock-${mock}`, "listening.json");
  if (!existsSync(sourceFile)) { problems.push(`${mock}: no ${sourceFile}`); continue; }
  const source = JSON.parse(readFileSync(sourceFile, "utf8"));
  const scripts = [1, 2, 3, 4].map(part => {
    const file = join(WHISPER, `ielts-${mock}-real-part-${part}.json`);
    if (!existsSync(file)) { problems.push(`${mock}: no transcript for part ${part}`); return ""; }
    const dialogue = (fix.dialogue ?? [1, 3]).includes(part);
    const title = fix.titles?.[part - 1] ?? `Section ${part}`;
    return `Part ${part} · ${title}\n\n` + scriptOf(JSON.parse(readFileSync(file, "utf8")).segments, dialogue, fix.corrections?.[part]);
  });
  const listening = buildQuestions(mock, source, fix, scripts);
  if (listening.length !== 40) problems.push(`${mock}: ${listening.length} questions`);
  const misses = missing(listening, scripts);
  if (misses.length) console.log(`${mock} keys not heard verbatim: ${misses.join("; ")}`);
  if (!CHECK) writeFileSync(join(OUT, `${mock}.json`), JSON.stringify({ source: fix.source ?? "", listening, scripts }, null, 1) + "\n", "utf8");
}
if (problems.length) { console.error(problems.join("\n")); process.exitCode = 1; }
