import Link from "next/link";
import { coachingPlansFor } from "@/modules/subscriptions/plans";
import { ACTIVITY_WEEKS, SAT_MARGIN, findTrack, formatScore, type Activity, type PartTrend, type ScorePart, type Track, type TrackMeta } from "./scores";
import type { ProgressReport, Sitting, TrackProgress } from "./service";
import styles from "./pro.module.css";

const dateFormat = new Intl.DateTimeFormat("mn-MN", { timeZone: "Asia/Ulaanbaatar", month: "short", day: "numeric" });
const short = (iso: string) => dateFormat.format(new Date(iso));
const dayFormat = new Intl.DateTimeFormat("mn-MN", { timeZone: "UTC", month: "short", day: "numeric", weekday: "short" });
const pct = (value: number) => Math.round(value * 100) + "%";
const monthName = (month: string) => `${Number(month.slice(5))}-р сар`;
const meta = (track: Track) => findTrack(track) as TrackMeta;
const signed = (track: Track, value: number) => (value > 0 ? "+" : "") + (meta(track).format === "pct" ? value + " пункт" : formatScore(track, value));
const gapText = (track: Track, value: number) => meta(track).format === "pct" ? value + " пункт" : formatScore(track, value);
const partValue = (format: ScorePart["format"], value: number | null) =>
  value === null ? "—" : format === "band" || format === "five" ? value.toFixed(1) : format === "pct" ? value + "%" : String(value);
const partSigned = (format: ScorePart["format"], value: number) => (value > 0 ? "+" : "") + (format === "pct" ? value + " пункт" : partValue(format, value));
const withMax = (format: ScorePart["format"]) => format === "int" || format === "five";
/** The scale written after a headline: " / 1600", " band", " / 180". */
function scaleText(track: Track) {
  const info = meta(track);
  return info.format === "band" ? " band" : info.format === "pct" ? " Reading, Listening дундаж" : ` / ${info.max}`;
}

// ---------- Small pieces

function Change({ track, value }: { track: Track; value: number | null }) {
  if (value === null || value === 0) return null;
  return <b className={styles.change} data-up={value > 0 ? "" : undefined}><span aria-hidden="true">{value > 0 ? "▲ " : "▼ "}</span>{signed(track, value)}</b>;
}

function Status({ status }: { status: { passed: boolean; label: string } | null }) {
  if (!status) return null;
  return <span className={styles.status} data-passed={status.passed ? "" : undefined}><span aria-hidden="true">{status.passed ? "✓" : "✕"}</span>{status.label}</span>;
}

function Goal({ goal }: { goal: TrackProgress["goal"] }) {
  if (!goal) return null;
  return <span className={styles.goal}>{goal.days === 0 ? "Шалгалт өнөөдөр" : `Шалгалт хүртэл ${goal.days} хоног`}</span>;
}

/** One series without axes for the overview cards; the card's number and the detail page's table carry the values. */
function Sparkline({ sittings }: { sittings: Sitting[] }) {
  const values = sittings.map(item => item.score.headline).filter((value): value is number => value !== null);
  if (values.length < 2) return null;
  const low = Math.min(...values), high = Math.max(...values), width = 120, height = 36;
  const points = values.map((value, index) => [(index / (values.length - 1)) * (width - 8) + 4, height - 4 - ((value - low) / (high - low || 1)) * (height - 8)]);
  const [lastX, lastY] = points.at(-1)!;
  return <svg className={styles.spark} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
    <polyline className={styles.line} points={points.map(point => point.join(",")).join(" ")} />
    <circle className={styles.dot} cx={lastX} cy={lastY} r={4} />
  </svg>;
}

// ---------- Overview

