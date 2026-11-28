"use client";
import { useSyncExternalStore } from "react";
import { isWordGloss, type WordGloss } from "./contracts";
import { readStored, writeStored } from "./api";
import styles from "./gloss.module.css";

// The Монгол / English switch for word meanings (owner request 2026-11-29: Mongolian by default, one switch changes every
// word). One choice per browser, shared by the Vocabulary page and the Workshop English decks; a page without stored
// choice (a private window, blocked site data) shows Mongolian.
const KEY = "education-word-gloss-v1";
const listeners = new Set<() => void>();
function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => { listeners.delete(listener); window.removeEventListener("storage", listener); };
}
function stored(): WordGloss {
  const value = readStored<unknown>(KEY);
  return isWordGloss(value) ? value : "mn";
}

export function useGloss() {
  const gloss = useSyncExternalStore(subscribe, stored, (): WordGloss => "mn");
  function setGloss(next: WordGloss) {
    writeStored(KEY, next === "mn" ? null : next);
    for (const listener of listeners) listener();
  }
  return [gloss, setGloss] as const;
}

export function GlossSwitch({ gloss, onChange }: { gloss: WordGloss; onChange: (gloss: WordGloss) => void }) {
  return <div className={styles.gloss} role="group" aria-label="Үгийн утгын хэл" data-gloss={gloss}>
    <button type="button" aria-pressed={gloss === "mn"} onClick={() => onChange("mn")}>Монгол</button>
    <button type="button" aria-pressed={gloss === "en"} onClick={() => onChange("en")} lang="en">English</button>
  </div>;
}
