"use client";
import { useId, useState } from "react";
import { SAT_MODULES, splitTarget, type SatSection, type SectionNeed } from "./catalog";
import styles from "./sat.module.css";

export type PlannerData = Record<SatSection, { table: Record<number, SectionNeed>; total: number; cut: number; module: number }>;

const LEANS = [{ value: -2, label: "R&W давуу" }, { value: 0, label: "Тэнцүү" }, { value: 2, label: "Math давуу" }] as const;

// Workshop → SAT → Онооны төлөвлөгөө (/labs/sat-score, owner request 2026-11-20): a target total split between the sections,
// and for each section the right answers it takes on each Module 2 route of these mocks. The numbers come from the server
// (the same unofficial curve as the Pro progress page); this only picks a row. Grades nothing and stores nothing.
export function SatPlanner({ data }: { data: PlannerData }) {
  const [total, setTotal] = useState(1200);
  const [lean, setLean] = useState(0);
  const rangeId = useId();
  const split = splitTarget(total, lean);
  const card = (section: SatSection) => {
    const { table, total: questions, cut, module } = data[section], score = split[section], need = table[score];
    return <div key={section} className={styles.sectionCard}>
      <h3>{SAT_MODULES[section].label}</h3>
      <span className={styles.sectionScore}>{score}</span>
      <dl className={styles.need}>
        <div><dt>Хүнд Module 2-оор</dt><dd>{need?.higher === null || need?.higher === undefined ? "—" : `${need.higher}/${questions} зөв`}</dd></div>
        <div><dt>Хөнгөн Module 2-оор</dt><dd>{need?.lower === null || need?.lower === undefined ? "хүрэхгүй" : `${need.lower}/${questions} зөв`}</dd></div>
        <div><dt>Хүнд модуль руу орох</dt><dd>Module 1-д {cut}/{module}</dd></div>
      </dl>
      <p className={styles.muted}>{need?.lower === null
        ? `${score} оноонд хүрэхийн тулд Module 1-д дор хаяж ${cut} асуулт зөв хариулж хүнд модуль руу орох шаардлагатай.`
        : need?.higher !== null && need?.higher !== undefined && need.lower !== null && need.lower > need.higher
          ? `Хөнгөн модуль руу орвол ${need.lower - need.higher} асуулт илүү зөв хариулах хэрэгтэй болно. Module 1-д анхаарна уу.`
          : "Энэ түвшинд аль ч модулиар хүрч болно."}</p>
    </div>;
  };
  return <div className={styles.planner}>
    <section className={styles.panel} aria-label="Зорилго">
      <div className={styles.target}>
        <label htmlFor={rangeId} className={styles.muted}>Зорилгын нийт оноо</label>
        <output htmlFor={rangeId}>{total}</output>
        <input id={rangeId} type="range" min={400} max={1600} step={10} value={total} onChange={event => setTotal(Number(event.target.value))} />
        <div className={styles.scale} aria-hidden="true"><span>400</span><span>1000</span><span>1600</span></div>
      </div>
      <div className={styles.choiceRow} role="group" aria-label="Аль хэсэгт илүү сайн бэ">
        {LEANS.map(item => <button key={item.value} type="button" aria-pressed={lean === item.value} onClick={() => setLean(item.value)}>{item.label}</button>)}
      </div>
      <span className={styles.badge}>Албан бус тооцоо</span>
      <p className={styles.muted}>Манай mock-уудын тооцоо (±40 оноо хэсэг бүрт). Бодит SAT-ийн оноо асуулт бүрийн хүндээс хамаардаг тул яг ийм байх албагүй.</p>
    </section>
    <div className={styles.main}>
      <div className={styles.sections}>{card("rw")}{card("math")}</div>
      <section className={styles.panel}>
        <h2>Adaptive модуль хэрхэн ажилладаг вэ</h2>
        <p>Хэсэг бүр хоёр модультай. Module 1-ийн дүнгээр Module 2 хүнд эсвэл хөнгөн болно. Хөнгөн Module 2-оор хэсгийн оноо дээд талдаа хязгаарлагдана, тиймээс өндөр оноо авахын тулд Module 1 хамгийн чухал.</p>
        <p className={styles.muted}>Манай mock-уудад R&W-ийн Module 1-д {data.rw.cut}/{data.rw.module}, Math-ийн Module 1-д {data.math.cut}/{data.math.module} зөв хариулбал хүнд модуль нээгдэнэ.</p>
      </section>
    </div>
  </div>;
}
