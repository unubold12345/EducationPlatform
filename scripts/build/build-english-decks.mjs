// Builds the Workshop's English word decks (IELTS, TOEFL and SAT tabs) from the prepared word lists:
//   MockExmps/decks/english-vocabulary/basic.txt and pro.txt, one
//   "word | Mongolian translation | Mongolian meaning | English definition" per line, 1,500 words each, alphabetical, no word
//   in both (Codex prepared the lists and the Basic meanings, Claude Code the rest of Pro, 2026-11-28, and the English
//   definitions on the owner's request, 2026-11-29).
// Writes assets/language-decks/english-basic.json and english-pro.json: lessons of 50 words in list order, each word with a
// stable id (a hash of the term, like the JLPT/HSK/TOPIK decks). No AI call; run it again after editing a list:
//   node scripts/build/build-english-decks.mjs          (writes the decks)
//   node scripts/build/build-english-decks.mjs --check  (only checks the lists)
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const SOURCE = join(ROOT, "MockExmps", "decks", "english-vocabulary");
const OUT = join(ROOT, "assets", "language-decks");
const LEVELS = ["basic", "pro"];
const WORDS = 1500;
const LESSON_WORDS = 50;
const check = process.argv.includes("--check");

const wordId = term => createHash("sha1").update(term).digest("hex").slice(0, 10);
const cyrillic = /[А-Яа-яЁёӨөҮү]/;
// Mongolian fields hold Cyrillic only: no Latin letters, CJK or traditional script.
const foreign = /[A-Za-z⺀-鿿᠀-᢯]/;
// The English definition is one plain-ASCII sentence: a capital, a full stop, a few punctuation marks, no quotes or dashes.
const english = /^[A-Z][A-Za-z0-9 ,;:'()\-./%]*\.$/;
const usesTerm = (term, text) => new RegExp(`(?<![A-Za-z])${term}(?![A-Za-z])`, "i").test(text);
const problems = [];
const seen = new Map();

function readLevel(level) {
  const lines = readFileSync(join(SOURCE, level + ".txt"), "utf8").replace(/^﻿/, "").split(/\r?\n/).filter(line => line.trim());
  const words = lines.map((line, index) => {
    const parts = line.split("|").map(part => part.trim().normalize("NFC"));
    const where = `${level}.txt:${index + 1}`;
    if (parts.length !== 4) { problems.push(`${where}: needs "word | translation | meaning | definition"`); return null; }
    const [term, translation, meaning, definition] = parts;
    if (!/^[A-Za-z][A-Za-z' -]*[A-Za-z]$/.test(term)) problems.push(`${where}: "${term}" is not an English headword`);
    for (const [name, value] of [["translation", translation], ["meaning", meaning]]) {
      if (!cyrillic.test(value) || foreign.test(value)) problems.push(`${where}: ${term} ${name} must be Mongolian Cyrillic`);
    }
    if (translation.length > 120) problems.push(`${where}: ${term} translation is over 120 characters`);
    if (meaning.length < 15 || meaning.length > 400 || !/[.!?]$/.test(meaning)) problems.push(`${where}: ${term} meaning needs 15–400 characters and a full stop`);
    if (definition.length < 15 || definition.length > 200 || !english.test(definition)) problems.push(`${where}: ${term} definition needs one plain English sentence of 15–200 characters`);
    if (usesTerm(term, definition)) problems.push(`${where}: ${term} definition uses the headword`);
    const key = term.toLowerCase();
    if (seen.has(key)) problems.push(`${where}: ${term} is also in ${seen.get(key)}`);
    seen.set(key, where);
    return { id: wordId(term), term, translation, meaning, definition };
  }).filter(Boolean);
  if (words.length !== WORDS) problems.push(`${level}.txt: ${words.length} words, expected ${WORDS}`);
  // Case-folded code-point order, as the lists were sorted.
  const fold = word => word.term.toLowerCase();
  const sorted = [...words].sort((a, b) => fold(a) < fold(b) ? -1 : fold(a) > fold(b) ? 1 : 0);
  if (sorted.some((word, index) => word !== words[index])) problems.push(`${level}.txt: words are not in alphabetical order`);
  return words;
}

const decks = Object.fromEntries(LEVELS.map(level => [level, readLevel(level)]));
const ids = LEVELS.flatMap(level => decks[level].map(word => word.id));
if (new Set(ids).size !== ids.length) problems.push("two words share an id");
if (problems.length) {
  console.error(problems.slice(0, 40).join("\n") + (problems.length > 40 ? `\n… ${problems.length - 40} more` : ""));
  process.exit(1);
}

for (const level of LEVELS) {
  const words = decks[level];
  const lessons = [];
  for (let at = 0; at < words.length; at += LESSON_WORDS) {
    const part = words.slice(at, at + LESSON_WORDS);
    lessons.push({ id: "l" + String(lessons.length + 1).padStart(2, "0"), title: `${part[0].term} – ${part[part.length - 1].term}`, words: part });
  }
  const file = join(OUT, `english-${level}.json`);
  if (!check) writeFileSync(file, JSON.stringify({ level, lessons }, null, 1) + "\n", "utf8");
  console.log(`${check ? "checked" : "wrote"} english-${level}: ${words.length} words in ${lessons.length} lessons`);
}
