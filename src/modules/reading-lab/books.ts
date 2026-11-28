// Workshop → Номын сан (IELTS, TOEFL and SAT Pro; first the Reading Lab "Өөрийн ном", owner decisions 2026-11-23): a Pro
// student keeps up to five of their own books (EPUB or a text-layer PDF) as Reading Lab material. The browser extracts the text and splits it into chapters; the server
// trusts none of its counts and builds the stored book again with these rules. Pure (no "server-only", no
// "use client"), so the page, the server and the unit tests share them.
import { READING_LIMITS } from "./contracts.ts";

export const BOOK_LIMITS = {
  /** Owner rule: uploads are free up to this many (English-equivalent) words, about 600 pages. */
  freeWords: 150_000,
  /** Owner rule: above this a book is refused; between the two it costs extra credits (`bookExtraCredits`). */
  maxWords: 200_000,
  /** The words a printed page is taken to hold, for the "about N pages" line (150,000 words ≈ 600 pages). */
  wordsPerPage: 250,
  /** A book with less text than this is not worth a slot (and is almost always a scanned PDF). */
  minChars: 2_000,
  title: 200,
  author: 200,
  chapterTitle: 160,
  chapters: 400,
  /**
   * One stored part is read by the existing Reading Lab practice code, whose material bound is 45,000 characters;
   * longer chapters are split at paragraph breaks into parts no longer than this.
   */
  partChars: READING_LIMITS.textChars,
  /** A part shorter than this cannot make a practice (Reading Lab's own minimum). */
  practiceMinChars: READING_LIMITS.minSourceChars,
  /** Every character of the longest Chinese/Korean book (UTF-8) plus JSON overhead stays under this body size, and under Vercel's 4.5 MB. */
  bodyBytes: 3_800_000,
  /** The total text the server accepts before it counts words: far above any book under `maxWords`. */
  totalChars: 1_800_000,
} as const;

/**
 * Book slots (owner rules 2026-11-23): Pro includes 3; with all of them full the student may buy one more for
 * `credits` purchased ("yellow") credits, permanently, like vocabulary space, up to `max` books in all.
 */
export const BOOK_SLOTS = { included: 3, max: 5, credits: 300 } as const;
export const BOOK_SLOTS_FOR_SALE = BOOK_SLOTS.max - BOOK_SLOTS.included;

/** How many books the student may keep: Pro's included slots plus the ones bought (bought slots wait while Pro is off). */
export function bookCapacity(pro: boolean, bought: number) {
  if (!pro) return 0;
  const extra = Number.isSafeInteger(bought) && bought > 0 ? Math.min(bought, BOOK_SLOTS_FOR_SALE) : 0;
  return BOOK_SLOTS.included + extra;
}

/**
 * Words are counted the way a student would count pages: languages written with spaces by their words; Japanese,
 * Chinese and Korean by characters, converted to English-equivalent words. Checked (2026-11-23) on the 3,000
 * example sentences of the site's JLPT, HSK and TOPIK decks against their Mongolian translations (Mongolian runs
 * about 0.8 English words a word): Japanese about 2.1 characters a word, Chinese 1.1–1.4, Korean 1.9 Hangul
 * syllables. Book prose runs longer than deck sentences, so Chinese is taken at 1.5 and Korean at 2.
 */
export const BOOK_CHARS_PER_WORD = { ja: 2, zh: 1.5, ko: 2 } as const;
export type BookScript = "latin" | keyof typeof BOOK_CHARS_PER_WORD;

const HAN = /[㐀-䶿一-鿿豈-﫿]/g;
const KANA = /[぀-ヿㇰ-ㇿｦ-ﾟ]/g;
const HANGUL = /[가-힣ᄀ-ᇿ㄰-㆏]/g;
const ANY_CJK = /[㐀-䶿一-鿿豈-﫿぀-ヿㇰ-ㇿｦ-ﾟ가-힣ᄀ-ᇿ㄰-㆏]/g;
const WORD = /[\p{L}\p{N}]/u;
const count = (text: string, pattern: RegExp) => text.match(pattern)?.length ?? 0;

/** Which counting rule a whole book follows: Han characters count as Japanese when the book also has kana. */
export function bookScript(text: string): BookScript {
  const han = count(text, HAN), kana = count(text, KANA), hangul = count(text, HANGUL);
  const latin = text.replace(ANY_CJK, " ").split(/\s+/).filter(token => WORD.test(token)).length;
  const cjk = han + kana + hangul;
  if (!cjk || cjk < latin) return "latin";
  if (hangul >= han + kana) return "ko";
  return kana > (han + kana) * 0.05 ? "ja" : "zh";
}

