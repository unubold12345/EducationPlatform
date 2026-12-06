import test from "node:test";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {existsSync,readFileSync} from "node:fs";
import {numberedQuestions,totalMarks,recordingPhases,evidenceOf,gapCorrect,questionMarks,questionCorrect,normalizeListeningAnswer,NARRATOR,BREAK_GAP} from "../src/modules/listening-lab/drills.ts";
import {listeningDrills,listeningTests} from "../src/modules/listening-lab/drill-data.ts";

// The ten recorded tests (owner request 2026-11-30), built and checked by scripts/build/build-listening-lab.mjs.
const CLIPPED="test-4-part-4";
test("ten full tests: Parts 1–4 each, 10 question numbers per part, numbered like IELTS",()=>{
 assert.deepEqual(listeningTests.map(t=>t.test),[1,2,3,4,5,6,7,8,9,10]);
 assert.equal(new Set(listeningTests.map(t=>t.source)).size,10,"ten different recordings");
 assert.equal(new Set(listeningDrills.map(d=>d.id)).size,40);
 for(const t of listeningTests)assert.deepEqual(listeningDrills.filter(d=>d.test===t.test).map(d=>[d.id,d.part]),[1,2,3,4].map(p=>[`test-${t.test}-part-${p}`,p]));
 for(const drill of listeningDrills){
  assert.equal(totalMarks(drill),10,drill.id);
  const items=numberedQuestions(drill),start=(drill.part-1)*10+1;
  assert.equal(items[0].number,start);assert.equal(items.at(-1).number+items.at(-1).marks-1,start+9);
  for(const key of ["title","skill","intro"])assert.ok(drill[key].trim(),`${drill.id}: ${key}`);
 }
});

test("every recording matches its hash and every transcript line has a speaker and times inside it",()=>{
 for(const t of listeningTests)for(const part of t.parts){
  const id=`test-${t.test}-part-${part.part}`,file=new URL(`../assets/listening-lab/${id}.mp3`,import.meta.url);
  assert.ok(existsSync(file),`${id}: recording missing from assets/listening-lab`);
  assert.equal(createHash("sha256").update(readFileSync(file)).digest("hex"),part.audio.sha256,`${id}: run node scripts/build/build-listening-lab.mjs check --write`);
  assert.ok(part.lines.length>10,id);
  part.lines.forEach((line,i)=>{
   assert.ok(line.speaker.trim()&&line.text.trim(),`${id} line ${i}`);
   assert.ok(line.t>=0&&line.e>=line.t&&line.e<=part.audio.seconds+0.05,`${id} line ${i}: ${line.t}–${line.e}`);
   if(i)assert.ok(line.t>=part.lines[i-1].t,`${id} line ${i} out of order`);
  });
  // The narrator opens each part and announces its end, as in the paper's recording. The pack's recording of Lab
  // Test 4 (pack test 41) stops after the lecture's last answer, before "That is the end of Section 4", and its Part 4
  // has no reading pause either: the lecture starts straight after the narrator.
  assert.equal(part.lines[0].speaker,NARRATOR,`${id}: opening announcement`);
  if(id!==CLIPPED)assert.ok(part.lines.slice(-4).some(line=>line.speaker===NARRATOR&&/end of (section|part|the listening test)/i.test(line.text)),`${id}: closing announcement`);
 }
});

