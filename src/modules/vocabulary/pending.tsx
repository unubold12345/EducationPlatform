"use client";
import { useEffect, useState } from "react";
import { Icon } from "@/modules/workspace/icons";
import { CreditCost, useCredits } from "@/modules/credits/client";
import { readReceipt, vocabularyTranslateCredits } from "@/modules/credits/pricing";
import { IMPORT_LANGUAGES, VOCABULARY_LIMITS, type ImportLanguage, type VocabularyDeck } from "./contracts";
import { INBOX_LIMITS, cleanCaughtTerm, type InboxSaveReply, type InboxTranslateReply, type InboxWord } from "./inbox";
import { failure, readStored, sendJson, VOCABULARY_API, writeStored } from "./api";
import type { Confirm } from "./modal";
import styles from "./vocabulary.module.css";

const LANGUAGE_LABEL: Record<ImportLanguage, string> = { mn: "Монгол", en: "English" };
const NEW_DECK = "new", NO_DECK = "none";
/** What the student changed on a waiting word, kept in this browser until it is saved or removed. */
type Draft = { term: string; translation: string; picked: boolean };
export const pendingKey = (userId: string) => `education-vocabulary-pending-v1:${userId}`;

function storedDrafts(userId: string): Record<string, Draft> {
  const value = readStored<Record<string, Draft>>(pendingKey(userId));
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return Object.fromEntries(Object.entries(value).filter(([, draft]) => draft && typeof draft.term === "string" && typeof draft.translation === "string" && typeof draft.picked === "boolean"));
}

/**
 * «Хүлээгдэж буй үгс» (owner request 2026-12-17): words caught in a sitting, practice or the Workshop wait here for a
 * translation. The student types one, or asks AI for credits (closed during a timed sitting), then saves the chosen
 * words to the bank, where its size and duplicate rules apply.
 */
