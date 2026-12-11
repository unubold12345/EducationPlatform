"use client";
// The TOEFL Listening Lab test runner (owner request 2026-12-01): one full TOEFL iBT Listening section as the real
// test runs it. Module 1, then Module 2 Upper or Lower chosen on the server from the Module 1 answers, each on its own
// clock. With the clock on (exam conditions) every recording plays once, a set's questions open when its recording
// ends and there is no way back; with the clock off the recordings can be replayed and the tasks visited in any order.
// After Module 2 the server's marking opens: the score per module, every answer with its Mongolian explanation, the
// scripts with the evidence marked, the recordings to hear again, and the other Module 2 as untimed practice. Only
// types come from `tests.ts`: the test data, its key and its scripts never reach this bundle (scripts arrive in a
// reply once their module is marked). The frame's styles are the Reading Lab tests' (`toefl-test.module.css`).
import Link from "next/link";
import { LockedBar, QuestionPlayer } from "@/components/audio-player";
import { pausedEarly } from "@/components/audio-player-view";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AnswerOptions } from "@/modules/exams/session-tools";
import "@/modules/exams/toefl/toefl.css";
import frame from "@/modules/reading-lab/toefl-test.module.css";
import { Icon } from "@/modules/workspace/icons";
import type { PublicListeningTest, PublicQuestion, PublicTask, PublicTestState, ScriptLine, TaskReview, TaskType, TestAnswers, TestItemResult, TestModule, TestRoute } from "./tests";
import styles from "./test.module.css";
import { KEY_HEADER, KEY_REVISION } from "@/modules/workshops/rekey-state";

const LAB = "/labs/toefl-listening";
const TASK_NAMES: Record<TaskType, string> = { response: "Listen and Choose a Response", conversation: "Listen to a Conversation", announcement: "Listen to an Announcement", talk: "Listen to an Academic Talk" };
const SHORT_NAMES: Record<TaskType, string> = { response: "Response", conversation: "Conversation", announcement: "Announcement", talk: "Academic talk" };
const ROUTE_NAME: Record<TestRoute, string> = { upper: "Upper", lower: "Lower" };
const LETTERS = "ABCD";
const other = (route: TestRoute): TestRoute => route === "upper" ? "lower" : "upper";
const clock = (seconds: number) => `${Math.floor(Math.max(0, seconds) / 60)}:${String(Math.floor(Math.max(0, seconds) % 60)).padStart(2, "0")}`;
const minutes = (seconds: number) => { const whole = Math.floor(seconds / 60), rest = seconds % 60; return rest ? `${whole} мин ${rest} сек` : `${whole} минут`; };
const idsOf = (tasks: PublicTask[]) => tasks.flatMap(task => task.questions.map(question => question.id));
const pick = (answers: TestAnswers, ids: readonly string[]) => Object.fromEntries(Object.entries(answers).filter(([id]) => ids.includes(id)));
const rangeOf = (task: PublicTask) => {
  const first = task.questions[0]?.number ?? 0, last = task.questions.at(-1)?.number ?? first;
  return first === last ? `${first}` : `${first}–${last}`;
};
const pad = (number: number) => String(number).padStart(2, "0");

class RequestError extends Error {}
/** The test changed in another tab or device since this page read it. */
class StaleError extends RequestError {}
type Part = "router" | "module2" | "extra";
type SaveStatus = "saved" | "saving" | "failed" | "stale";
type View = { state: PublicTestState; review: Record<string, TaskReview> };
type Send = (body: Record<string, unknown>) => Promise<View>;

