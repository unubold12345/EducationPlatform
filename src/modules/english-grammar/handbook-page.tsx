import "server-only";
import Link from "next/link";
import { getSession } from "@/lib/session";
import { lockedTopic, publicTopic } from "@/modules/sat-workshop/lessons";
import { Icon } from "@/modules/workspace/icons";
import { BookHero, BookPage, bookButton, Fine, LessonHead, LessonNav, RuleCards, SittingNotice, type BookStat } from "@/components/book-page";
import { BookDone, BookPath, BookRing, BookTabs, TabButton, type PathFilter, type PathTopic } from "@/components/book-client";
import { findHandbookTopic, freeHandbookTopic, HANDBOOK, HANDBOOK_ITEMS, type HandbookTopic } from "./handbook";
import { EXAM_NAMES, HANDBOOK_PROGRESS_STORE as STORE, usedIn, type HandbookExam, type TreeEntry } from "./handbook-shared";
import { HandbookMock, HandbookPractice } from "./handbook-view";
import { allMockCounts, mockCounts } from "./mock-index";
import { grammarSitting, handbookPlans, hasEnglishPlan, topicMocks } from "./service";
import { grammarGroup, IELTS_USE_LABELS } from "./taxonomy";
import styles from "@/components/book-page.module.css";

// The English grammar handbook page (owner request 2026-11-21) on the server: which topic, what this student may open, the
// mocks' questions they can practise. Laid out like the JLPT/HSK/TOPIK word decks (owner: those workshops are "really well
// designed so simple and good layout"): hero, numbered topic path, the topic with the tabs Дүрэм / Дасгал / Mock-ийн асуулт.
// One page for the standalone handbook (/labs/grammar, IELTS and TOEFL) and the SAT and ЭЕШ workshop entries.

const PLANS_HREF: Record<HandbookExam | "all", string> = {
  all: "/workspace/plans", eesh: "/workspace/plans?exam=entrance", sat: "/workspace/plans?exam=sat", toefl: "/workspace/plans?exam=toefl", ielts: "/workspace/plans?exam=ielts",
};
const FILTERS: PathFilter[] = [
  { id: "all", label: "Бүгд" },
  { id: "eesh", label: "ЭЕШ", note: "ЭЕШ-ийн mock-д гарсан дүрэм" },
  { id: "sat", label: "SAT", note: "SAT-ийн mock-д гарсан дүрэм" },
  { id: "toefl", label: "TOEFL", note: "TOEFL-ийн mock-д гарсан дүрэм" },
  { id: "ielts", label: "IELTS", note: "IELTS Writing, Speaking-д оноо өгдөг дүрэм" },
];
const EXAMS = ["eesh", "sat", "toefl", "ielts"] as const;

export type HandbookData = Awaited<ReturnType<typeof loadHandbook>>;
/** Everything one handbook page shows. `exam` presets the path's filter and the Mock tab; `path` is where topic links go. */
export async function loadHandbook({ topic: asked, exam, path }: { topic: unknown; exam: HandbookExam | null; path: string }) {
  const session = await getSession(), userId = session?.user.id;
  const sitting = userId ? await grammarSitting(userId) : null;
  const plan = userId ? await hasEnglishPlan(userId) : false;
  const counts = allMockCounts();
  const entries: TreeEntry[] = HANDBOOK.map(topic => ({
    ...lockedTopic(topic), group: topic.meta.group, level: topic.meta.level, open: plan || freeHandbookTopic(topic.id),
    mocks: counts[topic.id] ?? { eesh: 0, sat: 0, toefl: 0 }, ielts: topic.meta.ielts ?? [],
  }));
  // Without a topic, the first one this exam uses (the first topic overall otherwise).
  const fallback = exam ? entries.find(entry => usedIn(entry, exam)) : undefined;
  const found = findHandbookTopic(asked) ?? findHandbookTopic(fallback?.id) ?? { topic: HANDBOOK[0], index: 0 };
  const entry = entries[found.index];
  const mocks = sitting ? { entries: [], locked: { eesh: 0, sat: 0, toefl: 0 } } : await topicMocks(userId, found.topic.id);
  const query = (id: string) => `${path}?topic=${id}${exam && path === "/labs/grammar" ? `&exam=${exam}` : ""}`;
  return {
    signedIn: Boolean(session), sitting, entries, topic: found.topic, entry, index: found.index, exam, path,
    open: entry.open, mocks, plans: handbookPlans(), plansHref: PLANS_HREF[exam ?? "all"],
    loginHref: "/login?next=" + encodeURIComponent(query(found.topic.id)),
    prev: HANDBOOK[found.index - 1] ? { href: query(HANDBOOK[found.index - 1].id), title: HANDBOOK[found.index - 1].title } : null,
    next: HANDBOOK[found.index + 1] ? { href: query(HANDBOOK[found.index + 1].id), title: HANDBOOK[found.index + 1].title } : null,
  };
}

/** Where the topic shows up: the mocks' question counts and, for IELTS, the Writing and Speaking parts it earns marks in. */
function ExamUse({ topic }: { topic: HandbookTopic }) {
  const counts = mockCounts(topic.id), ielts = topic.meta.ielts ?? [];
  const chips = (["eesh", "sat", "toefl"] as const).filter(exam => counts[exam]).map(exam =>
    <li key={exam}><b>{EXAM_NAMES[exam]}</b> mock-д {counts[exam]} асуулт</li>);
  return <ul className={styles.uses} aria-label="Шалгалтад">{chips}
    {ielts.length ? <li key="ielts"><b>IELTS</b> {ielts.map(use => IELTS_USE_LABELS[use]).join(", ")}</li> : null}
    {!chips.length && !ielts.length ? <li data-empty="">Mock-д тусгайлан гараагүй; бусад дүрмийн суурь</li> : null}</ul>;
}