function TrackCard({ data }: { data: TrackProgress }) {
  const latest = data.sittings.at(-1), value = data.forecast ?? latest?.score.headline ?? null;
  return <li className={styles.trackCard}>
    <div className={styles.cardHead}><h3>{data.label}</h3><Goal goal={data.goal} /></div>
    {latest ? <>
      <p className={styles.trackValue}><strong>{data.track === "sat" && value !== null ? "≈" : ""}{formatScore(data.track, value)}</strong>
        <span>{meta(data.track).format === "pct" ? "" : scaleText(data.track) + " · "}{data.forecast !== null ? "таамаг" : "сүүлийн"}</span></p>
      <div className={styles.trackMeta}><Change track={data.track} value={data.change} /><span>{data.count} mock</span><Sparkline sittings={data.sittings} /></div>
      {latest.score.status ? <Status status={latest.score.status} /> : null}
      {data.next ? <p className={styles.raw}>{data.forecast !== null ? "Таамгаар " : ""}{data.next.pass ? data.next.label : "дараагийн шат " + data.next.label} хүртэл {gapText(data.track, data.next.gap)} дутуу</p> : null}
    </> : <p className={styles.raw}>Бүтэн mock хүлээгдэж байна{data.stats.length ? ` · дадлагын хариултаар ${data.stats.length} төрлийг тооцсон` : ". Дадлагын хариулт цугларч байна."}</p>}
    <Link className={styles.more} href={"/labs/progress?exam=" + data.track}>Дэлгэрэнгүй →</Link>
  </li>;
}

/** Study days over the last 12 weeks: one sequential hue (lighter = less), Monday-first columns; the figures above are its text view. */
function ActivityCard({ activity }: { activity: Activity }) {
  const level = (count: number) => count < 0 ? -1 : count === 0 ? 0 : count === 1 ? 1 : count <= 3 ? 2 : count <= 6 ? 3 : 4;
  return <section className={styles.card} aria-labelledby="activity-heading">
    <div className={styles.cardHead}><h2 id="activity-heading">Суралцсан өдрүүд</h2><span className={styles.muted}>Сүүлийн {ACTIVITY_WEEKS} долоо хоног</span></div>
    <dl className={styles.monthGrid}>
      <div><dt>Дараалсан өдөр</dt><dd>{activity.streak}</dd><dd className={styles.raw}>Хамгийн урт: {activity.longest}</dd></div>
      <div><dt>Идэвхтэй өдөр</dt><dd>{activity.activeDays}</dd><dd className={styles.raw}>{ACTIVITY_WEEKS * 7} хоногоос</dd></div>
      <div><dt>Mock, дадлага, шинэ үг</dt><dd>{activity.total}</dd></div>
    </dl>
    <div className={styles.heat} role="img" aria-label={`${ACTIVITY_WEEKS} долоо хоногт ${activity.activeDays} өдөр суралцсан, одоо ${activity.streak} өдөр дараалан.`}>
      {activity.days.map(day => <span key={day.date} data-level={level(day.count)} title={day.count < 0 ? undefined : `${dayFormat.format(new Date(day.date + "T00:00:00Z"))}: ${day.count}`} />)}
    </div>
    <p className={styles.heatLegend} aria-hidden="true">Бага {[0, 1, 2, 3, 4].map(value => <span key={value} data-level={value} />)} Их</p>
  </section>;
}

/** Covered exams without results yet: why they have no card, and where to start. */
function NotStarted({ report }: { report: ProgressReport }) {
  if (!report.notStarted.length) return null;
  return <section className={styles.notStarted} aria-labelledby="not-started-heading">
    <h2 id="not-started-heading">Эхлээгүй шалгалт</h2>
    <p className={styles.muted}>Бүтэн mock (үнэгүй хагас mock тооцогдохгүй) дуусгах, эсвэл бүтэн mock-ийн дадлагын горимд хариулт шалгасны дараа энд таамаг, сул тал гарна.</p>
    <ul>{report.notStarted.map(item => <li key={item.track}><Link href={item.href}>{item.label} mock өгөх →</Link></li>)}</ul>
  </section>;
}

