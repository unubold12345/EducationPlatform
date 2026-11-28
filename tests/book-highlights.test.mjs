import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  HIGHLIGHT_LIMITS, highlightAt, mergeHighlight, paragraphs, placeHighlight, readHighlightRequest, readSavedHighlight, readSavedHighlights,
} from "../src/modules/reading-lab/book-highlights.ts";

const text = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const PART = "Mr. and Mrs. Dursley were proud.\n\nThey were the last people\nyou would expect.\n\n\nNonsense, said he.";

test("paragraphs match the page's split at blank lines, with where each starts", () => {
  const list = paragraphs(PART);
  assert.deepEqual(list.map(item => item.text), PART.split(/\n{2,}/));
  for (const item of list) assert.equal(PART.slice(item.at, item.at + item.text.length), item.text);
  assert.deepEqual(list.map(item => item.at), [0, 34, 80]);
  assert.deepEqual(paragraphs(""), [{ at: 0, text: "" }]);
  assert.deepEqual(paragraphs("\n\nA"), [{ at: 0, text: "" }, { at: 2, text: "A" }]);
});

test("a highlight request is exactly { start, end, text } with whole positions", () => {
  assert.deepEqual(readHighlightRequest({ start: 3, end: 9, text: "and Mr" }), { start: 3, end: 9, text: "and Mr" });
  for (const bad of [null, [], {}, { start: 3, end: 9 }, { start: 3, end: 9, text: "x", extra: 1 }, { start: -1, end: 9, text: "x" }, { start: 9, end: 9, text: "x" },
    { start: 9, end: 3, text: "x" }, { start: 1.5, end: 9, text: "x" }, { start: "1", end: 9, text: "x" }, { start: 0, end: 9, text: 5 },
    { start: 0, end: 9, text: "x".repeat(HIGHLIGHT_LIMITS.chars * 2 + 1) }]) assert.equal(readHighlightRequest(bad), null, JSON.stringify(bad)?.slice(0, 60));
});

test("a highlight is placed only on the student's own selection, trimmed and widened to whole words", () => {
  // Trimmed of spaces, the same words as selected; a drag ending inside a word keeps the whole word.
  assert.deepEqual(placeHighlight(PART, 3, 16, "and Mrs. Dur"), { start: 4, end: 20, text: "and Mrs. Dursley" });
  assert.deepEqual(placeHighlight(PART, 0, 10, "Mr. and Mr"), { start: 0, end: 11, text: "Mr. and Mrs" });
  // Across paragraphs: the browser's selection has its own line breaks; spaces are compared collapsed.
  assert.deepEqual(placeHighlight(PART, 21, 50, "were proud.\nThey were the la"), { start: 21, end: 52, text: "were proud.\n\nThey were the last" });
  // Not the selected words, outside the part, too short or too long.
  assert.equal(placeHighlight(PART, 4, 19, "something else"), "missing");
  assert.equal(placeHighlight(PART, 4, PART.length + 1, "x"), "missing");
  assert.equal(placeHighlight(PART, 30, 30, ""), "missing");
  assert.equal(placeHighlight(PART, 32, 35, "T"), "short");
  const long = "word ".repeat(400);
  assert.equal(placeHighlight(long, 0, HIGHLIGHT_LIMITS.chars + 5, long.slice(0, HIGHLIGHT_LIMITS.chars + 5)), "long");
  assert.deepEqual(placeHighlight(long, 0, HIGHLIGHT_LIMITS.chars - 3, long.slice(0, HIGHLIGHT_LIMITS.chars - 3)), { start: 0, end: HIGHLIGHT_LIMITS.chars - 1, text: long.slice(0, HIGHLIGHT_LIMITS.chars - 1) });
  // Widening past the limit is refused rather than cut.
  const edge = "a".repeat(HIGHLIGHT_LIMITS.chars + 10);
  assert.equal(placeHighlight(edge, 5, 50, edge.slice(5, 50)), "long");
  // Japanese and Chinese have no spaces: the selection is kept as it is.
  const ja = "吾輩は猫である。名前はまだ無い。";
  assert.deepEqual(placeHighlight(ja, 3, 5, "猫で", "ja"), { start: 3, end: 5, text: "猫で" });
  assert.deepEqual(placeHighlight("Монгол хэл сурна", 2, 8, "нгол х", "latin"), { start: 0, end: 10, text: "Монгол хэл" });
});

