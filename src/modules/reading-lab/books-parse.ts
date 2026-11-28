"use client";
// Reads a student's EPUB or text-layer PDF in the browser (owner decision 2026-11-23): only the extracted text is sent
// to the server, never the file. EPUB: the OPF spine in reading order, chapter titles from the table of contents.
// PDF: the page text through unpdf (already used on the server), chapters from the PDF outline, else blocks of pages.
import { unzipSync, strFromU8 } from "fflate";

export type ParsedBook = { title: string; author: string | null; sourceKind: "epub" | "pdf"; chapters: { title: string; text: string }[] };

export class BookParseError extends Error {}

/** The largest file the browser will open; a 600-page book is far smaller, images included. */
export const BOOK_FILE_BYTES = 150 * 1024 * 1024;
const PDF_BLOCK_PAGES = 20;
/** Below this many letters a page, a PDF is taken to be scanned (no text layer). */
const SCANNED_CHARS_PER_PAGE = 80;
/** A spine file with fewer words than this (cover, copyright, a title page) is not a chapter of its own. */
const MIN_CHAPTER_WORDS = 40;

const extension = (name: string) => name.toLowerCase().match(/\.([a-z0-9]{1,8})$/)?.[1] ?? "";
const baseTitle = (name: string) => name.replace(/\.[a-z0-9]{1,8}$/i, "").replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim() || "Миний ном";
const words = (text: string) => text.split(/\s+/).filter(Boolean).length;

export async function parseBookFile(file: File): Promise<ParsedBook> {
  if (file.size > BOOK_FILE_BYTES) throw new BookParseError("Файл хэт том байна (150 MB хүртэл).");
  const bytes = new Uint8Array(await file.arrayBuffer());
  const zip = bytes[0] === 0x50 && bytes[1] === 0x4b;
  const pdf = bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46;
  const ext = extension(file.name);
  if (pdf) return parsePdf(bytes, file.name);
  if (zip && (ext === "epub" || !ext)) return parseEpub(bytes, file.name);
  throw new BookParseError("Зөвхөн EPUB эсвэл PDF файл оруулна уу.");
}

// ---- EPUB ----

const BLOCKS = new Set(["p", "div", "section", "article", "h1", "h2", "h3", "h4", "h5", "h6", "li", "blockquote", "pre", "tr", "dd", "dt", "figcaption", "aside", "header", "footer"]);
const SKIP = new Set(["script", "style", "head", "title", "svg", "math", "nav", "rt", "rp"]);

