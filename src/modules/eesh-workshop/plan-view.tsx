"use client";
import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { drillHref, type EeshProgress } from "./contracts";
import { PLAN_GOAL, scorePlan, type PlanTopic } from "./plan";
import styles from "./eesh.module.css";

const round = (value: number) => Math.round(value * 10) / 10;
const knownText = { topic: "таны хариултаар", area: "чиглэлийн хариултаар", overall: "нийт хариултаар", none: "мэдээлэлгүй (50% гэж үзсэн)" } as const;

// Workshop → ЭЕШ → Онооны төлөвлөгөө (/labs/eesh/<subject>/plan, owner request 2026-11-20): the student sets a target, and
// the 2027 forecast's expected points per topic together with their own accuracy show which topics add the most points.
export function EeshPlan({ subject, total, topics, progress, signedIn, taskPage }: { subject: string; total: number; topics: PlanTopic[]; progress: EeshProgress | null; signedIn: boolean; taskPage: "part2" | "reading" }) {
  const base = useMemo(() => scorePlan({ total, topics, progress, target: 0 }), [total, topics, progress]);
  const [target, setTarget] = useState(() => Math.min(total, Math.max(40, Math.ceil((base.estimate + 15) / 5) * 5)));
  const plan = useMemo(() => scorePlan({ total, topics, progress, target }), [total, topics, progress, target]);
  const inputId = useId();
  const focus = new Set(plan.focus);
  const gap = Math.max(0, target - plan.estimate);
  // A topic with drill questions opens the drill; one without (Part II, texts) opens the whole-task page on that topic.
  const link = (row: PlanTopic) => drillHref(subject, "topic:" + row.id, row.drill > 0 ? "drill" : taskPage);
  // The JLPT reading page's layout (owner 2026-11-21): the ranked topics on the left, the target and its numbers in a card on
  // the right; the card comes first on a narrow page.
  return <div className={styles.split}>
    <div className={styles.splitSide}>
    <h2 className={styles.sideTitle}>Зорилго</h2>
    <div className={styles.planTarget}>
      <label htmlFor={inputId}>Зорилтот оноо</label>
      <div className={styles.planSlider}><input id={inputId} type="range" min={20} max={total} step={1} value={target} onChange={event => setTarget(Number(event.target.value))} /><output htmlFor={inputId}><b>{target}</b> / {total}</output></div>
    </div>
    <dl className={styles.facts}>
      <div className={styles.fact}><dt>Одоогийн тооцоо</dt><dd>≈ {Math.round(plan.estimate)} оноо</dd><small>{signedIn ? `${plan.checked} шалгасан хариултаас` : "Нэвтэрвэл таны хариултаас тооцно"}</small></div>
      <div className={styles.fact}><dt>Зорилт хүртэл</dt><dd>{gap ? `+${Math.ceil(gap)} оноо` : "Хүрсэн"}</dd><small>{gap ? `${plan.focus.length} сэдэв дээр ажиллавал` : "Одоогийн тооцоогоор"}</small></div>
      <div className={styles.fact}><dt>Боломжит дээд</dt><dd>≈ {Math.round(plan.ceiling)} оноо</dd><small>бүх сэдвийг {Math.round(PLAN_GOAL * 100)}% болговол</small></div>
    </dl>
    </div>
    <div className={styles.splitMain}>
    {!plan.reachable ? <p className={styles.notice}>Энэ зорилтод бүх сэдвээ {Math.round(PLAN_GOAL * 100)}% болгох нь ч хүрэлцэхгүй байж болзошгүй. Бүтэн mock-оор II хэсгийн оноогоо нэмэх эсвэл зорилтоо бага зэрэг бууруулна уу.</p> : null}
    <ol className={styles.topics}>{plan.rows.map((row, index) => {
      const href = link(row);
      return <li key={row.id} className={styles.topic} data-focus={focus.has(row.id) ? "" : undefined}>
        <span className={styles.rank}>{index + 1}</span>
        <div className={styles.topicMain}>
          <strong>{row.label}{focus.has(row.id) ? <span className={styles.focusTag}>Эхлээд</span> : null}</strong>
          <div className={styles.topicMeta}>
            <span>{row.domain}</span>
            <span>2027 онд ≈ {round(row.points)} оноо{row.p !== null ? ` · ${Math.round(row.p * 100)}% магадлалтай` : ""}</span>
            <span>Гүйцэтгэл {Math.round(row.accuracy * 100)}% · {knownText[row.known]}</span>
          </div>
        </div>
        <div className={styles.topicSide}>
          <span><b>+{round(row.gain)}</b>боломжит оноо</span>
          {href ? <Link className={styles.drillLink} href={href} prefetch={false} aria-label={row.label + ": дасгал хийх"}>Дасгал</Link> : null}
        </div>
      </li>;
    })}</ol>
    <p className={styles.note}>Тооцоо: сэдэв бүрийн 2027 оны таамагласан оноо × таны тухайн сэдвийн зөв хариултын хувь. Сэдэвт 3-аас цөөн хариулт шалгасан бол чиглэлийн, түүнээс цөөн бол нийт хариултын хувийг ашиглана. Энэ бол чиглүүлэх тооцоо; ЭЕШ-ийн албан ёсны оноо, хувиргасан оноо биш.</p>
    </div>
  </div>;
}