test("a new highlight joins the saved ones it overlaps; one inside a saved highlight is already there", () => {
  const saved = [{ id: "a", start: 10, end: 20 }, { id: "b", start: 30, end: 40 }, { id: "c", start: 50, end: 60 }];
  assert.deepEqual(mergeHighlight(saved, 0, 5), { start: 0, end: 5, replaces: [], covered: null });
  assert.deepEqual(mergeHighlight(saved, 15, 35), { start: 10, end: 40, replaces: ["a", "b"], covered: null });
  assert.deepEqual(mergeHighlight(saved, 20, 30), { start: 20, end: 30, replaces: [], covered: null }, "touching is not overlapping");
  assert.deepEqual(mergeHighlight(saved, 32, 38), { start: 30, end: 40, replaces: ["b"], covered: "b" });
  assert.equal(highlightAt(saved, 35)?.id, "b");
  assert.equal(highlightAt(saved, 40)?.id, "b", "a click at a highlight's end is on it");
  assert.equal(highlightAt(saved, 45), null);
});

test("the page reads only well-formed highlights from a reply, in reading order", () => {
  const one = { id: "h1", start: 4, end: 19, text: "and Mrs. Dursley", createdAt: 1_764_000_000_000 };
  assert.deepEqual(readSavedHighlight(one), one);
  for (const bad of [null, { ...one, id: "" }, { ...one, text: "" }, { ...one, end: 4 }, { ...one, start: -1 }, { ...one, createdAt: "now" }]) assert.equal(readSavedHighlight(bad), null);
  assert.deepEqual(readSavedHighlights([{ ...one, id: "h2", start: 30, end: 40 }, one, { bad: true }]).map(item => item.id), ["h1", "h2"]);
  assert.equal(readSavedHighlights({}), null);
});

test("server rules: same origin, Pro and ownership, the server's own copy, one book at a time, delete scoped to the student", () => {
  for (const route of ["highlights/route.ts", "highlights/[highlight]/route.ts"]) {
    assert.match(text("src/app/api/workspace/books/[id]/parts/[part]/" + route), /checkOrigin\(request\);\s+const user = await apiUser\(request\);/, route);
  }
  const service = text("src/modules/reading-lab/books-service.ts");
  const save = service.slice(service.indexOf("export async function saveBookHighlight"), service.indexOf("export async function deleteBookHighlight"));
  assert.match(save, /await ownPart\(userId, id, n\)/, "Pro and the student's own book");
  assert.match(save, /placeHighlight\(text, input\.start, input\.end, input\.text, book\.script\)/);
  assert.match(save, /text: text\.slice\(merged\.start, merged\.end\)/, "the stored text is the server's");
  assert.match(save, /FOR UPDATE/);
  assert.match(save, /HIGHLIGHT_LIMITS\.perBook/);
  const remove = service.slice(service.indexOf("export async function deleteBookHighlight"));
  assert.match(remove, /deleteMany\(\{ where: \{ id: highlightId, userId, bookId: id, part: n \} \}\)/);
  // Pages read highlights only with Pro, like the text.
  assert.match(text("src/app/labs/library/[book]/[part]/page.tsx"), /found\.shelf\.pro[\s\S]*partHighlights\(/);
  assert.match(text("src/app/labs/library/[book]/page.tsx"), /found\.shelf\.pro \? await bookHighlights\(/);
});

test("the table only adds and goes with its book; highlight colours are global CSS", () => {
  const sql = text("prisma/migrations/20261128120000_reading_book_highlights/migration.sql");
  assert.doesNotMatch(sql, /DROP|ALTER TABLE "(?!ReadingBookHighlight)/);
  assert.match(sql, /REFERENCES "ReadingBook"\("id"\) ON DELETE CASCADE/);
  assert.match(sql, /REFERENCES "User"\("id"\) ON DELETE CASCADE/);
  // A CSS module renames a ::highlight() name, so the colours live in the global Workspace sheet.
  assert.doesNotMatch(text("src/modules/reading-lab/library.module.css"), /::highlight\([^)]/);
  assert.match(text("src/modules/workspace/workspace.css"), /::highlight\(book-highlight\)/);
  const reader = text("src/modules/reading-lab/library-reader.tsx");
  assert.match(reader, /const PAINT = "book-highlight", FOCUS = "book-highlight-focus"/);
  assert.doesNotMatch(reader + text("src/modules/reading-lab/library-passage.tsx"), /<details|aria-expanded|window\.confirm|dangerouslySetInnerHTML/);
});
