// Digital SAT Mocks 10–12 (2026-12-08): three hand-written forms, each with its own texts and problems, unlike the
// parallel forms 02–09 of sat-additional.ts, which fill one set of templates. A form file (sat-form-10.ts …) holds plain
// rows; this module turns them into questions exactly as Mock 01's banks are built: IDs `sat-rw-<paper>-<route>-<n>-v1`
// and `sat-math-<paper>-<route>-<n>-v1`, two unscored pretest items per module, balanced answer letters, the Digital
// SAT's rules for typed answers and one SVG file per figure. A rewritten item gets a new version in its row.
import { balanceKeys, choice, satGridAnswers } from "./builders.ts";
import { satFigureRef, type SatFigure } from "./sat-figures.ts";
import type { ExamQuestion } from "./types.ts";

export type SatRoute = "first" | "lower" | "higher";
/** Reading and Writing: domain, text, question, key, three wrong choices, explanation; optional ID version (default 1). */
export type SatReadingRow = [domain: string, passage: string, prompt: string, answer: string, wrong: string[], explanation: string, version?: number];
/** Math: domain, question, key, three wrong choices (null for a typed answer), explanation, optional figure and ID version. */
export type SatMathRow = [domain: string, prompt: string, answer: string, wrong: string[] | null, explanation: string, figure?: SatFigure | null, version?: number];
export type SatForm = { paper: number; reading: Record<SatRoute, SatReadingRow[]>; math: Record<SatRoute, SatMathRow[]> };

export const CS = "Craft and Structure", II = "Information and Ideas", SE = "Standard English Conventions", EC = "Expression of Ideas";
export const ALG = "Algebra", ADV = "Advanced Math", PSD = "Problem-Solving and Data Analysis", GEO = "Geometry and Trigonometry";
export const CONVENTIONS = "Which choice completes the text so that it conforms to the conventions of Standard English?";
export const TRANSITION = "Which choice completes the text with the most logical transition?";
export const WORD = "Which choice completes the text with the most logical and precise word or phrase?";
export const COMPLETES = "Which choice most logically completes the text?";
export const NOTES = (goal: string) => `The student wants to ${goal}. Which choice most effectively uses relevant information from the notes to accomplish this goal?`;
/** A student's notes as the Digital SAT prints them: an introduction line and bullet points. */
export const notes = (...points: string[]) => `While researching a topic, a student has taken the following notes:\n${points.map(point => `• ${point}`).join("\n")}`;

// The sixth and nineteenth items of a module are its unscored pretest items, as in Mocks 01–09.
const pretest = (index: number) => index === 5 || index === 18;

export function authoredReading(form: SatForm, route: SatRoute): ExamQuestion[] {
  return balanceKeys(form.reading[route].map(([domain, passage, prompt, answer, wrong, explanation, version], i) => ({
    ...choice(`sat-rw-${form.paper}-${route}-${i + 1}-v${version ?? 1}`, domain, passage, prompt, answer, wrong, explanation), pretest: pretest(i),
  })), `sat-rw-${form.paper}-${route}`);
}

function mathItems(form: SatForm, route: SatRoute): { question: ExamQuestion; figure?: SatFigure }[] {
  const items = form.math[route].map(([domain, prompt, answer, wrong, explanation, figure, version], i) => {
    const id = `sat-math-${form.paper}-${route}-${i + 1}-v${version ?? 1}`;
    const q = choice(id, domain, "", prompt, answer, wrong ?? [], explanation);
    if (!wrong) { q.kind = "number"; delete q.options; }
    if (figure) q.figure = satFigureRef(id, figure);
    return { question: { ...satGridAnswers(q), pretest: pretest(i) }, figure: figure ?? undefined };
  });
  balanceKeys(items.map(item => item.question), `sat-math-${form.paper}-${route}`);
  return items;
}
export function authoredMath(form: SatForm, route: SatRoute): ExamQuestion[] {
  return mathItems(form, route).map(item => item.question);
}
/** The SVG figures of one route, by question ID, for scripts/build/build-sat-figures.mjs and its test. */
export function authoredMathFigures(form: SatForm, route: SatRoute): { id: string; figure: SatFigure }[] {
  return mathItems(form, route).flatMap(item => item.figure ? [{ id: item.question.id, figure: item.figure }] : []);
}
