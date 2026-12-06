import type { ExamDefinition, ExamState, ExamQuestion, ExamReport, ToeflGroup } from "./types.ts";
import { sameMathValue } from "./math-value.ts";
import { WINDOW_GRACE_SECONDS } from "./window-grace.ts";
export { WINDOW_GRACE_SECONDS };

export function createExamState(definition:ExamDefinition, now:number):ExamState {
  return {version:1,definition:structuredClone(definition),stageIndex:0,stageStartedAt:new Date(now).toISOString(),deadline:new Date(now+definition.stages[0].seconds*1000).toISOString(),responses:{},flags:[],routes:{},completed:[],finishedAt:null};
}
export function stageFor(state:ExamState) {
  const stage=state.definition.stages[state.stageIndex];
  if (!stage) return null;
  return stage.variants ? {...stage,questions:stage.variants[state.routes[stage.id] ?? "lower"]} : stage;
}
/** A stage's length on the route this attempt took (TOEFL Listening Module 2 differs by route); `seconds` before routing. */
export function stageSeconds(state:ExamState,index:number) {
  const stage=state.definition.stages[index];
  const route=stage?.variantSeconds?state.routes[stage.id]:undefined;
  return stage ? (route ? stage.variantSeconds![route] : stage.seconds) : 0;
}
export function normalise(value:string) { return value.normalize("NFKC").trim().toLocaleLowerCase("en").replace(/[’]/g,"'").replace(/\s+/g," "); }
const superscripts:Record<string,string>={"⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","⁻":"-","⁺":"+"};
// A power of ten as the keys print it (3.2·10⁻¹³) or as it is typed (3.2*10^-13, 3.2 × 10^(-13), 10⁻¹⁴). The sign
// before 10 and the ^ or superscript are required, so 3.2·1013 and 310^2 stay unreadable instead of becoming 3.2e13.
const powerOfTen=/^(?:([+-]?(?:\d+(?:\.\d*)?|\.\d+))\s*[·*×xX]\s*)?10(?:(?:\^|\*\*)(?:\(([+-]?\d+)\)|([+-]?\d+))|([⁺⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+))$/;
/** A typed number: a decimal, e-notation or a fraction, and with `powers` also a power of ten (numeric answers only:
 * the math matcher reaches this before `exactForm`, where 10⁵ may be the very form a task asks for). */
function numeric(value:string, powers=false) {
  const v=value.trim().replaceAll("−","-").replaceAll(",",".");
  if (/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(v)) { const number=Number(v); return Number.isFinite(number) ? number : null; }
  const power=powers ? powerOfTen.exec(v) : null;
  if (power) {
    const exponent=power[2] ?? power[3] ?? [...power[4]].map(char=>superscripts[char]).join("");
    // Built as 3.2e-13, so the value is exactly the one the key's own e-notation gives.
    const number=Number(`${power[1] ?? "1"}e${exponent}`);
    return Number.isFinite(number) ? number : null;
  }
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)\/[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(v)) return null;
  const parts=v.split("/").map(Number); const number=parts[0]/parts[1];
  return Number.isFinite(number) ? number : null;
}
// ЭЕШ answers are typed on a Mongolian keyboard: Cyrillic х, у, а, с, е, о, р, к look exactly like the Latin letters of
// a key such as (3x−10)/(x−4). Only the maths matcher reads them as Latin; text answers are Mongolian words.
const lookalikes:Record<string,string>={"х":"x","у":"y","а":"a","с":"c","е":"e","о":"o","р":"p","к":"k","Х":"X","У":"Y","А":"A","С":"C","Е":"E","О":"O","Р":"P","К":"K"};
const latinLetters=(value:string)=>value.replace(/[хуасеоркХУАСЕОРК]/g,char=>lookalikes[char]);
/** Compare typed mathematics without demanding one exact spelling of the same expression. */
export function normaliseMath(value:string) {
  let text=value.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g,group=>"^"+[...group].map(char=>superscripts[char]??"").join(""));
  text=latinLetters(text.normalize("NFKC")).toLocaleLowerCase("en").trim();
  return text
    .replace(/[−–—]/g,"-").replace(/[×·∗]/g,"*").replace(/÷/g,"/")
    .replace(/π/g,"pi").replace(/∞/g,"inf")
    .replace(/√/g,"sqrt").replace(/sqrt\(([0-9a-z./]+)\)/g,"sqrt$1")
    .replace(/≤/g,"<=").replace(/≥/g,">=").replace(/≠/g,"!=").replace(/±/g,"+-")
    .replace(/[{}]/g,char=>char==="{"?"(":")")
    // A written sign before a letter or bracket is the implicit product (2·cos x, 4*pi*x, (r+1)*(2r-1)).
    .replace(/,/g,";").replace(/\s+/g,"").replace(/\*(?=[a-z(])/g,"").replace(/\.$/,"");
}
export function normaliseText(value:string) {
  // Phones and Macs type ’ for an apostrophe (Grandad’s, o’clock).
  return value.normalize("NFKC").trim().toLocaleLowerCase("en").replace(/ё/g,"е").replace(/[’‘ʼ`]/g,"'").replace(/[−–—]/g,"-").replace(/\s+/g," ").replace(/[.!?]+$/,"");
}
const smallNumbers=["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"];
const tensNumbers=["twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
const numberWord=(word:string)=>smallNumbers.includes(word)||tensNumbers.includes(word)||word==="hundred"||word==="thousand";
/**
 * A typed answer with its numbers in figures, for a key that is written in figures: IELTS accepts a number in words or
 * in figures. "eighty five" and "eighty-five" become 85, "one hundred and twenty" 120, "fifteen hundred" 1500,
 * "fifty per cent" 50%, and a time said as two numbers ("nine fifteen") reads like 9.15 or 9:15.
 */
function inFigures(value:string) {
  const words=normaliseText(value).replace(/(\d),(?=\d{3}(?!\d))/g,"$1").replace(/\bper ?cent\b/g,"%")
    .split(" ").flatMap(word=>word.includes("-")&&word.split("-").every(numberWord)?word.split("-"):[word]);
  const out:string[]=[]; let total=0,current=0,last:""|"unit"|"teen"|"tens"|"hundred"|"thousand"="";
  const flush=()=>{if(last){out.push(String(total+current));total=0;current=0;last="";}};
  words.forEach((word,index)=>{
    const small=smallNumbers.indexOf(word),tens=tensNumbers.indexOf(word);
    if(small>=0&&small<10){if(last==="unit"||last==="teen")flush();current+=small;last="unit";}
    else if(small>=10){if(last&&last!=="hundred"&&last!=="thousand")flush();current+=small;last="teen";}
    else if(tens>=0){if(last&&last!=="hundred"&&last!=="thousand")flush();current+=(tens+2)*10;last="tens";}
    else if(word==="hundred"){if(current>=100)flush();current=(current||1)*100;last="hundred";}
    else if(word==="thousand"){total+=(current||1)*1000;current=0;last="thousand";}
    else if(word==="and"&&(last==="hundred"||last==="thousand")&&numberWord(words[index+1]??"")&&words[index+1]!=="hundred"&&words[index+1]!=="thousand"){/* one hundred and twenty */}
    else{flush();out.push(word);}
  });
  flush();
  return out.join(" ").replace(/ %/g,"%").replace(/(\d)[.:](?=\d)/g,"$1 ");
}
// What a student writes around a bare number on an ЭЕШ paper: the variable ("x=4"), a unit ("18 см", "2,5 кг", "40%")
// or a mixed number ("7 1/6" for 43/6). Units are a fixed list, so a letter after a number ("4x") stays a variable.
const unitTail=/(?<=\d)\s*(?:мм|см|дм|км|м|мг|кг|г|мл|л|сек|с|мин|цаг|төг|ш|mm|cm|dm|km|mg|kg|ml|sec|min|%|°|₮)(?:\^?[23])?\.?$/u;
/** The value of such an answer, for a key that is a bare number; null when it is anything else. */
function bareNumber(response:string) {
  const text=latinLetters(response.normalize("NFKC").trim().toLocaleLowerCase("en").replace(unitTail,"")).replaceAll("−","-").replace(/^[a-z]\s*=\s*/,"");
  const mixed=/^([+-]?)(\d+)\s+(\d+)\/(\d+)$/.exec(text);
  if (mixed) { const value=Number(mixed[2])+Number(mixed[3])/Number(mixed[4]); return Number.isFinite(value) ? (mixed[1]==="-"?-value:value) : null; }
  return numeric(text);
}
/** Numbers, fractions and mathematics that evaluate to the same value are equal. */
function close(a:number,b:number) {
  // Two whole numbers are equal or they are not: a relative tolerance let 399599 pass for 399600.
  if (Number.isSafeInteger(a)&&Number.isSafeInteger(b)) return a===b;
  // Four decimal places are accepted for ordinary numbers, while very small physics values
  // (10⁻¹⁴) keep a relative tolerance so zero cannot pass as the answer.
  const tolerance=Math.abs(b)>=0.000001?Math.max(0.000000001,Math.abs(b)*0.0001):Math.abs(b)*0.000001;
  return Math.abs(a-b)<=tolerance;
}
function sameNumber(left:string,right:string) {
  const a=numeric(left),b=numeric(right);
  return a!==null&&b!==null&&close(a,b);
}
export function isCorrect(question:ExamQuestion,response:string) {
  if (question.kind==="essay" || question.kind==="speaking") return null;
  if (!response.trim()) return false;
  const matcher=question.matcher ?? (question.kind==="number"?"numeric":question.kind==="short"?"text":"choice");
  if (matcher==="numeric") {
    const value=numeric(response,true);
    // In the SAT's five-character box a key that ends in zero (0.470 for 8/17) is right only with all its decimal places.
    const places=(text:string)=>/\.(\d+)$/.exec(text.trim())?.[1].length??0;
    const filled=(answer:string)=>question.maxChars===undefined||!/\.\d*0$/.test(answer)||places(response)>=places(answer);
    return value!==null && question.answers.some(answer=>{const target=numeric(answer,true);return target!==null && close(value,target) && filled(answer);});
  }
  if (matcher==="math") {
    const given=normaliseMath(response);
    return question.answers.some(answer=>{
      if (given===normaliseMath(answer)) return true;
      if (sameNumber(given,normaliseMath(answer))) return true;
      // A decimal and the exact fraction it names are the same answer.
      const target=numeric(answer);
      const typed=numeric(response);
      if (target!==null&&typed!==null&&close(target,typed)) return true;
      const bare=target!==null&&typed===null ? bareNumber(response) : null;
      if (target!==null&&bare!==null&&close(target,bare)) return true;
      // Equal values in any written form are right (π and 6π/6, x²−5x+4 and (x−1)(x−4)), unless the task
      // asks for one form, such as factorising or rationalising, where the original expression has the same value.
      return !question.exactForm&&sameMathValue(latinLetters(answer),latinLetters(response))===true;
    });
  }
  if (matcher==="text") {
    const given=normaliseText(response);
    // A key in figures also accepts the same number written in words (85 and "eighty five", 9.15 and "nine fifteen").
    return question.answers.some(answer=>normaliseText(answer)===given||(/\d/.test(answer)&&inFigures(answer)===inFigures(response)));
  }
  if (question.maxWords && response.trim().split(/\s+/).length>question.maxWords) return false;
  // Choices keep their case: genotype options such as CcGg and ccGg differ only by it. A key that matches no
  // option exactly (older content) keeps the earlier case-insensitive comparison.
  const options=(question.options??[]).map(choiceText);
  return question.answers.some(answer=>options.includes(choiceText(answer)) ? choiceText(answer)===choiceText(response) : normalise(answer)===normalise(response));
}
function choiceText(value:string) { return value.normalize("NFC").trim().replace(/[’]/g,"'").replace(/\s+/g," "); }
export function expireStages(state:ExamState,now:number) {
  let changed=false;
  while (!state.finishedAt && now>=Date.parse(state.deadline)) {
    changed=true;
    const stage=stageFor(state)!;
    state.completed.push(stage.id);
    const nextIndex=state.stageIndex+1;
    if (nextIndex>=state.definition.stages.length) {state.finishedAt=state.deadline;state.stageIndex=nextIndex;break;}
    const next=state.definition.stages[nextIndex];
    if (next.variants) {
      const scored=stage.questions.filter(q=>!q.pretest);
      const correct=scored.filter(q=>isCorrect(q,state.responses[q.id]??"")).length;
      // Transparent practice threshold, NOT College Board's or ETS's proprietary routing. TOEFL forms set their own count.
      state.routes[next.id]=correct>=(next.routeAt ?? Math.ceil(scored.length*0.65)) ? "higher" : "lower";
    }
    const start=Date.parse(state.deadline);
    state.stageIndex=nextIndex;state.stageStartedAt=new Date(start).toISOString();
    state.deadline=new Date(start+stageSeconds(state,nextIndex)*1000).toISOString();
  }
  return changed;
}
/**
 * Admin testing only (owner request 2026-11-19; the service checks admin membership): closes the current stage now, as
 * if its time had run out, and starts the next one with its full time; "finish" closes every remaining stage. Routing
 * (SAT/TOEFL Module 2) is decided from the answers exactly as on expiry. Each closed stage is recorded in `skipped`.
 */
export function skipStages(state:ExamState,now:number,mode:"stage"|"finish") {
  // Time already ran out: that expiry is the step, and nothing is recorded as skipped.
  if(expireStages(state,now)||state.finishedAt)return;
  do {
    state.skipped=[...(state.skipped??[]),{stageId:stageFor(state)!.id,at:new Date(now).toISOString()}];
    state.deadline=new Date(now).toISOString();
    expireStages(state,now);
  } while(mode==="finish"&&!state.finishedAt);
}
/** A typed answer box's length for this value: one more when it starts with a minus sign (Digital SAT). */
export const boxLimit=(chars:number,value:string)=>chars+(/^\s*[-−]/.test(value)?1:0);
/** `now`: a question with a `window` accepts a changed answer only inside it (plus the grace); an unchanged value always passes. */
export function validateExamEdit(state:ExamState,input:unknown,now?:number):input is {revision:number;stageId:string;responses:Record<string,string>;flags:string[]} {
  if (!input || typeof input!=="object") return false;
  const data=input as Record<string,unknown>; const stage=stageFor(state);
  if (!stage || state.finishedAt || data.stageId!==stage.id || !Number.isInteger(data.revision) || (data.revision as number)<0) return false;
  if (!data.responses || typeof data.responses!=="object" || Array.isArray(data.responses) || !Array.isArray(data.flags)) return false;
  const entries=Object.entries(data.responses); const ids=new Set(stage.questions.map(q=>q.id));
  if (entries.length>stage.questions.length || data.flags.length>stage.questions.length || !data.flags.every(id=>typeof id==="string"&&ids.has(id))) return false;
  return entries.every(([id,value])=>{
    const q=stage.questions.find(q=>q.id===id);
    if (!q || typeof value!=="string") return false;
    const limit=q.kind==="essay" ? 16000 : q.kind==="speaking" ? 4000 : q.kind==="choice" ? Math.max(120,...(q.options??[]).map(option=>option.length)) : 160;
    if(value.length>limit||(q.maxChars!==undefined&&value.trim().length>boxLimit(q.maxChars,value)))return false;
    if(q.window&&now!==undefined&&value!==(state.responses[id]??"")){
      const elapsed=(now-Date.parse(state.stageStartedAt))/1000;
      if(elapsed<q.window.start||elapsed>q.window.end+WINDOW_GRACE_SECONDS)return false;
    }
    return q.kind!=="choice" || value==="" || !!q.options?.includes(value);
  });
}
/**
 * A save without the answers that changed after their question's window closed (TOEFL Listening): those keep their saved
 * value and the rest of the body is saved. The page sends the whole stage draft on every save, so refusing the body for
 * one late answer refused every later save of the module too. Anything malformed is returned as it came.
 */
export function dropLateWindowAnswers(state:ExamState,input:unknown,now:number):unknown {
  const stage=stageFor(state);
  if (!stage || !input || typeof input!=="object") return input;
  const data=input as Record<string,unknown>;
  if (!data.responses || typeof data.responses!=="object" || Array.isArray(data.responses)) return input;
  const elapsed=(now-Date.parse(state.stageStartedAt))/1000;
  const late=(id:string,value:unknown)=>{
    const window=stage.questions.find(q=>q.id===id)?.window;
    return !!window&&typeof value==="string"&&value!==(state.responses[id]??"")&&elapsed>window.end+WINDOW_GRACE_SECONDS;
  };
  return {...data,responses:Object.fromEntries(Object.entries(data.responses).filter(([id,value])=>!late(id,value)))};
}
export function editExam(state:ExamState,input:{responses:Record<string,string>;flags:string[]}) {
  Object.assign(state.responses,input.responses);
  const currentIds=new Set(stageFor(state)!.questions.map(q=>q.id));
  state.flags=[...state.flags.filter(id=>!currentIds.has(id)),...new Set(input.flags)];
}
const pointsOf=(question:ExamQuestion)=>question.points??1;
/** A TOEFL page as the review prints it: a Complete the Words paragraph carries each gap's printed prefix and length. */
function toeflPage(group:ToeflGroup,questions:ExamQuestion[]):ToeflGroup {
  if (group.layout!=="words") return group;
  return {...group,segments:group.segments.map(part=>{
    if (typeof part==="string") return part;
    const gap=questions.find(q=>q.id===part.q)?.toefl?.gap;
    return {q:part.q,prefix:part.prefix??gap?.prefix,missing:part.missing??gap?.missing};
  })};
}
/** A question's mark in a sitting: as `isCorrect`, except that a letter given more than once in an IELTS "Choose
 * TWO/THREE letters" set scores once. */
export function verdict(state:ExamState,q:ExamQuestion) {
  const response=state.responses[q.id]??"";
  return repeatedLetter(q,response,state.responses) ? false : isCorrect(q,response);
}
/** True when this letter is already given in an earlier box of the question's "Choose TWO/THREE letters" set. */
export function repeatedLetter(q:ExamQuestion,response:string,responses:Record<string,string>) {
  return !!q.letters&&!!response.trim()&&q.letters.ids.slice(0,q.letters.at).some(id=>choiceText(responses[id]??"")===choiceText(response));
}
/** The questions a finished sitting is graded on: every stage's own route, each question once. */
function reviewedQuestions(state:ExamState) {
  const seen=new Set<string>(); const list:{stage:ExamState["definition"]["stages"][number];questions:ExamQuestion[];q:ExamQuestion}[]=[];
  for (const stage of state.definition.stages) {
    if (stage.kind==="preparation") continue;
    const questions=stage.variants ? stage.variants[state.routes[stage.id]??"lower"] : stage.questions;
    for (const q of questions) { if (seen.has(q.id)) continue; seen.add(q.id); list.push({stage,questions,q}); }
  }
  return list;
}
/**
 * Fixes a finished sitting's verdicts (exact-version grading): the result keeps the marks the grading code gave when it
 * was read first after finishing, and later grading changes apply to new sittings only. Returns whether it changed.
 */
export function freezeVerdicts(state:ExamState) {
  if (!state.finishedAt || state.verdicts) return false;
  state.verdicts=Object.fromEntries(reviewedQuestions(state).map(({q})=>[q.id,verdict(state,q)]));
  return true;
}
export function makeReport(state:ExamState):ExamReport {
  const reviews:ExamReport["reviews"]=[];
  {
    for (const {stage,questions,q} of reviewedQuestions(state)) {
      const correct=state.verdicts&&q.id in state.verdicts ? state.verdicts[q.id] : verdict(state,q);
      const points=pointsOf(q);
      const group=stage.groups?.find(item=>item.id===q.groupId);
      const shared=group&&(group.pageMode==="group"||group.kind==="listening")?group:undefined;
      const figure=q.figure??shared?.figure;
      reviews.push({...(q.listening?{transcript:q.listening.script}:{}),...(q.hsk?{hsk:q.hsk}:{}),...(group?.hsk?{hskGroup:group.hsk}:{}),...(q.topik?{topik:q.topik}:{}),...(group?.topik?{topikGroup:group.topik}:{}),...(q.toefl?{toefl:q.toefl}:{}),...(group?.toefl?{toeflGroup:toeflPage(group.toefl,questions)}:{}),id:q.id,groupId:q.groupId,domain:q.domain,prompt:q.prompt,passage:state.definition.stages.flatMap(s=>s.passages??[]).find(p=>p.title===q.passage)?.text ?? q.passage,selected:state.responses[q.id]??"",answer:q.answerDisplay??q.answers.join(" / "),...(q.kind==="choice"?{answerValues:q.answers}:{}),explanation:q.explanation,correct,pretest:!!q.pretest,...(figure?{figure}:{}),points,earned:correct===null?null:correct?points:0,number:q.number,...(shared?.instructions?{instructions:shared.instructions}:{}),...(shared?.context?{context:shared.context}:{}),...(shared?.contextTitle?{contextTitle:shared.contextTitle}:{})});
    }
  }
  // ЭЕШ papers report marks by subject skill; SAT and IELTS keep their existing section names.
  const program=state.definition.program;
  const names=program==="toefl" ? ["Reading","Listening","Writing","Speaking"] : program==="jlpt" ? ["文字・語彙", "文法・読解", "聴解"] : program==="hsk" ? (state.definition.stages.some(s=>s.id==="hsk-w") ? ["听力 · Сонсох","阅读 · Унших","书写 · Бичих"] : ["听力 · Сонсох","阅读 · Унших"]) : program==="topik" ? (state.definition.stages.some(s=>s.id==="topik-w") ? ["듣기 · Сонсох","쓰기 · Бичих","읽기 · Унших"] : ["듣기 · Сонсох","읽기 · Унших"]) : program==="sat" ? ["Reading & Writing","Math"] : program==="entrance" ? [...new Set(reviews.filter(q=>!q.pretest).map(q=>q.domain))] : ["Listening","Academic Reading","Writing","Speaking"];
  const inSection=(q:ExamReport["reviews"][number],title:string,sectionIndex:number)=>!!(program==="jlpt" ? q.number?.startsWith(["V","G","L"][sectionIndex]) : program==="hsk" ? q.groupId?.startsWith(["hsk-l-","hsk-r-","hsk-w-"][sectionIndex]) : program==="topik" ? q.groupId?.startsWith({"듣기":"topik-l-","쓰기":"topik-w-","읽기":"topik-r-"}[title.slice(0,2)]??"-") : program==="sat" ? (title==="Reading & Writing" ? q.id.startsWith("sat-rw") : q.id.startsWith("sat-math")) : q.domain===title);
  // The result page lists questions under their section (owner 2026-11-26), pretest items too.
  for (const q of reviews) { const at=names.findIndex((title,sectionIndex)=>inSection(q,title,sectionIndex)); if(at>=0)q.section=at; }
  const sections=names.map((title,sectionIndex)=>{
    const list=reviews.filter(q=>!q.pretest&&inSection(q,title,sectionIndex));
    const graded=list.filter(q=>q.correct!==null);
    return {title,correct:list.filter(q=>q.correct===true).length,total:graded.length,pending:list.filter(q=>q.correct===null).length,points:graded.reduce((sum,q)=>sum+q.points,0),earned:graded.reduce((sum,q)=>sum+q.earned!,0)};
  });
  const graded=reviews.filter(q=>!q.pretest&&q.correct!==null);
  return {sections,reviews,points:{total:graded.reduce((sum,q)=>sum+q.points,0),earned:graded.reduce((sum,q)=>sum+q.earned!,0)}};
}
