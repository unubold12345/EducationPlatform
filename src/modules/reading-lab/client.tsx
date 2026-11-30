"use client";
import { LabMockList } from "@/modules/exam-practice/lab-mock-list";
import type { LabMock } from "@/modules/exam-practice/lab-mocks";
import Link from "next/link";
import { Fragment, useCallback, useEffect, useMemo, useRef, useState, type DragEvent, type ReactNode } from "react";
import { Icon } from "@/modules/workspace/icons";
import { CreditCost, useCredits } from "@/modules/credits/client";
import { readReceipt, readingPracticeHold, readingRetryPrice } from "@/modules/credits/pricing";
import { MaterialImages, useMaterialPick } from "@/modules/ai-images/client";
import { ProcessingOverlay } from "@/modules/workspace/processing";
import { PrintSheet, usePrintSheet } from "@/modules/workspace/print-sheet";
import {
  GAP, READING_LIMITS, READING_SAMPLE, READING_TOPIC_IDEAS, TOEFL_READING, TOEFL_TOPIC_IDEAS, allQuestions, groupType, matchCount, matchLabel, optionLetter, paragraphLabel, statementLabels,
  examRetryCount, passageWords, publicGroups, readingCountRange, type PublicGroup, type PublicQuestion, type ReadingAnswer, type ReadingExam, type ReadingGrade,
  type ReadingLanguage, type ResultItem,
} from "./contracts";
import type { LockedSample, ReadingSample, SampleSection } from "./samples";
import {
  practicesFullMessage, applyProgress, blankState, readSampleState, readSampleStates, readSavedPractice, readState,
  type PracticeState, type ProgressRequest, type SavedPractice,
} from "./state";
import {
  forgetLegacyPractice, forgetLegacySamples, legacyReading, saveTextSize, setGuestSample, tidyLegacyReading, useGuestSamples, useTextSize, type TextSize,
} from "./store";
import styles from "./reading.module.css";

const ACCEPT = ".pdf,.docx,.pptx,.txt,.md,.csv,image/*";
const ALLOWED = new Set(["pdf", "docx", "pptx", "txt", "md", "csv"]);
const API = "/api/labs/ielts-reading";
// "11-р сарын 9" in Ulaanbaatar time (UTC+8 all year), written out by hand: the list is rendered on the server and
// again in the browser, and a browser without Mongolian locale data would format the same date differently.
const dateLabel = (time: number) => {
  const date = new Date(time + 8 * 60 * 60 * 1000);
  return `${date.getUTCMonth() + 1}-р сарын ${date.getUTCDate()}`;
};
const bytes = (size: number) => size >= 1024 * 1024 ? (size / 1024 / 1024).toFixed(1) + " MB" : Math.max(1, Math.round(size / 1024)) + " KB";
const clock = (seconds: number) => {
  const safe = Math.max(0, Math.floor(seconds));
  return String(Math.floor(safe / 60)).padStart(2, "0") + ":" + String(safe % 60).padStart(2, "0");
};
const filled = (value: ReadingAnswer | undefined) => typeof value === "number" || (typeof value === "string" && value.trim() !== "");
const range = (first: number, last: number) => first === last ? `Question ${first}` : `Questions ${first}–${last}`;
const typesOf = (groups: readonly PublicGroup[]) => [...new Set(groups.map(group => groupType(group)).filter(Boolean))];

type IconName = Parameters<typeof Icon>[0]["name"];
/** What the page says for each exam (TOEFL since 2026-11-24, owner request "add reading from files for TOEFL reading"). */
const COPY: Record<ReadingExam, {
  title: string; back: string; workshop: string; login: string; lead: string; facts: [IconName, string][]; mocks: string; offer: string; offerText: string;
}> = {
  ielts: {
    title: "Унших лаб", back: "Унших лаб", workshop: "/workspace/workshop", login: "/login?next=%2Flabs%2Fielts-reading",
    lead: "IELTS Academic Reading-ийн маягаар эх бичвэр уншиж, асуултад хариулна. Хариултаа шалгахад зөв хариултын нотолгоог текстээс тэмдэглэж, яагаад зөв болохыг тайлбарлана.",
    facts: [["clock", `${READING_SAMPLE.minutes} минут`], ["check", `3 текст · ${READING_SAMPLE.questions} асуулт`], ["search", "Нотолгоог текстээс тэмдэглэнэ"]],
    mocks: "IELTS Academic mock-уудын 3 текст, 40 асуулт · цаггүй",
    offer: "Өөрийн нийтлэл, хичээлээс IELTS дасгал",
    offerText: "Нэвтэрч ороод файл, хуудасны зураг эсвэл текстээ оруулбал AI түүнээс IELTS маягийн эх бичвэр, асуулт бэлдэнэ. Дасгал, хариулт тань бүртгэлд хадгалагдана.",
  },
  toefl: {
    title: "TOEFL уншлага", back: "TOEFL уншлага", workshop: "/workspace/workshop?exam=toefl", login: "/login?next=%2Flabs%2Ftoefl-reading",
    lead: "TOEFL iBT Reading-ийг жинхэнэ шалгалтын бүтцээр нь ажиллана: Module 1, дүнгээс нь хамаарсан Module 2 (Upper эсвэл Lower), Complete the Words, Read in Daily Life, Read an Academic Passage. Мөн mock-уудын Reading хэсэг, өөрийн файл, зураг, текст эсвэл сэдвээс хийсэн дасгал.",
    facts: [["clock", "Бүтэн тест · 50 асуулт · 29 минут"], ["pen", `Complete the Words · ${TOEFL_READING.words} үг`], ["search", "Нотолгоог текстээс тэмдэглэнэ"]],
    mocks: "TOEFL iBT mock-уудын Reading хэсэг · цаггүй",
    offer: "Өөрийн нийтлэл, хичээлээс TOEFL дасгал",
    offerText: "Нэвтэрч ороод файл, хуудасны зураг эсвэл текстээ оруулбал AI түүнээс TOEFL маягийн академик эх бичвэр, Complete the Words, асуулт бэлдэнэ. Дасгал, хариулт тань бүртгэлд хадгалагдана.",
  },
};

/** One practice as the runner sees it: a passage, answer-free questions and how its progress is kept. */
type RunnerPractice = {
  title: string;
  paragraphs: string[];
  groups: PublicGroup[];
  sections?: SampleSection[];
  meta: string[];
  /** Where answers and the timer are saved on the account; null for a guest, whose sample progress stays in this browser. */
  saveUrl: string | null;
  /** Mark the answers; resolves to the checked state. */
  check: (state: PracticeState, finishedSeconds: number | null) => Promise<PracticeState>;
  /** Clear a checked practice for another attempt. */
  retry: (state: PracticeState) => Promise<PracticeState>;
  /**
   * A paid retry on the student's own practice: new questions on the same passage replace these. `credits` is the
   * most it can cost, the figure the server holds; `run` resolves once the page shows the new questions.
   */
  renew?: { credits: number; run: () => Promise<void> };
};
type View = { kind: "library" } | { kind: "sample"; id: string } | { kind: "own"; id: string };

function runnerSections(practice: RunnerPractice) {
  let paragraphStart = 0;
  let groupStart = 0;
  const sections = practice.sections ?? [{ title: practice.title, paragraphCount: practice.paragraphs.length, groupCount: practice.groups.length }];
  return sections.map(({ title, paragraphCount, groupCount }) => {
    const section = {
      title, groupStart,
      paragraphs: practice.paragraphs.slice(paragraphStart, paragraphStart + paragraphCount),
      groups: practice.groups.slice(groupStart, groupStart + groupCount),
    };
    paragraphStart += paragraphCount;
    groupStart += groupCount;
    return section;
  });
}

const record = (value: unknown): value is Record<string, unknown> => Boolean(value) && typeof value === "object" && !Array.isArray(value);
/** A refused request, carrying the server's own message. */
class RequestError extends Error {}
/** A message the student can act on: the server's own words, or the fallback when the connection failed. */
const failure = (reason: unknown, fallback: string) => reason instanceof RequestError ? reason.message : fallback;

/** One progress request to the account; the reply is the stored state. Every route is same-origin and session-checked. */
async function progress(url: string, method: "POST" | "PATCH", body: ProgressRequest | Record<string, unknown>, fallback: string, read = readState): Promise<PracticeState> {
  const response = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: AbortSignal.timeout(30_000) });
  const data = await jsonObject(response);
  if (response.status === 401) throw new RequestError("Нэвтрэх хугацаа дууссан. Дахин нэвтэрнэ үү.");
  if (!response.ok) throw new RequestError(typeof data.error === "string" ? data.error : fallback);
  if (!record(data.state)) throw new RequestError("Хариу бүрэн ирсэнгүй. Дахин оролдоно уу.");
  return read(data.state);
}

