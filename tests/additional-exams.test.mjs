import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync,statSync } from "node:fs";
import { createHash } from "node:crypto";
import { examDefinitions,findExam } from "../src/modules/exams/definitions.ts";
import { additionalListening } from "../src/modules/exams/ielts-additional-listening.ts";
import { additionalMath } from "../src/modules/exams/sat-additional.ts";
import { listeningFile,listeningParts } from "../src/modules/exams/audio-files.ts";
import { createExamState,stageFor,expireStages,editExam,validateExamEdit,makeReport,isCorrect } from "../src/modules/exams/engine.ts";

// SAT has site-authored Mocks 02–09 and hand-written Mocks 10–12 (sat-authored.ts, 2026-12-08); IELTS 02–06 are
// site-authored and 07–12 come from the offline pack.
const satPapers=[2,3,4,5,6,7,8,9],satAuthored=[10,11,12],satNew=[...satPapers,...satAuthored],ieltsPapers=[2,3,4,5,6];
const slug=(program,n)=>`${program==='sat'?'sat-full':'ielts-academic'}-${String(n).padStart(2,'0')}`;

test("SAT and IELTS keep twelve forms each; additional mocks preserve existing slugs and timing",()=>{
  // The ten ЭЕШ mocks (program "entrance") are tested in entrance-mocks.test.mjs.
  assert.equal(examDefinitions.filter(e=>e.program==="sat"||e.program==="ielts").length,24);
  assert.equal(new Set(examDefinitions.map(e=>e.slug)).size,examDefinitions.length);
  for(const program of ['sat','ielts']){
    // IELTS 07–12 come from the offline pack and are covered by ielts-forms.test.mjs.
    assert.equal(examDefinitions.filter(e=>e.program===program).length,12);
    const original=findExam(slug(program,1));
    for(const n of program==='sat'?satNew:ieltsPapers){
      // IELTS 02–06: version 4 since the recorded-Listening revision (tests/ielts-real-listening.test.mjs).
      const exam=findExam(slug(program,n));assert.ok(exam);assert.equal(exam.version,program==='ielts'?4:1);
      assert.deepEqual(exam.stages.map(s=>[s.id,s.seconds,s.kind]),original.stages.map(s=>[s.id,s.seconds,s.kind]));
      assert.notEqual(exam.stages[0].questions[0].id,original.stages[0].questions[0].id);
      assert.notEqual(exam.stages[0].questions[0].prompt+exam.stages[0].questions[0].passage,original.stages[0].questions[0].prompt+original.stages[0].questions[0].passage);
    }
  }
});

test("new SAT banks have 147 distinct IDs per form, valid options, numeric keys and all four domains",()=>{
  const ids=new Set(),openings=new Set();
  for(const n of satNew){
    const exam=findExam(slug('sat',n));
    const rw=[exam.stages[0].questions,...Object.values(exam.stages[1].variants)];
    const math=[exam.stages[3].questions,...Object.values(exam.stages[4].variants)];
    // Every form opens with its own context, so no Module 1 passage repeats another form's.
    openings.add(exam.stages[0].questions[0].passage);
    for(const bank of rw){assert.equal(bank.length,27);assert.equal(new Set(bank.map(q=>q.domain)).size,4);}
    // Six typed answers in every route since 2026-11-30 (the first route's parallel-line angle is typed).
    for(const bank of math){assert.equal(bank.length,22);assert.equal(new Set(bank.map(q=>q.domain)).size,4);assert.equal(bank.filter(q=>q.kind==='number').length,6);}
    for(const bank of [...rw,...math]){
      assert.equal(bank.filter(q=>q.pretest).length,2);
      for(const q of bank){
        assert.ok(!ids.has(q.id),q.id);ids.add(q.id);
        // One key; a typed fraction may also list the grid decimals the Digital SAT accepts (next test).
        const extra=q.answers.slice(1);
        assert.ok(!extra.length||(q.kind==='number'&&q.answerDisplay===q.answers[0]&&extra.every(d=>/^0\.\d{3,4}$/.test(d))),q.id);
        assert.ok(q.explanation.trim());
        assert.equal(isCorrect(q,q.answers[0]),true,q.id);
        if(q.options){assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4,q.id);assert.ok(q.options.includes(q.answers[0]));}
      }
    }
  }
  assert.equal(ids.size,147*satNew.length);assert.equal(openings.size,satNew.length);
});

