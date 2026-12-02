// The Workshop Listening Lab's ten recorded IELTS Listening tests (src/modules/listening-lab/tests/NN.json, server-only).
//
//   node scripts/build/build-listening-lab.mjs split [--only 1,2]   cut each full recording into its four parts and draft new tests
//   node scripts/build/build-listening-lab.mjs check [--write]      validate every test; --write also normalises the files in place
//
// Inputs (local only, not deployed):
//   <pack>/data/test-NN.json        the owner's offline IELTS Listening pack: question HTML and keys (--pack DIR)
//   <recordings>/test-NN.mp3        the full recordings (MockExmps/ielts/real-listening/remaining, --recordings DIR)
//   <whisper>/test-NN.json          Whisper large-v3 transcripts with word times (scripts/audio/transcribe-listening-lab.py)
// Outputs:
//   assets/listening-lab/test-T-part-P.mp3      one recording per part, MP3 48 kbps mono 24 kHz, cut 0.3 s before the
//                                               spoken "Now turn to Part/Section N" (served by /listening-lab/[file])
//   src/modules/listening-lab/tests/TT.json     split: a draft (transcript lines with times, no questions) when none exists;
//                                               the questions, speakers and transcript corrections are then written by hand
//   artifacts/listening-lab-drafts/TT.md        split: the pack's questions and keys as text, for writing the questions
// `check` reports structural problems (numbering, gaps, word limits, options, evidence that is not in the transcript, audio
// that does not match its hash) and short-answer keys that the transcript does not contain. `--write` adds the usual
// written forms of dates, times and numbers to gap answers, and the audio length and hash, then checks again.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = resolve(process.cwd());
const arg = (name, fallback) => { const at = process.argv.indexOf(name); return at > 0 ? resolve(process.argv[at + 1]) : fallback; };
const MAIN = resolve(ROOT, ROOT.includes(".claude") ? "../../.." : ".");
const PACK = arg("--pack", resolve(MAIN, "../habitflow/ielts-listening"));
const RECORDINGS = arg("--recordings", join(MAIN, "MockExmps", "ielts", "real-listening", "remaining"));
const WHISPER = arg("--whisper", join(ROOT, "artifacts", "listening-lab-whisper"));
const AUDIO = join(ROOT, "assets", "listening-lab");
const TESTS = join(ROOT, "src", "modules", "listening-lab", "tests");
const DRAFTS = join(ROOT, "artifacts", "listening-lab-drafts");
const MODE = process.argv[2];
const WRITE = process.argv.includes("--write");
const ONLY = process.argv.includes("--only") ? process.argv[process.argv.indexOf("--only") + 1].split(",").map(Number) : null;
/** Lab Test n plays pack test SOURCES[n-1] (random draw of 2026-11-30 among the pack's tests without figures). */
export const SOURCES = [30, 10, 25, 41, 16, 14, 51, 54, 42, 27];
const pad = number => String(number).padStart(2, "0");
const problems = [], notes = [];
const read = file => JSON.parse(readFileSync(file, "utf8"));
const NUMBER_WORDS = ["", "one", "two", "three", "four"];

// ---------------------------------------------------------------- transcript

