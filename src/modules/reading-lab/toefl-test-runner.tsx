"use client";
// The TOEFL Reading Lab test runner (owner request 2026-11-30): one full TOEFL iBT Reading section as the real test
// runs it. Module 1, then Module 2 Upper or Lower chosen on the server from the Module 1 answers, each with its own clock
// (20 and 9 minutes; the student may switch the clock off before starting). One task per page, as in the mocks' Reading
// view, with the TOEFL letter boxes for Complete the Words. After Module 2 the server's marking opens: the score per
// module, every answer with its Mongolian explanation and its evidence marked in the text, and the other Module 2 as
// untimed practice. Only types come from `toefl-tests.ts`: the test data and its key never reach this bundle.
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AnswerOptions } from "@/modules/exams/session-tools";
import { GapInput } from "@/modules/exams/toefl/view";
import "@/modules/exams/toefl/toefl.css";
import { Icon } from "@/modules/workspace/icons";
import type {
  PublicChoiceQuestion, PublicTestState, PublicTestTask, PublicToeflTest, PublicWordsQuestion, TestAnswers, TestItemResult, TestModule, TestRoute,
} from "./toefl-tests";
import styles from "./toefl-test.module.css";
import { KEY_HEADER, KEY_REVISION } from "@/modules/workshops/rekey-state";

const LAB = "/labs/toefl-reading";
const TASK_NAMES: Record<PublicTestTask["type"], string> = { words: "Complete the Words", daily: "Read in Daily Life", academic: "Read an Academic Passage" };
const FORMATS: Record<string, string> = {
  email: "Email", notice: "Notice", text_messages: "Text messages", social_post: "Social media post", schedule: "Schedule", flyer: "Flyer",
  menu: "Menu", memo: "Memo", advertisement: "Advertisement", receipt: "Receipt", webpage: "Web page", instructions: "Instructions",
  letter: "Letter", form: "Form", review: "Review",
};
const ROUTE_NAME: Record<TestRoute, string> = { upper: "Upper", lower: "Lower" };
const LETTERS = "ABCD";
const other = (route: TestRoute): TestRoute => route === "upper" ? "lower" : "upper";
const clock = (seconds: number) => `${Math.floor(Math.max(0, seconds) / 60)}:${String(Math.floor(Math.max(0, seconds) % 60)).padStart(2, "0")}`;
const filled = (value: TestAnswers[string] | undefined) => typeof value === "number" || (typeof value === "string" && value.trim() !== "");
const idsOf = (tasks: PublicTestTask[]) => tasks.flatMap(task => task.questions.map(question => question.id));
const pick = (answers: TestAnswers, ids: readonly string[]) => Object.fromEntries(Object.entries(answers).filter(([id]) => ids.includes(id)));
const rangeOf = (task: PublicTestTask) => {
  const first = task.questions[0]?.number ?? 0, last = task.questions.at(-1)?.number ?? first;
  return first === last ? `${first}` : `${first}–${last}`;
};

class RequestError extends Error {}
/** The test changed in another tab or device since this page read it. */
class StaleError extends RequestError {}
type Part = "router" | "module2" | "extra";
type SaveStatus = "saved" | "saving" | "failed" | "stale";