/** English-equivalent words in `text`: spaced words, plus CJK characters at the book's rate (rounded up). */
export function bookWords(text: string, script: BookScript = bookScript(text)) {
  const han = count(text, HAN), kana = count(text, KANA), hangul = count(text, HANGUL);
  const spaced = text.replace(ANY_CJK, " ").split(/\s+/).filter(token => WORD.test(token)).length;
  const hanRate = script === "zh" ? BOOK_CHARS_PER_WORD.zh : BOOK_CHARS_PER_WORD.ja;
  return spaced + Math.ceil(han / hanRate + kana / BOOK_CHARS_PER_WORD.ja + hangul / BOOK_CHARS_PER_WORD.ko);
}

export const bookPages = (words: number) => Math.max(1, Math.round(words / BOOK_LIMITS.wordsPerPage));

/** The readable size check: null when the book fits, else the owner's message. */
export function bookTooLong(words: number) {
  return words > BOOK_LIMITS.maxWords ? "Ном хэт урт байна. Хэсэглэн оруулна уу." : null;
}

/** Text as stored: one line-break style, no control characters, trimmed lines, at most one blank line in a row. */
export function cleanBookText(raw: string) {
  return raw
    .replace(/\r\n?/g, "\n")
    .replace(/ /g, " ")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f​﻿]/g, "")
    .replace(/[ \t]+/g, " ")
    .replace(/ ?\n ?/g, "\n")
    // "exam-\nple" from a PDF line break is one word.
    .replace(/([a-z])-\n(?=[a-z])/g, "$1")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
const oneLine = (value: string, max: number) => {
  const line = value.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim();
  return line.length > max ? line.slice(0, max - 1).trimEnd() + "…" : line;
};

/**
 * Split a chapter into parts no longer than `max` characters, at paragraph breaks where it can (then line breaks,
 * then sentence ends, then anywhere), with parts of about equal length so none is a tiny tail.
 */
export function splitParts(text: string, max: number = BOOK_LIMITS.partChars): string[] {
  if (text.length <= max) return text ? [text] : [];
  const pieces = Math.ceil(text.length / max);
  const target = Math.ceil(text.length / pieces);
  const parts: string[] = [];
  let rest = text;
  while (rest.length > max) {
    const window = rest.slice(0, max);
    // The best break after the target length (so parts come out near equal), else the last one in the window.
    let cut = -1;
    for (const mark of ["\n\n", "\n", "。", ". ", "! ", "? ", " "]) {
      const after = window.indexOf(mark, Math.min(target, window.length - 1));
      const at = after >= 0 ? after : window.lastIndexOf(mark);
      if (at > max * 0.3) { cut = at + mark.length; break; }
    }
    if (cut <= 0) cut = max;
    parts.push(rest.slice(0, cut).trim());
    rest = rest.slice(cut).trim();
  }
  if (rest) parts.push(rest);
  return parts.filter(Boolean);
}

/** One stored part: where it sits in its chapter, and its size. `n` is its number across the whole book. */
export type BookPart = { n: number; chars: number; words: number };
export type BookChapter = { title: string; words: number; parts: BookPart[] };
/** What the server stores and the page shows about a book (the text itself is stored apart, compressed). */
export type BuiltBook = { script: BookScript; words: number; chars: number; chapters: BookChapter[]; texts: string[] };

/**
 * Build the stored book from the chapters a browser sent: clean every text, drop empty chapters, split long ones into
 * parts and count words with the book's script rule. Everything the price and the limits read comes from here.
 */
export function buildBook(chapters: readonly { title: string; text: string }[]): BuiltBook {
  const cleaned = chapters.map((chapter, index) => ({ title: oneLine(chapter.title, BOOK_LIMITS.chapterTitle) || `Бүлэг ${index + 1}`, text: cleanBookText(chapter.text) })).filter(chapter => chapter.text);
  const script = bookScript(cleaned.map(chapter => chapter.text).join("\n"));
  const texts: string[] = [];
  const built: BookChapter[] = cleaned.map(chapter => {
    const parts = splitParts(chapter.text).map(text => {
      texts.push(text);
      return { n: texts.length - 1, chars: text.length, words: bookWords(text, script) };
    });
    return { title: chapter.title, words: parts.reduce((sum, part) => sum + part.words, 0), parts };
  });
  return {
    script, chapters: built, texts,
    words: built.reduce((sum, chapter) => sum + chapter.words, 0),
    chars: texts.reduce((sum, text) => sum + text.length, 0),
  };
}

