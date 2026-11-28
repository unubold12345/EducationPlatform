"use client";
import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { QuestionStrip } from "@/modules/exams/session-tools";
import type { PracticeReveal } from "@/modules/exam-practice/types";
import { clockText, paceGroups, paceLead, paceSummary, runQuery, signedClock, type PaceKey, type PaceMock, type PaceOutcome } from "./catalog";
import { PaceQuestion } from "./question";
import { PaceEssayReviews } from "./essay-reviews";
import type { PaceSet } from "./service";
import "@/modules/exam-practice/practice.css";
import styles from "./pace.module.css";

type Phase = "pick" | "run" | "checking" | "done";
type Problem = { message: string; href?: string };
type Last = { at: number; total: number; seconds: number; correct: number; graded: number };
const LAST_KEY = "education-pace-last-v1";

// The last result of each section, a convenience kept in this browser only (read as an external store, so the server
// render and a browser without storage both show none).
const lastListeners = new Set<() => void>();
function lastSnapshot() {
  try { return window.localStorage.getItem(LAST_KEY) ?? "{}"; } catch { return "{}"; }
}
function subscribeLast(listener: () => void) { lastListeners.add(listener); return () => { lastListeners.delete(listener); }; }
function parseLast(raw: string): Record<string, Last> {
  try { const value = JSON.parse(raw); return value && typeof value === "object" && !Array.isArray(value) ? value : {}; } catch { return {}; }
}
function saveLast(key: string, last: Last) {
  try { window.localStorage.setItem(LAST_KEY, JSON.stringify({ ...parseLast(lastSnapshot()), [key]: last })); } catch { /* Private windows may refuse storage. */ }
  lastListeners.forEach(listener => listener());
}
const MathText = dynamic(() => import("@/modules/exams/math-text").then(module => module.MathText));
const MathFormula = dynamic(() => import("@/modules/exams/math-text").then(module => module.MathFormula));
const filled = (value: string | undefined) => Boolean(value?.replace(/_/g, "").trim());
const words = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

/**
 * Workshop → Цагийн менежмент (/labs/pace/<exam>, and /labs/eesh/<subject>/pace for an ЭЕШ subject's papers; owner requests
 * 2026-11-24): pick a mock and one of its timed sections, work it whole against the real clock, then see time per question
 * and per part, what was answered in time and the marked answers. The clock is the student's own aid and runs in the
 * browser; when it runs out the run can stop there, as the exam would, or go on in overtime, and answers given after it
 * are counted apart. Nothing is saved on the account.
 *
 * A run (and its results) lives at the trainer's address plus ?mock=&section= (owner 2026-11-24: leaving an exercise went
 * to the Workshop instead of this page). Back, the page's back link and «Өөр хэсэг сонгох» step back to the picker; Forward
 * returns to the run. A page opened at a run's address shows the picker with that section chosen; the clock starts only
 * on «Эхлэх».
 */
