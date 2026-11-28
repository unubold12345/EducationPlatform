"use client";
// A part's reader (owner request 2026-11-28: "make another button can highlight the selected texts also can save the
// texts to work on later"). It wraps the part's tools, text and highlights: it keeps the saved highlights, paints them
// on the text with the CSS Custom Highlight API (no change to the server-rendered text; a browser without it still
// lists them), and owns the AI drawer so a saved highlight can be asked about later. Highlights are positions in the
// part's text, read from the page's paragraphs (`data-at`, reader-dom.ts); the server checks and stores them.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Icon } from "@/modules/workspace/icons";
import { BOOK_HELP_LIMITS, collapse } from "./book-help";
import { readSavedHighlights, type SavedHighlight } from "./book-highlights";
import { READER, highlightRegistry, rangeOf } from "./reader-dom";
import { PassageHelp } from "./library-passage";
import ui from "./library.module.css";

const PAINT = "book-highlight", FOCUS = "book-highlight-focus";

type Reader = {
  highlights: SavedHighlight[];
  saving: boolean;
  /** Open the AI drawer, with a passage to ask about (a saved highlight) or as it was. */
  openHelp: (passage?: string) => void;
  remove: (id: string) => Promise<boolean>;
  /** Scroll a saved highlight into view and mark it for a moment. */
  focus: (id: string) => void;
};
const ReaderContext = createContext<Reader | null>(null);
export function useReader() {
  const reader = useContext(ReaderContext);
  if (!reader) throw new Error("useReader needs PartReader");
  return reader;
}

async function send(url: string, method: "POST" | "DELETE", body?: unknown) {
  const response = await fetch(url, {
    method, signal: AbortSignal.timeout(20_000),
    ...(body === undefined ? {} : { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }),
  });
  const data: Record<string, unknown> = await response.json().catch(() => ({}));
  if (response.status === 401) throw new Error("Нэвтрэх хугацаа дууссан. Дахин нэвтэрнэ үү.");
  if (!response.ok) throw new Error(typeof data.error === "string" ? data.error : "Хадгалж чадсангүй. Дахин оролдоно уу.");
  const list = readSavedHighlights(data.highlights);
  if (!list) throw new Error("Хариу бүрэн ирсэнгүй. Хуудсаа дахин ачаална уу.");
  return list;
}

export function PartReader({ url, label, script, initial, children }: {
  /** The part's API address, `/api/workspace/books/<id>/parts/<n>`. */
  url: string;
  label: string;
  script: string;
  initial: SavedHighlight[];
  children: ReactNode;
}) {
  const [highlights, setHighlights] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [helping, setHelping] = useState(false);
  const [passage, setPassage] = useState<string | null>(null);
  const busy = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Paint the saved highlights; repainted whenever the list changes.
  useEffect(() => {
    const paint = highlightRegistry(), reader = document.querySelector(READER);
    if (!paint || !reader) return;
    paint.set(PAINT, new Highlight(...highlights.flatMap(item => rangeOf(reader, item.start, item.end) ?? [])));
    return () => { paint.delete(PAINT); };
  }, [highlights]);

  const focus = useCallback((id: string) => {
    const item = highlights.find(entry => entry.id === id), reader = document.querySelector(READER);
    const range = item && reader ? rangeOf(reader, item.start, item.end) : null;
    if (!range) return;
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollTo({ top: Math.max(0, range.getBoundingClientRect().top + scrollY - innerHeight / 3), behavior: smooth ? "smooth" : "auto" });
    const paint = highlightRegistry();
    if (!paint) return;
    paint.set(FOCUS, new Highlight(range));
    clearTimeout(timer.current);
    timer.current = setTimeout(() => paint.delete(FOCUS), 2400);
  }, [highlights]);
  // A link from the book's page (`#h-<id>`) opens the part at that highlight.
  const focusing = useRef(focus);
  useEffect(() => { focusing.current = focus; }, [focus]);
  useEffect(() => {
    const match = /^#h-([a-z0-9]+)$/i.exec(location.hash);
    if (match) focusing.current(match[1]);
    return () => { clearTimeout(timer.current); highlightRegistry()?.delete(FOCUS); };
  }, []);
  // An error note clears itself.
  useEffect(() => {
    if (!error) return;
    const id = setTimeout(() => setError(""), 6000);
    return () => clearTimeout(id);
  }, [error]);

  const change = useCallback(async (work: () => Promise<SavedHighlight[]>) => {
    if (busy.current) return false;
    busy.current = true; setSaving(true); setError("");
    try { setHighlights(await work()); return true; }
    catch (reason) {
      setError(reason instanceof Error && reason.name !== "TimeoutError" ? reason.message : "Хугацаа хэтэрлээ. Дахин оролдоно уу.");
      return false;
    } finally { busy.current = false; setSaving(false); }
  }, []);
  const remove = useCallback((id: string) => change(() => send(`${url}/highlights/${id}`, "DELETE")), [change, url]);
  const value = useMemo<Reader>(() => ({
    highlights, saving, focus, remove,
    openHelp: text => { if (text) setPassage(text); setHelping(true); },
  }), [highlights, saving, focus, remove]);

  return <ReaderContext.Provider value={value}>
    {children}
    <PassageHelp url={url} label={label} script={script} open={helping} passage={passage}
      onChoose={text => { setPassage(text); setHelping(true); }} onClose={() => setHelping(false)}
      highlights={highlights} saving={saving}
      onHighlight={selected => change(() => send(url + "/highlights", "POST", selected))} onRemove={remove} />
    {error ? <p className={ui.toast} role="alert" data-book-highlight-error="">
      {error}<button type="button" onClick={() => setError("")} aria-label="Хаах"><Icon name="close" size={16} /></button>
    </p> : null}
  </ReaderContext.Provider>;
}

/** The part's saved highlights under its text: each opens its place in the text, can be asked about, or removed. */
export function PartHighlights({ script }: { script: string }) {
  const { highlights, saving, openHelp, remove, focus } = useReader();
  if (!highlights.length) return null;
  const lang = script === "latin" ? undefined : script;
  const max = BOOK_HELP_LIMITS.selection.max;
  return <section className={ui.marks} aria-labelledby="book-marks-title" data-book-highlights="">
    <div className={ui.sectionHead}><h2 id="book-marks-title">Тэмдэглэгээ</h2><span>{highlights.length}</span></div>
    <ol className={ui.markList}>{highlights.map(item => {
      const text = collapse(item.text);
      return <li key={item.id} data-book-highlight={item.id}>
        <button type="button" className={ui.markQuote} lang={lang} onClick={() => focus(item.id)} title="Текстэд харах">{text}</button>
        <div className={ui.markActions}>
          <button type="button" onClick={() => openHelp(text)} disabled={text.length > max} title={text.length > max ? `AI-аас ${max} тэмдэгт хүртэл асууна` : undefined}
            aria-haspopup="dialog" data-book-highlight-ask=""><Icon name="spark" size={15} />AI-аас асуух</button>
          <button type="button" onClick={() => void remove(item.id)} disabled={saving} aria-label="Тэмдэглэгээг арилгах" title="Арилгах" data-book-highlight-remove="">
            <Icon name="trash" size={16} />
          </button>
        </div>
      </li>;
    })}</ol>
  </section>;
}
