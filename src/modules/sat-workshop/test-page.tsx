import "server-only";
import Link from "next/link";
import type { ReactNode } from "react";
import { practiceDuringMockAllowed } from "@/lib/local-pilot";
import { getSession } from "@/lib/session";
import { BookHero, BookPage, bookButton, SittingNotice } from "@/components/book-page";
import { BookDone, BookRing } from "@/components/book-client";
import { LessonRunner } from "@/components/lesson-runner";
import styles from "@/components/book-page.module.css";
import { activeTimedSitting } from "@/modules/exams/active-sitting";
import type { LabMock } from "@/modules/exam-practice/lab-mocks";
import { LabMockPage } from "@/modules/exam-practice/lab-mock-page";
import { SAT_LESSON_STORE } from "./lesson-page";
import { freeTopic, lessonBook, publicTopic } from "./lessons";
import { hasSatWorkshop, satWorkshopPlans } from "./service";
import { SatTestList } from "./test-list";

const ROUTE: Record<string, string> = { m1: "Эхний модуль", easy: "Хоёр дахь модуль · хөнгөн", hard: "Хоёр дахь модуль · хүнд" };
const TYPES = {
  rw: "Craft and Structure · Information and Ideas · Standard English Conventions · Expression of Ideas",
  math: "Algebra · Advanced Math · Problem-Solving and Data Analysis · Geometry and Trigonometry",
};

/**
 * The SAT R&W or Math lab (owner 2026-12-01: "just show sat's rw and math example tests like ielts and toefl, do not make
 * sidebar", then "remove those too" for the question-type sets): like the TOEFL Reading and Listening labs, the three
 * practice tests as cards (one a module: Module 1 and both Module 2 routes), then the mocks' modules. `?topic=` opens one
 * module full width, its questions at once, no rules tab and no topic path; Math has the Desmos button (`tool`, closed at
 * first when `toolOpen` is false). Every signed-in student gets the first module; the SAT plan opens the rest. Only an open
 * module's questions reach the browser, never an answer. A timed sitting closes the page.
 */
export async function SatTestsPage({ book: bookId, path, topic: asked, tool, toolOpen, mocksTitle, mocks }: {
  book: "rw" | "math"; path: string; topic: unknown; tool?: ReactNode; toolOpen?: boolean; mocksTitle: string; mocks: LabMock[];
}) {
  const book = lessonBook(bookId), session = await getSession();
  const sitting = session && !practiceDuringMockAllowed() ? await activeTimedSitting(session.user.id) : null;
  const plan = session ? await hasSatWorkshop(session.user.id) : false;
  const unit = bookId === "math" ? "бодлого" : "асуулт", Unit = bookId === "math" ? "Бодлого" : "Асуулт";
  const index = book.topics.findIndex(topic => topic.id === asked);
  const plans = satWorkshopPlans().join(", ");

  if (sitting || index < 0) {
    const total = book.topics.reduce((sum, topic) => sum + topic.items.length, 0);
    if (sitting) return <BookPage back={{ href: "/workspace/workshop?exam=sat", label: "Workshop" }}
      hero={<BookHero eyebrow={`SAT · ${book.eyebrow}`} title={book.title} stats={[{ label: "Тест", value: 3 }, { label: Unit, value: total }]} />}>
      <SittingNotice href={sitting.href} what="SAT workshop" /></BookPage>;
    const cards = book.topics.map((topic, at) => ({ id: topic.id, test: Number(topic.id.slice(1, topic.id.indexOf("-"))), tag: topic.tag,
      route: ROUTE[topic.id.slice(topic.id.indexOf("-") + 1)] ?? "", count: topic.items.length, open: freeTopic(at) || plan }));
    return <LabMockPage exam="sat" eyebrow={`SAT · ${book.eyebrow}`} title={book.title} lead={book.lead} mocksTitle={mocksTitle} mocks={mocks}
      before={<SatTestList book={bookId} path={path} store={SAT_LESSON_STORE} cards={cards} unit={unit} types={TYPES[bookId]}
        lockedHref={session ? "/workspace/plans?exam=sat" : "/login?next=" + encodeURIComponent(path)}
        lockedNote={`Бусад модулиуд ${plans} багцад нээгдэнэ.${session ? "" : " Багцтай бол нэвтэрнэ үү."}`} />} />;
  }

  const chosen = book.topics[index], open = freeTopic(index) || plan, shown = open ? publicTopic(chosen) : null;
  const loginHref = "/login?next=" + encodeURIComponent(`${path}?topic=${chosen.id}`), next = book.topics[index + 1];
  const prefix = `${bookId}/${chosen.id}/`;
  const hero = <BookHero eyebrow={`SAT · ${book.eyebrow}`} title={chosen.title}
    stats={[{ label: Unit, value: chosen.items.length }, { label: "Зөв", value: <BookDone store={SAT_LESSON_STORE} prefix={prefix} /> }]}
    ring={<BookRing store={SAT_LESSON_STORE} prefix={prefix} total={chosen.items.length} />} />;
  const onward = next
    ? <Link className={bookButton.primary} href={`${path}?topic=${next.id}`} prefetch={false}>Дараах модуль →</Link>
    : <Link className={bookButton.primary} href={path} prefetch={false}>Бүх тест →</Link>;
  return <BookPage back={{ href: path, label: "Дасгал тестүүд" }} hero={hero}>
    <section className={styles.lesson} aria-label={chosen.title}>
      {shown
        ? <LessonRunner key={chosen.id} book={bookId} topicId={chosen.id} items={shown.items} signedIn={Boolean(session)} loginHref={loginHref}
          checkUrl="/api/labs/sat-lessons" store={SAT_LESSON_STORE} tool={tool} toolOpen={toolOpen} after={onward} />
        : <div className={styles.locked}><p><strong>{chosen.items.length} {unit}.</strong> Эхний модуль бүх хэрэглэгчид нээлттэй; бусад нь {plans} багцад багтана.</p>
          {session ? <Link className={bookButton.primary} href="/workspace/plans?exam=sat">Багц харах →</Link> : <Link className={bookButton.primary} href={loginHref}>Нэвтрэх →</Link>}</div>}
    </section>
  </BookPage>;
}
