import Link from "next/link";
import type { CSSProperties } from "react";
import { BookHero, bookButton } from "@/components/book-page";
import bookStyles from "@/components/book-page.module.css";
import { Icon } from "@/modules/workspace/icons";
import { domainTrends, drillChoices, drillHref, formatRuns, weakest, yearSpan, type EeshInsights, type EeshProgress } from "./contracts";
import { EeshDrill } from "./drill";
import { EeshFrame, EeshWorkshopList } from "./frame";
import styles from "./eesh.module.css";

const signed = (value: number) => (value > 0 ? "+" : value < 0 ? "−" : "±") + Math.abs(value);
const pct = (correct: number, checked: number) => Math.round((correct / checked) * 100);
const plural = (subject: EeshInsights["subject"]) => subject === "english" ? { part1: "асуулт", part2: "асуулт" } : { part1: "сонгох", part2: subject === "math" || subject === "physics" ? "бодлого" : "бүтээх даалгавар" };

/** One ЭЕШ subject's overview, laid out like the JLPT/HSK/TOPIK deck page (owner 2026-11-21: those workshops are "really
 * well designed so simple and good layout"): a hero with the paper's numbers, the topic drill and the forecast, and the
 * student's share of right answers; the subject's workshops as cards; the recurring topics beside the student's weak
 * topics (each «Дасгал» opens the drill page on that topic); the points by year; the format table folded away. */
