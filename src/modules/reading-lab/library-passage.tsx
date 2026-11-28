"use client";
// Help with a passage of the student's own book (owner pick 2026-11-26): selecting text in the part shows «AI-аас асуух»
// beside the selection; it opens a drawer where the passage can be translated, explained or broken down, or asked
// about, each answer at the "book-passage" price. The server checks the passage is in this part and reads the text
// around it itself; the drawer only sends the selection, the request and, for a follow-up, the last answer.
// Since 2026-11-28 the bar also has «Тэмдэглэх» (highlight and save the selection), and a click inside a saved highlight
// offers asking about it or removing it; the reader (library-reader.tsx) keeps the highlights and the chosen passage.
import { useEffect, useRef, useState } from "react";
import { bookButton } from "@/components/book-page";
import { Icon } from "@/modules/workspace/icons";
import { Markdown } from "@/modules/workspace/markdown";
import { CreditCost, useCredits } from "@/modules/credits/client";
import { BOOK_HELP_LIMITS, collapse, passageModeLabels, type HelpLanguage, type PassageMode } from "./book-help";
import { HIGHLIGHT_LIMITS, highlightAt, type SavedHighlight } from "./book-highlights";
import { READER, rangeOf, textOffset } from "./reader-dom";
import ui from "./library.module.css";

type Turn = { role: "user" | "assistant"; content: string };
/** The selection (or the saved highlight clicked) and where its bar goes (viewport pixels). */
type Pick = { text: string; start: number; end: number; x: number; y: number; saved: SavedHighlight | null };
const BAR_HALF = 130;

/** The last question and answer, sent with a follow-up so "explain more simply" knows what it follows. */
function lastExchange(turns: Turn[]) {
  const answer = turns.at(-1), question = turns.at(-2);
  return answer?.role === "assistant" && question?.role === "user" ? { question: question.content, answer: answer.content } : null;
}