const NARRATOR = /^(?:(?:Test|Section|Part) (?:\d+|one|two|three|four)\b|Listening\b|IELTS\b|Please turn to|You will hear|You'll hear|You are going to hear|Listen to the|Now we shall begin|We shall now begin|You should answer the questions|Listen carefully|Now listen|First,? (?:you have|look at)|You (?:will )?(?:now )?have (?:some time|another|\d+|half a minute|a minute|one minute|thirty|forty|twenty|ten)|Before (?:you hear|the talk|the conversation|we begin)|That is the end|This is the end|Now turn to|Look at questions?|Questions? \d+|In this section|As you listen|Now look at|Now you have|Now check|On this occasion|You will see that|There will be time)/i;
const ABBREVIATION = /\b(?:Mr|Mrs|Ms|Dr|St|Prof|Mt|vs|etc|No|approx)\.$/i;
const lowerForms = new Set();
const learnLowerForms = words => { for (const word of words) if (/^[a-z]/.test(word.w.trim())) lowerForms.add(word.w.trim().replace(/[^a-z'-]/g, "")); };
const wordsOf = transcript => transcript.segments.flatMap(segment => segment.words.map((word, index) => ({ ...word, chunkStart: index === 0 })));

/** Whisper words → sentences {start, end, text}; a chunk that starts mid-sentence gets its first word's lower-case form back. */
function sentencesOf(words) {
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
      sentences.push({ start: current[0].s, end: word.e, text: current.map(item => item.w).join("").trim() });
      current = [];
    }
  });
  return sentences;
}

/**
 * Where Parts 2–4 start, 0.3 s before the first sentence after the checking time that follows "That is the end of
 * Section N-1" (a pause of 8 s or more), which is the next part's "Now turn to Section N" or "You will hear …" (one
 * recording never says "Section 2"). Without that announcement: the narrator's "Section N" itself.
 */
function boundariesOf(sentences, test) {
  const cuts = [];
  let from = 0;
  for (const part of [2, 3, 4]) {
    const name = `(?:${part}|${NUMBER_WORDS[part]})`, before = `(?:${part - 1}|${NUMBER_WORDS[part - 1]})`;
    const marker = new RegExp(`^(?:(?:and )?now,? (?:we'll |we will |let's )?(?:turn|move|go) (?:on )?to |^)(?:section|part) ${name}\\b`, "i");
    const ending = sentences.findIndex((sentence, index) => index >= from && new RegExp(`end of (?:section|part) ${before}\\b`, "i").test(sentence.text));
    let at = -1;
    if (ending >= 0) at = sentences.findIndex((sentence, index) => index > ending && index <= ending + 3 && sentence.start - sentences[index - 1].end >= 8);
    if (at < 0) at = sentences.findIndex((sentence, index) => index > from && marker.test(sentence.text));
    if (at < 0) { problems.push(`test ${test}: no start found for Section ${part}`); return null; }
    cuts.push(Math.max(0, Math.round((sentences[at].start - 0.3) * 100) / 100));
    from = at;
  }
  return cuts;
}

const sha = file => createHash("sha256").update(readFileSync(file)).digest("hex");
const seconds = file => Math.round(Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file]).toString().trim()) * 100) / 100;
function cut(source, from, to, out) {
  execFileSync("ffmpeg", ["-y", "-v", "error", "-i", source, "-ss", String(from), ...(to ? ["-to", String(to)] : []),
    "-ac", "1", "-ar", "24000", "-b:a", "48k", "-map_metadata", "-1", "-fflags", "+bitexact", "-flags:a", "+bitexact", out]);
}

// ---------------------------------------------------------------- the pack's questions as text, for the authors

const entities = text => text.replace(/&#8230;/g, "…").replace(/&#8217;|&#8216;/g, "'").replace(/&#8220;|&#8221;/g, '"').replace(/&#8211;/g, "–").replace(/&#8212;/g, "—")
  .replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)));
function htmlText(html) {
  return entities(html
    .replace(/<span class="blank" data-q="(\d+)"><\/span>/g, " [blank $1] ")
    .replace(/<input type="checkbox"[^>]*>/g, "☐")
    .replace(/<\/(?:p|tr|li|h\d|figure|table)>/gi, "\n").replace(/<br\s*\/?>/gi, "\n").replace(/<\/t[dh]>/gi, " | ")
    .replace(/<[^>]+>/g, ""))
    .split("\n").map(line => line.replace(/[ \t]+/g, " ").trim()).filter(Boolean).join("\n");
}
function referenceOf(test, source) {
  const pack = read(join(PACK, "data", `test-${pad(source)}.json`));
  const out = [`# Lab Test ${test} = pack test ${source} (${pack.title})`, ""];
  for (const part of pack.parts) {
    out.push(`## Part ${part.part} (questions ${part.questionRange.join("–")})`, "", htmlText(part.html), "", "Keys:");
    for (const question of part.questions) out.push(`- ${question.number} [${question.type}] ${question.answer}${question.accepted?.length ? `   accepted: ${question.accepted.join(" / ")}` : ""}`);
    out.push("");
  }
  return out.join("\n");
}

// ---------------------------------------------------------------- split