/**
 * The whole handbook page: back link, hero (topics, exercises, the mocks' questions, this browser's right answers), the topic
 * path with the exam filter, the topic with its tabs, the previous and next topic. A locked topic shows its summary, where the
 * exams use it and what the plan opens; a timed sitting closes the page. `filterLink` carries the filter into topic links
 * (the standalone page only).
 */
export function HandbookBook({ data, back, eyebrow, lead, filterLink = true }: {
  data: HandbookData; back: { href: string; label: string }; eyebrow: string; lead?: string; filterLink?: boolean;
}) {
  const { topic, exam, mocks } = data;
  const totals = data.entries.reduce((sum, entry) => ({ eesh: sum.eesh + entry.mocks.eesh, sat: sum.sat + entry.mocks.sat, toefl: sum.toefl + entry.mocks.toefl }), { eesh: 0, sat: 0, toefl: 0 });
  const mockStat: BookStat = exam === "ielts" ? { label: "IELTS-д хэрэгтэй", value: `${data.entries.filter(entry => entry.ielts.length).length} сэдэв` }
    : { label: exam ? `${EXAM_NAMES[exam]} mock-ийн асуулт` : "Mock-ийн асуулт", value: exam ? totals[exam] : totals.eesh + totals.sat + totals.toefl };
  const hero = <BookHero eyebrow={eyebrow} title="Англи хэлний дүрэм"
    lead={lead ?? "A1-ээс C1 хүртэлх англи хэлний дүрэм. Сэдэв бүр аль шалгалтад гардгийг харуулж, mock-уудын асуултаар давтуулна."}
    stats={[{ label: "Сэдэв", value: HANDBOOK.length }, { label: "Дасгал", value: HANDBOOK_ITEMS }, mockStat, { label: "Зөв", value: <BookDone store={STORE} prefix="grammar/" /> }]}
    actions={data.sitting ? undefined : <>
      <TabButton to="practice" className={bookButton.primary}><Icon name="bolt" size={17} />Дасгал хийх</TabButton>
      <TabButton to="mock" className={bookButton.secondary}>Mock-ийн асуулт</TabButton></>}
    ring={<BookRing store={STORE} prefix="grammar/" total={HANDBOOK_ITEMS} />} />;
  if (data.sitting) return <BookPage back={back} hero={hero}><SittingNotice href={data.sitting.href} what="дүрмийн хэсэг" /></BookPage>;

  const shown = data.open ? publicTopic(topic) : null;
  const lockedMocks = mocks.locked.eesh + mocks.locked.sat + mocks.locked.toefl;
  const access = data.signedIn ? <Link className={bookButton.primary} href={data.plansHref}>Багц харах →</Link> : <Link className={bookButton.primary} href={data.loginHref}>Нэвтрэх →</Link>;
  const topics: PathTopic[] = data.entries.map(entry => ({ id: entry.id, title: entry.title, sub: entry.tag, count: entry.count, open: entry.open,
    group: grammarGroup(entry.group as HandbookTopic["meta"]["group"]).title, tags: EXAMS.filter(name => usedIn(entry, name)) }));
  const path = <BookPath label="Дүрмийн сэдвүүд" topics={topics} current={topic.id} path={data.path} book="grammar" store={STORE}
    filters={FILTERS} filter={exam ?? "all"} filterParam={filterLink ? "exam" : undefined} />;
  return <BookPage back={back} hero={hero} path={path}>
    <LessonHead eyebrow={`${data.index + 1}-р сэдэв · ${topic.meta.level}`} title={topic.title}
      meta={<><span lang="en">{topic.tag}</span> · {grammarGroup(topic.meta.group).title} · {topic.items.length} дасгал</>}
      summary={topic.summary} extra={<ExamUse topic={topic} />} />
    <BookTabs key={topic.id} label="Сэдвийн хэсэг" tabs={[
      { id: "rules", label: "Дүрэм", content: <RuleCards forms={topic.forms} points={shown?.points} tip={shown?.tip} tipLabel="Шалгалтын зөвлөгөө"
        action={<TabButton to="practice" className={bookButton.primary}>Дасгал хийх →</TabButton>}
        locked={<><p>Дүрмийн тайлбар, жишээ, дасгал нь англи хэлний багцад багтана ({data.plans.join(", ")}). Бүлэг бүрийн эхний сэдэв бүх хэрэглэгчид нээлттэй.</p>{access}</>} /> },
      { id: "practice", label: "Дасгал", count: topic.items.length, content: <HandbookPractice topicId={topic.id} items={shown ? shown.items : null} nextHref={data.next?.href}
        lockedCount={topic.items.length} signedIn={data.signedIn} loginHref={data.loginHref} plansHref={data.plansHref} plans={data.plans} /> },
      { id: "mock", label: "Mock-ийн асуулт", count: mocks.entries.length + lockedMocks, content: <HandbookMock topicId={topic.id} entries={mocks.entries}
        lockedMocks={mocks.locked} signedIn={data.signedIn} loginHref={data.loginHref} plansHref={data.plansHref} exam={exam} /> },
    ]} />
    <LessonNav prev={data.prev} next={data.next} />
    <Fine>Дүрэм, дасгалыг энэ сайтад зориулж бичсэн, багшийн хяналт хүлээж буй ноорог. Бүлэг бүрийн эхний сэдэв бүх хэрэглэгчид нээлттэй.</Fine>
  </BookPage>;
}