function Overview({ report }: { report: ProgressReport }) {
  const now = report.tracks.reduce((sum, item) => sum + item.months[0].sittings, 0), last = report.tracks.reduce((sum, item) => sum + item.months[1].sittings, 0);
  return <>
    <ul className={styles.trackGrid}>{report.tracks.map(item => <TrackCard key={item.track} data={item} />)}</ul>
    <NotStarted report={report} />
    <div className={styles.grid}>
      <ActivityCard activity={report.activity} />
      <section className={styles.card} aria-labelledby="month-all-heading">
        <h2 id="month-all-heading">Сарын тайлан · {monthName(report.month)}</h2>
        <dl className={styles.monthGrid}>
          <div><dt>Бүх mock</dt><dd>{now}</dd><dd className={styles.raw}>Өмнөх сар: {last}</dd></div>
          <div><dt>Шинэ үг</dt><dd>{report.words.thisMonth}</dd><dd className={styles.raw}>Өмнөх сар: {report.words.lastMonth}</dd></div>
        </dl>
        <table className={styles.table}><thead><tr><th scope="col">Шалгалт</th><th scope="col">Энэ сар</th><th scope="col">Өмнөх сар</th><th scope="col">Дундаж</th></tr></thead>
          <tbody>{report.tracks.map(item => <tr key={item.track}><th scope="row">{item.label}</th><td>{item.months[0].sittings}</td><td>{item.months[1].sittings}</td><td>{formatScore(item.track, item.months[0].average)}</td></tr>)}</tbody></table>
      </section>
    </div>
  </>;
}

// ---------- One track

function ScoreParts({ parts }: { parts: ScorePart[] }) {
  return <dl className={styles.parts} data-count={parts.length}>{parts.map(item => <div key={item.key}>
    <dt>{item.label}</dt>
    <dd>{partValue(item.format, item.value)}{withMax(item.format) ? <small> / {item.max}</small> : null}</dd>
    {item.raw ? <dd className={styles.raw}>{item.raw[0]}/{item.raw[1]} зөв{item.note ? " · " + item.note : ""}</dd> : item.note ? <dd className={styles.raw}>{item.note}</dd> : null}
  </div>)}</dl>;
}

/**
 * One series (the headline per sitting), oldest to newest, with the track's pass marks, levels or milestones as dashed
 * reference lines. The sittings table is its table view.
 */