test("every SAT module keys A–D about equally, never three in a row, each in its own order (balanceKeys, 2026-12-03)",()=>{
  const sequences=new Map();
  for(let n=1;n<=12;n++){
    const exam=findExam(slug('sat',n));
    for(const bank of [exam.stages[0].questions,...Object.values(exam.stages[1].variants),exam.stages[3].questions,...Object.values(exam.stages[4].variants)]){
      const keys=bank.filter(q=>q.options).map(q=>q.options.indexOf(q.answers[0])),counts=[0,1,2,3].map(k=>keys.filter(key=>key===k).length);
      assert.ok(Math.max(...counts)-Math.min(...counts)<=1,`${bank[0].id}: ${counts}`);
      assert.ok(keys.every((key,i)=>i<2||key!==keys[i-1]||key!==keys[i-2]),bank[0].id);
      // Before 2026-12-03 every module repeated one of a few letter sequences, so one form's keys predicted another's.
      const sequence=keys.join('');
      assert.ok(!sequences.has(sequence),`${bank[0].id} repeats the key order of ${sequences.get(sequence)}`);
      sequences.set(sequence,bank[0].id);
    }
  }
  assert.equal(sequences.size,12*6);
});

test("SAT Reading and Writing option lengths do not give the key away, in Mocks 01–12 and the free mock (2026-11-30)",()=>{
  // Always picking "the k-th longest option" (ties split) scores 25% by chance. Before 2026-11-30 "the second-longest"
  // scored 54–62% in every sitting, and some keys were twice as long as any distractor.
  const odds=q=>{const k=q.answers[0].length,L=q.options.map(o=>o.length),below=L.filter(x=>x<k).length,ties=L.filter(x=>x===k).length;
    return [0,1,2,3].map(i=>i>=below&&i<below+ties?1/ties:0);};
  const check=(label,qs)=>{
    for(const q of qs){
      const longest=Math.max(...q.options.filter(o=>o!==q.answers[0]).map(o=>o.length));
      assert.ok(q.answers[0].length<=1.15*longest,`${q.id}: key ${q.answers[0].length} characters, longest distractor ${longest}`);
    }
    const score=qs.map(odds).reduce((a,b)=>a.map((x,i)=>x+b[i]));
    assert.ok(Math.max(...score)<=0.4*qs.length,`${label}, shortest to longest: ${score.map(x=>Math.round(100*x/qs.length)+'%').join(' ')}`);
  };
  for(let n=1;n<=12;n++){
    const exam=findExam(slug('sat',n)),first=exam.stages[0].questions.filter(q=>q.options);
    for(const [route,second] of Object.entries(exam.stages[1].variants))check(`${exam.slug} first + ${route}`,[...first,...second.filter(q=>q.options)]);
  }
  const free=JSON.parse(readFileSync(new URL('../assets/free-mocks/sat-free.json',import.meta.url),'utf8').replace(/^﻿/,''));
  check('sat-free',free.stages.flatMap(s=>s.questions).filter(q=>q.id.startsWith('sat-rw')&&q.options));
});

test("SAT typed fractions also accept the rounded or truncated decimals that fill the Digital SAT's five spaces",()=>{
  let checked=0;
  for(let n=1;n<=12;n++){
    const exam=findExam(slug('sat',n));
    const math=[exam.stages[3].questions,...Object.values(exam.stages[4].variants)].flat();
    for(const q of math.filter(q=>q.kind==='number'&&/^\d+\/\d+$/.test(q.answers[0]))){
      const [top,bottom]=q.answers[0].split('/').map(Number),value=top/bottom;
      const gcd=(x,y)=>y?gcd(y,x%y):x;assert.equal(gcd(top,bottom),1,`${q.id} key in lowest terms`);
      if(Number.isInteger(value*10000)){assert.equal(q.answers.length,1,q.id);continue;}
      assert.equal(q.answerDisplay,q.answers[0],q.id);
      // 3/7: .4285 and .4286, 0.428 and 0.429 are right; 0.43 is too short, and the next fraction is wrong. A form
      // that ends in zero (8/17 as 0.470) fills the box and is right; the same value with fewer places (0.47) is not.
      for(const round of [Math.floor,Math.round]){
        const four=(round(value*10000)/10000).toFixed(4).slice(1),three=(round(value*1000)/1000).toFixed(3);
        for(const typed of [four,three]){
          assert.equal(isCorrect(q,typed),true,`${q.id} ${typed}`);
          const short=typed.replace(/0+$/,'');
          if(short.split('.')[1].length<3)assert.equal(isCorrect(q,short),false,`${q.id} ${typed} without its zeros`);
        }
      }
      assert.equal(isCorrect(q,value.toFixed(2)),false,`${q.id} two places`);
      assert.equal(isCorrect(q,`${top+1}/${bottom}`),false,q.id);
      checked++;
    }
  }
  assert.equal(checked,13);
});

