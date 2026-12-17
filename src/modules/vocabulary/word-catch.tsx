"use client";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Icon } from "@/modules/workspace/icons";
import { VOCABULARY_LIMITS } from "./contracts";
import { cleanCaughtTerm, type InboxAddReply } from "./inbox";
import { failure, sendJson, VOCABULARY_API } from "./api";
import styles from "./word-catch.module.css";

/** Pages can name what the student is working on (a mock's title) on any element; otherwise the tab's title is used. */
export const WORD_SOURCE_ATTRIBUTE = "data-word-source";

function pageSource() {
  const named = document.querySelector(`[${WORD_SOURCE_ATTRIBUTE}]`)?.getAttribute(WORD_SOURCE_ATTRIBUTE)?.trim();
  return named || document.title.replace(/\s*\|\s*Edulab\s*$/, "").trim();
}
function selectedText() {
  const text = window.getSelection()?.toString() ?? "";
  return text.length > VOCABULARY_LIMITS.term * 2 ? "" : cleanCaughtTerm(text) ?? "";
}

/**
 * The add-word box (owner request 2026-12-17): one small input in a timed sitting (`inline`, in the sitting's bar),
 * practice and the Workshop (`float`, a corner button). The word waits in Vocabulary → «Хүлээгдэж буй үгс» until the
 * student gives it a translation; nothing is translated here. Text selected on the page fills the input.
 */
export function WordCatch({ variant, source }: { variant: "inline" | "float"; source?: string }) {
  const [open, setOpen] = useState(false);
  const [term, setTerm] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<{ tone: "ok" | "bad"; text: string } | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  // The selection is read when the button is pressed, before the click can move focus away from the text.
  const picked = useRef("");
  const id = useId();

  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    input.current?.select();
    // A press anywhere else closes the box; what was typed stays for the next time.
    const away = (event: PointerEvent) => { if (!root.current?.contains(event.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  function toggle() {
    if (open) { setOpen(false); return; }
    if (picked.current) setTerm(picked.current);
    picked.current = "";
    setNote(null);
    setOpen(true);
  }
  function close() {
    setOpen(false);
    button.current?.focus();
  }
  // The page's own keys (J/K, A–E, arrows, F) never see what is typed here.
  function keys(event: KeyboardEvent) {
    event.stopPropagation();
    if (event.key === "Escape") { event.preventDefault(); close(); }
  }

  async function add(event: FormEvent) {
    event.preventDefault();
    const clean = cleanCaughtTerm(term);
    if (busy || !clean) return;
    setBusy(true); setNote(null);
    try {
      const reply = await sendJson<InboxAddReply>(VOCABULARY_API + "/inbox", { term: clean, source: source || pageSource() });
      setNote({ tone: "ok", text: reply.already ? `“${reply.word.term}” жагсаалтад аль хэдийн байна.` : `“${reply.word.term}” нэмэгдлээ · ${reply.pending} үг хүлээгдэж байна.` });
      setTerm("");
    } catch (reason) {
      setNote({ tone: "bad", text: failure(reason, "Үгийг нэмж чадсангүй. Дахин оролдоно уу.") });
    } finally {
      setBusy(false);
      // Focus stays in the box for the next word (and for Escape).
      input.current?.focus();
    }
  }

  return <div ref={root} className={`${styles.catch} ${variant === "float" ? styles.float : styles.inline}`} data-word-catch={variant}>
    <button ref={button} type="button" className={styles.trigger} aria-expanded={open} aria-controls={id} title="Мэдэхгүй үгээ нэмэх"
      onPointerDown={() => { if (!open) picked.current = selectedText(); }} onClick={toggle}>
      <Icon name="plus" size={variant === "float" ? 17 : 14} /><span>Үг</span>
    </button>
    {open ? <div id={id} className={styles.box} role="dialog" aria-modal="false" aria-label="Үг нэмэх" onKeyDown={keys}>
      <form className={styles.form} onSubmit={add}>
        <input ref={input} value={term} onChange={event => setTerm(event.target.value)} maxLength={VOCABULARY_LIMITS.term}
          placeholder="Үг эсвэл хэллэг" aria-label="Нэмэх үг" autoComplete="off" autoCapitalize="off" spellCheck={false} enterKeyHint="done" readOnly={busy} />
        <button type="submit" className={styles.add} disabled={busy || !term.trim()} aria-busy={busy}>Нэмэх</button>
      </form>
      {note ? <p className={note.tone === "bad" ? styles.bad : styles.ok} role={note.tone === "bad" ? "alert" : "status"}>{note.text}</p> : null}
      {/* A timed sitting stays on its page: the list is opened from Vocabulary afterwards. */}
      {variant === "float" ? <Link className={styles.more} href="/workspace/vocabulary#pending">Орчуулаад санд хадгалах →</Link> : null}
    </div> : null}
  </div>;
}
