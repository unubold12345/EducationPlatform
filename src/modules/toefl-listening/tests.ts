// TOEFL Listening Lab: ten full TOEFL iBT Listening sections (owner request 2026-12-01, "make 10 full listenings for
// toefl listening workshop, make it real test like harder"), in the format ETS uses since 21 January 2026 and the
// blueprint of the nine mocks: Module 1 (routing; 12 Choose a Response, 4 conversations, 2 announcements, 2 academic
// talks = 32 questions), then Module 2 Upper from 20 correct answers or Lower below that (15 questions). Both second
// modules are written; after the test the student may also work through the other one. Each module's clock is its
// recordings plus the mocks' answer windows (`seconds`, set by the build from the recordings' lengths). The content is
// built from `MockExmps/toefl-listening-lab/_source/testNN.py` by its `build.py` into `tests/NN.json` (keys and scripts
// included): only server code imports this file; the browser gets `publicListeningTest`, the stored state's public
// view and, once a module is marked, its scripts. No "server-only" and no "use client", so the rules can be unit
// tested. The sitting rules mirror the Reading Lab's tests (`reading-lab/toefl-tests.ts`).
import rekeyData from "./rekey.json" with { type: "json" };
import { rekeyedState, type KeyMoves } from "../workshops/rekey-state.ts";
import t01 from "./tests/01.json" with { type: "json" };
import t02 from "./tests/02.json" with { type: "json" };
import t03 from "./tests/03.json" with { type: "json" };
import t04 from "./tests/04.json" with { type: "json" };
import t05 from "./tests/05.json" with { type: "json" };
import t06 from "./tests/06.json" with { type: "json" };
import t07 from "./tests/07.json" with { type: "json" };
import t08 from "./tests/08.json" with { type: "json" };
import t09 from "./tests/09.json" with { type: "json" };
import t10 from "./tests/10.json" with { type: "json" };

export const TEST_MODULES = ["router", "lower", "upper"] as const;
export type TestModule = typeof TEST_MODULES[number];
export type TestRoute = "lower" | "upper";
export type TaskType = "response" | "conversation" | "announcement" | "talk";

/** One turn of a script; `speaker` is null for a single speaker. */
export type ScriptLine = { speaker: string | null; text: string };
export type TestQuestion = { id: string; number: number; kind: string; prompt: string; options: string[]; answer: number; explanation: string; evidence?: string };
export type PublicQuestion = Omit<TestQuestion, "answer" | "explanation" | "evidence">;
type Task<Q> = {
  type: TaskType;
  /** The recording's id inside its test ("r-13"); the file is `NN-<clip>.mp3`. */
  clip: string;
  /** The recording's length. */
  seconds: number;
  /** The printed line of a set ("Listen to a conversation between two students."); a Choose a Response item has none. */
  setting?: string;
  questions: Q[];
};
export type FullTask = Task<TestQuestion> & { transcript: ScriptLine[]; subject?: string; title?: string };
export type PublicTask = Task<PublicQuestion>;

type TestBase = {
  id: string; number: number; summary: string;
  /** The topics of the four academic talks (Module 1, then Module 2 Upper). */
  talks: string[];
  /** Each module's clock in seconds. */
  seconds: Record<TestModule, number>;
  /** Module 2 Upper from `upper` correct answers of the routing module's `of`. */
  routing: { upper: number; of: number };
};
export type ToeflListeningTest = TestBase & { modules: Record<TestModule, FullTask[]> };
export type PublicListeningTest = TestBase & { modules: Record<TestModule, PublicTask[]> };

export const toeflListeningTests = [t01, t02, t03, t04, t05, t06, t07, t08, t09, t10] as unknown as ToeflListeningTest[];
/** Owner rule for the labs' built-in tests (2026-11-23): the first is open to every account; the rest need a plan that opens the TOEFL Workshop. */
export const FREE_LISTENING_TESTS = 1;
export const freeListeningTest = (id: string) => toeflListeningTests.slice(0, FREE_LISTENING_TESTS).some(test => test.id === id);
export const isListeningTestId = (value: unknown): value is string => typeof value === "string" && /^toefl-listening-\d{2}$/.test(value);
export function findListeningTest(id: unknown) {
  return isListeningTestId(id) ? toeflListeningTests.find(test => test.id === id) ?? null : null;
}
export const MODULE2_QUESTIONS = 15;
/** Questions and seconds a student meets: Module 1 and one Module 2 (the Upper clock, the longer one, for the card). */
export const testQuestions = (test: TestBase) => test.routing.of + MODULE2_QUESTIONS;
export const testMinutes = (test: TestBase) => Math.round((test.seconds.router + test.seconds.upper) / 60);

