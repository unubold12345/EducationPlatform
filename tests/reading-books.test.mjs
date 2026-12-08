import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import {
  BOOK_CHARS_PER_WORD, BOOK_LIMITS, BOOK_SLOTS, BOOK_SLUG, BOOK_SLOTS_FOR_SALE, LIBRARY_PATH, assignBookSlugs, bookCapacity, bookHref, bookPages, bookScript,
  bookSlugBase, bookTooLong, bookWords, buildBook, cleanBookText, findPart, partHref, partLabel, practiceHref, readBookShelf, readBookUpload, readPartAddress,
  readPartNumber, readSlotRequest, splitParts,
} from "../src/modules/reading-lab/books.ts";
import { BOOK_EXTRA_PRICE, CREDIT_COSTS, bookExtraCredits, creditRange, readingPracticeHold } from "../src/modules/credits/pricing.ts";
import { READING_LIMITS } from "../src/modules/reading-lab/contracts.ts";
import { readSavedPractice } from "../src/modules/reading-lab/state.ts";
import { publicGroups } from "../src/modules/reading-lab/contracts.ts";
import { readingSamples } from "../src/modules/reading-lab/samples.ts";
import { allPlans } from "../src/modules/subscriptions/plans.ts";
import { workspaceTab } from "../src/modules/workspace/paths.ts";

const text = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const prose = words => Array.from({ length: words }, (_, index) => index % 12 === 11 ? "end." : "word").join(" ");

test("book uploads are free to 150,000 words, cost 50 per started 10,000 above, and stop at 200,000", () => {
  assert.equal(BOOK_LIMITS.freeWords, 150_000);
  assert.equal(BOOK_LIMITS.maxWords, 200_000);
  assert.deepEqual(BOOK_EXTRA_PRICE, { perWords: 10_000, credits: 50 });
  assert.equal(bookExtraCredits(0), 0);
  assert.equal(bookExtraCredits(150_000), 0);
  assert.equal(bookExtraCredits(150_001), 50);
  assert.equal(bookExtraCredits(160_000), 50);
  assert.equal(bookExtraCredits(160_001), 100);
  assert.equal(bookExtraCredits(199_999), 250);
  assert.equal(bookExtraCredits(200_000), 250);
  // Never above the listed maximum, and a broken count prices as the maximum.
  assert.equal(bookExtraCredits(10_000_000), 250);
  assert.equal(bookExtraCredits(Number.NaN), 250);
  assert.equal(CREDIT_COSTS["book-extra-words"], 250);
  assert.deepEqual(creditRange("book-extra-words"), { min: 50, max: 250 });
  assert.equal(bookTooLong(200_000), null);
  assert.equal(bookTooLong(200_001), "Ном хэт урт байна. Хэсэглэн оруулна уу.");
  // 150,000 words is about 600 pages.
  assert.equal(bookPages(150_000), 600);
});

test("Pro includes three book slots; two more can be bought with 300 yellow credits each", () => {
  assert.deepEqual(BOOK_SLOTS, { included: 3, max: 5, credits: 300 });
  assert.equal(BOOK_SLOTS_FOR_SALE, 2);
  assert.equal(bookCapacity(false, 0), 0);
  // Bought slots wait, locked, while Pro is off.
  assert.equal(bookCapacity(false, 2), 0);
  assert.equal(bookCapacity(true, 0), 3);
  assert.equal(bookCapacity(true, 1), 4);
  assert.equal(bookCapacity(true, 2), 5);
  assert.equal(bookCapacity(true, 9), 5);
  assert.equal(bookCapacity(true, -1), 3);
});

test("words are counted by spaces, CJK by characters at the checked rates", () => {
  assert.deepEqual(BOOK_CHARS_PER_WORD, { ja: 2, zh: 1.5, ko: 2 });
  assert.equal(bookScript("The cat sat on the mat."), "latin");
  assert.equal(bookWords("The cat sat on the mat — again!"), 7);
  assert.equal(bookScript("Монгол хэлээр бичсэн ном."), "latin");
  assert.equal(bookWords("Монгол хэлээр бичсэн ном."), 4);
  assert.equal(bookScript("私は学生です。毎日学校に行きます。"), "ja");
  assert.equal(bookWords("私は学生です。"), Math.ceil(6 / 2));
  assert.equal(bookScript("我是学生。我每天去学校。"), "zh");
  assert.equal(bookWords("我是学生。"), Math.ceil(4 / 1.5));
  assert.equal(bookScript("저는 학생입니다. 매일 학교에 가요."), "ko");
  assert.equal(bookWords("저는 학생입니다."), Math.ceil(7 / 2));
  // Latin words inside a CJK book still count as words.
  assert.equal(bookWords("Harry と ロン", "ja"), 1 + Math.ceil(3 / 2));
});