function Trend({ track, sittings }: { track: Track; sittings: Sitting[] }) {
  const info = meta(track);
  const points = sittings.filter(item => item.score.headline !== null);
  if (points.length < 2) return null;
  const values = points.map(item => item.score.headline!), span = info.max - info.min;
  const pass = info.lines.find(line => line.pass);
  let low = Math.max(info.min, Math.min(...values) - span * 0.08), high = Math.min(info.max, Math.max(...values) + span * 0.08);
  // Keep the first pass mark in view, so a student below it sees the gap.
  if (pass) { low = Math.min(low, Math.max(info.min, pass.value - span * 0.05)); high = Math.max(high, Math.min(info.max, pass.value + span * 0.05)); }
  const lines = info.lines.filter(line => line.value > low && line.value < high);
  const width = 520, height = 200, pad = { left: 40, right: 76, top: 24, bottom: 30 };
  const x = (index: number) => pad.left + (index / (points.length - 1)) * (width - pad.left - pad.right);
  const y = (value: number) => pad.top + (1 - (value - low) / (high - low || 1)) * (height - pad.top - pad.bottom);
  // Axis labels on round numbers inside the plot: tens on the 100+ scales, the track's step otherwise.
  const tickStep = span >= 100 ? 10 : info.step;
  const ticks = [...new Set([Math.ceil(low / tickStep) * tickStep, Math.floor(high / tickStep) * tickStep])];
  return <figure className={styles.trend}>
    <figcaption className={styles.muted}>Сүүлийн {points.length} mock-ийн оноо{lines.length ? (pass ? " · тасархай шугам: тэнцэх оноо, түвшин" : " · тасархай шугам: дараагийн шатууд") : ""}</figcaption>
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`Онооны явц: ${points.map(item => formatScore(track, item.score.headline)).join(", ")}`}>
      {ticks.map(tick => <g key={"t" + tick}><line className={styles.gridLine} x1={pad.left} x2={width - pad.right} y1={y(tick)} y2={y(tick)} /><text className={styles.axis} x={pad.left - 8} y={y(tick) + 4} textAnchor="end">{formatScore(track, tick)}</text></g>)}
      {lines.map(line => <g key={"l" + line.value}><line className={styles.refLine} x1={pad.left} x2={width - pad.right} y1={y(line.value)} y2={y(line.value)} /><text className={styles.axis} x={width - pad.right + 6} y={y(line.value) + 4}>{line.label}</text></g>)}
      <polygon className={styles.area} points={`${x(0)},${y(low)} ${points.map((item, index) => `${x(index)},${y(item.score.headline!)}`).join(" ")} ${x(points.length - 1)},${y(low)}`} />
      <polyline className={styles.line} points={points.map((item, index) => `${x(index)},${y(item.score.headline!)}`).join(" ")} />
      <text className={styles.lastLabel} x={x(points.length - 1)} y={y(values.at(-1)!) - 12} textAnchor="end">{formatScore(track, values.at(-1)!)}</text>
      {points.map((item, index) => <g key={item.id} className={styles.point}>
        <circle className={styles.hit} cx={x(index)} cy={y(item.score.headline!)} r={14} />
        <circle className={styles.dot} cx={x(index)} cy={y(item.score.headline!)} r={5} />
        <title>{`${short(item.finishedAt)} · ${item.title}: ${formatScore(track, item.score.headline)}${item.score.status ? " · " + item.score.status.label : ""}`}</title>
      </g>)}
      <text className={styles.axis} x={x(0)} y={height - 8} textAnchor="start">{short(points[0].finishedAt)}</text>
      <text className={styles.axis} x={x(points.length - 1)} y={height - 8} textAnchor="end">{short(points.at(-1)!.finishedAt)}</text>
    </svg>
  </figure>;
}

/** How each programme's number is made, under the forecast. Keyed by programme. */
const NOTES: Record<string, string> = {
  sat: `SAT-ийн 200–800 оноо нь албан бус тооцоо: зөв хариултын хувь ба хоёрдугаар модулийн түвшнээр гаргасан. Эдгээр mock нь бодит шалгалттай тэнцүүлэгдээгүй тул бодит оноо ±${SAT_MARGIN.total} орчим зөрж болно.`,
  ielts: "Listening, Reading band нь IELTS-ийн нийтэлсэн хөрвүүлэлтийн хүснэгтээр, Writing, Speaking нь AI үнэлгээгээр. Дадлагын тооцоо, албан ёсны оноо биш. Дараагийн шатууд нь их сургуулиудын түгээмэл шаардлага.",
  toefl: "ETS албан хөрвүүлэлтийн хүснэгт нийтэлдэггүй тул Reading, Listening-ийг зөв хариултын хувиар, Writing, Speaking-ийг AI-ийн 0–5 үнэлгээгээр харуулна.",
  jlpt: "Албан бус тооцоо: хэсэг бүрийн зөв хариултын хувийг JLPT-ийн 0–120 ба 0–60 онооны хуваарьт шилжүүлсэн. Тэнцэхэд нийт оноо ба хэсэг бүрийн доод босго (38, 19) хоёулаа хэрэгтэй. Бодит JLPT оноо тэнцүүлэлтээр гардаг тул зөрж болно.",
  hsk: "Дадлагын оноо: хэсэг бүр 100 оноо, нийт онооны 60% нь тэнцэх шугам (HSK 1–2-ын 120/200). Албан ёсны оноо биш.",
  topik: "Сонсох, Унших хэсгийн оноо асуулт бүрийн онооноос (2–4) нийлсэн. TOPIK Ⅱ-ын бичих хэсгийг өөрөө шалгадаг тул тооцоогүй: түвшин бодитоос бага гарч болно. Түвшний босго NIIED-ийн нийтэлснээр.",
};

