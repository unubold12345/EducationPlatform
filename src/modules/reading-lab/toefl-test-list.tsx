import Link from "next/link";
import { Icon } from "@/modules/workspace/icons";
import type { TestCardState } from "./toefl-tests";
import styles from "./reading.module.css";

/** One test's card: what the page may show without the test itself. */
export type ToeflTestCard = { id: string; number: number; summary: string; passages: string[]; questions: number; minutes: number; open: boolean; state: TestCardState | null };

/**
 * The ten full TOEFL Reading tests on the TOEFL Reading page (owner request 2026-11-30), in the IELTS samples' card
 * style. An open test links to its runner; a locked one to sign-in or the plans (`lockedHref`), naming the plans.
 */
export function ToeflTestList({ tests, lockedHref, lockedNote }: { tests: ToeflTestCard[]; lockedHref: string; lockedNote: string }) {
  const locked = tests.some(test => !test.open);
  return <section className={styles.section} aria-labelledby="rl-tests">
    <div className={styles.sectionHead}><h2 id="rl-tests">Бүтэн Reading тестүүд</h2><span>Module 1 + Module 2 (Upper эсвэл Lower) · {locked ? "эхнийх нь үнэгүй" : "бүгд нээлттэй"}</span></div>
    <div className={styles.samples}>
      {tests.map(test => {
        const number = String(test.number).padStart(2, "0");
        const body = <>
          <span className={styles.sampleTop}><span className={styles.sampleNum}>{number}</span><span className={styles.level}>TOEFL iBT 2026</span></span>
          <strong lang="en">Reading Test {number}</strong>
          <span className={styles.topic} lang="en">{test.passages.join(" · ")}</span>
          <span className={styles.summary}>{test.summary}</span>
          <span className={styles.types} lang="en">Complete the Words · Read in Daily Life · Read an Academic Passage</span>
          <span className={styles.sampleFoot}>
            <span>{test.questions} асуулт · {test.minutes} минут</span>
            {!test.open ? null : test.state?.best != null && test.state.stage === "done" ? <em data-full={test.state.best === test.questions ? "" : undefined}>{test.state.best}/{test.questions}</em>
              : test.state && (test.state.stage === "router" || test.state.stage === "module2") ? <em>Үргэлжилж байна</em>
                : test.state?.best != null ? <em>Шилдэг {test.state.best}/{test.questions}</em>
                  : <span className={styles.go}>Эхлэх<Icon name="arrow" size={15} /></span>}
          </span>
        </>;
        return test.open
          ? <Link key={test.id} className={styles.sample} href={`/labs/toefl-reading/${number}`} prefetch={false} data-toefl-test={test.id}>{body}</Link>
          : <Link key={test.id} className={styles.sample} href={lockedHref} prefetch={false} data-locked="" data-toefl-test-locked={test.id}>{body}</Link>;
      })}
    </div>
    {locked && lockedNote ? <p className={styles.lockNote}>{lockedNote}</p> : null}
  </section>;
}