/** `serverNow` is the server's clock when it read `initial`: timers run on server time (start times are server time). */
export function ListeningTestRunner({ test, initial, serverNow }: { test: PublicListeningTest; initial: View; serverNow: number }) {
  const [view, setView] = useState(initial);
  // Server time minus device time; every reply updates it, so a device clock that is minutes off does not end a module early.
  const [offset, setOffset] = useState(() => serverNow - Date.now());
  const [practising, setPractising] = useState(false);
  const [stale, setStale] = useState(false);
  const api = `/api/labs/toefl-listening/tests/${test.id}`;
  const { state } = view;

  const send = useCallback<Send>(async body => {
    let response: Response;
    try {
      response = await fetch(api, { method: "PATCH", headers: { "Content-Type": "application/json", [KEY_HEADER]: String(KEY_REVISION) }, body: JSON.stringify(body), signal: AbortSignal.timeout(30_000) });
    } catch {
      throw new RequestError("Холболт тасарлаа. Интернэтээ шалгаад дахин оролдоно уу.");
    }
    const data: { state?: PublicTestState; review?: Record<string, TaskReview>; now?: unknown; error?: unknown } = await response.json().catch(() => ({}));
    if (response.status === 409) { setStale(true); throw new StaleError(typeof data.error === "string" ? data.error : "Хуудсаа дахин ачаална уу."); }
    if (response.status === 401) throw new RequestError("Нэвтрэх хугацаа дууссан. Дахин нэвтэрнэ үү.");
    if (!response.ok || !data.state) throw new RequestError(typeof data.error === "string" ? data.error : "Түр алдаа гарлаа. Дахин оролдоно уу.");
    if (typeof data.now === "number" && Number.isFinite(data.now)) setOffset(data.now - Date.now());
    return { state: data.state, review: data.review ?? {} };
  }, [api]);

  const staleNote = stale ? <p className={frame.warn} role="alert">Энэ тест өөр цонх эсвэл төхөөрөмж дээр өөрчлөгдсөн байна. <button type="button" className={frame.linkButton} onClick={() => window.location.reload()}>Хуудсаа дахин ачаалах</button></p> : null;

  if (state.stage === "ready") return <Intro test={test} state={state} send={send} onView={setView} note={staleNote} />;
  if (state.stage === "router" || state.stage === "module2") {
    const section: TestModule = state.stage === "router" ? "router" : state.route ?? "lower";
    return <ModuleRunner key={state.stage + state.attempts} test={test} part={state.stage} section={section} state={state} offset={offset} send={send} onView={setView} note={staleNote} />;
  }
  if (practising && state.route && !state.extra?.result) {
    return <ModuleRunner key={"extra" + state.attempts} test={test} part="extra" section={other(state.route)} state={state} offset={offset} send={send}
      onView={next => { setView(next); if (next.state.extra?.result) setPractising(false); }} onLeave={() => setPractising(false)} note={staleNote} />;
  }
  return <Results test={test} view={view} send={send} onView={setView} onPractise={() => setPractising(true)} note={staleNote} />;
}

function Shell({ children, title, sub, tools }: { children: ReactNode; title: string; sub: string; tools?: ReactNode }) {
  return <div className={`wsp-page ${frame.page}`}>
    <header className={frame.bar}>
      <Link className={frame.back} href={LAB} prefetch={false}><Icon name="back" size={18} /><span>TOEFL сонсгол</span></Link>
      <div className={frame.barTitle}><strong lang="en">{title}</strong><small>{sub}</small></div>
      {tools ? <div className={frame.barTools}>{tools}</div> : null}
    </header>
    {children}
  </div>;
}