/** `serverNow` is the server's clock when it read `initialState`: timers run on server time (start times are server time). */
export function ToeflTestRunner({ test, initialState, serverNow }: { test: PublicToeflTest; initialState: PublicTestState; serverNow: number }) {
  const [state, setState] = useState(initialState);
  // Server time minus device time; every reply updates it, so a device clock that is minutes off does not end a module early.
  const [offset, setOffset] = useState(() => serverNow - Date.now());
  const [practising, setPractising] = useState(false);
  const [stale, setStale] = useState(false);
  const api = `/api/labs/toefl-reading/tests/${test.id}`;

  const send = useCallback(async (body: Record<string, unknown>): Promise<PublicTestState> => {
    let response: Response;
    try {
      response = await fetch(api, { method: "PATCH", headers: { "Content-Type": "application/json", [KEY_HEADER]: String(KEY_REVISION) }, body: JSON.stringify(body), signal: AbortSignal.timeout(30_000) });
    } catch {
      throw new RequestError("Холболт тасарлаа. Интернэтээ шалгаад дахин оролдоно уу.");
    }
    const data: { state?: PublicTestState; now?: unknown; error?: unknown } = await response.json().catch(() => ({}));
    if (response.status === 409) { setStale(true); throw new StaleError(typeof data.error === "string" ? data.error : "Хуудсаа дахин ачаална уу."); }
    if (response.status === 401) throw new RequestError("Нэвтрэх хугацаа дууссан. Дахин нэвтэрнэ үү.");
    if (!response.ok || !data.state) throw new RequestError(typeof data.error === "string" ? data.error : "Түр алдаа гарлаа. Дахин оролдоно уу.");
    if (typeof data.now === "number" && Number.isFinite(data.now)) setOffset(data.now - Date.now());
    return data.state;
  }, [api]);

  const staleNote = stale ? <p className={styles.warn} role="alert">Энэ тест өөр цонх эсвэл төхөөрөмж дээр өөрчлөгдсөн байна. <button type="button" className={styles.linkButton} onClick={() => window.location.reload()}>Хуудсаа дахин ачаалах</button></p> : null;

  if (state.stage === "ready") return <Intro test={test} state={state} send={send} onState={setState} note={staleNote} />;
  if (state.stage === "router" || state.stage === "module2") {
    const section: TestModule = state.stage === "router" ? "router" : state.route ?? "lower";
    return <ModuleRunner key={state.stage + state.attempts} test={test} part={state.stage} section={section} state={state} offset={offset} send={send} onState={setState} note={staleNote} />;
  }
  if (practising && state.route && !state.extra?.result) {
    return <ModuleRunner key={"extra" + state.attempts} test={test} part="extra" section={other(state.route)} state={state} offset={offset} send={send}
      onState={next => { setState(next); if (next.extra?.result) setPractising(false); }} onLeave={() => setPractising(false)} note={staleNote} />;
  }
  return <Results test={test} state={state} send={send} onState={setState} onPractise={() => setPractising(true)} note={staleNote} />;
}

type Send = (body: Record<string, unknown>) => Promise<PublicTestState>;

function Shell({ children, title, sub, tools }: { children: ReactNode; title: string; sub: string; tools?: ReactNode }) {
  return <div className={`wsp-page ${styles.page}`}>
    <header className={styles.bar}>
      <Link className={styles.back} href={LAB} prefetch={false}><Icon name="back" size={18} /><span>TOEFL уншлага</span></Link>
      <div className={styles.barTitle}><strong lang="en">{title}</strong><small>{sub}</small></div>
      {tools ? <div className={styles.barTools}>{tools}</div> : null}
    </header>
    {children}
  </div>;
}

function Intro({ test, state, send, onState, note }: { test: PublicToeflTest; state: PublicTestState; send: Send; onState: (state: PublicTestState) => void; note: ReactNode }) {
  const [timed, setTimed] = useState(state.timed);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const router = test.modules.router;
  const count = (type: PublicTestTask["type"]) => router.filter(task => task.type === type).length;
  async function start() {
    setBusy(true); setError("");
    try { onState(await send({ action: "start", timed, attempts: state.attempts })); }
    catch (reason) { setError(reason instanceof RequestError ? reason.message : "Тестийг эхлүүлж чадсангүй."); setBusy(false); }
  }
  return <Shell title={`TOEFL Reading · Test ${String(test.number).padStart(2, "0")}`} sub={`${test.routing.of + 15} асуулт · ${test.minutes.router + test.minutes.upper} минут`}>
    <section className={styles.intro} aria-labelledby="tr-intro">
      <p className={styles.kicker}>TOEFL iBT · Reading</p>
      <h1 id="tr-intro" lang="en">Reading Test {String(test.number).padStart(2, "0")}</h1>
      <p className={styles.summary}>{test.summary}</p>
      <ol className={styles.plan}>
        <li><strong>Module 1</strong><span>{test.routing.of} асуулт · {test.minutes.router} минут</span>
          <small lang="en">Complete the Words ×{count("words")} · Read in Daily Life ×{count("daily")} · Read an Academic Passage ×{count("academic")}</small></li>
        <li><strong>Module 2</strong><span>15 асуулт · {test.minutes.upper} минут</span>
          <small>Module 1-д {test.routing.upper}+ зөв бол Upper (хэцүү), эс бөгөөс Lower. Жинхэнэ шалгалтын адил аль нь болохыг дуусах хүртэл хэлэхгүй.</small></li>
      </ol>
      <ul className={styles.rules}>
        <li>Module-ийн дотор асуулт хооронд чөлөөтэй шилжинэ. Module 1-ийг дуусгасны дараа түүн рүүгээ буцахгүй.</li>
        <li>Complete the Words: үгийн дутуу үсгийг нүдэнд бичнэ. Бусад асуулт дөрвөн сонголттой.</li>
        <li>Хариулт тань бүртгэлд хадгалагдана: хуудсаа хаасан ч үргэлжлүүлж болно. Тест AI ашиглахгүй.</li>
      </ul>
      <label className={styles.toggle}><input type="checkbox" checked={timed} onChange={event => setTimed(event.currentTarget.checked)} disabled={busy} />
        <span>Цагтай ажиллах ({test.minutes.router} + {test.minutes.upper} минут). Цаг дуусахад module автоматаар илгээгдэнэ.</span></label>
      {state.best !== null ? <p className={styles.muted}>Өмнөх шилдэг дүн: <strong>{state.best}/{test.routing.of + 15}</strong></p> : null}
      {note}
      {error ? <p className={styles.error} role="alert">{error}</p> : null}
      <div className={styles.actions}>
        <button type="button" className={styles.primary} onClick={() => void start()} disabled={busy} aria-busy={busy} data-start="">{busy ? "Эхлүүлж байна…" : "Тест эхлүүлэх"}</button>
        <Link className={styles.secondary} href={LAB} prefetch={false}>Буцах</Link>
      </div>
    </section>
  </Shell>;
}

