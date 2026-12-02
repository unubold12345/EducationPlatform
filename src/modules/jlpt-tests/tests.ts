// JLPT Workshop tests (owner request 2026-12-01, "make jlpt a full reading and listening tests for jlpt workshop like
// others … real harder"): per level (N5, N4) five 文法・読解 papers and five 聴解 papers in the real blueprint, new
// content, harder than the mocks. A reading paper runs on its real time (40 / 55 minutes); a listening paper has one
// recording per question (its own voices) and a clock of the recordings plus the real answer pauses. The content is
// built from `MockExmps/jlpt-workshop-tests/_source/*.py` by its `build.py` into `tests/*.json` (keys, explanations and scripts
// included): only server code imports this file; the browser gets `publicJlptTest`, the stored state's public view
// and, once a test is marked, its scripts. No "server-only" and no "use client", so the rules can be unit tested.
// The sitting rules mirror the TOEFL Lab tests (`toefl-listening/tests.ts`) without modules or routing.
import rn501 from "./tests/reading-n5-01.json" with { type: "json" };
import rn502 from "./tests/reading-n5-02.json" with { type: "json" };
import rn503 from "./tests/reading-n5-03.json" with { type: "json" };
import rn504 from "./tests/reading-n5-04.json" with { type: "json" };
import rn505 from "./tests/reading-n5-05.json" with { type: "json" };
import rn401 from "./tests/reading-n4-01.json" with { type: "json" };
import rn402 from "./tests/reading-n4-02.json" with { type: "json" };
import rn403 from "./tests/reading-n4-03.json" with { type: "json" };
import rn404 from "./tests/reading-n4-04.json" with { type: "json" };
import rn405 from "./tests/reading-n4-05.json" with { type: "json" };
import ln501 from "./tests/listening-n5-01.json" with { type: "json" };
import ln502 from "./tests/listening-n5-02.json" with { type: "json" };
import ln503 from "./tests/listening-n5-03.json" with { type: "json" };
import ln504 from "./tests/listening-n5-04.json" with { type: "json" };
import ln505 from "./tests/listening-n5-05.json" with { type: "json" };
import ln401 from "./tests/listening-n4-01.json" with { type: "json" };
import ln402 from "./tests/listening-n4-02.json" with { type: "json" };
import ln403 from "./tests/listening-n4-03.json" with { type: "json" };
import ln404 from "./tests/listening-n4-04.json" with { type: "json" };
import ln405 from "./tests/listening-n4-05.json" with { type: "json" };

export type TestSkill = "reading" | "listening";
export type TestLevel = "N5" | "N4";
export type GroupType = "grammar-form" | "sentence-order" | "text-grammar" | "short-reading" | "medium-reading" | "information-retrieval"
  | "task-comprehension" | "key-points" | "verbal-expressions" | "quick-response";

/** One line of a recording's script; `speaker` is null for the narrator, else 男 / 女 (男２ / 女２). */
export type ScriptLine = { speaker: string | null; text: string };
export type TestQuestion = {
  id: string; number: number; prompt: string; options: string[]; answer: number; explanation: string;
  /** The three choices are only heard (発話表現, 即時応答). */
  spoken?: boolean;
  /** The whole sentence of a ★ item. */
  solution?: string;
};
export type PublicQuestion = { id: string; number: number; prompt: string; options: string[]; spoken?: boolean };
type TestSet<Q> = {
  id: string;
  /** A reading text shared by this set's questions. */
  passage?: string;
  /** A listening question's recording ("q07"; the file is `<skill>-<level>-<NN>-<clip>.mp3`) and its length. */
  clip?: string; seconds?: number;
  questions: Q[];
};
export type FullSet = TestSet<TestQuestion> & { transcript?: ScriptLine[] };
export type PublicSet = TestSet<PublicQuestion>;
type Group<S> = { number: number; type: GroupType; instructions: string; sets: S[] };
type TestBase = { id: string; skill: TestSkill; level: TestLevel; number: number; summary: string; /** The clock. */ seconds: number };
export type JlptTest = TestBase & { groups: Group<FullSet>[] };
export type PublicJlptTest = TestBase & { groups: Group<PublicSet>[] };

