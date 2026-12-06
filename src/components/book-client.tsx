"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Icon } from "@/modules/workspace/icons";
import { doneIn, useLessonStore } from "./lesson-runner";
import styles from "./book-page.module.css";

// The interactive parts of a Workshop book page (owner 2026-11-21: like the JLPT/HSK/TOPIK deck page): the numbered topic
// path with this browser's progress, the lesson's segmented tabs, the hero's progress ring. Topics are links (?topic=), so
// every topic has its own address; progress is the per-browser record of right answers kept by the exercises.

export const ring = (share: number) => ({ "--share": `${Math.round(Math.min(1, Math.max(0, share)) * 360)}deg` }) as CSSProperties;

const TAB_EVENT = "book-tab";
/** A button anywhere on the page (the hero, the rules) that opens one of the lesson's tabs. */
export function TabButton({ to, className, children }: { to: string; className?: string; children: ReactNode }) {
  return <button type="button" className={className ?? styles.primary} onClick={() => window.dispatchEvent(new CustomEvent(TAB_EVENT, { detail: to }))}>{children}</button>;
}

export type BookTab = { id: string; label: string; count?: number; content: ReactNode };
/** The lesson's tabs (Дүрэм / Дасгал / Mock-ийн асуулт). A tab's content mounts the first time it opens and stays mounted,
 * so answers survive switching back and forth; the page passes a new key per topic. */
export function BookTabs({ tabs, label = "Сэдвийн хэсэг" }: { tabs: BookTab[]; label?: string }) {
  const [at, setAt] = useState(tabs[0]?.id);
  const [seen, setSeen] = useState<string[]>(tabs[0] ? [tabs[0].id] : []);
  const bar = useRef<HTMLDivElement>(null);
  const go = useCallback((id: string, scroll: boolean) => {
    if (!tabs.some(tab => tab.id === id)) return;
    setAt(id); setSeen(current => current.includes(id) ? current : [...current, id]);
    const box = bar.current;
    if (!scroll || !box) return;
    const top = box.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * .55) box.scrollIntoView({ block: "start", behavior: "smooth" });
  }, [tabs]);
  useEffect(() => {
    const open = (event: Event) => go(String((event as CustomEvent).detail), true);
    window.addEventListener(TAB_EVENT, open);
    return () => window.removeEventListener(TAB_EVENT, open);
  }, [go]);
  return <>
    <div ref={bar} className={styles.lessonBar}>
      <div className={styles.tabs} role="tablist" aria-label={label}>{tabs.map(tab => <button key={tab.id} type="button" role="tab" id={`book-tab-${tab.id}`}
        aria-selected={at === tab.id} aria-controls={`book-panel-${tab.id}`} onClick={() => go(tab.id, false)}>
        {tab.label}{tab.count !== undefined ? <small>{tab.count}</small> : null}</button>)}</div>
    </div>
    {tabs.map(tab => <div key={tab.id} id={`book-panel-${tab.id}`} role="tabpanel" aria-labelledby={`book-tab-${tab.id}`} hidden={at !== tab.id} className={styles.tabPanel}>
      {seen.includes(tab.id) ? tab.content : null}</div>)}
  </>;
}

/** Right answers under `prefix`; with `topics`, only in those topics ("<prefix><topic>/<item>"). */
const doneOf = (solved: Record<string, boolean>, prefix: string, topics?: string[]) => topics
  ? topics.reduce((sum, topic) => sum + doneIn(solved, prefix + topic + "/"), 0) : doneIn(solved, prefix);

/** The hero's ring: the share of the book's exercises this browser has answered right. */
export function BookRing({ store, prefix, total, topics }: { store: string; prefix: string; total: number; topics?: string[] }) {
  const right = doneOf(useLessonStore(store), prefix, topics), share = total ? right / total : 0, percent = Math.round(share * 100);
  return <div className={styles.heroRing} style={ring(share)} role="img" aria-label={`${percent}% зөв хариулсан`}>
    <span><strong>{percent}%</strong><small>зөв хариулсан</small></span>
  </div>;
}

/** The hero's count of right answers in the book (this browser). */
export function BookDone({ store, prefix, topics }: { store: string; prefix: string; topics?: string[] }) {
  return <>{doneOf(useLessonStore(store), prefix, topics)}</>;
}

function Lock() {
  return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>;
}

