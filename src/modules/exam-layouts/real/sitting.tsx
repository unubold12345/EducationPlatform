"use client";
// A real mock's stage in layout 1 or 5, answered in the page only: nothing is saved, no attempt exists and the
// recordings do not play (they are served to a sitting only). The stage pages are the real components; layout 5 is the
// sitting's own list layout (sheet.tsx), layout 1 a frame put around them.
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { SittingFrame, SittingRows, sheetRows, type SheetChrome, type SheetProps } from "@/modules/exams/sheet";
import { JlptSection } from "@/modules/exams/jlpt/section";
import { HskSection } from "@/modules/exams/hsk/section";
import { TopikSection } from "@/modules/exams/topik/section";
import { ToeflSection } from "@/modules/exams/toefl/section";
import { layoutOptions } from "../options";
import { previewPrograms, realOptions, type RealOption } from "./catalog";
import { BoothFrame, FrameExtras } from "./frames";
import type { PreviewExam } from "./load";
import { EeshPage, PREVIEW_ATTEMPT, StandardPage } from "./pages";
import "../exam-layouts.css";

const boothFrame = (props: SheetProps) => <BoothFrame {...props} />;
const time = (seconds: number) => String(Math.floor(seconds / 60)).padStart(2, "0") + ":" + String(seconds % 60).padStart(2, "0");

export function RealSitting({ option, exam }: { option: RealOption; exam: PreviewExam }) {
  const { stage } = exam;
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [flags, setFlags] = useState<string[]>([]);
  const [remaining, setRemaining] = useState(stage.seconds);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const tick = setInterval(() => setRemaining(left => Math.max(0, left - 1)), 1000);
    return () => clearInterval(tick);
  }, []);
  const onChange = useCallback((id: string, value: string) => setAnswers(current => ({ ...current, [id]: value })), []);
  const onFlag = useCallback((id: string) => setFlags(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]), []);
  const elapsed = Math.max(0, stage.seconds - remaining);
  const numbered = exam.program === "jlpt" || exam.program === "hsk" || exam.program === "topik";
  const rows = useMemo(() => sheetRows(stage.questions, answers, numbered), [stage, answers, numbered]);

  const clock = <div className="exam-clock"><span role="timer" aria-label="Үлдсэн хугацаа" className={remaining <= 300 ? "urgent" : ""}>{hidden && remaining > 300 ? "Цаг нуугдсан" : time(remaining)}</span>{remaining > 300 ? <button type="button" onClick={() => setHidden(v => !v)}>{hidden ? "Харуулах" : "Нуух"}</button> : null}</div>;
  const end = <button type="button" className="text-link exam-end-link" title="Урьдчилан харахад идэвхгүй">Шалгалтыг дуусгах</button>;
  const chrome: SheetChrome = { title: exam.title, stageIndex: exam.stageIndex, timeline: exam.timeline, instructions: stage.instructions, clock, status: "Хадгалсан", end };
  const shared = { stage, slug: exam.slug, attemptId: PREVIEW_ATTEMPT, elapsed, answers, flags, disabled: false, onChange, onFlag, chrome };
  const page = { exam, stage, answers, flags, elapsed, remaining, onChange, onFlag, chrome };
  const content = exam.program === "hsk" ? <HskSection {...shared} version={exam.audioRevision} />
    : exam.program === "topik" ? <TopikSection {...shared} />
    : exam.program === "toefl" ? <ToeflSection {...shared} remaining={remaining} onRecording={() => {}} />
    : exam.program === "jlpt" ? <JlptSection {...shared} version={exam.audioRevision} />
    : exam.program === "entrance" ? <EeshPage {...page} />
    : <StandardPage {...page} />;

  return <FrameExtras.Provider value={{ option }}>
    <SittingRows.Provider value={{ rows, onFlag }}>
      <SittingFrame.Provider value={option === 1 ? boothFrame : null}>
        <div className={"exam-session sheet-session xr-session xr-" + exam.program}>{content}</div>
      </SittingFrame.Provider>
    </SittingRows.Provider>
    <RealPill option={option} exam={exam} />
  </FrameExtras.Provider>;
}

/** Preview only: switch layout, mock and stage. */
function RealPill({ option, exam }: { option: RealOption; exam: PreviewExam }) {
  const [open, setOpen] = useState(false);
  const name = layoutOptions.find(item => item.n === option)?.name ?? "";
  const href = (layout: number, slug: string, stage = 0) => `/exam-layouts/${layout}/${slug}${stage ? "?stage=" + stage : ""}`;
  return <div className="xl-pill xr-pill" data-open={open ? "" : undefined}>
    <button type="button" className="xl-pill-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>Загвар {option} · {name} · {exam.title}</button>
    {open ? <div className="xl-pill-menu xr-pill-menu">
      <nav aria-label="Загварууд" className="xr-pill-layouts">{realOptions.map(n => <Link key={n} href={href(n, exam.slug, exam.stageIndex)} aria-current={n === option ? "page" : undefined}><b>{n}</b>{layoutOptions.find(item => item.n === n)?.name}</Link>)}</nav>
      <p className="xr-pill-label">Хэсэг</p>
      <nav aria-label="Хэсгүүд" className="xr-pill-stages">{exam.timeline.map((stage, i) => <Link key={stage.title + i} href={href(option, exam.slug, i)} aria-current={i === exam.stageIndex ? "page" : undefined}><b>{i + 1}</b>{stage.title}</Link>)}</nav>
      <p className="xr-pill-label">Шалгалт</p>
      <nav aria-label="Шалгалтууд" className="xr-pill-exams">{previewPrograms.map(program => <div key={program.program}><span>{program.name}</span>{program.mocks.map(mock => <Link key={mock.slug} href={href(option, mock.slug)} aria-current={mock.slug === exam.slug ? "page" : undefined}>{mock.label}</Link>)}</div>)}</nav>
      <Link className="xl-pill-all" href="/exam-layouts">Бүх загвар</Link>
    </div> : null}
  </div>;
}
