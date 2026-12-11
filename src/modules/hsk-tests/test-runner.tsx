"use client";
// The HSK Workshop test runner (owner request 2026-12-02): one full 听力 or 阅读 paper of HSK 1 or HSK 2 as the real
// test runs it. With the clock on (exam conditions) a reading paper has its real time and free movement between its
// parts; a listening paper plays each recording once, by itself, and only moves forward (every item is read twice
// inside its recording, as on the real one). With the clock off the recordings can be replayed and every page visited
// in any order. After the end the server's marking opens: the score per part, every answer with its Mongolian
// explanation, the scripts with pinyin and the recordings to hear again. Only types come from `tests.ts`: the test
// data, its key and its scripts never reach this bundle (scripts arrive in a reply once the test is marked). The
// frame is the JLPT Workshop tests' (`jlpt-tests/test-runner.tsx`, the TOEFL Lab tests' styles); the question styles
// are the HSK mocks' (`exams/hsk/hsk.css`).
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ChineseText, HskImage } from "@/modules/exams/hsk/view";
import "@/modules/exams/hsk/hsk.css";
import frame from "@/modules/reading-lab/toefl-test.module.css";
import player from "@/modules/toefl-listening/test.module.css";
import { Icon } from "@/modules/workspace/icons";
import { LockedBar, QuestionPlayer } from "@/components/audio-player";
import { pausedEarly } from "@/components/audio-player-view";
import type { Choice, GroupType, HskTestState, PublicHskTest, PublicQuestion, PublicSet, ScriptLine, TestAnswers, TestItemResult } from "./tests";
import styles from "./test.module.css";

const GROUP_NOTE: Record<GroupType, string> = {
  "word-picture": "Үг ба зураг", "sentence-picture": "Өгүүлбэр ба зураг", "question-reply": "Асуултад хариулах", "dialogue-picture": "Яриа ба зураг",
  "dialogue-question": "Яриа ба асуулт", "statement-question": "Өгүүлбэр ба асуулт", "sentence-picture-bank": "Өгүүлбэр ба зураг", "question-answer": "Асуулт ба хариулт", gap: "Хоосон зай нөхөх",
  "sentence-match": "Өгүүлбэр холбох", "text-question": "Текст ба асуулт",
};
const PAPER = {
  reading: { zh: "阅读", lab: "/labs/reading/hsk#tests", back: "Унших дасгал" },
  listening: { zh: "听力", lab: "/labs/listening/hsk", back: "Сонсох дасгал" },
} as const;
const clock = (seconds: number) => `${Math.floor(Math.max(0, seconds) / 60)}:${String(Math.floor(Math.max(0, seconds) % 60)).padStart(2, "0")}`;
const minutes = (seconds: number) => { const whole = Math.floor(seconds / 60), rest = seconds % 60; return rest ? `${whole} мин ${rest} сек` : `${whole} минут`; };
const pad = (number: number) => String(number).padStart(2, "0");
const rangeOf = (questions: PublicQuestion[]) => {
  const first = questions[0]?.number ?? 0, last = questions.at(-1)?.number ?? first;
  return first === last ? `${first}` : `${first}–${last}`;
};

type Group = PublicHskTest["groups"][number];
/** One screen: a reading part with all its questions, or one recording (a question, or a picture-bank part). */
type Page = { group: Group; sets: PublicSet[]; questions: PublicQuestion[] };
function pagesOf(test: PublicHskTest): Page[] {
  const pages: Page[] = [];
  for (const group of test.groups) {
    if (test.skill === "listening") for (const set of group.sets) pages.push({ group, sets: [set], questions: set.questions });
    else pages.push({ group, sets: group.sets, questions: group.sets.flatMap(set => set.questions) });
  }
  return pages;
}
const groupQuestions = (group: Group) => group.sets.flatMap(set => set.questions);

class RequestError extends Error {}
/** The test changed in another tab or device since this page read it. */
class StaleError extends RequestError {}
type SaveStatus = "saved" | "saving" | "failed" | "stale";
type View = { state: HskTestState; review: Record<string, ScriptLine[]> };
type Send = (body: Record<string, unknown>) => Promise<View>;