function Intro({ test, state, send, onView, note }: { test: PublicListeningTest; state: PublicTestState; send: Send; onView: (view: View) => void; note: ReactNode }) {
  const [timed, setTimed] = useState(state.timed);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const count = (type: TaskType) => test.modules.router.filter(task => task.type === type).length;
  const total = test.routing.of + 15;
  async function start() {
    setBusy(true); setError("");
    try { onView(await send({ action: "start", timed, attempts: state.attempts })); }
    catch (reason) { setError(reason instanceof RequestError ? reason.message : "Тестийг эхлүүлж чадсангүй."); setBusy(false); }
  }
  return <Shell title={`TOEFL Listening · Test ${pad(test.number)}`} sub={`${total} асуулт · ${Math.round((test.seconds.router + test.seconds.upper) / 60)} орчим минут`}>
    <section className={frame.intro} aria-labelledby="tl-intro">
      <p className={frame.kicker}>TOEFL iBT · Listening</p>
      <h1 id="tl-intro" lang="en">Listening Test {pad(test.number)}</h1>
      <p className={frame.summary}>{test.summary}</p>
      <ol className={frame.plan}>
        <li><strong>Module 1</strong><span>{test.routing.of} асуулт · {minutes(test.seconds.router)}</span>
          <small lang="en">Choose a Response ×{count("response")} · Conversation ×{count("conversation")} · Announcement ×{count("announcement")} · Academic Talk ×{count("talk")}</small></li>
        <li><strong>Module 2</strong><span>15 асуулт · Upper {minutes(test.seconds.upper)} / Lower {minutes(test.seconds.lower)}</span>
          <small>Module 1-д {test.routing.upper}+ зөв бол Upper (хэцүү: 2 лекцтэй), эс бөгөөс Lower. Жинхэнэ шалгалтын адил аль нь болохыг дуусах хүртэл хэлэхгүй.</small></li>
      </ol>
      <ul className={frame.rules}>
        <li>Чихэвчээ зүүж, дууны түвшнээ шалгана уу. Бичлэг автоматаар эхэлнэ.</li>
        <li>Choose a Response: нэг өгүүлбэр сонсоод хамгийн тохирох хариуг сонгоно. Өгүүлбэр дэлгэцэд гарахгүй.</li>
        <li>Харилцан яриа, зарлал, лекцийн асуултууд бичлэг дууссаны дараа нээгдэнэ.</li>
        <li>Хариулт тань бүртгэлд хадгалагдана. Тест AI ашиглахгүй.</li>
      </ul>
      <label className={frame.toggle}><input type="checkbox" checked={timed} onChange={event => setTimed(event.currentTarget.checked)} disabled={busy} />
        <span>Шалгалтын горим: цагтай, бичлэг бүр <strong>нэг л удаа</strong> тоглоно, өмнөх асуулт руу буцахгүй. Унтраавал цаггүй: бичлэгийг дахин сонсож, даалгавар хооронд чөлөөтэй шилжинэ.</span></label>
      {state.best !== null ? <p className={frame.muted}>Өмнөх шилдэг дүн: <strong>{state.best}/{total}</strong></p> : null}
      {note}
      {error ? <p className={frame.error} role="alert">{error}</p> : null}
      <div className={frame.actions}>
        <button type="button" className={frame.primary} onClick={() => void start()} disabled={busy} aria-busy={busy} data-start="">{busy ? "Эхлүүлж байна…" : "Тест эхлүүлэх"}</button>
        <Link className={frame.secondary} href={LAB} prefetch={false}>Буцах</Link>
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

/** Where this browser was in a module: the page reached and the recordings already heard to the end (exam conditions play each once). */
type Place = { page: number; heard: string[]; playing?: { clip: string; at: number } };
function readPlace(key: string, pages: number, fallback: number): Place {
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(key) ?? "null");
    if (value && typeof value === "object") {
      const { page, heard, playing } = value as { page?: unknown; heard?: unknown; playing?: { clip?: unknown; at?: unknown } };
      return {
        page: typeof page === "number" && Number.isInteger(page) && page >= 0 && page < pages ? page : fallback,
        heard: Array.isArray(heard) ? heard.filter((clip): clip is string => typeof clip === "string").slice(0, 64) : [],
        // A recording left part way (a reload) carries on from there instead of playing again from the start.
        ...(playing && typeof playing.clip === "string" && typeof playing.at === "number" && playing.at > 0 ? { playing: { clip: playing.clip, at: playing.at } } : {}),
      };
    }
  } catch { /* storage is unavailable: start from the answers */ }
  return { page: fallback, heard: [] };
}
function writePlace(key: string, place: Place) {
  try { window.localStorage.setItem(key, JSON.stringify(place)); } catch { /* nothing to keep */ }
}