test("long chapters are split at paragraph breaks into parts that Reading Lab can read whole", () => {
  assert.equal(BOOK_LIMITS.partChars, READING_LIMITS.textChars);
  const paragraph = "A sentence of the chapter goes on here. ".repeat(50).trim();
  const chapter = Array.from({ length: 60 }, () => paragraph).join("\n\n");
  const parts = splitParts(chapter);
  assert.ok(parts.length >= 2);
  for (const part of parts) assert.ok(part.length <= READING_LIMITS.textChars);
  // Nothing is lost but the breaks it was cut at, and parts are of about equal size (no tiny tail).
  assert.equal(parts.join("\n\n"), chapter);
  assert.ok(Math.min(...parts.map(part => part.length)) > Math.max(...parts.map(part => part.length)) * 0.5);
  // A text with no breaks at all is still cut under the bound.
  for (const part of splitParts("x".repeat(100_000))) assert.ok(part.length <= READING_LIMITS.textChars);
  assert.deepEqual(splitParts("short"), ["short"]);
  assert.deepEqual(splitParts(""), []);
});

test("the server builds the stored book itself: clean text, numbered parts, counted words", () => {
  const long = Array.from({ length: 30 }, () => prose(400)).join("\n\n");
  const book = buildBook([
    { title: "  Chapter\n One ", text: "Line one\r\nline two\u0000\n\n\n\nnext" },
    { title: "", text: "   " },
    { title: "Long", text: long },
  ]);
  assert.equal(book.script, "latin");
  assert.equal(book.chapters.length, 2, "empty chapters are dropped");
  assert.equal(book.chapters[0].title, "Chapter One");
  assert.equal(book.texts[0], "Line one\nline two\n\nnext");
  assert.ok(book.chapters[1].parts.length >= 2);
  assert.deepEqual(book.chapters.flatMap(chapter => chapter.parts.map(part => part.n)), book.texts.map((_, index) => index));
  assert.equal(book.words, book.chapters.reduce((sum, chapter) => sum + chapter.words, 0));
  assert.equal(book.words, 5 + 30 * 400);
  const found = findPart(book.chapters, 2);
  assert.equal(found?.chapter.title, "Long");
  assert.match(partLabel(found.chapter, found.part), /^Long · 2\/\d$/);
  assert.equal(partLabel(book.chapters[0], book.chapters[0].parts[0]), "Chapter One");
  assert.equal(findPart(book.chapters, 99), null);
  assert.equal(cleanBookText("exam-\nple  text"), "example text");
});

test("an upload request carries text only, within bounds, with a confirmed price and a request id", () => {
  const good = { title: "My book", author: "A. Writer", sourceKind: "epub", chapters: [{ title: "One", text: "Some text" }], confirm: null, requestId: "abcdef123456" };
  assert.deepEqual(readBookUpload(good), { ...good });
  assert.equal(readBookUpload({ ...good, file: "data:..." }), null, "no other fields, so no file");
  assert.equal(readBookUpload({ ...good, sourceKind: "docx" }), null);
  assert.equal(readBookUpload({ ...good, requestId: "short" }), null);
  assert.equal(readBookUpload({ ...good, chapters: [] }), null);
  assert.equal(readBookUpload({ ...good, title: "   " }), null);
  assert.equal(readBookUpload({ ...good, confirm: -5 }), null);
  assert.equal(readBookUpload({ ...good, confirm: 1.5 }), null);
  assert.equal(readBookUpload({ ...good, chapters: Array.from({ length: BOOK_LIMITS.chapters + 1 }, () => ({ title: "x", text: "y" })) }), null);
  assert.equal(readBookUpload({ ...good, chapters: [{ title: "x", text: "y".repeat(BOOK_LIMITS.totalChars + 1) }] }), null);
  assert.equal(readBookUpload({ ...good, chapters: [{ title: "x", text: "y", extra: 1 }] }), null);
  assert.equal(readBookUpload({ ...good, author: undefined, confirm: undefined }).author, null);
  // A 200,000-word book's text, as JSON, fits the body bound, which stays under Vercel's 4.5 MB.
  assert.ok(BOOK_LIMITS.bodyBytes < 4.5 * 1024 * 1024);
  assert.ok(BOOK_LIMITS.totalChars * 2 <= BOOK_LIMITS.bodyBytes);
  assert.deepEqual(readSlotRequest({ requestId: "abcdef123456" }), { requestId: "abcdef123456" });
  assert.equal(readSlotRequest({ requestId: "abcdef123456", credits: 0 }), null);
  assert.equal(readPartNumber("3"), 3);
  assert.equal(readPartNumber("-1"), null);
  assert.equal(readPartNumber("1e3"), null);
});

