"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  TOPIK_CRITERION_LABEL, TOPIK_GAPS, TOPIK_LIMITS, TOPIK_STUDIO_TASKS, TOPIK_STUDIO_TASK_IDS, findTopikPrompt, isGapTask, topikAnswerLength, topikCharCount, topikFixOpen, topikFreeTitle, topikGapAnswers, topikInputError, validTopikInput,
  topikGapDrafts, topikInstruction, topikPrompts, topikReviewDay, withTopikGap, type SavedTopikReview, type TopikAction, type TopikFix, type TopikFixKind, type TopikPrompt, type TopikReviewSummary, type TopikStudioTask,
} from "./contracts";
import { blankTopikDraft, getServerTopikStudio, getTopikStudio, subscribeTopikStudio, updateTopikStudio, type TopikDraft } from "./progress";
import { TopikChartView, TopikPrint } from "@/modules/exams/topik/view";
import { KoreanText } from "@/modules/exams/topik/text";
import { CreditCost, useCredits } from "@/modules/credits/client";
import { ProcessingOverlay } from "@/modules/workspace/processing";
import w from "@/modules/writing-lab/writing.module.css";
import x from "@/modules/writing-lab/expert.module.css";
import s from "./studio.module.css";

// TOPIK Writing Studio (owner request 2026-12-08: the Workshop's TOPIK writing "like IELTS and TOEFL, reviewed by AI"). The
// Essay Studio's layout and styles with the TOPIK paper's print: tabs 51–54, a bank prompt, the answer (two gap lines or a
// manuscript-counted text), the quick check in the sidebar and the full review below, scored on the TOPIK marking.

const KIND_LABEL: Record<TopikFixKind, string> = { grammar: "Дүрэм", spelling: "Үсэг", spacing: "Зай", vocabulary: "Үг", style: "Хэв маяг" };
const NOTE: Record<TopikStudioTask, string> = { free: "Өөрийн сэдэв", "51": "Практик бичвэр", "52": "Тайлбар бичвэр", "53": "График", "54": "Эссэ" };
const clock = (seconds: number) => `${seconds < 0 ? "+" : ""}${Math.floor(Math.abs(seconds) / 60)}:${String(Math.floor(Math.abs(seconds) % 60)).padStart(2, "0")}`;
// Replaces the first occurrence without String.replace, whose "$" patterns would corrupt the answer.
function replaceOnce(text: string, original: string, better: string) { const at = text.indexOf(original); return at < 0 ? text : text.slice(0, at) + better + text.slice(at + original.length); }

/** A soft countdown from the task's suggested minutes (TOPIK Ⅱ gives 50 minutes for all four); free writing counts up. */
function Timer({ minutes }: { minutes: number }) {
  const [state, setState] = useState<{ elapsed: number; since: number | null }>({ elapsed: 0, since: null });
  const [now, setNow] = useState(0);
  useEffect(() => { if (state.since === null) return; const id = window.setInterval(() => setNow(Date.now()), 500); return () => window.clearInterval(id); }, [state.since]);
  const elapsed = state.elapsed + (state.since === null ? 0 : Math.max(0, now - state.since) / 1000), shown = minutes ? minutes * 60 - elapsed : elapsed;
  const toggle = () => { const t = Date.now(); setNow(t); setState(c => c.since === null ? { ...c, since: t } : { elapsed: c.elapsed + (t - c.since) / 1000, since: null }); };
  return <div className={w.timer} data-over={minutes > 0 && shown < 0 ? "" : undefined}>
    <button type="button" onClick={toggle} aria-label={state.since === null ? "Цаг эхлүүлэх" : "Цаг зогсоох"}>{state.since === null ? "▶" : "❚❚"}</button>
    <span aria-live="off">{clock(shown)}</span>
    {elapsed > 0 && <button type="button" onClick={() => setState({ elapsed: 0, since: null })} aria-label="Цаг шинэчлэх">↺</button>}
  </div>;
}