// The page sends the open samples with their key (a guest's answers are marked here); the runner only ever gets the
// answer-free groups. Locked samples (owner 2026-11-23: only the first is free) arrive as cards, without text or key.
function samplePractice(sample: ReadingSample, groups: PublicGroup[], signedIn: boolean): RunnerPractice {
  const url = `${API}/samples/${sample.id}`;
  // A guest's answers are marked here and kept in this browser; the rules are the ones the server uses.
  const local = (state: PracticeState, request: ProgressRequest) => {
    const outcome = applyProgress(state, request, sample.groups);
    return "stale" in outcome ? state : outcome.state;
  };
  return {
    title: sample.title, paragraphs: sample.paragraphs, groups, sections: sample.sections,
    meta: [sample.topic, sample.level, `${passageWords(sample.paragraphs)} үг`],
    saveUrl: signedIn ? url : null,
    // A signed-in student's sample is marked on the server with the same built-in key and kept on the account.
    check: async (state, finishedSeconds) => {
      const request: ProgressRequest = { action: "check", attempts: state.attempts, answers: state.answers, finishedSeconds };
      return signedIn ? progress(url, "PATCH", request, "Хариулт шалгаж чадсангүй. Дахин оролдоно уу.", readSampleState) : local(state, request);
    },
    retry: async state => {
      const request: ProgressRequest = { action: "retry", attempts: state.attempts };
      return signedIn ? progress(url, "PATCH", request, "Дасгалыг шинээр эхлүүлж чадсангүй. Дахин оролдоно уу.", readSampleState) : local(state, request);
    },
  };
}
function ownPractice(own: SavedPractice, renew: (own: SavedPractice) => Promise<void>): RunnerPractice {
  const url = `${API}/practices/${own.id}`;
  return {
    renew: { credits: readingRetryPrice(own.paragraphs, examRetryCount(own.exam, allQuestions(own.groups).length)), run: () => renew(own) },
    title: own.title, paragraphs: own.paragraphs, groups: own.groups,
    meta: ["Миний дасгал", `${passageWords(own.paragraphs)} үг`, own.sourceName],
    saveUrl: url,
    // The key never leaves the server: it marks the answers by the practice's id and keeps the result on the account.
    check: (state, finishedSeconds) => progress(`${API}/grade`, "POST", { id: own.id, attempts: state.attempts, answers: state.answers, finishedSeconds }, "Хариулт шалгаж чадсангүй. Дахин оролдоно уу."),
    retry: state => progress(url, "PATCH", { action: "retry", attempts: state.attempts }, "Дасгалыг шинээр эхлүүлж чадсангүй. Дахин оролдоно уу."),
  };
}

/**
 * One of the student's own practices in the runner, with its paid retry (new questions on the same passage). The Reading
 * Lab opens its library practices with it, and Workshop → Номын сан the practices made from a book part (2026-11-23).
 */
export function OwnPracticeRunner({ own, notice, onState, onRenewed, onBack, backLabel }: {
  own: SavedPractice;
  /** What the last generation cost, shown once on the practice it made. */
  notice: string | null;
  onState: (state: PracticeState) => void;
  /** The retry's new questions are on the account: the page keeps them and shows the notice. */
  onRenewed: (practice: SavedPractice, notice: string) => void;
  onBack: () => void;
  backLabel?: string;
}) {
  const textSize = useTextSize();
  const { apply } = useCredits();
  // A retry: new questions on the passage kept with the practice, at the retry price. The server reads the
  // passage, the count and the price from the account; the request names only the practice.
  async function renew() {
    const response = await fetch(`${API}/practices/${own.id}/regenerate`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: "{}", signal: AbortSignal.timeout(175_000),
    });
    const data = await jsonObject(response);
    if (response.status === 401) throw new RequestError("Нэвтрэх хугацаа дууссан. Дахин нэвтэрнэ үү.");
    if (!response.ok) throw new RequestError(typeof data.error === "string" ? data.error : "Шинэ асуулт үүсгэж чадсангүй. Дахин оролдоно уу.");
    apply(data);
    // The new questions are already on the account; the reply is checked before it is shown.
    const practice = readSavedPractice(data.practice);
    if (!practice) throw new RequestError("Шинэ асуулт бүрэн ирсэнгүй. Хуудсаа дахин ачаална уу.");
    const receipt = readReceipt(data);
    onRenewed(practice, receipt ? `Шинэ асуулт бэлэн боллоо. ${receipt.spent} кредит зарцууллаа.` : "Шинэ асуулт бэлэн боллоо.");
  }
  // A retry replaces the questions, so the runner starts over with the new set.
  return <Runner key={"own:" + own.id + ":" + (allQuestions(own.groups)[0]?.id ?? "")} practice={ownPractice(own, renew)} state={own.state} notice={notice}
    onState={onState} textSize={textSize} onTextSize={saveTextSize} onBack={onBack} backLabel={backLabel} />;
}

