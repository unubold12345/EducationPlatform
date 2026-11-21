import Link from "next/link";
import type { ReactNode } from "react";
import { MathFormula } from "@/modules/exams/math-text";
import { drillHref, type DrillChoice, type EeshInsights, type EeshProgress } from "./contracts";
import { EeshDrill } from "./drill";
import type { EeshForecast } from "./forecast";
import type { FormulaSection } from "./formulas-data";
import { EeshPace } from "./pace";
import { EeshFrame } from "./frame";
import { workshopPage, type WorkshopPageId } from "./pages";
import { EeshPlan } from "./plan-view";
import { EeshTask } from "./task";
import type { TaskKind } from "./tasks";
import { EeshTools } from "./tools";
import styles from "./eesh.module.css";

type Viewer = { signedIn: boolean; open: number };

/** Every ЭЕШ Workshop page sits in the subject's workshop frame: a back link to the subject, no other workshops (2026-11-21).
 * The eyebrow names the subject (and the page, when the title is a topic); one line under the title, like the TOEFL pages. */
function Frame({ insights, id, lead, heading, children, note }: {
  insights: EeshInsights; id: WorkshopPageId; lead: ReactNode; heading?: string; children: ReactNode; note?: ReactNode;
}) {
  const page = workshopPage(insights.subject, id)!;
  return <EeshFrame insights={insights} current={id} eyebrow={heading ? `ЭЕШ · ${insights.label} · ${page.title}` : `ЭЕШ · ${insights.label}`} title={heading ?? page.title}
    lead={lead} note={note}>{children}</EeshFrame>;
}
/** A picker value this account cannot use (a free account on a topic): the plan notice. */
function lockedNotice(choices: DrillChoice[], initial: string | undefined, viewer: Viewer, what: string) {
  const chosen = choices.find(choice => choice.value === initial);
  if (!viewer.signedIn || !chosen || (viewer.open ? chosen.count : chosen.free)) return null;
  return <p className={styles.notice}>«{chosen.label}» {what} <Link href="/workspace/plans">ЭЕШ багц</Link> эсвэл тухайн mock-ийн эрх хэрэгтэй. Үнэгүй туршилтаас доорх сонголтоор дасгал хийж болно.</p>;
}
const SOURCE = "Асуулт бүр энэ сайтын ЭЕШ mock-оос; хариу, тайлбар нь тухайн mock-ийн дадлагынхтай ижил, хариулт тэр дадлагад хадгалагдана.";

export function EeshTaskView({ insights, kind, choices, viewer, initial }: { insights: EeshInsights; kind: TaskKind; choices: DrillChoice[]; viewer: Viewer; initial?: string }) {
  const all = choices.find(choice => choice.value === "all");
  const lead = kind === "part2"
    ? `II хэсгийн бүтээх даалгавар нөхцөл, зураг, дэд асуулттай нь бүтнээрээ: ${insights.papers} mock-ийн ${all?.count ?? 0} асуулт, ажиллаагүй нь эхэлж.`
    : `Уншлага, харилцан яриа, үгийн сантай даалгавар текст, асуулттай нь бүтнээрээ: ${insights.papers} mock-ийн ${all?.count ?? 0} асуулт.`;
  return <Frame insights={insights} id={kind} lead={lead} note={SOURCE + (kind === "reading" ? " Сонсгол дээр суурилсан даалгаврыг аудиотой нь бүтэн mock-ийн дадлагад ажиллана." : "")}>
    {lockedNotice(choices, initial, viewer, kind === "part2" ? "сэдвийн даалгаварт" : "сэдвийн текстэд")}
    <section className={styles.section} aria-label="Даалгавар">
      <EeshTask key={initial ?? ""} subject={insights.subject} kind={kind} choices={choices} signedIn={viewer.signedIn} open={viewer.open} total={insights.papers} initial={initial} />
    </section>
  </Frame>;
}