/** The gap to the next pass mark, level or milestone: the sentence, and a bar from the scale's start to that line. */
function NextStep({ data, value }: { data: TrackProgress; value: number | null }) {
  if (!data.next || value === null) return null;
  const info = meta(data.track), share = Math.max(0, Math.min(1, (value - info.min) / (data.next.value - info.min || 1)));
  return <div className={styles.next}>
    <p>{data.forecast !== null ? "Таамгаар " : ""}<strong>{data.next.pass ? data.next.label : "дараагийн шат " + data.next.label}</strong> хүртэл {gapText(data.track, data.next.gap)} оноо дутуу</p>
    <span className={styles.meter} aria-hidden="true"><span style={{ width: pct(share) }} /></span>
    <div className={styles.nextEnds} aria-hidden="true"><span>{formatScore(data.track, info.min)}</span><span>{formatScore(data.track, data.next.value)}</span></div>
  </div>;
}

function Forecast({ data }: { data: TrackProgress }) {
  const latest = data.sittings.at(-1);
  if (!latest) return <section className={styles.card}><h2>Онооны таамаг</h2><p className={styles.muted}>Бүтэн {data.label} mock өгсний дараа энд таны тооцоолсон оноо гарна. Одоогоор зөвхөн дадлагын хариултаар сул талыг тооцлоо.</p></section>;
  const value = data.forecast ?? latest.score.headline;
  const rate = data.passRate;
  return <section className={styles.card} aria-labelledby="forecast-heading">
    <div className={styles.cardHead}><h2 id="forecast-heading">{data.forecast !== null ? "Онооны таамаг" : "Сүүлийн оноо"}</h2>
      <span className={styles.badge}>{meta(data.track).badge}</span></div>
    <p className={styles.hero}><strong>{data.track === "sat" && value !== null ? "≈" : ""}{formatScore(data.track, value)}</strong>
      <span>{scaleText(data.track)}{data.track === "sat" ? ` · ±${SAT_MARGIN.total}` : ""}</span></p>
    <div className={styles.heroMeta}><Status status={latest.score.status} /><Goal goal={data.goal} /></div>
    <p className={styles.muted}>{data.forecast !== null
      ? `Сүүлийн ${Math.min(3, data.count)} mock-ийн жигнэсэн дундаж (сүүлийнх нь илүү жинтэй).`
      : "Таамаг гаргахад дор хаяж 2 бүтэн mock хэрэгтэй. Энэ нь сүүлийн mock-ийн оноо."}
      {data.change !== null && data.change !== 0 ? <> Эхний mock-оос хойш <Change track={data.track} value={data.change} />.</> : null}
      {data.best !== null && data.count > 1 ? ` Шилдэг оноо: ${formatScore(data.track, data.best)}.` : ""}</p>
    <NextStep data={data} value={value} />
    {rate || (data.goal && data.goal.days >= 7) ? <ul className={styles.facts}>
      {rate ? <li>Сүүлийн {rate.total} mock-оос <strong>{rate.passed}</strong> нь тэнцэх оноотой{rate.total >= 3 ? (rate.passed === rate.total ? ": тогтвортой байна" : rate.passed === 0 ? ": одоогоор хүрээгүй" : ": тогтворжуулах хэрэгтэй") : ""}</li> : null}
      {data.goal && data.goal.days >= 7 ? <li>Шалгалт хүртэл <strong>{Math.floor(data.goal.days / 7)}</strong> долоо хоног: долоо хоног бүр нэг бүтэн mock өгвөл ахицаа хянах боломжтой</li> : null}
    </ul> : null}
    <ScoreParts parts={latest.score.parts} />
    {latest.score.partial ? <p className={styles.raw}>Writing, Speaking-ийн AI үнэлгээ дуусахаас өмнө оноо нь Listening, Reading-ийн дундаж.</p> : null}
    <Trend track={data.track} sittings={data.sittings} />
    <p className={styles.note}>{NOTES[meta(data.track).program]}</p>
  </section>;
}