test("a chapter practice is priced like any Reading Lab practice of that length", () => {
  // Harry Potter 1 runs about 26,000 characters a chapter: 12 questions hold 24 credits.
  assert.equal(readingPracticeHold(26_000, 0, 12), 24);
  assert.ok(readingPracticeHold(READING_LIMITS.textChars, 0, 12) <= 28);
});

test("the shelf reader and saved practices keep the book link", () => {
  const book = { id: "abcdefghij12", slug: "t", title: "T", author: null, sourceKind: "pdf", script: "latin", words: 10, chapters: [{ title: "c", words: 10, parts: [{ n: 0, chars: 50, words: 10 }] }], extraCredits: 0, createdAt: 1 };
  const shelf = readBookShelf({ pro: true, books: [book, { id: "bad" }, { ...book, id: "abcdefghij13", slug: "../t" }], capacity: 3, bought: 0, canBuy: false, yellow: 0 });
  assert.equal(shelf?.books.length, 1, "a broken book, or one without a clean address, is left out");
  assert.equal(shelf?.books[0].slug, "t");
  const sample = readingSamples[0];
  const first = sample.sections[0];
  const practice = readSavedPractice({
    id: "abcdefghij12", title: "T", language: "mn", sourceName: "Book · c", sourceKind: "book", createdAt: 1, updatedAt: 2,
    paragraphs: sample.paragraphs.slice(0, first.paragraphCount), groups: publicGroups(sample.groups.slice(0, first.groupCount)),
    state: null, book: { id: "abcdefghij34", part: 3 },
  });
  assert.deepEqual(practice?.book, { id: "abcdefghij34", part: 3 });
});

test("a book's address is its title in lower-case ASCII, unique on the student's shelf", () => {
  assert.equal(bookSlugBase("Harry Potter and the Philosopher's Stone"), "harry-potter-and-the-philosophers-stone");
  assert.equal(bookSlugBase("  The Great Gatsby!  "), "the-great-gatsby");
  assert.equal(bookSlugBase("Les Misérables"), "les-miserables");
  assert.equal(bookSlugBase("Тунгалаг Тамир"), "tungalag-tamir");
  assert.equal(bookSlugBase("Үүрийн гэгээ"), "uuriin-gegee");
  assert.equal(bookSlugBase("Война и мир"), "voina-i-mir");
  // A title with no Latin or Cyrillic letters, and the reserved "add" page, still get an address.
  assert.equal(bookSlugBase("ノルウェイの森"), "book");
  assert.equal(bookSlugBase("Add"), "add-book");
  // Long titles stop at the last whole word within 60 characters; one long word is cut.
  const long = bookSlugBase("A Very Long Title That Keeps Going Well Past The Sixty Character Limit Of Addresses");
  assert.equal(long, "a-very-long-title-that-keeps-going-well-past-the-sixty");
  assert.equal(bookSlugBase("x".repeat(90)), "x".repeat(60));
  for (const title of ["Harry Potter and the Philosopher's Stone", "Тунгалаг Тамир", "ノルウェイの森", "x".repeat(90), "--", "Add"]) {
    const slug = bookSlugBase(title);
    assert.ok(BOOK_SLUG.test(slug) && slug.length <= 60, title);
  }
  // The oldest book keeps the plain address; later copies of the title get -2, -3 in the order they were added.
  const slugs = assignBookSlugs([
    { id: "c", title: "Harry Potter", createdAt: 3 }, { id: "a", title: "Harry Potter", createdAt: 1 }, { id: "b", title: "harry potter!", createdAt: 2 }, { id: "d", title: "Dune", createdAt: 4 },
  ]);
  assert.deepEqual(Object.fromEntries(slugs), { a: "harry-potter", b: "harry-potter-2", c: "harry-potter-3", d: "dune" });
  assert.equal(assignBookSlugs([{ id: "a", title: "Harry Potter 2", createdAt: 1 }, { id: "b", title: "Harry Potter", createdAt: 2 }, { id: "c", title: "Harry Potter", createdAt: 3 }]).get("c"), "harry-potter-3");
  // A part's address counts from 1; anything else is not a part.
  assert.equal(LIBRARY_PATH, "/labs/library");
  assert.equal(bookHref("dune"), "/labs/library/dune");
  assert.equal(partHref("dune", 0), "/labs/library/dune/1");
  assert.equal(practiceHref("dune", 4), "/labs/library/dune/5/practice");
  assert.equal(readPartAddress("1"), 0);
  assert.equal(readPartAddress("12"), 11);
  for (const value of ["0", "-1", "01", "1.5", "1e3", "12345", "", null, 3]) assert.equal(readPartAddress(value), null, String(value));
});