function split() {
  mkdirSync(AUDIO, { recursive: true }); mkdirSync(TESTS, { recursive: true }); mkdirSync(DRAFTS, { recursive: true });
  const transcripts = SOURCES.map(source => { const file = join(WHISPER, `test-${pad(source)}.json`); return existsSync(file) ? read(file) : null; });
  transcripts.forEach(transcript => transcript && learnLowerForms(wordsOf(transcript)));
  SOURCES.forEach((source, index) => {
    const test = index + 1;
    if (ONLY && !ONLY.includes(test)) return;
    const transcript = transcripts[index];
    if (!transcript) { problems.push(`test ${test}: no transcript ${join(WHISPER, `test-${pad(source)}.json`)}`); return; }
    const sentences = sentencesOf(wordsOf(transcript)), cuts = boundariesOf(sentences, test);
    if (!cuts) return;
    const edges = [0, ...cuts, null], recording = join(RECORDINGS, `test-${pad(source)}.mp3`);
    const parts = [1, 2, 3, 4].map(part => {
      const from = edges[part - 1], to = edges[part], file = join(AUDIO, `test-${test}-part-${part}.mp3`);
      cut(recording, from, to, file);
      const duration = seconds(file);
      const lines = sentences.filter(sentence => sentence.start >= from && (to === null || sentence.start < to)).map(sentence => ({
        t: Math.round(Math.max(0, sentence.start - from) * 100) / 100, e: Math.round(Math.min(duration, sentence.end - from) * 100) / 100,
        speaker: NARRATOR.test(sentence.text) ? "Narrator" : "", text: sentence.text,
      }));
      return { part, from, duration, lines };
    });
    console.log(`test ${test} (pack ${source}): parts ${parts.map(part => `${part.duration}s`).join(" · ")}, cuts ${cuts.join(", ")}`);
    writeFileSync(join(DRAFTS, `${pad(test)}.md`), referenceOf(test, source), "utf8");
    const target = join(TESTS, `${pad(test)}.json`);
    if (existsSync(target)) {
      // The audio was cut again: the hand-written test keeps its lines, so the cut points must not have moved.
      const stored = read(target);
      stored.parts.forEach((part, at) => { if (Math.abs((part.audio?.from ?? parts[at].from) - parts[at].from) > 0.05) problems.push(`test ${test} part ${part.part}: cut moved from ${part.audio?.from} to ${parts[at].from}; re-time its lines`); });
      return;
    }
    writeFileSync(target, JSON.stringify({
      test, source: `IELTS Listening pack, test ${source}`,
      parts: parts.map(part => ({ part: part.part, title: "", skill: "", intro: "", audio: { from: part.from, seconds: part.duration, sha256: "" }, lines: part.lines, groups: [] })),
    }, null, 1) + "\n", "utf8");
  });
}

// ---------------------------------------------------------------- check

const MONTHS = "January February March April May June July August September October November December".split(" ");
const suffix = day => (day % 100 >= 11 && day % 100 <= 13) ? "th" : ({ 1: "st", 2: "nd", 3: "rd" }[day % 10] ?? "th");
const ORDINALS = ["", "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth"];
const SPELLINGS = [["flavor", "flavour"], ["color", "colour"], ["behavior", "behaviour"], ["center", "centre"], ["theater", "theatre"], ["meter", "metre"], ["program", "programme"], ["organization", "organisation"]];
const isNumber = token => /^[£$€]?\d[\d.,:/]*(?:am|pm|%|m2|km|cm|kg|st|nd|rd|th|s)?$/i.test(token);

/** A gap's word limit: {words, number}, from "ONE WORD", "NO MORE THAN TWO WORDS", "... AND/OR A NUMBER", "A NUMBER". */
function limitOf(text) {
  const upper = (text ?? "").toUpperCase(), number = /NUMBER/.test(upper);
  const words = /\bONE WORD\b/.test(upper) ? 1 : /\bTWO WORDS\b/.test(upper) ? 2 : /\bTHREE WORDS\b/.test(upper) ? 3 : /\bFOUR WORDS\b/.test(upper) ? 4 : /^(?:WRITE )?(?:ONLY )?A NUMBER\b|^ONE NUMBER\b/.test(upper.replace(/^WRITE /, "")) ? 0 : null;
  return { words, number };
}
// Without "AND/OR A NUMBER" a number written in digits counts as one of the words ("10 minutes" = TWO WORDS).
const fits = (answer, limit) => {
  if (limit.words === null) return true;
  const tokens = answer.trim().split(/\s+/), numbers = tokens.filter(isNumber).length, words = tokens.length - numbers;
  if (!limit.number) return tokens.length <= limit.words;
  return words <= limit.words && (numbers <= 1 || /^[\d\s.,:/]+$/.test(answer));
};

