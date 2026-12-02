// The Workshop Listening Lab: ten recorded IELTS Listening tests from the owner's offline pack (owner request
// 2026-11-30; they replace the five original synthetic tests). Each drill is one part of a test (10 question numbers),
// played from its own recording, cut where the narrator says "Section N", so the reading and checking time is in it.
// The transcript is Whisper large-v3, corrected and given speakers by hand; every line has its start and end time.
// The tests are in drill-data.ts (./tests/NN.json, built and checked by scripts/build/build-listening-lab.mjs), which only the
// server imports: the page sends the browser the tests the student may open (Test 1 for everyone; all ten with a plan
// that opens the IELTS Workshop, owner 2026-11-23).

export type ListeningLine={t:number;e:number;speaker:string;text:string};
export type GapQuestion={kind:"gap";prompt:string;answers:string[];evidence:string};
export type ChoiceQuestion={kind:"choice";prompt:string;options:string[];answer:number;evidence:string};
export type MatchQuestion={kind:"match";prompt:string;answer:number;evidence:string};
/**
 * "Choose TWO/THREE letters": one question number and one mark per correct letter, in any order. A `single` item is
 * printed as one question number that needs every letter for its one mark.
 */
export type MultiQuestion={kind:"multi";prompt:string;options:string[];answers:number[];evidence:string[];single?:boolean};
export type ListeningQuestion=GapQuestion|ChoiceQuestion|MatchQuestion|MultiQuestion;
export type QuestionGroup={instruction:string;limit?:string;heading?:string;options?:string[];questions:ListeningQuestion[]};
export type ListeningDrill={
 id:string;test:number;part:1|2|3|4;title:string;intro:string;skill:string;duration:number;
 lines:ListeningLine[];groups:QuestionGroup[];
};

/** The test open to every visitor; the rest need the IELTS Workshop plan. */
export const FREE_LISTENING_TEST=1;
export const NARRATOR="Narrator";
/** A test the page lists but does not send: what the picker shows on its locked rows. */
export type LockedDrill=Pick<ListeningDrill,"id"|"test"|"part"|"title"|"skill">&{marks:number};

export const questionNumbers=(question:ListeningQuestion)=>question.kind==="multi"&&!question.single?question.answers.length:1;
export type NumberedQuestion={question:ListeningQuestion;group:QuestionGroup;index:number;number:number;marks:number};
// Questions in order with their IELTS numbers: Part 2 starts at 11, and a "choose TWO" item takes two numbers.
export function numberedQuestions(drill:ListeningDrill):NumberedQuestion[] {
 const out:NumberedQuestion[]=[];let number=(drill.part-1)*10+1,index=0;
 for(const group of drill.groups)for(const question of group.questions){
  const marks=questionNumbers(question);out.push({question,group,index:index++,number,marks});number+=marks;
 }
 return out;
}
export const totalMarks=(drill:ListeningDrill)=>numberedQuestions(drill).reduce((n,q)=>n+q.marks,0);

// What the recording is doing over time, for the player: the narrator speaking ("intro"), silent reading or checking
// time ("break", a pause of BREAK_GAP seconds or more) and the conversation or talk itself ("talk"). Shorter pauses
// belong to the line after them; the phases cover the recording from 0 to its end without gaps.
export const BREAK_GAP=6;
export type RecordingPhase={kind:"intro"|"break"|"talk";start:number;end:number};
export function recordingPhases(drill:Pick<ListeningDrill,"lines"|"duration">):RecordingPhase[] {
 const out:RecordingPhase[]=[];
 const add=(kind:RecordingPhase["kind"],start:number,end:number)=>{
  const last=out.at(-1);
  if(end<=start)return;
  if(last&&last.kind===kind)last.end=end;else out.push({kind,start,end});
 };
 let cursor=0;
 for(const line of drill.lines){
  const kind=line.speaker===NARRATOR?"intro":"talk",start=Math.max(cursor,line.t);
  add(start-cursor>=BREAK_GAP?"break":kind,cursor,start);
  add(kind,start,Math.max(start,line.e));cursor=Math.max(start,line.e);
 }
 if(drill.duration-cursor>=BREAK_GAP)add("break",cursor,drill.duration);else if(out.length)out.at(-1)!.end=Math.max(out.at(-1)!.end,drill.duration);
 return out;
}

// Lower-case, trim and drop spacing, currency/percent signs and trailing full stops so "BS9 4RJ" = "bs94rj".
export function normalizeListeningAnswer(value:string){
 return value.normalize("NFKC").toLowerCase().replace(/[’‘]/g,"'").replace(/[\s\-–£$€%]/g,"").replace(/\.+$/,"");
}

export function gapCorrect(question:GapQuestion,value:string){
 const given=normalizeListeningAnswer(value);
 return !!given&&question.answers.some(answer=>normalizeListeningAnswer(answer)===given);
}

export type ListeningAnswer=string|number|number[];
// Marks for one question: a "choose TWO/THREE" item scores one mark per correct letter, in any order (a `single`
// item one mark for all of them).
export function questionMarks(question:ListeningQuestion,value:ListeningAnswer|undefined):number {
 if(question.kind==="multi"){
  const right=Array.isArray(value)?[...new Set(value)].slice(0,question.answers.length).filter(v=>question.answers.includes(v)).length:0;
  return question.single?(right===question.answers.length?1:0):right;
 }
 if(question.kind==="gap")return typeof value==="string"&&gapCorrect(question,value)?1:0;
 return value===question.answer?1:0;
}
export const questionCorrect=(question:ListeningQuestion,value:ListeningAnswer|undefined)=>questionMarks(question,value)===questionNumbers(question);
export const evidenceOf=(question:ListeningQuestion)=>question.kind==="multi"?question.evidence:[question.evidence];
