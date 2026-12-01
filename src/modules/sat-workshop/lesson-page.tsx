import "server-only";
import Link from "next/link";
import type { ReactNode } from "react";
import { practiceDuringMockAllowed } from "@/lib/local-pilot";
import { getSession } from "@/lib/session";
import { Icon } from "@/modules/workspace/icons";
import { BookHero, BookPage, bookButton, LessonHead, LessonNav, RuleCards, SittingNotice } from "@/components/book-page";
import { BookDone, BookPath, BookRing, BookTabs, TabButton, type PathTopic } from "@/components/book-client";
import { LessonRunner } from "@/components/lesson-runner";
import styles from "@/components/book-page.module.css";
import { activeTimedSitting } from "@/modules/exams/active-sitting";
import { freeTopic, lessonBook, publicTopic, type LessonBookId } from "./lessons";
import { hasSatWorkshop, satWorkshopPlans } from "./service";

export const SAT_LESSON_STORE = "sat-lessons-v1";

/**
 * A SAT lesson book on the server, laid out like the JLPT/HSK/TOPIK word decks (owner 2026-11-21: those workshops are "really
 * well designed so simple and good layout"): hero, numbered topic path, the topic with the tabs Арга (or Дүрэм) / Дасгал, the
 * previous and next topic, then `below` (the mocks' modules, the formula sheet). With `tool` (Desmos) the calculator sits
 * beside each question, open at first unless `toolOpen` is false (then only after its button is clicked). With
 * `exercisesOnly` (the R&W and Math labs, owner 2026-12-01: "just show exercises without any instruction like ielts and
 * toefl workshops") there is no lead, no Арга tab and no topic summary: the topic's title, then its exercises. Guests and
 * every signed-in student see the first topic; the SAT plan opens the rest. Only open topics' rules and questions reach the
 * browser, never an answer. A timed sitting closes the page.
 */
export async function SatLessonPage({ book: bookId, path, topic: asked, tool, toolOpen, below, belowLabel, exercisesOnly = false }: {
  book: LessonBookId; path: string; topic: unknown; tool?: ReactNode; toolOpen?: boolean; below?: ReactNode; belowLabel?: string; exercisesOnly?: boolean;
}) {
  const book = lessonBook(bookId), session = await getSession();
  const sitting = session && !practiceDuringMockAllowed() ? await activeTimedSitting(session.user.id) : null;
  const plan = session ? await hasSatWorkshop(session.user.id) : false;
  const total = book.topics.reduce((sum, topic) => sum + topic.items.length, 0), prefix = `${bookId}/`;
  const back = { href: "/workspace/workshop?exam=sat", label: "Workshop" };
  const hero = <BookHero eyebrow={`SAT · ${book.eyebrow}`} title={book.title} lead={exercisesOnly ? undefined : book.lead}
    stats={[{ label: "Сэдэв", value: book.topics.length }, { label: "Дасгал", value: total }, { label: "Зөв", value: <BookDone store={SAT_LESSON_STORE} prefix={prefix} /> }]}
    actions={sitting ? undefined : <>
      {exercisesOnly ? null : <TabButton to="practice" className={bookButton.primary}><Icon name="bolt" size={17} />Дасгал хийх</TabButton>}
      {below && belowLabel ? <a className={bookButton.secondary} href="#book-below">{belowLabel}</a> : null}</>}
    ring={<BookRing store={SAT_LESSON_STORE} prefix={prefix} total={total} />} />;
  if (sitting) return <BookPage back={back} hero={hero}><SittingNotice href={sitting.href} what="SAT workshop" /></BookPage>;

  const topics: PathTopic[] = book.topics.map((topic, index) => ({ id: topic.id, title: topic.title, sub: topic.tag, count: topic.items.length, group: topic.group, open: freeTopic(index) || plan }));
  const index = Math.max(0, book.topics.findIndex(topic => topic.id === asked));
  const chosen = book.topics[index], open = topics[index].open, shown = open ? publicTopic(chosen) : null;
  const loginHref = "/login?next=" + encodeURIComponent(`${path}?topic=${chosen.id}`);
  const link = (at: number) => book.topics[at] ? { href: `${path}?topic=${book.topics[at].id}`, title: book.topics[at].title } : null;
  const next = link(index + 1);
  // A locked topic: what it holds and the plan or sign-in button, on both tabs.
  const lockedNote = <><p><strong>{chosen.items.length} дасгал.</strong> Эхний сэдэв бүх хэрэглэгчид нээлттэй; бусад сэдэв {satWorkshopPlans().join(", ")} багцад багтана.</p>
    {session ? <Link className={bookButton.primary} href="/workspace/plans?exam=sat">Багц харах →</Link> : <Link className={bookButton.primary} href={loginHref}>Нэвтрэх →</Link>}</>;
  const runner = shown
    ? <LessonRunner key={chosen.id} book={bookId} topicId={chosen.id} items={shown.items} signedIn={Boolean(session)} loginHref={loginHref} checkUrl="/api/labs/sat-lessons"
      store={SAT_LESSON_STORE} tool={tool} toolOpen={toolOpen} after={next ? <Link className={bookButton.primary} href={next.href} prefetch={false} scroll={false}>Дараах сэдэв →</Link> : undefined} />
    : <div className={styles.locked}>{lockedNote}</div>;
  const rulesLabel = bookId === "expression" ? "Дүрэм" : "Арга";
  return <BookPage back={back} hero={hero} below={below}
    path={<BookPath label="Сэдвүүд" topics={topics} current={chosen.id} path={path} book={bookId} store={SAT_LESSON_STORE} />}>
    <LessonHead eyebrow={`${index + 1}-р сэдэв${chosen.group ? ` · ${chosen.group}` : ""}`} title={chosen.title}
      meta={<><span lang="en">{chosen.tag}</span> · {chosen.items.length} дасгал</>} summary={exercisesOnly ? undefined : chosen.summary}
      extra={chosen.note && !exercisesOnly ? <ul className={styles.uses}><li>{chosen.note}</li></ul> : undefined} />
    {exercisesOnly ? runner : <BookTabs key={chosen.id} tabs={[
      { id: "rules", label: rulesLabel, content: <RuleCards points={shown?.points} tip={shown?.tip} locked={lockedNote}
        action={<TabButton to="practice" className={bookButton.primary}>Дасгал хийх →</TabButton>} /> },
      { id: "practice", label: "Дасгал", count: chosen.items.length, content: runner },
    ]} />}
    <LessonNav prev={link(index - 1)} next={next} />
  </BookPage>;
}
