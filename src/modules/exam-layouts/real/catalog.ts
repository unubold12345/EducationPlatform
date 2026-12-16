import type { ExamProgram } from "@/modules/exams/types";

// The real mocks the layout previews open: one per exam and level, so every kind of page is there to look at.
export type PreviewMock = { slug: string; label: string };
export type PreviewProgram = { program: ExamProgram; name: string; mocks: PreviewMock[] };

export const previewPrograms: PreviewProgram[] = [
  { program: "sat", name: "Digital SAT", mocks: [{ slug: "sat-full-01", label: "Full Mock 01" }] },
  { program: "ielts", name: "IELTS Academic", mocks: [{ slug: "ielts-academic-01", label: "Full Mock 01" }] },
  { program: "toefl", name: "TOEFL iBT", mocks: [{ slug: "toefl-01", label: "Mock 01" }] },
  { program: "entrance", name: "ЭЕШ", mocks: [
    { slug: "eesh-math-2026-m1", label: "Математик" },
    { slug: "eesh-physics-2026-p1", label: "Физик" },
    { slug: "eesh-chemistry-2026-c1", label: "Хими" },
    { slug: "eesh-biology-2026-b1", label: "Биологи" },
    { slug: "eesh-english-2026-e1", label: "Англи хэл" },
  ] },
  { program: "jlpt", name: "JLPT", mocks: [{ slug: "jlpt-n5-01", label: "N5" }, { slug: "jlpt-n4-01", label: "N4" }] },
  { program: "hsk", name: "HSK", mocks: [{ slug: "hsk1-mock-01", label: "1-р түвшин" }, { slug: "hsk2-mock-01", label: "2-р түвшин" }] },
  { program: "topik", name: "TOPIK", mocks: [{ slug: "topik1-mock-01", label: "Ⅰ" }, { slug: "topik2-mock-01", label: "Ⅱ" }] },
];

/** Layouts that open real mocks: the two the owner kept (2026-12-16). */
export const realOptions = [1, 5] as const;
export type RealOption = (typeof realOptions)[number];

export function previewMock(slug: string) {
  for (const program of previewPrograms) {
    const mock = program.mocks.find(item => item.slug === slug);
    if (mock) return { program, mock };
  }
  return null;
}