/** The task as the paper prints it: the instruction, then the text, the charts and notes, or the essay question. */
function TaskPrint({ prompt }: { prompt: TopikPrompt }) {
  const item = prompt.topik;
  return <div className={s.print}>
    <p className="topik-instruction"><span className="topik-range">※ [{prompt.task}]</span> <span lang="ko">{topikInstruction(prompt)}</span></p>
    {isGapTask(prompt.task) ? <TopikPrint item={item} /> : null}
    {item.charts?.length ? <div className="topik-chart-row">{item.charts.map((chart, i) => <TopikChartView key={i} chart={chart} />)}</div> : null}
    {item.notes?.length ? <ul className="topik-notes" lang="ko">{item.notes.map(note => <li key={note}><KoreanText text={note} inline /></li>)}</ul> : null}
    {item.prompt ? <div className="topik-passage topik-essay-task"><KoreanText text={item.prompt} />{item.bullets?.length ? <ul lang="ko">{item.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul> : null}</div> : null}
  </div>;
}

export function TopikWritingStudio({ initial }: { initial: TopikReviewSummary[] }) {
  const studio = useSyncExternalStore(subscribeTopikStudio, getTopikStudio, getServerTopikStudio);
  const task = studio.task, info = TOPIK_STUDIO_TASKS[task], gaps = isGapTask(task), free = task === "free";
  const draft = studio.drafts[task] ?? blankTopikDraft(task);
  const prompt = draft.promptId ? findTopikPrompt(draft.promptId) : undefined;
  const { apply: applyCredits } = useCredits();
  const [busy, setBusy] = useState<TopikAction | null>(null);
  const [error, setError] = useState("");
  const [past, setPast] = useState(initial);
  const [opened, setOpened] = useState<SavedTopikReview | null>(null);
  const [opening, setOpening] = useState<string | null>(null);
  const reportRef = useRef<HTMLElement>(null);
  // The inputs show the gaps as typed; counting and checks use the trimmed answers.
  const chars = topikAnswerLength(draft.answer), typed = topikGapDrafts(draft.answer), written = topikGapAnswers(draft.answer);
  const filled = TOPIK_GAPS.filter(gap => written[gap]).length;
  const range = "chars" in info ? info.chars : null;
  const stale = !!draft.fixes && draft.checked !== draft.answer;
  const fixes = (draft.fixes ?? []).map((fix, index) => ({ fix, index, done: !topikFixOpen(draft.answer, fix, draft.applied), skipped: draft.dismissed.includes(fix.original) }));
  const open = fixes.filter(item => !item.done && !item.skipped);

  const edit = (change: Partial<TopikDraft>) => updateTopikStudio(c => ({ ...c, drafts: { ...c.drafts, [task]: { ...(c.drafts[task] ?? blankTopikDraft(task)), ...change } } }));
  const setGap = (gap: string, value: string) => edit({ answer: withTopikGap(draft.answer, gap, value) });
  const switchTask = (next: TopikStudioTask) => { if (busy) return; setError(""); updateTopikStudio(c => ({ ...c, task: next })); };
  const choose = (id: string) => {
    if (id === draft.promptId) return;
    if (draft.answer.replace(/[㉠㉡\s]/g, "") && !window.confirm("Сэдэв солиход одоогийн хариулт арилна. Үргэлжлүүлэх үү?")) return;
    setError(""); edit(blankTopikDraft(task, id));
  };
  const shuffle = () => { const pool = topikPrompts.filter(p => p.task === task && p.id !== draft.promptId); choose(pool[Math.floor(Math.random() * pool.length)].id); };
  const restart = () => { if (!window.confirm("Хариултаа устгаад шинээр эхлэх үү?")) return; setError(""); edit({ ...blankTopikDraft(task, draft.promptId), topic: draft.topic }); };
  const apply = (fix: TopikFix) => { if (topikFixOpen(draft.answer, fix, draft.applied)) edit({ answer: replaceOnce(draft.answer, fix.original, fix.better), applied: [...draft.applied, fix.original] }); };
  const applyAll = () => {
    let answer = draft.answer; const applied = [...draft.applied];
    for (const { fix } of open) if (topikFixOpen(answer, fix, applied)) { answer = replaceOnce(answer, fix.original, fix.better); applied.push(fix.original); }
    edit({ answer, applied });
  };
  const showReport = () => requestAnimationFrame(() => reportRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));

  async function run(action: TopikAction) {
    if (busy) return;
    const answer = draft.answer;
    // The server's own rule, so the page never sends what the server refuses (and says why in the same words).
    const body = { action, task, promptId: free ? null : draft.promptId, topic: free ? draft.topic : "", answer, language: studio.language };
    if (!validTopikInput(body)) { setError(topikInputError(body)); return; }
    setBusy(action); setError("");
    try {
      const response = await fetch("/api/labs/topik-writing", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body), signal: AbortSignal.timeout(235_000) });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) { setError(typeof data.error === "string" ? data.error : "Түр алдаа гарлаа. Дахин оролдоно уу."); return; }
      applyCredits(data);
      if (action === "check") {
        updateTopikStudio(c => ({ ...c, drafts: { ...c.drafts, [task]: { ...(c.drafts[task] ?? blankTopikDraft(task)), fixes: data.fixes ?? [], checked: answer, dismissed: [], applied: [] } } }));
        return;
      }
      const saved: SavedTopikReview | null = data.review ?? null;
      if (!saved) { setError("Түр алдаа гарлаа. Дахин оролдоно уу."); return; }
      setOpened(saved);
      setPast(current => [saved, ...current.filter(item => item.id !== saved.id)].slice(0, TOPIK_LIMITS.history));
      showReport();
    } catch (reason) {
      setError(reason instanceof Error && reason.name === "TimeoutError" ? "Хугацаа хэтэрлээ. Доорх хадгалсан үнэлгээнүүдийг шалгаад дахин оролдоно уу." : "Сүлжээний алдаа гарлаа. Хариулт тань хадгалагдсан хэвээр байна.");
    } finally { setBusy(null); }
  }

  async function openPast(id: string) {
    if (opened?.id === id) { setOpened(null); return; }
    setOpening(id); setError("");
    try {
      const response = await fetch("/api/labs/topik-writing/" + id, { cache: "no-store" });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.review) { setError(typeof data.error === "string" ? data.error : "Үнэлгээг нээж чадсангүй."); return; }
      setOpened(data.review); showReport();
    } catch { setError("Сүлжээний алдаа гарлаа."); }
    finally { setOpening(null); }
  }

  // A review's corrections apply to the draft only while the draft answers the same prompt (free writing: the same topic).
  const applies = opened && opened.task === task && (free ? opened.title === topikFreeTitle(draft.topic) : opened.promptId === draft.promptId);

  return <div className={`${w.root} ${s.root}`}>
    <header className={w.top}>
      <div><h2 className={s.title}>Бичих студи</h2><p className={s.lead}>Шинэ даалгавар бичээд AI-аар TOPIK-ийн шалгуураар үнэлүүлнэ: алдааны засвар, оноо, жишиг хариулт.</p></div>
      <div className={w.tasks} role="tablist" aria-label="Даалгавар">
        {TOPIK_STUDIO_TASK_IDS.map(key => <button key={key} type="button" role="tab" aria-selected={task === key} disabled={!!busy} onClick={() => switchTask(key)}>{TOPIK_STUDIO_TASKS[key].label}<small>{NOTE[key]}</small></button>)}
      </div>
    </header>

    <section className={w.prompt} aria-label="Даалгавар">
      <div className={w.promptMeta}>
        {prompt && <span className={w.theme}>{prompt.theme}</span>}
        <span>{free ? "Тэмдэгтийн хязгааргүй · 54-ийн шалгуур" : range ? `${range[0]}–${range[1]} тэмдэгт` : "2 хоосон зай"} · {info.max} оноо{info.minutes ? ` · ${info.minutes} минут` : ""}</span>
        {prompt && <div className={`${w.promptTools} ${s.tools}`}>
          <select aria-label="Сэдэв сонгох" value={prompt.id} disabled={!!busy} onChange={event => choose(event.target.value)}>{topikPrompts.filter(p => p.task === task).map((p, i) => <option key={p.id} value={p.id}>{String(i + 1).padStart(2, "0")} · {p.theme}</option>)}</select>
          <button type="button" className={w.ghost} disabled={!!busy} onClick={shuffle}>↻ Өөр сэдэв</button>
        </div>}
      </div>
      {prompt ? <TaskPrint prompt={prompt} />
        : <input className={w.topic} value={draft.topic} maxLength={TOPIK_LIMITS.topic} disabled={!!busy} onChange={event => edit({ topic: event.target.value })}
          placeholder="Юуны тухай бичих вэ? Жишээ нь: 나의 꿈, 내가 좋아하는 계절" aria-label="Өөрийн сэдэв" />}
    </section>

    <div className={w.main}>
      <section className={gaps ? `${w.paper} ${s.gapPaper}` : w.paper} aria-label="Хариулт">
        <div className={w.paperBar}>
          <span className={s.paperTitle}>{gaps ? "㉠, ㉡-д орох өгүүлбэр" : "Хариулт · 원고지-ийн тоолол"}</span>
          <div className={w.barTools}><Timer key={task} minutes={info.minutes} /></div>
        </div>
        {gaps ? <div className={s.gaps}>{TOPIK_GAPS.map(gap => <label key={gap} className={s.gap}>
          <span lang="ko">{gap}</span>
          <input type="text" lang="ko" maxLength={TOPIK_LIMITS.gap} value={typed[gap]} disabled={busy === "review"} onChange={event => setGap(gap, event.target.value)} aria-label={`${gap}-д орох өгүүлбэр`} spellCheck={false} />
        </label>)}<p className={s.hint}>Хоосон зай бүрт нэг өгүүлбэр. Бичвэрийн өгүүлбэрийн төгсгөлтэй (-습니다, -아요, -다) нийцүүлнэ.</p></div>
          : <textarea className={`${w.editor} ${s.editor}`} lang="ko" maxLength={TOPIK_LIMITS.answer} value={draft.answer} disabled={!!busy} onChange={event => edit({ answer: event.target.value })}
            placeholder={free ? "자신이 정한 주제로 자유롭게 쓰십시오. 나는 …에 대해 이야기하고 싶다. …" : task === "53" ? "조사 기관에서 …을/를 대상으로 …에 대해 조사하였다. 그 결과 …" : "최근 … 이처럼 …에 대한 의견이 엇갈리고 있다. …"} aria-label="Хариултаа бичих" spellCheck={false}
            onKeyDown={event => { if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) { event.preventDefault(); void run("review"); } }} />}
        <footer className={w.meter}>
          <div className={w.count}>
            {range ? <><span className={w.bar} aria-hidden="true"><i style={{ transform: `scaleX(${Math.min(1, chars / range[0])})` }} data-done={chars >= range[0] ? "" : undefined} /></span>
              <span className={s.chars} data-state={chars === 0 ? "empty" : chars < range[0] ? "short" : chars > range[1] ? "long" : "ok"}><strong>{chars}</strong> / {range[0]}–{range[1]} тэмдэгт (зай орно)</span></>
              : gaps ? <span><strong>{filled}</strong> / 2 хариулт</span> : <span className={s.chars}><strong>{chars}</strong> тэмдэгт (зай орно)</span>}
            {draft.answer.replace(/[㉠㉡\s]/g, "") && <button type="button" className={w.link} onClick={restart} disabled={!!busy}>Шинээр эхлэх</button>}
          </div>
          <div className={w.actions}>
            {!gaps && <button type="button" className={w.secondary} disabled={!!busy} onClick={() => void run("check")}>{busy === "check" ? "Шалгаж байна…" : "Дүрэм шалгах"} <CreditCost action="writing-grammar" compact /></button>}
            <button type="button" className={w.primary} disabled={!!busy} onClick={() => void run("review")} title="Ctrl + Enter">{busy === "review" ? "Үнэлж байна…" : "Бүрэн үнэлгээ"} <CreditCost action={gaps ? "writing-grammar" : "writing-review"} compact /></button>
          </div>
        </footer>
      </section>

      <aside className={w.coach} aria-label="AI туслах" aria-busy={!!busy}>
        <div className={w.coachHead}>
          <span className={w.spark} aria-hidden="true">✦</span>
          <div><h2>AI туслах</h2><p>{busy === "check" ? "Дүрэм, зай, хэв маяг шалгаж байна" : stale ? "Хариулт өөрчлөгдсөн · дахин шалгаж болно" : draft.fixes ? "Сүүлийн шалгалтын үр дүн" : gaps ? "Бичээд «Бүрэн үнэлгээ» дарна" : "Бичиж дуусаад шалгуулаарай"}</p></div>
          <select className={w.language} aria-label="Тайлбарын хэл" value={studio.language} onChange={event => updateTopikStudio(c => ({ ...c, language: event.target.value === "en" ? "en" : "mn" }))}><option value="mn">MN</option><option value="en">EN</option></select>
        </div>
        {error && <p className={w.error} role="alert">{error}</p>}
        <div className={w.coachBody} aria-live="polite">
          {busy === "check" ? <div className={w.skeleton}><i /><i /><i /><i /></div>
            : !draft.fixes || gaps ? <div className={w.empty}><ol>
              <li><b>01</b><span><strong>{free ? "Сэдвээ сонго" : "Даалгавраа унш"}</strong>{free ? "Юуны тухай бичихээ дээр бич: сэдэв нь үнэлгээний агуулгын шалгуур болно." : gaps ? "Хоосон зайн өмнө, хойно юу байгааг харна." : task === "53" ? "Тоо, чиг хандлага, шалтгаан, төлөв бүрийг тэмдэглэ." : "Гурван асуулт бүрт дарааллаар нь хариулна."}</span></li>
              <li><b>02</b><span><strong>Бич</strong>{gaps ? "Бичвэрийн хэв маягаар нэг өгүүлбэр." : free ? "Эссэд -다 хэлбэр, захидал, өдрийн тэмдэглэлд -요 ч болно; 300-аас дээш тэмдэгт." : `-다 хэлбэрээр, ${range?.[0]}–${range?.[1]} тэмдэгт.`}</span></li>
              <li><b>03</b><span><strong>Шалгуул</strong>{gaps ? "Хоосон зай бүр 5 оноо, жишиг өгүүлбэртэй." : "Алдаа бүрийг нэг товшилтоор засна; бүрэн үнэлгээ TOPIK-ийн шалгуураар."}</span></li>
            </ol></div>
            : <>
              <div className={w.fixesHead}>
                <h3>Засвар{open.length ? <em>{open.length}</em> : null}</h3>
                {open.length > 1 && <button type="button" className={w.link} onClick={applyAll}>Бүгдийг засах ({open.length})</button>}
              </div>
              <div className={w.fixes}>
                {!fixes.length && <p className={w.clean}>✓ Алдаа олдсонгүй.</p>}
                {fixes.map(({ fix, index, done, skipped }) => <article key={index} className={w.fix} data-state={done ? "done" : skipped ? "skipped" : undefined}>
                  <span className={w.kind} data-kind={fix.kind === "spacing" ? "punctuation" : fix.kind}>{KIND_LABEL[fix.kind]}</span>
                  <p className={w.diff} lang="ko"><s>{fix.original}</s><span aria-hidden="true">→</span><ins>{fix.better || "(устгах)"}</ins></p>
                  {fix.why && <p className={w.why}>{fix.why}</p>}
                  {done ? <span className={w.status}>✓ Засагдсан</span> : skipped ? <button type="button" className={w.link} onClick={() => edit({ dismissed: draft.dismissed.filter(d => d !== fix.original) })}>Буцаах</button>
                    : <div className={w.fixActions}><button type="button" className={w.apply} onClick={() => apply(fix)}>Засах</button><button type="button" className={w.link} onClick={() => edit({ dismissed: [...draft.dismissed, fix.original] })}>Алгасах</button></div>}
                </article>)}
              </div>
            </>}
        </div>
        <p className={w.note}>Илгээхэд даалгавар, хариулт тань AI руу очно. Оноо нь албан ёсны TOPIK оноо биш, дадлагын тооцоо.</p>
      </aside>
    </div>

    <ProcessingOverlay open={busy === "review"} title="Бүрэн үнэлгээ хийж байна…" detail={gaps ? "AI хоосон зай бүрийг 5 онооны шалгуураар үнэлж, жишиг өгүүлбэр бичиж байна. Ихэвчлэн 10–20 секунд." : "AI гурван шалгуураар үнэлж, засвар, жишиг хариулт бичиж байна. Ихэвчлэн 1 минут орно. Үр дүн доорх хэсэгт нээгдэнэ."} />

    <section className={x.expert} aria-labelledby="topik-reviews-title" ref={reportRef}>
      <div className={x.head}><div>
        <p className={x.badge}>✦ Бүрэн үнэлгээ</p>
        <h2 id="topik-reviews-title">AI үнэлгээнүүд</h2>
        <p className={x.lead}>TOPIK Ⅱ-ийн албан шалгуураар: 51–52 хоосон зай бүр 5 оноо; 53 нь агуулга 7, бүтэц 7, хэл 16 (30); 54 нь 12, 12, 26 (50); чөлөөт бичвэр 54-ийн адил.</p>
      </div></div>
      {past.length ? <ul className={x.past} aria-label="Өмнөх үнэлгээнүүд">{past.map(item => <li key={item.id}>
        <button type="button" aria-current={opened?.id === item.id ? "true" : undefined} disabled={opening === item.id} onClick={() => void openPast(item.id)}>
          <strong>{item.score}</strong><span>{item.title}<small>{topikReviewDay(item.createdAt)} · {item.max} онооноос</small></span>
        </button>
      </li>)}</ul> : <p className={x.note}>Одоогоор үнэлгээ алга. Хариултаа бичээд «Бүрэн үнэлгээ» дарна уу.</p>}
      {opened ? <Report saved={opened} onClose={() => setOpened(null)} onApply={applies ? fix => apply(fix) : null} answer={draft.answer} applied={draft.applied} /> : null}
    </section>
  </div>;
}