function ModuleRunner({ test, part, section, state, offset, send, onView, onLeave, note }: {
  test: PublicListeningTest; part: Part; section: TestModule; state: PublicTestState; offset: number; send: Send; onView: (view: View) => void; onLeave?: () => void; note: ReactNode;
}) {
  const tasks = test.modules[section];
  const ids = useMemo(() => idsOf(tasks), [tasks]);
  const [answers, setAnswers] = useState<TestAnswers>(() => pick(part === "extra" ? state.extra?.answers ?? {} : state.answers, ids));
  // Exam conditions: the clock runs, each recording plays once and the pages only go forward.
  const strict = part !== "extra" && state.timed && state.startedAt !== null;
  const placeKey = `toefl-listening:${test.id}:${state.attempts}:${part}`;
  // Read after mount (the server's HTML cannot know this browser's place), so no recording starts on the wrong page.
  const [place, setPlace] = useState<Place | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("saved");
  const [now, setNow] = useState<number | null>(null);
  const seconds = test.seconds[section];
  const left = strict && now !== null ? seconds - Math.floor((now - state.startedAt!) / 1000) : null;
  const [saver] = useState(() => createSaver(list => send({ action: "save", part, answers: list, attempts: state.attempts }), setSaveStatus));
  const submitted = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const taskNav = useRef<HTMLElement>(null);
  const answered = ids.filter(id => answers[id] !== undefined).length;
  const label = part === "router" ? "Module 1" : part === "module2" ? "Module 2" : `Module 2 · ${ROUTE_NAME[section as TestRoute]} (дадлага)`;

  useEffect(() => {
    const id = window.setTimeout(() => {
      const unanswered = tasks.findIndex(task => task.questions.some(question => answers[question.id] === undefined));
      setPlace(readPlace(placeKey, tasks.length, unanswered < 0 ? tasks.length - 1 : unanswered));
    }, 0);
    return () => window.clearTimeout(id);
    // Once per module page: later answers must not move the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [placeKey]);
  useEffect(() => {
    if (!strict) return;
    const tick = () => setNow(Date.now() + offset);
    const first = window.setTimeout(tick, 0), id = window.setInterval(tick, 1000);
    return () => { window.clearTimeout(first); window.clearInterval(id); };
  }, [strict, offset]);
  useEffect(() => {
    const leave = () => { void saver.flush(); };
    addEventListener("pagehide", leave);
    // Leaving by the back link unmounts the paper before the 0.6 s save; the tab lives on, so the save goes now.
    return () => { removeEventListener("pagehide", leave); void saver.flush(); };
  }, [saver]);

  const submit = useCallback(async (auto: boolean) => {
    if (submitted.current) return;
    const missing = ids.length - ids.filter(id => answers[id] !== undefined).length;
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
      onView(await send({ action, answers, attempts: state.attempts }));
      try { window.localStorage.removeItem(placeKey); } catch { /* nothing kept */ }
      window.scrollTo({ top: 0 });
    } catch (reason) {
      submitted.current = false;
      saver.reopen();
      setError(reason instanceof RequestError ? reason.message : "Хариултыг илгээж чадсангүй. Дахин оролдоно уу.");
      setBusy(false);
    }
  }, [answers, ids, label, onView, part, placeKey, saver, send, state.attempts]);

  // The clock ran out: the module is sent as it is, as the real test does.
  useEffect(() => { if (left !== null && left <= 0 && !submitted.current && !busy) void submit(true); }, [left, busy, submit]);

  function answer(id: string, value: number) {
    if (busy) return;
    const list = { ...answers, [id]: value };
    setAnswers(list);
    saver.queue(list);
  }
  function move(next: Place) {
    setPlace(next);
    writePlace(placeKey, next);
  }
  function go(at: number) {
    if (!place || at < 0 || at >= tasks.length) return;
    move({ ...place, page: at });
    window.scrollTo({ top: 0 });
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      taskNav.current?.querySelector("[aria-current]")?.scrollIntoView({ block: "nearest", inline: "nearest" });
    });
  }

  const tools = <>
    {saveStatus === "failed" ? <span className={frame.saveNote} role="status">Хадгалагдсангүй…</span> : saveStatus === "saving" ? <span className={frame.saveNote}>Хадгалж байна…</span> : null}
    {strict ? <span className={frame.timer} role="timer" aria-label="Үлдсэн хугацаа" data-low={left !== null && left <= 60 ? "" : undefined}><Icon name="clock" size={16} />{left === null ? "–:––" : clock(left)}</span>
      : <span className={frame.timeOff}>{part === "extra" ? "Цаггүй дадлага" : "Цаггүй"}</span>}
  </>;
  const page = place?.page ?? 0;
  const task = tasks[page];
  const heard = place?.heard.includes(task.clip) ?? false;
  const last = page === tasks.length - 1;
  const submitLabel = busy ? "Илгээж байна…" : part === "router" ? "Module 1-ийг дуусгах" : part === "module2" ? "Тестийг дуусгах" : "Шалгах";
  return <Shell title={`Test ${pad(test.number)} · ${label}`} sub={`${answered}/${ids.length} хариулсан`} tools={tools}>
    {part === "module2" ? <p className={frame.notice} role="status">Module 1 дууслаа. Энэ бол Module 2: {ids.length} асуулт{strict ? `, ${minutes(seconds)}` : ""}.</p> : null}
    {note}
    {error ? <p className={frame.error} role="alert">{error}</p> : null}
    {strict ? <p className={styles.progress} role="status">Бичлэг {page + 1} / {tasks.length} · асуулт {rangeOf(task)} / {tasks.at(-1)?.questions.at(-1)?.number}</p>
      : <nav ref={taskNav} className={frame.tasks} aria-label="Даалгаврууд">
        {tasks.map((item, at) => {
          const done = item.questions.filter(question => answers[question.id] !== undefined).length;
          return <button key={item.clip} type="button" aria-current={at === page ? "step" : undefined} onClick={() => go(at)} data-complete={done === item.questions.length ? "" : undefined}>
            <span lang="en">{SHORT_NAMES[item.type]}</span><small>{rangeOf(item)} · {done}/{item.questions.length}</small>
          </button>;
        })}
      </nav>}
    <section className={`toefl-work ${styles.work}`} aria-label="TOEFL Listening">
      <h2 ref={heading} tabIndex={-1} lang="en">{TASK_NAMES[task.type]}</h2>
      <p className="toefl-instructions" lang="en">{task.type === "response" ? "Listen to the sentence. Then choose the best response." : task.setting}</p>
      {!place ? <p className={frame.muted} role="status">Ачаалж байна…</p> : <>
        {strict ? <OncePlayer key={task.clip} src={clipUrl(test.id, task.clip)} seconds={task.seconds} heard={heard} onHeard={() => move({ page, heard: [...place.heard.filter(clip => clip !== task.clip), task.clip] })}
          startAt={place.playing?.clip === task.clip ? place.playing.at : 0} onProgress={time => writePlace(placeKey, { ...place, playing: { clip: task.clip, at: time } })} />
          : <QuestionPlayer key={task.clip} className={styles.audio} src={clipUrl(test.id, task.clip)} seconds={task.seconds} label="Recording" />}
        {task.type === "response" || !strict || heard
          ? <div className={styles.questions}>{task.questions.map(question => <QuestionItem key={question.id} question={question} value={answers[question.id]} disabled={busy} onAnswer={value => answer(question.id, value)} />)}</div>
          : <p className={styles.wait}>Асуултууд бичлэг дууссаны дараа нээгдэнэ. Тэмдэглэл хөтөлж болно.</p>}
        <div className={frame.next}>
          {strict ? <span /> : <button type="button" className={frame.secondary} disabled={page === 0 || busy} onClick={() => go(page - 1)}>← Өмнөх</button>}
          <span>{page + 1} / {tasks.length}</span>
          {!last ? <button type="button" className={frame.primary} disabled={busy || (strict && !heard)} onClick={() => go(page + 1)} data-next="">Дараах →</button>
            : <button type="button" className={frame.primary} disabled={busy || (strict && !heard)} aria-busy={busy} onClick={() => void submit(false)} data-submit={part}>{submitLabel}</button>}
        </div>
        {strict && !last ? <p className={frame.muted}>«Дараах» дарсны дараа энэ асуулт руу буцахгүй.</p> : null}
      </>}
      {part === "extra" && onLeave ? <p className={frame.muted}><button type="button" className={frame.linkButton} onClick={() => { void saver.flush(); onLeave(); }}>← Үр дүн рүү буцах</button></p> : null}
    </section>
  </Shell>;
}

