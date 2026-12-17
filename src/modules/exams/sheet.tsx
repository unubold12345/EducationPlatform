"use client";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { SittingPause } from "./sitting-cover";
import type { StripItem } from "./session-tools";
import type { PublicStage } from "./types";
import "./sheet.css";

/**
 * What the runner draws on every timed stage: mock title, stage position, clock, save state, the stop button (`end`) and,
 * for admins, the skip buttons (`admin`).
 */
export type SheetChrome = { title: string; stageIndex: number; timeline: { title: string }[]; instructions: string; clock: ReactNode; status: string; end: ReactNode; admin?: ReactNode };
export type SheetGroup = { id: string; title: string; items: StripItem[] };

export type SheetProps = Props;
/** Another frame for the same stage pages, used only by the local /exam-layouts previews; the sitting itself sets none. */
export const SittingFrame = createContext<((props: SheetProps) => ReactNode) | null>(null);

/** One row of the question list: the question's skill or part, its first words and the answer chosen. */
export type SheetRow = { skill?: string; text: string; answer: string };
/** Set by the runner: a row per question of the stage, and the flag action of the list's chip and F key. */
export const SittingRows = createContext<{ rows: Record<string, SheetRow>; onFlag?: (id: string) => void }>({ rows: {} });

type Question = PublicStage["questions"][number];
const plain = (text: string) => text.replace(/\$[^$]*\$/g, "…").replace(/[*_#`>[\]{}\\]|<[^>]+>/g, "").replace(/（[ぁ-ゖァ-ヺー]+）/g, "").replace(/\s+/g, " ").trim();

/** The list's rows for a stage. `numbered`: options are numbered on the paper (JLPT, HSK, TOPIK), not lettered. */
export function sheetRows(questions: Question[], answers: Record<string, string>, numbered = false): Record<string, SheetRow> {
  return Object.fromEntries(questions.map(q => {
    const value = answers[q.id]?.trim() ?? "";
    const at = q.kind === "choice" && value ? q.options?.indexOf(answers[q.id]) ?? -1 : -1;
    const answer = at >= 0 ? q.optionLabels?.[at] ?? (numbered ? String(at + 1) : "ABCDEFGH"[at]) : value.length > 5 ? value.slice(0, 4) + "…" : value;
    const text = plain(q.prompt) || (q.toefl?.gap ? q.toefl.gap.prefix + "…" : q.toefl?.build ? q.toefl.build.context : q.hsk?.line?.text ?? q.topik?.line ?? q.topik?.sentence ?? "");
    return [q.id, { skill: q.domain, text, answer }];
  }));
}

type Props = {
  chrome: SheetChrome;
  /** The stage's own heading. */
  heading: string;
  /** Question-list sections, one per part or task; empty for a stage with nothing to jump to (writing, speaking, a break). */
  groups: SheetGroup[];
  current?: string;
  /** Jump to a question. Without it the list only shows progress (Listening follows the recording). */
  onJump?: (id: string) => void;
  /** Small switches beside the clock (Pinyin, ふりがな). */
  toggles?: ReactNode;
  /** Extra buttons above the page (calculator and formulas). */
  tools?: ReactNode;
  note?: string;
  /** The list's own name, when the paper has one (답안지, 解答用紙). */
  label?: ReactNode;
  className?: string;
  children: ReactNode;
};

/**
 * The timed sitting layout of every programme (owner pick 2026-12-17, layout 5 of /exam-layouts): every question of the
 * stage as a row in a list on the left (by part, with filters for open and flagged), the stage's page on the right with
 * Previous/Next, and a bar on top with the stages, clock, save state and the stop button. On phones one pane shows at a
 * time: «☰ Жагсаалт» opens the list and a row opens its page.
 */
export function SheetSitting(props: Props) {
  const frame = useContext(SittingFrame);
  return frame ? frame(props) : <ListSitting {...props} />;
}

type Filter = "all" | "open" | "flagged";

/**
 * The question the list stands on. A page reports its own `current` (some keep it on the first unanswered item of the
 * page), so after a jump the list counts from where it jumped until the page reports another question.
 */
function useCursor(current: string) {
  const [cursor, setCursor] = useState<string | null>(null);
  const [seen, setSeen] = useState(current);
  if (seen !== current) { setSeen(current); setCursor(null); }
  return [cursor ?? current, setCursor] as const;
}

function ListSitting({ chrome, heading, groups, current = "", onJump, toggles, tools, note, label, className = "", children }: Props) {
  const { rows, onFlag } = useContext(SittingRows);
  const [filter, setFilter] = useState<Filter>("all");
  const [view, setView] = useState<"list" | "detail">("detail");
  const [directions, setDirections] = useState(false);
  const [here, setCursor] = useCursor(current);
  const items = groups.flatMap(group => group.items);
  const at = items.findIndex(item => item.id === here);
  const answered = items.filter(item => item.state).length;
  const flagged = items.filter(item => item.flagged).length;
  const shown = (item: StripItem) => filter === "all" || (filter === "open" ? !item.state : item.flagged);
  const group = groups.find(entry => entry.items.some(item => item.id === here));
  const list = items.length > 0;
  const many = chrome.timeline.length > 5;
  const moves = Boolean(onJump) && list;
  const jump = (id: string) => { if (onJump) { setCursor(id); onJump(id); } };
  const flag = () => { if (moves && here && onFlag) onFlag(here); };
  const step = (delta: number) => { const next = items[at + delta]; if (next) jump(next.id); };
  // J/K move and F flags, as the list shows; the pages' own keys (arrows, A–E, F) keep working beside them.
  const canFlag = moves && Boolean(onFlag);
  const latest = useRef({ step, flag, moves, canFlag });
  useEffect(() => { latest.current = { step, flag, moves, canFlag }; });
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
      const target = event.target as HTMLElement | null;
      const typing = target instanceof HTMLInputElement ? !/^(radio|checkbox|button)$/.test(target.type) : !!target && (/^(TEXTAREA|SELECT)$/.test(target.tagName) || target.isContentEditable);
      if (typing || document.querySelector("[role=dialog]")) return;
      const key = event.key.toLowerCase(), now = latest.current;
      // Only a key the list can act on is taken; otherwise the page's own keys get it.
      if ((key === "j" || key === "k") && now.moves) now.step(key === "j" ? 1 : -1);
      else if (key === "f" && now.canFlag) now.flag();
      else return;
      event.preventDefault();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const pick = (id: string) => { jump(id); setView("detail"); };

  // The add-word key (vocabulary/word-catch.tsx) names the mock and part a caught word came from.
  return <div className={"sit " + className} data-view={list ? view : "detail"} data-list={list ? "" : undefined} data-word-source={`${chrome.title} · ${heading}`}>
    {/* Leaving the tab or window covers the questions until «Үргэлжлүүлэх»; the clock keeps running (sitting-cover.tsx). */}
    <SittingPause clock={chrome.clock} />
    <header className="sit-top">
      <div className="sit-title"><p>{chrome.title}</p><h1 title={heading}>{heading}</h1></div>
      {/* A long paper (IELTS, TOEFL) or a narrow bar shows only the part it is on, with its place in the paper. */}
      <ol className="sit-stages" aria-label="Хэсгүүд" data-many={many ? "" : undefined}>{chrome.timeline.map((stage, i) => <li key={stage.title + i} title={stage.title} data-state={i < chrome.stageIndex ? "done" : i === chrome.stageIndex ? "current" : undefined} aria-current={i === chrome.stageIndex ? "step" : undefined}>
        <span>{i < chrome.stageIndex ? "✓" : i + 1}</span><em>{stage.title}</em><small>/ {chrome.timeline.length}</small>
      </li>)}</ol>
      <div className="sit-top-extra">
        <p className="sit-save" role="status">{chrome.status}</p>
        {toggles ? <div className="sit-toggles">{toggles}</div> : null}
        {chrome.admin ? <div className="sit-admin">{chrome.admin}</div> : null}
        <div className="sit-end">{chrome.end}</div>
      </div>
      <div className="sit-clock">{chrome.clock}</div>
    </header>

    <div className="sit-body">
      {list ? <aside className="sit-list" aria-label="Асуултын жагсаалт">
        <div className="sit-list-head">
          <p><span>{label ?? "Хариултын хуудас"}</span><b>{answered}/{items.length}</b></p>
          <button type="button" className="sit-list-close" onClick={() => setView("detail")}>Хуудас руу →</button>
          <div className="sit-meter" aria-hidden="true"><i style={{ width: (answered / items.length) * 100 + "%" }} /></div>
        </div>
        <div className="sit-filters" role="group" aria-label="Шүүх">
          <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>Бүгд <b>{items.length}</b></button>
          <button type="button" aria-pressed={filter === "open"} onClick={() => setFilter("open")}>Хариулаагүй <b>{items.length - answered}</b></button>
          <button type="button" aria-pressed={filter === "flagged"} onClick={() => setFilter("flagged")}>Тэмдэгтэй <b>{flagged}</b></button>
        </div>
        <div className="sit-groups">
          {groups.map(entry => {
            const visible = entry.items.filter(shown);
            if (!visible.length) return null;
            return <section className="sit-group" key={entry.id}>
              {groups.length > 1 || entry.title !== heading ? <h2 title={entry.title}>{entry.title}</h2> : null}
              <ul>{visible.map(item => {
                const row = rows[item.id];
                return <li key={item.id}><button type="button" className="sit-row" aria-current={item.id === here ? "true" : undefined} data-state={item.state} data-flagged={item.flagged ? "" : undefined} disabled={!onJump} onClick={() => pick(item.id)}
                  aria-label={`Асуулт ${item.label}${item.state ? ", хариулсан" : ", хариулаагүй"}${item.flagged ? ", тэмдэгтэй" : ""}`}>
                  <span className="sit-row-n">{item.label}</span>
                  <span className="sit-row-text"><b>{row?.skill || entry.title}</b><span>{row?.text ?? ""}</span></span>
                  {item.flagged ? <span className="sit-row-flag" aria-hidden="true">⚑</span> : null}
                  <kbd className="sit-row-ans" aria-hidden="true">{item.state ? row?.answer || "✓" : "—"}</kbd>
                </button></li>;
              })}</ul>
            </section>;
          })}
          {items.every(item => !shown(item)) ? <p className="sit-empty">Энд асуулт алга.</p> : null}
        </div>
        {moves ? <p className="sit-keys"><kbd>J</kbd><kbd>K</kbd> шилжих · <kbd>F</kbd> тэмдэглэх</p> : null}
      </aside> : null}

      <section className="sit-detail" aria-label={heading}>
        <div className="sit-crumb">
          {list ? <button type="button" className="sit-back" onClick={() => setView("list")}>☰ Жагсаалт <b>{answered}/{items.length}</b></button> : null}
          <p><span>{group?.title ?? heading}</span>{at >= 0 ? <><span aria-hidden="true">›</span><b>Асуулт {items[at].label}</b></> : null}</p>
          <div className="sit-crumb-tools">
            {tools}
            {chrome.instructions ? <button type="button" aria-expanded={directions} aria-controls="sit-directions" onClick={() => setDirections(!directions)}>Заавар</button> : null}
          </div>
        </div>
        <div className="sit-sheet">
          {directions ? <div className="sit-directions" id="sit-directions"><p>{chrome.instructions}</p><button type="button" className="text-link" onClick={() => setDirections(false)}>Хаах</button></div> : null}
          {note ? <p className="sit-note">{note}</p> : null}
          {children}
        </div>
        {moves ? <div className="sit-actions">
          {canFlag ? <button type="button" className="sit-flag" aria-pressed={items[at]?.flagged ?? false} disabled={at < 0} onClick={flag} aria-keyshortcuts="F"><span aria-hidden="true">⚑</span>{items[at]?.flagged ? "Тэмдэглэсэн" : "Тэмдэглэх"}<kbd aria-hidden="true">F</kbd></button> : null}
          <span className="sit-spacer" />
          <button type="button" className="button small secondary" disabled={at <= 0} onClick={() => step(-1)} aria-keyshortcuts="K">Өмнөх<kbd aria-hidden="true">K</kbd></button>
          <button type="button" className="button small" disabled={at < 0 || at >= items.length - 1} onClick={() => step(1)} aria-keyshortcuts="J">Дараах<kbd aria-hidden="true">J</kbd></button>
        </div> : null}
      </section>
    </div>
  </div>;
}

/** A reading text above its questions, in a card that folds away (the list layout's reading view). */
export function PassageCard({ children, label = "Текст" }: { children: ReactNode; label?: string }) {
  const [open, setOpen] = useState(true);
  return <section className="sit-passage" data-open={open ? "" : undefined} aria-label={label}>
    <button type="button" className="sit-passage-toggle" aria-expanded={open} onClick={() => setOpen(!open)}><span>{label}</span><span aria-hidden="true">{open ? "Нуух" : "Харах"}</span></button>
    {open ? <div className="sit-passage-scroll">{children}</div> : null}
  </section>;
}