export function EeshSubjectView({ insights, progress, signedIn }: { insights: EeshInsights; progress: EeshProgress | null; signedIn: boolean; open: number }) {
  const { subject, label, years } = insights;
  const runs = formatRuns(insights), trends = domainTrends(insights), span = yearSpan(years);
  const latest = insights.formats.at(-1)!, words = plural(subject);
  const riser = trends.filter(trend => trend.delta > 0).sort((a, b) => b.delta - a.delta)[0];
  const faller = trends.filter(trend => trend.delta < 0).sort((a, b) => a.delta - b.delta)[0];
  const everyYear = insights.topics.filter(topic => topic.years.length === years.length).length;
  const max = Math.max(...insights.domains.flatMap(domain => Object.values(domain.points)));
  const shade = (value: number) => value ? { background: `color-mix(in srgb, var(--wsp-accent) ${Math.round(6 + 36 * value / max)}%, transparent)` } : undefined;
  const weakTopics = progress ? weakest(progress.topics) : [], weakDomains = progress ? weakest(progress.domains) : [];
  // Every checked answer counts once in its domain, so the domains add up to the student's right answers.
  const right = progress ? progress.domains.reduce((sum, domain) => sum + domain.correct, 0) : 0;
  const checked = progress?.checked ?? 0, share = checked ? right / checked : 0;
  const topicRow = (topic: EeshInsights["topics"][number], index: number) => <li key={topic.id} className={styles.topic}>
    <span className={styles.rank}>{index + 1}</span>
    <div className={styles.topicMain}>
      <strong>{topic.label}</strong>
      <div className={styles.topicMeta}>
        <span>{topic.domain}</span>
        <span className={styles.dots} aria-hidden="true">{years.map(year => <i key={year} className={styles.dot} data-on={topic.years.includes(year) ? "" : undefined} title={String(year)} />)}</span>
        <span>{topic.years.length}/{years.length} жил · {topic.questions} асуулт</span>
      </div>
    </div>
    <div className={styles.topicSide}>
      <span><b>≈ {topic.recent} оноо</b>сүүлийн 3 жилд</span>
      {topic.drill ? <Link className={styles.drillLink} href={drillHref(subject, "topic:" + topic.id)} prefetch={false} aria-label={topic.label + ": дасгал хийх"}>Дасгал</Link>
        : <span title="Текст, харилцан яриа эсвэл үгийн сантай даалгавар: бүтэн mock-ийн дадлагад ажиллана.">Бүтэн mock-д</span>}
    </div>
  </li>;

  const hero = <BookHero eyebrow={`ЭЕШ · ${years[0]}–${years.at(-1)}`} title={label}
    lead={`${years.length} жилийн ${insights.papers} mock-ийн бүтэц, сэдвийн оноо, хамгийн их давтагддаг даалгавар.`}
    stats={[
      { label: `${years.at(-1)} он`, value: `${latest.part1.count} ${words.part1} · ${latest.part2.count} ${words.part2}` },
      { label: "Хугацаа", value: `${latest.minutes} мин` },
      { label: "Mock", value: insights.papers },
      ...(checked ? [{ label: "Шалгасан", value: checked }] : []),
    ]}
    actions={<>
      <Link className={bookButton.primary} href={drillHref(subject)} prefetch={false}><Icon name="bolt" size={17} />Сэдвээр дасгал</Link>
      <Link className={bookButton.secondary} href={`/labs/eesh/${subject}/forecast`} prefetch={false}>{years.at(-1)! + 1} оны таамаг</Link>
    </>}
    ring={checked ? <div className={bookStyles.heroRing} style={{ "--share": `${share * 360}deg` } as CSSProperties} role="img" aria-label={`Шалгасан ${checked} хариултын ${Math.round(share * 100)}% зөв`}>
      <span><strong>{Math.round(share * 100)}%</strong><small>зөв хариулсан</small></span>
    </div> : undefined} />;

  const formatTable = <div className={styles.scroll}><table className={styles.table}>
    <thead><tr><th scope="col">Он</th><th scope="col">I хэсэг</th><th scope="col">II хэсэг</th><th scope="col">Хугацаа</th><th scope="col">Өөрчлөлт</th></tr></thead>
    <tbody>{runs.map(run => <tr key={run.from}>
      <th scope="row" className={styles.year}>{run.from === run.to ? run.from : `${run.from}–${run.to}`}{run.missing.length ? <small>{run.missing.join(", ")} оны mock байхгүй</small> : null}</th>
      <td>{run.format.part1.count} {words.part1} · {run.format.part1.points} оноо{run.format.listening ? ` · сонсгол ${run.format.listening} оноо` : ""}</td>
      <td>{run.format.part2.count} {words.part2} · {run.format.part2.points} оноо</td>
      <td>{run.format.minutes} мин</td>
      <td>{run.notes.length ? <span className={styles.chips}>{run.notes.map(note => <span key={note} className={styles.chip}>{note}</span>)}</span> : <span className={styles.none}>{run === runs[0] ? "Эхлэл" : "—"}</span>}</td>
    </tr>)}</tbody>
  </table></div>;
  return <EeshFrame insights={insights} current="overview" hero={hero}
    note="Тоо баримт энэ сайтын ЭЕШ mock-уудаас: тэдгээр нь тухайн оны албан ёсны хувилбарын бүтэц, сэдвийн дарааллаар зохиогдсон. Албан ёсны статистик биш.">
    <EeshWorkshopList insights={insights} />

    <div className={styles.overview} data-side={signedIn ? "" : undefined}>
      <section className={styles.section} aria-labelledby="eesh-topics">
        <div className={styles.sectionHead}><h2 id="eesh-topics">Хамгийн их давтагддаг даалгавар</h2>
          <p>Цэг бүр нэг он: {everyYear} сэдэв {years.length} жилийн бүгдэд нь гарсан. Оноо нь сүүлийн 3 жилийн дундаж.</p></div>
        <ol className={styles.topics}>{insights.topics.slice(0, 8).map(topicRow)}</ol>
        {insights.topics.length > 8 ? <details className={styles.more}><summary>Бусад {insights.topics.length - 8} сэдэв</summary><ol className={styles.topics} start={9}>{insights.topics.slice(8).map((topic, i) => topicRow(topic, i + 8))}</ol></details> : null}
      </section>
      {signedIn ? <aside className={styles.overviewSide} aria-labelledby="eesh-weak">
        <section className={styles.sideCard}>
          <h2 id="eesh-weak">Таны сул сэдэв</h2>
          {weakTopics.length || weakDomains.length ? <ul className={styles.weak}>{(weakTopics.length ? weakTopics.map(item => ({ key: item.id, name: item.label, href: drillHref(subject, "topic:" + item.id), ...item }))
            : weakDomains.map(item => ({ key: item.name, href: drillHref(subject, "domain:" + item.name), ...item }))).map(item => <li key={item.key} className={styles.weakCard}>
              <strong>{item.name}</strong>
              <div className={styles.bar} role="img" aria-label={`${pct(item.correct, item.checked)}% зөв`}><span style={{ width: pct(item.correct, item.checked) + "%" }} /></div>
              <div className={styles.weakFoot}><span>{item.correct}/{item.checked} зөв · {pct(item.correct, item.checked)}%</span><Link className={styles.drillLink} href={item.href} prefetch={false}>Дасгал</Link></div>
            </li>)}</ul>
            : <p className={styles.access}>{checked ? `Одоогоор ${checked} хариулт шалгасан. Нэг сэдэвт 3-аас дээш хариулт шалгавал энд гарна.` : `${label} хичээлийн mock-ийн дадлага эсвэл сэдвээр дасгалд хариулт шалгах тусам сэдэв бүрийн гүйцэтгэл энд гарна.`}</p>}
        </section>
      </aside> : null}
    </div>

    <section className={styles.section} aria-labelledby="eesh-domains">
      <div className={styles.sectionHead}><h2 id="eesh-domains">Сэдвийн оноо жилээр</h2><p>Нэг mock-д тухайн чиглэлээс дунджаар хэдэн оноо ирсэн бэ (100 онооноос). Сүүлийн багана: эхний 3 жил ба сүүлийн 3 жилийн дунджийн зөрүү.</p></div>
      {riser || faller ? <ul className={styles.trendChips} aria-label={`${span.early} → ${span.late}, нэг mock-д`}>
        {riser ? <li>Хамгийн их өссөн: <b>{riser.name}</b> <span className={styles.up}>{signed(riser.delta)}</span></li> : null}
        {faller ? <li>Хамгийн их буурсан: <b>{faller.name}</b> <span className={styles.down}>{signed(faller.delta)}</span></li> : null}
      </ul> : null}
      <div className={styles.scroll}><table className={`${styles.table} ${styles.heat}`}>
        <thead><tr><th scope="col">Чиглэл</th>{years.map(year => <th key={year} scope="col" className={styles.cellHead}>{year}</th>)}<th scope="col">{span.early} → {span.late}</th></tr></thead>
        <tbody>{insights.domains.map(domain => {
          const delta = Math.round((domain.late - domain.early) * 10) / 10;
          return <tr key={domain.name}>
            <th scope="row">{domain.name}</th>
            {years.map(year => { const value = domain.points[String(year)] ?? 0; return <td key={year} className={styles.cell} style={shade(value)} data-zero={value ? undefined : ""}>{value || "·"}</td>; })}
            <td className={styles.trend}>{domain.early} → {domain.late} <span className={delta >= 2 ? styles.up : delta <= -2 ? styles.down : styles.flat}>{signed(delta)}</span></td>
          </tr>;
        })}</tbody>
      </table></div>
      <p className={styles.note}>{insights.note}</p>
    </section>

    <details className={styles.fold}>
      <summary><span>Бүтэц жилээр</span><small>Асуултын тоо, оноо, хугацаа; ижил бүтэцтэй жилүүдийг нэг мөрөнд нэгтгэсэн</small></summary>
      {formatTable}
    </details>
  </EeshFrame>;
}

