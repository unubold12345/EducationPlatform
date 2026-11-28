"use client";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { Icon } from "@/modules/workspace/icons";
import { failure, sendJson, type Notice } from "@/modules/vocabulary/api";
import { speak, useVoices } from "@/modules/vocabulary/speech";
import { GlossSwitch, useGloss } from "@/modules/vocabulary/gloss";
import deck from "@/modules/language-decks/deck-page.module.css";
import {
  ENGLISH_BANK_DECK, ENGLISH_WORD_LEVELS, englishWordsPath, findEnglishWordLevel,
  type EnglishAddReply, type EnglishDeck, type EnglishWordAccess, type EnglishWordExam,
} from "./catalog";
import styles from "./english-words.module.css";

// The English word deck page (Workshop → IELTS / TOEFL / SAT, owner request 2026-11-28): the level's lessons as a path, the
// open lesson's words as cards, and buttons that add a word or the whole lesson to the student's Vocabulary bank, where the
// words are studied with cards and quizzes. A card shows one language at a time (owner request 2026-11-29): the Mongolian
// translation and meaning by default, or the English definition, by a switch that the Vocabulary page shares. Same look as
// the JLPT/HSK/TOPIK deck page (its styles), without a quiz of its own.
const ring = (share: number) => ({ "--share": `${Math.round(share * 360)}deg` }) as CSSProperties;
const API = "/api/labs/english-words";
const LANG = "en-US";
const number = (value: number) => value.toLocaleString("en-US");

