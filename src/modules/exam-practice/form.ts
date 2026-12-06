// Turns a mock definition into a practice form, and holds the only code that
// reads its answers. Server-side only: the client imports the types, never this file.
import { isCorrect, repeatedLetter } from "../exams/engine.ts";
import { listeningScripts } from "../exams/ielts-listening.ts";
import { additionalListeningScripts } from "../exams/ielts-additional-listening.ts";
import { ieltsFormScripts } from "../exams/ielts-forms.ts";
import { realListeningScripts } from "../exams/ielts-real.ts";
import { IELTS_REAL_AUDIO_REVISION } from "../exams/audio-files.ts";
import { isFreeMock } from "../exams/free/catalog.ts";
import { freeListeningScripts } from "../exams/free/content.ts";
import { entranceSubjectOf } from "../exams/entrance/catalog.ts";
import { hskChoices, hskDescription } from "../exams/hsk/describe.ts";
import { topikChoices, topikDescription } from "../exams/topik/describe.ts";
import type { ExamDefinition, ExamGroup, ExamQuestion, ExamStage } from "../exams/types.ts";
import type { PracticeEdit, PracticeForm, PracticeKind, PracticeProgress, PracticeQuestion, PracticeResult, PracticeReveal, PracticeSection, PracticeSubject } from "./types.ts";

/**
 * TOEFL's printed material for the assistant (answer-free): the paragraph with every gap's printed letters and this gap
 * marked, the Build a Sentence exchange with its word boxes, or the email / discussion task.
 */
function toeflDescription(summary: PracticeQuestion) {
  const group = summary.toeflGroup, build = summary.toefl?.build, parts: string[] = [];
  if (group?.layout === "words") parts.push("Paragraph (each gap prints the word's first letters, then one box per missing letter):\n" + group.segments.map(part => typeof part === "string" ? part
    : `[${part.q === summary.id ? "THIS GAP: " : ""}${part.prefix ?? ""}${"_".repeat(part.missing ?? 1)}]`).join(""));
  if (build) parts.push(`Build a Sentence. Speaker A: "${build.context}"\nSpeaker B: ${[build.prefix, Array.from({ length: build.slots }, () => "___").join(" "), build.suffix].filter(Boolean).join(" ")}${build.end}\nWord boxes, in the order shown (one may be spare): ${build.chips.join(" | ")}`);
  if (group?.layout === "email") parts.push(`${group.scenario}\nWrite an email to ${group.to}. Subject: ${group.subject}. In the email:\n${group.bullets.map(point => "- " + point).join("\n")}`);
  if (group?.layout === "discussion") parts.push(`Class discussion: ${group.course}.\n${group.professor.name} (professor): ${group.professor.post}\n${group.students.map(student => `${student.name}: ${student.post}`).join("\n")}`);
  return parts.join("\n\n");
}

/** Everything the assistant may read about one question. Answers stay out until the student has checked. */
export type PracticeMaterial = { section: string; domain: string; prompt: string; options?: string[]; passage?: string; transcript?: string; context?: string };
export type PracticeSource = {
  form: PracticeForm;
  audioRevision?:number;
  /** `checked`: the responses already checked, so a letter repeated in a Choose TWO/THREE set scores once, as in a sitting. */
  grade(id: string, response: string, checked?: Record<string, string>): PracticeResult;
  reveal(id: string, result: PracticeResult): PracticeReveal;
  material(id: string): PracticeMaterial;
};