export function ReadingLab({ exam = "ielts", userKey, samples: openSamples, lockedSamples = [], lockedHref = "/workspace/plans?exam=ielts", lockedNote = "", initialPractices = [], initialSamples = {}, initialLimit = READING_LIMITS.freePractices, initialUsed, mocks = [], tests = null }: {
  /** The format of the student's own practices and the page's words (TOEFL since 2026-11-24); samples are IELTS only. */
  exam?: ReadingExam;
  userKey: string | null;
  /** The samples this student may open (the first for everyone, all fifteen with the IELTS Workshop plan), with their key. */
  samples: ReadingSample[];
  /** The other samples as cards only; each links to `lockedHref` (sign-in or plans) and `lockedNote` names the plans. */
  lockedSamples?: LockedSample[];
  lockedHref?: string;
  lockedNote?: string;
  /** The IELTS mocks' reading, each opening in the lab mock page (2026-11-19). */
  mocks?: LabMock[];
  /** TOEFL's ten full Reading tests (2026-11-30), drawn by the page above the mocks' reading. */
  tests?: ReactNode;
  /** A signed-in student's practices and sample progress, read from the account by the page. */
  initialPractices?: SavedPractice[];
  /** How many practices the student's plan keeps (owner rule 2026-11-17: free and Basic 5, Pro 15). */
  initialLimit?: number;
  /** How many the account holds, IELTS and TOEFL together (one library); `initialPractices` are this exam's only. */
  initialUsed?: number;
  initialSamples?: Record<string, PracticeState>;
}) {
  const signedIn = userKey !== null;
  const copy = COPY[exam];
  // Signed in, everything lives on the account: the page starts from the server's copy and every change goes through
  // the API. A guest's sample progress stays in this browser.
  const [practices, setPractices] = useState(initialPractices);
  // The library is shared by both exams: the other exam's practices count too.
  const used = Math.max(0, (initialUsed ?? initialPractices.length) - initialPractices.length) + practices.length;
  const [accountSamples, setAccountSamples] = useState(initialSamples);
  const guestSamples = useGuestSamples();
  const samples = signedIn ? accountSamples : guestSamples;
  const sampleGroups = useMemo(() => new Map(openSamples.map(sample => [sample.id, publicGroups(sample.groups)])), [openSamples]);
  const textSize = useTextSize();
  const [view, setView] = useState<View>({ kind: "library" });
  // What the last generation actually cost, shown once on the practice it made.
  const [notice, setNotice] = useState<{ id: string; text: string } | null>(null);
  const [listError, setListError] = useState("");
  const [moveNote, setMoveNote] = useState("");
  const [deleting, setDeleting] = useState<string | null>(null);
  useEffect(() => { window.scrollTo({ top: 0, behavior: "auto" }); }, [view]);
  const back = () => { setNotice(null); setView({ kind: "library" }); };

  const put = useCallback((practice: SavedPractice) => {
    setPractices(list => [practice, ...list.filter(item => item.id !== practice.id)].sort((a, b) => b.updatedAt - a.updatedAt));
  }, []);

  // Practices and sample progress kept in this browser before they moved to the account are sent there once and
  // then forgotten here. One the server cannot take now (a full library, a dropped connection) stays for the next visit.
  useEffect(() => {
    // Browser-kept practices were all IELTS ones; the TOEFL page leaves them to the IELTS page.
    if (!userKey || exam !== "ielts") return;
    const legacy = legacyReading(userKey);
    if (!legacy.practices.length && !legacy.samples) { tidyLegacyReading(userKey); return; }
    let cancelled = false;
    const send = (body: unknown) => fetch(`${API}/import`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: AbortSignal.timeout(30_000),
    });
    void (async () => {
      let waiting = 0, overflow = 0, unreadable = 0;
      if (legacy.samples) {
        try {
          const response = await send({ kind: "samples", samples: legacy.samples });
          const data = await jsonObject(response);
          if (response.ok && record(data.samples)) {
            const moved = readSampleStates(data.samples);
            // Progress made on this page meanwhile is newer than what the account returned.
            setAccountSamples(current => ({ ...moved, ...current }));
            forgetLegacySamples(userKey);
          }
        } catch { /* Tried again on the next visit. */ }
      }
      for (const item of legacy.practices) {
        if (cancelled) return;
        // The account is full: the rest wait in this browser until a practice is deleted.
        if (overflow) { overflow++; continue; }
        try {
          const response = await send(item.body);
          const data = await jsonObject(response);
          const practice = response.ok ? readSavedPractice(data.practice) : null;
          if (practice) { put(practice); forgetLegacyPractice(userKey, item.id); }
          // Its sealed key no longer opens, or its passage does not match it: it could not be checked here either.
          else if (response.ok && data.practice === null && typeof data.refused === "string") { forgetLegacyPractice(userKey, item.id); unreadable++; }
          else if (response.status === 409) overflow++;
          else waiting++;
        } catch { waiting++; }
      }
      if (cancelled) return;
      setMoveNote([
        overflow ? `Бүртгэл дүүрсэн тул ${overflow} дасгал энэ хөтөч дээр үлдлээ. Нэг дасгалаа устгаад хуудсаа дахин нээхэд шилжинэ.` : "",
        waiting ? `${waiting} дасгалыг бүртгэл рүү шилжүүлж чадсангүй. Хуудсаа дараа дахин нээхэд шилжинэ.` : "",
        unreadable ? `${unreadable} хуучин дасгалын мэдээлэл хүчингүй болсон тул шилжүүлээгүй.` : "",
      ].filter(Boolean).join(" "));
    })();
    return () => { cancelled = true; };
  }, [userKey, exam, put]);

  // Keeps the library in step with the open runner; the runner sends the same progress to the account.
  const sampleChanged = (id: string, state: PracticeState) => {
    if (signedIn) setAccountSamples(current => ({ ...current, [id]: state }));
    else setGuestSample(id, state);
  };
  const ownChanged = (id: string, state: PracticeState) => {
    setPractices(list => list.map(item => item.id === id ? { ...item, state } : item));
  };
  async function remove(own: SavedPractice) {
    if (deleting || !window.confirm(`"${own.title}" дасгалыг устгах уу? Хариулт, дүн хамт устана.`)) return;
    setDeleting(own.id); setListError("");
    try {
      const response = await fetch(`${API}/practices/${own.id}`, { method: "DELETE", signal: AbortSignal.timeout(30_000) });
      const data = await jsonObject(response);
      if (response.status === 401) throw new RequestError("Нэвтрэх хугацаа дууссан. Дахин нэвтэрнэ үү.");
      // Already deleted on another device: it is gone here too.
      if (!response.ok && response.status !== 404) throw new RequestError(typeof data.error === "string" ? data.error : "Дасгалыг устгаж чадсангүй. Дахин оролдоно уу.");
      setPractices(list => list.filter(item => item.id !== own.id));
    } catch (reason) {
      setListError(failure(reason, "Дасгалыг устгаж чадсангүй. Холболтоо шалгаад дахин оролдоно уу."));
    } finally { setDeleting(null); }
  }

  if (view.kind === "sample") {
    const sample = openSamples.find(item => item.id === view.id);
    if (sample) return <Runner key={"sample:" + sample.id} practice={samplePractice(sample, sampleGroups.get(sample.id) ?? [], signedIn)} state={samples[sample.id] ?? blankState()}
      onState={state => sampleChanged(sample.id, state)} textSize={textSize} onTextSize={saveTextSize} onBack={back} />;
  }
  if (view.kind === "own") {
    const own = practices.find(item => item.id === view.id);
    if (own) return <OwnPracticeRunner own={own} notice={notice?.id === own.id ? notice.text : null} onState={state => ownChanged(own.id, state)}
      onRenewed={(practice, text) => { put(practice); setNotice({ id: practice.id, text }); }} onBack={back} backLabel={copy.back} />;
  }

  return <div className={`wsp-page ${styles.page}`}>
    <header className={styles.head}>
      <p className={styles.kicker}><Link href={copy.workshop}>Workshop</Link><span aria-hidden="true">·</span>{exam === "toefl" ? "TOEFL Reading" : "Reading"}</p>
      <h1 className="sr-only">{copy.title}</h1>
      <p className={styles.lead}>{copy.lead}</p>
      <ul className={styles.facts} aria-label="Дасгалын бүтэц">
        {copy.facts.map(([icon, text]) => <li key={text}><Icon name={icon} size={16} />{text}</li>)}
      </ul>
    </header>

    {openSamples.length || lockedSamples.length ? <section className={styles.section} aria-labelledby="rl-samples">
      <div className={styles.sectionHead}><h2 id="rl-samples">Жишээ шалгалтууд</h2><span>{lockedSamples.length ? "Эхнийх нь үнэгүй" : "Бүгд нээлттэй"} · амар хэцүүгийн дарааллаар{signedIn ? "" : " · явц энэ хөтөч дээр"}</span></div>
      <div className={styles.samples}>
        {openSamples.map((sample, index) => {
          const state = samples[sample.id];
          const total = allQuestions(sample.groups).length;
          const started = state && Object.values(state.answers).some(filled);
          return <button key={sample.id} type="button" className={styles.sample} onClick={() => setView({ kind: "sample", id: sample.id })} data-sample={sample.id}>
            <span className={styles.sampleTop}><span className={styles.sampleNum}>{String(index + 1).padStart(2, "0")}</span><span className={styles.level}>{sample.level}</span></span>
            <strong lang="en">{sample.title}</strong>
            <span className={styles.topic}>{sample.topic}</span>
            <span className={styles.summary}>{sample.summary}</span>
            <span className={styles.types} lang="en">{typesOf(sample.groups).join(" · ")}</span>
            <span className={styles.sampleFoot}>
              <span>{passageWords(sample.paragraphs)} үг · {total} асуулт</span>
              {state?.best != null ? <em data-full={state.best === total ? "" : undefined}>{state.best}/{total}</em>
                : started ? <em>Үргэлжилж байна</em> : <span className={styles.go}>Эхлэх<Icon name="arrow" size={15} /></span>}
            </span>
          </button>;
        })}
        {/* Locked samples: the card only, linking to sign-in or the plans. */}
        {lockedSamples.map((sample, index) => <Link key={sample.id} className={styles.sample} href={lockedHref} prefetch={false} data-locked="" data-sample-locked={sample.id}>
          <span className={styles.sampleTop}><span className={styles.sampleNum}>{String(openSamples.length + index + 1).padStart(2, "0")}</span><span className={styles.level}>{sample.level}</span></span>
          <strong lang="en">{sample.title}</strong>
          <span className={styles.topic}>{sample.topic}</span>
          <span className={styles.summary}>{sample.summary}</span>
          <span className={styles.types} lang="en">{sample.types.join(" · ")}</span>
          <span className={styles.sampleFoot}>
            <span>{sample.words} үг · {sample.questions} асуулт</span>
          </span>
        </Link>)}
      </div>
      {lockedSamples.length && lockedNote ? <p className={styles.lockNote}>{lockedNote}</p> : null}
    </section> : null}

    {tests}

    {mocks.length ? <section className={styles.section} aria-labelledby="rl-mocks">
      <div className={styles.sectionHead}><h2 id="rl-mocks">Mock-ийн уншлага</h2><span>{copy.mocks}</span></div>
      <LabMockList mocks={mocks} />
    </section> : null}

    <section className={styles.section} aria-labelledby="rl-create">
      <div className={styles.sectionHead}><h2 id="rl-create">Өөрийн дасгал үүсгэх</h2><span>Файл, зураг, текст эсвэл сэдвээс</span></div>
      {signedIn ? <Creator exam={exam} full={used >= initialLimit} limit={initialLimit} onCreated={(practice, text) => { put(practice); setNotice({ id: practice.id, text }); setView({ kind: "own", id: practice.id }); }} />
        : <div className={styles.signin}>
          <span className={styles.signinMark} aria-hidden="true"><Icon name="spark" size={22} /></span>
          <div><strong>{copy.offer}</strong><p>{copy.offerText}</p></div>
          <Link className={styles.primary} href={copy.login}>Нэвтрэх</Link>
        </div>}
      {/* Whole books moved to Workshop → Номын сан (owner requests 2026-11-23); only this pointer stays here. */}
      <p className={styles.lockNote}>Бүтэн номоо (EPUB, PDF) бүлгээр уншиж дасгал хийх бол Workshop-ийн <Link href="/labs/library" prefetch={false} data-library-link="">Номын сан</Link> (Pro багцад).</p>
    </section>

    {signedIn && (practices.length || moveNote || listError) ? <section className={styles.section} aria-labelledby="rl-own">
      <div className={styles.sectionHead}><h2 id="rl-own">Миний дасгалууд</h2><span>{used === practices.length ? `${used} / ${initialLimit} · бүртгэлд` : `${practices.length} энд · бүртгэлд нийт ${used} / ${initialLimit} (IELTS, TOEFL хамт)`}</span></div>
      {moveNote ? <p className={styles.notice} role="status">{moveNote}</p> : null}
      {listError ? <p className={styles.error} role="alert">{listError}</p> : null}
      <div className={styles.ownList}>{practices.map(own => {
        const total = allQuestions(own.groups).length;
        return <article key={own.id} className={styles.own}>
          <button type="button" className={styles.ownOpen} onClick={() => setView({ kind: "own", id: own.id })}>
            <span className={styles.ownMark} aria-hidden="true"><Icon name="book" size={20} /></span>
            <span className={styles.ownText}>
              <strong lang="en">{own.title}</strong>
              <small>{total} асуулт · {passageWords(own.paragraphs)} үг · {dateLabel(own.createdAt)}</small>
              <small className={styles.ownSource}>{own.sourceName}</small>
            </span>
            {own.state.best != null ? <span className={styles.ownScore}><strong>{own.state.best}/{total}</strong><small>шилдэг</small></span>
              : <span className={styles.badge}>{Object.values(own.state.answers).some(filled) ? "Үргэлжилж байна" : "Шинэ"}</span>}
            <Icon name="arrow" size={18} className={styles.ownArrow} />
          </button>
          <button type="button" className={styles.ownDelete} title="Устгах" aria-label={`${own.title} дасгалыг устгах`} disabled={deleting !== null} aria-busy={deleting === own.id}
            onClick={() => void remove(own)}><Icon name="trash" size={17} /></button>
        </article>;
      })}</div>
    </section> : null}
  </div>;
}