export function PendingPanel({ userId, words, decks, room, full, onTranslated, onSaved, onRemoved, confirm }: {
  userId: string; words: InboxWord[]; decks: VocabularyDeck[]; room: number; full: boolean;
  onTranslated: (reply: InboxTranslateReply) => void; onSaved: (reply: InboxSaveReply) => void; onRemoved: (ids: string[]) => void; confirm: Confirm;
}) {
  const [drafts, setDrafts] = useState<Record<string, Draft>>({});
  const [language, setLanguage] = useState<ImportLanguage>("mn");
  const [deck, setDeck] = useState(NO_DECK);
  const [deckName, setDeckName] = useState("");
  const [busy, setBusy] = useState<null | "translate" | "save" | "delete">(null);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState("");
  const { apply } = useCredits();

  // Edits made before a reload come back once the page is in the browser.
  useEffect(() => {
    const stored = storedDrafts(userId);
    const timer = setTimeout(() => setDrafts(stored), 0);
    return () => clearTimeout(timer);
  }, [userId]);

  const row = (word: InboxWord): Draft => drafts[word.id] ?? { term: word.term, translation: word.translation ?? "", picked: true };
  const rows = words.map(word => ({ word, ...row(word) }));
  const picked = rows.filter(item => item.picked);
  const termOf = (item: { term: string }) => cleanCaughtTerm(item.term);
  // AI writes only the missing translations, at most one request's worth at a time.
  const untranslated = picked.filter(item => termOf(item) && !item.translation.trim()).slice(0, INBOX_LIMITS.translateWords);
  const ready = picked.filter(item => termOf(item) && item.translation.trim());
  const price = vocabularyTranslateCredits(untranslated.reduce((sum, item) => sum + termOf(item)!.length, 0), untranslated.length);
  const over = Math.max(0, ready.length - room);
  const allPicked = rows.length > 0 && rows.every(item => item.picked);

  function keep(next: Record<string, Draft>) {
    // Only words still waiting are kept, so the stored list never outgrows the page's.
    const live = new Set(words.map(word => word.id));
    const trimmed = Object.fromEntries(Object.entries(next).filter(([id]) => live.has(id)));
    setDrafts(trimmed);
    writeStored(pendingKey(userId), Object.keys(trimmed).length ? trimmed : null);
  }
  function edit(word: InboxWord, change: Partial<Draft>) {
    keep({ ...drafts, [word.id]: { ...row(word), ...change } });
  }

  async function translate() {
    if (busy || !untranslated.length) return;
    setBusy("translate"); setError(""); setReceipt("");
    try {
      const reply = await sendJson<InboxTranslateReply>(VOCABULARY_API + "/inbox/translate", {
        items: untranslated.map(item => ({ id: item.word.id, term: termOf(item)! })), language,
      }, "POST", 90_000);
      apply(reply);
      const next = { ...drafts };
      for (const item of untranslated) next[item.word.id] = { term: item.term, translation: item.translation, picked: item.picked };
      for (const done of reply.translations) if (next[done.id]) next[done.id] = { ...next[done.id], translation: done.translation };
      keep(next);
      onTranslated(reply);
      const paid = readReceipt(reply);
      setReceipt([`${reply.translated} үг орчууллаа.`, reply.missed.length ? `${reply.missed.length} үгийг орчуулж чадсангүй, гараар бичнэ үү.` : "", paid ? `${paid.spent} кредит зарцууллаа.` : ""].filter(Boolean).join(" "));
    } catch (reason) {
      setError(failure(reason, "AI орчуулж чадсангүй. Дахин оролдоно уу."));
    } finally { setBusy(null); }
  }

  async function save() {
    if (busy || !ready.length || over || full) return;
    const name = deckName.trim();
    if (deck === NEW_DECK && !name) { setError("Шинэ багцын нэрээ бичнэ үү."); return; }
    setBusy("save"); setError(""); setReceipt("");
    try {
      const reply = await sendJson<InboxSaveReply>(VOCABULARY_API + "/inbox/save", {
        items: ready.map(item => ({ id: item.word.id, term: termOf(item)!, translation: item.translation.trim() })),
        ...(deck === NEW_DECK ? { deckName: name } : deck === NO_DECK ? {} : { deckId: deck }),
      }, "POST", 30_000);
      const removed = new Set(reply.removed);
      keep(Object.fromEntries(Object.entries(drafts).filter(([id]) => !removed.has(id))));
      if (deck === NEW_DECK && reply.deck) { setDeck(reply.deck.id); setDeckName(""); }
      onSaved(reply);
    } catch (reason) {
      setError(failure(reason, "Үгсийг хадгалж чадсангүй. Дахин оролдоно уу."));
    } finally { setBusy(null); }
  }

  async function remove(ids: string[], title: string) {
    if (busy || !ids.length) return;
    const answer = await confirm({ title, text: "Орчуулаагүй, хадгалаагүй үг жагсаалтаас устана.", choices: [{ value: "delete", label: "Устгах", tone: "danger" }] });
    if (answer !== "delete") return;
    setBusy("delete"); setError("");
    try {
      await sendJson<{ removed: number }>(VOCABULARY_API + "/inbox/delete", { ids });
      const gone = new Set(ids);
      keep(Object.fromEntries(Object.entries(drafts).filter(([id]) => !gone.has(id))));
      onRemoved(ids);
    } catch (reason) {
      setError(failure(reason, "Үгийг устгаж чадсангүй. Дахин оролдоно уу."));
    } finally { setBusy(null); }
  }

  return <section className={`${styles.panel} ${styles.pending}`} id="pending" aria-labelledby="voc-pending-heading" data-panel="pending">
    <div className={styles.panelHead}>
      <span className={styles.panelIcon} aria-hidden="true"><Icon name="clock" size={19} /></span>
      <div>
        <h2 id="voc-pending-heading">Хүлээгдэж буй үгс <span className={styles.pendingCount}>{words.length}</span></h2>
        <p>Шалгалт, дадлага, Workshop-оос нэмсэн үгс. Орчуулгаа бичээд эсвэл AI-аар орчуулаад сандаа хадгална уу.</p>
      </div>
    </div>
    <div className={styles.reviewBar}>
      <label className={styles.check}><input type="checkbox" checked={allPicked} disabled={Boolean(busy)}
        onChange={() => keep(Object.fromEntries(words.map(word => [word.id, { ...row(word), picked: !allPicked }])))} /><span>Бүгдийг сонгох</span></label>
      <div className={styles.pendingAi}>
        <div className={styles.segmented} role="group" aria-label="AI орчуулгын хэл">
          {IMPORT_LANGUAGES.map(value => <button key={value} type="button" aria-pressed={language === value} className={language === value ? styles.segmentActive : undefined} onClick={() => setLanguage(value)} disabled={Boolean(busy)}>{LANGUAGE_LABEL[value]}</button>)}
        </div>
        <span className={styles.pendingRun}>
          <button type="button" className={styles.ghost} onClick={() => void translate()} disabled={Boolean(busy) || !untranslated.length} aria-busy={busy === "translate"} data-pending-translate="">
            {busy === "translate" ? <><i className={styles.spinner} aria-hidden="true" />Орчуулж байна…</> : <><Icon name="spark" size={16} />AI орчуулга{untranslated.length ? ` (${untranslated.length})` : ""}</>}
          </button>
          {untranslated.length ? <CreditCost action="vocabulary-translate" cost={price} compact /> : null}
        </span>
      </div>
    </div>
    <ul className={`${styles.candidates} ${styles.pendingList}`}>
      {rows.map(item => <li key={item.word.id} className={item.picked ? undefined : styles.candidateOff} data-pending={item.word.term}>
        <label className={styles.check}><input type="checkbox" checked={item.picked} onChange={() => edit(item.word, { picked: !item.picked })} aria-label={`${item.word.term} үгийг сонгох`} disabled={Boolean(busy)} /></label>
        <input className={styles.candidateTerm} value={item.term} onChange={event => edit(item.word, { term: event.target.value })} maxLength={VOCABULARY_LIMITS.term} aria-label="Үг" disabled={Boolean(busy)} />
        <input value={item.translation} onChange={event => edit(item.word, { translation: event.target.value })} maxLength={VOCABULARY_LIMITS.translation} placeholder="Орчуулга" aria-label={`${item.word.term} үгийн орчуулга`} disabled={Boolean(busy)} />
        <button type="button" className={styles.rowAction} onClick={() => void remove([item.word.id], `“${item.word.term}” үгийг жагсаалтаас устгах уу?`)} aria-label={`${item.word.term} үгийг устгах`} title="Устгах" disabled={Boolean(busy)}><Icon name="close" size={16} /></button>
        {item.word.sourceName ? <p className={styles.pendingSource}>{item.word.sourceName}</p> : null}
      </li>)}
    </ul>
    {over ? <p className={styles.error} role="alert">Санд {room} үгийн зай үлдсэн. {over} үгийн сонголтыг болиулна уу.</p> : null}
    {error ? <p className={styles.error} role="alert">{error}</p> : null}
    {receipt ? <p className={styles.status} role="status">{receipt}</p> : null}
    <div className={styles.reviewFoot}>
      <span>{ready.length} үг хадгалахад бэлэн</span>
      <button type="button" className={styles.ghost} onClick={() => void remove(picked.map(item => item.word.id), `Сонгосон ${picked.length} үгийг устгах уу?`)} disabled={Boolean(busy) || !picked.length}>Сонгосныг устгах</button>
      <label className={styles.pendingDeck}><span className="sr-only">Хадгалах багц</span>
        <select value={deck} onChange={event => setDeck(event.target.value)} disabled={Boolean(busy)} aria-label="Хадгалах багц">
          <option value={NO_DECK}>Багцгүй</option>
          {decks.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
          <option value={NEW_DECK}>Шинэ багц үүсгэх</option>
        </select>
      </label>
      {deck === NEW_DECK ? <label className={styles.pendingDeck}><span className="sr-only">Шинэ багцын нэр</span>
        <input value={deckName} onChange={event => setDeckName(event.target.value)} maxLength={VOCABULARY_LIMITS.deckName} placeholder="Шинэ багцын нэр" aria-label="Шинэ багцын нэр" disabled={Boolean(busy)} />
      </label> : null}
      <button type="button" className={styles.primary} onClick={() => void save()} disabled={Boolean(busy) || !ready.length || over > 0 || full} aria-busy={busy === "save"} data-pending-save="">
        {busy === "save" ? <><i className={styles.spinner} aria-hidden="true" />Хадгалж байна…</> : <><Icon name="check" size={17} />{ready.length} үг санд хадгалах</>}
      </button>
    </div>
  </section>;
}