/** Each section across the sittings: where it started, its best, the latest, the recent average and the blanks. */
function Sections({ data }: { data: TrackProgress }) {
  if (!data.parts.length) return null;
  const blankRate = (item: PartTrend) => item.asked ? item.blank / item.asked : 0;
  const slow = data.parts.filter(item => blankRate(item) >= 0.05).sort((a, b) => blankRate(b) - blankRate(a))[0];
  const room = data.parts.filter(item => item.format !== "five").sort((a, b) => a.recent / a.max - b.recent / b.max)[0];
  return <section className={styles.card} aria-labelledby="sections-heading">
    <div className={styles.cardHead}><h2 id="sections-heading">Хэсэг бүрийн явц</h2><span className={styles.muted}>{data.count} mock</span></div>
    <ul className={styles.sectionList}>{data.parts.map(item => <li key={item.key}>
      <div className={styles.weakHead}><strong>{item.label}</strong><span>{partValue(item.format, item.recent)}{withMax(item.format) ? " / " + item.max : ""} · сүүлийн 3-ын дундаж</span></div>
      <span className={styles.meter} aria-hidden="true"><span style={{ width: pct(Math.min(1, item.recent / item.max)) }} /></span>
      <p className={styles.raw}>Эхний {partValue(item.format, item.first)} · шилдэг {partValue(item.format, item.best)} · сүүлийн {partValue(item.format, item.latest)}
        {item.change ? <> · <b className={styles.change} data-up={item.change > 0 ? "" : undefined}>{partSigned(item.format, item.change)}</b></> : null}
        {item.asked ? ` · хариулаагүй ${pct(blankRate(item))}` : ""}</p>
    </li>)}</ul>
    {(room && data.parts.length > 1) || slow ? <ul className={styles.facts}>
      {room && data.parts.length > 1 ? <li>Хамгийн их өсөх боломжтой хэсэг: <strong>{room.label}</strong></li> : null}
      {slow ? <li><strong>{slow.label}</strong>: асуултын {pct(blankRate(slow))} нь хариулаагүй үлдсэн. Цагаа хуваарилж, мэдэхгүй асуултад ч таамаглаж хариулаарай: буруу хариулт оноо хасдаггүй.</li> : null}
    </ul> : null}
  </section>;
}

function Monthly({ data, report }: { data: TrackProgress; report: ProgressReport }) {
  const [now, last] = data.months;
  const diff = now.average !== null && last.average !== null ? Math.round((now.average - last.average) * 10) / 10 : null;
  return <section className={styles.card} aria-labelledby="month-heading">
    <h2 id="month-heading">Сарын тайлан · {monthName(now.month)}</h2>
    <dl className={styles.monthGrid}>
      <div><dt>{data.label} mock</dt><dd>{now.sittings}</dd><dd className={styles.raw}>{monthName(last.month)}: {last.sittings}</dd></div>
      <div><dt>Дундаж оноо</dt><dd>{formatScore(data.track, now.average)}</dd><dd className={styles.raw}>{monthName(last.month)}: {formatScore(data.track, last.average)}{diff ? ` (${signed(data.track, diff)})` : ""}</dd></div>
      <div><dt>Үгсийн санд нэмсэн үг</dt><dd>{report.words.thisMonth}</dd><dd className={styles.raw}>{monthName(last.month)}: {report.words.lastMonth}</dd></div>
    </dl>
  </section>;
}