function Creator({ exam, full, limit, onCreated }: { exam: ReadingExam; full: boolean; limit: number; onCreated: (practice: SavedPractice, notice: string) => void }) {
  // A file, pasted text, or a topic the AI writes an original passage about (empty: a random topic of the exam).
  const counts = readingCountRange(exam);
  const ideas = exam === "toefl" ? TOEFL_TOPIC_IDEAS : READING_TOPIC_IDEAS;
  const [mode, setMode] = useState<"file" | "text" | "topic">("file");
  const [topic, setTopic] = useState("");
  const material = useMaterialPick({ extensions: ALLOWED, maxBytes: READING_LIMITS.fileBytes, documentHint: "PDF, Word, PowerPoint, TXT, MD, CSV файл эсвэл хуудасны зураг сонгоно уу." });
  const picked = material.pick;
  const file = picked?.kind === "document" ? picked.file : null;
  const [text, setText] = useState("");
  const [language, setLanguage] = useState<ReadingLanguage>("mn");
  const [count, setCount] = useState<number>(counts.default);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const { apply } = useCredits();
  const input = useRef<HTMLInputElement>(null);
  const length = text.trim().length;
  const ready = !full && (mode === "topic" || (mode === "file" ? Boolean(picked) && !material.preparing : length >= READING_LIMITS.minSourceChars));
  // The most this material can cost, as the server holds it; the charge settles lower for shorter material.
  const hold = mode === "topic" ? readingPracticeHold(READING_LIMITS.topicRequest, 0, count) : mode === "text" ? readingPracticeHold(Math.max(length, READING_LIMITS.minSourceChars), 0, count)
    : picked?.kind === "images" ? readingPracticeHold(0, picked.images.length, count) : readingPracticeHold(READING_LIMITS.textChars, 0, count);

  async function pick(next: ArrayLike<File> | null | undefined) {
    setError("");
    setError(await material.choose(next));
  }
  function drop(event: DragEvent) {
    event.preventDefault();
    setDragging(false);
    if (!pending) void pick(event.dataTransfer.files);
  }
  async function generate() {
    if (!ready || pending) return;
    setPending(true); setError("");
    try {
      const form = new FormData();
      // An empty topic lets the server pick one at random.
      if (mode === "file") material.append(form); else if (mode === "topic") form.append("topic", topic.trim()); else form.append("text", text.trim());
      form.append("language", language);
      form.append("count", String(count));
      form.append("exam", exam);
      // The practice is saved on the account; the server counts the account's practices before any credits are held.
      form.append("store", "account");
      const response = await fetch(API, { method: "POST", body: form, signal: AbortSignal.timeout(175_000) });
      const data = await jsonObject(response);
      if (response.status === 401) throw new Error("Нэвтрэх хугацаа дууссан. Дахин нэвтэрнэ үү.");
      if (!response.ok) throw new Error(typeof data.error === "string" ? data.error : "Дасгал үүсгэж чадсангүй. Дахин оролдоно уу.");
      apply(data);
      const practice = readSavedPractice(data.practice);
      // Already saved on the account: a reload shows it.
      if (!practice) throw new Error("AI дасгал бүрэн ирсэнгүй. Хуудсаа дахин ачаална уу.");
      material.clear(); setText(""); setTopic("");
      const receipt = readReceipt(data);
      onCreated(practice, receipt ? `Дасгал бэлэн боллоо. ${receipt.spent} кредит зарцууллаа${receipt.spent < hold ? ` (хамгийн ихдээ ${hold} кредит барьж, үлдсэнийг буцаалаа)` : ""}.` : "Дасгал бэлэн боллоо.");
    } catch (reason) {
      setError(reason instanceof Error && reason.name !== "TimeoutError" ? reason.message : "Дасгал үүсгэх хугацаа хэтэрлээ. Дахин оролдоно уу.");
    } finally { setPending(false); }
  }

  return <div className={styles.create}>
    {/* While the practice is being made the whole page waits; `pending` is cleared on success, error and timeout. */}
    <ProcessingOverlay open={pending} title="Унших дасгал бэлдэж байна…" detail={mode === "topic" ? "AI сэдвээр эх бичвэр, асуулт бичиж байна. 30–90 секунд орно." : "Материалыг уншиж, эх бичвэр болон асуулт бэлдэж байна. 30–90 секунд орно."} />
    <div className={styles.source}>
      <div className={styles.segmented} role="tablist" aria-label="Материалын төрөл">
        <button type="button" role="tab" aria-selected={mode === "file"} onClick={() => { setMode("file"); setError(""); }} disabled={pending}><Icon name="fileExam" size={16} />Файл, зураг</button>
        <button type="button" role="tab" aria-selected={mode === "text"} onClick={() => { setMode("text"); setError(""); }} disabled={pending}><Icon name="pen" size={16} />Текст буулгах</button>
        <button type="button" role="tab" aria-selected={mode === "topic"} onClick={() => { setMode("topic"); setError(""); }} disabled={pending}><Icon name="spark" size={16} />Сэдвээр (AI)</button>
      </div>
      {mode === "file" ? <div className={`${styles.drop} ${dragging ? styles.dropActive : ""}`}
        onDragEnter={event => { event.preventDefault(); if (!pending) setDragging(true); }}
        onDragOver={event => event.preventDefault()}
        onDragLeave={event => { if (event.currentTarget === event.target) setDragging(false); }}
        onDrop={drop}>
        <input ref={input} type="file" accept={ACCEPT} multiple className="sr-only" disabled={pending} aria-label="Унших дасгал үүсгэх файл эсвэл зураг сонгох"
          onChange={event => { const files = Array.from(event.target.files ?? []); event.target.value = ""; void pick(files); }} />
        {picked?.kind === "images" || (material.preparing && !file) ? <MaterialImages images={picked?.kind === "images" ? picked.images : []} max={material.max} onRemove={material.removeImage} onAdd={() => input.current?.click()} busy={material.preparing} disabled={pending} />
          : file ? <div className={styles.fileRow}>
            <span className={styles.fileIcon} aria-hidden="true">{file.name.split(".").pop()?.toUpperCase().slice(0, 4)}</span>
            <span className={styles.fileText}><strong>{file.name}</strong><small>{bytes(file.size)}</small></span>
            <button type="button" className={styles.remove} onClick={() => { material.clear(); input.current?.focus(); }} aria-label="Сонгосон файлыг арилгах" disabled={pending}><Icon name="close" size={18} /></button>
          </div> : <>
            <span className={styles.dropIcon} aria-hidden="true"><Icon name="book" size={26} /></span>
            <strong>{dragging ? "Файл эсвэл зургаа тавина уу" : "Нийтлэл, хичээлийн файлаа энд чирэх"}</strong>
            <span>{READING_LIMITS.fileBytes / 1024 / 1024} MB хүртэл · PDF, DOCX, PPTX, TXT, MD эсвэл {material.max} хүртэл хуудасны зураг</span>
            <button type="button" className={styles.choose} onClick={() => input.current?.click()} disabled={pending}>Файл, зураг сонгох</button>
          </>}
      </div> : mode === "topic" ? <div className={`${styles.paste} ${styles.topic}`}>
        <label htmlFor="rl-topic" className={styles.settingLabel}>Сэдэв, хүсэлт <em>сонголтоор</em></label>
        <textarea id="rl-topic" value={topic} maxLength={READING_LIMITS.topicRequest} disabled={pending} aria-describedby="rl-topic-hint"
          placeholder="жишээ нь: renewable energy in Mongolia, or the history of chess…" onChange={event => setTopic(event.currentTarget.value)} />
        <div className={styles.ideas} role="group" aria-label="Сэдвийн санаа">
          {ideas.slice(0, 4).map(idea => <button key={idea} type="button" onClick={() => setTopic(idea)} disabled={pending}>{idea}</button>)}
        </div>
        <p id="rl-topic-hint" className={styles.counter}>{topic.length} / {READING_LIMITS.topicRequest} · хоосон бол AI санамсаргүй {exam === "toefl" ? "TOEFL" : "IELTS"} сэдэв сонгоно</p>
      </div> : <div className={styles.paste}>
        <label htmlFor="rl-text" className="sr-only">Унших дасгал үүсгэх текст</label>
        <textarea id="rl-text" value={text} maxLength={READING_LIMITS.textChars} disabled={pending} spellCheck={false}
          placeholder="Англи эсвэл монгол хэл дээрх нийтлэл, хичээлийн бичвэрээ энд буулгана уу…" onChange={event => setText(event.currentTarget.value)} />
        <p className={styles.counter} data-short={length && length < READING_LIMITS.minSourceChars ? "" : undefined}>
          {length.toLocaleString("en-US")} / {READING_LIMITS.textChars.toLocaleString("en-US")} тэмдэгт{length < READING_LIMITS.minSourceChars ? ` · дор хаяж ${READING_LIMITS.minSourceChars.toLocaleString("en-US")}` : ""}
        </p>
      </div>}
    </div>

    <div className={styles.settings}>
      <div className={styles.setting} role="group" aria-label="Тайлбарын хэл">
        <span className={styles.settingLabel}>Тайлбарын хэл</span>
        <div className={styles.toggle}>
          <button type="button" aria-pressed={language === "mn"} onClick={() => setLanguage("mn")} disabled={pending}>Монгол</button>
          <button type="button" aria-pressed={language === "en"} onClick={() => setLanguage("en")} disabled={pending}>English</button>
        </div>
        <small>Эх бичвэр, асуулт англиар; тайлбар энэ хэлээр.</small>
      </div>
      <div className={styles.setting}>
        <label className={styles.settingLabel} htmlFor="rl-count">Асуултын тоо</label>
        <div className={styles.rangeRow}>
          <input id="rl-count" type="range" min={counts.min} max={counts.max} step={1} value={count} onChange={event => setCount(Number(event.currentTarget.value))} disabled={pending} />
          <output htmlFor="rl-count">{count}</output>
        </div>
      </div>
      {exam === "toefl" ? <ul className={styles.will}>
        <li>{mode === "topic" ? "350–700 үгийн AI бичсэн академик эх бичвэр" : "300–700 үгийн TOEFL маягийн академик эх бичвэр"}</li>
        <li>Complete the Words: {TOEFL_READING.words} үгийн дутуу үсэг</li>
        <li>{count - TOEFL_READING.words} сонголттой асуулт: factual, inference, vocabulary, purpose</li>
        <li>Хариулт бүрийн нотолгоо, тайлбар</li>
      </ul> : <ul className={styles.will}>
        <li>{mode === "topic" ? "600–900 үгийн AI бичсэн IELTS маягийн эх бичвэр" : "450–900 үгийн IELTS маягийн эх бичвэр"}</li>
        <li>{count} асуулт: T/F/NG, сонголттой, нөхөх</li>
        <li>Хариулт бүрийн нотолгоо, тайлбар</li>
      </ul>}
      <button type="button" className={styles.generate} onClick={() => void generate()} disabled={!ready || pending} aria-busy={pending}>
        {pending ? <><i className={styles.spinner} aria-hidden="true" />Дасгал бэлдэж байна…</> : <><Icon name="spark" size={18} />Дасгал үүсгэх</>}
      </button>
      <p className={styles.cost}><CreditCost action="reading-practice" cost={hold} upTo /></p>
      {full ? <p className={styles.error} role="status">{practicesFullMessage(limit)}</p> : null}
      {error ? <p className={styles.error} role="alert">{error}</p> : null}
      <p className={styles.fine}>Нэг асуулт 2 кредит; маш урт материалд AI-ийн зардлаас хамаарч арай илүү. Ирээгүй асуултын барьсан кредитийг буцаана. Сэдвээр үүсгэхэд AI эх бичвэрийг өөрийн мэдлэгээр бичнэ. Материалын текст эсвэл зураг AI руу илгээгдэнэ. Урт материалын эхний 45,000 тэмдэгтийг ашиглана. Файл, текст серверт хадгалагдахгүй. Дасгал, хариулт, дүн таны бүртгэлд хадгалагдаж, өөр төхөөрөмж дээр ч нээгдэнэ; хариултын түлхүүр шалгах хүртэл серверт үлдэнэ. Бүртгэлд {limit} хүртэл дасгал хадгална (үнэгүй ба Basic 5, Pro 15). Хугацаатай шалгалтын үеэр хаалттай.</p>
    </div>
  </div>;
}

