import Link from "next/link";
import styles from "@/modules/reading-lab/reading.module.css";
import { Icon } from "@/modules/workspace/icons";
import type { TestCardState } from "./tests";

/** One test's card: what the page may show without the test itself. */
export type ListeningTestCard = { id: string; number: number; summary: string; talks: string[]; questions: number; minutes: number; open: boolean; state: TestCardState | null };

/**
 * The ten full TOEFL Listening tests on the TOEFL Listening page (owner request 2026-12-01), in the card style of the
 * TOEFL Reading tests. An open test links to its runner; a locked one to sign-in or the plans (`lockedHref`).
 */
export function ListeningTestList({ tests, lockedHref, lockedNote }: { tests: ListeningTestCard[]; lockedHref: string; lockedNote: string }) {
  const locked = tests.some(test => !test.open);
  return <section className={styles.section} style={{ marginTop: 0 }} aria-labelledby="tl-tests">
    <div className={styles.sectionHead}><h2 id="tl-tests">Бүтэн Listening тестүүд</h2><span>Module 1 + Module 2 (Upper эсвэл Lower) · {locked ? "эхнийх нь үнэгүй" : "бүгд нээлттэй"}</span></div>
    <div className={styles.samples}>
      {tests.map(test => {
        const number = String(test.number).padStart(2, "0");
        const body = <>
          <span className={styles.sampleTop}><span className={styles.sampleNum}>{number}</span><span className={styles.level}>TOEFL iBT 2026</span></span>
          <strong lang="en">Listening Test {number}</strong>
          <span className={styles.topic} lang="en">{test.talks.join(" · ")}</span>
          <span className={styles.types} lang="en">Choose a Response · Conversation · Announcement · Academic Talk</span>
          <span className={styles.sampleFoot}>
            <span>{test.questions} асуулт · {test.minutes} орчим минут</span>
            {!test.open ? null : test.state?.best != null && test.state.stage === "done" ? <em data-full={test.state.best === test.questions ? "" : undefined}>{test.state.best}/{test.questions}</em>
              : test.state && (test.state.stage === "router" || test.state.stage === "module2") ? <em>Үргэлжилж байна</em>
                : test.state?.best != null ? <em>Шилдэг {test.state.best}/{test.questions}</em>
                  : <span className={styles.go}>Эхлэх<Icon name="arrow" size={15} /></span>}
          </span>
        </>;
        return test.open
          ? <Link key={test.id} className={styles.sample} href={`/labs/toefl-listening/${number}`} prefetch={false} data-toefl-test={test.id}>{body}</Link>
          : <Link key={test.id} className={styles.sample} href={lockedHref} prefetch={false} data-locked="" data-toefl-test-locked={test.id}>{body}</Link>;
      })}
    </div>
    {locked && lockedNote ? <p className={styles.lockNote}>{lockedNote}</p> : null}
  </section>;
}
