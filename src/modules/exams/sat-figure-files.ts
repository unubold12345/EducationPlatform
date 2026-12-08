// Every SAT Math figure file and where it is written. scripts/build/build-sat-figures.mjs writes them; tests/sat-figures.test.mjs
// checks the files on disk still match. Mocks 01–12 are served from public/sat-mocks/. The free half mock's go to
// MockExmps/free/_source/sat_figures/, which MockExmps/free/_source/sat.py copies into the offline pack, and from there
// scripts/build/build-free-mocks.mjs to the free mocks' public folder.
import { additionalMathFigures } from "./sat-additional.ts";
import { authoredMathFigures } from "./sat-authored.ts";
import { SAT_AUTHORED_FORMS } from "./sat-authored-forms.ts";
import { angleTriangle, lineGraph, rectangle, rightTriangle, type SatFigure } from "./sat-figures.ts";
import { mathFigures } from "./sat-math.ts";

export const SAT_FIGURE_DIR = "public/sat-mocks";
export const SAT_FREE_FIGURE_DIR = "MockExmps/free/_source/sat_figures";
/** Site-authored forms 02–09 (additional-definitions.ts). */
const PAPERS = [2, 3, 4, 5, 6, 7, 8, 9];

/** The free half mock's figures, by its question IDs in MockExmps/free/_source/sat.py. */
const freeFigures: { id: string; figure: SatFigure }[] = [
  { id: "sat-math-free-2", figure: lineGraph({ points: [[0, 4], [2, 10]], alt: "A line in the xy-plane through the marked points (0, 4) and (2, 10)." }) },
  { id: "sat-math-free-6", figure: angleTriangle({ left: 48, right: 67, texts: { left: "48°", right: "67°", top: "x°" }, alt: "A triangle with base angles of 48° and 67°; the third angle is marked x°." }) },
  { id: "sat-math-free-12", figure: rectangle({ long: 12, tall: 5, bottom: "12", side: "5", diagonal: true, alt: "A rectangle with length 12 and width 5 and one diagonal drawn." }) },
  { id: "sat-math-free-21", figure: rightTriangle({ base: 8, height: 15, sides: { base: "8", hypotenuse: "17" }, vertices: { right: "C", base: "A", top: "B" }, alt: "Right triangle ABC with the right angle at C, AC = 8 and AB = 17; side BC is not labelled." }) },
];

export function satFigureFiles(): { path: string; svg: string }[] {
  const routes = ["first", "lower", "higher"] as const;
  const site = [...mathFigures(), ...PAPERS.flatMap(paper => routes.flatMap(route => additionalMathFigures(paper, route))),
    ...SAT_AUTHORED_FORMS.flatMap(form => routes.flatMap(route => authoredMathFigures(form, route)))];
  return [
    ...site.map(({ id, figure }) => ({ path: `${SAT_FIGURE_DIR}/${id}.svg`, svg: figure.svg })),
    ...freeFigures.map(({ id, figure }) => ({ path: `${SAT_FREE_FIGURE_DIR}/${id}.svg`, svg: figure.svg })),
  ];
}