type Mark = { start: number; end: number; ids: string[]; labels: number[] };
/** Where each checked answer's evidence sits in the passage: the first paragraph that contains it, without overlaps. */
function evidenceMarks(paragraphs: readonly string[], results: readonly ResultItem[], numbers: Map<string, number>) {
  const marks = paragraphs.map(() => [] as Mark[]);
  for (const item of results) {
    if (!item.evidence) continue;
    const index = paragraphs.findIndex(paragraph => paragraph.includes(item.evidence!));
    if (index < 0) continue;
    const start = paragraphs[index].indexOf(item.evidence), end = start + item.evidence.length;
    const same = marks[index].find(mark => mark.start === start && mark.end === end);
    if (same) { same.ids.push(item.id); same.labels.push(numbers.get(item.id) ?? 0); continue; }
    if (marks[index].some(mark => start < mark.end && end > mark.start)) continue;
    marks[index].push({ start, end, ids: [item.id], labels: [numbers.get(item.id) ?? 0] });
  }
  return marks.map(list => list.sort((a, b) => a.start - b.start));
}

type SaveStatus = "saved" | "failed" | "stale";
type SaveBody = Extract<ProgressRequest, { action: "save" }>;
const saveBody = (state: PracticeState): SaveBody => ({ action: "save", attempts: state.attempts, answers: state.answers, timerStartedAt: state.timerStartedAt });

/**
 * Sends one practice's answers and timer to the account: 0.6 s after the last change, one request at a time, the
 * newest state wins and a failed save is tried again. A save from an out-of-date view (the practice was checked,
 * cleared or deleted in another tab or on another device) is refused with 409 or 404; nothing more is sent after that.
 */
function createSaver(url: string, onStatus: (status: SaveStatus) => void) {
  let next: SaveBody | null = null, timer = 0, running: Promise<void> | null = null, closed = false, stale = false, attached = true;
  function flush(keepalive = false): Promise<void> {
    window.clearTimeout(timer);
    timer = 0;
    if (running) return running.then(() => flush(keepalive));
    const body = next;
    if (!body || closed || stale) return Promise.resolve();
    next = null;
    running = fetch(url, {
      method: "PATCH", keepalive, headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body), signal: keepalive ? undefined : AbortSignal.timeout(15_000),
    }).then(response => {
      if (response.status === 409 || response.status === 404) { stale = true; onStatus("stale"); return; }
      if (!response.ok) throw new Error("save");
      onStatus("saved");
    }).catch(() => {
      // While a check or a reset is on its way it carries the answers itself, so the failed save is not repeated.
      if (closed) return;
      next ??= body;
      onStatus("failed");
      if (attached) timer = window.setTimeout(() => void flush(), 5000);
    }).finally(() => { running = null; });
    return running;
  }
  return {
    queue(body: SaveBody) {
      // Nothing is queued behind a check or a reset; its reply is the new state.
      if (closed) return;
      next = body;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => void flush(), 600);
    },
    flush,
    attach() { attached = true; },
    /** Leaving the runner: the last change goes out once, and nothing is retried behind the next practice. */
    detach() { attached = false; void flush(true); },
    /** Before a check or a reset: nothing more is saved, and the save in flight lands first. */
    async close() {
      closed = true;
      next = null;
      window.clearTimeout(timer);
      await running;
    },
    reopen() { closed = false; },
  };
}

