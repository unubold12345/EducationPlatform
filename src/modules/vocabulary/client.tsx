"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Icon } from "@/modules/workspace/icons";
import {
  bankFullMessage, VOCABULARY_LIMITS, VOCABULARY_SPACE, vocabularyUpgrade, withGloss,
  type DeckColor, type StudyUpdate, type VocabularyDeck, type VocabularySpace, type VocabularyWord,
} from "./contracts";
import { SpacePanel } from "./space-panel";
import { isDue, reviewedToday, studyStatus } from "./study";
import { failure, readStored, request, sendJson, VOCABULARY_API, type Notice } from "./api";
import { useVoices } from "./speech";
import { Library, type LibraryActions, type QuizLaunch, type WordEdit } from "./library";
import { ImportPanel, scanKey, type SavedImport } from "./import-panel";
import { PendingPanel } from "./pending";
import type { InboxSaveReply, InboxTranslateReply, InboxWord } from "./inbox";
import { Quiz } from "./quiz-view";
import { StudyCard } from "./study-card";
import { useGloss } from "./gloss";
import { ConfirmModal, Modal, type Confirm, type ConfirmRequest } from "./modal";
import styles from "./vocabulary.module.css";

const UPGRADE = vocabularyUpgrade();
const number = (value: number) => value.toLocaleString("en-US");