/** `serverNow` is the server's clock when it read `initial`: the timer runs on server time (the start time is server time). */
export function HskTestRunner({ test, initial, serverNow }: { test: PublicHskTest; initial: View; serverNow: number }) {
  const [view, setView] = useState(initial);
  // Server time minus device time; every reply updates it, so a device clock that is minutes off does not end the test early.
  const [offset, setOffset] = useState(() => serverNow - Date.now());
  const [stale, setStale] = useState(false);
  const api = `/api/labs/hsk-tests/${test.id}`;
  const { state } = view;

  const send = useCallback<Send>(async body => {
    let response: Response;
    try {
      response = await fetch(api, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: AbortSignal.timeout(30_000) });
    } catch {
      throw new RequestError("Холболт тасарлаа. Интернэтээ шалгаад дахин оролдоно уу.");
    }
    const data: { state?: HskTestState; review?: Record<string, ScriptLine[]>; now?: unknown; error?: unknown } = await response.json().catch(() => ({}));
    if (response.status === 409) { setStale(true); throw new StaleError(typeof data.error === "string" ? data.error : "Хуудсаа дахин ачаална уу."); }
    if (response.status === 401) throw new RequestError("Нэвтрэх хугацаа дууссан. Дахин нэвтэрнэ үү.");
    if (!response.ok || !data.state) throw new RequestError(typeof data.error === "string" ? data.error : "Түр алдаа гарлаа. Дахин оролдоно уу.");
    if (typeof data.now === "number" && Number.isFinite(data.now)) setOffset(data.now - Date.now());
    return { state: data.state, review: data.review ?? {} };
  }, [api]);

  const staleNote = stale ? <p className={frame.warn} role="alert">Энэ тест өөр цонх эсвэл төхөөрөмж дээр өөрчлөгдсөн байна. <button type="button" className={frame.linkButton} onClick={() => window.location.reload()}>Хуудсаа дахин ачаалах</button></p> : null;

  if (state.stage === "ready") return <Intro test={test} state={state} send={send} onView={setView} note={staleNote} />;
  if (state.stage === "running") return <Paper key={state.attempts} test={test} state={state} offset={offset} send={send} onView={setView} note={staleNote} />;
  return <Results test={test} view={view} send={send} onView={setView} note={staleNote} />;
}

const titleOf = (test: PublicHskTest) => `HSK ${test.level} ${PAPER[test.skill].zh} · Test ${pad(test.number)}`;

function Shell({ test, children, title, sub, tools }: { test: PublicHskTest; children: ReactNode; title: string; sub: string; tools?: ReactNode }) {
  const paper = PAPER[test.skill];
  return <div className={`wsp-page ${frame.page}`}>
    <header className={frame.bar}>
      <Link className={frame.back} href={paper.lab} prefetch={false}><Icon name="back" size={18} /><span>{paper.back}</span></Link>
      <div className={frame.barTitle}><strong>{title}</strong><small>{sub}</small></div>
      {tools ? <div className={frame.barTools}>{tools}</div> : null}
    </header>
    {children}
  </div>;
}