const hints = {
  questions: "Хариугаа сонгоод «Шалгах» дарна уу. Тайлбар нь шууд гарна.",
  listening: "Бичлэгийг хэдэн ч удаа сонсож, зогсоож болно. Хариугаа шалгасны дараа тухайн хэсгийн текст нээгдэнэ.",
  writing: "Бичих даалгаврыг автоматаар дүгнэхгүй. Зөвлөмж болон AI туслахын саналаар бичвэрээ сайжруулаарай.",
  speaking: "Чанга хариулж дасгал хийнэ үү. Энд бичлэг хадгалахгүй. Санаа, тэмдэглэлээ бичиж, AI туслахаас зөвлөгөө авна уу.",
} as const;
const subjectOf = (definition: ExamDefinition): PracticeSubject => {
  if (definition.program !== "entrance") return definition.program;
  const subject = definition.subject ?? entranceSubjectOf(definition.slug);
  return `eesh-${subject ?? "math"}`;
};

const listeningPartSize = 10;
function transcriptsFor(slug: string,revision:number) {
  // IELTS 01–12 on audio revision 4 play the recorded Listening sets, whose scripts come from ielts-real.ts.
  if (revision >= IELTS_REAL_AUDIO_REVISION) { const real = realListeningScripts(slug); if (real.length) return real; }
  const form = /^ielts-academic-0([1-6])$/.exec(slug)?.[1];
  if (!form) return isFreeMock(slug) ? freeListeningScripts(slug) : ieltsFormScripts(slug);
  const scripts = form === "1" ? listeningScripts : additionalListeningScripts(Number(form),revision);
  return scripts.map(script => script.title + "\n\n" + script.halves.flat().map(turn => turn.text).join("\n\n"));
}
const pointsOf = (question: Pick<ExamQuestion, "points">) => question.points ?? 1;
function entranceSections(stage: ExamStage, english: boolean) {
  const sections = new Map<string, PracticeSection>();
  const ordered: PracticeSection[] = [];
  const list: PracticeQuestion[] = [];
  const push = (section: PracticeSection) => {
    if (sections.has(section.id)) return;
    sections.set(section.id, section);
    ordered.push(section);
  };
  const idFor = (title: string) => "sec-" + title.toLocaleLowerCase("en").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
  const groups: ExamGroup[] = stage.groups?.length ? stage.groups : [{ id: "all", title: stage.title }];
  for (const group of groups) {
    const questions = stage.questions.filter(question => question.groupId === group.id || (!question.groupId && group.id === "all"));
    if (!questions.length) continue;
    const title = group.section || stage.title;
    const id = idFor(title);
    const kind = group.kind === "listening" ? "listening" : "questions";
    push({ id, title, kind, math: false, hint: group.kind === "listening" ? "Бичлэг оруулаагүй. Доорх текстийг хоёр удаа уншиж, асуултад хариулна уу." : "" });
    for (const question of questions) {
      list.push({
        id: question.id, section: id, label: question.number ?? String(list.length + 1), domain: question.domain,
        kind: question.kind, prompt: question.prompt || undefined, passage: question.passage, options: question.options,
        maxWords: question.maxWords, minWords: question.minWords, figure: question.figure,
        points: pointsOf(question), optionLabels: question.optionLabels, compactOptions: question.compactOptions,
        matcher: question.matcher, context: group.context ?? question.context, contextTitle: group.contextTitle,
        wordBank: group.wordBank,
        // A multi-part task (ЭЕШ Part 2) keeps its statement and drawing on the group, not on each sub-question.
        // English tasks also carry their directions there; the timed sitting shows both, so practice does too.
        ...(group.instructions && (group.pageMode === "group" || english) ? { task: group.title, instructions: group.instructions } : {}),
        ...(group.figure ? { groupFigure: group.figure } : {}),
      });
    }
  }
  return { sections: ordered, questions: list };
}