export function PassageHelp({ url, label, script, open, passage, onChoose, onClose, highlights, saving, onHighlight, onRemove }: {
  /** The part's API address, `/api/workspace/books/<id>/parts/<n>`. */
  url: string;
  label: string;
  script: string;
  open: boolean;
  /** The passage the drawer is about (chosen in the text or from a saved highlight), or null. */
  passage: string | null;
  onChoose: (passage: string) => void;
  onClose: () => void;
  highlights: SavedHighlight[];
  saving: boolean;
  onHighlight: (selected: { start: number; end: number; text: string }) => Promise<boolean>;
  onRemove: (id: string) => Promise<boolean>;
}) {
  const [pick, setPick] = useState<Pick | null>(null);
  // The answers belong to one passage: choosing another starts an empty log.
  const [log, setLog] = useState<{ passage: string | null; turns: Turn[]; error: string }>({ passage: null, turns: [], error: "" });
  const [text, setText] = useState("");
  const [language, setLanguage] = useState<HelpLanguage>("mn");
  const [pending, setPending] = useState(false);
  const busy = useRef(false);
  const scroller = useRef<HTMLDivElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const marks = useRef(highlights);
  const { apply } = useCredits();
  const max = BOOK_HELP_LIMITS.selection.max;
  const turns = log.passage === passage ? log.turns : [];
  const error = log.passage === passage ? log.error : "";

  useEffect(() => { marks.current = highlights; }, [highlights]);

  // Watch the selection: a selection inside the book's text gets a bar just below its last line, and so does a click
  // (a collapsed selection) inside a saved highlight.
  useEffect(() => {
    let frame = 0;
    const read = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const selection = document.getSelection(), reader = document.querySelector(READER);
        if (!selection || !selection.rangeCount || !reader) return setPick(null);
        const range = selection.getRangeAt(0);
        if (!reader.contains(range.commonAncestorContainer)) return setPick(null);
        let chosen: Omit<Pick, "x" | "y">, shown: Range = range;
        if (selection.isCollapsed) {
          const at = textOffset(reader, range.startContainer, range.startOffset);
          const saved = at === null ? null : highlightAt(marks.current, at);
          const own = saved ? rangeOf(reader, saved.start, saved.end) : null;
          if (!saved || !own) return setPick(null);
          chosen = { text: collapse(saved.text), start: saved.start, end: saved.end, saved };
          shown = own;
        } else {
          const words = collapse(selection.toString());
          if (words.length < BOOK_HELP_LIMITS.selection.min) return setPick(null);
          const start = textOffset(reader, range.startContainer, range.startOffset), end = textOffset(reader, range.endContainer, range.endOffset);
          if (start === null || end === null || end <= start) return setPick(null);
          chosen = { text: words, start, end, saved: null };
        }
        const rects = shown.getClientRects();
        const last = rects.length ? rects[rects.length - 1] : shown.getBoundingClientRect();
        // Scrolled out of view: no bar until the selection's end is back on screen.
        if (last.bottom < 0 || last.top > innerHeight) return setPick(null);
        // Below the selection (a phone's own copy menu opens above it), kept inside the window.
        const x = Math.min(innerWidth - BAR_HALF - 8, Math.max(BAR_HALF + 8, last.left + last.width / 2));
        const y = Math.min(innerHeight - 52, Math.max(8, last.bottom + 10));
        setPick({ ...chosen, x, y });
      });
    };
    document.addEventListener("selectionchange", read);
    addEventListener("scroll", read, { passive: true, capture: true });
    addEventListener("resize", read);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("selectionchange", read);
      removeEventListener("scroll", read, { capture: true });
      removeEventListener("resize", read);
    };
  }, []);

  // Escape closes the drawer; opening it moves focus inside (once per opening, not on every render).
  const closing = useRef(onClose);
  useEffect(() => { closing.current = onClose; }, [onClose]);
  useEffect(() => {
    if (!open) return;
    close.current?.focus();
    const key = (event: KeyboardEvent) => { if (event.key === "Escape") closing.current(); };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [open]);
  useEffect(() => { scroller.current?.scrollTo({ top: scroller.current.scrollHeight }); }, [log, passage, pending]);

  function choose() {
    if (!pick || pick.text.length > max) return;
    setText(""); setPick(null);
    document.getSelection()?.removeAllRanges();
    onChoose(pick.text);
  }
  async function mark() {
    if (!pick || pick.saved || saving) return;
    if (await onHighlight({ start: pick.start, end: pick.end, text: pick.text })) {
      setPick(null);
      document.getSelection()?.removeAllRanges();
    }
  }
  async function unmark() {
    if (!pick?.saved || saving) return;
    if (await onRemove(pick.saved.id)) setPick(null);
  }

  async function ask(mode: PassageMode, message: string) {
    if (!passage || busy.current) return;
    const words = message.trim();
    if (mode === "ask" && !words) return;
    const about = passage;
    busy.current = true; setPending(true);
    setLog(current => current.passage === about ? { ...current, error: "" } : { passage: about, turns: [], error: "" });
    const question = mode === "ask" ? words : passageModeLabels[mode];
    const previous = lastExchange(turns);
    try {
      const response = await fetch(url + "/passage", {
        method: "POST", headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(95_000),
        body: JSON.stringify({ selection: about, mode, message: mode === "ask" ? words : "", language, ...(previous ? { previous } : {}) }),
      });
      const data: Record<string, unknown> = await response.json().catch(() => ({}));
      if (response.status === 401) throw new Error("Нэвтрэх хугацаа дууссан. Дахин нэвтэрнэ үү.");
      if (!response.ok || typeof data.message !== "string") throw new Error(typeof data.error === "string" ? data.error : "AI хариулж чадсангүй. Дахин оролдоно уу.");
      apply(data);
      const answer = data.message;
      setLog(current => current.passage === about
        ? { ...current, turns: [...current.turns, { role: "user", content: question }, { role: "assistant", content: answer }] } : current);
      if (mode === "ask") setText("");
    } catch (reason) {
      const note = reason instanceof Error && reason.name !== "TimeoutError" ? reason.message : "Хариу удаж байна. Түр хүлээгээд дахин оролдоно уу.";
      setLog(current => current.passage === about ? { ...current, error: note } : current);
    } finally { busy.current = false; setPending(false); }
  }

  const tooLong = Boolean(pick && pick.text.length > max);
  const markTooLong = Boolean(pick && !pick.saved && pick.end - pick.start > HIGHLIGHT_LIMITS.chars);
  const textLang = script === "latin" ? undefined : script;
  return <>
    {pick && !open ? <div className={ui.pick} style={{ left: pick.x, top: pick.y }} role="toolbar" aria-label="Сонгосон текст"
      onPointerDown={event => event.preventDefault()} data-book-pick-bar="">
      <button type="button" disabled={tooLong} data-book-pick="" onClick={choose}>
        <Icon name="spark" size={15} />{tooLong ? `${max} тэмдэгт хүртэл сонгоно уу` : "AI-аас асуух"}
      </button>
      {pick.saved ? <button type="button" disabled={saving} aria-busy={saving} onClick={() => void unmark()} data-book-unmark="">
        <Icon name="trash" size={15} />Арилгах
      </button> : <button type="button" disabled={saving || markTooLong} aria-busy={saving} onClick={() => void mark()} data-book-mark=""
        title={markTooLong ? `${HIGHLIGHT_LIMITS.chars.toLocaleString("en-US")} тэмдэгт хүртэл тэмдэглэнэ` : "Тодруулж хадгалах"}>
        <Icon name="pen" size={15} />Тэмдэглэх
      </button>}
    </div> : null}
    <button type="button" className={ui.helpScrim} data-open={open ? "" : undefined} aria-label="AI багшийг хаах" tabIndex={-1} onClick={onClose} />
    <aside className={ui.help} data-open={open ? "" : undefined} aria-label="AI багш" data-book-help="">
      <header className="wsp-coach-head">
        <span className="wsp-msg-avatar" aria-hidden="true"><Icon name="spark" size={16} /></span>
        <div><h2>AI багш</h2><p>{label}</p></div>
        <label className="wsp-select is-small"><span className="sr-only">Хариултын хэл</span>
          <select value={language} onChange={event => setLanguage(event.target.value as HelpLanguage)} disabled={pending}><option value="mn">MN</option><option value="en">EN</option></select>
          <Icon name="chevron" size={14} />
        </label>
        <button ref={close} type="button" className="wsp-icon-button" onClick={onClose} aria-label="Хаах"><Icon name="close" size={18} /></button>
      </header>
      {passage ? <>
        <blockquote className={`wsp-coach-question ${ui.helpPassage}`} lang={textLang} data-book-passage="">{passage}</blockquote>
        <div ref={scroller} className="wsp-coach-log" role="log" aria-live="polite" aria-label="AI багшийн хариултууд">
          {turns.map((turn, index) => turn.role === "user"
            ? <div key={index} className="wsp-msg user"><div className="wsp-bubble"><p>{turn.content}</p></div></div>
            : <div key={index} className="wsp-msg assistant"><div className="wsp-answer"><Markdown text={turn.content} /></div></div>)}
          {pending ? <div className="wsp-typing" role="status" aria-label="AI бичиж байна"><i /><i /><i /></div> : null}
          {error ? <p className="wsp-error" role="alert">{error}</p> : null}
        </div>
        <div className="wsp-coach-chips">{(["translate", "explain", "grammar"] as const).map(mode =>
          <button key={mode} type="button" disabled={pending} onClick={() => void ask(mode, "")} data-book-help-mode={mode}>{passageModeLabels[mode]}</button>)}</div>
        <form className="wsp-coach-form" onSubmit={event => { event.preventDefault(); void ask("ask", text); }}>
          <textarea aria-label="Энэ хэсгийн талаар асуух" rows={1} maxLength={BOOK_HELP_LIMITS.message} value={text} placeholder="Энэ хэсгийн талаар асуух…" disabled={pending}
            onChange={event => setText(event.target.value)}
            onKeyDown={event => { if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); void ask("ask", text); } }} />
          <button type="submit" className="wsp-send is-round" disabled={pending || !text.trim()} aria-label="Илгээх"><Icon name="send" size={18} /></button>
        </form>
        <p className={ui.helpCost}><CreditCost action="book-passage" /></p>
      </> : <div className="wsp-coach-empty">
        <Icon name="spark" size={28} />
        <p>Текстээс үг, өгүүлбэр сонгоод <strong>AI-аас асуух</strong> товчийг дарна уу.</p>
        <button type="button" className={bookButton.secondary} onClick={onClose} data-book-help-choose="">Текстээс сонгох</button>
      </div>}
    </aside>
  </>;
}