export function Vocabulary({ userId, initialWords, initialDecks, initialInbox, space: initialSpace, now: loadedAt }: {
  userId: string; initialWords: VocabularyWord[]; initialDecks: VocabularyDeck[]; initialInbox: InboxWord[]; space: VocabularySpace; now: number;
}) {
  const [words, setWords] = useState(initialWords);
  // Words caught in a sitting, practice or the Workshop, waiting for a translation (2026-12-17).
  const [inbox, setInbox] = useState(initialInbox);
  const [decks, setDecks] = useState(initialDecks);
  const [now, setNow] = useState(loadedAt);
  // The bank size (free or plan bank plus permanent space bought with yellow credits); it grows after a purchase.
  const [space, setSpace] = useState(initialSpace);
  const limit = space.limit;
  const [panel, setPanel] = useState<null | "add" | "import" | "space">(null);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [quiz, setQuiz] = useState<QuizLaunch | null>(null);
  // Deletes and other steps that cannot be undone ask in a modal; the answer resolves the waiting action.
  const [asking, setAsking] = useState<{ request: ConfirmRequest; answer: (value: string | null) => void } | null>(null);
  const confirm: Confirm = request => new Promise(resolve => setAsking({ request, answer: resolve }));
  const { canSpeak } = useVoices();
  // Mongolian or English meanings (owner request 2026-11-29); the study card and the quiz get the words as shown.
  const [gloss, setGloss] = useGloss();
  const glossed = useMemo(() => withGloss(words, gloss), [words, gloss]);

  // A file scan that was not saved yet reopens its review list.
  useEffect(() => {
    const waiting = readStored<unknown>(scanKey(userId));
    const timer = setTimeout(() => { if (waiting) setPanel("import"); }, 0);
    return () => clearTimeout(timer);
  }, [userId]);

  const stats = useMemo(() => {
    const tally = { due: 0, fresh: 0, learning: 0, familiar: 0, mastered: 0, today: 0 };
    for (const word of words) {
      const status = studyStatus(word);
      if (status === "new") tally.fresh++; else tally[status]++;
      if (isDue(word, now)) tally.due++;
      if (reviewedToday(word, now)) tally.today++;
    }
    return tally;
  }, [words, now]);
  // The bank size comes from the server (free or the student's plan); the server enforces it again.
  const room = Math.max(0, limit - words.length);
  const full = room === 0;
  const share = (count: number) => words.length ? (count / words.length) * 100 + "%" : "0%";

  const ok = (text: string) => setNotice({ tone: "ok", text });
  function toggle(next: "add" | "import" | "space") {
    setNotice(null);
    setPanel(current => current === next ? null : next);
  }
  function openQuiz(launch: QuizLaunch) {
    setNotice(null);
    setQuiz(launch);
  }
  function applyStudy(updates: StudyUpdate[]) {
    const byId = new Map(updates.map(item => [item.id, item]));
    setWords(current => current.map(word => byId.has(word.id) ? { ...word, ...byId.get(word.id)! } : word));
  }
  /** Run one bulk change on the server, then mirror it in the list. Returns a message on failure. */
  async function bulk(body: Record<string, unknown>, mirror: () => void, done: (changed: number) => string) {
    try {
      const data = await sendJson<{ changed: number }>(VOCABULARY_API + "/words", body);
      mirror();
      ok(done(data.changed));
      return null;
    } catch (reason) {
      return failure(reason, "Үйлдлийг гүйцэтгэж чадсангүй. Дахин оролдоно уу.");
    }
  }

  const actions: LibraryActions = {
    async saveWord(id: string, fields: WordEdit) {
      try {
        const data = await sendJson<{ word: VocabularyWord }>(`${VOCABULARY_API}/words/${encodeURIComponent(id)}`, fields, "PATCH");
        setWords(current => current.map(word => word.id === id ? data.word : word));
        ok(`"${data.word.term}" шинэчлэгдлээ.`);
        return null;
      } catch (reason) {
        return failure(reason, "Үгийг шинэчилж чадсангүй. Дахин оролдоно уу.");
      }
    },
    async deleteWord(word: VocabularyWord) {
      const answer = await confirm({ title: `“${word.term}” үгийг устгах уу?`, text: "Үг болон түүний давталтын явц устана. Буцаах боломжгүй.", choices: [{ value: "delete", label: "Устгах", tone: "danger" }] });
      if (answer !== "delete") return null;
      try {
        await request<{ ok: true }>(`${VOCABULARY_API}/words/${encodeURIComponent(word.id)}`, { method: "DELETE" });
        setWords(current => current.filter(item => item.id !== word.id));
        ok(`"${word.term}" устгагдлаа.`);
        return null;
      } catch (reason) {
        return failure(reason, "Үгийг устгаж чадсангүй. Дахин оролдоно уу.");
      }
    },
    star(ids: string[], starred: boolean) {
      const set = new Set(ids);
      return bulk({ action: "star", ids, starred }, () => setWords(current => current.map(word => set.has(word.id) ? { ...word, starred } : word)),
        changed => starred ? `${changed} үгийг онцоллоо.` : `${changed} үгийг онцлохоо болилоо.`);
    },
    move(ids: string[], deckId: string | null) {
      const set = new Set(ids), name = decks.find(deck => deck.id === deckId)?.name;
      return bulk({ action: "move", ids, deckId }, () => setWords(current => current.map(word => set.has(word.id) ? { ...word, deckId } : word)),
        changed => name ? `${changed} үгийг “${name}” багц руу зөөлөө.` : `${changed} үгийг багцаас гаргалаа.`);
    },
    remove(ids: string[]) {
      const set = new Set(ids);
      return bulk({ action: "delete", ids }, () => setWords(current => current.filter(word => !set.has(word.id))), changed => `${changed} үг устгагдлаа.`);
    },
    reset(ids: string[]) {
      const set = new Set(ids);
      return bulk({ action: "reset", ids }, () => setWords(current => current.map(word => set.has(word.id) ? { ...word, box: 0, correct: 0, wrong: 0, reviewedAt: null, dueAt: null } : word)),
        changed => `${changed} үгийн давталтын явцыг арилгалаа.`);
    },
    async createDeck(name: string) {
      try {
        const data = await sendJson<{ deck: VocabularyDeck }>(VOCABULARY_API + "/decks", { name });
        setDecks(current => [...current, data.deck]);
        ok(`“${data.deck.name}” багц үүслээ. Үгээ сонгоод энэ багц руу зөөнө үү.`);
        return null;
      } catch (reason) {
        return failure(reason, "Багц үүсгэж чадсангүй. Дахин оролдоно уу.");
      }
    },
    async updateDeck(id: string, fields: { name?: string; color?: DeckColor }) {
      try {
        const data = await sendJson<{ deck: VocabularyDeck }>(`${VOCABULARY_API}/decks/${encodeURIComponent(id)}`, fields, "PATCH");
        setDecks(current => current.map(deck => deck.id === id ? data.deck : deck));
        return null;
      } catch (reason) {
        return failure(reason, "Багцыг шинэчилж чадсангүй. Дахин оролдоно уу.");
      }
    },
    async deleteDeck(deck: VocabularyDeck, withWords: boolean) {
      try {
        await request<{ ok: true }>(`${VOCABULARY_API}/decks/${encodeURIComponent(deck.id)}${withWords ? "?words=delete" : ""}`, { method: "DELETE" });
        setDecks(current => current.filter(item => item.id !== deck.id));
        setWords(current => withWords ? current.filter(word => word.deckId !== deck.id) : current.map(word => word.deckId === deck.id ? { ...word, deckId: null } : word));
        ok(withWords ? `“${deck.name}” багц үгстэйгээ устгагдлаа.` : `“${deck.name}” багц устгагдлаа. Үгс нь сандаа үлдсэн.`);
        return null;
      } catch (reason) {
        return failure(reason, "Багцыг устгаж чадсангүй. Дахин оролдоно уу.");
      }
    },
    quiz: openQuiz,
    confirm,
  };

  function imported(saved: SavedImport) {
    const ids = new Set(saved.words.map(word => word.id));
    setWords(current => [...saved.words, ...current.filter(word => !ids.has(word.id))]);
    if (saved.deck) setDecks(current => current.some(deck => deck.id === saved.deck!.id) ? current : [...current, saved.deck!]);
    setPanel(null);
    const extra = [saved.duplicates ? `${saved.duplicates} давхар үг алгасагдлаа.` : "", saved.skipped ? `Сангийн хязгаарт ${saved.skipped} үг багтсангүй.` : ""].filter(Boolean).join(" ");
    ok(`${saved.added} үг ${saved.deck ? `“${saved.deck.name}” багцад ` : "таны санд "}нэмэгдлээ.${extra ? " " + extra : ""}`);
  }

  function pendingTranslated(reply: InboxTranslateReply) {
    const done = new Map(reply.translations.map(item => [item.id, item.translation]));
    setInbox(current => current.map(word => done.has(word.id) ? { ...word, translation: done.get(word.id)! } : word));
  }
  function pendingSaved(reply: InboxSaveReply) {
    const removed = new Set(reply.removed);
    setInbox(current => current.filter(word => !removed.has(word.id)));
    imported({ words: reply.words, added: reply.added, duplicates: reply.duplicates, skipped: reply.skipped, total: reply.total, deck: reply.deck });
  }

  if (quiz) return <Quiz userId={userId} words={glossed} decks={decks} launch={quiz} now={now}
    onExit={() => { setQuiz(null); setNow(Date.now()); }} onStudied={applyStudy} onStar={ids => actions.star(ids, true)} />;

  return <div className={`wsp-page ${styles.page}`}>
    <header className={styles.head}>
      <h1 className="sr-only">Үгээ цуглуул. Ухаалгаар давт.</h1>
    </header>

    {/* Study first (owner request 2026-11-15): the card to turn over leads the page, the figures sit beside it. */}
    <div className={styles.top}>
    <StudyCard words={glossed} now={now} canSpeak={canSpeak} onStudied={applyStudy} onQuiz={openQuiz} />
    <div className={styles.stats}>
      <div className={`${styles.stat} ${full ? styles.statFull : ""}`} data-stat="total" aria-label={`${words.length} / ${limit} хадгалсан үг`}>
        <span>Хадгалсан үг</span><strong>{number(words.length)}</strong><small>{number(limit)} хүртэл</small>
        <i className={styles.meter} aria-hidden="true"><b style={{ width: Math.min(100, Math.round((words.length / Math.max(1, limit)) * 100)) + "%" }} /></i>
        {space.extra ? <em className={styles.statNote}>Үүнээс байнгын +{number(space.extra)} үг</em> : null}
        {space.room >= VOCABULARY_SPACE.words ? <button type="button" className={styles.spaceButton} onClick={() => toggle("space")} aria-haspopup="dialog"><b aria-hidden="true" />Багтаамж нэмэх</button> : null}
      </div>
      <div className={styles.stat} data-stat="due"><span>Давтах цаг болсон</span><strong>{number(stats.due)}</strong><small>{number(stats.fresh)} шинэ үг</small></div>
      <div className={styles.stat} data-stat="mastered">
        <span>Цээжилсэн</span><strong>{number(stats.mastered)}</strong><small>{number(stats.learning + stats.familiar)} сурч буй</small>
        <i className={styles.spread} aria-hidden="true">
          <b data-status="mastered" style={{ width: share(stats.mastered) }} /><b data-status="familiar" style={{ width: share(stats.familiar) }} /><b data-status="learning" style={{ width: share(stats.learning) }} />
        </i>
      </div>
      <div className={styles.stat} data-stat="today"><span>Өнөөдөр давтсан</span><strong>{number(stats.today)}</strong><small>үг</small></div>
    </div>
    </div>

    {full ? <p className={styles.full} role="status">
      <Icon name="info" size={16} />
      <span>{bankFullMessage(limit)}{limit < UPGRADE.words ? <> <Link href="/workspace/plans">Багцууд үзэх</Link></> : null}</span>
    </p> : null}

    {notice ? <p className={`${styles.notice} ${notice.tone === "bad" ? styles.noticeBad : ""}`} role={notice.tone === "bad" ? "alert" : "status"}>{notice.text}</p> : null}

    {/* Adding words, the file scan, the bank space and every delete open as modals (owner request 2026-11-15). */}
    {panel === "add" ? <AddPanel decks={decks} full={full} limit={limit} onClose={() => setPanel(null)}
      onAdded={(word, total) => { setWords(current => [word, ...current.filter(item => item.id !== word.id)]); ok(`"${word.term}" үг хадгалагдлаа. Одоо ${total} үг байна.`); }} /> : null}
    {panel === "import" ? <ImportPanel userId={userId} decks={decks} room={room} full={full} onSaved={imported} onClose={() => setPanel(null)} confirm={confirm} /> : null}
    {panel === "space" ? <SpacePanel space={space} onClose={() => setPanel(null)}
      onBought={(next, added) => { setSpace(next); setPanel(null); ok(added ? `Үгсийн сангийн багтаамж ${number(added)} үгээр нэмэгдлээ. Одоо ${number(next.limit)} үг хадгална.` : `Энэ худалдан авалт аль хэдийн хийгдсэн. Багтаамж ${number(next.limit)} үг.`); }} /> : null}
    {asking ? <ConfirmModal request={asking.request} onAnswer={value => { asking.answer(value); setAsking(null); }} /> : null}

    {inbox.length ? <PendingPanel userId={userId} words={inbox} decks={decks} room={room} full={full} confirm={confirm}
      onTranslated={pendingTranslated} onSaved={pendingSaved}
      onRemoved={ids => { const gone = new Set(ids); setInbox(current => current.filter(word => !gone.has(word.id))); ok(`${ids.length} үг жагсаалтаас устлаа.`); }} /> : null}

    <Library words={words} decks={decks} now={now} canSpeak={canSpeak} actions={actions} onAdd={() => toggle("add")} onImport={() => toggle("import")}
      gloss={gloss} onGloss={setGloss} />
  </div>;
}

