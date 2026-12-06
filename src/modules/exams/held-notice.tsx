"use client";
import type { Resume } from "./local-draft";
import "./held-notice.css";

export type HeldResume = Exclude<Resume, { kind: "none" }>;

/** Says what happened to the answers this device was still holding when the sitting was opened. */
export function HeldNotice({ resume, onClose }: { resume: HeldResume | null; onClose: () => void }) {
  if (!resume || !resume.count) return null;
  if (resume.kind === "restore") return <div className="notice exam-held-notice" role="status">
    <p>{resume.count} хариуг энэ төхөөрөмжөөс сэргээлээ.</p><button type="button" className="text-link" onClick={onClose}>Хаах</button>
  </div>;
  function download() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(resume!.responses, null, 2)], { type: "application/json" }));
    const link = document.createElement("a"); link.href = url; link.download = "unsent-exam-answers.json"; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return <div className="notice exam-held-notice" role="alert">
    <p>Цаг дуусахаас өмнө хадгалагдаж амжаагүй {resume.count} хариу тооцогдсонгүй.</p>
    <button type="button" className="text-link" onClick={download}>Хариугаа татах ↓</button><button type="button" className="text-link" onClick={onClose}>Хаах</button>
  </div>;
}