function Runner({ practice, state, notice = null, onState, textSize, onTextSize, onBack, backLabel = "Унших лаб" }: {
  practice: RunnerPractice; state: PracticeState; notice?: string | null; onState: (state: PracticeState) => void;
  textSize: TextSize; onTextSize: (size: TextSize) => void; onBack: () => void;
  /** What the back button names: the Reading Lab, or the book part a Workshop → Номын сан practice was made from. */
  backLabel?: string;
}) {
  const questions = useMemo(() => allQuestions(practice.groups), [practice.groups]);
  const numbers = useMemo(() => new Map(questions.map((question, index) => [question.id, index + 1])), [questions]);
  const ranges = useMemo(() => practice.groups.reduce<{ from: number; to: number }[]>((list, group) => {
    const from = (list.at(-1)?.to ?? 0) + 1;
    return [...list, { from, to: from + group.questions.length - 1 }];
  }, []), [practice.groups]);
  const sections = useMemo(() => runnerSections(practice), [practice]);
  const [sectionIndex, setSectionIndex] = useState(0);
  const section = sections[sectionIndex];
  const result = state.result;
  const checked = result !== null;
  const results = useMemo(() => new Map(result?.results.map(item => [item.id, item]) ?? []), [result]);
  const marks = useMemo(() => result ? evidenceMarks(section.paragraphs, allQuestions(section.groups).flatMap(question => {
    const item = results.get(question.id);
    return item ? [item] : [];
  }), numbers) : null, [section, result, results, numbers]);
  const answered = questions.filter(question => filled(state.answers[question.id])).length;
  const [pane, setPane] = useState<"passage" | "questions">("passage");
  const [busy, setBusy] = useState(false);
  // A paid retry is writing new questions for this passage.
  const [renewing, setRenewing] = useState(false);
  const [error, setError] = useState("");
  const [focus, setFocus] = useState<string | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("saved");
  const paper = usePrintSheet();
  // Signed in, answers and the timer are saved on the account; a guest's sample progress is kept by `onState` in this browser.
  const [saver] = useState(() => practice.saveUrl ? createSaver(practice.saveUrl, setSaveStatus) : null);
  const passage = useRef<HTMLElement>(null);
  const timing = state.timerStartedAt !== null && !checked;
  const minutes = practice.sections ? READING_SAMPLE.minutes : READING_LIMITS.minutes;
  const left = minutes * 60 - (timing ? Math.max(0, Math.round((now - state.timerStartedAt!) / 1000)) : 0);
  const locked = checked || busy;

  useEffect(() => {
    if (!timing) return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [timing]);
  useEffect(() => {
    if (!focus) return;
    const frame = requestAnimationFrame(() => passage.current?.querySelector(`[data-q~="${focus}"]`)?.scrollIntoView({ block: "center", behavior: "smooth" }));
    const clear = window.setTimeout(() => setFocus(null), 2600);
    return () => { cancelAnimationFrame(frame); window.clearTimeout(clear); };
  }, [focus]);
  // Closing the tab or leaving the runner sends the last change without waiting for the pause after typing.
  useEffect(() => {
    if (!saver) return;
    const leave = () => { void saver.flush(true); };
    saver.attach();
    addEventListener("pagehide", leave);
    return () => { removeEventListener("pagehide", leave); saver.detach(); };
  }, [saver]);

  /** Answers and the timer: shown at once, then saved. */
  const change = (next: PracticeState) => {
    onState(next);
    saver?.queue(saveBody(next));
  };
  const answerAll = (values: [id: string, value: ReadingAnswer | null][]) => {
    if (locked) return;
    const answers = { ...state.answers };
    for (const [id, value] of values) if (value === null || value === "") delete answers[id]; else answers[id] = value;
    change({ ...state, answers });
  };
  const answer = (id: string, value: ReadingAnswer | null) => answerAll([[id, value]]);
  function startTimer() { setNow(Date.now()); change({ ...state, timerStartedAt: Date.now() }); }
  function stopTimer() { if (window.confirm("Цагийг зогсоох уу? Хариултууд хэвээр үлдэнэ.")) change({ ...state, timerStartedAt: null }); }
  function switchSection(index: number, nextPane = pane) {
    setSectionIndex(index);
    setPane(nextPane);
    setFocus(null);
    window.scrollTo({ top: 0 });
  }
  async function check() {
    if (locked) return;
    const missing = questions.length - answered;
    if (missing > 0 && !window.confirm(`${missing} асуултад хариулаагүй байна. Хариултаа шалгах уу?`)) return;
    setBusy(true); setError("");
    // The check carries the answers itself, so a save still on its way lands first and nothing is saved behind it.
    await saver?.close();
    try {
      const elapsed = state.timerStartedAt !== null ? Math.min(86_400, Math.max(0, Math.round((Date.now() - state.timerStartedAt) / 1000))) : null;
      onState(await practice.check(state, elapsed));
      saver?.reopen();
      setPane("questions");
      // The score card sits at the top of the questions; the passage pane keeps its own place.
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (reason) {
      // Nothing was checked: the answers are saved again as they are.
      saver?.reopen();
      saver?.queue(saveBody(state));
      setError(failure(reason, "Хариулт шалгаж чадсангүй. Холболтоо шалгаад дахин оролдоно уу."));
    } finally { setBusy(false); }
  }
  async function retry() {
    if (busy || !window.confirm("Хариултууд арилж, дасгал шинээр эхэлнэ. Үргэлжлүүлэх үү?")) return;
    setBusy(true); setError("");
    await saver?.close();
    try {
      const next = await practice.retry(state);
      setFocus(null);
      onState(next);
      setPane("passage");
      setSectionIndex(0);
    } catch (reason) {
      setError(failure(reason, "Дасгалыг шинээр эхлүүлж чадсангүй. Холболтоо шалгаад дахин оролдоно уу."));
    } finally { saver?.reopen(); setBusy(false); }
  }
  async function renew() {
    const paid = practice.renew;
    if (busy || !paid) return;
    if (!window.confirm(`Энэ эх бичвэрт шинэ асуулт үүсгэнэ. Одоогийн асуулт, хариулт, дүн устана. Хамгийн ихдээ ${paid.credits} кредит. Үргэлжлүүлэх үү?`)) return;
    setBusy(true); setRenewing(true); setError("");
    // Nothing typed for the old questions is saved behind the new ones.
    await saver?.close();
    try {
      // The page swaps in the new questions and this runner is replaced by a fresh one.
      await paid.run();
    } catch (reason) {
      saver?.reopen();
      setError(failure(reason, "Шинэ асуулт үүсгэж чадсангүй. Холболтоо шалгаад дахин оролдоно уу."));
      setBusy(false); setRenewing(false);
    }
  }
  const show = (id: string) => { setPane("passage"); setFocus(id); };

  return <div className={`wsp-page ${styles.runnerPage}`} data-pane={pane}>
    {/* A paid retry is writing new questions: the whole page waits until they arrive or the request fails. */}
    <ProcessingOverlay open={renewing} title="Шинэ асуулт бэлдэж байна…" detail="Энэ эх бичвэрт шинэ асуулт бэлдэж байна. 20–60 секунд орно." />
    {paper.printing ? <ReadingPdf practice={practice} result={result} job={paper.job} onDone={paper.done} /> : null}
    <header className={styles.bar}>
      <button type="button" className={styles.back} onClick={onBack}><Icon name="back" size={18} /><span>{backLabel}</span></button>
      <div className={styles.barTitle}><strong lang="en">{practice.title}</strong><small>{checked ? `${result.correct}/${result.total} зөв` : `${answered}/${questions.length} хариулсан`}</small></div>
      <div className={styles.barTools}>
        <button type="button" className={styles.tool} onClick={paper.print} title="PDF татах" aria-label="PDF татах" data-pdf=""><Icon name="download" size={16} /><span>PDF</span></button>
        <button type="button" className={styles.tool} onClick={() => onTextSize(((textSize + 1) % 3) as TextSize)} title="Текстийн хэмжээ" aria-label={`Текстийн хэмжээ: ${["жижиг", "дунд", "том"][textSize]}`}><span aria-hidden="true">A<small>A</small></span></button>
        {checked ? state.finishedSeconds !== null ? <span className={styles.timeUsed}><Icon name="clock" size={16} />{clock(state.finishedSeconds)}</span> : null
          : timing ? <button type="button" className={styles.timer} data-over={left < 0 ? "" : undefined} data-low={left >= 0 && left <= 120 ? "" : undefined} onClick={stopTimer} disabled={busy} title="Цаг зогсоох">
            <Icon name="clock" size={16} />{left < 0 ? "+" + clock(-left) : clock(left)}
          </button>
          : <button type="button" className={styles.tool} onClick={startTimer} disabled={busy}><Icon name="clock" size={16} /><span>{minutes}:00</span></button>}
        {checked ? <button type="button" className={styles.secondary} onClick={() => void retry()} disabled={busy} aria-busy={busy}>Дахин оролдох</button>
          : <button type="button" className={styles.primary} onClick={() => void check()} disabled={busy || !answered} aria-busy={busy}>{busy ? "Шалгаж байна…" : "Хариулт шалгах"}</button>}
      </div>
    </header>
    {notice && !checked ? <p className={styles.notice} role="status">{notice}</p> : null}
    {timing && left < 0 ? <p className={styles.overtime} role="status">{minutes} минут дууслаа. Хариултаа шалгана уу.</p> : null}
    {error ? <p className={styles.error} role="alert">{error}</p> : null}
    {saveStatus === "stale" ? <p className={styles.overtime} role="status">Энэ дасгал өөр цонх эсвэл төхөөрөмж дээр өөрчлөгдсөн тул энд хийсэн өөрчлөлт хадгалагдсангүй. Хуудсаа дахин ачаална уу.</p>
      : saveStatus === "failed" ? <p className={styles.overtime} role="status">Хариулт бүртгэлд хадгалагдсангүй. Холболтоо шалгана уу; дахин оролдож байна.</p> : null}

    {practice.sections ? <nav className={styles.passageNav} aria-label="Унших хэсгүүд">
      {sections.map(({ groupStart, groups }, index) => <button key={index} type="button" aria-pressed={sectionIndex === index} onClick={() => switchSection(index)}>
        <span>Текст {index + 1}</span>
        <small>{ranges[groupStart].from}–{ranges[groupStart + groups.length - 1].to}</small>
      </button>)}
    </nav> : null}
    <div className={styles.tabs} role="tablist" aria-label="Харагдац">
      <button type="button" role="tab" aria-selected={pane === "passage"} onClick={() => setPane("passage")}>Текст</button>
      <button type="button" role="tab" aria-selected={pane === "questions"} onClick={() => setPane("questions")}>Асуултууд <small>{checked ? `${result.correct}/${result.total}` : `${answered}/${questions.length}`}</small></button>
    </div>

    <div className={styles.split}>
      <article key={sectionIndex} ref={passage} className={styles.passage} data-size={textSize} lang="en" aria-label="Унших текст">
        <p className={styles.meta} lang="mn">{practice.meta.filter(Boolean).join(" · ")}</p>
        <h2>{section.title}</h2>
        {section.paragraphs.map((paragraph, index) => <div key={index} className={styles.paragraph}>
          <span className={styles.letter} aria-label={`Paragraph ${paragraphLabel(index)}`}>{paragraphLabel(index)}</span>
          <p>{marks ? highlight(paragraph, marks[index], focus) : paragraph}</p>
        </div>)}
        {checked ? <p className={styles.markNote} lang="mn">Шараар тэмдэглэсэн хэсэг нь тухайн дугаартай асуултын нотолгоо.</p> : null}
      </article>

      <section className={styles.questions} aria-label="Асуултууд">
        {checked ? <div className={styles.scoreCard} role="status">
          <span className={styles.scoreBig}><strong>{result.correct}</strong>/{result.total}</span>
          <span className={styles.scoreText}><strong>{result.percent}% зөв</strong><small>{state.finishedSeconds !== null ? `${clock(state.finishedSeconds)} зарцуулсан · ` : ""}{state.attempts > 1 && state.best !== null ? `Шилдэг ${state.best}/${result.total}` : "Эхний оролдлого"}</small></span>
          <span className={styles.scoreHint}>Буруу хариулт бүрийн тайлбарыг уншаад «Текстээс харах»-ыг дарж нотолгоог олоорой.</span>
        </div> : null}
        {section.groups.map((group, groupIndex) => {
          const { from, to } = ranges[section.groupStart + groupIndex];
          const choices = group.options && group.labels !== "paragraph" && !group.pick ? group.options : null;
          return <div key={groupIndex} className={styles.group}>
            <div className={styles.groupHead}>
              <h3 lang="en">{range(from, to)}</h3>
              <span className={styles.groupType} lang="en">{groupType(group)}</span>
            </div>
            <p className={styles.instruction} lang="en">{group.instruction}{group.limit ? <> <b>{group.limit}</b></> : null}</p>
            {choices ? <div className={styles.box} lang="en">
              {group.heading ? <p>{group.heading}</p> : null}
              <ol>{choices.map((option, index) => <li key={index}><b>{matchLabel(group, index)}</b><span>{option}</span></li>)}</ol>
            </div> : group.heading ? <p className={styles.boxTitle} lang="en">{group.heading}</p> : null}
            {group.figure ? <figure className={styles.figure}>
              {/* eslint-disable-next-line @next/next/no-img-element -- a small static SVG diagram; there is nothing to optimise. */}
              <img src={group.figure.src} alt={group.figure.alt} width={group.figure.width} height={group.figure.height} />
            </figure> : null}
            {group.format === "words" ? <WordsParagraph group={group} numbers={numbers} answers={state.answers} results={results} locked={locked} onAnswer={answer} />
              : group.pick ? <ol className={styles.list}><PickItem group={group} numbers={numbers} answers={state.answers} results={results} locked={locked} onAnswer={answerAll} onShow={show} /></ol>
              : <ol className={styles.list}>{group.questions.map(question => <QuestionItem key={question.id} question={question} number={numbers.get(question.id) ?? 0} group={group}
                paragraphs={section.paragraphs.length} value={state.answers[question.id]} result={results.get(question.id)} locked={locked}
                onAnswer={value => answer(question.id, value)} onShow={() => show(question.id)} />)}</ol>}
          </div>;
        })}
        <div className={styles.footer}>
          {sectionIndex + 1 < sections.length ? <button type="button" className={styles.secondary} onClick={() => switchSection(sectionIndex + 1, "passage")}>Дараагийн текст</button> : null}
          {checked ? <button type="button" className={styles.secondary} onClick={() => void retry()} disabled={busy}>Дахин оролдох</button>
            : <><span>{answered}/{questions.length} хариулсан</span><button type="button" className={styles.primary} onClick={() => void check()} disabled={busy || !answered}>{busy ? "Шалгаж байна…" : "Хариулт шалгах"}</button></>}
          {practice.renew ? <button type="button" className={styles.secondary} onClick={() => void renew()} disabled={busy} aria-busy={renewing} data-renew="">
            {renewing ? "Шинэ асуулт бэлдэж байна…" : <>Шинэ асуулт <CreditCost action="reading-retry" cost={practice.renew.credits} upTo compact /></>}
          </button> : null}
          <button type="button" className={styles.linkButton} onClick={onBack}>Бусад дасгал</button>
        </div>
      </section>
    </div>
  </div>;
}

/**
 * The practice on paper, saved as a PDF from the browser's print dialog. Each passage precedes its questions.
 * The key and explanations appear at the end after checking.
 */
function ReadingPdf({ practice, result, job, onDone }: { practice: RunnerPractice; result: ReadingGrade | null; job: number; onDone: (job: number) => void }) {
  const key = result ? new Map(result.results.map(item => [item.id, item])) : null;
  const entries = practice.groups.flatMap(group => group.questions.map(question => ({ group, question })));
  const numbers = new Map(entries.map((entry, index) => [entry.question.id, index + 1]));
  const blank = <span className="ps-blank">&nbsp;</span>;
  const gapped = (prompt: string) => { const [before, after = ""] = prompt.split(GAP); return <>{before}{blank}{after}</>; };
  const sections = runnerSections(practice);
  return <PrintSheet title={practice.title} job={job} onDone={onDone}>
    <header className="ps-head" lang="en">
      <h1>{practice.title}</h1>
      <p lang="mn">{[...practice.meta.filter(Boolean), `${entries.length} асуулт`, `${practice.sections ? READING_SAMPLE.minutes : READING_LIMITS.minutes} минут`].join(" · ")}</p>
    </header>
    {sections.map((section, index) => <section key={index} className={index > 0 ? "ps-page" : undefined} lang="en">
      {practice.sections ? <h2 className="ps-section">{section.title}</h2> : null}
      <div>{section.paragraphs.map((paragraph, index) => <div key={index} className="ps-para"><b>{paragraphLabel(index)}</b><p>{paragraph}</p></div>)}</div>
      <div className="ps-page">
        {section.groups.map((group, groupIndex) => {
          const first = numbers.get(group.questions[0].id) ?? 1, last = first + group.questions.length - 1;
          const choices = group.options && group.labels !== "paragraph" && !group.pick ? group.options : null;
          return <div key={groupIndex} className="ps-group">
            <h3>{range(first, last)}</h3>
            <p>{group.instruction}{group.limit ? <> <b>{group.limit}</b></> : null}</p>
            {choices ? <div className="ps-box">
              {group.heading ? <p>{group.heading}</p> : null}
              <ul className="ps-options">{choices.map((option, index) => <li key={index}><b>{matchLabel(group, index)}</b><span>{option}</span></li>)}</ul>
            </div> : group.heading ? <p><b>{group.heading}</b></p> : null}
            {/* eslint-disable-next-line @next/next/no-img-element -- the printed copy needs the plain SVG file. */}
            {group.figure ? <img src={group.figure.src} alt={group.figure.alt} width={group.figure.width} height={group.figure.height} style={{ display: "block", width: "100%", maxWidth: "14cm", height: "auto", margin: "0 auto 8px" }} /> : null}
            {group.pick ? <ol className="ps-list"><li className="ps-q">
              <span className="ps-num">{first}–{last}.</span>
              <div className="ps-body"><p>{group.questions[0].prompt}</p><ul className="ps-options">{(group.options ?? []).map((option, index) => <li key={index}><b>☐ {matchLabel(group, index)}.</b><span>{option}</span></li>)}</ul></div>
            </li></ol> : group.format === "words" ? <p>{group.questions.map(question => {
              const [before, after = ""] = question.prompt.split(GAP);
              return <Fragment key={question.id}>{before}<span className="ps-blank" style={{ minWidth: `${(question.kind === "gap" && question.letters ? question.letters : 3) * 0.75 + 0.6}em` }}><sup>{numbers.get(question.id)}</sup></span>{after}</Fragment>;
            })}</p> : <ol className="ps-list">{group.questions.map(question => <li key={question.id} className="ps-q">
              <span className="ps-num">{numbers.get(question.id)}.</span>
              <div className="ps-body">
                {question.kind === "tfng" ? <><p>{question.prompt}</p><div className="ps-inline">{statementLabels(group).map(option => <span key={option}>☐ {option}</span>)}</div></>
                  : question.kind === "choice" ? <><p>{question.prompt}</p><ul className="ps-options">{question.options.map((option, index) => <li key={index}><b>{optionLetter(index)}.</b><span>{option}</span></li>)}</ul></>
                    : question.prompt.includes(GAP) ? <p>{gapped(question.prompt)}</p>
                      : <p>{question.prompt} {blank}</p>}
              </div>
            </li>)}</ol>}
          </div>;
        })}
      </div>
    </section>)}
    {key ? <section className="ps-page ps-key" data-print-key="">
      <h2 className="ps-section" lang="en">Answers</h2>
      <ol className="ps-list">{entries.map(({ group, question }) => {
        const item = key.get(question.id);
        return item ? <li key={question.id} className="ps-q">
          <span className="ps-num">{numbers.get(question.id)}.</span>
          <div className="ps-body"><p lang="en"><b>{answerDisplay(group, question, item)}</b></p><p>{item.explanation}</p></div>
        </li> : null;
      })}</ol>
    </section> : null}
  </PrintSheet>;
}

function highlight(paragraph: string, marks: Mark[], focus: string | null): ReactNode {
  const parts: ReactNode[] = [];
  let cursor = 0;
  for (const mark of marks) {
    if (mark.start > cursor) parts.push(<Fragment key={"t" + cursor}>{paragraph.slice(cursor, mark.start)}</Fragment>);
    parts.push(<mark key={"m" + mark.start} data-q={mark.ids.join(" ")} data-focus={focus && mark.ids.includes(focus) ? "" : undefined}><sup>{mark.labels.join(",")}</sup>{paragraph.slice(mark.start, mark.end)}</mark>);
    cursor = mark.end;
  }
  if (cursor < paragraph.length) parts.push(<Fragment key={"t" + cursor}>{paragraph.slice(cursor)}</Fragment>);
  return parts;
}

/** The correct answer as the paper prints it, with the option's words where there are any. */
function answerDisplay(group: PublicGroup, question: PublicQuestion, item: ResultItem) {
  if (question.kind === "choice") {
    const index = question.options.findIndex((_, i) => optionLetter(i) === item.answer);
    return index >= 0 ? `${item.answer}. ${question.options[index]}` : item.answer;
  }
  if (question.kind === "match" && group.options && group.labels !== "paragraph") {
    const index = group.options.findIndex((_, i) => matchLabel(group, i) === item.answer);
    return index >= 0 ? `${item.answer}. ${group.options[index]}` : item.answer;
  }
  return item.answer;
}

/**
 * TOEFL Complete the Words (2026-11-24): the group's prompts read in order are one paragraph, each ending at a word cut
 * in half; the box after it takes the missing letters (or the whole word) and is as wide as the letters it hides. After
 * a check each box is marked and the full words are listed under the paragraph.
 */
function WordsParagraph({ group, numbers, answers, results, locked, onAnswer }: {
  group: PublicGroup; numbers: Map<string, number>; answers: Record<string, ReadingAnswer>; results: Map<string, ResultItem>; locked: boolean;
  onAnswer: (id: string, value: ReadingAnswer | null) => void;
}) {
  const checked = group.questions.some(question => results.has(question.id));
  return <div className={styles.words} lang="en">
    <p>{group.questions.map(question => {
      const [before, after = ""] = question.prompt.split(GAP);
      const letters = question.kind === "gap" && question.letters ? question.letters : 3, result = results.get(question.id), value = answers[question.id];
      return <Fragment key={question.id}>{before}<span className={styles.wordGap} data-result={result ? result.correct ? "good" : "bad" : undefined}>
        <sup aria-hidden="true">{numbers.get(question.id)}</sup>
        <input type="text" value={typeof value === "string" ? value : ""} readOnly={locked} aria-label={`Question ${numbers.get(question.id)}: ${letters} letters missing`}
          placeholder={"_".repeat(letters)} autoComplete="off" autoCapitalize="off" spellCheck={false} maxLength={READING_LIMITS.answerChars}
          style={{ width: `${letters * 0.72 + 1.3}em` }} onChange={event => onAnswer(question.id, event.currentTarget.value)} />
      </span>{after}</Fragment>;
    })}</p>
    {checked ? <ol className={styles.wordKey} lang="mn">{group.questions.map(question => {
      const result = results.get(question.id);
      return result ? <li key={question.id} data-result={result.correct ? "good" : "bad"}><b>{numbers.get(question.id)}</b><span lang="en">{result.answer}</span>{result.correct ? " ✓" : ""}</li> : null;
    })}</ol> : null}
  </div>;
}

function QuestionItem({ question, number, group, paragraphs, value, result, locked, onAnswer, onShow }: {
  question: PublicQuestion; number: number; group: PublicGroup; paragraphs: number; value: ReadingAnswer | undefined; result: ResultItem | undefined;
  locked: boolean; onAnswer: (value: ReadingAnswer | null) => void; onShow: () => void;
}) {
  const label = `Question ${number}`;
  const select = () => <select className={styles.select} value={typeof value === "number" ? value : ""} disabled={locked} aria-label={label}
    onChange={event => onAnswer(event.currentTarget.value === "" ? null : Number(event.currentTarget.value))}>
    <option value="">—</option>
    {Array.from({ length: matchCount(group, paragraphs) }, (_, index) => <option key={index} value={index}>
      {matchLabel(group, index)}{group.options && group.labels !== "paragraph" ? `. ${group.options[index]}` : ""}
    </option>)}
  </select>;
  let body: ReactNode;
  if (question.kind === "tfng") {
    body = <fieldset className={styles.tfng}>
      <legend>{question.prompt}</legend>
      <div>{statementLabels(group).map((option, index) => <label key={option} data-chosen={value === index ? "" : undefined} data-correct={result && result.answer === option ? "" : undefined}>
        <input type="radio" name={"rl-" + question.id} checked={value === index} disabled={locked} onChange={() => onAnswer(index)} />{option}
      </label>)}</div>
    </fieldset>;
  } else if (question.kind === "choice") {
    body = <fieldset className={styles.choice}>
      <legend>{question.prompt}</legend>
      {question.options.map((option, index) => <label key={index} data-chosen={value === index ? "" : undefined} data-correct={result && result.answer === optionLetter(index) ? "" : undefined}>
        <input type="radio" name={"rl-" + question.id} checked={value === index} disabled={locked} onChange={() => onAnswer(index)} />
        <span className={styles.optionLetter}>{optionLetter(index)}</span><span>{option}</span>
      </label>)}
    </fieldset>;
  } else if (question.kind === "gap") {
    const [before, after = ""] = question.prompt.split(GAP);
    body = <p className={styles.gap}>{before}<input type="text" value={typeof value === "string" ? value : ""} readOnly={locked} aria-label={label} autoComplete="off" autoCapitalize="off" spellCheck={false}
      maxLength={READING_LIMITS.answerChars} onChange={event => onAnswer(event.currentTarget.value)} />{after}</p>;
  } else if (question.prompt.includes(GAP)) {
    const [before, after = ""] = question.prompt.split(GAP);
    body = <p className={styles.gap}>{before}{select()}{after}</p>;
  } else {
    body = <div className={styles.match}><span>{question.prompt}</span>{select()}</div>;
  }
  return <li className={styles.item} data-result={result ? result.correct ? "good" : "bad" : undefined} lang="en">
    <span className={styles.num}>{number}</span>
    <div className={styles.itemBody}>
      {body}
      {result ? <div className={styles.feedback} lang="mn">
        <p><b>{result.correct ? "Зөв." : "Зөв хариулт:"}</b>{result.correct ? null : <span lang="en"> {answerDisplay(group, question, result)}</span>}</p>
        <p>{result.explanation}</p>
        {result.evidence ? <button type="button" className={styles.linkButton} onClick={onShow}><Icon name="search" size={15} />Текстээс харах</button> : null}
      </div> : null}
    </div>
  </li>;
}

/**
 * IELTS "Choose TWO letters" (2026-11-30, the offline Academic Reading papers): one prompt and one lettered list for two
 * numbers. The student ticks as many letters as the group has questions; they are kept on the group's questions in letter
 * order, and each key letter among them earns its mark whichever number holds it (`gradeReading`).
 */
function PickItem({ group, numbers, answers, results, locked, onAnswer, onShow }: {
  group: PublicGroup; numbers: Map<string, number>; answers: Record<string, ReadingAnswer>; results: Map<string, ResultItem>; locked: boolean;
  onAnswer: (values: [id: string, value: ReadingAnswer | null][]) => void; onShow: (id: string) => void;
}) {
  const ids = group.questions.map(question => question.id);
  const chosen = [...new Set(ids.map(id => answers[id]).filter((value): value is number => typeof value === "number"))].sort((a, b) => a - b);
  const full = chosen.length >= ids.length;
  const items = ids.flatMap(id => { const item = results.get(id); return item ? [item] : []; });
  const keys = new Set(items.map(item => item.answer));
  const good = items.filter(item => item.correct).length;
  const first = numbers.get(ids[0]) ?? 0, last = numbers.get(ids[ids.length - 1]) ?? first;
  const toggle = (index: number) => {
    const next = chosen.includes(index) ? chosen.filter(value => value !== index) : full ? chosen : [...chosen, index].sort((a, b) => a - b);
    onAnswer(ids.map((id, position) => [id, next[position] ?? null]));
  };
  return <li className={styles.item} data-result={items.length ? good === ids.length ? "good" : "bad" : undefined} lang="en">
    <span className={styles.num} data-range="">{first}–{last}</span>
    <div className={styles.itemBody}>
      <fieldset className={styles.choice}>
        <legend>{group.questions[0]?.prompt}</legend>
        {(group.options ?? []).map((option, index) => <label key={index} data-chosen={chosen.includes(index) ? "" : undefined} data-correct={keys.has(matchLabel(group, index)) ? "" : undefined}>
          <input type="checkbox" checked={chosen.includes(index)} disabled={locked || (full && !chosen.includes(index))} onChange={() => toggle(index)} />
          <span className={styles.optionLetter}>{matchLabel(group, index)}</span><span>{option}</span>
        </label>)}
      </fieldset>
      {items.length ? <div className={styles.feedback} lang="mn">
        <p><b>{good}/{ids.length} зөв.</b> Зөв хариулт: <span lang="en">{[...keys].sort().join(", ")}</span></p>
        {items.map(item => <Fragment key={item.id}>
          <p><b lang="en">{item.answer}.</b> {item.explanation}</p>
          {item.evidence ? <button type="button" className={styles.linkButton} onClick={() => onShow(item.id)}><Icon name="search" size={15} />Текстээс харах</button> : null}
        </Fragment>)}
      </div> : null}
    </div>
  </li>;
}

async function jsonObject(response: Response): Promise<Record<string, unknown>> {
  const data: unknown = await response.json().catch(() => ({}));
  return data && typeof data === "object" && !Array.isArray(data) ? data as Record<string, unknown> : {};
}
