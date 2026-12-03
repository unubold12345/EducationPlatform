// HSK Workshop tests (owner request 2026-12-02, "now make example real tests for HSK … voices different from mock
// exams"): per level (HSK 1, HSK 2) five 听力 and five 阅读 papers in the HSK 3.0 parts, new items, harder than the
// mocks. A reading paper runs on its real time (25 / 30 minutes); a listening paper has one recording per question
// (one per picture-bank part), in its own voices, and a clock of the recordings plus answer pauses. The content is
// built from `MockExmps/hsk-workshop-tests/_source/*.py` by its `build.py` into `tests/*.json` (keys, explanations and scripts
// included): only server code imports this file; the browser gets `publicHskTest`, the stored state's public view
// and, once a test is marked, its scripts. No "server-only" and no "use client", so the rules can be unit tested.
// The sitting rules are the JLPT Workshop tests' (`jlpt-tests/tests.ts`), over this paper's own shape.
import r101 from "./tests/reading-1-01.json" with { type: "json" };
import r102 from "./tests/reading-1-02.json" with { type: "json" };
import r103 from "./tests/reading-1-03.json" with { type: "json" };
import r104 from "./tests/reading-1-04.json" with { type: "json" };
import r105 from "./tests/reading-1-05.json" with { type: "json" };
import r201 from "./tests/reading-2-01.json" with { type: "json" };
import r202 from "./tests/reading-2-02.json" with { type: "json" };
import r203 from "./tests/reading-2-03.json" with { type: "json" };
import r204 from "./tests/reading-2-04.json" with { type: "json" };
import r205 from "./tests/reading-2-05.json" with { type: "json" };
import l101 from "./tests/listening-1-01.json" with { type: "json" };
import l102 from "./tests/listening-1-02.json" with { type: "json" };
import l103 from "./tests/listening-1-03.json" with { type: "json" };
import l104 from "./tests/listening-1-04.json" with { type: "json" };
import l105 from "./tests/listening-1-05.json" with { type: "json" };
import l201 from "./tests/listening-2-01.json" with { type: "json" };
import l202 from "./tests/listening-2-02.json" with { type: "json" };
import l203 from "./tests/listening-2-03.json" with { type: "json" };
import l204 from "./tests/listening-2-04.json" with { type: "json" };
import l205 from "./tests/listening-2-05.json" with { type: "json" };

export type TestSkill = "reading" | "listening";
export type TestLevel = 1 | 2;
// HSK 1 Listening Part 2 is `question-reply` (a question is heard, the reply that fits is chosen) and Part 4 is
// `statement-question` (one speaker, then a question), as on the HSK 3.0 sample paper; HSK 2 Part 3 is `dialogue-question`.
export type GroupType = "word-picture" | "sentence-picture" | "question-reply" | "dialogue-picture" | "dialogue-question" | "statement-question"
  | "sentence-picture-bank" | "question-answer" | "gap" | "sentence-match" | "text-question";

/** Chinese with its pinyin line. */
export type Line = { text: string; pinyin: string };
/** One line of a recording's script; `speaker` is null for the narrator (a question, an item number), else 男 / 女. */
export type ScriptLine = Line & { speaker: string | null };
/** A choice or a bank entry: a picture (`src`, `alt`) or a text with its pinyin. */
export type Choice = { label: string; src?: string; alt?: string; text?: string; pinyin?: string };
export type PublicQuestion = {
  id: string; number: number;
  /** The answer labels (A–C of its own choices, or A–F of the set's bank). */
  options: string[];
  /** The printed sentence, question or text (Reading). */
  line?: Line;
  /** The ★ question of a text. */
  statement?: Line;
  choices?: Choice[];
};
export type TestQuestion = PublicQuestion & { answer: number; explanation: string; /** A bank dialogue as recorded. */ script?: ScriptLine[] };
type TestSet<Q> = {
  id: string;
  /** The pictures, answers, words or sentences this set's questions choose from. */
  bank?: Choice[];
  /** A listening recording ("q07", or "p3" for a bank part; the file is `<skill>-<level>-<NN>-<clip>.mp3`) and its length. */
  clip?: string; seconds?: number;
  questions: Q[];
};
export type FullSet = TestSet<TestQuestion> & { transcript?: ScriptLine[] };
export type PublicSet = TestSet<PublicQuestion>;
type Group<S> = { number: number; /** 第一部分 = 1 (HSK 2 prints two groups under one part). */ part: number; type: GroupType; title: string; task: Line; note: string; sets: S[] };
type TestBase = {
  id: string; skill: TestSkill; level: TestLevel; number: number; summary: string; /** The clock. */ seconds: number;
  /** Raised by the pack's build when a test's questions change (absent = 1): progress stored on another revision starts afresh. */
  revision?: number;
};
export type HskTest = TestBase & { groups: Group<FullSet>[] };
export type PublicHskTest = TestBase & { groups: Group<PublicSet>[] };

