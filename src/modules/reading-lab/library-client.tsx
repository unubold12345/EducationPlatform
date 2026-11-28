"use client";
// Workshop → Номын сан's interactive parts (owner requests 2026-11-23). The pages are server components (library-view.tsx),
// one per screen: the shelf, a book, a part, its practice, the add page. Here: adding a book (the file is read in this
// browser, books-parse.ts, and only its text goes to the server, which counts, prices and stores it), deleting one, a
// part's question and word tools, the practice runner and "continue reading". Nothing here opens inside a list.
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore, type DragEvent } from "react";
import { Icon } from "@/modules/workspace/icons";
import { CreditCost, useCredits } from "@/modules/credits/client";
import { BOOK_EXTRA_PRICE, bookExtraCredits, bookSummaryCredits, readReceipt, readingPracticeHold, vocabularyImportHold, vocabularyImportCredits } from "@/modules/credits/pricing";
import { ProcessingOverlay } from "@/modules/workspace/processing";
import { Markdown } from "@/modules/workspace/markdown";
import { ConfirmModal, Modal } from "@/modules/vocabulary/modal";
import { bookButton } from "@/components/book-page";
import { READING_COUNT } from "./contracts";
import { readSavedPractice, type SavedPractice } from "./state";
import { OwnPracticeRunner } from "./client";
import {
  BOOK_LIMITS, BOOK_SLOTS, BOOK_SLOTS_FOR_SALE, LIBRARY_PATH, bookHref, bookPages, bookTooLong, buildBook, partHref, practiceHref, readBookShelf,
  readBookSummary, type BookChapter, type BookShelf,
} from "./books";
import { BookParseError, parseBookFile, type ParsedBook } from "./books-parse";
import { readBookSummaryView, type BookSummaryView, type HelpLanguage } from "./book-help";
import { useReader } from "./library-reader";
import lab from "./reading.module.css";
import ui from "./library.module.css";
import voc from "@/modules/vocabulary/vocabulary.module.css";

