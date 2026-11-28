"use client";
import { useState } from "react";
import { CreditCost, useCredits } from "@/modules/credits/client";
import { creditCost } from "@/modules/credits/pricing";
import { Modal } from "@/modules/vocabulary/modal";
import { ProcessingOverlay } from "@/modules/workspace/processing";
import { ExpertReport } from "@/modules/writing-lab/expert-client";
import { STRONG_LIMITS, scoreText, type SavedExpertReview } from "@/modules/writing-lab/expert";
import { countWords } from "@/modules/writing-lab/contracts";
import type { PaceKey } from "./catalog";
// The same block as a finished IELTS mock's essays, so the two look and read alike.
import styles from "@/modules/exams/ai-grading/grade.module.css";

type Essay = { id: string; label: string; text: string };
type Saved = SavedExpertReview & { questionId: string };

/**
 * The end of a Writing run in Цагийн менежмент (owner 2026-11-28): each task can go to the Essay Studio's full review
 * («Бүрэн үнэлгээ») for credits, as in the studio. The server reads the task from the mock and decides the price; the
 * report is saved with the studio's reviews.
 */
export function PaceEssayReviews({ exam, slug, section, essays }: { exam: PaceKey; slug: string; section: string; essays: Essay[] }) {
  const { apply } = useCredits();
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState<Saved[]>([]);
  const [open, setOpen] = useState<Saved | null>(null);
  if (!essays.length) return null;

  async function review(essay: Essay) {
    if (busy) return;
    if (!window.confirm(`${essay.label}-ийн бүрэн үнэлгээнд ${creditCost("writing-review")} кредит зарцуулна. Үргэлжлүүлэх үү?`)) return;
    setBusy(essay.id); setError("");
    try {
      const response = await fetch(`/api/labs/pace/review?exam=${exam}`, { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, section, questionId: essay.id, essay: essay.text }), signal: AbortSignal.timeout(235_000) });
      const body = await response.json().catch(() => null);
      if (response.status === 401) throw new Error("Нэвтрэх хугацаа дууссан. Дахин нэвтэрнэ үү.");
      if (!response.ok || !body?.review) throw new Error(typeof body?.error === "string" ? body.error : "Үнэлгээ хийж чадсангүй. Дахин оролдоно уу.");
      apply(body);
      const entry: Saved = { ...body.review, questionId: essay.id };
      setSaved(list => [entry, ...list]);
      setOpen(entry);
    } catch (reason) {
      setError(reason instanceof Error && reason.name !== "TimeoutError" && reason.name !== "AbortError" ? reason.message : "Үнэлгээний хугацаа хэтэрлээ. Бичих студийн түүхээс шалгана уу.");
    } finally { setBusy(null); }
  }

  return <section className={styles.reviews} aria-labelledby="pace-review-title" data-pace-reviews="">
    <ProcessingOverlay open={busy !== null} title="Бичвэрийг нарийвчлан үнэлж байна…"
      detail="Шалгуур бүрийн тайлбар, догол мөрийн зөвлөгөө, засвар, жишээ хариулт бичиж байна. 1–3 минут орно." />
    <h3 id="pace-review-title">Writing-ийн дэлгэрэнгүй тайлан</h3>
    {error ? <p className={styles.failed} role="alert">{error}</p> : null}
    <ul className={styles.essays}>{essays.map(essay => {
      const words = countWords(essay.text), short = words < STRONG_LIMITS.minWords;
      const done = saved.filter(entry => entry.questionId === essay.id);
      return <li key={essay.id} data-pace-review={essay.id}>
        <div className={styles.essayHead}><strong>{essay.label}</strong><span>{words} үг</span></div>
        <div className={styles.essayActions}>
          <button type="button" className="button secondary" disabled={!!busy || short} onClick={() => void review(essay)}
            title={short ? `Дор хаяж ${STRONG_LIMITS.minWords} үг хэрэгтэй` : undefined}>Бүрэн үнэлгээ <CreditCost action="writing-review" compact /></button>
        </div>
        {short ? <p className={styles.fine}>Дэлгэрэнгүй тайланд дор хаяж {STRONG_LIMITS.minWords} үг хэрэгтэй.</p> : null}
        {done.length ? <ul className={styles.saved} aria-label={`${essay.label} · тайлан`}>{done.map(entry => <li key={entry.id}>
          <button type="button" onClick={() => setOpen(entry)}><strong>{scoreText(entry.overall, entry.task)}</strong><span>Бүрэн үнэлгээ</span><em>Нээх →</em></button>
        </li>)}</ul> : null}
      </li>;
    })}</ul>
    {open ? <Modal labelledBy="pace-report-title" onClose={() => setOpen(null)}>
      <div className={styles.reportModal}><h2 id="pace-report-title" className={styles.hidden}>Бүрэн үнэлгээ · {open.title}</h2><ExpertReport saved={open} onClose={() => setOpen(null)} /></div>
    </Modal> : null}
  </section>;
}
