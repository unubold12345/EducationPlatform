"use client";
// The site's one audio player (owner 2026-12-07: the Listening Lab player everywhere): play/pause, a seek bar, the time,
// back 5 s and speed. It is for recordings a student may replay. Recordings that play once on the exam's clock (timed
// sittings, exam mode) keep their locked players: no pause, seek or speed there.
import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "@/modules/listening-lab/listening.module.css";
import { PLAYER_SPEEDS, playerView } from "./audio-player-view";

/** One recording at a time: starting a player pauses the one that was playing. */
let live: HTMLAudioElement | null = null;

type PlayerProps = {
  src: string;
  /** A slice of the track (a JLPT or HSK question inside its part's file): the bar and clock cover it only. */
  start?: number; end?: number;
  label?: string;
  /** `none` where a page lists many recordings, so nothing is fetched until one is played. */
  preload?: "metadata" | "none";
  /** The length the page already knows, shown until the file reports its own. */
  seconds?: number;
  /** Back 5 s and speed; off for the short sound check. */
  tools?: boolean;
};

/**
 * With `start`/`end` playback stops at the slice's end, and pressing play again starts the slice over.
 */
export function PracticePlayer({ src, start = 0, end, label = "Бичлэг", preload = "metadata", seconds, tools = true }: PlayerProps) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false), [time, setTime] = useState(start), [duration, setDuration] = useState(0), [speed, setSpeed] = useState(1), [failed, setFailed] = useState(false);
  // A page that keeps this player and hands it another recording (the four parts of IELTS practice) gets a clean
  // player: without this the clock, the bar and the pause icon stayed the old recording's until play was pressed.
  const [track, setTrack] = useState(src);
  if (track !== src) { setTrack(src); setPlaying(false); setTime(start); setDuration(0); setFailed(false); }
  useEffect(() => { if (audio.current) audio.current.playbackRate = speed; }, [speed, src]);
  // A page that arrives with the audio element already in it (practice opened in a new tab) can have the recording's
  // metadata before React listens for it: `loadedmetadata` has passed, so the length and the slice's start are read
  // from the element here. Without it the clock showed 0:00 / 0:00 and a question's slice played from the track's start.
  useEffect(() => {
    const a = audio.current;
    if (!a || a.readyState < 1) return;
    setDuration(a.duration);
    if (start) { a.currentTime = start; setTime(start); }
  }, [src, start]);
  useEffect(() => () => { if (live === audio.current) live = null; }, []);
  const view = playerView({ time, start, end, duration, hint: seconds });
  const seek = (to: number) => { const a = audio.current; if (!a || !view.known) return; a.currentTime = start + Math.max(0, Math.min(view.length, to)); setTime(a.currentTime); };
  const toggle = () => {
    const a = audio.current; if (!a) return;
    if (!a.paused) { a.pause(); return; }
    if (failed) { setFailed(false); a.load(); }
    if (end !== undefined && a.currentTime >= end - 0.05) a.currentTime = start;
    if (live && live !== a) live.pause();
    live = a;
    void a.play().catch(() => {});
  };
  return <div className={styles.player} data-practice-audio="">
    <audio ref={audio} key={src} src={src} preload={preload} aria-label={label} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)}
      onError={() => { setPlaying(false); setFailed(true); }} onDurationChange={e => setDuration(e.currentTarget.duration)}
      onLoadedMetadata={e => { setDuration(e.currentTarget.duration); e.currentTarget.playbackRate = speed; if (start) { e.currentTarget.currentTime = start; setTime(start); } }}
      onTimeUpdate={e => { const a = e.currentTarget; if (end !== undefined && a.currentTime >= end + 0.1) { a.pause(); a.currentTime = end; } setTime(a.currentTime); }} />
    <button type="button" className={styles.play} onClick={toggle} aria-label={playing ? "Түр зогсоох" : "Тоглуулах"}>
      {playing ? <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
        : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" /></svg>}
    </button>
    <div className={styles.track}>
      <input type="range" min={0} max={view.length || 1} step={0.1} value={view.known ? view.at : 0} disabled={!view.known} aria-label="Бичлэгийн байрлал" onChange={e => seek(Number(e.currentTarget.value))}
        style={{ "--progress": `${view.progress}%` } as CSSProperties} />
      <span className={styles.time} role={failed ? "alert" : undefined}>{failed ? "Бичлэг ачаалсангүй" : view.label}</span>
    </div>
    {tools ? <div className={styles.tools}>
      <button type="button" onClick={() => seek(view.at - 5)} aria-label="5 секунд буцах">↺ 5с</button>
      <select value={speed} aria-label="Хурд" onChange={e => setSpeed(Number(e.currentTarget.value))}>{PLAYER_SPEEDS.map(s => <option key={s} value={s}>{s}×</option>)}</select>
    </div> : null}
  </div>;
}

/** The player on its own, outside the Listening Lab layout: full width, not sticky. `className` keeps each page's hook. */
export function QuestionPlayer({ className = "", ...player }: PlayerProps & { className?: string }) {
  return <section className={`${styles.root} ${styles.inline} ${className}`.trim()}><PracticePlayer {...player} /></section>;
}

/**
 * The same bar for a recording that plays once on the exam's clock (exam mode of the Workshop tests): it shows where the
 * recording is and takes no input. The page that owns the audio element passes the position.
 */
export function LockedBar({ at, length, note, live }: { at: number; length: number; note: string; live: boolean }) {
  const view = playerView({ time: at, duration: length });
  return <section className={`${styles.root} ${styles.inline}`} role="status" aria-label={note}>
    <div className={styles.player} data-exam="" data-locked-audio="">
      <span className={styles.play} aria-hidden="true" data-live={live ? "" : undefined}>
        <svg viewBox="0 0 24 24"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" /></svg>
      </span>
      <div className={styles.track}>
        <span className={styles.livePart}>{note}</span>
        <input type="range" min={0} max={view.length || 1} step={0.1} value={view.at} disabled readOnly aria-label="Бичлэгийн байрлал" style={{ "--progress": `${view.progress}%` } as CSSProperties} />
        <span className={styles.time}>{view.label}</span>
      </div>
    </div>
  </section>;
}
