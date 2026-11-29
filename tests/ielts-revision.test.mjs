import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { findExam } from '../src/modules/exams/definitions.ts';
import { additionalListening } from '../src/modules/exams/ielts-additional-listening.ts';
import { listeningFile, listeningParts, listeningPosition } from '../src/modules/exams/audio-files.ts';
import { mockPractice } from '../src/modules/exam-practice/form.ts';
import { realListeningScripts } from '../src/modules/exams/ielts-real.ts';
import { validateContentShape } from '../src/modules/content/validation.ts';
import { createExamState, stageFor } from '../src/modules/exams/engine.ts';

const slug=n=>`ielts-academic-0${n}`;

// The recorded-Listening revision (tests/ielts-real-listening.test.mjs) made these version 4 on audio revision 4: Listening
// IDs end -r4, Reading keeps the harder revision's -h3.
test('revised IELTS banks keep full sections, fresh scored IDs and qualified review for productive skills',()=>{
 for(let n=1;n<=6;n++){
  const e=findExam(slug(n));assert.equal(e.version,4);
  assert.deepEqual(e.stages.map(s=>s.seconds),[1800,120,3600,3600,240,60,120,300]);
  assert.equal(e.stages[0].questions.length,40);assert.equal(e.stages[2].questions.length,40);
  assert.deepEqual(e.stages[0].questions,e.stages[1].questions);
  for(const q of [...e.stages[0].questions,...e.stages[2].questions]){
   assert.match(q.id,q.domain==='Listening'?/-r4$/:/-h3$/);
   assert.doesNotMatch(JSON.stringify(q.options??[]),/This detail was not stated|Neither option was selected|Every disagreement described|unrelated personal biography/);
   if(q.options){assert.equal(new Set(q.options).size,q.options.length);assert.ok(q.options.includes(q.answers[0]));}
  }
  assert.deepEqual(e.stages[3].questions.map(q=>q.minWords),[150,250]);
  for(const q of e.stages[3].questions)assert.deepEqual(q.answers,[]);
  assert.equal(e.stages[5].questions[0].prompt,e.stages[6].questions[0].prompt);
  assert.equal(e.stages[7].questions.length,5);
  const source=mockPractice(e);assert.equal(source.audioRevision,e.audioRevision);
  assert.doesNotMatch(JSON.stringify(source.form),/"answers"|"transcript"|"explanation"/);
 }
});

test('new recordings retain legacy files and timing, with the revision held in each attempt snapshot',()=>{
 for(let n=2;n<=6;n++){
  const e=findExam(slug(n)),saved=createExamState(e,0);
  assert.equal(saved.definition.audioRevision,4);
  const edited=structuredClone(e);edited.audioRevision=1;assert.equal(validateContentShape(e,edited),false);
  e.audioRevision=1;assert.equal(saved.definition.audioRevision,4);e.audioRevision=4;
  // Attempts saved on revisions 1 and 2 still find their own recordings.
  assert.match(listeningFile(slug(n),1,2),/-v2-part-1\.mp3$/);
  assert.equal(listeningFile(slug(n),1,1),`ielts-0${n}-part-1.mp3`);
  const legacy=JSON.parse(readFileSync(new URL(`../assets/exams/manifest-0${n}.json`,import.meta.url),'utf8'));
  for(const p of legacy.parts){
   const bytes=readFileSync(new URL(`../assets/exams/ielts-0${n}-part-${p.part}.mp3`,import.meta.url));
   assert.equal(createHash('sha256').update(bytes).digest('hex'),p.sha256);
   assert.ok(Math.abs(listeningParts(slug(n),1)[p.part-1]-p.seconds)<0.01);
  }
  const at=listeningParts(slug(n),2)[0]+1;
  assert.equal(listeningPosition(slug(n),at,2).part,2);
  assert.ok(stageFor(saved).questions.every(q=>q.id.endsWith('-r4')));
 }
});

