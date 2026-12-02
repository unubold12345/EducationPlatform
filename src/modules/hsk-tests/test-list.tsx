import Link from "next/link";
import styles from "@/modules/reading-lab/reading.module.css";
import { Icon } from "@/modules/workspace/icons";
import type { TestCardState, TestLevel, TestSkill } from "./tests";

/** One test's card: what the page may show without the test itself. */
export type HskTestCard = { id: string; slug: string; level: TestLevel; number: number; summary: string; questions: number; minutes: number; state: TestCardState | null };

const PAPER: Record<TestSkill, { title: string; zh: string; parts: Record<TestLevel, string>; path: string }> = {
  reading: { title: "Бүтэн тест: 阅读", zh: "阅读", path: "/labs/reading/hsk/", parts: { 1: "图片 · 回答 · 选词填空 · 短文", 2: "图片 · 选词填空 · 句子 · 短文" } },
  listening: { title: "Бүтэн тест: 听力", zh: "听力", path: "/labs/listening/hsk/", parts: { 1: "词语 · 句子 · 对话和图片 · 回答问题", 2: "句子 · 对话和图片 · 对话和问题" } },
};

/**
 * The HSK Workshop's full tests of one skill on its workshop page (owner request 2026-12-02), a block per level, in
 * the card style of the TOEFL Lab and JLPT Workshop tests. The page is already behind the HSK plan, so every card
 * opens its runner.
 */
export function HskTestList({ skill, tests }: { skill: TestSkill; tests: HskTestCard[] }) {
  const paper = PAPER[skill];
  const levels = [...new Set(tests.map(test => test.level))];
  return <section className={styles.section} id="tests" style={{ marginTop: 8 }} aria-labelledby="hsk-tests-title">
    <div className={styles.sectionHead}><h2 id="hsk-tests-title">{paper.title}</h2><span>HSK 3.0-ийн бүтэц, цаг · mock-оос хэцүү · шинэ агуулга</span></div>
    {levels.map(level => <div key={level} style={{ marginBottom: 18 }}>
      <div className={styles.samples}>
        {tests.filter(test => test.level === level).map(test => {
          const number = String(test.number).padStart(2, "0");
          return <Link key={test.id} className={styles.sample} href={paper.path + test.slug} prefetch={false} data-hsk-test={test.id}>
            <span className={styles.sampleTop}><span className={styles.sampleNum}>{number}</span><span className={styles.level}>HSK {level}</span></span>
            <strong>HSK {level} <span lang="zh-CN">{paper.zh}</span> · Test {number}</strong>
            <span className={styles.topic}>{test.summary}</span>
            <span className={styles.types} lang="zh-CN">{paper.parts[level]}</span>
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
