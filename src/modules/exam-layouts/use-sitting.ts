"use client";
// Browser-only state for the layout previews: nothing is saved, graded or sent anywhere.
import { useCallback, useEffect, useMemo, useState } from "react";
import type { Question, Section } from "./sample";

export function clockText(seconds: number) {
  const m = Math.floor(seconds / 60), s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function useSitting(section: Section) {
  const questions = section.questions;
  const [answers, setAnswers] = useState<Record<string, string>>(section.preset.answers);
  const [flags, setFlags] = useState<string[]>(section.preset.flags);
  const [struck, setStruck] = useState<Record<string, number[]>>({});
  const [index, setIndex] = useState(section.preset.current);
  const [remaining, setRemaining] = useState(section.startSeconds);
  const [timerHidden, setTimerHidden] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setRemaining(value => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const go = useCallback((target: number) => setIndex(Math.min(questions.length - 1, Math.max(0, target))), [questions.length]);
  const answer = useCallback((id: string, value: string) => setAnswers(current => {
    const next = { ...current };
    if (value.trim()) next[id] = value; else delete next[id];
    return next;
  }), []);
  const toggleFlag = useCallback((id: string) => setFlags(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]), []);
  const strike = useCallback((id: string, option: number) => {
    setStruck(current => {
      const list = current[id] ?? [];
      return { ...current, [id]: list.includes(option) ? list.filter(item => item !== option) : [...list, option] };
    });
    // Striking out the chosen answer clears it, as on the digital SAT.
    setAnswers(current => {
      if (current[id] !== String(option)) return current;
      const next = { ...current };
      delete next[id];
      return next;
    });
  }, []);

  const answered = useMemo(() => questions.filter(q => answers[q.id]?.trim()).length, [questions, answers]);
  const question = questions[index];
  const passageOf = useCallback((q: Question) => q.passage ? section.passages[q.passage] : undefined, [section.passages]);

  return {
    section, questions, question, index, go,
    next: () => go(index + 1), prev: () => go(index - 1),
    answers, answer, flags, isFlagged: (id: string) => flags.includes(id), toggleFlag,
    struck, strike, answered, passageOf,
    remaining, clock: clockText(remaining), urgent: remaining <= 300,
    timerHidden, toggleTimer: () => setTimerHidden(value => !value),
  };
}

export type Sitting = ReturnType<typeof useSitting>;