/** The test without keys, explanations, evidence, scripts or talk topics per task: what the runner gets. */
export function publicListeningTest(test: ToeflListeningTest): PublicListeningTest {
  const strip = (task: FullTask): PublicTask => ({
    type: task.type, clip: task.clip, seconds: task.seconds, ...(task.setting ? { setting: task.setting } : {}),
    questions: task.questions.map(question => ({ id: question.id, number: question.number, kind: question.kind, prompt: question.prompt, options: question.options })),
  });
  return {
    id: test.id, number: test.number, summary: test.summary, talks: test.talks, seconds: test.seconds, routing: test.routing,
    modules: { router: test.modules.router.map(strip), lower: test.modules.lower.map(strip), upper: test.modules.upper.map(strip) },
  };
}

const located = new WeakMap<ToeflListeningTest, Map<string, TestQuestion>>();
function questionsOf(test: ToeflListeningTest) {
  let map = located.get(test);
  if (!map) {
    map = new Map();
    for (const name of TEST_MODULES) for (const task of test.modules[name]) for (const question of task.questions) map.set(question.id, question);
    located.set(test, map);
  }
  return map;
}
export const moduleIds = (test: ToeflListeningTest, module: TestModule) => test.modules[module].flatMap(task => task.questions.map(question => question.id));
/** The recording file of a clip of this test, or null: the only way a request's clip name becomes a file name. */
export function clipFile(test: ToeflListeningTest, clip: unknown): { module: TestModule; file: string } | null {
  if (typeof clip !== "string") return null;
  for (const name of TEST_MODULES) if (test.modules[name].some(task => task.clip === clip)) return { module: name, file: `${String(test.number).padStart(2, "0")}-${clip}.mp3` };
  return null;
}

// ---------- Answers and marking ----------

/** The chosen option's index per question id. */
export type TestAnswers = Record<string, number>;
export type TestItemResult = { id: string; correct: boolean; answer: string; explanation: string; evidence?: string };
export type ModuleGrade = { correct: number; total: number; items: TestItemResult[] };

const LETTERS = "ABCD";
export function gradeModule(test: ToeflListeningTest, module: TestModule, answers: TestAnswers): ModuleGrade {
  const given = (id: string) => Object.prototype.hasOwnProperty.call(answers, id) ? answers[id] : undefined;
  const items = test.modules[module].flatMap(task => task.questions.map((question): TestItemResult => ({
    id: question.id, correct: given(question.id) === question.answer, answer: LETTERS[question.answer], explanation: question.explanation,
    ...(question.evidence ? { evidence: question.evidence } : {}),
  })));
  return { correct: items.filter(item => item.correct).length, total: items.length, items };
}
export const routeFor = (test: TestBase, routerCorrect: number): TestRoute => routerCorrect >= test.routing.upper ? "upper" : "lower";
export const otherRoute = (route: TestRoute): TestRoute => route === "upper" ? "lower" : "upper";

// ---------- Progress on one test ----------

/**
 * `ready` before the start, `router` during Module 1, `module2` during the routed module, `done` after it (the result
 * is kept and the other Module 2 may be practised: `extra`).
 */
