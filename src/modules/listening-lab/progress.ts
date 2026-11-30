// Per-browser answers and scores for the Listening Lab. Never sent to the server or the student's account.
// The page sends only the tests the student may open (Test 1 for everyone, all ten with the IELTS Workshop plan), and
// the lab hands them here with `setLabDrills` before reading the store.
import type {ListeningAnswer,ListeningDrill} from "./drills";

export type Answer=ListeningAnswer;
export type DrillState={answers:Record<number,Answer>;checked:boolean;best:number|null;attempts:number};
export type ListeningMode="practice"|"exam";
export type Lab={drill:string;mode:ListeningMode;speed:number;drills:Record<string,DrillState>};

// v3 (2026-11-30): the ten recorded tests replaced the five synthetic ones, so earlier answers belong to no test.
const KEY="education-listening-lab-v3",SPEEDS=[0.75,0.9,1,1.15];
export const LISTENING_SPEEDS=SPEEDS;
export const blankDrillState=():DrillState=>({answers:{},checked:false,best:null,attempts:0});
let drills:ListeningDrill[]=[];
let empty:Lab={drill:"",mode:"practice",speed:1,drills:{}};
let cache:Lab|null=null;
const listeners=new Set<()=>void>();
const findDrill=(id:string)=>drills.find(d=>d.id===id);

/** Sets the tests this page may open; a new list (another visit's props) reads the store again. */
export function setLabDrills(list:ListeningDrill[]) {
 if(list===drills)return;
 drills=list;empty={drill:list[0]?.id??"",mode:"practice",speed:1,drills:{}};cache=null;current=null;
}

// Where a visit opens: the part being answered if one was left unfinished, otherwise the first part not yet checked.
// (It used to reopen whichever part was clicked last, so one look at Test 2 made every visit start there.)
let current:string|null=null;
function startDrill(saved:unknown,states:Lab["drills"]) {
 if(current&&findDrill(current))return current;
 const left=typeof saved==="string"&&findDrill(saved)?states[saved]:undefined;
 if(left&&!left.checked&&Object.keys(left.answers).length)return saved as string;
 return (drills.find(d=>states[d.id]?.best==null)??drills[0])?.id??"";
}

function read():Lab {
 try {
  const raw=JSON.parse(localStorage.getItem(KEY)??"null");
  if(!raw||typeof raw!=="object")return empty;
  const states:Lab["drills"]={};
  for(const [id,value] of Object.entries(raw.drills??{})){
   const state=value as DrillState;if(!state||typeof state!=="object"||id.length>40)continue;
   const best=typeof state.best==="number"?state.best:null,attempts=Number.isInteger(state.attempts)?state.attempts:0;
   const drill=findDrill(id);
   // A test this page did not send (a plan that ended) keeps its score for later; its answers are not read.
   if(!drill){states[id]={answers:{},checked:state.checked===true,best,attempts};continue;}
   const answers:Record<number,Answer>={},questions=drill.groups.flatMap(g=>g.questions.map(question=>({question,options:g.options?.length??0})));
   for(const [index,answer] of Object.entries(state.answers??{})){
    const item=questions[Number(index)];if(!item)continue;
    const {question}=item,letter=(v:unknown,count:number)=>Number.isInteger(v)&&(v as number)>=0&&(v as number)<count;
    if(question.kind==="gap"&&typeof answer==="string"&&answer.length<=80)answers[Number(index)]=answer;
    if(question.kind==="choice"&&letter(answer,question.options.length))answers[Number(index)]=answer as number;
    if(question.kind==="match"&&letter(answer,item.options))answers[Number(index)]=answer as number;
    if(question.kind==="multi"&&Array.isArray(answer)&&answer.length<=question.answers.length&&answer.every(v=>letter(v,question.options.length)))answers[Number(index)]=answer as number[];
   }
   states[id]={answers,checked:state.checked===true,best,attempts};
  }
  return {drill:startDrill(raw.drill,states),mode:raw.mode==="exam"?"exam":"practice",speed:SPEEDS.includes(raw.speed)?raw.speed:1,drills:states};
 }catch{return empty;}
}
export const getLab=()=>{cache??=read();current=cache.drill;return cache;};
export const getServerLab=()=>empty;
export function subscribeLab(listener:()=>void) {
 listeners.add(listener);
 const onStorage=(event:StorageEvent)=>{if(event.key===KEY){cache=null;listener();}};
 window.addEventListener("storage",onStorage);
 return()=>{listeners.delete(listener);window.removeEventListener("storage",onStorage);};
}
export function updateLab(change:(current:Lab)=>Lab) {
 cache=change(getLab());current=cache.drill;
 try{localStorage.setItem(KEY,JSON.stringify(cache));}catch{/* Storage can be unavailable; the page keeps working for this visit. */}
 for(const listener of listeners)listener();
}