function Intro({ test, state, send, onView, note }: { test: PublicHskTest; state: HskTestState; send: Send; onView: (view: View) => void; note: ReactNode }) {
  const [timed, setTimed] = useState(state.timed);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const total = test.groups.reduce((sum, group) => sum + groupQuestions(group).length, 0);
  const listening = test.skill === "listening";
  async function start() {
    setBusy(true); setError("");
    try { onView(await send({ action: "start", timed, attempts: state.attempts })); }
    catch (reason) { setError(reason instanceof RequestError ? reason.message : "Тестийг эхлүүлж чадсангүй."); setBusy(false); }
  }
  return <Shell test={test} title={titleOf(test)} sub={`${total} асуулт · ${Math.round(test.seconds / 60)} минут`}>
    <section className={frame.intro} aria-labelledby="ht-intro">
      <p className={frame.kicker}>HSK {test.level} · <span lang="zh-CN">{PAPER[test.skill].zh}</span></p>
      <h1 id="ht-intro">Test {pad(test.number)}</h1>
      <p className={frame.summary}>{test.summary}</p>
      <ol className={frame.plan}>
        {test.groups.map(group => <li key={group.number}><strong><span lang="zh-CN">{group.title}</span> · {rangeOf(groupQuestions(group))}</strong>
          <span>{groupQuestions(group).length} асуулт</span><small>{GROUP_NOTE[group.type]}</small></li>)}
      </ol>
      <ul className={frame.rules}>
        {listening ? <>
          <li>Чихэвчээ зүүж, дууны түвшнээ шалгана уу. Бичлэг автоматаар эхэлнэ; жинхэнэ шалгалтын адил үг, өгүүлбэр, яриа бүрийг бичлэг дотроо хоёр удаа уншина.</li>
          <li>Зурагтай хэсэгт нэг бичлэгт таван яриа дараалан сонсогдоно. «Яриа ба асуулт» хэсгийн асуулт бичигдээгүй: бичлэгээс сонсоно.</li>
        </> : <>
          <li>Жинхэнэ шалгалтын адил хэсэг хооронд чөлөөтэй шилжиж, хариултаа өөрчилж болно.</li>
          <li>A–F сонголттой хэсэгт сонголт бүр нэг л асуултад таарна, нэг нь илүү үлдэнэ.</li>
        </>}
        <li>Pinyin-ийг дээд талын товчоор нууж болно. Хариулт тань бүртгэлд хадгалагдана; дууссаны дараа асуулт бүрийн тайлбар{listening ? ", бичлэгийн текст" : ""} нээгдэнэ. Тест AI ашиглахгүй.</li>
      </ul>
      <label className={frame.toggle}><input type="checkbox" checked={timed} onChange={event => setTimed(event.currentTarget.checked)} disabled={busy} />
        <span>{listening ? <>Шалгалтын горим: цагтай ({minutes(test.seconds)}), бичлэг бүр <strong>нэг л удаа</strong> тоглоно, өмнөх асуулт руу буцахгүй. Унтраавал цаггүй: бичлэгийг дахин сонсож, асуулт хооронд чөлөөтэй шилжинэ.</>
          : <>Шалгалтын горим: <strong>{minutes(test.seconds)}</strong>-ын цагтай, цаг дуусахад автоматаар илгээнэ. Унтраавал цаггүй.</>}</span></label>
      {state.best !== null ? <p className={frame.muted}>Өмнөх шилдэг дүн: <strong>{state.best}/{total}</strong></p> : null}
      {note}
      {error ? <p className={frame.error} role="alert">{error}</p> : null}
      <div className={frame.actions}>
        <button type="button" className={frame.primary} onClick={() => void start()} disabled={busy} aria-busy={busy} data-start="">{busy ? "Эхлүүлж байна…" : "Тест эхлүүлэх"}</button>
        <Link className={frame.secondary} href={PAPER[test.skill].lab} prefetch={false}>Буцах</Link>
      </div>
    </section>
  </Shell>;
}

/** Saves the answers 0.6 s after a change, retrying a failed save; the submit carries the answers itself. */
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
    /** Before the submit: nothing more is saved, and the save in flight lands first. */
    async close() { closed = true; next = null; window.clearTimeout(timer); await running; },
    reopen() { closed = false; },
  };
}

/** Where this browser was in the test: the page reached and the recordings already heard to the end (exam conditions play each once). */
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

function PinyinToggle({ on, onChange }: { on: boolean; onChange: (on: boolean) => void }) {
  return <button type="button" className={styles.pinyin} aria-pressed={on} onClick={() => onChange(!on)} data-pinyin="">Pinyin {on ? "✓" : "—"}</button>;
}