function WeakSpots({ data }: { data: TrackProgress }) {
  return <section className={styles.card} aria-labelledby="weak-heading">
    <div className={styles.cardHead}><h2 id="weak-heading">Сул талын төлөвлөгөө</h2><span className={styles.muted}>Бүх mock ба дадлагын хариултаар</span></div>
    {data.weak.length ? <ol className={styles.weakList}>{data.weak.map((spot, index) => <li key={spot.type}>
      <div className={styles.weakHead}><strong><span className={styles.rank} aria-hidden="true">{index + 1}</span>{spot.type}</strong><span>{spot.correct}/{spot.total} зөв · {pct(spot.share)}</span></div>
      <span className={styles.meter} aria-hidden="true"><span style={{ width: pct(spot.share) }} /></span>
      <p>{spot.tip}</p>
      <Link className={"button small" + (index ? " secondary" : "")} href={spot.action.href}>{spot.action.label} →</Link>
    </li>)}</ol> : <p className={styles.muted}>{data.stats.length ? "Бүх төрлийн асуултад алдаагүй байна. Гайхалтай!" : "Төрөл бүрт дор хаяж 3 хариулт цугларсны дараа сул талыг тооцно."}</p>}
    {data.track === "sat" ? <Link className={styles.more} href="/labs/progress/drill">Чадвараа сонгож 10 асуулт бодох →</Link> : null}
    {data.stats.length > data.weak.length ? <details className={styles.allTypes}><summary>Бүх төрөл ({data.stats.length})</summary>
      <table><thead><tr><th scope="col">Асуултын төрөл</th><th scope="col">Зөв</th><th scope="col">Хувь</th></tr></thead>
        <tbody>{data.stats.map(stat => <tr key={stat.type}><th scope="row">{stat.type}</th><td>{stat.correct}/{stat.total}</td><td>{pct(stat.share)}</td></tr>)}</tbody></table>
    </details> : null}
  </section>;
}

function Sittings({ data }: { data: TrackProgress }) {
  if (!data.sittings.length) return null;
  const withStatus = data.sittings.some(item => item.score.status);
  return <section className={styles.card} aria-labelledby="sittings-heading">
    <h2 id="sittings-heading">Mock бүрийн оноо</h2>
    <table className={styles.table}><thead><tr><th scope="col">Огноо</th><th scope="col">Mock</th>{withStatus ? <th scope="col">Дүн</th> : null}<th scope="col">Оноо</th></tr></thead>
      <tbody>{[...data.sittings].reverse().map(item => <tr key={item.id}><td>{short(item.finishedAt)}</td><td><Link href={"/workspace/review/" + item.id}>{item.title}</Link></td>
        {withStatus ? <td><Status status={item.score.status} /></td> : null}<td>{formatScore(data.track, item.score.headline)}</td></tr>)}</tbody></table>
  </section>;
}

function TrackDetail({ data, report }: { data: TrackProgress; report: ProgressReport }) {
  return <div className={styles.grid}>
    <div className={styles.stack}><Forecast data={data} /><Monthly data={data} report={report} /><Sittings data={data} /></div>
    <div className={styles.stack}><Sections data={data} /><WeakSpots data={data} /></div>
  </div>;
}

// ---------- Page body

/** Exam names for the "not in your plan" notes. */
const EXAM_NAME: Record<string, string> = { sat: "SAT", ielts: "IELTS", toefl: "TOEFL", jlpt: "JLPT", hsk: "HSK", topik: "TOPIK" };
/** A note per exam the student sat without coaching for it: its Pro when one is on sale, else that it has none yet. */
function LockedNote({ exam }: { exam: string }) {
  const name = EXAM_NAME[exam] ?? exam.toUpperCase(), pro = coachingPlansFor([exam])[0];
  return <p className={styles.notice}>{pro
    ? <>{name}-ийн ахиц {pro.shortTitle} багцад багтана. <Link href={"/subscribe/" + pro.program}>{pro.shortTitle} үзэх →</Link></>
    : <>{name}-ийн Pro багц удахгүй нээгдэнэ.</>}</p>;
}