/** Saves the module's answers 0.6 s after a change, retrying a failed save; a submit carries the answers itself. */
function createSaver(post: (answers: TestAnswers) => Promise<unknown>, onStatus: (status: SaveStatus) => void) {
  let next: TestAnswers | null = null, timer = 0, running: Promise<void> | null = null, closed = false;
  function flush(): Promise<void> {
    window.clearTimeout(timer);
    if (running) return running.then(flush);
    const answers = next;
    if (!answers || closed) return Promise.resolve();
    next = null;
    onStatus("saving");
    running = post(answers).then(() => onStatus("saved")).catch(reason => {
      if (closed) return;
      if (reason instanceof StaleError) { onStatus("stale"); return; }
      next ??= answers;
      onStatus("failed");
      timer = window.setTimeout(() => void flush(), 5000);
    }).finally(() => { running = null; });
    return running;
  }
  return {
    queue(answers: TestAnswers) { if (closed) return; next = answers; window.clearTimeout(timer); timer = window.setTimeout(() => void flush(), 600); },
    flush,
    /** Before a submit: nothing more is saved, and the save in flight lands first. */
    async close() { closed = true; next = null; window.clearTimeout(timer); await running; },
    reopen() { closed = false; },
  };
}

function ModuleRunner({ test, part, section, state, offset, send, onState, onLeave, note }: {
  test: PublicToeflTest; part: Part; section: TestModule; state: PublicTestState; offset: number; send: Send; onState: (state: PublicTestState) => void; onLeave?: () => void; note: ReactNode;
}) {
  const tasks = test.modules[section];
  const ids = useMemo(() => idsOf(tasks), [tasks]);
  const [answers, setAnswers] = useState<TestAnswers>(() => pick(part === "extra" ? state.extra?.answers ?? {} : state.answers, ids));
  const [page, setPage] = useState(() => {
    // Back to the first task with an unanswered question, so a reload continues where the student was.
    const at = tasks.findIndex(task => task.questions.some(question => !filled(answers[question.id])));
    return at < 0 ? 0 : at;
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("saved");
  // Server time, set after mount (so the server's HTML and the first client render agree), then every second.
  const [now, setNow] = useState<number | null>(null);
  const timed = part !== "extra" && state.timed && state.startedAt !== null;
  const seconds = test.minutes[section] * 60;
  const left = timed && now !== null ? seconds - Math.floor((now - state.startedAt!) / 1000) : null;
  // One saver per module page; its requests carry this page's part and attempt count.
  const [saver] = useState(() => createSaver(list => send({ action: "save", part, answers: list, attempts: state.attempts }), setSaveStatus));
  const submitted = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const taskNav = useRef<HTMLElement>(null);
  const answered = ids.filter(id => filled(answers[id])).length;
  const task = tasks[page];
  const label = part === "router" ? "Module 1" : part === "module2" ? "Module 2" : `Module 2 · ${ROUTE_NAME[section as TestRoute]} (дадлага)`;

  useEffect(() => {
    if (!timed) return;
    const tick = () => setNow(Date.now() + offset);
    const first = window.setTimeout(tick, 0), id = window.setInterval(tick, 1000);
    return () => { window.clearTimeout(first); window.clearInterval(id); };
  }, [timed, offset]);
  useEffect(() => {
    const leave = () => { void saver.flush(); };
    addEventListener("pagehide", leave);
    // Leaving by the back link unmounts the paper before the 0.6 s save; the tab lives on, so the save goes now.
    return () => { removeEventListener("pagehide", leave); void saver.flush(); };
  }, [saver]);

  const submit = useCallback(async (auto: boolean) => {
    if (submitted.current) return;
    const missing = ids.length - ids.filter(id => filled(answers[id])).length;
    if (!auto) {
      const tail = part === "router" ? " Дараа нь Module 1 рүү буцахгүй." : "";
      const ask = missing > 0 ? `${missing} асуултад хариулаагүй байна. ${label}-ийг дуусгах уу?${tail}` : `${label}-ийг дуусгах уу?${tail}`;
      if (!window.confirm(ask)) return;
    }
    submitted.current = true;
    setBusy(true); setError("");
    await saver.close();
    try {
      const action = part === "router" ? "route" : part === "module2" ? "finish" : "extra";
      onState(await send({ action, answers, attempts: state.attempts }));
      window.scrollTo({ top: 0 });
    } catch (reason) {
      submitted.current = false;
      saver.reopen();
      setError(reason instanceof RequestError ? reason.message : "Хариултыг илгээж чадсангүй. Дахин оролдоно уу.");
      setBusy(false);
    }
  }, [answers, ids, label, onState, part, saver, send, state.attempts]);

  // The clock ran out: the module is sent as it is, as the real test does.
  useEffect(() => { if (left !== null && left <= 0 && !submitted.current && !busy) void submit(true); }, [left, busy, submit]);

  function answer(id: string, value: string | number) {
    if (busy) return;
    const list = { ...answers };
    if (value === "" || (typeof value === "string" && !value.trim())) delete list[id]; else list[id] = value;
    setAnswers(list);
    saver.queue(list);
  }
  function go(at: number) {
    if (at < 0 || at >= tasks.length) return;
    setPage(at);
    window.scrollTo({ top: 0 });
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      taskNav.current?.querySelector("[aria-current]")?.scrollIntoView({ block: "nearest", inline: "nearest" });
    });
  }

  const tools = <>
    {saveStatus === "failed" ? <span className={styles.saveNote} role="status">Хадгалагдсангүй…</span> : saveStatus === "saving" ? <span className={styles.saveNote}>Хадгалж байна…</span> : null}
    {timed ? <span className={styles.timer} role="timer" aria-label="Үлдсэн хугацаа" data-low={left !== null && left <= 120 ? "" : undefined}><Icon name="clock" size={16} />{left === null ? "–:––" : clock(left)}</span>
      : <span className={styles.timeOff}>{part === "extra" ? "Цаггүй дадлага" : "Цаггүй"}</span>}
  </>;
  return <Shell title={`Test ${String(test.number).padStart(2, "0")} · ${label}`} sub={`${answered}/${ids.length} хариулсан`} tools={tools}>
    {part === "module2" ? <p className={styles.notice} role="status">Module 1 дууслаа. Энэ бол Module 2: {ids.length} асуулт{timed ? `, ${test.minutes[section]} минут` : ""}.</p> : null}
    {note}
    {error ? <p className={styles.error} role="alert">{error}</p> : null}
    <nav ref={taskNav} className={styles.tasks} aria-label="Даалгаврууд">
      {tasks.map((item, at) => {
        const done = item.questions.filter(question => filled(answers[question.id])).length;
        return <button key={at} type="button" aria-current={at === page ? "step" : undefined} onClick={() => go(at)} data-complete={done === item.questions.length ? "" : undefined}>
          <span lang="en">{TASK_NAMES[item.type]}</span><small>{rangeOf(item)} · {done}/{item.questions.length}</small>
        </button>;
      })}
    </nav>
    <section className="toefl-work" aria-label="TOEFL Reading">
      <h2 ref={heading} tabIndex={-1} lang="en">{TASK_NAMES[task.type]}</h2>
      <TaskPage task={task} answers={answers} disabled={busy} onAnswer={answer} />
      <div className={styles.next}>
        <button type="button" className={styles.secondary} disabled={page === 0 || busy} onClick={() => go(page - 1)}>← Өмнөх</button>
        <span>{page + 1} / {tasks.length}</span>
        {page < tasks.length - 1 ? <button type="button" className={styles.primary} disabled={busy} onClick={() => go(page + 1)}>Дараах →</button>
          : <button type="button" className={styles.primary} disabled={busy} aria-busy={busy} onClick={() => void submit(false)} data-submit={part}>
            {busy ? "Илгээж байна…" : part === "router" ? "Module 1-ийг дуусгах" : part === "module2" ? "Тестийг дуусгах" : "Шалгах"}</button>}
      </div>
      {part === "extra" && onLeave ? <p className={styles.muted}><button type="button" className={styles.linkButton} onClick={() => { void saver.flush(); onLeave(); }}>← Үр дүн рүү буцах</button></p> : null}
    </section>
  </Shell>;
}