function Paper({ test, state, offset, send, onView, note }: { test: PublicHskTest; state: HskTestState; offset: number; send: Send; onView: (view: View) => void; note: ReactNode }) {
  const pages = useMemo(() => pagesOf(test), [test]);
  const ids = useMemo(() => pages.flatMap(page => page.questions.map(question => question.id)), [pages]);
  const listening = test.skill === "listening";
  const [answers, setAnswers] = useState<TestAnswers>(state.answers);
  const [readings, setReadings] = useState(true);
  const timed = state.timed && state.startedAt !== null;
  // Exam conditions for listening: each recording once, forward only.
  const strict = listening && timed;
  const placeKey = `hsk-test:${test.id}:${state.attempts}`;
  // Read after mount (the server's HTML cannot know this browser's place), so no recording starts on the wrong page.
  const [place, setPlace] = useState<Place | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("saved");
  const [now, setNow] = useState<number | null>(null);
  const left = timed && now !== null ? test.seconds - Math.floor((now - state.startedAt!) / 1000) : null;
  const [saver] = useState(() => createSaver(list => send({ action: "save", answers: list, attempts: state.attempts }), setSaveStatus));
  const submitted = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const nav = useRef<HTMLElement>(null);
  const answered = ids.filter(id => answers[id] !== undefined).length;

  useEffect(() => {
    const id = window.setTimeout(() => {
      const unanswered = pages.findIndex(page => page.questions.some(question => answers[question.id] === undefined));
      setPlace(readPlace(placeKey, pages.length, strict ? (unanswered < 0 ? pages.length - 1 : unanswered) : 0));
    }, 0);
    return () => window.clearTimeout(id);
    // Once per test page: later answers must not move the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [placeKey]);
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
    const missing = ids.length - ids.filter(id => answers[id] !== undefined).length;
    if (!auto && !window.confirm(missing > 0 ? `${missing} асуултад хариулаагүй байна. Тестийг дуусгах уу?` : "Тестийг дуусгаж, хариултаа шалгуулах уу?")) return;
    submitted.current = true;
    setBusy(true); setError("");
    await saver.close();
    try {
      onView(await send({ action: "finish", answers, attempts: state.attempts }));
      try { window.localStorage.removeItem(placeKey); } catch { /* nothing kept */ }
      window.scrollTo({ top: 0 });
    } catch (reason) {
      submitted.current = false;
      saver.reopen();
      setError(reason instanceof RequestError ? reason.message : "Хариултыг илгээж чадсангүй. Дахин оролдоно уу.");
      setBusy(false);
    }
  }, [answers, ids, onView, placeKey, saver, send, state.attempts]);

  // The clock ran out: the test is sent as it is, as the real test collects the sheet.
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
    if (!place || at < 0 || at >= pages.length) return;
    move({ ...place, page: at });
    window.scrollTo({ top: 0 });
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      nav.current?.querySelector("[aria-current]")?.scrollIntoView({ block: "nearest", inline: "nearest" });
    });
  }

  const tools = <>
    {saveStatus === "failed" ? <span className={frame.saveNote} role="status">Хадгалагдсангүй…</span> : saveStatus === "saving" ? <span className={frame.saveNote}>Хадгалж байна…</span> : null}
    <PinyinToggle on={readings} onChange={setReadings} />
    {timed ? <span className={frame.timer} role="timer" aria-label="Үлдсэн хугацаа" data-low={left !== null && left <= (listening ? 60 : 300) ? "" : undefined}><Icon name="clock" size={16} />{left === null ? "–:––" : clock(left)}</span>
      : <span className={frame.timeOff}>Цаггүй</span>}
  </>;
  const at = place?.page ?? 0;
  const page = pages[at];
  const clip = page.sets[0].clip;
  const heard = clip ? place?.heard.includes(clip) ?? false : true;
  const last = at === pages.length - 1;
  return <Shell test={test} title={titleOf(test)} sub={`${answered}/${ids.length} хариулсан`} tools={tools}>
    {note}
    {error ? <p className={frame.error} role="alert">{error}</p> : null}
    {strict ? <p className={player.progress} role="status">Асуулт {rangeOf(page.questions)} / {ids.length}</p>
      : <nav ref={nav} className={`${frame.tasks} ${listening ? styles.manyTasks : ""}`} aria-label="Хуудсууд">
        {pages.map((item, index) => {
          const done = item.questions.filter(question => answers[question.id] !== undefined).length;
          return <button key={item.sets[0].id} type="button" aria-current={index === at ? "step" : undefined} onClick={() => go(index)} data-complete={done === item.questions.length ? "" : undefined}>
            <span lang="zh-CN">{item.group.title}</span><small>{rangeOf(item.questions)} · {done}/{item.questions.length}</small>
          </button>;
        })}
      </nav>}
    <section className={`hsk-work ${styles.work}`} aria-label={titleOf(test)}>
      <GroupHead group={page.group} readings={readings} heading={heading} />
      {!place ? <p className={frame.muted} role="status">Ачаалж байна…</p> : <>
        {clip ? strict ? <OncePlayer key={clip} src={clipUrl(test.id, clip)} seconds={page.sets[0].seconds ?? 0} heard={heard} onHeard={() => move({ page: at, heard: [...place.heard.filter(item => item !== clip), clip] })}
          startAt={place.playing?.clip === clip ? place.playing.at : 0} onProgress={time => writePlace(placeKey, { ...place, playing: { clip, at: time } })} />
          : <QuestionPlayer key={clip} className={player.audio} src={clipUrl(test.id, clip)} seconds={page.sets[0].seconds} /> : null}
        {page.sets.map(set => <div key={set.id} className={styles.set}>
          {set.bank ? <Bank bank={set.bank} readings={readings} /> : null}
          <div className={styles.items} data-type={page.group.type}>{set.questions.map(question => <QuestionItem key={question.id} question={question} type={page.group.type} listening={listening}
            value={answers[question.id]} disabled={busy} readings={readings} onAnswer={value => answer(question.id, value)} />)}</div>
        </div>)}
        <div className={frame.next}>
          {strict ? <span /> : <button type="button" className={frame.secondary} disabled={at === 0 || busy} onClick={() => go(at - 1)}>← Өмнөх</button>}
          <span>{at + 1} / {pages.length}</span>
          {!last ? <button type="button" className={frame.primary} disabled={busy || (strict && !heard)} onClick={() => go(at + 1)} data-next="">Дараах →</button>
            : <button type="button" className={frame.primary} disabled={busy || (strict && !heard)} aria-busy={busy} onClick={() => void submit(false)} data-submit="">{busy ? "Илгээж байна…" : "Тестийг дуусгах"}</button>}
        </div>
        {strict && !last ? <p className={frame.muted}>«Дараах» дарсны дараа энэ асуулт руу буцахгүй.</p> : null}
        {!strict && !last ? <p className={frame.muted}><button type="button" className={frame.linkButton} disabled={busy} onClick={() => void submit(false)} data-submit-early="">Тестийг одоо дуусгах</button></p> : null}
      </>}
    </section>
  </Shell>;
}

