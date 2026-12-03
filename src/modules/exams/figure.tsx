"use client";
import type { ExamFigure } from "./types";
import { MathFigure } from "./math-figure";

/** Stored SVG diagrams are shown as images: their internal <style> never leaks into the page. */
const wideEesh = (figure: { src: string; width?: number; height?: number }) =>
  /^\/[a-z-]+\/eesh\//.test(figure.src) && (figure.width ?? 0) >= 700 && (figure.width ?? 0) >= 3 * (figure.height ?? Infinity);
export function ExamFigureView({ figure, className }: { figure: ExamFigure; className?: string }) {
  if (figure.kind === "image") return <figure className={"exam-figure image-figure " + (className ?? "")}>
    {/* A local, self-contained SVG; next/image would only re-encode it. */}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} loading="lazy" decoding="async" />
    {figure.expandable?<figcaption><a href={figure.src} style={{color:"#1d4ed8"}} target="_blank" rel="noopener noreferrer">View full-size diagram ↗</a></figcaption>
      // A wide, short ЭЕШ diagram (biology 900×160) shrinks to labels about 5 px tall on a phone: there it gets a link to
      // the same answer-free file, which the phone can zoom (2026-12-03, review finding 26).
      :wideEesh(figure)?<figcaption className="figure-zoom"><a href={figure.src} target="_blank" rel="noopener noreferrer">Зургийг томоор харах ↗</a></figcaption>:null}
  </figure>;
  return <MathFigure figure={figure} />;
}