/** Reading before listening, N5 before N4. */
export const jlptTests = [rn501, rn502, rn503, rn504, rn505, rn401, rn402, rn403, rn404, rn405, ln501, ln502, ln503, ln504, ln505, ln401, ln402, ln403, ln404, ln405] as unknown as JlptTest[];
export const TEST_SKILLS: readonly TestSkill[] = ["reading", "listening"];
export const isTestSkill = (value: unknown): value is TestSkill => value === "reading" || value === "listening";
export const isJlptTestId = (value: unknown): value is string => typeof value === "string" && /^jlpt-(reading|listening)-n[45]-\d{2}$/.test(value);
export function findJlptTest(id: unknown) {
  return isJlptTestId(id) ? jlptTests.find(test => test.id === id) ?? null : null;
}
/** `n5-01` of `/labs/reading/jlpt/n5-01`. */
export const testSlug = (test: TestBase) => `${test.level.toLowerCase()}-${String(test.number).padStart(2, "0")}`;
export function findJlptTestBySlug(skill: TestSkill, slug: string) {
  return /^n[45]-\d{2}$/.test(slug) ? findJlptTest(`jlpt-${skill}-${slug}`) : null;
}
export const testsOf = (skill: TestSkill) => jlptTests.filter(test => test.skill === skill);
export const questionsOf = (test: JlptTest | PublicJlptTest) => test.groups.flatMap(group => group.sets.flatMap(set => set.questions as PublicQuestion[]));
export const testQuestionCount = (test: JlptTest | PublicJlptTest) => questionsOf(test).length;
export const testMinutes = (test: TestBase) => Math.round(test.seconds / 60);

/** A listening question whose wording is only heard: the page gets no prompt for it before the end. */
const heardOnly = (type: GroupType) => type === "task-comprehension" || type === "key-points" || type === "quick-response";

/** The test without keys, explanations, scripts, heard-only questions or spoken choices: what the runner gets. */
export function publicJlptTest(test: JlptTest): PublicJlptTest {
  return {
    id: test.id, skill: test.skill, level: test.level, number: test.number, summary: test.summary, seconds: test.seconds,
    groups: test.groups.map(group => ({
      number: group.number, type: group.type, instructions: group.instructions,
      sets: group.sets.map(set => ({
        id: set.id, ...(set.passage ? { passage: set.passage } : {}), ...(set.clip ? { clip: set.clip, seconds: set.seconds ?? 0 } : {}),
        questions: set.questions.map(question => ({
          id: question.id, number: question.number, prompt: heardOnly(group.type) ? "" : question.prompt,
          options: question.spoken ? question.options.map((_, at) => String(at + 1)) : question.options,
          ...(question.spoken ? { spoken: true } : {}),
        })),
      })),
    })),
  };
}

const located = new WeakMap<JlptTest, Map<string, { question: TestQuestion; group: Group<FullSet> }>>();
function index(test: JlptTest) {
  let map = located.get(test);
  if (!map) {
    map = new Map();
    for (const group of test.groups) for (const set of group.sets) for (const question of set.questions) map.set(question.id, { question, group });
    located.set(test, map);
  }
  return map;
}
/** The recording file of a clip of this test, or null: the only way a request's clip name becomes a file name. */
export function clipFile(test: JlptTest, clip: unknown): string | null {
  if (test.skill !== "listening" || typeof clip !== "string") return null;
  return test.groups.some(group => group.sets.some(set => set.clip === clip)) ? `${test.id.slice("jlpt-".length)}-${clip}.mp3` : null;
}

// ---------- Answers and marking ----------

/** The chosen option's index per question id. */
export type TestAnswers = Record<string, number>;
export type TestItemResult = {
  id: string; correct: boolean; answer: number; explanation: string;
  /** What the page did not have during the test: a heard-only question, the spoken choices, a ★ item's sentence. */
  prompt?: string; options?: string[]; solution?: string;
};
export type TestResult = {
  correct: number; total: number;
  /** Seconds the test took while timed, else null. */
  seconds: number | null;
  groups: { number: number; correct: number; total: number }[];
  items: TestItemResult[];
};

export function gradeTest(test: JlptTest, answers: TestAnswers, seconds: number | null): TestResult {
  const given = (id: string) => Object.prototype.hasOwnProperty.call(answers, id) ? answers[id] : undefined;
  const groups: TestResult["groups"] = [];
  const items: TestItemResult[] = [];
  for (const group of test.groups) {
    let correct = 0, total = 0;
    for (const set of group.sets) for (const question of set.questions) {
      const right = given(question.id) === question.answer;
      total++;
      if (right) correct++;
      items.push({
        id: question.id, correct: right, answer: question.answer, explanation: question.explanation,
        ...(heardOnly(group.type) && question.prompt ? { prompt: question.prompt } : {}),
        ...(question.spoken ? { options: question.options } : {}), ...(question.solution ? { solution: question.solution } : {}),
      });
    }
    groups.push({ number: group.number, correct, total });
  }
  return { correct: items.filter(item => item.correct).length, total: items.length, seconds, groups, items };
}

