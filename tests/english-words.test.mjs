import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import {
  ENGLISH_BANK_DECK, ENGLISH_WORD_LEVELS, ENGLISH_WORDS_PER_ADD, englishWordsPath, isEnglishWordExam, readEnglishAdd,
} from "../src/modules/english-words/catalog.ts";

const text = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const deck = level => JSON.parse(text(`assets/language-decks/english-${level}.json`));
const list = level => text(`MockExmps/decks/english-vocabulary/${level}.txt`).replace(/^﻿/, "").split(/\r?\n/).filter(line => line.trim())
  .map(line => line.split("|").map(part => part.trim()));
const words = level => deck(level).lessons.flatMap(lesson => lesson.words);
const cyrillic = /[А-Яа-яЁёӨөҮү]/, foreign = /[A-Za-z⺀-鿿᠀-᢯]/;

test("each level is 1,500 words in 30 lessons of 50, built from its list in order, with no word in both", () => {
  const seen = new Set();
  for (const level of ["basic", "pro"]) {
    const built = deck(level);
    assert.equal(built.level, level);
    assert.equal(built.lessons.length, 30, level);
    assert.ok(built.lessons.every(lesson => lesson.words.length === 50), level);
    assert.deepEqual(built.lessons.map(lesson => lesson.id), Array.from({ length: 30 }, (_, at) => "l" + String(at + 1).padStart(2, "0")));
    for (const lesson of built.lessons) assert.equal(lesson.title, `${lesson.words[0].term} – ${lesson.words.at(-1).term}`);
    const source = list(level);
    assert.equal(source.length, 1500, level);
    assert.deepEqual(words(level).map(word => [word.term, word.translation, word.meaning, word.definition]), source, `${level}: run node scripts/build/build-english-decks.mjs`);
    for (const word of words(level)) {
      assert.equal(word.id, createHash("sha1").update(word.term).digest("hex").slice(0, 10), word.term);
      assert.ok(!seen.has(word.term.toLowerCase()), `${word.term} is in both levels`);
      seen.add(word.term.toLowerCase());
    }
  }
  assert.equal(seen.size, 3000);
});

test("every translation and meaning is Mongolian Cyrillic, short enough for the bank", () => {
  for (const level of ["basic", "pro"]) for (const word of words(level)) {
    for (const value of [word.translation, word.meaning]) assert.ok(cyrillic.test(value) && !foreign.test(value), `${word.term}: ${value}`);
    assert.ok(word.translation.length <= 120 && word.translation !== word.meaning, word.term);
    assert.ok(word.meaning.length >= 15 && /[.!?]$/.test(word.meaning), word.term);
  }
});