export function EeshFiguresView({ insights, choices, viewer, initial }: { insights: EeshInsights; choices: DrillChoice[]; viewer: Viewer; initial?: string }) {
  const all = choices.find(choice => choice.value === "all");
  return <Frame insights={insights} id="figures" lead={`Зураг, график, хүснэгт, схемтэй ${all?.count ?? 0} асуулт ${insights.papers} mock-оос: тэнхлэг, нэгж, масштабыг уншиж сурах.`} note={SOURCE}>
    {lockedNotice(choices, initial, viewer, "сэдвийн зурагтай асуултад")}
    <section className={styles.section} aria-label="Дасгал">
      <EeshDrill key={initial ?? ""} subject={insights.subject} choices={choices} signedIn={viewer.signedIn} open={viewer.open} total={insights.papers} initial={initial} mode="figures" page="figures" />
    </section>
  </Frame>;
}

export function EeshYearsView({ insights, viewer, initial }: { insights: EeshInsights; viewer: Viewer; initial?: string }) {
  const { years } = insights;
  // Topics with drill questions in at least three years; the count is the number of years the topic appeared.
  const choices: DrillChoice[] = insights.topics.filter(topic => topic.drill > 0 && topic.years.length >= 3).map(topic => ({ value: "topic:" + topic.id, label: topic.label, group: topic.domain, count: topic.years.length, free: 0 }));
  const topic = insights.topics.find(item => "topic:" + item.id === initial);
  return <Frame insights={insights} id="years" heading={topic && viewer.open ? topic.label + ": жилээр" : undefined}
    lead={`Нэг сэдвийн асуултыг ${years[0]}–${years.at(-1)} он бүрээс нэгээр, оны дарааллаар. Сонголтын тоо нь тухайн сэдэв гарсан жилийн тоо.`} note={SOURCE}>
    {viewer.signedIn && !viewer.open ? <p className={styles.notice}>Жилээр харьцуулахад бүх оны mock хэрэгтэй тул <Link href="/workspace/plans">ЭЕШ багц</Link> эсвэл mock-ийн эрх шаардлагатай. Үнэгүй туршилтаас <Link href={drillHref(insights.subject)}>сэдвээр дасгал</Link> хийж болно.</p>
      : <section className={styles.section} aria-label="Дасгал">
        <EeshDrill key={initial ?? ""} subject={insights.subject} choices={choices} signedIn={viewer.signedIn} open={viewer.open} total={insights.papers} initial={initial} mode="years" page="years" />
      </section>}
  </Frame>;
}

export function EeshPaceView({ insights, choices, viewer, target }: { insights: EeshInsights; choices: DrillChoice[]; viewer: Viewer; target: number }) {
  const latest = insights.formats.at(-1)!;
  return <Frame insights={insights} id="pace" lead={`${latest.year} оны ЭЕШ: ${latest.minutes} минутад ${latest.part1.count + latest.part2.count} асуулт, даалгавар. I хэсгийн нэг асуултад ойролцоогоор ${target} секунд; арван асуултаар хэмнэлээ шалгана.`}
    note="Цаг хэмжигч зөвхөн таны хөтөч дээр ажиллана: хариуг хугацаанаас үл хамааран шалгаж, тухайн mock-ийн дадлагад хадгална. Бүтэн mock-ийн цагтай шалгалт тусдаа.">
    <section className={styles.section} aria-label="Хэмнэлийн дасгал">
      <EeshPace subject={insights.subject} choices={choices} signedIn={viewer.signedIn} open={viewer.open} total={insights.papers} target={target} />
    </section>
  </Frame>;
}

export function EeshPlanView({ insights, forecast, progress, viewer }: { insights: EeshInsights; forecast: EeshForecast; progress: EeshProgress | null; viewer: Viewer }) {
  const topics = forecast.topics.map(topic => ({ id: topic.id, label: topic.label, domain: topic.domain, points: topic.points, p: topic.p, drill: topic.drill }));
  return <Frame insights={insights} id="plan" lead={<>Зорилтот оноогоо тавихад {forecast.target} оны <Link href={`/labs/eesh/${insights.subject}/forecast`}>таамаг</Link> дахь сэдэв бүрийн оноо, таны тухайн сэдвийн гүйцэтгэлээр аль сэдэв хамгийн их оноо нэмэхийг эрэмбэлнэ. {viewer.signedIn ? "" : "Нэвтэрвэл таны шалгасан хариултаар тооцно."}</>}>
    <section className={styles.section} aria-label="Онооны төлөвлөгөө">
      <EeshPlan subject={insights.subject} total={forecast.format.points} topics={topics} progress={progress} signedIn={viewer.signedIn} taskPage={insights.subject === "english" ? "reading" : "part2"} />
    </section>
  </Frame>;
}