export type TestStage = "ready" | "router" | "module2" | "done";
export type TestResult = {
  route: TestRoute; router: number; module2: number; correct: number; total: number;
  /** Seconds each module took while timed, else null. */
  seconds: { router: number | null; module2: number | null };
  items: TestItemResult[];
};
export type ListeningTestState = {
  stage: TestStage;
  route: TestRoute | null;
  /** Exam conditions: each module on its clock, every recording once, no going back. */
  timed: boolean;
  /** When the current module started (timed only). */
  startedAt: number | null;
  routerSeconds: number | null;
  answers: TestAnswers;
  /** Kept on the server until the test is finished; the page never sees the Module 1 score before Module 2 ends. */
  routerCorrect: number | null;
  result: TestResult | null;
  /** The other Module 2, untimed practice after the test. */
  extra: { answers: TestAnswers; result: ModuleGrade | null } | null;
  best: number | null;
  attempts: number;
};
export const blankTestState = (): ListeningTestState => ({
  stage: "ready", route: null, timed: true, startedAt: null, routerSeconds: null, answers: {}, routerCorrect: null, result: null, extra: null, best: null, attempts: 0,
});
/** What the page may see of the stored state. */
export type PublicTestState = Omit<ListeningTestState, "routerCorrect">;
export function publicTestState(state: ListeningTestState): PublicTestState {
  return {
    stage: state.stage, route: state.route, timed: state.timed, startedAt: state.startedAt, routerSeconds: state.routerSeconds, answers: state.answers,
    result: state.result, extra: state.extra, best: state.best, attempts: state.attempts,
  };
}

/** The modules whose recordings this student may hear now: none before the start, Module 1 during it, then also the routed module, and every module once the test is finished. */
export function openModules(state: Pick<ListeningTestState, "stage" | "route">): TestModule[] {
  if (state.stage === "ready") return [];
  if (state.stage === "router") return ["router"];
  if (state.stage === "module2") return state.route ? ["router", state.route] : ["router"];
  return [...TEST_MODULES];
}
/** The modules whose scripts and talk topics the page may show: those already marked. */
export function markedModules(state: Pick<ListeningTestState, "stage" | "route" | "extra">): TestModule[] {
  if (state.stage !== "done" || !state.route) return [];
  return state.extra?.result ? ["router", state.route, otherRoute(state.route)] : ["router", state.route];
}
export type TaskReview = { transcript: ScriptLine[]; title?: string };
/** Scripts (and talk topics) of the marked modules, by clip. */
export function reviewOf(test: ToeflListeningTest, state: Pick<ListeningTestState, "stage" | "route" | "extra">): Record<string, TaskReview> {
  const review: Record<string, TaskReview> = {};
  for (const name of markedModules(state)) for (const task of test.modules[name]) review[task.clip] = { transcript: task.transcript, ...(task.title ? { title: task.title } : {}) };
  return review;
}

const record = (value: unknown): value is Record<string, unknown> => Boolean(value) && typeof value === "object" && !Array.isArray(value);
const int = (value: unknown, min: number, max: number): value is number => typeof value === "number" && Number.isInteger(value) && value >= min && value <= max;
const moment = (value: unknown): value is number => typeof value === "number" && Number.isFinite(value) && value > 0;
const SECONDS_MAX = 86_400;
const STAGES: readonly TestStage[] = ["ready", "router", "module2", "done"];
const isRoute = (value: unknown): value is TestRoute => value === "lower" || value === "upper";

