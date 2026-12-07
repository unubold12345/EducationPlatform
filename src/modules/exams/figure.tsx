"use client";
import type { ExamFigure } from "./types";
import { MathFigure } from "./math-figure";

/** Stored SVG diagrams are shown as images: their internal <style> never leaks into the page. */
type Sized = { src: string; width?: number; height?: number };
const eesh = (figure: Sized) => /^\/[a-z-]+\/eesh\//.test(figure.src);
// A phone draws a figure about 306 px wide: one drawn 440 px or wider has its 10 px labels under 7 px there (2026-12-07,
// figure review B11 and recheck R10), so it gets the full-size link the wide diagrams already had.
const shrunkOnPhone = (figure: Sized) => eesh(figure) && (figure.width ?? 0) >= 440;
export function ExamFigureView({ figure, className }: { figure: ExamFigure; className?: string }) {
  if (figure.kind === "image") return <figure className={"exam-figure image-figure " + (className ?? "")}>
    {/* A local, self-contained SVG; next/image would only re-encode it. */}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    {/* A figure marked tall (the Chemistry 470×847 scheme with its two tables) was held to 340 px and drawn at 0.4; it
        keeps its own height, up to 720 px (2026-12-07, figure review B1). */}
    <img src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} loading="lazy" decoding="async" style={figure.tall && figure.height ? { maxHeight: Math.min(720, figure.height) } : undefined} />
    {figure.expandable?<figcaption><a href={figure.src} style={{color:"#1d4ed8"}} target="_blank" rel="noopener noreferrer">View full-size diagram ↗</a></figcaption>
      // An ЭЕШ diagram the phone shrinks (biology 900×160: labels about 5 px tall) gets a link there to the same
      // answer-free file, which the phone can zoom (2026-12-03, review finding 26).
      :shrunkOnPhone(figure)?<figcaption className="figure-zoom"><a href={figure.src} target="_blank" rel="noopener noreferrer">Зургийг томоор харах ↗</a></figcaption>:null}
  </figure>;
  return <MathFigure figure={figure} />;
}