const clipUrl = (id: string, clip: string) => `/api/labs/toefl-listening/tests/${id}/audio?clip=${encodeURIComponent(clip)}`;

/**
 * A recording under exam conditions: it starts by itself, cannot be paused, moved or played again, and reports when
 * it has been heard to the end. A browser that blocks the automatic start (a reloaded page) shows a button; a
 * recording that cannot be loaded may be tried again, and after a second failure skipped, so nobody is left stuck.
 */
function OncePlayer({ src, seconds, heard, onHeard, startAt = 0, onProgress }: { src: string; seconds: number; heard: boolean; onHeard: () => void; startAt?: number; onProgress?: (at: number) => void }) {
  const audio = useRef<HTMLAudioElement>(null);
  const done = useRef(onHeard);
  const [phase, setPhase] = useState<"loading" | "playing" | "blocked" | "failed">("loading");
  const [at, setAt] = useState(0);
  const [tries, setTries] = useState(0);
  const saved = useRef(startAt);
  useEffect(() => { done.current = onHeard; }, [onHeard]);
  async function play() {
    const element = audio.current;
    if (!element) return;
    try { await element.play(); setPhase("playing"); } catch { setPhase(current => current === "failed" ? current : "blocked"); }
  }
  if (heard) return <p className={styles.heard} role="status"><Icon name="check" size={16} />Бичлэг дууссан.</p>;
  const length = Math.max(1, seconds);
  return <div className={phase === "failed" || phase === "blocked" ? styles.player : styles.audio} data-phase={phase}>
    <audio key={tries} ref={audio} src={tries ? `${src}&try=${tries}` : src} preload="auto" onCanPlay={event => {
      if (phase !== "loading") return;
      // Carry on where a reload left the recording, so it is never heard twice.
      const element = event.currentTarget;
      if (startAt > 0 && element.currentTime < startAt && startAt < (element.duration || Infinity) - 0.5) element.currentTime = startAt;
      void play();
    }}
      onTimeUpdate={event => { const time = event.currentTarget.currentTime; setAt(time); if (time - saved.current >= 2) { saved.current = time; onProgress?.(time); } }} onEnded={() => done.current()} onError={() => setPhase("failed")}
      // Paused from outside the page (a media key, a headset button): the button below carries on from where it stopped.
      onPause={event => { if (event.currentTarget === audio.current && pausedEarly(event.currentTarget)) setPhase(current => current === "playing" ? "blocked" : current); }}
      onPlay={() => setPhase(current => current === "blocked" ? "playing" : current)} aria-label="Recording" />
    {phase === "failed" ? <div className={styles.playerRow} role="alert"><span>Бичлэгийг ачаалж чадсангүй.</span>
      <button type="button" className={frame.secondary} onClick={() => { setPhase("loading"); setAt(0); setTries(tries + 1); }}>Дахин оролдох</button>
      {tries > 0 ? <button type="button" className={frame.linkButton} onClick={() => done.current()}>Бичлэггүйгээр үргэлжлүүлэх</button> : null}</div>
      : phase === "blocked" ? <div className={styles.playerRow}><span>{at > 0.5 ? "Бичлэг түр зогслоо." : "Бичлэг нэг удаа тоглоно."}</span><button type="button" className={frame.primary} onClick={() => void play()} data-play="">{at > 0.5 ? "Үргэлжлүүлэх" : "Бичлэгийг эхлүүлэх"}</button></div>
        : <LockedBar at={at} length={length} note={phase === "playing" ? "Сонсож байна…" : "Бичлэгийг ачаалж байна…"} live={phase === "playing"} />}
  </div>;
}

