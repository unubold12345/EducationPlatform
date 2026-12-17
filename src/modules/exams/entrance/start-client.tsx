"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { MOCK_PRICE_LABEL, MOCK_PURCHASE_DAYS } from "../pricing";
import { tipClosedFor } from "@/modules/vocabulary/word-catch";
import { StartCountdown } from "../sitting-cover";

/** A compact start control for the imported ЭЕШ papers: one click, no preflight checklist. */
export function EntranceStart({ slug, hasAccess, loggedIn, activeAttemptId, free = false }: { slug: string; hasAccess: boolean; loggedIn: boolean; activeAttemptId?: string; free?: boolean }) {
  const router = useRouter();
  const busy = useRef(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(""), [open, setOpen] = useState("");
  // The 30 seconds before a new sitting (sitting-cover.tsx); an open sitting's clock is running, so it goes straight back.
  const [counting, setCounting] = useState(false);
  const tipRead = useRef(false);
  function begin() {
    if (activeAttemptId) { void start(); return; }
    setError(""); setOpen(""); setCounting(true);
  }
  async function start() {
    if (busy.current) return;
    busy.current = true; setPending(true); setError(""); setOpen("");
    try {
      const response = await fetch("/api/mock-attempts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ slug }), signal: AbortSignal.timeout(15000) });
      if (response.status === 401) { router.push("/login?next=" + encodeURIComponent("/exams/" + slug)); return; }
      if (response.status === 402) { router.push("/checkout/" + slug); return; }
      if (response.status === 409) {
        const refused = await response.json().catch(() => ({})) as { error?: string; open?: string };
        if (refused.open) { setCounting(false); setOpen(refused.open); setError(refused.error ?? "Өөр шалгалт нээлттэй байна."); return; }
      }
      if (!response.ok) throw Error("start");
      const data = await response.json() as { id: string };
      if (tipRead.current) tipClosedFor("/exams/attempts/" + data.id);
      router.push("/exams/attempts/" + data.id);
    } catch {
      setCounting(false);
      setError("Шалгалт нээгдсэнгүй. Холболтоо шалгаад дахин оролдоно уу.");
    } finally { busy.current = false; setPending(false); }
  }
  if (!hasAccess && free) return <div className="eesh-gate">
    <p className="eyebrow">Үнэгүй туршилт</p>
    <strong>₮0</strong>
    <p>Бүртгэлтэй бүх хүнд үнэгүй. Нэвтэрч ороод эхлүүлнэ.</p>
    <button type="button" className="button" onClick={() => router.push("/login?next=" + encodeURIComponent("/exams/" + slug))}>Нэвтэрч эхлэх →</button>
  </div>;
  if (!hasAccess) return <div className="eesh-gate">
    <p className="eyebrow">НЭГ ШАЛГАЛТЫН ЭРХ</p>
    <strong>{MOCK_PRICE_LABEL}</strong>
    <p>Энэ mock {MOCK_PURCHASE_DAYS} хоногийн турш нээлттэй. Эсвэл ЭЕШ сарын багц — бүх ЭЕШ mock хязгааргүй.</p>
    <button type="button" className="button" onClick={() => router.push(loggedIn ? "/checkout/" + slug : "/login?next=" + encodeURIComponent("/checkout/" + slug))}>Эрх авах →</button>
    <Link className="text-link" href="/subscribe/entrance">ЭЕШ багц үзэх</Link>
  </div>;
  return <div className="eesh-start">
    <button type="button" className="button eesh-start-button" onClick={begin} disabled={pending || counting}>{pending && !counting ? "Нээж байна…" : activeAttemptId ? "Үргэлжлүүлэх" : "Шалгалт эхлэх"} <span aria-hidden="true">→</span></button>
    <p className="fine-print">Цаг серверт хадгалагдана. Хариу автоматаар хадгалагдана.</p>
    {error ? <p className="error-message" role="alert">{error}{open ? <> <Link href={open}>Нээлттэй шалгалт руу очих</Link></> : null}</p> : null}
    {counting ? <StartCountdown onStart={() => void start()} onCancel={() => setCounting(false)} onTipClose={() => { tipRead.current = true; }} /> : null}
  </div>;
}