/** Reading before listening, HSK 1 before HSK 2. */
export const hskTests = [r101, r102, r103, r104, r105, r201, r202, r203, r204, r205, l101, l102, l103, l104, l105, l201, l202, l203, l204, l205] as unknown as HskTest[];
export const TEST_SKILLS: readonly TestSkill[] = ["reading", "listening"];
export const isTestSkill = (value: unknown): value is TestSkill => value === "reading" || value === "listening";
export const isHskTestId = (value: unknown): value is string => typeof value === "string" && /^hsk-(reading|listening)-[12]-\d{2}$/.test(value);
export function findHskTest(id: unknown) {
  return isHskTestId(id) ? hskTests.find(test => test.id === id) ?? null : null;
}
/** `hsk1-01` of `/labs/reading/hsk/hsk1-01`. */
export const testSlug = (test: TestBase) => `hsk${test.level}-${String(test.number).padStart(2, "0")}`;
export function findHskTestBySlug(skill: TestSkill, slug: string) {
  const match = /^hsk([12])-(\d{2})$/.exec(slug);
  return match ? findHskTest(`hsk-${skill}-${match[1]}-${match[2]}`) : null;
}
export const testsOf = (skill: TestSkill) => hskTests.filter(test => test.skill === skill);
export const questionsOf = (test: HskTest | PublicHskTest) => test.groups.flatMap(group => group.sets.flatMap(set => set.questions as PublicQuestion[]));
export const testQuestionCount = (test: HskTest | PublicHskTest) => questionsOf(test).length;
export const testMinutes = (test: TestBase) => Math.round(test.seconds / 60);

/** The test without keys, explanations or scripts: what the runner gets. Every field is named, so nothing else passes. */
export function publicHskTest(test: HskTest): PublicHskTest {
  const line = (value: Line): Line => ({ text: value.text, pinyin: value.pinyin });
  const choice = (value: Choice): Choice => value.src !== undefined ? { label: value.label, src: value.src, alt: value.alt ?? "" } : { label: value.label, text: value.text ?? "", pinyin: value.pinyin ?? "" };
  return {
    id: test.id, skill: test.skill, level: test.level, number: test.number, summary: test.summary, seconds: test.seconds,
    groups: test.groups.map(group => ({
      number: group.number, part: group.part, type: group.type, title: group.title, task: line(group.task), note: group.note,
      sets: group.sets.map(set => ({
        id: set.id, ...(set.bank ? { bank: set.bank.map(choice) } : {}), ...(set.clip ? { clip: set.clip, seconds: set.seconds ?? 0 } : {}),
        questions: set.questions.map(question => ({
          id: question.id, number: question.number, options: [...question.options],
          ...(question.line ? { line: line(question.line) } : {}), ...(question.statement ? { statement: line(question.statement) } : {}),
          ...(question.choices ? { choices: question.choices.map(choice) } : {}),
        })),
      })),
    })),
  };
}

const located = new WeakMap<HskTest, Map<string, TestQuestion>>();
function index(test: HskTest) {
  let map = located.get(test);
  if (!map) {
    map = new Map();
    for (const group of test.groups) for (const set of group.sets) for (const question of set.questions) map.set(question.id, question);
    located.set(test, map);
  }
  return map;
}
/** The recording file of a clip of this test, or null: the only way a request's clip name becomes a file name. */
export function clipFile(test: HskTest, clip: unknown): string | null {
  if (test.skill !== "listening" || typeof clip !== "string") return null;
  return test.groups.some(group => group.sets.some(set => set.clip === clip)) ? `${test.id.slice("hsk-".length)}-${clip}.mp3` : null;
}

// ---------- Answers and marking ----------

/** The chosen option's index per question id. */
export type TestAnswers = Record<string, number>;
export type TestItemResult = { id: string; correct: boolean; answer: number; explanation: string };
export type TestResult = {
  correct: number; total: number;
  /** Seconds the test took while timed, else null. */
  seconds: number | null;
  groups: { number: number; correct: number; total: number }[];
  items: TestItemResult[];
};