/** The usual written forms of a keyed date, time, ordinal, large number, hyphenated word or British/American spelling. */
function variantsOf(answers, limit) {
  const out = [];
  for (const raw of answers.map(answer => answer.trim())) {
    out.push(raw);
    if (/[’‘]/.test(raw)) out.push(raw.replace(/[’‘]/g, "'"));
    const time = /^(\d{1,2})[.:](\d{2})(\s*(?:am|pm|a\.m\.|p\.m\.))?$/i.exec(raw);
    if (time && !answers.some(answer => /^£/.test(answer))) out.push(`${time[1]}:${time[2]}${time[3] ?? ""}`, `${time[1]}.${time[2]}${time[3] ?? ""}`);
    const dayMonth = /^(\d{1,2})(?:st|nd|rd|th)? (?:of )?([A-Za-z]+)$/i.exec(raw), monthDay = /^([A-Za-z]+) (?:the )?(\d{1,2})(?:st|nd|rd|th)?$/i.exec(raw);
    const [day, month] = dayMonth ? [Number(dayMonth[1]), dayMonth[2]] : monthDay ? [Number(monthDay[2]), monthDay[1]] : [0, ""];
    const name = MONTHS.find(item => item.toLowerCase() === month.toLowerCase());
    if (name && day >= 1 && day <= 31) out.push(`${day} ${name}`, `${day}${suffix(day)} ${name}`, `${name} ${day}`, `${name} ${day}${suffix(day)}`, `${day}${suffix(day)} of ${name}`);
    out.push(raw.replace(/\b(\d{1,2})(?:st|nd|rd|th)\b/gi, (written, number) => ORDINALS[Number(number)] ?? written));
    for (const [index, word] of ORDINALS.entries()) if (index && new RegExp(`\\b${word}\\b`, "i").test(raw)) out.push(raw.replace(new RegExp(`\\b${word}\\b`, "i"), `${index}${suffix(index)}`));
    if (/^\d{1,3}(?:,\d{3})+$/.test(raw)) out.push(raw.replace(/,/g, ""));
    if (/^[1-9]\d{4,6}$/.test(raw)) out.push(raw.replace(/\B(?=(\d{3})+(?!\d))/g, ","));
    if (/[a-z]-[a-z]/i.test(raw)) out.push(raw.replace(/-/g, " "), raw.replace(/-/g, ""));
    for (const [us, uk] of SPELLINGS) {
      if (new RegExp(us, "i").test(raw) && !new RegExp(uk, "i").test(raw)) out.push(raw.replace(new RegExp(us, "gi"), uk));
      else if (new RegExp(uk, "i").test(raw)) out.push(raw.replace(new RegExp(uk, "gi"), us));
    }
  }
  const seen = new Set();
  return out.filter(answer => {
    const key = answer.toLowerCase().replace(/\s+/g, " ");
    if (seen.has(key) || (answer !== answers[0] && !fits(answer, limit))) return false;
    seen.add(key);
    return true;
  });
}

const plain = text => ` ${text.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9£$%']+/g, " ").replace(/\s+/g, " ").trim()} `;
const numbersOf = question => question.kind === "multi" ? (question.single ? 1 : question.answers.length) : 1;