export function ProgressView({ report, exam, covered }: { report: ProgressReport; exam?: string; covered: readonly string[] }) {
  // A Workshop tile opens the page on its exam: when the plans do not cover that exam, say so instead of silently showing another.
  const asked = exam && exam in EXAM_NAME && !covered.includes(exam) ? exam : null;
  const locked = [...new Set([...(asked ? [asked] : []), ...report.locked])].map(exam => <LockedNote key={exam} exam={exam} />);
  if (!report.tracks.length) return <>
    <section className={styles.card}><h2>Эхлэхэд бэлэн</h2><p className={styles.muted}>Бүтэн mock өгөх, эсвэл дадлагын горимд асуулт шалгасны дараа энд таны онооны таамаг, хэсэг бүрийн явц, сул тал гарна.</p><Link className="button" href="/exams">Mock сонгох →</Link></section>
    <NotStarted report={report} />
    {locked}
  </>;
  const chosen = report.tracks.find(item => item.track === exam);
  const overview = (report.tracks.length > 1 || report.notStarted.length > 0) && !chosen;
  const active = chosen ?? report.tracks[0];
  return <>
    {report.tracks.length > 1 || report.notStarted.length ? <nav className={styles.chips} aria-label="Шалгалт">
      <Link href="/labs/progress" aria-current={overview ? "page" : undefined}>Тойм</Link>
      {report.tracks.map(item => <Link key={item.track} href={"/labs/progress?exam=" + item.track} aria-current={!overview && item.track === active.track ? "page" : undefined}>{item.label}</Link>)}
    </nav> : null}
    {overview ? <Overview report={report} /> : <TrackDetail data={active} report={report} />}
    {locked}
  </>;
}

/** What a student without a coaching plan sees: what Pro adds, and the Pro plans on sale. */
export function CoachingLocked({ feature }: { feature: "progress" | "drill" }) {
  const pros = coachingPlansFor(feature === "drill" ? ["sat"] : ["sat", "ielts", "toefl", "jlpt", "hsk", "topik"]);
  const actions = <div className={styles.lockedActions}>
    {pros.map(plan => <Link key={plan.program} className="button" href={"/subscribe/" + plan.program}>{plan.shortTitle} авах →</Link>)}
    <Link className="text-link" href="/workspace/plans">Бүх багцыг харах</Link>
  </div>;
  if (feature !== "progress") return <section className={styles.locked}>
    <span className={styles.badge}>{pros.map(plan => plan.shortTitle).join(" · ")}</span>
    <h2>SAT-ийн сэдвийн дасгал</h2>
    <ul>
      <li>Онооны таамаг, хэсэг бүрийн явц, сул талын төлөвлөгөө, SAT-ийн 10 асуултын сэдвийн дасгал</li>
    </ul>
    {actions}
  </section>;
  return <section className={styles.locked}>
    <span className={styles.badge}>{pros.map(plan => plan.shortTitle).join(" · ")}</span>
    <h2>Онооны таамаг ба сул талын төлөвлөгөө</h2>
    <ul>
      <li>Онооны таамаг ба явцын график: SAT-ийн албан бус 200–800, IELTS band, TOEFL-ийн хувь</li>
      <li>Тэнцэх оноо хүртэл хэр дутуу, сүүлийн mock-уудын хэд нь тэнцсэн, шалгалт хүртэл хэдэн хоног үлдсэн</li>
      <li>Хэсэг бүрийн явц, хариулаагүй асуултын хувь, хамгийн сул 3 төрлийн асуулт ба зөвлөгөө</li>
      <li>Сарын тайлан, суралцсан өдрүүдийн хуанли</li>
    </ul>
    {actions}
  </section>;
}