function AddPanel({ decks, full, limit, onAdded, onClose }: {
  decks: VocabularyDeck[]; full: boolean; limit: number; onAdded: (word: VocabularyWord, total: number) => void; onClose: () => void;
}) {
  const [term, setTerm] = useState("");
  const [translation, setTranslation] = useState("");
  const [example, setExample] = useState("");
  const [deckId, setDeckId] = useState("");
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState("");
  // The page notice sits behind the backdrop, so the modal says what was saved while the student keeps adding.
  const [saved, setSaved] = useState("");
  const termInput = useRef<HTMLInputElement>(null);

  async function add(event: FormEvent) {
    event.preventDefault();
    if (adding) return;
    const cleanTerm = term.trim(), cleanTranslation = translation.trim();
    if (!cleanTerm || !cleanTranslation) return;
    setAdding(true); setError(""); setSaved("");
    try {
      const data = await sendJson<{ word: VocabularyWord; total: number }>(VOCABULARY_API, {
        term: cleanTerm, translation: cleanTranslation, example: example.trim(), ...(deckId ? { deckId } : {}),
      });
      onAdded(data.word, data.total);
      setSaved(`“${data.word.term}” хадгалагдлаа · одоо ${number(data.total)} үг.`);
      setTerm(""); setTranslation(""); setExample("");
      termInput.current?.focus();
    } catch (reason) {
      setError(failure(reason, "Үг хадгалж чадсангүй. Дахин оролдоно уу."));
    } finally { setAdding(false); }
  }

  return <Modal labelledBy="voc-add-heading" onClose={onClose} busy={adding} size="narrow"><section className={styles.panel} aria-labelledby="voc-add-heading" data-panel="add">
    <div className={styles.panelHead}>
      <span className={styles.panelIcon} aria-hidden="true"><Icon name="plus" size={19} /></span>
      <div><h2 id="voc-add-heading">Шинэ үг</h2><p>Үг, орчуулгаа бичээд сандаа нэмнэ үү. Нэмсний дараа дараагийн үгээ шууд бичиж болно.</p></div>
      <button type="button" className={styles.rowAction} onClick={onClose} aria-label="Хаах" title="Хаах" disabled={adding}><Icon name="close" size={18} /></button>
    </div>
    <form className={styles.form} onSubmit={add}>
      <label className={styles.field}><span>Үг эсвэл хэллэг</span>
        <input ref={termInput} value={term} onChange={event => setTerm(event.target.value)} maxLength={VOCABULARY_LIMITS.term} placeholder="жишээ нь: resilient" autoComplete="off" required disabled={adding} data-autofocus="" />
      </label>
      <label className={styles.field}><span>Орчуулга</span>
        <input value={translation} onChange={event => setTranslation(event.target.value)} maxLength={VOCABULARY_LIMITS.translation} placeholder="жишээ нь: тэсвэртэй, уян хатан" autoComplete="off" required disabled={adding} />
      </label>
      <label className={styles.field}><span>Жишээ өгүүлбэр <em>сонголтоор</em></span>
        <input value={example} onChange={event => setExample(event.target.value)} maxLength={VOCABULARY_LIMITS.example} placeholder="The material is resilient to heat." autoComplete="off" disabled={adding} />
      </label>
      <label className={styles.field}><span>Багц <em>сонголтоор</em></span>
        <select value={deckId} onChange={event => setDeckId(event.target.value)} disabled={adding}><option value="">Багцгүй</option>{decks.map(deck => <option key={deck.id} value={deck.id}>{deck.name}</option>)}</select>
      </label>
      {error ? <p className={styles.error} role="alert">{error}</p> : null}
      {saved ? <p className={`${styles.status} ${styles.addSaved}`} role="status">{saved}</p> : null}
      <div className={styles.formFoot}>
        <p className={styles.fine}>Үнэгүй бүртгэлд {number(VOCABULARY_LIMITS.freeWords)} үг{UPGRADE.plans.length && limit < UPGRADE.words ? `, ${UPGRADE.plans.join(" эсвэл ")} багцтай бол ${number(UPGRADE.words)} үг` : ""} хадгална.</p>
        <button type="submit" className={styles.primary} disabled={adding || full || !term.trim() || !translation.trim()} aria-busy={adding}>
          {adding ? <><i className={styles.spinner} aria-hidden="true" />Хадгалж байна…</> : <><Icon name="plus" size={17} />Сандаа нэмэх</>}
        </button>
      </div>
    </form>
  </section></Modal>;
}
