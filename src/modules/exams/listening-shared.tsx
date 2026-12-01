"use client";
// A Listening summary or notes paragraph printed once above its gap questions (timed and practice views).
import { passagePieces } from "./listening-prompt";
import "./listening-shared.css";

export function SharedPassage({ passage, numbers }: { passage: string; numbers: (number | string)[] }) {
  return <p className="listening-shared" lang="en">{passagePieces(passage, numbers).map((piece, i) => typeof piece === "string" ? piece
    : <span key={i} className="listening-shared-gap"><b>{piece.gap}</b></span>)}</p>;
}
