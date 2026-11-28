// Positions in a book part's text on its page (2026-11-28): the reader shows the part as paragraphs, each `<p data-at>`
// holding one text node and the position where it starts in the part's text (book-highlights.ts `paragraphs`). These
// map a selection to positions and positions back to a DOM range, for highlights and the selection bar. Browser only.

export const READER = "[data-book-reader]";

/** The part's paragraphs on the page, each with where it starts in the part's text. */
function pieces(reader: Element) {
  return [...reader.querySelectorAll<HTMLElement>("p[data-at]")].map(p => ({ p, at: Number(p.dataset.at), length: p.textContent?.length ?? 0 }));
}

/** A selection boundary (node, offset) as a position in the part's text; a point between paragraphs goes to the next one. */
export function textOffset(reader: Element, node: Node, offset: number): number | null {
  const list = pieces(reader);
  if (!list.length) return null;
  const range = document.createRange();
  try {
    for (const { p, at } of list) {
      range.selectNodeContents(p);
      const side = range.comparePoint(node, offset);
      if (side < 0) return at;
      if (side === 0) { range.setEnd(node, offset); return at + range.toString().length; }
    }
  } catch { return null; }
  const last = list[list.length - 1];
  return last.at + last.length;
}

/** The DOM range of a span of the part's text, or null when the page does not show it. */
export function rangeOf(reader: Element, start: number, end: number): Range | null {
  const list = pieces(reader).filter(item => item.p.firstChild?.nodeType === Node.TEXT_NODE);
  const find = (offset: number) => list.find(item => offset >= item.at && offset <= item.at + item.length);
  const first = find(start), last = find(end);
  if (!first || !last) return null;
  const range = document.createRange();
  range.setStart(first.p.firstChild!, start - first.at);
  range.setEnd(last.p.firstChild!, end - last.at);
  return range;
}

/** The page's highlight registry (CSS Custom Highlight API), or null in a browser without it. */
export const highlightRegistry = () => typeof CSS !== "undefined" && "highlights" in CSS && typeof Highlight !== "undefined" ? CSS.highlights : null;