/** The upload request: the extracted text (never the file), the price the student confirmed and the page's id for it. */
export type BookUpload = {
  title: string; author: string | null; sourceKind: "epub" | "pdf";
  chapters: { title: string; text: string }[];
  /** The extra price the page showed and the student accepted; null when they have not been asked. */
  confirm: number | null;
  requestId: string;
};
const REQUEST_ID = /^[A-Za-z0-9_-]{8,64}$/;
const record = (value: unknown): value is Record<string, unknown> => Boolean(value) && typeof value === "object" && !Array.isArray(value);
const onlyKeys = (value: Record<string, unknown>, keys: readonly string[]) => Object.keys(value).every(key => keys.includes(key));

export function readBookUpload(value: unknown): BookUpload | null {
  if (!record(value) || !onlyKeys(value, ["title", "author", "sourceKind", "chapters", "confirm", "requestId"])) return null;
  const { title, author, sourceKind, chapters, confirm, requestId } = value;
  if (typeof title !== "string" || typeof requestId !== "string" || !REQUEST_ID.test(requestId)) return null;
  if (author !== undefined && author !== null && typeof author !== "string") return null;
  if (sourceKind !== "epub" && sourceKind !== "pdf") return null;
  if (confirm !== undefined && confirm !== null && !(typeof confirm === "number" && Number.isSafeInteger(confirm) && confirm >= 0)) return null;
  if (!Array.isArray(chapters) || !chapters.length || chapters.length > BOOK_LIMITS.chapters) return null;
  let total = 0;
  const read: BookUpload["chapters"] = [];
  for (const item of chapters) {
    if (!record(item) || !onlyKeys(item, ["title", "text"]) || typeof item.title !== "string" || typeof item.text !== "string") return null;
    if (item.title.length > 1_000) return null;
    total += item.text.length;
    if (total > BOOK_LIMITS.totalChars) return null;
    read.push({ title: item.title, text: item.text });
  }
  const name = oneLine(title, BOOK_LIMITS.title);
  if (!name) return null;
  return { title: name, author: typeof author === "string" ? oneLine(author, BOOK_LIMITS.author) || null : null, sourceKind, chapters: read, confirm: confirm ?? null, requestId };
}

export const readSlotRequest = (value: unknown): { requestId: string } | null =>
  record(value) && onlyKeys(value, ["requestId"]) && typeof value.requestId === "string" && REQUEST_ID.test(value.requestId) ? { requestId: value.requestId } : null;

export const isBookId = (value: unknown): value is string => typeof value === "string" && /^[a-z0-9]{10,64}$/i.test(value);
export function readPartNumber(value: unknown): number | null {
  const n = typeof value === "string" && /^\d{1,4}$/.test(value) ? Number(value) : typeof value === "number" ? value : NaN;
  return Number.isSafeInteger(n) && n >= 0 && n < 10_000 ? n : null;
}

/** A saved book as the page sees it: its index, never its text. */
export type BookSummary = {
  id: string; title: string; author: string | null; sourceKind: string; script: BookScript;
  words: number; chapters: BookChapter[]; extraCredits: number; createdAt: number;
  /** Its address on the student's shelf: `/labs/library/<slug>` (`assignBookSlugs`). */
  slug: string;
};

/**
 * Book addresses (owner request 2026-11-23: "/library/harry-potter", one page per book). The title in lower-case ASCII:
 * Mongolian and Russian Cyrillic spelt in Latin letters, accents dropped, anything else a hyphen, at most 60 characters
 * cut at a word. A title with nothing left (Japanese, Chinese, Korean) is "book". Pure, so the page and the server agree.
 */
const CYRILLIC: Record<string, string> = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "j", з: "z", и: "i", й: "i", к: "k", л: "l", м: "m", н: "n", о: "o", ө: "o",
  п: "p", р: "r", с: "s", т: "t", у: "u", ү: "u", ф: "f", х: "kh", ц: "ts", ч: "ch", ш: "sh", щ: "sh", ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya",
};
/** Static pages beside the book pages, which a book's address must not take. */
const RESERVED_SLUGS = new Set(["add"]);
export const BOOK_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export function bookSlugBase(title: string) {
  const ascii = title.toLowerCase()
    .replace(/[а-яёөү]/g, letter => CYRILLIC[letter] ?? "")
    .normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/['’ʼ`]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  // Longer titles end at the last whole word within 60 characters (one long word is simply cut).
  const cut = ascii.length <= 60 ? ascii : ascii.slice(0, 61).match(/^(.*)-/)?.[1] || ascii.slice(0, 60);
  const slug = cut.replace(/-+$/, "");
  return !slug ? "book" : RESERVED_SLUGS.has(slug) ? `${slug}-book` : slug;
}
/**
 * Every book's address on one shelf: the oldest book with a title keeps its plain slug, later ones get "-2", "-3"...,
 * so an address stays put while the student adds books (it can change only when an older book of the same title goes).
 */
export function assignBookSlugs(books: readonly { id: string; title: string; createdAt: number }[]) {
  const taken = new Set<string>(), slugs = new Map<string, string>();
  for (const book of [...books].sort((a, b) => a.createdAt - b.createdAt || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))) {
    const base = bookSlugBase(book.title);
    let slug = base;
    for (let n = 2; taken.has(slug); n++) slug = `${base}-${n}`;
    taken.add(slug);
    slugs.set(book.id, slug);
  }
  return slugs;
}