export function PaceTrainer({ exam, mocks }: { exam: PaceKey; mocks: PaceMock[] }) {
  const params = useSearchParams(), pathname = usePathname();
  const inRun = params.has("section");
  const [choice, setChoice] = useState<{ slug: string; section: string } | null>(() => {
    const asked = mocks.find(mock => mock.open && mock.slug === params.get("mock")), section = params.get("section");
    if (asked && asked.sections.some(item => item.id === section)) return { slug: asked.slug, section: section! };
    const firstOpen = mocks.find(mock => mock.open);
    return firstOpen ? { slug: firstOpen.slug, section: firstOpen.sections[0].id } : null;
  });
  const [stage, setPhase] = useState<Phase>("pick");
  // Off the run's address the picker shows, whatever the run's state (Forward brings the run back).
  const phase: Phase = inRun ? stage : "pick";
  const [set, setSet] = useState<PaceSet | null>(null);
  const [current, setCurrent] = useState(0);
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [flags, setFlags] = useState<string[]>([]);
  const [spent, setSpent] = useState<Record<string, number>>({});
  const [answeredAt, setAnsweredAt] = useState<Record<string, number>>({});
  const [reveals, setReveals] = useState<Record<string, PracticeReveal>>({});
  const [problem, setProblem] = useState<Problem | null>(null);
  const [startedAt, setStartedAt] = useState(0);
  const [shownAt, setShownAt] = useState(0);
  const [now, setNow] = useState(0);
  const [overtime, setOvertime] = useState(false);
  const [readings, setReadings] = useState(true);
  const lastRaw = useSyncExternalStore(subscribeLast, lastSnapshot, () => "{}");
  const last = useMemo(() => parseLast(lastRaw), [lastRaw]);
  const heading = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Opened at a run's address (a reload, or Back into it after leaving the page): the run is gone, so the address is the
    // picker's again, with that section chosen above.
    if (new URLSearchParams(window.location.search).has("section")) window.history.replaceState(null, "", window.location.pathname);
  }, []);
  useEffect(() => {
    if (phase !== "run") return;
    const timer = window.setInterval(() => setNow(Date.now()), 250);
    // Leaving the page ends the run; ask first.
    const leave = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", leave);
    return () => { window.clearInterval(timer); window.removeEventListener("beforeunload", leave); };
  }, [phase]);

  const chosenMock = mocks.find(mock => mock.slug === choice?.slug);
  const chosenSection = chosenMock?.sections.find(section => section.id === choice?.section);
  const groups = useMemo(() => paceGroups(mocks), [mocks]);
  const subject = set?.subject ?? "";
  const formulas = subject === "eesh-math" || subject === "eesh-physics";
  /** A key or explanation as practice mode prints it (formulas in ЭЕШ maths and physics). */
  const answerText = (text: string) => subject === "eesh-math" ? <MathFormula text={text} /> : text;
  const explanationText = (text: string) => formulas ? <MathText text={text} /> : text;
  const elapsed = Math.max(0, (now - startedAt) / 1000);

  async function start() {
    if (!choice) return;
    setProblem(null);
    try {
      const response = await fetch(`/api/labs/pace?exam=${exam}&slug=${encodeURIComponent(choice.slug)}&section=${encodeURIComponent(choice.section)}`, { cache: "no-store" });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) { setProblem({ message: body.error ?? "Хэсгийг ачаалж чадсангүй.", href: body.href }); return; }
      const next = body as PaceSet;
      if (!next.questions?.length) { setProblem({ message: "Энэ хэсэгт асуулт олдсонгүй." }); return; }
      const time = Date.now();
      setSet(next); setCurrent(0); setResponses({}); setFlags([]); setSpent({}); setAnsweredAt({}); setReveals({}); setOvertime(false);
      setStartedAt(time); setShownAt(time); setNow(time); setPhase("run");
      // The run gets its own history entry above the picker («Дахин хийх» reuses it).
      const query = runQuery(choice.slug, choice.section);
      if (new URLSearchParams(window.location.search).has("section")) window.history.replaceState(null, "", query);
      else window.history.pushState(null, "", query);
      window.scrollTo({ top: 0 });
    } catch { setProblem({ message: "Сүлжээний алдаа. Дахин оролдоно уу." }); }
  }

  /** Adds the time on the question in view and returns the new totals. */
  function settle(time: number) {
    if (!set) return spent;
    const id = set.questions[current].id;
    const next = { ...spent, [id]: (spent[id] ?? 0) + Math.max(0, (time - shownAt) / 1000) };
    setSpent(next); setShownAt(time);
    return next;
  }
  function go(index: number) {
    if (!set || index < 0 || index >= set.questions.length || index === current) return;
    const time = Date.now();
    settle(time); setCurrent(index); setNow(time);
    requestAnimationFrame(() => { heading.current?.focus({ preventScroll: true }); heading.current?.scrollIntoView({ block: "nearest" }); });
  }
  function change(value: string) {
    if (!set) return;
    const id = set.questions[current].id;
    setResponses(list => ({ ...list, [id]: value }));
    setAnsweredAt(list => ({ ...list, [id]: Math.max(0, (Date.now() - startedAt) / 1000) }));
  }
  async function finish() {
    if (!set || phase !== "run") return;
    const time = Date.now(), totals = settle(time);
    setNow(time); setPhase("checking"); setProblem(null);
    try {
      const answers = Object.fromEntries(set.questions.flatMap(question => filled(responses[question.id]) ? [[question.id, responses[question.id]]] : []));
      const response = await fetch(`/api/labs/pace?exam=${exam}`, { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: set.slug, section: set.section.id, answers }) });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) { setProblem({ message: body.error ?? "Хариултыг шалгаж чадсангүй.", href: body.href }); setPhase("run"); return; }
      const marked = (body.reveals ?? {}) as Record<string, PracticeReveal>;
      setReveals(marked); setSpent(totals); setPhase("done");
      const total = Object.values(totals).reduce((sum, value) => sum + value, 0);
      const graded = set.questions.filter(question => marked[question.id] && marked[question.id].correct !== null);
      const record: Last = { at: Date.now(), total, seconds: set.section.seconds, correct: graded.filter(question => marked[question.id].correct).length, graded: graded.length };
      saveLast(set.slug + "|" + set.section.id, record);
      window.scrollTo({ top: 0 });
    } catch { setProblem({ message: "Сүлжээний алдаа. Хариултаа алдалгүй дахин «Дуусгах» дарна уу." }); setPhase("run"); }
  }
  function confirmFinish() {
    if (!set) return;
    const open = set.questions.filter(question => !filled(responses[question.id])).length;
    if (open && !window.confirm(`${open} асуултад хариулаагүй байна. Дуусгаад шалгах уу?`)) return;
    void finish();
  }

  // ---------- Pick: the mocks on the left, the chosen section and «Эхлэх» in the card on the right.
  if (phase === "pick") {
    const lastRun = choice ? last[choice.slug + "|" + choice.section] : undefined;
    return <div className={styles.tool}>
      <section className={`${styles.panel} ${styles.side}`} aria-label="Сонгосон хэсэг">
        <h2>Сонгосон хэсэг</h2>
        {chosenMock && chosenSection ? <>
          <p className={styles.chosen}><strong>{chosenSection.title}</strong><span>{chosenMock.title}</span></p>
          <dl className={styles.facts}>
            <div className={styles.fact}><dt>Хугацаа</dt><dd>{clockText(chosenSection.seconds)}</dd></div>
            <div className={styles.fact}><dt>{chosenSection.writing ? "Даалгавар" : "Асуулт"}</dt><dd>{chosenSection.questions}</dd></div>
            {chosenSection.writing ? null : <div className={styles.fact}><dt>Асуулт бүрт дунджаар</dt><dd>{clockText(chosenSection.seconds / chosenSection.questions)}</dd></div>}
            {lastRun ? <div className={styles.fact}><dt>Сүүлд</dt><dd>{clockText(lastRun.total)}{lastRun.graded ? ` · ${lastRun.correct}/${lastRun.graded}` : ""}</dd></div> : null}
          </dl>
          <p className={styles.muted}>Цаг «Эхлэх»-ийг дармагц явна, зогсохгүй. Асуулт хооронд чөлөөтэй шилжиж, ⚑ тэмдэглэж болно. Хугацаа дуусахад зогсож эсвэл илүү цагаар үргэлжлүүлж болно.</p>
        </> : <p className={styles.muted}>Танд нээлттэй mock алга. Mock худалдаж авах эсвэл багцаар нээнэ үү.</p>}
        {problem ? <p className={styles.error} role="alert">{problem.message} {problem.href ? <Link href={problem.href}>Шалгалт руу буцах →</Link> : null}</p> : null}
        <button type="button" className="button" disabled={!chosenSection} onClick={() => void start()} data-pace-start="">Эхлэх</button>
        <p className={styles.fine}>Хариултыг төгсгөлд нь шалгана; дүн бүртгэлд хадгалагдахгүй, mock-ийн дадлагын явцад нөлөөлөхгүй.</p>
      </section>
      <div className={styles.main}>
        {groups.map(group => <section key={group.title} className={styles.level} aria-label={group.title}>
          {groups.length > 1 ? <h2 className={styles.levelTitle}>{group.title}</h2> : null}
          <ul className={styles.mocks}>{group.mocks.map(mock => <li key={mock.slug} className={styles.mock} data-locked={mock.open ? undefined : ""} data-pace-mock={mock.slug}>
            <div className={styles.mockHead}>
              <strong>{mock.title.replace(/^.*·\s*/, "")}</strong>
              {mock.theme ? <span className={styles.theme}>{mock.theme}</span> : null}
              {mock.note ? <span className={styles.note} data-open={mock.open ? "" : undefined}>{mock.note}</span> : null}
            </div>
            {mock.open ? <div className={styles.sections} role="group" aria-label={mock.title + " · хэсгүүд"}>
              {mock.sections.map(section => {
                const key = mock.slug + "|" + section.id, run = last[key];
                return <button key={section.id} type="button" aria-pressed={choice?.slug === mock.slug && choice.section === section.id}
                  onClick={() => { setChoice({ slug: mock.slug, section: section.id }); setProblem(null); }} data-pace-section={section.id}>
                  <span>{section.title}</span>
                  <small>{section.questions} {section.writing ? "даалгавар" : "асуулт"} · {clockText(section.seconds)}{run ? ` · сүүлд ${clockText(run.total)}` : ""}</small>
                </button>;
              })}
            </div> : <Link className={styles.locked} href={mock.href} prefetch={false}>{mock.sections.map(section => section.title.split(" · ")[0]).filter((title, index, all) => all.indexOf(title) === index).join(", ")} · Нээх →</Link>}
          </li>)}</ul>
        </section>)}
      </div>
    </div>;
  }

  if (!set) return null;

  // ---------- Run: the clock, the pace and the question map in the card on the right, the question on the left.
  if (phase === "run" || phase === "checking") {
    const question = set.questions[current], seconds = set.section.seconds;
    const left = seconds - elapsed, timeUp = left <= 0;
    const onQuestion = (spent[question.id] ?? 0) + Math.max(0, (now - shownAt) / 1000);
    const target = set.targets[current] ?? 0;
    const answered = set.questions.map(item => filled(responses[item.id]));
    const lead = paceLead(set.targets, answered, elapsed);
    const part = set.parts.find(item => item.id === question.section);
    const value = responses[question.id] ?? "";
    const asian = set.subject === "jlpt" || set.subject === "hsk";
    return <div className={`${styles.tool} ${styles.running}`}>
      <aside className={`${styles.panel} ${styles.side} ${styles.clock}`} aria-label="Хугацаа">
        <p className={styles.clockTitle}>{set.section.title}<small>{set.title}</small></p>
        <div className={styles.clockBig} role="timer" aria-label="Хэсгийн үлдсэн хугацаа" data-over={timeUp ? "" : undefined} data-low={!timeUp && left <= 120 ? "" : undefined}>{timeUp ? "+" + clockText(-left) : clockText(left)}</div>
        <div className={styles.bar} aria-hidden="true"><span data-over={timeUp ? "" : undefined} style={{ width: Math.min(100, (elapsed / seconds) * 100) + "%" }} /></div>
        <dl className={styles.facts}>
          <div className={styles.fact}><dt>Энэ асуулт</dt><dd data-over={onQuestion > target ? "" : undefined}>{clockText(onQuestion)}</dd><small>зорилт {clockText(target)}</small></div>
          <div className={styles.fact}><dt>Хуваарь</dt><dd data-over={lead < 0 ? "" : undefined}>{clockText(Math.abs(lead))}</dd><small>{lead >= 0 ? "түрүүлж байна" : "хоцорч байна"}</small></div>
        </dl>
        <p className={styles.muted}>{answered.filter(Boolean).length} / {set.questions.length} хариулсан</p>
        <QuestionStrip current={question.id} onSelect={id => go(set.questions.findIndex(item => item.id === id))}
          items={set.questions.map(item => ({ id: item.id, label: item.label, state: filled(responses[item.id]) ? "answered" : undefined, flagged: flags.includes(item.id) }))} />
        {asian ? <button type="button" className={styles.switch} aria-pressed={readings} onClick={() => setReadings(!readings)}>{set.subject === "jlpt" ? "ふりがな" : "Pinyin"} {readings ? "✓" : "—"}</button> : null}
        {problem ? <p className={styles.error} role="alert">{problem.message} {problem.href ? <Link href={problem.href}>Шалгалт руу буцах →</Link> : null}</p> : null}
        <button type="button" className="button" disabled={phase === "checking"} onClick={confirmFinish} data-pace-finish="">{phase === "checking" ? "Шалгаж байна…" : "Дуусгаад шалгах"}</button>
      </aside>
      <section className={styles.main} aria-label={set.section.title}>
        {timeUp && !overtime ? <div className={styles.timeUp} role="alert">
          <div><strong>Хугацаа дууслаа</strong><p>Бодит шалгалтад энэ хэсэг энд дуусна. Одоо дуусгаж болно, эсвэл илүү цагаар үргэлжлүүлбэл цааш өгсөн хариултыг тусад нь тооцно.</p></div>
          <div className={styles.timeUpActions}><button type="button" className="button" disabled={phase === "checking"} onClick={() => void finish()}>Дуусгаад шалгах</button>
            <button type="button" className="button secondary" onClick={() => setOvertime(true)}>Үргэлжлүүлэх</button></div>
        </div> : null}
        <div className={styles.questionHead} ref={heading} tabIndex={-1}>
          <strong>{question.kind === "essay" ? "Task" : subject.startsWith("eesh-") && subject !== "eesh-english" ? "Даалгавар" : "Question"} {question.label}<span> · {current + 1}/{set.questions.length}</span></strong>
          {part && set.parts.length > 1 ? <span className={styles.part}>{part.title}</span> : null}
          <button type="button" aria-pressed={flags.includes(question.id)} onClick={() => setFlags(list => list.includes(question.id) ? list.filter(id => id !== question.id) : [...list, question.id])}>⚑ {flags.includes(question.id) ? "Тэмдэглэсэн" : "Дараа харах"}</button>
        </div>
        <div className={styles.question}>
          <PaceQuestion key={question.id} subject={set.subject} slug={set.slug} question={question} passages={set.passages} value={value} readings={readings} onChange={change} />
        </div>
        <div className={styles.nav}>
          <button type="button" className="button secondary" disabled={current === 0} onClick={() => go(current - 1)}>← Өмнөх</button>
          {current + 1 < set.questions.length ? <button type="button" className="button" onClick={() => go(current + 1)}>Дараах →</button>
            : <button type="button" className="button" disabled={phase === "checking"} onClick={confirmFinish}>Дуусгаад шалгах</button>}
        </div>
      </section>
    </div>;
  }

  // ---------- Done: the numbers and advice in the card on the right, parts and questions on the left.
  const outcomes: PaceOutcome[] = set.questions.map((question, index) => ({
    time: spent[question.id] ?? 0, target: set.targets[index] ?? 0,
    answeredAt: filled(responses[question.id]) ? answeredAt[question.id] ?? 0 : null,
    correct: reveals[question.id] ? reveals[question.id].correct : null,
    part: question.passage ?? set.parts.find(part => part.id === question.section)?.title ?? set.section.title,
  }));
  const summary = paceSummary(outcomes, set.section.seconds);
  const writing = summary.graded === 0;
  const advice = summary.onTime
    ? `Хугацаандаа багтлаа: ${clockText(summary.seconds - summary.total)} үлдсэн.${summary.seconds - summary.total > summary.seconds * 0.15 ? " Үлдсэн хугацаагаа ⚑ тэмдэглэсэн асуултаа дахин шалгахад зарцуулаарай." : ""}`
    : `Хугацаанаас ${clockText(summary.total - summary.seconds)} хэтэрлээ. Хугацаа дуусахад ${summary.inTime}/${set.questions.length} ${writing ? "даалгавар" : "асуулт"} хариулсан байсан.`;
  return <div className={styles.tool}>
    <aside className={`${styles.panel} ${styles.side}`} aria-label="Дүн">
      <h2>{set.section.title}</h2>
      <dl className={styles.facts}>
        <div className={styles.fact}><dt>Нийт / хугацаа</dt><dd data-over={summary.onTime ? undefined : ""}>{clockText(summary.total)} / {clockText(summary.seconds)}</dd></div>
        <div className={styles.fact}><dt>Хугацаанд хариулсан</dt><dd>{summary.inTime}/{set.questions.length}</dd></div>
        {writing ? null : <div className={styles.fact}><dt>Зөв (хугацаанд)</dt><dd>{summary.correctInTime}/{summary.graded}</dd></div>}
        {writing || summary.correct === summary.correctInTime ? null : <div className={styles.fact}><dt>Зөв (илүү цагтай)</dt><dd>{summary.correct}/{summary.graded}</dd></div>}
      </dl>
      <p className={styles.tip}>{advice}{summary.worst ? ` Хамгийн их цаг алдсан хэсэг: ${summary.worst.part} (${signedClock(summary.worst.target - summary.worst.time)}).` : ""}{summary.slow.length ? ` ${summary.slow.length} асуултад зорилтоос 1.5 дахин удаан зарцуулсан; ийм асуултыг ⚑ тэмдэглээд дараа нь эргэж ирээрэй.` : ""}</p>
      <button type="button" className="button" onClick={() => void start()}>Дахин хийх</button>
      <a className="button secondary" href={pathname} onClick={event => { event.preventDefault(); setProblem(null); window.history.back(); }}>Өөр хэсэг сонгох</a>
      <p className={styles.fine}>Хугацааны дараа өгсөн хариулт «Хугацааны дараа» гэж тэмдэглэгдэнэ. Дүн бүртгэлд хадгалагдахгүй.</p>
    </aside>
    <div className={styles.main}>
      {set.review ? <PaceEssayReviews key={startedAt} exam={exam} slug={set.slug} section={set.section.id}
        essays={set.questions.filter(question => question.kind === "essay").map(question => ({ id: question.id, label: set.subject === "toefl" ? set.section.title.split(" · ").pop()! : "Task " + question.label, text: responses[question.id] ?? "" }))} /> : null}
      {summary.parts.length > 1 ? <section className={styles.block} aria-label="Хэсгээр">
        <h2>Хэсгээр</h2>
        <div className={styles.scroll}><table className={styles.results}>
          <thead><tr><th>Хэсэг</th><th>Асуулт</th><th>Хугацаа</th><th>Зорилт</th>{writing ? null : <th>Зөв</th>}</tr></thead>
          <tbody>{summary.parts.map(part => <tr key={part.part}><td>{part.part}</td><td>{part.questions}</td>
            <td className={part.time > part.target ? styles.over : styles.ok}>{clockText(part.time)}</td><td>{clockText(part.target)}</td>
            {writing ? null : <td>{part.correct}/{part.graded}</td>}</tr>)}</tbody>
        </table></div>
      </section> : null}
      <section className={styles.block} aria-label="Асуулт бүрээр">
        <h2>Асуулт бүрээр</h2>
        <div className={styles.scroll}><table className={styles.results}>
          <thead><tr><th>№</th><th>Хугацаа</th><th>Зорилт</th><th>Үр дүн</th></tr></thead>
          <tbody>{set.questions.map((question, index) => {
            const reveal = reveals[question.id], item = outcomes[index], late = item.answeredAt !== null && item.answeredAt > set.section.seconds;
            const response = responses[question.id] ?? "";
            return <tr key={question.id} data-pace-row={question.id}>
              <td>{question.label}{flags.includes(question.id) ? " ⚑" : ""}</td>
              <td className={item.time > item.target * 1.5 && item.time - item.target >= 15 ? styles.over : undefined}>{clockText(item.time)}</td>
              <td>{clockText(item.target)}</td>
              <td>{!reveal ? "Шалгаагүй" : reveal.correct === null ? <span>{words(response)} үг · үнэлгээгүй</span>
                : !filled(response) ? <span className={styles.over}>Хариулаагүй{reveal.answer ? <> · <b lang="und">{answerText(reveal.answer)}</b></> : null}</span>
                  : reveal.correct ? <span className={styles.ok}>Зөв</span>
                    : <span className={styles.over}>Буруу · <b lang="und">{reveal.answer ? answerText(reveal.answer) : null}</b></span>}
                {late ? <span className={styles.late}> · Хугацааны дараа</span> : null}
                {reveal?.explanation ? <details className={styles.why}><summary>Тайлбар</summary><p>{explanationText(reveal.explanation)}</p></details> : null}
              </td>
            </tr>;
          })}</tbody>
        </table></div>
      </section>
    </div>
  </div>;
}