function QuestionItem({ question, value, disabled, onAnswer, result }: { question: PublicQuestion; value: number | undefined; disabled: boolean; onAnswer?: (value: number) => void; result?: TestItemResult }) {
  return <article className="toefl-question" id={"tq-" + question.id} data-result={result ? result.correct ? "right" : "wrong" : undefined}>
    <header><strong>{question.number}</strong>{result ? <span className={frame.verdict} data-right={result.correct ? "" : undefined}>{result.correct ? "Зөв" : value !== undefined ? "Буруу" : "Хариулаагүй"}</span> : null}</header>
    {question.prompt ? <p lang="en">{question.prompt}</p> : null}
    <AnswerOptions name={question.id} selected={value !== undefined ? String(value) : undefined} disabled={disabled} onSelect={choice => onAnswer?.(Number(choice))}
      correctValue={result ? String(LETTERS.indexOf(result.answer)) : undefined} options={question.options.map((option, at) => ({ value: String(at), content: option }))} />
    {result ? <div className={frame.explain}><p><strong>Зөв хариулт: {result.answer}.</strong> {result.explanation}</p></div> : null}
  </article>;
}

type Mark = { label: number; evidence: string };
const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** Marks every quoted piece of evidence that this line contains; overlapping pieces share one mark. */
function highlight(line: string, marks: Mark[]): ReactNode {
  const spans: { start: number; end: number; labels: number[] }[] = [];
  for (const mark of marks) {
    const pattern = new RegExp(mark.evidence.trim().split(/\s+/).map(word => escape(word).replace(/['’]/g, "['’]")).join("\\s+"));
    const found = pattern.exec(line);
    if (found) spans.push({ start: found.index, end: found.index + found[0].length, labels: [mark.label] });
  }
  if (!spans.length) return line;
  spans.sort((a, b) => a.start - b.start);
  const merged: typeof spans = [];
  for (const span of spans) {
    const previous = merged.at(-1);
    if (previous && span.start < previous.end) { previous.end = Math.max(previous.end, span.end); previous.labels.push(...span.labels); }
    else merged.push({ ...span, labels: [...span.labels] });
  }
  const out: ReactNode[] = [];
  let at = 0;
  merged.forEach((span, index) => {
    if (span.start > at) out.push(line.slice(at, span.start));
    out.push(<mark key={index} className={frame.mark}><sup>{span.labels.join(", ")}</sup>{line.slice(span.start, span.end)}</mark>);
    at = span.end;
  });
  if (at < line.length) out.push(line.slice(at));
  return out;
}

function Results({ test, view, send, onView, onPractise, note }: {
  test: PublicListeningTest; view: View; send: Send; onView: (view: View) => void; onPractise: () => void; note: ReactNode;
}) {
  const { state, review } = view;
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
  const shown = tabs.some(item => item.module === tab) ? tab : "router";
  const answers = shown === other(route) ? state.extra?.answers ?? {} : state.answers;
  async function retry() {
    if (!window.confirm("Хариултууд арилж, тест эхнээс нь эхэлнэ. Шилдэг дүн хадгалагдана. Үргэлжлүүлэх үү?")) return;
    setBusy(true); setError("");
    try { onView(await send({ action: "retry", attempts: state.attempts })); window.scrollTo({ top: 0 }); }
    catch (reason) { setError(reason instanceof RequestError ? reason.message : "Тестийг дахин эхлүүлж чадсангүй."); setBusy(false); }
  }
  const time = (seconds: number | null) => seconds === null ? null : clock(seconds);
  return <Shell title={`Test ${pad(test.number)} · Үр дүн`} sub={`${result.correct}/${result.total} зөв`}>
    <section className={frame.score} role="status" aria-label="Дүн">
      <div className={frame.scoreBig}><strong>{result.correct}</strong>/{result.total}</div>
      <div className={frame.scoreParts}>
        <span><b>Module 1</b>{result.router}/{test.routing.of}{time(result.seconds.router) ? ` · ${time(result.seconds.router)}` : ""}</span>
        <span><b>Module 2 · {ROUTE_NAME[route]}</b>{result.module2}/15{time(result.seconds.module2) ? ` · ${time(result.seconds.module2)}` : ""}</span>
        <small>{route === "upper" ? `Module 1-д ${test.routing.upper}+ зөв авсан тул Module 2-ын хэцүү (Upper) хувилбар оногдсон.` : `Module 1-д ${test.routing.upper}-ээс цөөн зөв авсан тул Module 2-ын Lower хувилбар оногдсон. Upper-т орохын тулд Module 1-д ${test.routing.upper}+ зөв хэрэгтэй.`}
          {state.attempts > 1 && state.best !== null ? ` Шилдэг дүн: ${state.best}/${result.total}.` : ""}</small>
      </div>
    </section>
    {note}
    {error ? <p className={frame.error} role="alert">{error}</p> : null}
    <div className={frame.actions}>
      {!extra ? <button type="button" className={frame.secondary} onClick={onPractise} disabled={busy} data-practise="">Module 2 · {ROUTE_NAME[other(route)]}-ийг дадлага хийх (15 асуулт, цаггүй)</button> : null}
      <button type="button" className={frame.secondary} onClick={() => void retry()} disabled={busy} aria-busy={busy} data-retry="">Тестийг дахин эхлүүлэх</button>
      <Link className={frame.linkButton} href={LAB} prefetch={false}>Бусад тест</Link>
    </div>
    <nav className={frame.reviewTabs} role="tablist" aria-label="Хариултын тайлбар">
      {tabs.map(item => <button key={item.module} type="button" role="tab" aria-selected={shown === item.module} onClick={() => setTab(item.module)}><span lang="en">{item.label}</span><small>{item.score}</small></button>)}
    </nav>
    <div className={frame.review}>
      {test.modules[shown].map(task => <ReviewTask key={shown + task.clip} testId={test.id} task={task} review={review[task.clip]} answers={answers} items={items} />)}
    </div>
  </Shell>;
}

function ReviewTask({ testId, task, review, answers, items }: { testId: string; task: PublicTask; review: TaskReview | undefined; answers: TestAnswers; items: Map<string, TestItemResult> }) {
  const right = task.questions.filter(question => items.get(question.id)?.correct).length;
  const marks = task.questions.flatMap(question => { const item = items.get(question.id); return item?.evidence ? [{ label: question.number, evidence: item.evidence }] : []; });
  const lines: ScriptLine[] = review?.transcript ?? [];
  return <section className={frame.reviewTask} data-task={task.clip}>
    <div className={frame.reviewHead}><h3 lang="en">{SHORT_NAMES[task.type]}{review?.title ? `: ${review.title}` : ""}</h3><span>Асуулт {rangeOf(task)} · {right}/{task.questions.length} зөв</span></div>
    <div className={task.type === "response" ? styles.reviewResponse : "toefl-split"}>
      <div className={styles.script}>
        <QuestionPlayer className={styles.audio} src={clipUrl(testId, task.clip)} preload="none" seconds={task.seconds} label="Recording" />
        {task.setting ? <p className={styles.setting} lang="en">{task.setting}</p> : null}
        <div className={styles.lines} lang="en">
          {lines.map((line, at) => <p key={at}>{line.speaker ? <b>{line.speaker}: </b> : null}{highlight(line.text, marks)}</p>)}
        </div>
      </div>
      <div className="toefl-questions">
        {task.questions.map(question => <QuestionItem key={question.id} question={question} value={answers[question.id]} disabled result={items.get(question.id)} />)}
      </div>
    </div>
  </section>;
}