/** The library's pages (Workshop → IELTS, TOEFL, SAT → Номын сан). A part's number in its address counts from 1. */
export const LIBRARY_PATH = "/labs/library";
export const bookHref = (slug: string) => `${LIBRARY_PATH}/${slug}`;
export const partHref = (slug: string, n: number) => `${LIBRARY_PATH}/${slug}/${n + 1}`;
export const practiceHref = (slug: string, n: number) => `${partHref(slug, n)}/practice`;
/** The part an address names ("3" is the third part, n = 2), or null. */
export function readPartAddress(value: unknown): number | null {
  const n = typeof value === "string" && /^[1-9]\d{0,3}$/.test(value) ? Number(value) - 1 : NaN;
  return Number.isSafeInteger(n) && n >= 0 ? n : null;
}
/** The shelf: books, slots and what the student can still buy. */
export type BookShelf = {
  pro: boolean; books: BookSummary[]; capacity: number; bought: number; canBuy: boolean; yellow: number;
};
/** What the library's pages show of a part's practice (never its passage): its id, best score and number of questions. */
export type BookPracticeMark = { id: string; bookId: string; part: number; best: number | null; total: number };

const finite = (value: unknown): value is number => typeof value === "number" && Number.isFinite(value);
export function readChapterIndex(value: unknown): BookChapter[] | null {
  if (!Array.isArray(value)) return null;
  for (const chapter of value) {
    if (!record(chapter) || typeof chapter.title !== "string" || !finite(chapter.words) || !Array.isArray(chapter.parts)) return null;
    for (const part of chapter.parts) if (!record(part) || !finite(part.n) || !finite(part.chars) || !finite(part.words)) return null;
  }
  return value as BookChapter[];
}
/** A stored index (or a reply's book) that no longer reads is left out rather than shown broken. */
export function readBookSummary(value: unknown): BookSummary | null {
  if (!record(value) || !isBookId(value.id) || typeof value.title !== "string" || typeof value.sourceKind !== "string") return null;
  if (value.author !== null && typeof value.author !== "string") return null;
  if (!["latin", "ja", "zh", "ko"].includes(value.script as string) || !finite(value.words) || !finite(value.extraCredits) || !finite(value.createdAt)) return null;
  if (typeof value.slug !== "string" || !BOOK_SLUG.test(value.slug)) return null;
  const chapters = readChapterIndex(value.chapters);
  if (!chapters) return null;
  return {
    id: value.id, title: value.title, author: value.author as string | null, sourceKind: value.sourceKind, script: value.script as BookScript,
    words: value.words, chapters, extraCredits: value.extraCredits, createdAt: value.createdAt, slug: value.slug,
  };
}
export function readBookShelf(value: unknown): BookShelf | null {
  if (!record(value) || typeof value.pro !== "boolean" || !Array.isArray(value.books) || !finite(value.capacity) || !finite(value.bought) || typeof value.canBuy !== "boolean" || !finite(value.yellow)) return null;
  return { pro: value.pro, books: value.books.flatMap(book => readBookSummary(book) ?? []), capacity: value.capacity, bought: value.bought, canBuy: value.canBuy, yellow: value.yellow };
}

/** "3-р бүлэг" style label of a part inside its chapter: "Бүлэг · 2/3" when the chapter was split. */
export function partLabel(chapter: BookChapter, part: BookPart) {
  const index = chapter.parts.findIndex(item => item.n === part.n);
  return chapter.parts.length > 1 ? `${chapter.title} · ${index + 1}/${chapter.parts.length}` : chapter.title;
}
export function findPart(chapters: readonly BookChapter[], n: number) {
  for (const chapter of chapters) for (const part of chapter.parts) if (part.n === n) return { chapter, part };
  return null;
}
