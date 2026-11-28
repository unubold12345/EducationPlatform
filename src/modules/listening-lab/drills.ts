// Original IELTS-style listening tests for the Workshop Listening Lab. Not taken from any IELTS paper and
// different from the mock exam conversations. Each drill is one full part (10 marks) recorded in the same
// format as the IELTS mocks: narrator introduction, reading time, two halves and checking time.
// Audio is generated from recordingLines() by scripts/generate-listening-lab-audio.py; editing a line changes
// the drill key, and the unit test then asks for the audio to be regenerated.
// The tests themselves are in drill-data.ts, which only the server imports: the page sends the browser the tests the
// student may open (Test 1 for everyone; all five with a plan that opens the IELTS Workshop, owner 2026-11-23).

export type ListeningVoice="narrator"|"woman"|"man"|"tutor";
export type ListeningLine={voice:ListeningVoice;speaker:string;text:string;say?:string;pauseAfter?:number};
export type GapQuestion={kind:"gap";prompt:string;answers:string[];evidence:string};
export type ChoiceQuestion={kind:"choice";prompt:string;options:string[];answer:number;evidence:string};
export type MatchQuestion={kind:"match";prompt:string;answer:number;evidence:string};
export type TwoQuestion={kind:"two";prompt:string;options:string[];answers:[number,number];evidence:[string,string]};
export type ListeningQuestion=GapQuestion|ChoiceQuestion|MatchQuestion|TwoQuestion;
export type QuestionGroup={instruction:string;limit?:string;heading?:string;options?:string[];questions:ListeningQuestion[]};
export type ListeningDrill={
 id:string;test:1|2|3|4|5;part:1|2|3|4;title:string;intro:string;skill:string;
 halves:[ListeningLine[],ListeningLine[]];groups:QuestionGroup[];
};

export const READ_PAUSE=20,MIDDLE_PAUSE=15,CHECK_PAUSE=15;
/** The test open to every visitor; the rest need the IELTS Workshop plan. */
export const FREE_LISTENING_TEST=1;
/** A test the page lists but does not send: what the picker shows on its locked rows. */
export type LockedDrill=Pick<ListeningDrill,"id"|"test"|"part"|"title"|"skill">&{marks:number};

export type NumberedQuestion={question:ListeningQuestion;group:QuestionGroup;index:number;number:number;marks:number};
// Questions in order with their IELTS numbers: Part 2 starts at 11, and a "choose TWO" item takes two numbers.
export function numberedQuestions(drill:ListeningDrill):NumberedQuestion[] {
 const out:NumberedQuestion[]=[];let number=(drill.part-1)*10+1,index=0;
 for(const group of drill.groups)for(const question of group.questions){
  const marks=question.kind==="two"?2:1;out.push({question,group,index:index++,number,marks});number+=marks;
 }
 return out;
}
export const totalMarks=(drill:ListeningDrill)=>numberedQuestions(drill).reduce((n,q)=>n+q.marks,0);

// The full recording in IELTS order: introduction and reading time, first half, second reading time,
// second half, then checking time. Narrator lines are part of the transcript.
export function recordingLines(drill:ListeningDrill):ListeningLine[] {
 const start=(drill.part-1)*10+1,firstHalf=numberedQuestions(drill).filter(q=>q.number<start+5).reduce((n,q)=>n+q.marks,0);
 const narrator=(text:string,pauseAfter:number):ListeningLine=>({voice:"narrator",speaker:"Narrator",text,pauseAfter});
 return [
  narrator(`Part ${drill.part}. ${drill.intro} First, you have some time to look at questions ${start} to ${start+firstHalf-1}.`,READ_PAUSE),
  ...drill.halves[0],
  narrator(`Now look at questions ${start+firstHalf} to ${start+9}.`,MIDDLE_PAUSE),
  ...drill.halves[1],
  narrator(`That is the end of part ${drill.part}. You now have time to check your answers.`,CHECK_PAUSE),
 ];
}

// What the recording is doing over time, for the player: the narrator speaking ("intro"), silent reading or
// checking time ("break") and the conversation or talk itself ("talk"). Built from the line start times; a
// narrator line ends with its pause, and the generator adds one second of gap before that pause.
export type RecordingPhase={kind:"intro"|"break"|"talk";start:number;end:number};
export function recordingPhases(lines:ListeningLine[],starts:number[],duration:number):RecordingPhase[] {
 const out:RecordingPhase[]=[];
 const add=(kind:RecordingPhase["kind"],start:number,end:number)=>{
  const last=out.at(-1);
  if(end<=start)return;
  if(last&&last.kind===kind)last.end=end;else out.push({kind,start,end});
 };
 lines.forEach((line,i)=>{
  const start=i===0?0:starts[i],end=i<lines.length-1?starts[i+1]:duration;
  if(line.voice!=="narrator"){add("talk",start,end);return;}
  const rest=Math.max(start,end-(line.pauseAfter??0)-1);
  add("intro",start,rest);add("break",rest,end);
 });
 return out;
}

// Lower-case, trim and drop spacing, currency/percent signs and trailing full stops so "BS9 4RJ" = "bs94rj".
export function normalizeListeningAnswer(value:string){
 return value.normalize("NFKC").toLowerCase().replace(/[\s\-–£$%]/g,"").replace(/\.+$/,"");
}

export function gapCorrect(question:GapQuestion,value:string){
 const given=normalizeListeningAnswer(value);
 return !!given&&question.answers.some(answer=>normalizeListeningAnswer(answer)===given);
}

export type ListeningAnswer=string|number|number[];
// Marks for one question: a "choose TWO" item scores one mark per correct letter, in any order.
export function questionMarks(question:ListeningQuestion,value:ListeningAnswer|undefined):number {
 if(question.kind==="two")return Array.isArray(value)?[...new Set(value)].slice(0,2).filter(v=>question.answers.includes(v)).length:0;
 if(question.kind==="gap")return typeof value==="string"&&gapCorrect(question,value)?1:0;
 return value===question.answer?1:0;
}
export const questionCorrect=(question:ListeningQuestion,value:ListeningAnswer|undefined)=>questionMarks(question,value)===(question.kind==="two"?2:1);
export const evidenceOf=(question:ListeningQuestion)=>question.kind==="two"?question.evidence:[question.evidence];