test('audio revision 3 re-records Part 3 with each student line as its own turn and keeps the other revision-2 files',()=>{
 const hashes=new Set();
 for(let n=2;n<=6;n++){
  const v2=additionalListening(n,2).scripts,v3=additionalListening(n,3).scripts;
  const manifest=JSON.parse(readFileSync(new URL(`../assets/exams/manifest-v3-0${n}.json`,import.meta.url),'utf8'));
  assert.equal(manifest.scriptsSha256,createHash('sha256').update(JSON.stringify(v3)).digest('hex'));
  for(const i of [0,1,3])assert.deepEqual(v3[i],v2[i]);
  // The released revision-2 scripts keep the joined lines their recording reads; revision 3 splits them.
  assert.ok(v2[2].halves.flat().some(t=>/[.?!] Student: /.test(t.text)),slug(n));
  assert.equal(v3[2].halves.flat().length,v2[2].halves.flat().length+2);
  assert.ok(v3[2].halves.flat().every(t=>!/\b(Student|Tutor):/.test(t.text)),slug(n));
  const seconds=listeningParts(slug(n),3);
  assert.ok(seconds.reduce((a,b)=>a+b,0)<=findExam(slug(n)).stages[0].seconds);
  for(const part of manifest.parts){
   const name=listeningFile(slug(n),part.part,3);
   assert.equal(name,manifest.files[part.part-1]);
   assert.equal(name,part.part===3?`ielts-0${n}-v3-part-3.mp3`:listeningFile(slug(n),part.part,2));
   const bytes=readFileSync(new URL(`../assets/exams/${name}`,import.meta.url));
   assert.equal(bytes.length,part.bytes);assert.equal(createHash('sha256').update(bytes).digest('hex'),part.sha256);
   assert.ok(Math.abs(seconds[part.part-1]-part.seconds)<0.01);
  }
  hashes.add(manifest.parts[2].sha256);
  assert.match(listeningFile(slug(n),3,2),/-v2-part-3\.mp3$/);
  // Practice follows the current form: since the recorded-Listening revision it is on audio revision 4 and reveals
  // the recorded set's script, which has no joined "Student:" lines either.
  const source=mockPractice(findExam(slug(n))),q=source.form.questions.find(q=>q.audioPart===3);
  assert.equal(source.audioRevision,4);
  assert.doesNotMatch(source.reveal(q.id,{correct:true}).transcript,/[.?!] Student: /);
 }
 assert.equal(hashes.size,5);
});

// The revision-2 scripts stay in the code for attempts that started on them; practice now reveals the recorded set's script.
test('revised scripts remove answer announcements and maintain evidence for every short completion',()=>{
 for(let n=2;n<=6;n++){
  const {questions,scripts}=additionalListening(n);
  for(const [i,p] of scripts.entries()){
   const script=p.halves.flat().map(t=>t.text).join(' ');
   assert.doesNotMatch(script,/Please put .+ in your notes|the correct (detail|approach) is|The next point concerns/);
   for(const q of questions.slice(i*10,i*10+10).filter(q=>q.kind==='short')){
    assert.ok(q.answers.some(a=>script.toLowerCase().includes(a.toLowerCase())),q.id);
    assert.ok(q.answers.every(a=>a.split(/\s+/).length<=q.maxWords));
   }
  }
  const source=mockPractice(findExam(slug(n))),q=source.form.questions.find(q=>q.audioPart===3);
  const reveal=source.reveal(q.id,{correct:true});
  assert.equal(reveal.transcript,realListeningScripts(slug(n))[2]);
  assert.doesNotMatch(reveal.transcript,/Please put .+ in your notes/);
 }
});

test('Reading uses passage-specific matching across multiple paragraphs rather than a fixed answer position',()=>{
 for(let n=2;n<=6;n++){
  const read=findExam(slug(n)).stages[2],matches=read.questions.filter(q=>q.options?.join('')==='ABCDEFGH');
  assert.ok(matches.length>=9,String(matches.length));
  assert.ok(new Set(matches.map(q=>q.answers[0])).size>=5);
  for(const q of matches){const passage=read.passages.find(p=>p.title===q.passage).text;assert.ok(passage.includes(q.answers[0]+'. '));}
  const statuses=read.questions.filter(q=>q.options?.join(',')==='TRUE,FALSE,NOT GIVEN').map(q=>q.answers[0]);
  assert.ok(statuses.length>=9,String(statuses.length));
  for(const value of ['TRUE','FALSE','NOT GIVEN'])assert.ok(statuses.filter(s=>s===value).length>=2,value);
 }
});