function TaskPage({ task, answers, disabled, onAnswer }: { task: PublicTestTask; answers: TestAnswers; disabled: boolean; onAnswer: (id: string, value: string | number) => void }) {
  if (task.type === "words") {
    const byId = new Map(task.questions.map(question => [question.id, question]));
    return <>
      <p className="toefl-instructions" lang="en">Fill in the missing letters in the paragraph.</p>
      <div className="toefl-words" lang="en"><p>{task.segments.map((part, at) => {
        if (typeof part === "string") return <span key={at}>{part}</span>;
        const question = byId.get(part.q);
        return question ? <GapInput key={at} id={"gap-" + question.id} gap={{ prefix: question.prefix, missing: question.missing }} value={typeof answers[question.id] === "string" ? String(answers[question.id]) : ""}
          disabled={disabled} label={"Асуулт " + question.number} onChange={value => onAnswer(question.id, value)} /> : null;
      })}</p></div>
    </>;
  }
  return <>
    {task.type === "academic" ? <p className="toefl-instructions" lang="en">Read the passage. Then answer the questions.</p> : null}
    <div className="toefl-split">
      <TaskText task={task} />
      <div className="toefl-questions">
        {task.type === "daily" ? <p className="toefl-instructions" lang="en">{task.heading}</p> : null}
        {task.questions.map(question => <ChoiceItem key={question.id} question={question} value={answers[question.id]} disabled={disabled} onAnswer={value => onAnswer(question.id, value)} />)}
      </div>
    </div>
  </>;
}

