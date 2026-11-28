// Workshop → Номын сан: highlights in a part of the student's own book (owner request 2026-11-28: "make another button
// can highlight the selected texts also can save the texts to work on later"). Selecting text in a part shows
// «Тэмдэглэх» beside «AI-аас асуух»; the passage is painted on the page and saved, listed under the part and on the
// book's page, where it can be asked about later or removed. A highlight is stored as character positions in the part's
// text, which never changes after upload, with the text itself copied from the stored part on the server. Pure (no
// "server-only", no "use client"): the server, the part page and the unit tests share these rules.
import { BOOK_HELP_LIMITS, collapse } from "./book-help.ts";
import type { BookScript } from "./books.ts";

export const HIGHLIGHT_LIMITS = {
  /** One highlight, in characters of the part's text after its edges are trimmed. */
  chars: 1500,
  /** Highlights in one book, all parts together. */
  perBook: 300,
} as const;

/** One saved highlight as the pages show it. `start`/`end` are positions in the part's text (end not included). */
export type SavedHighlight = { id: string; start: number; end: number; text: string; createdAt: number };
/** A highlight with its part, for the book's page. */
export type BookHighlight = SavedHighlight & { part: number };

/** One paragraph of a part as the page shows it (the text split at blank lines) and where it starts in the part's text. */
export type BookParagraph = { at: number; text: string };
/** The part's paragraphs, the same as `text.split(/\n{2,}/)`, each with its starting position. */
export function paragraphs(text: string): BookParagraph[] {
  const gap = /\n{2,}/g, list: BookParagraph[] = [];
  let at = 0;
  for (let match = gap.exec(text); match; match = gap.exec(text)) {
    list.push({ at, text: text.slice(at, match.index) });
    at = match.index + match[0].length;
  }
  list.push({ at, text: text.slice(at) });
  return list;
}

const record = (value: unknown): value is Record<string, unknown> => Boolean(value) && typeof value === "object" && !Array.isArray(value);
const position = (value: unknown): value is number => typeof value === "number" && Number.isSafeInteger(value) && value >= 0;

/** `{ start, end, text }` for a new highlight (text is what the browser selected), or null. */
export function readHighlightRequest(body: unknown): { start: number; end: number; text: string } | null {
  if (!record(body) || Object.keys(body).length !== 3) return null;
  const { start, end, text } = body;
  if (!position(start) || !position(end) || end <= start || typeof text !== "string") return null;
  // The selection may carry line breaks and spaces the stored highlight trims; anything far longer is not one.
  if (text.length > HIGHLIGHT_LIMITS.chars * 2) return null;
  return { start, end, text };
}

/** Why a highlight cannot be placed: not the student's selection in this part, or too short or too long. */
export type PlaceFailure = "missing" | "short" | "long";
const WORD = /[\p{L}\p{N}\p{M}]/u;
/**
 * Where a selection goes in the part: its edges trimmed of spaces, inside the text, the same words the student selected
 * (spaces collapsed, so a selection across paragraphs matches), then widened to whole words in a spaced script (a drag
 * that stops inside "lantern" keeps the word; Japanese and Chinese have no spaces and keep the selection as it is), and
 * 2–1,500 characters. The text returned is the server's.
 */
export function placeHighlight(text: string, start: number, end: number, selected: string, script: BookScript = "latin"): { start: number; end: number; text: string } | PlaceFailure {
  if (start >= end || end > text.length) return "missing";
  while (start < end && /\s/.test(text[start])) start++;
  while (end > start && /\s/.test(text[end - 1])) end--;
  if (end - start < BOOK_HELP_LIMITS.selection.min) return "short";
  if (end - start > HIGHLIGHT_LIMITS.chars) return "long";
  if (collapse(text.slice(start, end)) !== collapse(selected)) return "missing";
  if (script !== "ja" && script !== "zh") {
    while (start > 0 && WORD.test(text[start - 1]) && WORD.test(text[start])) start--;
    while (end < text.length && WORD.test(text[end]) && WORD.test(text[end - 1])) end++;
  }
  if (end - start > HIGHLIGHT_LIMITS.chars) return "long";
  return { start, end, text: text.slice(start, end) };
}

/**
 * A new highlight joined with the saved ones it overlaps, so one passage is one highlight: the span from the first start
 * to the last end, and the ids it replaces. `covered` when one saved highlight already holds the whole selection.
 */
export function mergeHighlight(saved: readonly Pick<SavedHighlight, "id" | "start" | "end">[], start: number, end: number) {
  const hit = saved.filter(item => item.start < end && item.end > start);
  const covered = hit.find(item => item.start <= start && item.end >= end) ?? null;
  return {
    start: Math.min(start, ...hit.map(item => item.start)),
    end: Math.max(end, ...hit.map(item => item.end)),
    replaces: hit.map(item => item.id),
    covered: covered?.id ?? null,
  };
}

/** The saved highlight at a position (a click inside one), or null. */
export function highlightAt<T extends Pick<SavedHighlight, "start" | "end">>(saved: readonly T[], offset: number): T | null {
  return saved.find(item => item.start <= offset && offset <= item.end) ?? null;
}

/** A highlight from the server's reply, or null. */
export function readSavedHighlight(value: unknown): SavedHighlight | null {
  if (!record(value) || typeof value.id !== "string" || !value.id || typeof value.text !== "string" || !value.text) return null;
  if (!position(value.start) || !position(value.end) || value.end <= value.start) return null;
  if (typeof value.createdAt !== "number" || !Number.isFinite(value.createdAt)) return null;
  return { id: value.id, start: value.start, end: value.end, text: value.text, createdAt: value.createdAt };
}
/** The part's highlights from the server's reply, in reading order; null when the reply has no list. */
export function readSavedHighlights(value: unknown): SavedHighlight[] | null {
  if (!Array.isArray(value)) return null;
  return value.flatMap(item => readSavedHighlight(item) ?? []).sort((a, b) => a.start - b.start);
}