function Report({ saved, onClose, onApply, answer, applied }: { saved: SavedTopikReview; onClose: () => void; onApply: ((fix: TopikFix) => void) | null; answer: string; applied: string[] }) {
  const review = saved.review, gaps = isGapTask(saved.task);
  return <article className={x.report} aria-label={saved.title + " үнэлгээ"}>
    <div className={x.reportHead}>
      <div className={x.overall}><strong>{review.score}</strong><span>/ {review.max} оноо</span></div>
      <div className={x.reportMeta}>
        <h3>{saved.title}</h3>
        <p>{topikReviewDay(saved.createdAt)}{gaps ? "" : ` · ${topikCharCount(saved.answer)} тэмдэгт`}</p>
        <p className={x.summary}>{review.summary}</p>
      </div>
      <button type="button" className={x.close} onClick={onClose} aria-label="Үнэлгээг хаах">✕</button>
    </div>
    <div className={x.criteria}>
      {gaps ? review.gaps.map(gap => <section key={gap.gap} className={x.criterion}>
        <h4><span lang="ko">{gap.gap}</span><em>{gap.score} / {gap.max}</em></h4>
        <i className={x.bar} aria-hidden="true"><b style={{ width: `${gap.score / gap.max * 100}%` }} /></i>
        <p className={s.yours}><small>Таны хариулт</small><span lang="ko">{gap.answer || "—"}</span></p>
        {gap.comment && <p>{gap.comment}</p>}
        <p className={x.next}><strong>Жишиг:</strong> <span lang="ko">{gap.better}</span></p>
      </section>) : review.criteria.map(item => <section key={item.key} className={x.criterion}>
        <h4>{TOPIK_CRITERION_LABEL[item.key]}<em>{item.score} / {item.max}</em></h4>
        <i className={x.bar} aria-hidden="true"><b style={{ width: `${item.score / item.max * 100}%` }} /></i>
        {item.comment && <p>{item.comment}</p>}
        {item.next && <p className={x.next}><strong>Дараагийн алхам:</strong> {item.next}</p>}
      </section>)}
    </div>
    {review.priorities.length ? <div className={x.block}><h4>Юуг түрүүлж засах вэ</h4><ol className={x.priorities}>{review.priorities.map((item, i) => <li key={i}>{item}</li>)}</ol></div> : null}
    {review.corrections.length ? <div className={x.block}><h4>Засвар <small>{review.corrections.length}</small></h4><ul className={x.fixes}>{review.corrections.map((fix, i) => <li key={i}>
      <span className={x.kind} data-kind={fix.kind === "spacing" ? "punctuation" : fix.kind}>{KIND_LABEL[fix.kind]}</span>
      <p className={x.diff} lang="ko"><s>{fix.original}</s><span aria-hidden="true">→</span><ins>{fix.better}</ins></p>
      {fix.why && <p className={x.why}>{fix.why}</p>}
      {onApply ? topikFixOpen(answer, fix, applied) ? <button type="button" className={x.apply} onClick={() => onApply(fix)}>Бичвэрт засах</button>
        : <span className={x.done}>{applied.includes(fix.original) ? "✓ Засагдсан" : "Бичвэрт байхгүй"}</span> : null}
    </li>)}</ul></div> : null}
    {!gaps ? <details className={x.model} open><summary>Жишиг хариулт <small>· {topikCharCount(review.modelAnswer)} тэмдэгт</small></summary>
      <div className={x.modelText} lang="ko">{review.modelAnswer.split("\n").map((line, i) => <p key={i}>{line}</p>)}</div></details> : null}
    <details className={x.original}><summary>Таны хариулт</summary><div className={s.original} lang="ko">{gaps ? review.gaps.map(gap => <p key={gap.gap}>{gap.gap} {gap.answer || "—"}</p>) : saved.answer.split("\n").map((line, i) => <p key={i}>{line}</p>)}</div></details>
    <p className={x.fine}>Оноо нь AI-ийн дадлагын тооцоо; албан ёсны TOPIK оноо, түвшин биш.</p>
  </article>;
}