// ---------- Progress on one test ----------

/** `ready` before the start, `running` during the test, `done` after it (the result is kept until a retry). */
export type TestStage = "ready" | "running" | "done";
export type JlptTestState = {
  stage: TestStage;
  /** Exam conditions: the clock runs; a listening test plays every recording once and only moves forward. */
  timed: boolean;
  /** When the test started (timed only). */
  startedAt: number | null;
  answers: TestAnswers;
  result: TestResult | null;
  best: number | null;
  attempts: number;
};
export const blankTestState = (): JlptTestState => ({ stage: "ready", timed: true, startedAt: null, answers: {}, result: null, best: null, attempts: 0 });

/** Whether this student may hear the test's recordings now: from the start on. */
export const recordingsOpen = (state: Pick<JlptTestState, "stage">) => state.stage !== "ready";
/** The scripts of a marked listening test, by clip; nothing before the end. */
export function reviewOf(test: JlptTest, state: Pick<JlptTestState, "stage">): Record<string, ScriptLine[]> {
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
export function readTestAnswers(test: JlptTest, value: unknown): TestAnswers | null {
  if (!record(value)) return null;
  const known = index(test);
  const answers: TestAnswers = {};
  for (const [id, answer] of Object.entries(value)) {
    const found = known.get(id);
    if (!found || !int(answer, 0, found.question.options.length - 1)) return null;
    answers[id] = answer;
  }
  return answers;
}
function readResult(value: unknown): TestResult | null {
  if (!record(value) || !int(value.correct, 0, 200) || !int(value.total, 1, 200)) return null;
  const strings = (list: unknown) => Array.isArray(list) && list.every(item => typeof item === "string") ? list as string[] : null;
  const items = Array.isArray(value.items) ? value.items.flatMap((item): TestItemResult[] => {
    if (!record(item) || typeof item.id !== "string" || typeof item.correct !== "boolean" || !int(item.answer, 0, 3) || typeof item.explanation !== "string") return [];
    const options = strings(item.options);
    return [{
      id: item.id, correct: item.correct, answer: item.answer, explanation: item.explanation,
      ...(typeof item.prompt === "string" ? { prompt: item.prompt } : {}), ...(options ? { options } : {}), ...(typeof item.solution === "string" ? { solution: item.solution } : {}),
    }];
  }) : [];
  const groups = Array.isArray(value.groups) ? value.groups.flatMap(group => record(group) && int(group.number, 1, 9) && int(group.correct, 0, 200) && int(group.total, 0, 200)
    ? [{ number: group.number, correct: group.correct, total: group.total }] : []) : [];
  return { correct: value.correct, total: value.total, seconds: int(value.seconds, 0, SECONDS_MAX) ? value.seconds : null, groups, items };
}
/** The stored state, read defensively: anything out of shape starts the test afresh but keeps the best score. */
export function readTestState(test: JlptTest, value: unknown): JlptTestState {
  const blank = blankTestState();
  if (!record(value)) return blank;
  const best = int(value.best, 0, 200) ? value.best : null;
  const attempts = int(value.attempts, 0, 9999) ? value.attempts : 0;
  const stage = STAGES.includes(value.stage as TestStage) ? value.stage as TestStage : "ready";
  const result = readResult(value.result);
  if (stage === "done" && !result) return { ...blank, best, attempts };
  return {
    stage, timed: value.timed === true, startedAt: moment(value.startedAt) ? value.startedAt : null,
    answers: readTestAnswers(test, value.answers) ?? {}, result: stage === "done" ? result : null, best, attempts,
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

export type TestOutcome = { state: JlptTestState; changed: boolean } | { stale: true } | { invalid: true };
/** Seconds a timed test's last save or the page's own submit may arrive after its clock ends (network, a slow tab). */
export const LATE_GRACE_SECONDS = 20;
/** A timed test whose clock (plus the grace) has run out: its answers no longer change. */
export function overTime(test: JlptTest, state: JlptTestState, now: number) {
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
export function applyTestRequest(test: JlptTest, state: JlptTestState, request: TestRequest, now: number): TestOutcome {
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
      return { changed: true, state: { ...blankTestState(), timed: state.timed, best: state.best, attempts: state.attempts } };
  }
}

/** A test's card on the workshop page: where the student is, and the best score so far. */
export type TestCardState = { stage: TestStage; best: number | null };
export const cardState = (state: JlptTestState): TestCardState => ({ stage: state.stage, best: state.best });
