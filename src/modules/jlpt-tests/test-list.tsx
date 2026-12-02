import Link from "next/link";
import styles from "@/modules/reading-lab/reading.module.css";
import { Icon } from "@/modules/workspace/icons";
import type { TestCardState, TestLevel, TestSkill } from "./tests";

/** One test's card: what the page may show without the test itself. */
export type JlptTestCard = { id: string; slug: string; level: TestLevel; number: number; summary: string; questions: number; minutes: number; state: TestCardState | null };

const PAPER: Record<TestSkill, { title: string; ja: string; parts: string; path: string }> = {
  reading: { title: "Бүтэн тест: 文法・読解", ja: "文法・読解", parts: "文法 · 文章の文法 · 短文 · 中文 · 情報検索", path: "/labs/reading/jlpt/" },
  listening: { title: "Бүтэн тест: 聴解", ja: "聴解", parts: "課題理解 · ポイント理解 · 発話表現 · 即時応答", path: "/labs/listening/jlpt/" },
};

/**
 * The JLPT Workshop's full tests of one skill on its workshop page (owner request 2026-12-01), a block per level, in
 * the card style of the TOEFL Lab tests. The page is already behind the JLPT plan, so every card opens its runner.
 */
export function JlptTestList({ skill, tests }: { skill: TestSkill; tests: JlptTestCard[] }) {
  const paper = PAPER[skill];
  const levels = [...new Set(tests.map(test => test.level))];
  return <section className={styles.section} id="tests" style={{ marginTop: 8 }} aria-labelledby="jlpt-tests-title">
    <div className={styles.sectionHead}><h2 id="jlpt-tests-title">{paper.title}</h2><span>Жинхэнэ шалгалтын бүтэц, цаг · mock-оос хэцүү · шинэ агуулга</span></div>
    {levels.map(level => <div key={level} style={{ marginBottom: 18 }}>
      <div className={styles.samples}>
        {tests.filter(test => test.level === level).map(test => {
          const number = String(test.number).padStart(2, "0");
          return <Link key={test.id} className={styles.sample} href={paper.path + test.slug} prefetch={false} data-jlpt-test={test.id}>
            <span className={styles.sampleTop}><span className={styles.sampleNum}>{number}</span><span className={styles.level}>JLPT {level}</span></span>
            <strong><span lang="ja">{level} {paper.ja}</span> · Test {number}</strong>
            <span className={styles.topic}>{test.summary}</span>
            <span className={styles.types} lang="ja">{paper.parts}</span>
            <span className={styles.sampleFoot}>
              <span>{test.questions} асуулт · {test.minutes} минут</span>
              {test.state?.stage === "running" ? <em>Үргэлжилж байна</em>
                : test.state?.best != null ? <em data-full={test.state.best === test.questions ? "" : undefined}>{test.state.stage === "done" ? "" : "Шилдэг "}{test.state.best}/{test.questions}</em>
                  : <span className={styles.go}>Эхлэх<Icon name="arrow" size={15} /></span>}
            </span>
          </Link>;
        })}
      </div>
    </div>)}
  </section>;
}