test("new SAT numeric answers agree with independent arithmetic and reject extraneous radical roots",()=>{
  // Q18 of forms 03–09 asks each form's probability in its own setting (2026-12-03); form 02 keeps a/(a + b).
  const q18={first:{3:24/40,4:4/6,5:7/30,6:3/12,7:(32-9)/32,8:3/8*40,9:3/10},lower:{3:2/6,4:(6+5)/20,5:18/30,6:4/20,7:1-0.35,8:7/(1/4)-7,9:3/8},
    higher:{3:45/(45+30),4:(60-(28+22-9))/60,5:5/8*4/7,6:0.25*0.6,7:1-(1/2)**3,8:4*4/(10*8),9:18/(54+18)}};
  for(const p of satPapers)for(const [route,r] of [['lower',0],['first',1],['higher',2]]){
    const qs=additionalMath(p,route),a=p*3+r+2,b=a+3;
    // Module 2 has its own items since 2026-11-13: the lower route is a separate bank (phone plan, 2(x − p), √(x − p),
    // spinner, isosceles base angle, garden perimeter), the higher route ends with a conditional probability and a 30°
    // side. Since 2026-11-30 the first route ends with a parallel-line angle, 180 − (30 + 5p), typed like the others.
    const expected=route==='higher'?{3:b,7:a+b,12:2*a-1,17:q18[route][p]??a/(a+b),20:4*p,21:8*a}
      :route==='lower'?{3:p+2,7:b,12:(p+1)**2+p,17:q18[route][p]??a/(a+b),20:(180-(20+4*p))/2,21:2*(a+b)}
      :{3:p+r+2,7:b+2*p,12:((2*p+1)**2-1)/2,17:q18[route][p]??a/(a+b),20:4*p,21:180-(30+5*p)};
    for(const [i,value] of Object.entries(expected))assert.equal(isCorrect(qs[i],String(value)),true,`${p}/${route}/${i}`);
    if(route==='higher'){
      const root=Number(qs[12].answers[0]);assert.equal(Math.sqrt(root+(a-1)**2),root-(a-1));assert.equal(isCorrect(qs[12],'0'),false);
      const k=Number(qs[0].answers[0]);assert.equal(k,6);assert.notEqual(19,2*8);
    }
  }
});

test("every additional SAT form completes both routes with exactly 98 reviews and 90 operational marks",()=>{
  for(const p of satNew)for(const route of ['lower','higher']){
    const state=createExamState(findExam(slug('sat',p)),0);
    while(!state.finishedAt){
      const stage=stageFor(state);
      // Lower routing is selected by blank first modules; score totals below reflect that.
      const skip=route==='lower'&&(stage.id==='sat-rw-1'||stage.id==='sat-math-1');
      const responses=skip?{}:Object.fromEntries(stage.questions.map(q=>[q.id,q.answers[0]]));
      const input={revision:0,stageId:stage.id,responses,flags:[]};assert.ok(validateExamEdit(state,input));editExam(state,input);
      expireStages(state,Date.parse(state.deadline));
    }
    assert.equal(state.routes['sat-rw-2'],route);assert.equal(state.routes['sat-math-2'],route);
    const report=makeReport(state);assert.equal(report.reviews.length,98);assert.equal(report.reviews.filter(q=>q.pretest).length,8);
    assert.deepEqual(report.sections.map(s=>s.total),[50,40]);
    assert.deepEqual(report.sections.map(s=>s.correct),route==='higher'?[50,40]:[25,20]);
    assert.equal(Date.parse(state.finishedAt),8640000);
  }
});

