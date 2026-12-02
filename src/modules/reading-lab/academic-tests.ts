// Ten IELTS Academic Reading tests for the Reading Lab (owner request 2026-11-30): Codex's offline pack
// (`MockExmps/ielts/academic-reading-pack/`, two PDFs) imported after a key-free review. Each file holds three passages and
// 40 questions in the lab's own shape; the samples list numbers the questions. Besides the lab's usual tasks they use the
// writer's views (YES / NO / NOT GIVEN, `claims`), Choose TWO (`pick`), sentence endings, a word bank, tables, a flow
// chart, a diagram and short answers (`task` names them). The explanations are in Mongolian, with an exact quote from the
// passage except for NOT GIVEN.
import t01 from "./academic-tests/01.json" with { type: "json" };
import t02 from "./academic-tests/02.json" with { type: "json" };
import t03 from "./academic-tests/03.json" with { type: "json" };
import t04 from "./academic-tests/04.json" with { type: "json" };
import t05 from "./academic-tests/05.json" with { type: "json" };
import t06 from "./academic-tests/06.json" with { type: "json" };
import t07 from "./academic-tests/07.json" with { type: "json" };
import t08 from "./academic-tests/08.json" with { type: "json" };
import t09 from "./academic-tests/09.json" with { type: "json" };
import t10 from "./academic-tests/10.json" with { type: "json" };
import type { DraftPassage } from "./sample-content.ts";

export type AcademicTest = { id: string; topic: string; level: string; summary: string; passages: [DraftPassage, DraftPassage, DraftPassage] };

export const academicTests = [t01, t02, t03, t04, t05, t06, t07, t08, t09, t10] as unknown as AcademicTest[];