export function mockPractice(definition: ExamDefinition): PracticeSource {
  const sections: PracticeSection[] = [];
  const questions: PracticeQuestion[] = [];
  const authored = new Map<string, ExamQuestion>();
  const transcripts = transcriptsFor(definition.slug,definition.audioRevision??1);
  const passages = definition.stages.flatMap(stage => stage.passages ?? []);

  function addSection(stage: ExamStage, id: string, title: string, list: ExamQuestion[]) {
    const fresh = list.filter(question => !authored.has(question.id));
    if (!fresh.length) return;
    const kind = stage.kind === "listening" || stage.kind === "writing" || stage.kind === "speaking" ? stage.kind : "questions";
    sections.push({ id, title, kind, hint: hints[kind], math: /^(sat|eesh)-math/.test(stage.id) });
    fresh.forEach((question, index) => {
      authored.set(question.id, question);
      const { id: questionId, domain, prompt, passage, options, kind: questionKind, maxWords, minWords, figure } = question;
      questions.push({ id: questionId, section: id, label: question.number || String(index + 1), domain, kind: questionKind, prompt, passage: passage || undefined, options, maxWords, minWords, figure, ...(question.maxChars ? { maxChars: question.maxChars } : {}), points: pointsOf(question), matcher: question.matcher, optionLabels: question.optionLabels, compactOptions: question.compactOptions, ...(kind === "listening" ? { audioPart: Math.floor(index / listeningPartSize) + 1 } : {}) });
    });
  }
  const entrance = definition.program === "entrance";
  if (definition.program === "hsk") {
    for (const stage of definition.stages) for (const group of stage.groups ?? []) {
      const listening = stage.kind === "listening";
      sections.push({id:group.id,title:`${listening?"听力":stage.id==="hsk-w"?"书写":"阅读"} · ${group.title}`,kind:listening?"listening":"questions",math:false,
        hint:""});
      for (const question of stage.questions.filter(item=>item.groupId===group.id)) {
        authored.set(question.id,question);
        const {id,number,domain,prompt,options,kind,optionLabels,figure,hsk}=question;
        questions.push({id,section:group.id,label:number!,domain,prompt,options,kind,optionLabels,points:1,instructions:group.instructions,
          ...(figure?{figure}:{}),...(hsk?{hsk}:{}),...(group.hsk?{hskGroup:group.hsk}:{}),...(question.listening?{audioPart:question.listening.part}:{})});
      }
    }
  } else if (definition.program === "topik") {
    // One section per printed block ([1～4], [25～26] …), as the sitting pages them; writing tasks are self-checked against the model.
    const names: Record<string, string> = { listening: "듣기", writing: "쓰기", questions: "읽기" };
    for (const stage of definition.stages) for (const group of stage.groups ?? []) {
      const kind = stage.kind === "listening" ? "listening" : stage.kind === "writing" ? "writing" : "questions";
      sections.push({ id: group.id, title: `${names[kind]} · ${group.title}`, kind, math: false, hint: "" });
      for (const question of stage.questions.filter(item => item.groupId === group.id)) {
        authored.set(question.id, question);
        const { id, number, domain, prompt, options, kind: questionKind, optionLabels, topik } = question;
        questions.push({ id, section: group.id, label: number!, domain, prompt, options, kind: questionKind, optionLabels, points: pointsOf(question), instructions: group.instructions,
          ...(topik ? { topik } : {}), ...(group.topik ? { topikGroup: group.topik } : {}), ...(question.listening ? { audioPart: question.listening.part } : {}) });
      }
    }
  } else if (definition.program === "toefl") {
    // One section per task page; Module 2 lists both routes. Practice shows every gap's prefix, so a paragraph reads whole.
    const moduleNames: Record<string, string> = { r1: "Reading 1", r2l: "Reading 2 Lower", r2u: "Reading 2 Upper", l1: "Listening 1", l2l: "Listening 2 Lower", l2u: "Listening 2 Upper", w: "Writing", s: "Speaking" };
    // Speaking items sit in their own stages without groups; they join the page of the intro stage before them.
    const pages: { stage: ExamStage; group: ExamGroup; questions: ExamQuestion[] }[] = [];
    for (const stage of definition.stages) {
      const list = stage.variants ? [...stage.variants.lower, ...stage.variants.higher] : stage.questions;
      if (stage.kind === "preparation") { for (const group of stage.groups ?? []) pages.push({ stage: { ...stage, kind: "speaking" }, group, questions: [] }); continue; }
      if (!stage.groups?.length) { pages.at(-1)?.questions.push(...list.filter(question => !question.groupId)); continue; }
      for (const group of stage.groups) pages.push({ stage, group, questions: list.filter(question => question.groupId === group.id) });
    }
    for (const { stage, group, questions: inGroup } of pages) {
      if (!inGroup.length) continue;
      const part = /-(r1|r2l|r2u|l1|l2l|l2u|w|s)-/.exec(group.id)?.[1] ?? "";
      const kind = stage.kind === "listening" ? "listening" : stage.kind === "writing" ? "writing" : stage.kind === "speaking" ? "speaking" : "questions";
      const first = inGroup[0].number, last = inGroup.at(-1)!.number;
      sections.push({ id: group.id, title: `${moduleNames[part] ?? stage.title} · ${group.title} ${first === last ? first : first + "–" + last}`, kind, math: false,
        hint: kind === "listening" ? "Бичлэгийг хэдэн ч удаа сонсож болно. Хариугаа шалгасны дараа текст нээгдэнэ." : kind === "speaking" ? "Бичлэгийг сонсоод чанга хариулж дасгал хийнэ үү. Энд бичлэг хадгалахгүй; шалгавал жишиг хариу гарна." : "" });
      const byId = new Map(inGroup.map(question => [question.id, question]));
      const toeflGroup = group.toefl?.layout === "words" ? { ...group.toefl, segments: group.toefl.segments.map(part => typeof part === "string" ? part : { q: part.q, prefix: byId.get(part.q)?.toefl?.gap?.prefix, missing: byId.get(part.q)?.toefl?.gap?.missing }) } : group.toefl;
      for (const question of inGroup) {
        authored.set(question.id, question);
        const { id, number, domain, prompt, options, kind: questionKind, optionLabels, minWords, matcher } = question;
        questions.push({ id, section: group.id, label: number!, domain, prompt, options, kind: questionKind, optionLabels, minWords, matcher, points: 1,
          ...(question.toefl ? { toefl: question.toefl } : {}), ...(toeflGroup ? { toeflGroup } : {}), ...(question.context ? { context: question.context } : {}) });
      }
    }
  } else if (definition.program === "jlpt") {
    for (const stage of definition.stages) for (const group of stage.groups ?? []) {
      const list = stage.questions.filter(question=>question.groupId===group.id);
      sections.push({id:group.id,title:group.title,kind:stage.kind==="listening"?"listening":"questions",math:false,
        hint:""});
      for (const question of list) {
        authored.set(question.id,question);
        const {id,number,domain,prompt,passage,options,kind,optionLabels}=question;
        questions.push({id,section:group.id,label:number!,domain,prompt,passage,options,kind,optionLabels,points:1,
          instructions:group.instructions,...(question.listening?{audioPart:question.listening.part}:{})});
      }
    }
  } else if (entrance) {
    const stage = definition.stages[0];
    const built = entranceSections(stage, definition.subject === "english");
    sections.push(...built.sections);
    questions.push(...built.questions);
    for (const question of stage.questions) authored.set(question.id, question);
    const math = definition.subject === "math" || definition.subject === "physics";
    for (const section of sections) section.math = math;
  } else {
    for (const stage of definition.stages) {
      // The break, the listening re-check and the cue-card minute only make sense against a clock.
      if (stage.kind === "break" || stage.kind === "preparation" || stage.id === "ielts-listening-check") continue;
      if (stage.variants) {
        addSection(stage, stage.id + ":lower", stage.title + " · Хөнгөн хувилбар", stage.variants.lower);
        addSection(stage, stage.id + ":higher", stage.title + " · Хүнд хувилбар", stage.variants.higher);
      } else addSection(stage, stage.id, stage.title, stage.questions);
    }
  }
  const questionFor = (id: string) => {
    const question = authored.get(id);
    if (!question) throw new Error("Unknown practice question");
    return question;
  };
  const partOf = (id: string) => questions.find(question => question.id === id)?.audioPart;
  const transcriptFor = (id: string) => {
    if (definition.program === "jlpt" || definition.program === "hsk" || definition.program === "toefl" || definition.program === "topik") return authored.get(id)?.listening?.script;
    const part = partOf(id);
    return part ? transcripts[part - 1] : undefined;
  };
  return {
    audioRevision:definition.audioRevision??1,
    form: { slug: definition.slug, title: definition.title, subject: subjectOf(definition), sections, questions, passages, briefingHref: "/exams/" + definition.slug, ...(definition.points ? { points: definition.points } : {}), ...(definition.audioRevision ? { audioRevision: definition.audioRevision } : {}) },
    grade: (id, response, checked = {}) => { const question = questionFor(id); return { correct: repeatedLetter(question, response, checked) ? false : isCorrect(question, response) }; },
    reveal(id, result) {
      const question = questionFor(id);
      const transcript = transcriptFor(id);
      return { ...result, answer: question.answerDisplay ?? question.answers.join(" / "), ...(question.letters?{answerValues:question.answers}:(definition.program==="jlpt"||definition.program==="hsk"||question.kind==="choice")?{answerValue:question.answers[0]}:{}), explanation: question.explanation, points: pointsOf(question), ...(transcript ? { transcript } : {}) };
    },
    material(id) {
      const question = questionFor(id);
      const summary = questions.find(item => item.id === id)!;
      const passage = question.passage ? passages.find(item => item.title === question.passage)?.text ?? question.passage : undefined;
      // HSK pictures reach the assistant as their descriptions, with the printed Chinese and pinyin.
      const context = [summary.instructions, summary.context, hskDescription(summary), topikDescription(summary), toeflDescription(summary)].filter(Boolean).join("\n\n");
      // Printed labels (ЭЕШ English banks number their words 1–5) go with each option, as the learner sees them.
      const labelled = summary.optionLabels && question.options?.map((option, i) => `${summary.optionLabels![i] ?? i + 1}. ${option}`);
      return { section: sections.find(section => section.id === summary.section)!.title, domain: question.domain, prompt: question.prompt, options: hskChoices(summary) ?? topikChoices(summary) ?? labelled ?? question.options, passage: passage || undefined, context: context || undefined };
    },
  };
}