function GroupHead({ group, readings, heading }: { group: Group; readings: boolean; heading?: React.Ref<HTMLHeadingElement> }) {
  return <div className={styles.head}>
    <p className="eyebrow"><span lang="zh-CN">{group.title}</span> · {rangeOf(groupQuestions(group))}</p>
    <h2 ref={heading} tabIndex={-1}>{GROUP_NOTE[group.type]}</h2>
    <p className={styles.task}><ChineseText line={group.task} readings={readings} /><span>{group.note}</span></p>
  </div>;
}

const clipUrl = (id: string, clip: string) => `/api/labs/hsk-tests/${id}/audio?clip=${encodeURIComponent(clip)}`;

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
  if (heard) return <p className={player.heard} role="status"><Icon name="check" size={16} />Бичлэг дууссан. Хариултаа сонгоод үргэлжлүүлнэ үү.</p>;
  const length = Math.max(1, seconds);
  return <div className={phase === "failed" || phase === "blocked" ? player.player : player.audio} data-phase={phase}>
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
      onPlay={() => setPhase(current => current === "blocked" ? "playing" : current)} aria-label="Бичлэг" />
    {phase === "failed" ? <div className={player.playerRow} role="alert"><span>Бичлэгийг ачаалж чадсангүй.</span>
      <button type="button" className={frame.secondary} onClick={() => { setPhase("loading"); setAt(0); setTries(tries + 1); }}>Дахин оролдох</button>
      {tries > 0 ? <button type="button" className={frame.linkButton} onClick={() => done.current()}>Бичлэггүйгээр үргэлжлүүлэх</button> : null}</div>
      : phase === "blocked" ? <div className={player.playerRow}><span>{at > 0.5 ? "Бичлэг түр зогслоо." : "Бичлэг нэг удаа тоглоно."}</span><button type="button" className={frame.primary} onClick={() => void play()} data-play="">{at > 0.5 ? "Үргэлжлүүлэх" : "Бичлэгийг эхлүүлэх"}</button></div>
        : <LockedBar at={at} length={length} note={phase === "playing" ? "Сонсож байна…" : "Бичлэгийг ачаалж байна…"} live={phase === "playing"} />}
  </div>;
}