export type PathTopic = { id: string; title: string; sub?: string; count: number; open: boolean; group?: string; tags?: string[] };
export type PathFilter = { id: string; label: string; note?: string };
/**
 * The numbered topic path (the deck page's lesson path): one link per topic with its number, a ring of this browser's right
 * answers, a lock when the plan holds it. Topics come in groups (a heading where the group changes). With `filters`, a
 * segmented filter on top shows only the topics tagged with it; `filterParam` carries the filter into the topic links.
 */
export function BookPath({ label, topics, current, path, book, store, filters, filter: preset = "all", filterParam }: {
  label: string; topics: PathTopic[]; current: string; path: string; book: string; store: string;
  filters?: PathFilter[]; filter?: string; filterParam?: string;
}) {
  const solved = useLessonStore(store);
  const [filter, setFilter] = useState(preset);
  const list = useRef<HTMLDivElement>(null), nav = useRef<HTMLElement>(null), shownTopic = useRef(current);
  useEffect(() => {
    // Topic links keep the page where it is (owner 2026-11-24: switching topics jumped to the hero at the top). Only when
    // the reader was already below the start of the path and lesson does the new topic open at that start, not mid-way.
    if (shownTopic.current === current) return;
    shownTopic.current = current;
    const layout = nav.current?.parentElement;
    if (layout && layout.getBoundingClientRect().top < 0) layout.scrollIntoView({ block: "start" });
  }, [current]);
  useEffect(() => {
    // The current topic scrolls into the list's view (down the column, or along the strip on narrow screens); the page stays.
    const box = list.current, link = box?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!box || !link) return;
    const outer = box.getBoundingClientRect(), inner = link.getBoundingClientRect();
    if (box.scrollHeight > box.clientHeight + 1 && (inner.top < outer.top || inner.bottom > outer.bottom)) box.scrollTop += inner.top - outer.top - outer.height / 3;
    if (box.scrollWidth > box.clientWidth + 1 && (inner.left < outer.left || inner.right > outer.right)) box.scrollLeft += inner.left - outer.left - outer.width / 3;
  }, [current, filter]);
  const shown = topics.map((topic, index) => ({ topic, number: index + 1 })).filter(({ topic }) => filter === "all" || topic.tags?.includes(filter));
  const groups: { title?: string; entries: typeof shown }[] = [];
  for (const entry of shown) {
    const last = groups[groups.length - 1];
    if (last && last.title === entry.topic.group) last.entries.push(entry); else groups.push({ title: entry.topic.group, entries: [entry] });
  }
  const note = filters?.find(item => item.id === filter)?.note;
  const href = (id: string) => `${path}?topic=${id}${filterParam && filter !== "all" ? `&${filterParam}=${filter}` : ""}`;
  return <nav ref={nav} className={styles.path} aria-label={label}>
    {filters?.length ? <div className={styles.filter} role="group" aria-label="Шалгалтаар шүүх">{filters.map(item => <button key={item.id} type="button"
      aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>{item.label}</button>)}</div> : null}
    {note ? <p className={styles.filterNote}>{note}: {shown.length} сэдэв</p> : null}
    <div ref={list} className={styles.pathList}>
      {shown.length ? <div className={styles.pathGroups}>{groups.map((group, index) => <section key={(group.title ?? "") + index} className={styles.pathGroup} aria-label={group.title}>
        {group.title ? <h2 className={styles.pathGroupTitle}>{group.title}</h2> : null}
        <ol>{group.entries.map(({ topic, number }) => {
          const done = topic.open ? doneIn(solved, `${book}/${topic.id}/`) : 0;
          const complete = topic.open && topic.count > 0 && done >= topic.count;
          return <li key={topic.id}><Link href={href(topic.id)} prefetch={false} scroll={false} aria-current={topic.id === current ? "page" : undefined}>
            <span className={styles.node} style={ring(topic.count ? done / topic.count : 0)} data-complete={complete ? "true" : undefined}>
              <span>{complete ? <Icon name="check" size={16} /> : topic.open ? number : <Lock />}</span>
            </span>
            <span className={styles.nodeText}><strong>{topic.title}</strong>
              {topic.sub ? <small><span lang="en">{topic.sub}</span></small> : topic.open ? <small>{done} / {topic.count} зөв</small> : null}
              {topic.sub || !topic.open ? <span className="sr-only">{topic.open ? `, ${done} / ${topic.count} зөв` : ", түгжээтэй"}</span> : null}</span>
          </Link></li>;
        })}</ol>
      </section>)}</div> : <p className={styles.empty}>Сэдэв олдсонгүй.</p>}
    </div>
  </nav>;
}