/** The drill page (/labs/eesh/<subject>/drill, owner request 2026-11-20: «Дасгал» opens its own page): the topic or area
 * the address names, its facts, and the drill. A topic this account cannot drill (a free account) gets a plan notice and the
 * picker of what it can drill. */
export function EeshDrillView({ insights, signedIn, open, initial }: { insights: EeshInsights; signedIn: boolean; open: number; initial?: string }) {
  const { subject, label, years } = insights;
  const choices = drillChoices(insights);
  const chosen = choices.find(choice => choice.value === initial);
  const locked = Boolean(signedIn && chosen && !(open ? chosen.count : chosen.free));
  const topic = chosen && initial?.startsWith("topic:") ? insights.topics.find(item => "topic:" + item.id === initial) : undefined;
  const title = !chosen || locked ? "Сэдвээр дасгал" : topic ? topic.label : chosen.value.slice("domain:".length);
  return <EeshFrame insights={insights} current="drill" eyebrow={`ЭЕШ · ${label} · Сэдвээр дасгал`} title={title}
    lead="Нэг сэдвийн 10 асуулт өөр өөр оны mock-оос, хариу бүр тайлбартай."
    head={topic && !locked ? <div className={styles.topicMeta}>
      <span>{topic.domain}</span>
      <span className={styles.dots} aria-hidden="true">{years.map(year => <i key={year} className={styles.dot} data-on={topic.years.includes(year) ? "" : undefined} title={String(year)} />)}</span>
      <span>{topic.years.length}/{years.length} жил гарсан · сүүлийн 3 жилд ≈ {topic.recent} оноо</span>
      <span>{topic.drill} асуулт дасгалд</span>
    </div> : null}
    note="Асуулт бүр энэ сайтын ЭЕШ mock-оос; хариу, тайлбар нь тухайн mock-ийн дадлагынхтай ижил, хариулт тэр дадлагад хадгалагдана.">
    {locked && chosen ? <p className={styles.notice}>«{chosen.label}» сэдвээр дасгал хийхэд <Link href="/workspace/plans">ЭЕШ багц</Link> эсвэл тухайн mock-ийн эрх хэрэгтэй. Үнэгүй туршилтаас доорх чиглэлээр дасгал хийж болно.</p> : null}
    <section id="drill" className={styles.section} aria-label="Дасгал">
      {/* Keyed by the address: another topic is a client navigation to this page, so a new value remounts the drill and loads it. */}
      <EeshDrill key={initial ?? ""} subject={subject} choices={choices} signedIn={signedIn} open={open} total={insights.papers} initial={initial} />
    </section>
  </EeshFrame>;
}