const lineOf = (choice: Choice) => ({ text: choice.text ?? "", pinyin: choice.pinyin ?? "" });
const pictureOf = (choice: Choice) => ({ src: choice.src ?? "", alt: choice.alt ?? "" });

/** A part's six pictures, or its six answers, words or sentences, labelled A–F. */
function Bank({ bank, readings }: { bank: Choice[]; readings: boolean }) {
  if (bank[0]?.src !== undefined) return <div className={`hsk-picture-grid ${styles.pictures}`} role="group" aria-label="Зургууд">{bank.map(entry => <HskImage key={entry.label} picture={pictureOf(entry)} label={entry.label} />)}</div>;
  return <ol className="hsk-bank" aria-label="Сонголтууд">{bank.map(entry => <li key={entry.label}><span className="hsk-option-label">{entry.label}</span><ChineseText line={lineOf(entry)} readings={readings} /></li>)}</ol>;
}

function Script({ lines, readings }: { lines: ScriptLine[]; readings: boolean }) {
  return <div className={`${player.lines} ${styles.lines}`}>{lines.map((line, at) => <p key={at}>{line.speaker ? <b lang="zh-CN">{line.speaker}：</b> : null}<ChineseText line={line} readings={readings} /></p>)}</div>;
}

function QuestionItem({ question, type, listening, value, disabled, readings, onAnswer, result }: {
  question: PublicQuestion; type: GroupType; listening: boolean; value: number | undefined; disabled: boolean; readings: boolean; onAnswer?: (value: number) => void; result?: TestItemResult;
}) {
  const choices = question.choices;
  const variant = choices ? choices[0]?.src !== undefined ? "pictures" : "choices" : "letters";
  return <article className={`hsk-item ${styles.item}`} id={"ht-" + question.id} data-answered={value !== undefined ? "" : undefined} data-result={result ? result.correct ? "right" : "wrong" : undefined}>
    <header><strong>{question.number}</strong>{result ? <span className={frame.verdict} data-right={result.correct ? "" : undefined}>{result.correct ? "Зөв" : value !== undefined ? "Буруу" : "Хариулаагүй"}</span> : null}</header>
    <div className="hsk-question" data-part={type === "text-question" ? "RQ" : undefined} data-variant={variant}>
      {question.line ? <p className="hsk-line"><ChineseText line={question.line} readings={readings} /></p> : null}
      {question.statement ? <p className="hsk-line hsk-statement"><span aria-hidden="true">★</span><ChineseText line={question.statement} readings={readings} /></p> : null}
      {listening && (type === "dialogue-question" || type === "statement-question" || type === "question-reply") && !result ? <p className={styles.heardOnly}>Асуултыг бичлэгээс сонсоно уу.</p> : null}
      <fieldset className={`hsk-options hsk-options-${variant} ${styles.options}`} disabled={disabled}><legend className="sr-only">{question.number} · хариулт сонгох</legend>
        {question.options.map((label, at) => {
          const choice = choices?.[at];
          return <label key={label} data-selected={value === at ? "" : undefined} data-outcome={result ? at === result.answer ? "correct" : value === at ? "wrong" : undefined : undefined}>
            <input type="radio" name={"ht-" + question.id} checked={value === at} onChange={() => onAnswer?.(at)} />
            {choice?.src !== undefined ? <><span className="sr-only">{label}</span><HskImage picture={pictureOf(choice)} label={label} inline /></>
              : choice ? <><span className="hsk-option-label">{label}</span><ChineseText line={lineOf(choice)} readings={readings} /></>
                : <span className="hsk-option-label">{label}</span>}
          </label>;
        })}
      </fieldset>
    </div>
    {result ? <div className={frame.explain}><p><strong>Зөв хариулт: {question.options[result.answer] ?? ""}.</strong> {result.explanation}</p></div> : null}
  </article>;
}