function checkTest(file, test) {
  const data = read(file), where = `test ${test}`;
  if (data.test !== test) problems.push(`${where}: "test" is ${data.test}`);
  if (data.parts?.length !== 4) { problems.push(`${where}: ${data.parts?.length} parts`); return data; }
  data.parts.forEach((part, at) => {
    const p = `${where} part ${at + 1}`, audio = join(AUDIO, `test-${test}-part-${at + 1}.mp3`);
    if (part.part !== at + 1) problems.push(`${p}: numbered ${part.part}`);
    for (const key of ["title", "skill", "intro"]) if (typeof part[key] !== "string" || !part[key].trim()) problems.push(`${p}: no ${key}`);
    if (!existsSync(audio)) problems.push(`${p}: no recording ${audio}`);
    else if (WRITE) { part.audio.seconds = seconds(audio); part.audio.sha256 = sha(audio); }
    else if (part.audio?.sha256 !== sha(audio)) problems.push(`${p}: recording does not match its hash (run check --write after cutting)`);
    const duration = part.audio?.seconds ?? 0;
    // Lines: in time order, inside the recording, a speaker and text each.
    part.lines.forEach((line, index) => {
      if (!(line.t >= 0 && line.e >= line.t && line.e <= duration + 0.05)) problems.push(`${p} line ${index}: times ${line.t}–${line.e} of ${duration}`);
      if (index && line.t < part.lines[index - 1].t) problems.push(`${p} line ${index}: starts before the line above`);
      if (!line.speaker?.trim()) problems.push(`${p} line ${index}: no speaker`);
      if (!line.text?.trim()) problems.push(`${p} line ${index}: no text`);
    });
    const texts = part.lines.map(line => line.text), heard = plain(texts.join(" "));
    let numbers = 0;
    for (const group of part.groups) {
      if (!group.instruction?.trim()) problems.push(`${p}: a group has no instruction`);
      const limit = limitOf(group.limit);
      if (group.questions.some(question => question.kind === "gap") && limit.words === null) problems.push(`${p}: gap group "${group.instruction}" has no word limit`);
      for (const question of group.questions) {
        const q = `${p} Q${(at * 10) + numbers + 1}`;
        numbers += numbersOf(question);
        const evidence = question.kind === "multi" ? question.evidence : [question.evidence];
        if (!Array.isArray(evidence) || evidence.length !== (question.kind === "multi" ? question.answers.length : 1)) problems.push(`${q}: evidence count`);
        for (const quote of evidence ?? []) {
          const found = texts.filter(text => typeof quote === "string" && quote.length >= 3 && text.includes(quote)).length;
          if (found !== 1) problems.push(`${q}: evidence ${JSON.stringify(quote)} found in ${found} lines`);
        }
        if (question.kind === "gap") {
          if (question.prompt.split("______").length !== 2) problems.push(`${q}: prompt needs exactly one ______`);
          if (!question.answers?.length) { problems.push(`${q}: no answers`); continue; }
          if (!fits(question.answers[0], limit)) problems.push(`${q}: key "${question.answers[0]}" breaks the limit "${group.limit}"`);
          if (WRITE) question.answers = variantsOf(question.answers, limit);
          if (!question.answers.some(answer => heard.includes(plain(answer)))) notes.push(`${q}: key not heard verbatim [${question.answers.join(" / ")}]`);
        } else if (question.kind === "choice") {
          if (!(question.options?.length >= 3 && Number.isInteger(question.answer) && question.answer >= 0 && question.answer < question.options.length)) problems.push(`${q}: choice options/answer`);
        } else if (question.kind === "match") {
          if (!(group.options?.length >= 2 && Number.isInteger(question.answer) && question.answer >= 0 && question.answer < group.options.length)) problems.push(`${q}: match needs group options and a valid answer`);
          if (!question.prompt?.trim()) problems.push(`${q}: match has no prompt`);
        } else if (question.kind === "multi") {
          const answers = question.answers ?? [];
          if (!(answers.length >= 2 && new Set(answers).size === answers.length && answers.every(a => Number.isInteger(a) && a >= 0 && a < question.options.length) && question.options.length > answers.length)) problems.push(`${q}: multi options/answers`);
        } else problems.push(`${q}: unknown kind ${question.kind}`);
      }
      if (group.options && !group.questions.every(question => question.kind === "match")) problems.push(`${p}: a group with an options box must hold matching items only`);
    }
    // After checking, the page marks each quote in its line; two quotes that overlap in one line would hide one mark.
    const quotes = part.groups.flatMap(group => group.questions).flatMap(question => [].concat(question.evidence ?? []));
    for (const [index, text] of texts.entries()) {
      const spans = quotes.map(quote => ({ quote, start: text.indexOf(quote) })).filter(span => span.start >= 0).sort((a, b) => a.start - b.start);
      spans.forEach((span, i) => { if (i && span.start < spans[i - 1].start + spans[i - 1].quote.length) problems.push(`${p} line ${index}: evidence ${JSON.stringify(spans[i - 1].quote)} and ${JSON.stringify(span.quote)} overlap`); });
    }
    if (numbers !== 10) problems.push(`${p}: ${numbers} question numbers, not 10`);
  });
  if (WRITE) writeFileSync(file, JSON.stringify(data, null, 1) + "\n", "utf8");
  return data;
}

function check() {
  for (let test = 1; test <= SOURCES.length; test++) {
    if (ONLY && !ONLY.includes(test)) continue;
    const file = join(TESTS, `${pad(test)}.json`);
    if (!existsSync(file)) { problems.push(`test ${test}: no ${file}`); continue; }
    checkTest(file, test);
  }
}

if (MODE === "split") split();
else if (MODE === "check") check();
else { console.error("usage: node scripts/build/build-listening-lab.mjs split|check [--write] [--only 1,2]"); process.exit(2); }
if (notes.length) console.log(notes.join("\n"));
if (problems.length) { console.error(problems.join("\n")); process.exitCode = 1; }
else console.log(`${MODE}: ok`);