function ChoiceItem({ question, value, disabled, onAnswer, result }: { question: PublicChoiceQuestion; value: TestAnswers[string] | undefined; disabled: boolean; onAnswer?: (value: number) => void; result?: TestItemResult }) {
  return <article className="toefl-question" id={"tq-" + question.id} data-result={result ? result.correct ? "right" : "wrong" : undefined}>
    <header><strong>{question.number}</strong>{result ? <span className={styles.verdict} data-right={result.correct ? "" : undefined}>{result.correct ? "Зөв" : typeof value === "number" ? "Буруу" : "Хариулаагүй"}</span> : null}</header>
    <p lang="en">{question.prompt}</p>
    <AnswerOptions name={question.id} selected={typeof value === "number" ? String(value) : undefined} disabled={disabled} onSelect={choice => onAnswer?.(Number(choice))}
      correctValue={result ? String(LETTERS.indexOf(result.answer)) : undefined} options={question.options.map((option, at) => ({ value: String(at), content: option }))} />
    {result ? <div className={styles.explain}><p><strong>Зөв хариулт: {result.answer}.</strong> {result.explanation}</p>
      {result.evidence ? <p className={styles.evidence} lang="en"><span className={styles.evidenceMark}>{question.number}</span>“{result.evidence}”</p> : null}</div> : null}
  </article>;
}

