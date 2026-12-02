import Link from "next/link";
import styles from "@/modules/reading-lab/reading.module.css";
import { Icon } from "@/modules/workspace/icons";
import type { TestCardState, TestLevel, TestSkill } from "./tests";

/** One test's card: what the page may show without the test itself. */
export type TopikTestCard = { id: string; slug: string; level: TestLevel; number: number; summary: string; questions: number; minutes: number; state: TestCardState | null };

const LEVEL: Record<TestLevel, string> = { 1: "Ⅰ", 2: "Ⅱ" };
const PAPER: Record<TestSkill, { title: string; ko: string; parts: Record<TestLevel, string>; path: string }> = {
  reading: { title: "Бүтэн тест: 읽기", ko: "읽기", path: "/labs/reading/topik/", parts: { 1: "어휘 · 문법 · 안내문 · 순서 · 긴 글", 2: "문법 · 광고 · 그래프 · 기사 제목 · 소설 · 논설문" } },
  listening: { title: "Бүтэн тест: 듣기", ko: "듣기", path: "/labs/listening/topik/", parts: { 1: "대답 · 장소 · 그림 · 대화 · 안내", 2: "그림 · 그래프 · 대화 · 토론 · 강연" } },
};

/**
 * The TOPIK Workshop's full tests of one skill on its workshop page (owner request 2026-12-02), a block per level, in
 * the card style of the TOEFL Lab, JLPT and HSK Workshop tests. The page is already behind the TOPIK plan, so every
 * card opens its runner.
 */
export function TopikTestList({ skill, tests }: { skill: TestSkill; tests: TopikTestCard[] }) {
  const paper = PAPER[skill];
  const levels = [...new Set(tests.map(test => test.level))];
  return <section className={styles.section} id="tests" style={{ marginTop: 8 }} aria-labelledby="topik-tests-title">
    <div className={styles.sectionHead}><h2 id="topik-tests-title">{paper.title}</h2><span>Жинхэнэ TOPIK-ийн бүх даалгаврын төрөл · mock-оос хэцүү · шинэ агуулга</span></div>
    {levels.map(level => <div key={level} style={{ marginBottom: 18 }}>
      <div className={styles.samples}>
        {tests.filter(test => test.level === level).map(test => {
          const number = String(test.number).padStart(2, "0");
          return <Link key={test.id} className={styles.sample} href={paper.path + test.slug} prefetch={false} data-topik-test={test.id}>
            <span className={styles.sampleTop}><span className={styles.sampleNum}>{number}</span><span className={styles.level}>TOPIK {LEVEL[level]}</span></span>
            <strong>TOPIK {LEVEL[level]} <span lang="ko">{paper.ko}</span> · Test {number}</strong>
            <span className={styles.topic}>{test.summary}</span>
            <span className={styles.types} lang="ko">{paper.parts[level]}</span>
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
