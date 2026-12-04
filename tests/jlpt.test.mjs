import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { findExam, allExamSlugs } from '../src/modules/exams/definitions.ts';
import { jlptMocks } from '../src/modules/exams/jlpt/catalog.ts';
import { createExamState, expireStages, makeReport, stageFor, validateExamEdit, editExam } from '../src/modules/exams/engine.ts';
import { mockPractice } from '../src/modules/exam-practice/form.ts';
import { audioSetOf, listeningFile, listeningParts, listeningPosition, jlptQuestionAudio } from '../src/modules/exams/audio-files.ts';
import { validateContentShape, validateAnswerKeys } from '../src/modules/content/validation.ts';
const json=path=>JSON.parse(readFileSync(path,'utf8'));
const hash=body=>createHash('sha256').update(body).digest('hex');
const stable=value=>JSON.stringify(value,(_,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);

test('JLPT has six full N5 and N4 forms, official section windows and 912 unique items',()=>{
 assert.equal(jlptMocks.length,12);const ids=new Set();
 for(const meta of jlptMocks){
  assert.ok(allExamSlugs().includes(meta.slug));
  const exam=findExam(meta.slug);assert.equal(exam.program,'jlpt');
  assert.equal(exam.points,meta.level==='N5'?67:85);
  assert.deepEqual(exam.stages.map(s=>s.seconds),meta.level==='N5'?[1200,2400,1800]:[1500,3300,2100]);
  assert.deepEqual(exam.stages.map(s=>s.questions.length),meta.level==='N5'?[21,22,24]:[28,29,28]);
  assert.ok(validateAnswerKeys(exam));assert.ok(validateContentShape(exam,structuredClone(exam)));
  for(const stage of exam.stages)for(const q of stage.questions){assert.ok(!ids.has(q.id));ids.add(q.id);assert.ok(q.options.includes(q.answers[0]));assert.equal(q.points,1);}
 }
 assert.equal(ids.size,912);
});

test('JLPT snapshots grade all three sections exactly and lock previous-stage responses',()=>{
 for(const meta of jlptMocks){
  const exam=findExam(meta.slug),state=createExamState(exam,0);
  for(let i=0;i<3;i++){
   const stage=stageFor(state),responses=Object.fromEntries(stage.questions.map(q=>[q.id,q.answers[0]]));
   assert.ok(validateExamEdit(state,{revision:0,stageId:stage.id,responses,flags:[]}));
   editExam(state,{responses,flags:[]});
   const oldId=stage.questions[0].id;
   expireStages(state,Date.parse(state.deadline));
   if(i<2)assert.equal(validateExamEdit(state,{revision:0,stageId:stageFor(state).id,responses:{[oldId]:'forged'},flags:[]}),false);
  }
  const report=makeReport(state);
  assert.equal(report.points.earned,exam.points);assert.deepEqual(report.sections.map(s=>s.total),meta.level==='N5'?[21,22,24]:[28,29,28]);
  assert.ok(report.reviews.filter(q=>q.number.startsWith('L')).every(q=>q.transcript));
  assert.ok(report.reviews.every(q=>q.groupId));
 }
});

test('JLPT practice carries skill groups without keys or scripts and reveals only after checking',()=>{
 for(const meta of jlptMocks){
  const exam=findExam(meta.slug),source=mockPractice(exam),payload=JSON.stringify(source.form);
  assert.equal(source.form.questions.length,exam.points);assert.equal(source.form.subject,'jlpt');
  assert.equal(source.form.sections.length,meta.level==='N5'?14:15);
  for(const stage of exam.stages)for(const q of stage.questions){
   const publicQuestion=source.form.questions.find(item=>item.id===q.id);
   for(const field of ['answers','answerDisplay','explanation','listening','script','orderedChunks'])assert.equal(field in publicQuestion,false,field);
   const result=source.grade(q.id,q.answers[0]);assert.equal(result.correct,true);
   assert.equal(source.reveal(q.id,result).answerValue,q.answers[0]);
   if(q.listening){
    assert.ok(!payload.includes(q.listening.script));
    assert.equal(source.reveal(q.id,result).transcript,q.listening.script);
    assert.equal(publicQuestion.audioPart,q.listening.part);
    assert.equal(source.material(q.id).transcript,undefined);
   }
  }
 }
});

test('Japanese tracks per audio revision match authored scripts, hashes, item timings and allowlisted paths',()=>{
 // Revision 1: Kokoro tracks in assets/exams (attempts started before revision 2), forms 01–03 only. Revision 2: VoxCPM2
 // narrator in assets/jlpt-audio, every form; forms 04–06 have only this one, whatever revision an attempt snapshots.
 for(const [revision,folder] of [[1,'assets/exams'],[2,'assets/jlpt-audio']]){
  for(const meta of jlptMocks.filter(mock=>revision===2||mock.number<=3)){
   const manifest=json((revision===1?'assets/jlpt/':'assets/jlpt-audio/')+meta.slug+'-audio.json');
   const offline=json(`MockExmps/jlpt-mocks/${meta.level}/mock-${String(meta.number).padStart(2,'0')}/mock.json`);
   assert.equal(manifest.parts.length,4);assert.deepEqual(listeningParts(meta.slug,revision),manifest.parts.map(p=>p.seconds));
   assert.ok(manifest.parts.reduce((sum,p)=>sum+p.seconds,0)<(meta.level==='N5'?1800:2100));
   assert.equal(audioSetOf(meta.slug,revision),revision===1?'base':'jlpt');
   for(const part of manifest.parts){
    // Revision 1 is frozen. Its N5 form 01 Part 1 still asks what the man buys; the script and revision 2 were corrected
    // on 2026-12-04 to ask about the woman, who places the order.
    // Revision 1 of N4 form 01 Part 4 also stays as recorded: item 21's reply was «ええ、お願いします。» until 2026-12-04.
    const authored=stable(offline.sections[2].groups[part.part-1]);
    const rev1Wording={'jlpt-n4-01:4':[['ええ、どうぞ。','ええ、お願いします。'],['She asks whether she may close the window; «どうぞ» gives permission.','Agree to her request to close the window.']],
     // Printed option and explanations reworded 2026-12-04; nothing heard changed.
     'jlpt-n4-01:2':[['飲み物','道具（どうぐ）の 使用'],['Tea and sweets come with the fee and tools are lent free; participants must bring their own lunch.','Participants must provide their own lunch.']],
     'jlpt-n5-01:2':[['６がつ みっか','６がつ３か'],['５がつ みっか','５がつ３か'],['６がつ ようか','６がつ８か'],['５がつ ようか','５がつ８か'],['女：いいえ、10じ15ふんです。','女：いいえ、10じ15ふんです。あと ５ふんですね。']],
     'jlpt-n5-02:3':[['ともだちの おもい かばんを もって あげたいです。なんと','ともだちの かばんを もちたいです。なんと']],
     'jlpt-n4-02:1':[['She asks him to return the two finished books first; the unfinished one can come later.','She permits him to keep the unfinished book and return the other two.']]};
    const script=revision===1?(rev1Wording[`${meta.slug}:${part.part}`]??[]).reduce((text,[now,then])=>text.replaceAll(now,then),authored):authored;
    assert.equal(hash(revision===1&&meta.slug==='jlpt-n5-01'&&part.part===1?script.replaceAll('おんなのひとは なにを かいますか。','おとこのひとは なにを かいますか。'):script),part.scriptSha256);
    const filename=listeningFile(meta.slug,part.part,revision);assert.equal(filename,part.file);
    assert.ok(existsSync(folder+'/'+filename));assert.equal(hash(readFileSync(folder+'/'+filename)),part.sha256);
    for(const [id,range] of Object.entries(part.questions)){assert.ok(range.end>range.start);assert.ok(range.end<part.seconds);assert.deepEqual(jlptQuestionAudio(meta.slug,id,revision),{...range,part:part.part});}
   }
   assert.equal(listeningPosition(meta.slug,0,revision).part,1);assert.equal(listeningPosition(meta.slug,9999,revision).ended,true);
  }
 }
 for(const meta of jlptMocks)assert.equal(findExam(meta.slug).audioRevision,2);
 for(const meta of jlptMocks.filter(mock=>mock.number>3)){
  assert.equal(audioSetOf(meta.slug,1),'jlpt');assert.deepEqual(listeningParts(meta.slug,1),listeningParts(meta.slug,2));
  assert.equal(listeningFile(meta.slug,1,1),meta.slug+'-part-1.mp3');
 }
 assert.equal(listeningFile('../jlpt-n5-01',1),undefined);assert.equal(listeningFile('jlpt-n5-01',5),undefined);
});