test("recordings are served by the checked route, never from public/ (Tests 2–10 need the IELTS plan)",()=>{
 assert.ok(!existsSync(new URL("../public/listening-lab",import.meta.url)),"public/listening-lab would make every test's audio a free URL");
 const handler=readFileSync(new URL("../src/modules/listening-lab/audio-response.ts",import.meta.url),"utf8");
 assert.match(handler,/const drill = listeningDrills\.find\(item => item\.id \+ "\.mp3" === file\);\r?\n\s*if \(!drill\) throw new ApiError\(404/);
 assert.match(handler,/if \(drill\.test !== FREE_LISTENING_TEST\) await requireExamWorkshop\(\(await apiUser\(request\)\)\.id, "ielts"/);
 assert.match(handler,/path\.join\(process\.cwd\(\), "assets", "listening-lab", drill\.id \+ "\.mp3"\)/);
 assert.match(readFileSync(new URL("../src/app/listening-lab/[file]/route.ts",import.meta.url),"utf8"),/return listeningLabAudio\(request,\(await params\)\.file\);/);
 assert.match(readFileSync(new URL("../next.config.ts",import.meta.url),"utf8"),/"\/listening-lab\/\*":\["\.\/assets\/listening-lab\/\*\.mp3"\]/);
 assert.ok(!existsSync(new URL("../src/modules/listening-lab/timings.json",import.meta.url)),"times live on the transcript lines");
});

test("each question is answerable and its evidence appears in exactly one transcript line",()=>{
 for(const drill of listeningDrills){
  const transcript=drill.lines.map(l=>l.text);
  for(const {question,group,number} of numberedQuestions(drill)){
   const where=`${drill.id} Q${number}`;
   for(const e of evidenceOf(question))assert.equal(transcript.filter(t=>t.includes(e)).length,1,`${where}: evidence "${e}"`);
   if(question.kind==="gap"){assert.equal(question.prompt.split("______").length,2,where);assert.ok(group.limit,where);assert.ok(question.answers.length&&question.answers.every(a=>gapCorrect(question,a)),where);}
   if(question.kind==="choice")assert.ok(question.options.length>=3&&question.answer>=0&&question.answer<question.options.length,where);
   if(question.kind==="match")assert.ok(group.options.length>=2&&question.answer<group.options.length,where);
   if(question.kind==="multi"){
    assert.ok(question.answers.length>=2&&new Set(question.answers).size===question.answers.length&&question.options.length>question.answers.length,where);
    assert.equal(question.evidence.length,question.answers.length,where);
   }
  }
  for(const group of drill.groups.filter(g=>g.options))assert.ok(group.questions.every(q=>q.kind==="match"),`${drill.id}: a box holds matching items only`);
  // The page marks every quote in its line after checking; quotes that overlap in one line would hide a mark.
  const quotes=drill.groups.flatMap(g=>g.questions).flatMap(evidenceOf);
  for(const text of transcript){
   const spans=quotes.map(q=>({q,start:text.indexOf(q)})).filter(s=>s.start>=0).sort((a,b)=>a.start-b.start);
   spans.forEach((s,i)=>{if(i)assert.ok(s.start>=spans[i-1].start+spans[i-1].q.length,`${drill.id}: "${spans[i-1].q}" overlaps "${s.q}"`);});
  }
 }
});

test("answers ignore case, spacing and symbols; choose-TWO/THREE scores each letter",()=>{
 assert.equal(normalizeListeningAnswer(" Text  Message. "),"textmessage");
 assert.equal(normalizeListeningAnswer("£720"),normalizeListeningAnswer("720"));
 const gap={kind:"gap",prompt:"Name: ______",answers:["Ellingham","the 9th"],evidence:"x"};
 assert.ok(gapCorrect(gap,"ellingham")&&gapCorrect(gap,"The 9th."));
 for(const wrong of ["Elingham","","9th"])assert.equal(gapCorrect(gap,wrong),false,wrong);
 const two={kind:"multi",prompt:"Which TWO?",options:["a","b","c","d","e"],answers:[2,3],evidence:["x","y"]};
 assert.equal(questionMarks(two,[3,2]),2);assert.equal(questionMarks(two,[2,0]),1);assert.equal(questionMarks(two,[2,2]),1);assert.equal(questionMarks(two,undefined),0);
 assert.ok(questionCorrect(two,[2,3]));assert.equal(questionCorrect(two,[2]),false);
 const three={...two,answers:[1,3,4],evidence:["x","y","z"]};
 assert.equal(questionMarks(three,[4,1,0]),2);assert.ok(questionCorrect(three,[3,4,1]));
 const single={...two,single:true};
 assert.equal(questionMarks(single,[2,3]),1);assert.equal(questionMarks(single,[2,0]),0);assert.ok(questionCorrect(single,[3,2]));
 assert.equal(numberedQuestions({part:1,groups:[{instruction:"",questions:[single,two,gap]}]}).map(q=>q.number).join(),"1,2,4");
 const choice={kind:"choice",prompt:"?",options:["a","b","c"],answer:1,evidence:"x"};
 assert.equal(questionCorrect(choice,"1"),false);assert.ok(questionCorrect(choice,1));
});

test("mock listening prompts show their title and instruction once per part",async()=>{
 const {splitListeningPrompt,listeningPartInfo}=await import("../src/modules/exams/listening-prompt.ts");
 assert.deepEqual(splitListeningPrompt("Part 1 · Joining a photography course\nParticipant's surname: Complete the notes. Write NO MORE THAN TWO WORDS AND/OR A NUMBER."),
  {title:"Joining a photography course",text:"Participant's surname",instruction:"Complete the notes. Write NO MORE THAN TWO WORDS AND/OR A NUMBER."});
 assert.deepEqual(splitListeningPrompt("Part 3 · A study\nWhy did they change: Choose ONE answer."),{title:"A study",text:"Why did they change",instruction:"Choose ONE answer."});
 assert.deepEqual(splitListeningPrompt("Class day (ONE WORD)"),{title:null,text:"Class day (ONE WORD)",instruction:null});
 assert.deepEqual(splitListeningPrompt("Recommended public car park: the ____ car park (ONE WORD)"),{title:null,text:"Recommended public car park: the ____ car park (ONE WORD)",instruction:null});
 const info=listeningPartInfo(["Part 2 · Tour\nA: Complete the notes. Write ONE.","Part 2 · Tour\nB: Choose ONE answer.","Part 2 · Tour\nC: Choose ONE answer."]);
 assert.equal(info.title,"Tour");assert.deepEqual(info.instructions,["Complete the notes. Write ONE.","Choose ONE answer."]);
 // Several tasks in one part: each instruction is printed above its own run of questions, not joined in the heading.
 assert.deepEqual(info.runs,[{instruction:"Complete the notes. Write ONE.",from:0,to:1},{instruction:"Choose ONE answer.",from:1,to:3}]);
 assert.deepEqual(listeningPartInfo(["Part 1 · Form\nA: Complete the form. Write ONE WORD.","Part 1 · Form\nB: Complete the form. Write ONE WORD."]).runs,[{instruction:null,from:0,to:2}]);
});

test("player phases cover each recording without gaps: the narrator, reading and checking breaks, the talk",()=>{
 const phases=recordingPhases({duration:100,lines:[{t:1,e:3,speaker:NARRATOR,text:"Section 1."},{t:3.5,e:6,speaker:NARRATOR,text:"First, you have some time."},{t:36,e:40,speaker:"Man",text:"Hello."},{t:41,e:80,speaker:"Woman",text:"Hi."},{t:81,e:84,speaker:NARRATOR,text:"That is the end of Section 1."}]});
 assert.deepEqual(phases.map(p=>[p.kind,p.start,p.end]),[["intro",0,6],["break",6,36],["talk",36,80],["intro",80,84],["break",84,100]]);
 assert.ok(BREAK_GAP>=5);
 for(const drill of listeningDrills){
  const phases=recordingPhases(drill);
  assert.equal(phases[0].start,0,drill.id);assert.equal(phases.at(-1).end,drill.duration,drill.id);
  phases.forEach((p,i)=>{assert.ok(p.end>p.start,drill.id);if(i)assert.equal(p.start,phases[i-1].end,drill.id);});
  assert.ok(phases.some(p=>p.kind==="talk")&&phases.some(p=>p.kind==="intro")&&(drill.id===CLIPPED||phases.some(p=>p.kind==="break")),drill.id);
 }
});

// A line that runs across a reading pause hides it: the player shows «Заавар» through the silence and draws no break
// (Test 10 had four such narrator lines, 2026-12-07). A line may hold less unspoken time than a break is long.
test("no transcript line is long enough to hide a break",()=>{
 const SECONDS_PER_WORD=0.6; // slower than any speaker in the ten tests; spelled names and dictated numbers are short lines
 const hidden=[];
 for(const drill of listeningDrills)for(const line of drill.lines){
  const unspoken=line.e-line.t-line.text.trim().split(/\s+/).length*SECONDS_PER_WORD;
  if(unspoken>=BREAK_GAP)hidden.push(`${drill.id} ${line.t}–${line.e} ${line.speaker}: ${line.text.slice(0,50)}`);
 }
 assert.deepEqual(hidden,[]);
});