/** The readable text of an XHTML body: block elements become paragraphs, ruby readings (rt) are left out. */
function blockText(root: Node): string {
  const out: string[] = [];
  const walk = (node: Node) => {
    if (node.nodeType === 3) { out.push((node.nodeValue ?? "").replace(/\s+/g, " ")); return; }
    if (node.nodeType !== 1) return;
    const name = (node as Element).localName.toLowerCase();
    if (SKIP.has(name)) return;
    if (name === "br") { out.push("\n"); return; }
    const block = BLOCKS.has(name);
    if (block) out.push("\n\n");
    for (const child of Array.from(node.childNodes)) walk(child);
    if (block) out.push("\n\n");
  };
  walk(root);
  return out.join("").replace(/[ \t]*\n[ \t]*/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}

function parseMarkup(text: string, type: DOMParserSupportedType): Document {
  const doc = new DOMParser().parseFromString(text, type);
  if (type !== "text/html" && doc.getElementsByTagName("parsererror").length) return new DOMParser().parseFromString(text, "text/html");
  return doc;
}
const byTag = (doc: Document | Element, tag: string) => Array.from(doc.getElementsByTagNameNS("*", tag));
const firstText = (doc: Document, tag: string) => byTag(doc, tag)[0]?.textContent?.replace(/\s+/g, " ").trim() || null;

function resolve(base: string, href: string) {
  const path = decodeURIComponent(href.split("#")[0] ?? "");
  const parts = (base ? base.split("/") : []).concat(path.split("/"));
  const out: string[] = [];
  for (const part of parts) {
    if (!part || part === ".") continue;
    if (part === "..") out.pop(); else out.push(part);
  }
  return out.join("/");
}
const dirOf = (path: string) => path.includes("/") ? path.slice(0, path.lastIndexOf("/")) : "";

function parseEpub(bytes: Uint8Array, fileName: string): ParsedBook {
  let files: Record<string, Uint8Array>;
  try {
    files = unzipSync(bytes, { filter: file => /\.(opf|xhtml|html|htm|xml|ncx)$/i.test(file.name) && file.originalSize < 16 * 1024 * 1024 });
  } catch {
    throw new BookParseError("EPUB файлыг нээж чадсангүй. Файл гэмтсэн эсвэл хамгаалалттай (DRM) байж магадгүй.");
  }
  const read = (path: string) => files[path] ? strFromU8(files[path]) : null;
  const container = read("META-INF/container.xml");
  const opfPath = container ? byTag(parseMarkup(container, "application/xml"), "rootfile")[0]?.getAttribute("full-path") ?? "" : "";
  const opfText = opfPath ? read(opfPath) : null;
  if (!opfText) throw new BookParseError("EPUB файлын бүтэц буруу байна.");
  const opf = parseMarkup(opfText, "application/xml");
  const base = dirOf(opfPath);
  const manifest = new Map(byTag(opf, "item").map(item => [item.getAttribute("id") ?? "", {
    href: resolve(base, item.getAttribute("href") ?? ""), type: item.getAttribute("media-type") ?? "", properties: item.getAttribute("properties") ?? "",
  }]));
  const spine = byTag(opf, "itemref").map(ref => manifest.get(ref.getAttribute("idref") ?? "")).filter((item): item is NonNullable<typeof item> => Boolean(item && /html|xml/.test(item.type)));
  if (!spine.length) throw new BookParseError("EPUB файлд унших бүлэг олдсонгүй.");

  // The table of contents names the files that start a chapter: EPUB 3's nav document, else EPUB 2's NCX.
  const titles = new Map<string, string>();
  const nav = [...manifest.values()].find(item => item.properties.split(/\s+/).includes("nav"));
  const navText = nav ? read(nav.href) : null;
  if (nav && navText) {
    const doc = parseMarkup(navText, "application/xhtml+xml");
    const navs = byTag(doc, "nav");
    const toc = navs.find(element => (element.getAttribute("epub:type") ?? element.getAttributeNS("http://www.idpf.org/2007/ops", "type") ?? "").includes("toc")) ?? navs[0];
    for (const link of toc ? byTag(toc, "a") : []) {
      const file = resolve(dirOf(nav.href), link.getAttribute("href") ?? "");
      const title = link.textContent?.replace(/\s+/g, " ").trim();
      if (file && title && !titles.has(file)) titles.set(file, title);
    }
  }
  const ncxId = byTag(opf, "spine")[0]?.getAttribute("toc");
  const ncx = ncxId ? manifest.get(ncxId) : [...manifest.values()].find(item => item.type === "application/x-dtbncx+xml");
  const ncxText = !titles.size && ncx ? read(ncx.href) : null;
  if (ncx && ncxText) {
    for (const point of byTag(parseMarkup(ncxText, "application/xml"), "navPoint")) {
      const src = byTag(point, "content")[0]?.getAttribute("src") ?? "";
      const title = byTag(point, "text")[0]?.textContent?.replace(/\s+/g, " ").trim();
      const file = resolve(dirOf(ncx.href), src);
      if (file && title && !titles.has(file)) titles.set(file, title);
    }
  }

  const chapters: ParsedBook["chapters"] = [];
  for (const item of spine) {
    if (item === nav) continue;
    const markup = read(item.href);
    if (!markup) continue;
    const doc = parseMarkup(markup, item.type.includes("xhtml") || item.href.endsWith(".xhtml") ? "application/xhtml+xml" : "text/html");
    const body = byTag(doc, "body")[0] ?? doc.documentElement;
    const text = blockText(body);
    if (!text) continue;
    const heading = ["h1", "h2", "h3"].map(tag => byTag(body, tag)[0]?.textContent?.replace(/\s+/g, " ").trim()).find(Boolean);
    const named = titles.get(item.href);
    // A file the contents do not list and that has no heading continues the chapter before it (books often split one
    // chapter into several files).
    if (!named && !heading && chapters.length) { chapters[chapters.length - 1].text += "\n\n" + text; continue; }
    if (words(text) < MIN_CHAPTER_WORDS && !/[぀-ヿ一-鿿가-힣]/.test(text)) continue;
    chapters.push({ title: named ?? heading ?? `Бүлэг ${chapters.length + 1}`, text });
  }
  if (!chapters.length) throw new BookParseError("EPUB файлаас текст олдсонгүй.");
  return { title: firstText(opf, "title") ?? baseTitle(fileName), author: firstText(opf, "creator"), sourceKind: "epub", chapters };
}

// ---- PDF ----

type OutlineItem = { title: string; dest: string | unknown[] | null; items: OutlineItem[] };

/** One PDF page's lines as paragraphs: a line that does not end a sentence runs on into the next. Bare page numbers go. */
function pageParagraphs(text: string) {
  return text.split("\n").map(line => line.trim()).filter(line => line && !/^\d{1,4}$/.test(line))
    .join("\n").replace(/([^.!?:;"”’)\]。！？」』])\n(?=\S)/g, "$1 ");
}

async function parsePdf(bytes: Uint8Array, fileName: string): Promise<ParsedBook> {
  const { getDocumentProxy, extractText } = await import("unpdf");
  let pdf: Awaited<ReturnType<typeof getDocumentProxy>>;
  try { pdf = await getDocumentProxy(bytes); }
  catch { throw new BookParseError("PDF файлыг нээж чадсангүй. Файл гэмтсэн эсвэл нууц үгтэй байж магадгүй."); }
  const { totalPages, text } = await extractText(pdf, { mergePages: false });
  const pages = text.map(pageParagraphs);
  const letters = pages.reduce((sum, page) => sum + page.replace(/\s/g, "").length, 0);
  if (!totalPages || letters / totalPages < SCANNED_CHARS_PER_PAGE) throw new BookParseError("Энэ PDF скан хийсэн зураг шиг байна: текст давхарга алга. Одоогоор зөвхөн тексттэй PDF эсвэл EPUB уншина.");

  // Chapter starts from the outline (bookmarks): its top level, or the level below when the top is a single entry.
  const starts: { page: number; title: string }[] = [];
  try {
    let outline = (await pdf.getOutline() ?? []) as OutlineItem[];
    if (outline.length === 1 && outline[0].items?.length > 1) outline = outline[0].items;
    for (const item of outline) {
      let dest = item.dest;
      if (typeof dest === "string") dest = await pdf.getDestination(dest);
      const ref = Array.isArray(dest) ? dest[0] : null;
      const page = typeof ref === "number" ? ref : ref && typeof ref === "object" ? await pdf.getPageIndex(ref as Parameters<typeof pdf.getPageIndex>[0]) : -1;
      const title = item.title?.replace(/\s+/g, " ").trim();
      if (page >= 0 && page < totalPages && title) starts.push({ page, title });
    }
  } catch { starts.length = 0; }
  const ordered = [...new Map(starts.sort((a, b) => a.page - b.page).map(start => [start.page, start])).values()];

  const chapters: ParsedBook["chapters"] = [];
  const add = (title: string, from: number, to: number) => {
    const body = pages.slice(from, to).filter(Boolean).join("\n\n").trim();
    if (body) chapters.push({ title, text: body });
  };
  if (ordered.length >= 2) {
    if (ordered[0].page > 0) add("Эхлэл", 0, ordered[0].page);
    ordered.forEach((start, index) => add(start.title, start.page, ordered[index + 1]?.page ?? totalPages));
  } else {
    for (let from = 0; from < totalPages; from += PDF_BLOCK_PAGES) add(`Хуудас ${from + 1}–${Math.min(totalPages, from + PDF_BLOCK_PAGES)}`, from, from + PDF_BLOCK_PAGES);
  }
  let title = baseTitle(fileName), author: string | null = null;
  try {
    const meta = await pdf.getMetadata();
    const info = meta.info as { Title?: unknown; Author?: unknown };
    if (typeof info.Title === "string" && info.Title.trim().length > 2) title = info.Title.trim();
    if (typeof info.Author === "string" && info.Author.trim()) author = info.Author.trim();
  } catch { /* The file name stays the title. */ }
  return { title, author, sourceKind: "pdf", chapters };
}