const API = "/api/workspace/books";
const ACCEPT = ".epub,.pdf,application/epub+zip,application/pdf";
const VOCABULARY_WORDS = 20;
const number = (value: number) => value.toLocaleString("en-US");
const record = (value: unknown): value is Record<string, unknown> => Boolean(value) && typeof value === "object" && !Array.isArray(value);
const newId = () => (crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`).replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64);
class RequestError extends Error {}

async function send(url: string, method: "GET" | "POST" | "DELETE", body?: unknown, timeout = 60_000) {
  const response = await fetch(url, {
    method, signal: AbortSignal.timeout(timeout),
    ...(body === undefined ? {} : { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }),
  });
  let data: Record<string, unknown> = {};
  try { const parsed: unknown = await response.json(); if (record(parsed)) data = parsed; } catch { /* An empty or HTML reply. */ }
  if (response.status === 401) throw new RequestError("Нэвтрэх хугацаа дууссан. Дахин нэвтэрнэ үү.");
  if (!response.ok) throw new RequestError(typeof data.error === "string" ? data.error : "Хүсэлт амжилтгүй боллоо. Дахин оролдоно уу.");
  return data;
}
const message = (reason: unknown, fallback: string) => reason instanceof RequestError || reason instanceof BookParseError ? reason.message
  : reason instanceof Error && reason.name === "TimeoutError" ? "Хугацаа хэтэрлээ. Дахин оролдоно уу." : fallback;

/**
 * A one-time note for the page the student goes to next (saved, deleted, the practice's cost). Pages change in this
 * browser without a reload, so a module variable carries it; a reload simply shows no note.
 */
let flash: { at: string; text: string } | null = null;
function leaveFlash(at: string, text: string) { flash = { at, text }; }
function peekFlash(at: string) { return flash?.at === at ? flash.text : null; }
function clearFlash(at: string) { if (flash?.at === at) flash = null; }
function useFlash(at: string) {
  const [text] = useState(() => peekFlash(at));
  useEffect(() => clearFlash(at), [at]);
  return text;
}
export function FlashNote({ at }: { at: string }) {
  const text = useFlash(at);
  return text ? <p className={ui.note} role="status" data-flash="">{text}</p> : null;
}

/** The part a student last opened in a book, on this device, for "Үргэлжлүүлэх". */
const LAST = "library:last:";
const onStorage = (change: () => void) => { addEventListener("storage", change); return () => removeEventListener("storage", change); };
function lastPart(bookId: string) {
  try { const value = localStorage.getItem(LAST + bookId); return value && /^\d{1,4}$/.test(value) ? Number(value) : null; } catch { return null; }
}

/** The book page's main button: the first part, or the part last opened on this device. */
export function ReadButton({ bookId, slug, parts }: { bookId: string; slug: string; parts: [number, string][] }) {
  const last = useSyncExternalStore(onStorage, () => lastPart(bookId), () => null);
  const at = last === null ? -1 : parts.findIndex(([n]) => n === last);
  if (at > 0) return <Link className={bookButton.primary} href={partHref(slug, parts[at][0])} prefetch={false} data-book-read="continue">
    Үргэлжлүүлэх<span className={ui.buttonNote}>{parts[at][1]}</span><Icon name="arrow" size={16} />
  </Link>;
  return <Link className={bookButton.primary} href={partHref(slug, parts[0]?.[0] ?? 0)} prefetch={false} data-book-read="start">Уншиж эхлэх<Icon name="arrow" size={16} /></Link>;
}

/** Delete one's own book (allowed without Pro too); its practices go with it and its slot is free again. */
export function DeleteBook({ id, title }: { id: string; title: string }) {
  const router = useRouter();
  const [asking, setAsking] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function remove() {
    setBusy(true); setError("");
    try {
      await send(`${API}/${id}`, "DELETE");
      leaveFlash("shelf", `«${title}» устгагдлаа.`);
      router.replace(LIBRARY_PATH);
    } catch (reason) {
      setError(message(reason, "Номыг устгаж чадсангүй."));
      setBusy(false);
    }
  }
  return <>
    <button type="button" className={ui.quiet} onClick={() => setAsking(true)} disabled={busy} aria-busy={busy} aria-haspopup="dialog" data-book-delete="">
      <Icon name="trash" size={16} />Номыг устгах
    </button>
    {asking ? <ConfirmModal request={{
      title: `«${title}» номыг устгах уу?`,
      text: "Энэ номоос үүсгэсэн дасгал, хураангуй хамт устана. Нэмэлт үгэнд төлсөн кредит буцахгүй. Буцаах боломжгүй.",
      choices: [{ value: "delete", label: "Устгах", tone: "danger" }],
    }} onAnswer={value => { setAsking(false); if (value) void remove(); }} /> : null}
    {error ? <p className={ui.error} role="alert">{error}</p> : null}
  </>;
}

/** Keeps the open part in view inside the parts list (a column on wide screens, a strip on phones). */
export function PathFocus({ id }: { id: string }) {
  useEffect(() => {
    const list = document.getElementById(id);
    const item = list?.querySelector<HTMLElement>("a[aria-current='page']")?.parentElement;
    if (!list || !item) return;
    const box = list.getBoundingClientRect(), at = item.getBoundingClientRect();
    list.scrollTop += at.top - box.top - (list.clientHeight - at.height) / 2;
    list.scrollLeft += at.left - box.left - (list.clientWidth - at.width) / 2;
  }, [id]);
  return null;
}

type Word = { term: string; translation: string; example?: string };

const SUMMARY_LANGUAGES: Record<HelpLanguage, { name: string; make: string }> = {
  mn: { name: "Монгол", make: "Монголоор бичих" }, en: { name: "English", make: "Англиар бичих" },
};

/**
 * A part's tools above its text: a Reading Lab practice from it (or the way to the one already made), up to 20 new
 * words, which open in a dialog to be picked and saved to Vocabulary, a summary kept per language (2026-11-26) and
 * the passage help drawer (select text, then «AI-аас асуух»). Each uses its own AI price.
 */
export function PartTools({ book, part, label, chars, practice, summaries: saved }: {
  book: { id: string; slug: string; title: string; script: string };
  /** The part's number in the book (0-based). */
  part: number;
  label: string;
  chars: number;
  practice: { best: number | null; total: number } | null;
  /** Summaries already written for this part. */
  summaries: BookSummaryView[];
}) {
  const router = useRouter();
  const url = `${API}/${book.id}/parts/${part}`;
  const [count, setCount] = useState<number>(READING_COUNT.default);
  const [pending, setPending] = useState<"practice" | "words" | "save" | "summary" | null>(null);
  const [summaries, setSummaries] = useState(saved);
  const [shown, setShown] = useState<HelpLanguage>(saved[0]?.language ?? "mn");
  const [error, setError] = useState("");
  const [note, setNote] = useState("");
  const [words, setWords] = useState<Word[] | null>(null);
  const [chosen, setChosen] = useState<Set<number>>(new Set());
  const [leaving, setLeaving] = useState(false);
  const { apply } = useCredits();
  const { openHelp } = useReader();
  const short = chars < BOOK_LIMITS.practiceMinChars;
  const unsaved = Boolean(words?.length);

  // "Үргэлжлүүлэх" on the book's page opens this part next time.
  useEffect(() => { try { localStorage.setItem(LAST + book.id, String(part)); } catch { /* A convenience only. */ } }, [book.id, part]);
  // A paid word list not yet saved: closing or reloading the tab asks first (the dialog itself blocks the page's links).
  useEffect(() => {
    if (!unsaved) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); };
    addEventListener("beforeunload", warn);
    return () => removeEventListener("beforeunload", warn);
  }, [unsaved]);

  async function makePractice() {
    if (pending) return;
    setPending("practice"); setError(""); setNote("");
    try {
      const data = await send(`${url}/practice`, "POST", { language: "mn", count }, 175_000);
      apply(data);
      const made = readSavedPractice(data.practice);
      if (!made) throw new RequestError("Дасгал бүрэн ирсэнгүй. Хуудсаа дахин ачаална уу.");
      const receipt = readReceipt(data);
      leaveFlash("practice:" + made.id, receipt ? `Дасгал бэлэн боллоо. ${receipt.spent} кредит зарцууллаа.` : "Дасгал бэлэн боллоо.");
      // The overlay stays until the practice page is shown.
      router.push(practiceHref(book.slug, part));
    } catch (reason) {
      setError(message(reason, "Дасгал үүсгэж чадсангүй. Дахин оролдоно уу."));
      setPending(null);
    }
  }
  async function findWords() {
    if (pending) return;
    setPending("words"); setError(""); setNote("");
    try {
      const data = await send(`${url}/vocabulary`, "POST", { language: "mn", count: VOCABULARY_WORDS }, 175_000);
      apply(data);
      const list = Array.isArray(data.candidates) ? data.candidates.filter((item): item is Word =>
        record(item) && typeof item.term === "string" && typeof item.translation === "string") : [];
      setWords(list); setChosen(new Set(list.map((_, index) => index)));
      const receipt = readReceipt(data);
      if (receipt) setNote(`${list.length} шинэ үг олдлоо. ${receipt.spent} кредит зарцууллаа.`);
    } catch (reason) { setError(message(reason, "Үг олж чадсангүй. Дахин оролдоно уу.")); }
    finally { setPending(null); }
  }
  async function saveWords() {
    if (!words || pending || !chosen.size) return;
    setPending("save"); setError("");
    try {
      const picked = words.filter((_, index) => chosen.has(index)).map(word => ({ term: word.term, translation: word.translation, example: word.example ?? null }));
      const deck = book.title.slice(0, 40).trim() || "Миний ном";
      const data = await send("/api/workspace/vocabulary/words", "POST", { action: "add", words: picked, deckName: deck, sourceName: label.slice(0, 160) });
      setWords(null);
      setNote(`${typeof data.added === "number" ? data.added : picked.length} үг Үгсийн санд «${deck}» багцад нэмэгдлээ.`);
    } catch (reason) { setError(message(reason, "Үгсийг хадгалж чадсангүй.")); }
    finally { setPending(null); }
  }
  async function makeSummary(language: HelpLanguage) {
    if (pending) return;
    setPending("summary"); setError(""); setNote("");
    try {
      const data = await send(`${url}/summary`, "POST", { language }, 100_000);
      apply(data);
      const made = readBookSummaryView(data.summary);
      if (!made) throw new RequestError("Хураангуй бүрэн ирсэнгүй. Хуудсаа дахин ачаална уу.");
      setSummaries(list => [...list.filter(item => item.language !== made.language), made]);
      setShown(made.language);
      const receipt = readReceipt(data);
      if (receipt) setNote(`Хураангуй бэлэн боллоо. ${receipt.spent} кредит зарцууллаа.`);
    } catch (reason) { setError(message(reason, "Хураангуй бичиж чадсангүй. Дахин оролдоно уу.")); }
    finally { setPending(null); }
  }
  const close = () => { if (unsaved) setLeaving(true); else setWords(null); };

  const hold = readingPracticeHold(chars, 0, count);
  const wordHold = Math.min(vocabularyImportHold(VOCABULARY_WORDS), vocabularyImportCredits(chars, VOCABULARY_WORDS));
  const summaryPrice = bookSummaryCredits(chars, book.script !== "latin");
  const summary = summaries.find(item => item.language === shown) ?? summaries[0] ?? null;
  const overlay = pending === "words" ? "Үг цуглуулж байна…" : pending === "summary" ? "Хураангуй бичиж байна…" : "Хэсгээс дасгал бэлдэж байна…";
  return <section className={ui.tools} aria-label="Энэ хэсгийн дасгал">
    <ProcessingOverlay open={pending === "practice" || pending === "words" || pending === "summary"} title={overlay} detail={pending === "summary" ? "10–40 секунд орно." : "30–90 секунд орно."} />
    <div className={ui.toolRow}>
      <div className={ui.tool}>
        {practice ? <>
          <Link className={bookButton.primary} href={practiceHref(book.slug, part)} prefetch={false} data-book-open-practice=""><Icon name="check" size={16} />Дасгал нээх</Link>
          <span className={ui.toolNote}>{practice.best !== null ? `Шилдэг дүн ${practice.best}/${practice.total}` : `${practice.total} асуулт`}</span>
        </> : <>
          <label className={ui.countField}>Асуулт<input type="range" min={READING_COUNT.min} max={READING_COUNT.max} value={count} onChange={event => setCount(Number(event.currentTarget.value))} disabled={pending !== null} /><output>{count}</output></label>
          <button type="button" className={bookButton.primary} onClick={() => void makePractice()} disabled={short || pending !== null} data-book-practice=""><Icon name="spark" size={16} />Асуулт үүсгэх</button>
          <CreditCost action="reading-practice" cost={hold} upTo compact />
        </>}
      </div>
      <div className={ui.tool}>
        <button type="button" className={bookButton.secondary} onClick={() => void findWords()} disabled={pending !== null} data-book-words=""><Icon name="cards" size={16} />{VOCABULARY_WORDS} үг цуглуулах</button>
        <CreditCost action="vocabulary-import" cost={wordHold} upTo compact />
      </div>
      {summaries.length ? null : <div className={ui.tool}>
        <button type="button" className={bookButton.secondary} onClick={() => void makeSummary("mn")} disabled={pending !== null} data-book-summary-make="mn"><Icon name="book" size={16} />Хураангуй бичих</button>
        <CreditCost action="book-summary" cost={summaryPrice} compact />
      </div>}
      <div className={ui.tool}>
        <button type="button" className={bookButton.secondary} onClick={() => openHelp()} aria-haspopup="dialog" data-book-help-open=""><Icon name="spark" size={16} />AI-аас асуух</button>
        <CreditCost action="book-passage" compact />
      </div>
    </div>
    {summary ? <section className={ui.summary} aria-labelledby="book-summary-title" data-book-summary={summary.language}>
      <div className={ui.summaryHead}>
        <h2 id="book-summary-title">Хураангуй</h2>
        <div className={ui.summaryLangs} role="group" aria-label="Хураангуйн хэл">{(["mn", "en"] as const).map(language => summaries.some(item => item.language === language)
          ? <button key={language} type="button" aria-pressed={summary.language === language} onClick={() => setShown(language)}>{SUMMARY_LANGUAGES[language].name}</button>
          : <button key={language} type="button" onClick={() => void makeSummary(language)} disabled={pending !== null} data-book-summary-make={language}>
            {SUMMARY_LANGUAGES[language].make}<CreditCost action="book-summary" cost={summaryPrice} compact />
          </button>)}</div>
      </div>
      <div className={ui.summaryText} lang={summary.language}><Markdown text={summary.text} /></div>
    </section> : null}
    {practice ? <p className={ui.fine}>Энэ хэсгээс дасгал үүссэн. Дасгал дотроос «Шинэ асуулт» дарж хагас үнээр шинэ асуулт авна.</p>
      : short ? <p className={ui.fine}>Энэ хэсэг асуулт үүсгэхэд хэт богино ({number(BOOK_LIMITS.practiceMinChars)} тэмдэгтээс бага).</p> : null}
    {note ? <p className={ui.note} role="status">{note}</p> : null}
    {error ? <p className={ui.error} role="alert">{error}</p> : null}
    {words ? <Modal labelledBy="library-words-title" onClose={close} busy={pending !== null} size="narrow">
      <section className={voc.panel} data-book-word-list="">
        <div className={voc.panelHead}>
          <span className={voc.panelIcon} aria-hidden="true"><Icon name="cards" size={20} /></span>
          <div><h2 id="library-words-title">Шинэ үгс</h2><p>{label} · {words.length ? `${words.length} үг олдлоо. Үгсийн сандаа хадгалах үгсээ сонгоно уу.` : "шинэ үг олдсонгүй."}</p></div>
        </div>
        {words.length ? <ul className={ui.wordList}>{words.map((word, index) => <li key={index}><label>
          <input type="checkbox" checked={chosen.has(index)} onChange={() => setChosen(set => { const next = new Set(set); if (next.has(index)) next.delete(index); else next.add(index); return next; })} />
          <strong>{word.term}</strong><span>{word.translation}</span>
        </label></li>)}</ul> : null}
        <div className={voc.confirmActions}>
          <button type="button" className={voc.ghost} onClick={close} disabled={pending !== null} data-autofocus="">{words.length ? "Хадгалахгүй хаах" : "Хаах"}</button>
          {words.length ? <button type="button" className={voc.primary} onClick={() => void saveWords()} disabled={!chosen.size || pending !== null} aria-busy={pending === "save"}>
            Сонгосон {chosen.size} үгийг хадгалах
          </button> : null}
        </div>
      </section>
    </Modal> : null}
    {leaving ? <ConfirmModal request={{
      title: "Үгсээ хадгалахгүй юу?", cancel: "Буцах",
      text: "Олсон үгс Үгсийн санд хадгалагдаагүй байна. Хаавал тэдгээрт зарцуулсан кредит буцахгүй.",
      choices: [{ value: "drop", label: "Хадгалахгүй хаах", tone: "danger" }],
    }} onAnswer={value => { setLeaving(false); if (value) setWords(null); }} /> : null}
  </section>;
}

/** A part's practice in the Reading Lab runner; its back button returns to the part. */
export function LibraryPractice({ initial, back }: { initial: SavedPractice; back: { href: string; label: string } }) {
  const router = useRouter();
  const [own, setOwn] = useState(initial);
  const made = useFlash("practice:" + initial.id);
  const [renewed, setRenewed] = useState<string | null>(null);
  return <OwnPracticeRunner own={own} notice={renewed ?? made} backLabel={back.label}
    onState={state => setOwn(item => ({ ...item, state }))}
    onRenewed={(practice, text) => { setOwn(practice); setRenewed(text); }}
    onBack={() => router.push(back.href)} />;
}

type Preview = { file: File; parsed: ParsedBook; words: number; chapters: BookChapter[]; price: number; tooLong: string | null; requestId: string };

/** The add page: pick or drop a file, see it read here (free), save it; or, with every slot in use, buy one more. */
export function AddBook({ initial }: { initial: BookShelf }) {
  const router = useRouter();
  const [shelf, setShelf] = useState(initial);
  const [preview, setPreview] = useState<Preview | null>(null);
  const [parsing, setParsing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [buying, setBuying] = useState(false);
  const [asking, setAsking] = useState(false);
  const [status, setStatus] = useState<{ kind: "error" | "note"; text: string } | null>(null);
  const [dragging, setDragging] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const { apply, spendYellow } = useCredits();
  const full = shelf.books.length >= shelf.capacity;

  async function pick(files: ArrayLike<File> | null | undefined) {
    const file = files?.[0];
    if (!file || parsing || saving) return;
    setStatus(null); setPreview(null); setParsing(true);
    try {
      const parsed = await parseBookFile(file);
      // The same rules the server applies, so the preview's words, pages and price are the ones it will charge.
      const built = buildBook(parsed.chapters);
      if (built.chars < BOOK_LIMITS.minChars) throw new BookParseError("Номоос хангалттай текст олдсонгүй. Скан хийсэн PDF-ийг одоогоор уншихгүй.");
      setPreview({ file, parsed, words: built.words, chapters: built.chapters, price: bookExtraCredits(built.words), tooLong: bookTooLong(built.words), requestId: newId() });
    } catch (reason) {
      setStatus({ kind: "error", text: message(reason, "Номыг уншиж чадсангүй. Өөр файл оролдоно уу.") });
    } finally { setParsing(false); }
  }
  function drop(event: DragEvent) {
    event.preventDefault(); setDragging(false);
    void pick(event.dataTransfer.files);
  }

  async function save() {
    if (!preview || preview.tooLong || saving) return;
    setSaving(true); setStatus(null);
    try {
      const body = { title: preview.parsed.title, author: preview.parsed.author, sourceKind: preview.parsed.sourceKind, chapters: preview.parsed.chapters, confirm: preview.price || null, requestId: preview.requestId };
      const data = await send(API, "POST", body, 90_000);
      // The server counted a different price (it never should): show it and ask again.
      if (record(data.confirm) && typeof data.confirm.price === "number") {
        setPreview({ ...preview, price: data.confirm.price });
        throw new RequestError(`Нэмэлт үнэ ${data.confirm.price} кредит болж шинэчлэгдлээ. Дахин баталгаажуулна уу.`);
      }
      apply(data);
      const book = readBookSummary(data.book);
      if (!book) throw new RequestError("Ном хадгалагдсан ч хариу бүрэн ирсэнгүй. Номын сан руу буцна уу.");
      const receipt = readReceipt(data);
      leaveFlash("book:" + book.id, `«${book.title}» тавиурт нэмэгдлээ.${receipt ? ` ${receipt.spent} кредит зарцууллаа.` : ""}`);
      // The overlay stays until the book's page is shown.
      router.push(bookHref(book.slug));
    } catch (reason) {
      setStatus({ kind: "error", text: message(reason, "Номыг хадгалж чадсангүй. Дахин оролдоно уу.") });
      setSaving(false);
    }
  }

  async function buySlot() {
    if (buying) return;
    setBuying(true); setStatus(null);
    try {
      const data = await send(`${API}/slots`, "POST", { requestId: newId() });
      const next = readBookShelf(data.shelf);
      if (next) setShelf(next);
      if (typeof data.spent === "number" && data.spent > 0) spendYellow(data.spent);
      setStatus({ kind: "note", text: `Номын зай нэмэгдлээ: одоо ${next?.capacity ?? shelf.capacity + 1} ном хадгална.` });
    } catch (reason) { setStatus({ kind: "error", text: message(reason, "Зай нэмж чадсангүй.") }); }
    finally { setBuying(false); }
  }

  const statusLine = status ? status.kind === "error" ? <p className={ui.error} role="alert">{status.text}</p> : <p className={ui.note} role="status">{status.text}</p> : null;
  return <div className={`wsp-page ${ui.page}`}>
    <ProcessingOverlay open={saving} title="Номыг хадгалж байна…" detail="Текстийг шахаж бүртгэлд хадгалж байна." />
    {asking ? <ConfirmModal request={{
      title: "Номын зай нэмэх үү?",
      text: `Нэг номын байнгын зайг ${BOOK_SLOTS.credits} шар (худалдаж авсан) кредитээр нэмнэ. Танд ${number(shelf.yellow)} шар кредит байна.`,
      choices: [{ value: "buy", label: `${BOOK_SLOTS.credits} кредитээр нэмэх` }],
    }} onAnswer={value => { setAsking(false); if (value) void buySlot(); }} /> : null}
    <Link className={ui.back} href={LIBRARY_PATH} prefetch={false}><Icon name="arrow" size={15} className={ui.backIcon} />Номын сан</Link>
    <header className={ui.head}>
      <p className={ui.eyebrow}>Номын сан</p>
      <h1>Ном нэмэх</h1>
      <p className={ui.lede}>EPUB эсвэл текст давхаргатай PDF номоо сонгоно уу. Файлыг таны хөтөч дээр уншиж бүлгүүдийг нь харуулна; зөвхөн текст нь хадгалагдана.</p>
    </header>
    <div className={ui.layout}>
      <div className={ui.main}>
        {statusLine}
        {full ? <section className={`${ui.step} ${ui.full}`} aria-labelledby="library-full" data-book-full="">
          <h2 id="library-full">Номын {shelf.capacity} зай дүүрсэн</h2>
          <p>Шинэ ном нэмэхийн тулд Номын сангаас нэг номоо устгах{shelf.canBuy ? ` эсвэл ${BOOK_SLOTS.credits} шар кредитээр нэг зай нэмнэ үү. Нэмсэн зай байнга үлдэнэ.` : `. Хамгийн ихдээ ${BOOK_SLOTS.max} ном хадгална.`}</p>
          <div className={ui.actions}>
            {shelf.canBuy ? <button type="button" className={ui.slotButton} onClick={() => setAsking(true)} disabled={buying} aria-busy={buying} aria-haspopup="dialog" data-book-slot="">
              <b aria-hidden="true" />Зай нэмэх · {BOOK_SLOTS.credits} шар кредит
            </button> : null}
            <Link className={bookButton.secondary} href={LIBRARY_PATH} prefetch={false}>Номын сан руу буцах</Link>
          </div>
          {shelf.canBuy ? <p className={ui.fine}>Танд {number(shelf.yellow)} шар кредит байна.</p> : null}
        </section> : preview ? <section className={ui.step} data-preview="" data-book-preview="" aria-labelledby="library-preview">
          <div className={ui.previewHead}>
            <span className={ui.cover} aria-hidden="true"><span className={ui.coverTitle}>{preview.parsed.title}</span></span>
            <div className={ui.previewTitle}>
              <strong id="library-preview">{preview.parsed.title}</strong>
              <small>{[preview.parsed.author, preview.file.name].filter(Boolean).join(" · ")}</small>
            </div>
          </div>
          <ul className={ui.facts}>
            <li><b>{number(preview.chapters.length)}</b> бүлэг</li>
            <li><b>{number(preview.words)}</b> үг</li>
            <li>ойролцоогоор <b>{number(bookPages(preview.words))}</b> хуудас</li>
            <li data-price={preview.price ? "" : undefined}>{preview.tooLong ? "Хэт урт" : preview.price ? <><b>{preview.price}</b> кредит</> : "Үнэгүй"}</li>
          </ul>
          <ol className={ui.chapterPreview}>{preview.chapters.map((chapter, index) => <li key={index}><span>{chapter.title}</span><small>{number(chapter.words)} үг{chapter.parts.length > 1 ? ` · ${chapter.parts.length} хэсэг` : ""}</small></li>)}</ol>
          {preview.tooLong ? <p className={ui.error} role="alert">{preview.tooLong}</p>
            : preview.price ? <p className={ui.warn} role="status">Энэ ном {number(BOOK_LIMITS.freeWords)} үгээс урт тул нэмэлт {preview.price} кредит төлнө ({number(BOOK_EXTRA_PRICE.perWords)} үг тутамд {BOOK_EXTRA_PRICE.credits}). Сарын болон багцын кредитээс эхэлж хасна; хадгалж чадахгүй бол буцаана.</p> : null}
          <div className={ui.stepActions}>
            <button type="button" className={bookButton.secondary} onClick={() => setPreview(null)} disabled={saving}>Өөр файл сонгох</button>
            {preview.tooLong ? null : <button type="button" className={bookButton.primary} onClick={() => void save()} disabled={saving} data-book-save="">
              {preview.price ? <>Зөвшөөрч хадгалах · {preview.price} кредит</> : "Тавиурт нэмэх"}
            </button>}
          </div>
          {preview.price && !preview.tooLong ? <p className={ui.cost}><CreditCost action="book-extra-words" cost={preview.price} /></p> : null}
        </section> : <section className={ui.step} aria-label="Файл сонгох">
          <div className={`${lab.drop} ${ui.drop} ${dragging ? lab.dropActive : ""}`}
            onDragEnter={event => { event.preventDefault(); setDragging(true); }} onDragOver={event => event.preventDefault()}
            onDragLeave={event => { if (event.currentTarget === event.target) setDragging(false); }} onDrop={drop}>
            <input ref={input} type="file" accept={ACCEPT} className="sr-only" aria-label="Ном сонгох (EPUB эсвэл PDF)" disabled={parsing || saving}
              onChange={event => { const files = Array.from(event.target.files ?? []); event.target.value = ""; void pick(files); }} />
            <span className={lab.dropIcon} aria-hidden="true"><Icon name="book" size={26} /></span>
            <strong>{parsing ? "Номыг уншиж байна…" : dragging ? "Номоо тавина уу" : "Номоо энд чирэх"}</strong>
            <span>EPUB эсвэл PDF · {number(bookPages(BOOK_LIMITS.freeWords))} хуудас хүртэл үнэгүй</span>
            <button type="button" className={lab.choose} onClick={() => input.current?.click()} disabled={parsing || saving} aria-busy={parsing}>Ном сонгох</button>
          </div>
        </section>}
      </div>
      <aside className={ui.aside}>
        <section className={ui.sideCard} aria-labelledby="library-slots">
          <div className={ui.cardHead}><h2 id="library-slots">Таны тавиур</h2><span data-book-count="">{shelf.books.length} / {shelf.capacity} ном</span></div>
          <ul className={ui.slots} aria-hidden="true">{Array.from({ length: BOOK_SLOTS.max }, (_, index) =>
            <li key={index} data-state={index < shelf.books.length ? "used" : index < shelf.capacity ? "free" : "extra"} />)}</ul>
          <p className={ui.fine}>{shelf.capacity - shelf.books.length > 0 ? `${shelf.capacity - shelf.books.length} зай сул.` : "Бүх зай дүүрсэн."} Тасархай нь {BOOK_SLOTS.credits} шар кредитээр нэмэх зай.</p>
        </section>
        <Rules />
      </aside>
    </div>
  </div>;
}

/** The owner's rules for books (2026-11-23), from the same constants the server applies. */
function Rules() {
  return <section className={ui.sideCard} aria-labelledby="library-rules">
    <h2 id="library-rules">Нөхцөл</h2>
    <ul className={ui.rules}>
      <li>Pro багцад {BOOK_SLOTS.included} ном хадгална. Дахиад {BOOK_SLOTS_FOR_SALE} номын зайг тус бүр {BOOK_SLOTS.credits} шар кредитээр нэмнэ.</li>
      <li>{number(BOOK_LIMITS.freeWords)} үг (~{number(bookPages(BOOK_LIMITS.freeWords))} хуудас) хүртэл үнэгүй. {number(BOOK_LIMITS.maxWords)} үг хүртэлх номд {number(BOOK_EXTRA_PRICE.perWords)} үг тутамд {BOOK_EXTRA_PRICE.credits} кредит нэмнэ; түүнээс урт номыг авахгүй.</li>
      <li>Зөвхөн текст хадгалагдана, файл биш. Скан хийсэн PDF-ийг уншихгүй.</li>
      <li>Ном уншихад AI ашиглахгүй. Хэсгээс асуулт, үг, хураангуй үүсгэх, сонгосон хэсгээ AI-аас асуухад кредит гарна.</li>
      <li>Pro багц дуусахад номнууд устахгүй, түгжигдэнэ; сунгахад буцаж нээгдэнэ.</li>
    </ul>
  </section>;
}
