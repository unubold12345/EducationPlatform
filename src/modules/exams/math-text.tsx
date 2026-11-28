"use client";
import { memo, useMemo } from "react";
import { mathHtml, mathParts, optionParts, optionTex } from "./math-typesetting";
import "katex/dist/katex.min.css";
import "./math-paper.css";

/** One formula through KaTeX; if KaTeX refuses it, the source text. */
const Katex = memo(function Katex({ text, literal }: { text: string; literal: boolean }) {
  const html = useMemo(() => {
    try { return mathHtml(literal ? text : optionTex(text)); } catch { return null; }
  }, [text, literal]);
  // Only KaTeX's untrusted-mode output enters this sink; fallback/plain prose uses React escaping.
  return html ? <span className="math-inline" dangerouslySetInnerHTML={{ __html: html }} /> : <span>{text}</span>;
});

/** A Mathematics option or answer: one formula, or Mongolian words with formulas between them (see optionParts). */
export const MathFormula = memo(function MathFormula({ text, literal = false }: { text: string; literal?: boolean }) {
  const parts = useMemo(() => literal ? null : optionParts(text), [text, literal]);
  if (!parts || (parts.length === 1 && parts[0].math)) return <Katex text={text} literal={literal} />;
  return <span className="math-text">{parts.map((part, index) => part.math ? <Katex key={index} text={part.text} literal={false} /> : <span key={index}>{part.text}</span>)}</span>;
});

/** A prompt or explanation: a whole formula, or prose with formulas inside (see mathParts for how it is split). */
export const MathText = memo(function MathText({ text }: { text: string }) {
  const parts = useMemo(() => mathParts(text), [text]);
  if (parts.length === 1 && parts[0].math && !parts[0].literal && parts[0].text === text) return <Katex text={text} literal={false} />;
  return <span className="math-text">{parts.map((part, index) => part.math ? <Katex key={index} text={part.text} literal={part.literal} /> : <span key={index}>{part.text}</span>)}</span>;
});