function Results({ test, view, send, onView, note }: { test: PublicHskTest; view: View; send: Send; onView: (view: View) => void; note: ReactNode }) {
  const { state, review } = view;
  const result = state.result!;
  const [tab, setTab] = useState(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [readings, setReadings] = useState(true);
  const items = useMemo(() => new Map(result.items.map(item => [item.id, item])), [result.items]);
  const group = test.groups.find(item => item.number === tab) ?? test.groups[0];
  const scoreOf = (number: number) => result.groups.find(item => item.number === number);
  const listening = test.skill === "listening";
  async function retry() {
    if (!window.confirm("Хариултууд арилж, тест эхнээс нь эхэлнэ. Шилдэг дүн хадгалагдана. Үргэлжлүүлэх үү?")) return;
    setBusy(true); setError("");
    try { onView(await send({ action: "retry", attempts: state.attempts })); window.scrollTo({ top: 0 }); }
    catch (reason) { setError(reason instanceof RequestError ? reason.message : "Тестийг дахин эхлүүлж чадсангүй."); setBusy(false); }
  }
  const percent = Math.round(result.correct / result.total * 100);
  return <Shell test={test} title={`${titleOf(test)} · Үр дүн`} sub={`${result.correct}/${result.total} зөв`} tools={<PinyinToggle on={readings} onChange={setReadings} />}>
    <section className={frame.score} role="status" aria-label="Дүн">
      <div className={frame.scoreBig}><strong>{result.correct}</strong>/{result.total}</div>
      <div className={frame.scoreParts}>
        {test.groups.map(item => { const score = scoreOf(item.number); return <span key={item.number}><b>{rangeOf(groupQuestions(item))}</b>{score ? `${score.correct}/${score.total}` : "–"}</span>; })}
        <small>{percent}% зөв{result.seconds !== null ? ` · ${clock(result.seconds)} зарцуулсан` : " · цаггүй"}. Энэ бол түүхий оноо: жинхэнэ HSK-ийн онооны систем рүү хөрвүүлээгүй.
          {state.attempts > 1 && state.best !== null ? ` Шилдэг дүн: ${state.best}/${result.total}.` : ""}</small>
      </div>
    </section>
    {note}
    {error ? <p className={frame.error} role="alert">{error}</p> : null}
    <div className={frame.actions}>
      <button type="button" className={frame.secondary} onClick={() => void retry()} disabled={busy} aria-busy={busy} data-retry="">Тестийг дахин эхлүүлэх</button>
      <Link className={frame.linkButton} href={PAPER[test.skill].lab} prefetch={false}>Бусад тест</Link>
    </div>
    <nav className={frame.reviewTabs} role="tablist" aria-label="Хариултын тайлбар">
      {test.groups.map(item => { const score = scoreOf(item.number); return <button key={item.number} type="button" role="tab" aria-selected={group.number === item.number} onClick={() => setTab(item.number)}>
        <span><span lang="zh-CN">{item.title}</span> · {rangeOf(groupQuestions(item))}</span><small>{score ? `${score.correct}/${score.total}` : ""}</small></button>; })}
    </nav>
    <div className={`hsk-work ${styles.work} ${frame.review}`}>
      <GroupHead group={group} readings={readings} />
      {group.sets.map(set => {
        const lines = set.clip ? review[set.clip] ?? [] : [];
        return <section key={set.id} className={`${frame.reviewTask} ${styles.reviewSet}`} data-set={set.id}>
          {set.clip ? <div className={styles.script}>
            <QuestionPlayer className={player.audio} src={clipUrl(test.id, set.clip)} preload="none" seconds={set.seconds} />
            {lines.length ? <Script lines={lines} readings={readings} /> : null}
          </div> : null}
          {set.bank ? <Bank bank={set.bank} readings={readings} /> : null}
          <div className={styles.items} data-type={group.type}>{set.questions.map(question => <QuestionItem key={question.id} question={question} type={group.type} listening={listening}
            value={state.answers[question.id]} disabled readings={readings} result={items.get(question.id)} />)}</div>
        </section>;
      })}
    </div>
  </Shell>;
}