const limits: Partial<Record<PracticeKind, number>> = { essay: 16000, speaking: 4000, number: 160, short: 160 };
function validResponse(question: PracticeQuestion, value: unknown) {
  if (typeof value !== "string") return false;
  if (question.kind === "choice") return value === "" || Boolean(question.options?.includes(value));
  if (question.maxChars !== undefined && value.trim().length > question.maxChars + (/^\s*[-−]/.test(value) ? 1 : 0)) return false;
  return value.length <= (limits[question.kind] ?? 160);
}
const isRecord = (value: unknown): value is Record<string, unknown> => Boolean(value) && typeof value === "object" && !Array.isArray(value);

export function validPracticeEdit(form: PracticeForm, input: unknown): input is PracticeEdit {
  if (!isRecord(input) || Object.keys(input).some(key => !["responses", "flags", "retry"].includes(key))) return false;
  const known = new Map(form.questions.map(question => [question.id, question]));
  const knownList = (value: unknown) => Array.isArray(value) && value.length <= form.questions.length && value.every(id => typeof id === "string" && known.has(id));
  if (input.flags !== undefined && !knownList(input.flags)) return false;
  if (input.retry !== undefined && !knownList(input.retry)) return false;
  if (input.responses === undefined) return true;
  if (!isRecord(input.responses)) return false;
  return Object.entries(input.responses).every(([id, value]) => {
    const question = known.get(id);
    return Boolean(question) && validResponse(question!, value);
  });
}
export function validPracticeCheck(form: PracticeForm, input: unknown): input is { questionId: string; response: string } {
  if (!isRecord(input) || Object.keys(input).sort().join() !== "questionId,response" || typeof input.questionId !== "string") return false;
  const question = form.questions.find(item => item.id === input.questionId);
  return Boolean(question) && validResponse(question!, input.response);
}