export function gradeTest(test: HskTest, answers: TestAnswers, seconds: number | null): TestResult {
  const given = (id: string) => Object.prototype.hasOwnProperty.call(answers, id) ? answers[id] : undefined;
  const groups: TestResult["groups"] = [];
  const items: TestItemResult[] = [];
  for (const group of test.groups) {
    let correct = 0, total = 0;
    for (const set of group.sets) for (const question of set.questions) {
      const right = given(question.id) === question.answer;
      total++;
      if (right) correct++;
      items.push({ id: question.id, correct: right, answer: question.answer, explanation: question.explanation });
    }
    groups.push({ number: group.number, correct, total });
  }
  return { correct: items.filter(item => item.correct).length, total: items.length, seconds, groups, items };
}

// ---------- Progress on one test ----------

/** `ready` before the start, `running` during the test, `done` after it (the result is kept until a retry). */
export type TestStage = "ready" | "running" | "done";
export type HskTestState = {
  stage: TestStage;
  /** Exam conditions: the clock runs; a listening test plays every recording once and only moves forward. */
  timed: boolean;
  /** When the test started (timed only). */
  startedAt: number | null;
  answers: TestAnswers;
  result: TestResult | null;
  best: number | null;
  attempts: number;
  /** The test's revision these answers belong to, when it is not 1. */
  revision?: number;
};
export const blankTestState = (): HskTestState => ({ stage: "ready", timed: true, startedAt: null, answers: {}, result: null, best: null, attempts: 0 });

/** Whether this student may hear the test's recordings now: from the start on. */
export const recordingsOpen = (state: Pick<HskTestState, "stage">) => state.stage !== "ready";
/** The scripts of a marked listening test, by clip; nothing before the end. */
export function reviewOf(test: HskTest, state: Pick<HskTestState, "stage">): Record<string, ScriptLine[]> {
  const review: Record<string, ScriptLine[]> = {};
  if (state.stage !== "done") return review;
  for (const group of test.groups) for (const set of group.sets) if (set.clip && set.transcript) review[set.clip] = set.transcript;
  return review;
}

const record = (value: unknown): value is Record<string, unknown> => Boolean(value) && typeof value === "object" && !Array.isArray(value);
const int = (value: unknown, min: number, max: number): value is number => typeof value === "number" && Number.isInteger(value) && value >= min && value <= max;
const moment = (value: unknown): value is number => typeof value === "number" && Number.isFinite(value) && value > 0;
const SECONDS_MAX = 86_400;
const STAGES: readonly TestStage[] = ["ready", "running", "done"];

/** Answers for this test's questions only, each an option index; null when anything is out of shape. */
export function readTestAnswers(test: HskTest, value: unknown): TestAnswers | null {
  if (!record(value)) return null;
  const known = index(test);
  const answers: TestAnswers = {};
  for (const [id, answer] of Object.entries(value)) {
    const found = known.get(id);
    if (!found || !int(answer, 0, found.options.length - 1)) return null;
    answers[id] = answer;
  }
  return answers;
}
function readResult(value: unknown): TestResult | null {
  if (!record(value) || !int(value.correct, 0, 200) || !int(value.total, 1, 200)) return null;
  const items = Array.isArray(value.items) ? value.items.flatMap((item): TestItemResult[] =>
    record(item) && typeof item.id === "string" && typeof item.correct === "boolean" && int(item.answer, 0, 5) && typeof item.explanation === "string"
      ? [{ id: item.id, correct: item.correct, answer: item.answer, explanation: item.explanation }] : []) : [];
  const groups = Array.isArray(value.groups) ? value.groups.flatMap(group => record(group) && int(group.number, 1, 9) && int(group.correct, 0, 200) && int(group.total, 0, 200)
    ? [{ number: group.number, correct: group.correct, total: group.total }] : []) : [];
  return { correct: value.correct, total: value.total, seconds: int(value.seconds, 0, SECONDS_MAX) ? value.seconds : null, groups, items };
}
/**
 * The stored state, read defensively: anything out of shape starts the test afresh but keeps the best score, and so
 * does progress stored on another revision of the test (its answers and explanations belong to other questions).
 */