/** The daily text or the passage; after the test the evidence for each question is marked with its number. */
function TaskText({ task, marks }: { task: Exclude<PublicTestTask, { type: "words" }>; marks?: Mark[] }) {
  if (task.type === "daily") {
    return <article className={`toefl-text toefl-daily ${styles.text}`} lang="en">
      <p className="eyebrow">{FORMATS[task.format] ?? task.format}</p>
      {task.text.split(/\n{2,}/).map((block, at) => <p key={at}>{marks ? highlight(block, marks) : block}</p>)}
    </article>;
  }
  return <article className={`toefl-text toefl-academic ${styles.text}`} lang="en">
    <h3>{task.title}</h3>
    {task.paragraphs.map((paragraph, at) => <p key={at}><span className="toefl-paragraph-number" aria-label={`Paragraph ${at + 1}`}>{at + 1}</span>{marks ? highlight(paragraph, marks) : paragraph}</p>)}
  </article>;
}

type Mark = { label: number; evidence: string };
const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** Marks every quoted piece of evidence that this block contains; overlapping pieces share one mark. */
function highlight(block: string, marks: Mark[]): ReactNode {
  const spans: { start: number; end: number; labels: number[] }[] = [];
  for (const mark of marks) {
    const pattern = new RegExp(mark.evidence.trim().split(/\s+/).map(word => escape(word).replace(/['’]/g, "['’]").replace(/["“”]/g, "[\"“”]")).join("\\s+"));
    const found = pattern.exec(block);
    if (found) spans.push({ start: found.index, end: found.index + found[0].length, labels: [mark.label] });
  }
  if (!spans.length) return block;
  spans.sort((a, b) => a.start - b.start);
  const merged: typeof spans = [];
  for (const span of spans) {
    const last = merged.at(-1);
    if (last && span.start < last.end) { last.end = Math.max(last.end, span.end); last.labels.push(...span.labels); }
    else merged.push({ ...span, labels: [...span.labels] });
  }
  const out: ReactNode[] = [];
  let at = 0;
  merged.forEach((span, index) => {
    if (span.start > at) out.push(block.slice(at, span.start));
    out.push(<mark key={index} className={styles.mark}><sup>{span.labels.join(", ")}</sup>{block.slice(span.start, span.end)}</mark>);
    at = span.end;
  });
  if (at < block.length) out.push(block.slice(at));
  return out;
}

function Results({ test, state, send, onState, onPractise, note }: {
  test: PublicToeflTest; state: PublicTestState; send: Send; onState: (state: PublicTestState) => void; onPractise: () => void; note: ReactNode;
}) {
  const result = state.result!;
  const route = result.route;
  const extra = state.extra?.result ?? null;
  const [tab, setTab] = useState<TestModule>("router");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const items = useMemo(() => new Map([...result.items, ...(extra?.items ?? [])].map(item => [item.id, item])), [result.items, extra]);
  const tabs: { module: TestModule; label: string; score: string }[] = [
    { module: "router", label: "Module 1", score: `${result.router}/${test.routing.of}` },
    { module: route, label: `Module 2 · ${ROUTE_NAME[route]}`, score: `${result.module2}/15` },
    ...(extra ? [{ module: other(route), label: `Module 2 · ${ROUTE_NAME[other(route)]} (дадлага)`, score: `${extra.correct}/${extra.total}` }] : []),
  ];
  const answers = tab === other(route) ? state.extra?.answers ?? {} : state.answers;
  async function retry() {
    if (!window.confirm("Хариултууд арилж, тест эхнээс нь эхэлнэ. Шилдэг дүн хадгалагдана. Үргэлжлүүлэх үү?")) return;
    setBusy(true); setError("");
    try { onState(await send({ action: "retry", attempts: state.attempts })); window.scrollTo({ top: 0 }); }
    catch (reason) { setError(reason instanceof RequestError ? reason.message : "Тестийг дахин эхлүүлж чадсангүй."); setBusy(false); }
  }
  const time = (seconds: number | null) => seconds === null ? null : clock(seconds);
  return <Shell title={`Test ${String(test.number).padStart(2, "0")} · Үр дүн`} sub={`${result.correct}/${result.total} зөв`}>
    <section className={styles.score} role="status" aria-label="Дүн">
      <div className={styles.scoreBig}><strong>{result.correct}</strong>/{result.total}</div>
      <div className={styles.scoreParts}>
        <span><b>Module 1</b>{result.router}/{test.routing.of}{time(result.seconds.router) ? ` · ${time(result.seconds.router)}` : ""}</span>
        <span><b>Module 2 · {ROUTE_NAME[route]}</b>{result.module2}/15{time(result.seconds.module2) ? ` · ${time(result.seconds.module2)}` : ""}</span>
        <small>{route === "upper" ? `Module 1-д ${test.routing.upper}+ зөв авсан тул Module 2-ын хэцүү (Upper) хувилбар оногдсон.` : `Module 1-д ${test.routing.upper}-ээс цөөн зөв авсан тул Module 2-ын Lower хувилбар оногдсон. Upper-т орохын тулд Module 1-д ${test.routing.upper}+ зөв хэрэгтэй.`}
          {state.attempts > 1 && state.best !== null ? ` Шилдэг дүн: ${state.best}/${result.total}.` : ""}</small>
      </div>
    </section>
    {note}
    {error ? <p className={styles.error} role="alert">{error}</p> : null}
    <div className={styles.actions}>
      {!extra ? <button type="button" className={styles.secondary} onClick={onPractise} disabled={busy} data-practise="">Module 2 · {ROUTE_NAME[other(route)]}-ийг дадлага хийх (15 асуулт, цаггүй)</button> : null}
      <button type="button" className={styles.secondary} onClick={() => void retry()} disabled={busy} aria-busy={busy} data-retry="">Тестийг дахин эхлүүлэх</button>
      <Link className={styles.linkButton} href={LAB} prefetch={false}>Бусад тест</Link>
    </div>
    <nav className={styles.reviewTabs} role="tablist" aria-label="Хариултын тайлбар">
      {tabs.map(item => <button key={item.module} type="button" role="tab" aria-selected={tab === item.module} onClick={() => setTab(item.module)}><span lang="en">{item.label}</span><small>{item.score}</small></button>)}
    </nav>
    <div className={styles.review}>
      {test.modules[tab].map((task, at) => <ReviewTask key={tab + at} task={task} answers={answers} items={items} />)}
    </div>
  </Shell>;
}