const reviewedByPerson = (question: PracticeQuestion) => question.kind === "essay" || question.kind === "speaking";

// A checked answer is locked until the student asks to retry it, so the first result stays honest.
// Writing and speaking stay editable: reading the guidance is how the student improves them.
export function applyPracticeEdit(form: PracticeForm, progress: PracticeProgress, edit: PracticeEdit): PracticeProgress {
  const next: PracticeProgress = { responses: { ...progress.responses }, flags: progress.flags, results: { ...progress.results } };
  for (const id of edit.retry ?? []) { delete next.results[id]; delete next.responses[id]; }
  for (const [id, value] of Object.entries(edit.responses ?? {})) {
    const question = form.questions.find(item => item.id === id)!;
    if (!next.results[id] || reviewedByPerson(question)) next.responses[id] = value;
  }
  if (edit.flags) next.flags = [...new Set(edit.flags)];
  return next;
}
export function applyPracticeCheck(source: PracticeSource, progress: PracticeProgress, id: string, response: string): PracticeProgress {
  const question = source.form.questions.find(item => item.id === id)!;
  const next: PracticeProgress = { responses: { ...progress.responses }, flags: progress.flags, results: { ...progress.results } };
  if (next.results[id]) {
    if (reviewedByPerson(question)) next.responses[id] = response;
    return next;
  }
  next.responses[id] = response;
  next.results[id] = source.grade(id, response, checkedResponses(next, id));
  // A letter now checked in an earlier box takes the mark from the same letter in a later one.
  return currentProgress(source, next);
}
/** The responses that have been checked, without `except`: what a Choose TWO/THREE box is compared with. */
function checkedResponses(progress: PracticeProgress, except: string) {
  return Object.fromEntries(Object.keys(progress.results).filter(id => id !== except && progress.responses[id] !== undefined).map(id => [id, progress.responses[id]]));
}
/**
 * Practice runs on the live form, so saved checks are re-marked against it whenever they are read or changed: an item
 * corrected since (a new key or new options) never shows an old verdict beside its new answer. A choice that is no longer
 * offered goes back to unchecked. Writing and speaking results (no verdict) and responses stay as they are.
 */
export function currentProgress(source: PracticeSource, progress: PracticeProgress): PracticeProgress {
  const byId = new Map(source.form.questions.map(question => [question.id, question]));
  const responses = { ...progress.responses }, results: Record<string, PracticeResult> = {};
  for (const [id, result] of Object.entries(progress.results)) {
    const question = byId.get(id);
    if (!question) continue;
    if (result.correct === null) { results[id] = result; continue; }
    const response = responses[id] ?? "";
    if (question.kind === "choice" && response && !question.options?.includes(response)) { delete responses[id]; continue; }
    results[id] = source.grade(id, response, checkedResponses({ ...progress, responses }, id));
  }
  return { ...progress, responses, results };
}
export function practiceStats(form: PracticeForm, results: Record<string, PracticeResult>) {
  const known = form.questions.filter(question => results[question.id]);
  const graded = known.filter(question => results[question.id].correct !== null);
  const points = graded.reduce((sum, question) => sum + (question.points ?? 1), 0);
  const earned = graded.filter(question => results[question.id].correct).reduce((sum, question) => sum + (question.points ?? 1), 0);
  return { checked: known.length, total: form.questions.length, graded: graded.length, correct: graded.filter(question => results[question.id].correct).length, points, earned };
}
