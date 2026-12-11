// Reply shapes of the mobile app's catalogue endpoints (GET /api/mobile/exams/**). Types only.
// The app keeps the same shapes in educationplatform-mobile/src/features/exams/types.ts; change both together.
import type { BriefingFact } from "@/modules/exams/briefing-summary";
import type { EntranceSubject, ExamProgram, ExamStage } from "@/modules/exams/types";
import type { HubState, MockAccess } from "@/modules/subscriptions/mock-access";

/** The website's programme paths: /exams/sat … /exams/eesh. */
export type ProgramId = "sat" | "ielts" | "toefl" | "eesh" | "jlpt" | "hsk" | "topik";

/** GET /api/mobile/exams: the tickets of the /exams page (src/components/home-data.ts `homeExams`). */
export type HubExam = {
  id: ProgramId; name: string; symbol: string; who: string;
  /** One-level exams: "2ц 24м"; ЭЕШ: "1ц 40м / 1ц 20м". */
  time: string;
  /** The levels a programme screen splits into (JLPT N5/N4, HSK 1/2, TOPIK Ⅰ/Ⅱ); empty for a one-level exam. */
  levels: { name: string; stage?: string; mocks: number; time: string }[];
  sectionsLabel: string; sections: string;
  mocks: number; free: number;
};
export type HubReply = { exams: HubExam[]; total: number; price: { label: string; term: string } };

/** One free half-length mock, named as the website's FreeMockTile names it. */
export type FreeTile = { slug: string; label: string; meta: string };

/** One mock card of a programme hub (modules/exams/collection.tsx and the JLPT, HSK, TOEFL and TOPIK hub pages). */
export type HubMock = {
  slug: string; eyebrow: string; title: string;
  /** HSK: the title's pinyin; TOPIK: the topic list. */
  subtitle?: string;
  theme: string;
  /** The card's facts as printed: "98 асуулт", "134 мин", "R&W · Math". */
  meta: string[];
  /** hubCardLabel(): "Нээлттэй", "Энэ сар сонгосон" or the price. */
  access: string; state: HubState;
  /** Practice mode opens (bought or a plan). */
  practice: boolean;
  activeAttemptId: string | null;
  /** Questions already checked in practice mode, of `total`. */
  checked: number; total: number;
};
export type ProgramLevel = { id: string; label: string; free: FreeTile[]; mocks: HubMock[] };
/** SAT, IELTS, TOEFL (one level) and JLPT, HSK, TOPIK (a tab per level). `level` is the tab asked for with `?level=`. */
export type MocksReply = { kind: "mocks"; program: Exclude<ProgramId, "eesh">; eyebrow: string; title: string; level: string; levels: ProgramLevel[] };
export type EeshReply = {
  kind: "eesh"; program: "eesh"; eyebrow: string; title: string; subject: EntranceSubject; free: FreeTile[];
  subjects: { subject: EntranceSubject; label: string; count: number; format: string }[];
  years: { year: number; mocks: { slug: string; form: string; questionCount: number; points: number; durationMinutes: number }[] }[];
};
/** GET /api/mobile/exams/programs/[program]: what the programme's hub page lists. */
export type ProgramReply = MocksReply | EeshReply;

/** briefingAccess() as the briefing pages use it; `access` is the kind the one access rule returned. */
export type BriefingGate = {
  hasAccess: boolean; practice: boolean; free: boolean;
  /** When a 7-day purchase of this mock ends ("2026 оны 12-р сарын 18, 14:30"), null otherwise. */
  boughtUntil: string | null;
  /** The exam's Basic plan on sale, for the "or take the plan" offer. */
  plan: { program: string; title: string; amountMnt: number; regularMnt: number } | null;
  activeAttemptId: string | null; locked: string | null;
  access: MockAccess["kind"];
};
export type BriefingStage = { id: string; kind: ExamStage["kind"]; title: string; detail: string; minutes: string };
/** GET /api/mobile/exams/briefing/[slug]: what the mock's briefing page shows. No questions, keys or scripts. */
export type BriefingReply = {
  slug: string; program: ExamProgram;
  kind: "sat" | "ielts" | "toefl" | "jlpt" | "hsk" | "topik" | "entrance";
  /** The stack header: "Digital SAT", "TOEFL iBT", "JLPT N4", "HSK 2", "TOPIK Ⅱ", "ЭЕШ · Математик". */
  header: string;
  eyebrow: string; title: string; description: string;
  chips: string[]; facts: BriefingFact[]; priceNote: string;
  gate: BriefingGate; stages: BriefingStage[];
  /** The page's "before you start" rules. */
  rules: string[];
  /** What the start screen checks first: sound for a recorded part, the microphone for Speaking. ЭЕШ has none. */
  checks: { sound: boolean; microphone: boolean };
  /** The AI examiner can conduct the IELTS Speaking stages. */
  examiner: boolean;
  /** ЭЕШ: the paper's printed instructions. */
  notes: string[];
  sources: { label: string; url: string }[];
};
