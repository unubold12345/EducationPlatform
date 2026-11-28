"use client";
import Link from "next/link";
import { useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { AnswerOptions } from "@/modules/exams/session-tools";
import type { LessonCheck, PublicItem } from "@/modules/sat-workshop/lessons";
import { Icon } from "@/modules/workspace/icons";
import styles from "./book-page.module.css";

// A topic's exercises one at a time (owner 2026-11-21: like the JLPT/HSK/TOPIK deck quiz): a progress bar of the topic's
// items, the text, the question, the choices as numbered cards, an answer bar that turns green or red with the explanation.
// Used by the English grammar handbook and the SAT lesson books. The page sends key-free items; `checkUrl` grades one at a
// time after its own access check. Which items a student got right is kept per browser under `store`
// ("<book>/<topic>/<item>" → right or not): a convenience only.

const EVENT = "lesson-store-change";
function read(store: string) { try { return window.localStorage.getItem(store) ?? ""; } catch { return ""; } }
function subscribe(callback: () => void) {
  window.addEventListener("storage", callback); window.addEventListener(EVENT, callback);
  return () => { window.removeEventListener("storage", callback); window.removeEventListener(EVENT, callback); };
}
function parse(raw: string): Record<string, boolean> {
  try { const value = JSON.parse(raw || "{}"); return value && typeof value === "object" ? value as Record<string, boolean> : {}; } catch { return {}; }
}
/** The browser's record of right answers in one store. */
export function useLessonStore(store: string) {
  const raw = useSyncExternalStore(subscribe, () => read(store), () => "");
  return useMemo(() => parse(raw), [raw]);
}
export function writeLessonStore(store: string, change: (current: Record<string, boolean>) => Record<string, boolean>) {
  try { window.localStorage.setItem(store, JSON.stringify(change(parse(read(store))))); window.dispatchEvent(new Event(EVENT)); } catch { /* Works without storage. */ }
}
/** Right answers under a prefix ("<book>/<topic>/", or "<book>/" for the whole book). */
export const doneIn = (solved: Record<string, boolean>, prefix: string) => Object.entries(solved).filter(([key, ok]) => ok && key.startsWith(prefix)).length;

/** The progress bar: one segment per question (right, wrong, right earlier in this browser, to review); click to jump. */
export function Segments({ states, at, onPick, label }: { states: (string | null)[]; at: number; onPick: (index: number) => void; label: (index: number) => string }) {
  return <ol className={styles.segments} aria-label="Асуултууд">{states.map((state, index) => <li key={index}>
    <button type="button" aria-label={label(index)} aria-current={index === at ? "step" : undefined} data-state={state ?? undefined} onClick={() => onPick(index)} />
  </li>)}</ol>;
}

/** Long passages and tables read beside the question, as on the exam screen; a short sentence sits above it. */
export const isLongStem = (passage: string | undefined, table: unknown) => Boolean(table) || (passage?.length ?? 0) > 240;
/** Short options (a word or two) go in two columns. */
export const shortOptions = (options: string[] | undefined) => Boolean(options?.length) && options!.every(option => option.length <= 30);
/** Scrolls a box into view when its top has gone above the screen. */
export function keepInView(box: HTMLElement | null) {
  if (box && box.getBoundingClientRect().top < 0) box.scrollIntoView({ block: "start" });
}

const share = (value: number) => ({ "--share": `${Math.round(Math.min(1, value) * 360)}deg` }) as CSSProperties;

/** The practice tab: a topic's items one at a time, the check, the explanation, the next item, the topic's score at the end.
 * `tool` (Desmos on the SAT Math pages) sits beside the question behind its toggle, open at first unless `toolOpen` is false
 * (the Math lab: owner 2026-11-23, Desmos only on a click); `after` goes under the score. */
export function LessonRunner({ book, topicId, items, signedIn, loginHref, checkUrl, store, numberLabel = "Хариу (бүхэл тоо, аравтын эсвэл энгийн бутархай)", tool, toolLabel = "Desmos", toolOpen = true, after }: {
  book: string; topicId: string; items: PublicItem[]; signedIn: boolean; loginHref: string; checkUrl: string; store: string; numberLabel?: string;
  tool?: ReactNode; toolLabel?: string; toolOpen?: boolean; after?: ReactNode;
}) {
  const solved = useLessonStore(store);
  const [at, setAt] = useState(0);
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [results, setResults] = useState<Record<string, LessonCheck>>({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [finished, setFinished] = useState(false);
  const [toolOn, setToolOn] = useState(toolOpen);
  const box = useRef<HTMLElement>(null);
  const item = items[Math.min(at, items.length - 1)];
  const key = (id: string) => `${book}/${topicId}/${id}`;
  if (!item) return <p className={styles.muted}>Энэ сэдэвт дасгал алга.</p>;
  const result = results[item.id], value = responses[item.id] ?? "";
  const checked = items.filter(entry => results[entry.id]).length, correct = items.filter(entry => results[entry.id]?.correct).length;
  const go = (index: number) => { setAt(index); setError(""); setFinished(false); keepInView(box.current); };
  const next = () => { if (at < items.length - 1) go(at + 1); else { setFinished(true); keepInView(box.current); } };
  async function check() {
    if (!value || busy) return;
    setBusy(true); setError("");
    try {
      const response = await fetch(checkUrl, { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ book, topic: topicId, item: item.id, response: value }), signal: AbortSignal.timeout(15000) });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) { setError(body.error ?? "Шалгаж чадсангүй."); return; }
      setResults(current => ({ ...current, [item.id]: body as LessonCheck }));
      writeLessonStore(store, current => ({ ...current, [key(item.id)]: Boolean(body.correct) }));
    } catch { setError("Сүлжээний алдаа. Дахин оролдоно уу."); } finally { setBusy(false); }
  }
  function restart() {
    setResponses({}); setResults({}); go(0);
    writeLessonStore(store, current => Object.fromEntries(Object.entries(current).filter(([entry]) => !entry.startsWith(`${book}/${topicId}/`))));
  }
  const states = items.map(entry => results[entry.id] ? (results[entry.id].correct ? "correct" : "wrong") : solved[key(entry.id)] ? "earlier" : null);
  const toolShown = Boolean(tool) && toolOn;
  const split = !toolShown && isLongStem(item.passage, item.table);
  const table = item.table ? <div className={styles.dataTable} lang="en"><table>
    {item.table.title ? <caption>{item.table.title}</caption> : null}
    <thead><tr>{item.table.head.map((cell, column) => <th key={column} scope="col">{cell}</th>)}</tr></thead>
    <tbody>{item.table.rows.map((row, line) => <tr key={line}>{row.map((cell, column) => column === 0 ? <th key={column} scope="row">{cell}</th> : <td key={column}>{cell}</td>)}</tr>)}</tbody>
  </table></div> : null;
  const text = item.passage ? <p className={split ? styles.passage : styles.sentence} lang="en">{item.passage}</p> : null;
  const top = <div className={styles.quizTop}>
    <strong>{finished ? "Дууслаа" : `${at + 1} / ${items.length}`}</strong>
    <Segments states={states} at={finished ? -1 : at} onPick={go} label={index => `Дасгал ${index + 1}`} />
    {checked ? <span className={styles.quizScore}>{correct}/{checked} зөв</span> : null}
    {tool ? <button type="button" className={styles.toggle} aria-pressed={toolOn} onClick={() => setToolOn(on => !on)}>{toolLabel}</button> : null}
  </div>;

  if (finished) return <section ref={box} className={styles.quiz} aria-label="Дасгалын дүн">
    {top}
    <div className={styles.done}>
      <span className={styles.doneRing} style={share(correct / items.length)}><span><strong>{correct}/{items.length}</strong><small>зөв</small></span></span>
      <h3>{correct === items.length ? "Бүгд зөв!" : "Сэдвийн дасгал дууслаа"}</h3>
      <p>{checked < items.length ? `${items.length - checked} дасгалыг алгассан. Дээрх мөрөөс сонгож хийнэ үү.` : correct === items.length ? "Дараагийн сэдэв рүү орж болно." : "Алдсан дасгалаа дахин хийж үзээрэй."}</p>
      <div className={styles.panelActions}><button type="button" className={styles.secondary} onClick={restart}>Дахин хийх</button>{after}</div>
    </div>
  </section>;

  return <section ref={box} className={styles.quiz} aria-labelledby={`lesson-q-${item.id}`}>
    {top}
    <div className={styles.quizBody} data-split={split ? "" : undefined} data-tool={toolShown ? "" : undefined}>
      {split ? <div className={styles.quizText}>{text}{table}</div> : null}
      <div className={styles.quizMain}>
        {split ? null : <>{text}{table}</>}
        <p id={`lesson-q-${item.id}`} className={styles.question} lang="en">{item.prompt}</p>
        {item.kind === "choice"
          ? <div className={styles.choices} data-wide={shortOptions(item.options) ? undefined : ""}>
            <AnswerOptions name={`${book}-${topicId}-${item.id}`} selected={value} disabled={Boolean(result) || busy} onSelect={choice => setResponses(current => ({ ...current, [item.id]: choice }))}
              correctValue={result ? result.answer : undefined} options={(item.options ?? []).map(option => ({ value: option, content: option }))} /></div>
          : <label className={styles.numberField}><span>{numberLabel}</span>
            <input inputMode="decimal" autoComplete="off" maxLength={12} value={value} disabled={Boolean(result)} onChange={event => setResponses(current => ({ ...current, [item.id]: event.target.value }))}
              onKeyDown={event => { if (event.key === "Enter" && signedIn) void check(); }} /></label>}
        {error ? <p className={styles.error} role="alert">{error}</p> : null}
      </div>
      {toolShown ? <div className={styles.quizTool}>{tool}</div> : null}
    </div>
    <footer className={styles.answerBar} data-state={result ? (result.correct ? "correct" : "wrong") : undefined} aria-live="polite">
      <div className={styles.answerText}>
        {result ? <>
          <strong><Icon name={result.correct ? "check" : "close"} size={20} />{result.correct ? "Зөв" : "Буруу"}</strong>
          {!result.correct ? <p>Зөв хариу: <b lang="en">{result.answer}</b></p> : null}
          <p>{result.why}</p>
        </> : solved[key(item.id)] ? <p>Энэ дасгалд өмнө нь зөв хариулсан.</p> : null}
      </div>
      <div className={styles.answerActions}>
        {result ? <button type="button" className={styles.primary} onClick={next}>{at < items.length - 1 ? "Үргэлжлүүлэх" : "Дүнг харах"}</button>
          : signedIn ? <>
            {at < items.length - 1 ? <button type="button" className={styles.secondary} onClick={() => go(at + 1)}>Алгасах</button> : null}
            <button type="button" className={styles.primary} disabled={busy || !value} onClick={() => void check()}>{busy ? "Шалгаж байна…" : "Шалгах"}</button>
          </> : <Link className={styles.primary} href={loginHref}>Нэвтэрч шалгах →</Link>}
      </div>
    </footer>
  </section>;
}
