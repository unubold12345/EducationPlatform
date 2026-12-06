/** What the shared audio player shows for a moment of a recording; free of React so it can be tested alone. */
export const PLAYER_SPEEDS = [0.75, 0.9, 1, 1.15];
export const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

/**
 * `start`/`end`: the player covers that slice of the track only. `hint`: the length the page already knows, used until
 * the file reports its own. A recording made in the browser reports no usable length (Infinity): the bar stays empty
 * and only the time is shown.
 */
export function playerView({ time, start = 0, end, duration, hint }: { time: number; start?: number; end?: number; duration: number; hint?: number }) {
  const own = Number.isFinite(duration) && duration > 0 ? duration : hint && hint > 0 ? hint : 0;
  const length = Math.max(0, (end ?? own) - start), known = length > 0;
  const at = Math.max(0, known ? Math.min(length, time - start) : time - start);
  return { at, length, known, progress: known ? Math.min(100, at / length * 100) : 0, label: known ? `${clock(at)} / ${clock(length)}` : clock(at) };
}

/**
 * A recording that stopped before its end without the page asking: a keyboard's play/pause key, a headset button,
 * earbuds taken out. The locked players (timed sittings, exam mode) have no pause, so they offer the way back; the
 * pause a browser reports together with a recording's end does not count.
 */
export function pausedEarly(audio: Pick<HTMLMediaElement, "paused" | "ended" | "currentTime" | "duration">) {
  return audio.paused && !audio.ended && !(Number.isFinite(audio.duration) && audio.currentTime >= audio.duration - 0.25);
}