export function EeshFormulasView({ insights, sections }: { insights: EeshInsights; sections: FormulaSection[] }) {
  const rank = new Map(insights.topics.map((topic, index) => [topic.id, index]));
  const byTopic = new Map(insights.topics.map(topic => [topic.id, topic]));
  const ordered = [...sections].filter(section => byTopic.has(section.topic)).sort((a, b) => rank.get(a.topic)! - rank.get(b.topic)!);
  const count = ordered.reduce((sum, section) => sum + section.items.length, 0);
  return <Frame insights={insights} id="formulas" lead={`${ordered.length} сэдвийн ${count} томьёо, ${insights.years.length} жилийн mock-д хамгийн их гарсан сэдвээс эхлэн. Сэдэв бүрээс шууд дасгал руу орно.`}
    note="Томьёог энэ сайт бэлтгэсэн бөгөөд багш хараахан хянаагүй тул сурах бичигтэйгээ тулгаж хэрэглэнэ үү. Сэдвийн дараалал, оноо нь энэ сайтын ЭЕШ mock-уудаас.">
    <nav className={styles.formulaNav} aria-label="Сэдвүүд">{ordered.map(section => <a key={section.topic} href={"#f-" + section.topic}>{byTopic.get(section.topic)!.label}</a>)}</nav>
    <div className={styles.formulaGrid}>{ordered.map(section => {
      const topic = byTopic.get(section.topic)!;
      return <section key={section.topic} id={"f-" + section.topic} className={styles.formulaCard} aria-labelledby={"f-" + section.topic + "-title"}>
        <div className={styles.formulaHead}>
          <div><h2 id={"f-" + section.topic + "-title"}>{topic.label}</h2><p>{topic.domain} · {topic.years.length}/{insights.years.length} жил · сүүлийн 3 жилд ≈ {topic.recent} оноо</p></div>
          {topic.drill ? <Link className={styles.drillLink} href={drillHref(insights.subject, "topic:" + topic.id)} prefetch={false} aria-label={topic.label + ": дасгал хийх"}>Дасгал</Link> : null}
        </div>
        <ul className={styles.formulas}>{section.items.map(item => <li key={item.tex}>
          <span className={styles.formulaTex}><MathFormula text={item.tex} literal /></span>
          {item.note ? <small>{item.note}</small> : null}
        </li>)}</ul>
      </section>;
    })}</div>
  </Frame>;
}

export function EeshToolsView({ insights, viewer }: { insights: EeshInsights; viewer: Viewer }) {
  const lead = {
    chemistry: "Тэгшитгэлийг өөрөө тэнцүүлж шалгах, молийн масс тооцох, элементийн тэмдэг, нэрийг таних. Бүгд таны хөтөч дээр ажиллана.",
    physics: "Бодлогын эхний алхам болох нэгж хувиргалтын дасгал: км/ц, °C, атм, кВт·ц, эВ, угтвар нэгж. Утга бүр санамсаргүй.",
    biology: "Удамшлын бодлогын Пеннетийн торыг гараар зурахын өмнө шалгах: гамет, генотип, фенотипийн харьцаа.",
    english: "Үгийн хэлбэр, phrasal verb, хэлц үгийн дасгал. Алдсан үгээ нэг товчоор үгийн сандаа хадгалж, давтана.",
  }[insights.subject as "chemistry" | "physics" | "biology" | "english"];
  return <Frame insights={insights} id="tools" lead={lead} note="Дасгалын өгөгдлийг энэ сайт бэлтгэсэн (ЭЕШ-ийн асуулт биш) бөгөөд багш хараахан хянаагүй. Хариу, оноо хадгалагдахгүй; зөвхөн үгийн санд хадгалсан үг үлдэнэ.">
    <EeshTools subject={insights.subject} signedIn={viewer.signedIn} />
  </Frame>;
}
