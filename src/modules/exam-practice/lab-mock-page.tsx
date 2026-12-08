import Link from "next/link";
import type { ReactNode } from "react";
import type { LabMock } from "./lab-mocks";
import { LabMockList } from "./lab-mock-list";
import styles from "./lab-mocks.module.css";

/** `before` is the lab's own content above the mocks (the TOEFL Listening tests); `mocksTitle` then heads the mock list. */
type Head = { exam: string; eyebrow: string; title: string; lead?: string; before?: ReactNode; mocksTitle?: string };

/**
 * A Workshop lab that is a list of mocks: back to the exam's Workshop tab, a title, one line and the cards. With `groups`
 * (the JLPT/HSK/TOPIK listening workshop: one group per level) each group gets its own heading.
 */
export function LabMockPage({ exam, eyebrow, title, lead, before, mocksTitle, ...list }: Head & ({ mocks: LabMock[] } | { groups: { title: string; mocks: LabMock[] }[] })) {
  return <div className={`wsp-page ${styles.page}`}>
    <Link className={styles.back} href={"/workspace/workshop?exam=" + exam}>← Workshop</Link>
    <header className={styles.head}><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{lead ? <p>{lead}</p> : null}</header>
    {before}
    {"groups" in list ? (list.groups.length ? list.groups.map(group => <LabMockSection key={group.title} title={group.title} mocks={group.mocks} />) : <LabMockList mocks={[]} />)
      : mocksTitle ? <LabMockSection title={mocksTitle} mocks={list.mocks} /> : <LabMockList mocks={list.mocks} />}
  </div>;
}

/** The mock list inside another lab's page, under its own content (the JLPT/HSK/TOPIK reading practice). */
export function LabMockSection({ title, mocks }: { title: string; mocks: LabMock[] }) {
  return <section className={styles.section} aria-label={title}><h2>{title}</h2><LabMockList mocks={mocks} /></section>;
}