test("every word has an English definition: one plain sentence that does not use the headword", () => {
  const seen = new Map();
  for (const level of ["basic", "pro"]) for (const word of words(level)) {
    const definition = word.definition;
    assert.ok(/^[A-Z][A-Za-z0-9 ,;:'()\-./%]*\.$/.test(definition) && definition.length >= 15 && definition.length <= 200, `${word.term}: ${definition}`);
    assert.ok(!new RegExp(`(?<![A-Za-z])${word.term}(?![A-Za-z])`, "i").test(definition), `${word.term} defines itself`);
    assert.ok(!seen.has(definition.toLowerCase()), `${word.term} has the same definition as ${seen.get(definition.toLowerCase())}`);
    seen.set(definition.toLowerCase(), word.term);
  }
  const client = text("src/modules/english-words/client.tsx");
  assert.match(client, /\{gloss === "en" \? <span className=\{styles\.definition\} lang="en">\{word\.definition\}<\/span> : <>/,
    "the card shows it in English, marked as English, and the Mongolian translation and meaning otherwise");
  assert.match(client, /<GlossSwitch gloss=\{gloss\} onChange=\{setGloss\} \/>/);
});

test("the Vocabulary bank shows the deck's English definition for words added from the decks, under one shared switch", async () => {
  const { englishDefinition } = await import("../src/modules/english-words/content.ts");
  const first = words("basic")[0], last = words("pro").at(-1);
  assert.equal(englishDefinition(first.term), first.definition);
  assert.equal(englishDefinition("  " + last.term.toUpperCase() + " "), last.definition, "found by the folded term");
  assert.equal(englishDefinition("not a deck word"), null);
  const service = text("src/modules/vocabulary/service.ts");
  assert.match(service, /definition: row\.sourceName === ENGLISH_BANK_SOURCE \? englishDefinition\(row\.term\) : null,/, "only words that came from the decks");
  const gloss = text("src/modules/vocabulary/gloss.tsx");
  assert.match(gloss, /useSyncExternalStore\(subscribe, stored, \(\): WordGloss => "mn"\)/, "Mongolian until this browser chose English");
  const vocabulary = text("src/modules/vocabulary/client.tsx");
  assert.match(vocabulary, /<Quiz userId=\{userId\} words=\{glossed\}/);
  assert.match(vocabulary, /<StudyCard words=\{glossed\}/);
  assert.match(vocabulary, /<Library words=\{words\}/, "an edit starts from the saved translation, not the shown meaning");
});

test("an add request is exactly { level, ids } with 1–50 distinct word ids", () => {
  const ids = words("basic").slice(0, 3).map(word => word.id);
  assert.deepEqual(readEnglishAdd({ level: "basic", ids }), { level: "basic", ids });
  assert.deepEqual(readEnglishAdd({ ids, level: "pro" }), { level: "pro", ids });
  const many = words("basic").slice(0, ENGLISH_WORDS_PER_ADD + 1).map(word => word.id);
  for (const bad of [null, [], {}, { level: "basic" }, { level: "free", ids }, { level: "basic", ids: [] }, { level: "basic", ids: [ids[0], ids[0]] },
    { level: "basic", ids: ["abandon"] }, { level: "basic", ids, words: [{ term: "x" }] }, { level: "basic", ids: many }, { level: "basic", ids: ids[0] }]) {
    assert.equal(readEnglishAdd(bad), null, JSON.stringify(bad)?.slice(0, 80));
  }
  assert.equal(readEnglishAdd({ level: "basic", ids: many.slice(0, ENGLISH_WORDS_PER_ADD) })?.ids.length, ENGLISH_WORDS_PER_ADD, "a whole lesson in one request");
  assert.deepEqual(ENGLISH_WORD_LEVELS.map(level => level.id), ["basic", "pro"]);
  assert.ok(Object.values(ENGLISH_BANK_DECK).every(name => name.length <= 40), "bank deck names fit the deck name limit");
});

test("the page path keeps the tab it came from; other tabs are not English", () => {
  assert.equal(englishWordsPath("sat"), "/labs/english-words?exam=sat");
  assert.equal(englishWordsPath("toefl", "pro"), "/labs/english-words?exam=toefl&level=pro");
  assert.ok(["ielts", "toefl", "sat"].every(isEnglishWordExam));
  assert.ok(!["jlpt", "eesh", ""].some(isEnglishWordExam));
});

test("server rules: same origin, plan per level, open during a timed sitting, the server's own words into the bank", () => {
  const route = text("src/app/api/labs/english-words/route.ts");
  assert.match(route, /checkOrigin\(request\);\s+const user = await apiUser\(request\);/);
  assert.match(route, /readJson\(request, ENGLISH_WORDS_BODY_BYTES\)/);
  const service = text("src/modules/english-words/service.ts");
  assert.match(service, /^import "server-only";/);
  assert.match(service, /ENGLISH_WORD_EXAMS\.some\(exam => planWorkshopFor\(plan, exam\)\)/, "Basic: any plan with the IELTS, TOEFL or SAT Workshop");
  assert.match(service, /pro: plans\.some\(plan => plan\?\.tier === "pro"\)/, "Pro: one of them is a Pro plan");
  assert.match(service, /startsAt: \{ lte: now \}, endsAt: \{ gt: now \}/, "only active plans");
  const require = service.slice(service.indexOf("async function requireLevel"), service.indexOf("async function savedIds"));
  assert.match(require, /ApiError\(403/);
  // The decks stay open during a timed sitting (owner 2026-12-15).
  assert.doesNotMatch(service, /activeTimedSitting/);
  const add = service.slice(service.indexOf("export async function addEnglishWords"));
  assert.match(add, /readEnglishAdd\(body\)[\s\S]*await requireLevel\(userId, input\.level\)[\s\S]*englishWords\(input\.level, input\.ids\)/);
  assert.match(add, /words\.length !== input\.ids\.length\) throw new ApiError\(400/);
  assert.match(add, /term: word\.term, translation: word\.translation, example: null/, "the words come from the server's deck");
  assert.match(add, /await addWords\(userId,/, "the bank's own duplicate and size rules");
  assert.match(text("src/modules/vocabulary/service.ts"), /export async function addWords\(userId: string, input:/);
  // The page checks the plan before it reads the deck; a timed sitting does not close it.
  const page = text("src/app/labs/english-words/page.tsx");
  assert.ok(page.indexOf("englishWordAccess(user.id)") < page.indexOf("openEnglishWords(user.id, level)"));
  assert.doesNotMatch(page, /activeTimedSitting/);
  assert.match(page, /export const dynamic = "force-dynamic"/);
  // The browser never loads the deck files or the server code.
  const client = text("src/modules/english-words/client.tsx");
  assert.match(client, /^"use client";/);
  assert.doesNotMatch(client, /from "\.\/(content|service)"|node:fs|dangerouslySetInnerHTML|window\.confirm/);
});

test("the IELTS, TOEFL and SAT tabs have the tile, inside the Workspace's Workshop tab", () => {
  const workshop = text("src/app/workspace/workshop/page.tsx");
  for (const exam of ["ielts", "toefl", "sat"]) assert.match(workshop, new RegExp(`\\{wordsTile\\("${exam}"\\)\\}`), exam);
  assert.equal(workshop.match(/\{wordsTile\(/g).length, 3);
  const paths = text("src/modules/workspace/paths.ts");
  assert.equal(paths.match(/pathname === "\/labs\/english-words"/g).length, 2, "in the Workspace and under its Workshop tab");
  assert.match(text("src/modules/sat-workshop/tile-art.tsx"), /\n  words: \{ label:/);
});