function ReviewTask({ task, answers, items }: { task: PublicTestTask; answers: TestAnswers; items: Map<string, TestItemResult> }) {
  const right = task.questions.filter(question => items.get(question.id)?.correct).length;
  const head = <div className={styles.reviewHead}><h3 lang="en">{TASK_NAMES[task.type]}</h3><span>Асуулт {rangeOf(task)} · {right}/{task.questions.length} зөв</span></div>;
  if (task.type === "words") {
    const byId = new Map<string, PublicWordsQuestion>(task.questions.map(question => [question.id, question]));
    return <section className={styles.reviewTask}>
      {head}
      <div className="toefl-words" lang="en"><p>{task.segments.map((part, at) => {
        if (typeof part === "string") return <span key={at}>{part}</span>;
        const question = byId.get(part.q), item = question ? items.get(question.id) : undefined;
        if (!question || !item) return null;
        const typed = typeof answers[question.id] === "string" ? String(answers[question.id]).replace(/\s+/g, "") : "";
        return <span key={at} className={styles.gapResult} data-right={item.correct ? "" : undefined}><sup>{question.number}</sup>{question.prefix}<b>{item.answer.slice(question.prefix.length)}</b>
          {!item.correct ? <s aria-label={typed ? "Таны хариулт" : "Хариулаагүй"}>{typed ? question.prefix + typed : "—"}</s> : null}</span>;
      })}</p></div>
      <ol className={styles.notes}>{task.questions.map(question => {
        const item = items.get(question.id);
        return <li key={question.id} data-right={item?.correct ? "" : undefined}><span className={styles.noteNum}>{question.number}</span><span>{item?.explanation}</span></li>;
      })}</ol>
    </section>;
  }
  const marks = task.questions.flatMap(question => { const item = items.get(question.id); return item?.evidence ? [{ label: question.number, evidence: item.evidence }] : []; });
  return <section className={styles.reviewTask}>
    {head}
    <div className="toefl-split">
      <TaskText task={task} marks={marks} />
      <div className="toefl-questions">
        {task.type === "daily" ? <p className="toefl-instructions" lang="en">{task.heading}</p> : null}
        {task.questions.map(question => <ChoiceItem key={question.id} question={question} value={answers[question.id]} disabled result={items.get(question.id)} />)}
      </div>
    </div>
  </section>;
}