test("new IELTS forms have distinct full-length readings, evidence-based completions and 40+40 scored items",()=>{
  const texts=new Set(),writing=new Set(),cues=new Set();
  for(const p of ieltsPapers){
    const e=findExam(slug('ielts',p)),[listen,check,read,write,,prep,long]=e.stages;
    assert.equal(listen.questions.length,40);assert.deepEqual(listen.questions,check.questions);assert.equal(read.questions.length,40);
    assert.equal(read.passages.length,3);
    const words=read.passages.reduce((n,p)=>n+p.text.split(/\s+/).length,0);assert.ok(words>=2150&&words<=2750,`${e.slug}: ${words}`);
    for(const passage of read.passages){assert.ok(!texts.has(passage.text));texts.add(passage.text);}
    for(const q of read.questions){
      const text=read.passages.find(p=>p.title===q.passage)?.text;assert.ok(text,q.id);
      if(q.kind==='short'){assert.equal(q.maxWords,1);assert.ok(new RegExp(`\\b${q.answers[0]}\\b`,'i').test(text),`${q.id}: ${q.answers[0]}`);}
      assert.equal(isCorrect(q,q.answers[0]),true,q.id);
      if(q.options){assert.equal(new Set(q.options).size,q.options.length,q.id);assert.ok(q.options.includes(q.answers[0]));}
    }
    assert.deepEqual(write.questions.map(q=>q.minWords),[150,250]);
    for(const q of write.questions){assert.ok(!writing.has(q.prompt));writing.add(q.prompt);}
    assert.equal(prep.questions[0].prompt,long.questions[0].prompt);assert.ok(!cues.has(long.questions[0].prompt));cues.add(long.questions[0].prompt);
    const state=createExamState(e,0);
    while(!state.finishedAt){for(const q of stageFor(state).questions)if(q.answers.length)state.responses[q.id]=q.letters?q.answers[q.letters.at]:q.answers[0];expireStages(state,Date.parse(state.deadline));}
    const report=makeReport(state);assert.deepEqual(report.sections.map(s=>[s.correct,s.total,s.pending]),[[40,40,0],[40,40,0],[0,0,2],[0,0,12]]);
  }
  assert.equal(texts.size,15);assert.equal(writing.size,10);assert.equal(cues.size,5);
});

test("new Listening recordings match their own scripts, file hashes and fit the 30-minute stage",()=>{
  const hashes=new Set();
  for(const p of ieltsPapers){
    const number=String(p).padStart(2,'0'),{questions,scripts}=additionalListening(p);
    const manifest=JSON.parse(readFileSync(new URL(`../assets/exams/manifest-v2-${number}.json`,import.meta.url),'utf8').replace(/^\uFEFF/,''));
    assert.equal(manifest.scriptsSha256,createHash('sha256').update(JSON.stringify(scripts)).digest('hex'));assert.equal(manifest.parts.length,4);
    const timeline=listeningParts(slug('ielts',p));assert.ok(timeline.reduce((a,b)=>a+b,0)<=findExam(slug('ielts',p)).stages[0].seconds);
    for(const [index,part] of manifest.parts.entries()){
      assert.equal(part.part,index+1);assert.ok(Math.abs(part.seconds-timeline[index])<0.01);
      const file=new URL(`../assets/exams/${listeningFile(slug('ielts',p),part.part)}`,import.meta.url),bytes=readFileSync(file);
      assert.equal(statSync(file).size,part.bytes);assert.equal(createHash('sha256').update(bytes).digest('hex'),part.sha256);
      assert.ok(!hashes.has(part.sha256));hashes.add(part.sha256);
      const text=scripts[index].halves.flat().map(t=>t.text).join(' ').toLowerCase();
      for(const q of questions.slice(index*10,index*10+10).filter(q=>q.kind==='short'))assert.ok(q.answers.some(a=>text.includes(a.toLowerCase())),q.id);
    }
  }
  assert.equal(hashes.size,20);
  assert.equal(listeningFile('ielts-academic-01',1),'ielts-01-part-1.mp3');
  for(const s of ['../ielts-academic-02','sat-full-02','ielts-academic-13','__proto__','ielts-academic-02/..'])assert.equal(listeningFile(s,1),undefined);
  for(const n of [0,5,1.5,NaN])assert.equal(listeningFile('ielts-academic-02',n),undefined);
});