/** Answers for the named questions only, each an option index; null when anything is out of shape. */
export function readTestAnswers(test: ToeflListeningTest, ids: readonly string[], value: unknown): TestAnswers | null {
  if (!record(value)) return null;
  const allowed = new Set(ids);
  const index = questionsOf(test);
  const answers: TestAnswers = {};
  for (const [id, answer] of Object.entries(value)) {
    const question = allowed.has(id) ? index.get(id) : undefined;
    if (!question || !int(answer, 0, question.options.length - 1)) return null;
    answers[id] = answer;
  }
  return answers;
}
function readItems(value: unknown): TestItemResult[] {
  return Array.isArray(value) ? value.flatMap(item => record(item) && typeof item.id === "string" && typeof item.correct === "boolean"
    && typeof item.answer === "string" && typeof item.explanation === "string"
    ? [{ id: item.id, correct: item.correct, answer: item.answer, explanation: item.explanation, ...(typeof item.evidence === "string" ? { evidence: item.evidence } : {}) }] : []) : [];
}
function readGrade(value: unknown): ModuleGrade | null {
  return record(value) && int(value.correct, 0, 100) && int(value.total, 0, 100) ? { correct: value.correct, total: value.total, items: readItems(value.items) } : null;
}
function readResult(value: unknown): TestResult | null {
  if (!record(value) || !isRoute(value.route) || !int(value.router, 0, 100) || !int(value.module2, 0, 100) || !int(value.correct, 0, 200) || !int(value.total, 1, 200)) return null;
  const seconds = record(value.seconds) ? value.seconds : {};
  const second = (item: unknown) => int(item, 0, SECONDS_MAX) ? item : null;
  return {
    route: value.route, router: value.router, module2: value.module2, correct: value.correct, total: value.total,
    seconds: { router: second(seconds.router), module2: second(seconds.module2) }, items: readItems(value.items),
  };
}
/** The stored state, read defensively: anything out of shape starts the test afresh but keeps the best score. */
export function readTestState(test: ToeflListeningTest, stored: unknown): ListeningTestState {
  const blank = blankTestState();
  if (!record(stored)) return blank;
  // Progress saved before the 2026-12-03 re-key is moved to the current option order (workshops/rekey-state.ts).
  const value = rekeyedState(stored, (rekeyData as KeyMoves)[test.id], id => questionsOf(test).get(id)?.explanation);
  const best = int(value.best, 0, 200) ? value.best : null;
  const attempts = int(value.attempts, 0, 9999) ? value.attempts : 0;
  const stage = STAGES.includes(value.stage as TestStage) ? value.stage as TestStage : "ready";
  const route = isRoute(value.route) ? value.route : null;
  const answers = readTestAnswers(test, [...questionsOf(test).keys()], value.answers) ?? {};
  const result = readResult(value.result);
  const routerCorrect = int(value.routerCorrect, 0, 100) ? value.routerCorrect : null;
  const consistent = stage === "ready" || stage === "router" || (stage === "module2" && route !== null && routerCorrect !== null)
    || (stage === "done" && route !== null && result !== null);
  if (!consistent) return { ...blank, best, attempts };
  let extra: ListeningTestState["extra"] = null;
  if (stage === "done" && route && record(value.extra)) {
    extra = { answers: readTestAnswers(test, moduleIds(test, otherRoute(route)), value.extra.answers) ?? {}, result: readGrade(value.extra.result) };
  }
  return {
    stage, route, timed: value.timed === true, startedAt: moment(value.startedAt) ? value.startedAt : null,
    routerSeconds: int(value.routerSeconds, 0, SECONDS_MAX) ? value.routerSeconds : null,
    answers, routerCorrect, result, extra, best, attempts,
  };
}

export type TestRequest =
  | { action: "start"; timed: boolean; attempts: number }
  | { action: "save"; part: "router" | "module2" | "extra"; answers: unknown; attempts: number }
  | { action: "route" | "finish" | "extra"; answers: unknown; attempts: number }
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
    case "save": return only("action", "attempts", "part", "answers") && (value.part === "router" || value.part === "module2" || value.part === "extra")
      ? { action: "save", part: value.part, answers: value.answers, attempts } : null;
    case "route": case "finish": case "extra": return only("action", "attempts", "answers") ? { action: value.action, answers: value.answers, attempts } : null;
    case "retry": return only("action", "attempts") ? { action: "retry", attempts } : null;
    default: return null;
  }
}

export type TestOutcome = { state: ListeningTestState; changed: boolean } | { stale: true } | { invalid: true };
/** Seconds a timed module's last save or the page's own submit may arrive after its clock ends (network, a slow tab). */
export const LATE_GRACE_SECONDS = 20;
/** The module a stage is timing, if any. */
const timing = (state: ListeningTestState): TestModule | null => state.stage === "router" ? "router" : state.stage === "module2" ? state.route : null;
/** A timed module whose clock (plus the grace) has run out: its answers no longer change. */
export function overTime(test: ToeflListeningTest, state: ListeningTestState, now: number) {
  const clocked = timing(state);
  if (!state.timed || state.startedAt === null || !clocked) return false;
  return now > state.startedAt + (test.seconds[clocked] + LATE_GRACE_SECONDS) * 1000;
}
/** Seconds spent on the timed module, never more than its clock. */
const elapsed = (test: ToeflListeningTest, state: ListeningTestState, now: number) => {
  const clocked = timing(state);
  if (!state.timed || state.startedAt === null || !clocked) return null;
  return Math.min(test.seconds[clocked], SECONDS_MAX, Math.max(0, Math.round((now - state.startedAt) / 1000)));
};
const sameAnswers = (a: TestAnswers, b: TestAnswers) => {
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every(key => a[key] === b[key]);
};