export function EnglishWords({ exam, deck: content, access, initialSaved, bank: initialBank }: {
  exam: EnglishWordExam; deck: EnglishDeck; access: EnglishWordAccess; initialSaved: string[]; bank: { total: number; limit: number };
}) {
  const [lessonId, setLessonId] = useState(content.lessons[0].id);
  const [saved, setSaved] = useState(() => new Set(initialSaved));
  const [bank, setBank] = useState(initialBank);
  const [busy, setBusy] = useState<string | null>(null);
  const [notice, setNotice] = useState<Notice | null>(null);
  const { canSpeak } = useVoices();
  const [gloss, setGloss] = useGloss();
  const voiced = canSpeak(LANG);
  const level = findEnglishWordLevel(content.level);
  const words = content.lessons.flatMap(lesson => lesson.words);
  const current = content.lessons.find(lesson => lesson.id === lessonId) ?? content.lessons[0];
  const index = content.lessons.indexOf(current);
  const inBank = (list: { id: string }[]) => list.filter(word => saved.has(word.id)).length;
  const missing = current.words.filter(word => !saved.has(word.id));
  const full = bank.total >= bank.limit;
  const share = words.length ? inBank(words) / words.length : 0;

  async function add(ids: string[], key: string) {
    if (busy || !ids.length) return;
    setBusy(key);
    setNotice(null);
    try {
      const reply = await sendJson<EnglishAddReply>(API, { level: content.level, ids });
      setSaved(previous => new Set([...previous, ...reply.saved]));
      setBank({ total: reply.total, limit: reply.limit });
      const parts = [reply.added ? `${reply.added} үг үгсийн санд нэмэгдлээ` : "Шинээр нэмэх үг алга"];
      if (reply.duplicates) parts.push(`${reply.duplicates} үг өмнө нь хадгалагдсан`);
      if (reply.skipped) parts.push(`${reply.skipped} үг үгсийн сан дүүрсэн тул орсонгүй`);
      setNotice({ tone: reply.skipped ? "bad" : "ok", text: parts.join(" · ") + "." });
    } catch (reason) {
      setNotice({ tone: "bad", text: failure(reason, "Үг нэмэхэд алдаа гарлаа. Дахин оролдоно уу.") });
    } finally {
      setBusy(null);
    }
  }
  const goLesson = (id: string) => { setLessonId(id); setNotice(null); };

  return <div className={`wsp-page ${deck.page}`}>
    <Link className={deck.back} href={"/workspace/workshop?exam=" + exam}><Icon name="arrow" size={15} className={deck.backIcon} />Workshop</Link>

    <header className={deck.hero}>
      <div className={deck.heroMain}>
        <p className={deck.eyebrow}>IELTS · TOEFL · SAT</p>
        <h1>{level.heading}</h1>
        <nav className={styles.levels} aria-label="Түвшин">
          {ENGLISH_WORD_LEVELS.map(item => <Link key={item.id} href={englishWordsPath(exam, item.id)} aria-current={item.id === content.level ? "page" : undefined} prefetch={false}>
            {item.title}{access[item.id] ? null : <span className={styles.lock}> · багцад</span>}
          </Link>)}
        </nav>
        <dl className={deck.heroStats}>
          <div><dt>Үг</dt><dd>{number(words.length)}</dd></div>
          <div><dt>Хичээл</dt><dd>{content.lessons.length}</dd></div>
          <div><dt>Үгсийн санд</dt><dd>{number(inBank(words))}</dd></div>
        </dl>
        <div className={deck.heroActions}>
          <Link className={deck.secondary} href="/workspace/vocabulary" prefetch={false}><Icon name="cards" size={17} />Үгсийн сан руу</Link>
        </div>
      </div>
      <div className={deck.heroRing} style={ring(share)} role="img" aria-label={`${Math.round(share * 100)}% үгсийн санд`}>
        <span><strong>{Math.round(share * 100)}%</strong><small>үгсийн санд</small></span>
      </div>
    </header>

    <div className={deck.layout}>
      <nav className={deck.path} aria-label="Хичээлүүд">
        <ol>{content.lessons.map((lesson, at) => {
          const count = inBank(lesson.words);
          const complete = count === lesson.words.length;
          return <li key={lesson.id}><button type="button" aria-current={lesson.id === current.id ? "true" : undefined} onClick={() => goLesson(lesson.id)}>
            <span className={deck.node} style={ring(count / lesson.words.length)} data-complete={complete ? "true" : undefined}>
              <span>{complete ? <Icon name="check" size={16} /> : at + 1}</span>
            </span>
            <span className={deck.nodeText}><strong lang="en">{lesson.title}</strong><small>{count} / {lesson.words.length} үгсийн санд</small></span>
          </button></li>;
        })}</ol>
      </nav>

      <main className={deck.lesson}>
        <div className={deck.lessonHead}>
          <div>
            <p className={deck.eyebrow}>{index + 1}-р хичээл</p>
            <h2 lang="en">{current.title}</h2>
            <p className={deck.lessonMeta}>{current.words.length} үг · {inBank(current.words)} үгсийн санд</p>
          </div>
          <div className={`${deck.lessonActions} ${styles.actions}`}>
            <GlossSwitch gloss={gloss} onChange={setGloss} />
            <button type="button" className={`${deck.primary} ${styles.addAll}`} disabled={!missing.length || full || busy !== null} aria-busy={busy === "lesson"}
              onClick={() => add(missing.map(word => word.id), "lesson")}>
              <Icon name={missing.length ? "plus" : "check"} size={17} />{missing.length ? `Хичээлийн үгсийг нэмэх (${missing.length})` : "Бүгд үгсийн санд"}
            </button>
          </div>
        </div>
        {notice ? <p className={styles.notice} data-tone={notice.tone} role="status">{notice.text}{notice.tone === "ok" ? <> <Link href="/workspace/vocabulary" prefetch={false}>Үгсийн сан руу →</Link></> : null}</p>
          : full && missing.length ? <p className={styles.notice} data-tone="bad" role="status">Үгсийн сан дүүрсэн байна ({number(bank.total)} / {number(bank.limit)}). Хэрэггүй үгээ устгах эсвэл зай нэмж аваад нэмнэ үү.</p> : null}

        <section className={`${deck.words} ${styles.words}`} aria-labelledby="english-words-heading">
          <h2 id="english-words-heading" className="sr-only">{current.title}: үгс</h2>
          <ul>{current.words.map(word => {
            const isSaved = saved.has(word.id);
            return <li key={word.id} data-saved={isSaved ? "true" : undefined}>
              <div className={styles.card}>
                <span className={styles.term} lang="en">{word.term}</span>
                {gloss === "en" ? <span className={styles.definition} lang="en">{word.definition}</span> : <>
                  <span className={styles.translation}>{word.translation}</span>
                  <span className={styles.meaning}>{word.meaning}</span>
                </>}
              </div>
              <div className={deck.wordFoot}>
                {isSaved ? <span className={styles.saved}><Icon name="check" size={15} />Үгсийн санд</span>
                  : <button type="button" className={styles.add} disabled={full || busy !== null} aria-busy={busy === word.id} onClick={() => add([word.id], word.id)}
                    aria-label={`${word.term}: үгсийн санд нэмэх`}><Icon name="plus" size={15} />Нэмэх</button>}
                {voiced ? <button type="button" className={deck.speak} onClick={() => speak(word.term, LANG)} aria-label={`${word.term} сонсох`} title="Сонсох"><Icon name="sound" size={16} /></button> : null}
              </div>
            </li>;
          })}</ul>
        </section>

        <div className={deck.lessonNav}>
          {index > 0 ? <button type="button" className={deck.secondary} onClick={() => goLesson(content.lessons[index - 1].id)}>← Өмнөх хичээл</button> : <span />}
          {index < content.lessons.length - 1 ? <button type="button" className={deck.secondary} onClick={() => goLesson(content.lessons[index + 1].id)}>Дараах хичээл →</button> : null}
        </div>
        <p className={deck.fine}>Нэмсэн үг монгол орчуулга, англи тайлбартайгаа «{ENGLISH_BANK_DECK[content.level]}» багцад орж, Үгсийн сангийн карт ба quiz-д давтагдана. Таны үгсийн сан: {number(bank.total)} / {number(bank.limit)} үг.</p>
      </main>
    </div>
  </div>;
}