test("the library is a Workshop page for every Pro plan: a shelf, a page per book, per part and per practice", () => {
  // Owner requests 2026-11-23: in the IELTS, TOEFL and SAT Workshops (not a Workspace tab), separate pages, nothing inline.
  const shelf = text("src/app/labs/library/page.tsx");
  assert.match(shelf, /if \(!readingLabEnabled\(\)\) notFound\(\);\s+const session = await getSession\(\);\s+if \(!session\) return <ShelfView shelf=\{null\}/);
  for (const route of ["add/page.tsx", "[book]/page.tsx", "[book]/[part]/page.tsx", "[book]/[part]/practice/page.tsx"]) {
    const page = text("src/app/labs/library/" + route);
    assert.match(page, /if \(!readingLabEnabled\(\)\) notFound\(\);/, route);
    assert.match(page, /redirect\(LIBRARY_PATH\)/, route);
  }
  assert.match(text("src/app/labs/library/add/page.tsx"), /if \(!shelf\.pro\) redirect\(LIBRARY_PATH\);/);
  // A book's text and its part's summaries are read on the server only with Pro; another student's address is simply not found.
  assert.match(text("src/app/labs/library/[book]/[part]/page.tsx"), /found\.shelf\.pro\s+\? await Promise\.all\(\[\s*readBookPart\(found\.userId, found\.book\.id, found\.n\)\.then\(part => part\.text\), partSummaries\(found\.userId, found\.book\.id, found\.n\),\s*partHighlights\(found\.userId, found\.book\.id, found\.n\),\s*\]\)\s+: \[null, \[\], \[\]\]/);
  assert.match(text("src/modules/reading-lab/books-service.ts"), /export const findShelfBook = cache\(async \(userId: string, slug: string\) => \{\s+const shelf = await bookShelf\(userId\);/);
  // Book cards and the contents are links to pages: no chapter list opens inside the shelf.
  const view = text("src/modules/reading-lab/library-view.tsx");
  assert.match(view, /<Link className=\{ui\.card\} href=\{bookHref\(book\.slug\)\}/);
  assert.match(view, /<Link className=\{ui\.tocRow\} href=\{partHref\(book\.slug, part\.n\)\}/);
  assert.doesNotMatch(view + text("src/modules/reading-lab/library-client.tsx"), /<details|aria-expanded|window\.confirm/);
  // One tile in each of the IELTS, TOEFL and SAT Workshop tabs, and no Workspace tab or page.
  const workshop = text("src/app/workspace/workshop/page.tsx");
  assert.match(workshop, /const libraryTile = \(exam: "ielts" \| "toefl" \| "sat"\) => <Link className="workshop-tile" href="\/labs\/library"/);
  for (const exam of ["ielts", "toefl", "sat"]) assert.match(workshop, new RegExp(`libraryTile\\("${exam}"\\)`), exam);
  assert.equal(workspaceTab("/labs/library"), "workshop");
  assert.equal(workspaceTab("/labs/library/harry-potter/3/practice"), "workshop");
  assert.equal(workspaceTab("/workspace/library"), null);
  assert.ok(!existsSync(new URL("../src/app/workspace/library", import.meta.url)));
  assert.doesNotMatch(text("src/modules/workspace/shell.tsx"), /library/);
  // Sign-in may return to a library page, and only to one in the library's address shape.
  const line = text("src/lib/return-path.ts").split("\n").find(row => row.includes("labs\\/library"));
  const returns = new RegExp(line.match(/if \(\/(.+)\/\.test\(value\)\)/)[1]);
  for (const path of ["/labs/library", "/labs/library/add", "/labs/library/harry-potter", "/labs/library/harry-potter-2/12", "/labs/library/dune/3/practice"]) assert.ok(returns.test(path), path);
  for (const path of ["/labs/library/", "/labs/library/Dune", "/labs/library/dune/0", "/labs/library/dune/3/quiz", "/labs/library/../admin", "/labs/library//x", "/labs/libraryx"]) assert.ok(!returns.test(path), path);
  // The Reading Lab has no books and, since 2026-12-08 (owner: hint text), no link to the library either: the Workshop tile is the way in.
  const lab = text("src/modules/reading-lab/client.tsx");
  assert.doesNotMatch(lab, /BookShelfSection|books-client|library-client/);
  assert.doesNotMatch(lab, /\/labs\/library/);
  assert.doesNotMatch(text("src/app/labs/ielts-reading/page.tsx"), /bookLibrary|books=/);
  // Access is by tier: every Pro plan on sale opens the library, Basic plans do not.
  const pro = allPlans.filter(plan => plan.tier === "pro").map(plan => plan.program);
  for (const program of ["ielts_pro", "toefl_pro", "sat_pro"]) assert.ok(pro.includes(program), program);
  for (const program of ["ielts_basic", "toefl_basic", "sat_basic", "jlpt_basic", "hsk_basic", "topik_basic"]) assert.ok(!pro.includes(program), program);
  for (const route of ["route.ts", "slots/route.ts", "[id]/route.ts", "[id]/parts/[part]/route.ts", "[id]/parts/[part]/practice/route.ts", "[id]/parts/[part]/vocabulary/route.ts"]) {
    assert.match(text("src/app/api/workspace/books/" + route), /checkOrigin\(request\)|export async function GET/, route);
  }
});

test("server rules: Pro on every book route but delete, yellow-only slots, wallet lock, ledger-held fee", () => {
  const service = text("src/modules/reading-lab/books-service.ts");
  const access = text("src/modules/reading-lab/book-access.ts");
  assert.match(access, /tier === "pro"/);
  for (const name of ["uploadBook", "buyBookSlot", "ownPart"]) {
    const body = service.slice(service.indexOf(`function ${name}`));
    assert.match(body.slice(0, 900), /requireBookPlan\(userId\)/, name);
  }
  // Slots take only purchased credits, with a compare-and-set under the student's wallet lock, once per request id.
  assert.match(service, /"used" \+ \$\{credits\} <= "purchased"/);
  assert.match(service, /SELECT "userId" FROM "CreditWallet" WHERE "userId" = \$\{userId\} FOR UPDATE/);
  assert.match(service, /userId_requestId: \{ userId, requestId: input\.requestId \}/);
  // The extra-word fee is held in the credit ledger and charged only when the request carries that same price.
  assert.match(service, /price > 0 && input\.confirm !== price/);
  assert.match(service, /chargeCredits\(userId, "book-extra-words"/);
  // Practices from a book do not count toward the plan's library, and a book's practice retry needs Pro.
  const reading = text("src/modules/reading-lab/service.ts");
  assert.match(reading, /const LIBRARY = \{ bookId: null \}/);
  assert.match(reading, /if \(row\.bookId\) await requireBookPlan\(userId\)/);
  // The migration only adds.
  const migration = text("prisma/migrations/20261123120000_reading_books/migration.sql");
  assert.doesNotMatch(migration, /\bDROP\b|\bRENAME\b|ALTER COLUMN/i);
});