/**
 * One change to a test's progress, marked here from the built-in key (never from the browser). Every request carries
 * the attempt count the page has seen and must fit the current stage, so a second tab or a repeated click gets
 * `stale` instead of changing a test it no longer shows. The answers of a module replace that module's stored ones.
 * Once a timed module's clock has run out (plus `LATE_GRACE_SECONDS`), saves change nothing and its submit is marked
 * from the answers saved in time, so a page kept open offline cannot add answers after the time.
 */
export function applyTestRequest(test: ToeflListeningTest, state: ListeningTestState, request: TestRequest, now: number): TestOutcome {
  if (request.attempts !== state.attempts) return { stale: true };
  const route = state.route;
  const answersFor = (ids: readonly string[]) => "answers" in request ? readTestAnswers(test, ids, request.answers) : null;
  const without = (ids: readonly string[]) => Object.fromEntries(Object.entries(state.answers).filter(([id]) => !ids.includes(id)));
  const stored = (ids: readonly string[]) => Object.fromEntries(Object.entries(state.answers).filter(([id]) => ids.includes(id)));
  const late = overTime(test, state, now);
  switch (request.action) {
    case "start":
      if (state.stage !== "ready") return { stale: true };
      return { changed: true, state: { ...state, stage: "router", timed: request.timed, startedAt: request.timed ? now : null } };
    case "save": {
      const part = request.part;
      if (part === "router" ? state.stage !== "router" : part === "module2" ? state.stage !== "module2" : state.stage !== "done" || !route) return { stale: true };
      const ids = moduleIds(test, part === "router" ? "router" : part === "module2" ? route! : otherRoute(route!));
      const answers = answersFor(ids);
      if (!answers) return { invalid: true };
      if (part === "extra") {
        if (state.extra?.result) return { stale: true };
        if (state.extra && sameAnswers(state.extra.answers, answers)) return { changed: false, state };
        return { changed: true, state: { ...state, extra: { answers, result: null } } };
      }
      if (late || sameAnswers(stored(ids), answers)) return { changed: false, state };
      return { changed: true, state: { ...state, answers: { ...without(ids), ...answers } } };
    }
    case "route": {
      if (state.stage !== "router") return { stale: true };
      const ids = moduleIds(test, "router");
      const sent = answersFor(ids);
      if (!sent) return { invalid: true };
      const answers = late ? stored(ids) : sent;
      const grade = gradeModule(test, "router", answers);
      return { changed: true, state: {
        ...state, stage: "module2", route: routeFor(test, grade.correct), routerCorrect: grade.correct, routerSeconds: elapsed(test, state, now),
        startedAt: state.timed ? now : null, answers: { ...without(ids), ...answers },
      } };
    }
    case "finish": {
      if (state.stage !== "module2" || !route || state.routerCorrect === null) return { stale: true };
      const ids = moduleIds(test, route);
      const sent = answersFor(ids);
      if (!sent) return { invalid: true };
      const all = { ...without(ids), ...(late ? stored(ids) : sent) };
      const router = gradeModule(test, "router", all);
      const second = gradeModule(test, route, all);
      const correct = router.correct + second.correct;
      const result: TestResult = {
        route, router: router.correct, module2: second.correct, correct, total: router.total + second.total,
        seconds: { router: state.routerSeconds, module2: elapsed(test, state, now) }, items: [...router.items, ...second.items],
      };
      return { changed: true, state: {
        ...state, stage: "done", answers: all, startedAt: null, result, extra: null,
        best: Math.max(state.best ?? 0, correct), attempts: state.attempts + 1,
      } };
    }
    case "extra": {
      if (state.stage !== "done" || !route) return { stale: true };
      if (state.extra?.result) return { stale: true };
      const other = otherRoute(route);
      const answers = answersFor(moduleIds(test, other));
      if (!answers) return { invalid: true };
      return { changed: true, state: { ...state, extra: { answers, result: gradeModule(test, other, answers) } } };
    }
    case "retry":
      return { changed: true, state: { ...blankTestState(), timed: state.timed, best: state.best, attempts: state.attempts } };
  }
}

/** A test's card on the lab page: where the student is, and the best score so far. */
export type TestCardState = { stage: TestStage; best: number | null; answered: boolean };
export const cardState = (state: ListeningTestState): TestCardState => ({ stage: state.stage, best: state.best, answered: Object.keys(state.answers).length > 0 });