export function readTestState(test: HskTest, value: unknown): HskTestState {
  const revision = test.revision ?? 1;
  const stamp = revision === 1 ? {} : { revision };
  const blank = { ...blankTestState(), ...stamp };
  if (!record(value)) return blank;
  const best = int(value.best, 0, 200) ? value.best : null;
  const attempts = int(value.attempts, 0, 9999) ? value.attempts : 0;
  const stage = STAGES.includes(value.stage as TestStage) ? value.stage as TestStage : "ready";
  const result = readResult(value.result);
  if (stage === "done" && !result || (int(value.revision, 2, 9999) ? value.revision : 1) !== revision) return { ...blank, best, attempts };
  return {
    stage, timed: value.timed === true, startedAt: moment(value.startedAt) ? value.startedAt : null,
    answers: readTestAnswers(test, value.answers) ?? {}, result: stage === "done" ? result : null, best, attempts, ...stamp,
  };
}

export type TestRequest =
  | { action: "start"; timed: boolean; attempts: number }
  | { action: "save" | "finish"; answers: unknown; attempts: number }
  | { action: "retry"; attempts: number };
/** The request's shape; the answers are read against the test by `applyTestRequest`. */
export function readTestRequest(value: unknown): TestRequest | null {
  if (!record(value) || !int(value.attempts, 0, 9999)) return null;
  const keys = Object.keys(value);
  // Exactly these keys: nothing missing, nothing extra.
  const only = (...allowed: string[]) => keys.length === allowed.length && keys.every(key => allowed.includes(key));
  const attempts = value.attempts;
  switch (value.action) {
    case "start": return only("action", "attempts", "timed") && typeof value.timed === "boolean" ? { action: "start", timed: value.timed, attempts } : null;
    case "save": case "finish": return only("action", "attempts", "answers") ? { action: value.action, answers: value.answers, attempts } : null;
    case "retry": return only("action", "attempts") ? { action: "retry", attempts } : null;
    default: return null;
  }
}

export type TestOutcome = { state: HskTestState; changed: boolean } | { stale: true } | { invalid: true };
/** Seconds a timed test's last save or the page's own submit may arrive after its clock ends (network, a slow tab). */
export const LATE_GRACE_SECONDS = 20;
/** A timed test whose clock (plus the grace) has run out: its answers no longer change. */
export function overTime(test: HskTest, state: HskTestState, now: number) {
  if (state.stage !== "running" || !state.timed || state.startedAt === null) return false;
  return now > state.startedAt + (test.seconds + LATE_GRACE_SECONDS) * 1000;
}
const sameAnswers = (a: TestAnswers, b: TestAnswers) => {
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every(key => a[key] === b[key]);
};

/**
 * One change to a test's progress, marked here from the built-in key (never from the browser). Every request carries
 * the attempt count the page has seen and must fit the current stage, so a second tab or a repeated click gets `stale`
 * instead of changing a test it no longer shows. Once a timed test's clock has run out (plus `LATE_GRACE_SECONDS`),
 * saves change nothing and the submit is marked from the answers saved in time, so a page kept open offline cannot
 * add answers after the time.
 */
export function applyTestRequest(test: HskTest, state: HskTestState, request: TestRequest, now: number): TestOutcome {
  if (request.attempts !== state.attempts) return { stale: true };
  const late = overTime(test, state, now);
  switch (request.action) {
    case "start":
      if (state.stage !== "ready") return { stale: true };
      return { changed: true, state: { ...state, stage: "running", timed: request.timed, startedAt: request.timed ? now : null, answers: {}, result: null } };
    case "save": {
      if (state.stage !== "running") return { stale: true };
      const answers = readTestAnswers(test, request.answers);
      if (!answers) return { invalid: true };
      if (late || sameAnswers(state.answers, answers)) return { changed: false, state };
      return { changed: true, state: { ...state, answers } };
    }
    case "finish": {
      if (state.stage !== "running") return { stale: true };
      const sent = readTestAnswers(test, request.answers);
      if (!sent) return { invalid: true };
      const answers = late ? state.answers : sent;
      const seconds = state.timed && state.startedAt !== null ? Math.min(test.seconds, SECONDS_MAX, Math.max(0, Math.round((now - state.startedAt) / 1000))) : null;
      const result = gradeTest(test, answers, seconds);
      return { changed: true, state: { ...state, stage: "done", answers, startedAt: null, result, best: Math.max(state.best ?? 0, result.correct), attempts: state.attempts + 1 } };
    }
    case "retry":
      return { changed: true, state: { ...blankTestState(), timed: state.timed, best: state.best, attempts: state.attempts, ...(state.revision ? { revision: state.revision } : {}) } };
  }
}

/** A test's card on the workshop page: where the student is, and the best score so far. */
export type TestCardState = { stage: TestStage; best: number | null };
export const cardState = (state: HskTestState): TestCardState => ({ stage: state.stage, best: state.best });
