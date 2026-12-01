"use client";
import Link from "next/link";
import { doneIn, useLessonStore } from "@/components/lesson-runner";
import styles from "@/modules/reading-lab/reading.module.css";
import { Icon } from "@/modules/workspace/icons";

/** One practice-test module's card: what the list may show without its questions. */
export type SatTestCard = { id: string; test: number; tag: string; route: string; count: number; open: boolean };

/**
 * The R&W or Math lab's practice tests as cards (owner 2026-12-01: "just show sat's rw and math example tests like ielts and
 * toefl, do not make sidebar"), in the card style of the TOEFL Reading and Listening tests: one card a module, the right
 * answers this browser has kept, an open card to its module, a locked one to sign-in or the plans (`lockedHref`).
 */
export function SatTestList({ book, path, store, cards, unit, types, lockedHref, lockedNote }: {
  book: string; path: string; store: string; cards: SatTestCard[]; unit: string; types: string; lockedHref: string; lockedNote: string;
}) {
  const solved = useLessonStore(store);
  const locked = cards.some(card => !card.open);
  return <section className={styles.section} style={{ marginTop: 0 }} aria-labelledby="sat-tests">
    <div className={styles.sectionHead}><h2 id="sat-tests">Дасгал тестүүд</h2><span>Module 1 + Module 2 (хөнгөн эсвэл хүнд) · {locked ? "эхнийх нь үнэгүй" : "бүгд нээлттэй"}</span></div>
    <div className={styles.samples}>
      {cards.map(card => {
        const done = doneIn(solved, `${book}/${card.id}/`);
        const body = <>
          <span className={styles.sampleTop}><span className={styles.sampleNum}>Тест {card.test}</span><span className={styles.level}>Digital SAT</span></span>
          <strong lang="en">{card.tag}</strong>
          <span className={styles.topic}>{card.route}</span>
          <span className={styles.types} lang="en">{types}</span>
          <span className={styles.sampleFoot}>
            <span>{card.count} {unit}</span>
            {!card.open ? null : done ? <em data-full={done === card.count ? "" : undefined}>{done}/{card.count} зөв</em>
              : <span className={styles.go}>Эхлэх<Icon name="arrow" size={15} /></span>}
          </span>
        </>;
        return card.open
          ? <Link key={card.id} className={styles.sample} href={`${path}?topic=${card.id}`} prefetch={false} data-sat-test={card.id}>{body}</Link>
          : <Link key={card.id} className={styles.sample} href={lockedHref} prefetch={false} data-locked="" data-sat-test-locked={card.id}>{body}</Link>;
      })}
    </div>
    {locked && lockedNote ? <p className={styles.lockNote}>{lockedNote}</p> : null}
  </section>;
}
