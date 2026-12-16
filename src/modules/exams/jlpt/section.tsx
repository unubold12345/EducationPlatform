'use client';
import { useState } from 'react';
import type { PublicStage } from '../types';
import { LockedListeningPlayer } from '../listening-section';
import { listeningPosition } from '../audio-files';
import { useQuestionShortcuts } from '../session-tools';
import { PassageCard, SheetSitting, type SheetChrome } from '../sheet';
import { JapaneseText } from './text';
import player from '@/modules/listening-lab/listening.module.css';
import './jlpt.css';

type Props={stage:PublicStage;slug:string;attemptId:string;elapsed:number;answers:Record<string,string>;flags:string[];disabled:boolean;onChange:(id:string,value:string)=>void;onFlag:(id:string)=>void;version?:number;
 /** Sitting chrome drawn by the runner: mock title, section position, clock, save status and the stop button. */
 chrome:SheetChrome};

/** Text length as printed, without authored readings （かな） or target brackets 【】. */
const printed=(text:string)=>text.replace(/（[ぁ-ゖァ-ヺー]+）/g,'').replace(/[【】]/g,'').length;

/**
 * The JLPT timed page inside the shared list sitting (sheet.tsx, 2026-12-17): one 問題 page at a time (a reading text
 * with its questions, or a listening part), the list grouped by 問題 as the 解答用紙, and the ふりがな switch in the bar.
 * During Listening the page follows the part that is playing.
 */
export function JlptSection({stage,slug,attemptId,elapsed,answers,flags,disabled,onChange,onFlag,version=1,chrome}:Props){
 const listening=stage.kind==='listening';
 const pages:{ids:string[];groupId:string;passage?:string}[]=[];
 for(const group of stage.groups??[]){
  for(const q of stage.questions.filter(q=>q.groupId===group.id)){
   const prior=pages.at(-1);
   if(prior?.groupId===group.id&&(listening||Boolean(q.passage&&prior.passage===q.passage)))prior.ids.push(q.id);
   else pages.push({ids:[q.id],groupId:group.id,passage:q.passage});
  }
 }
 const position=listening?listeningPosition(slug,elapsed,version):null;
 const livePart=position&&!position.ended?position.part:null;
 // A page reloaded during the recording opens on the part that is playing, not on 問題1.
 const [selected,setSelected]=useState(livePart?livePart-1:0),[followed,setFollowed]=useState(livePart),[readings,setReadings]=useState(true);
 if(livePart!==followed){setFollowed(livePart);if(livePart)setSelected(livePart-1);}
 const page=pages[Math.min(selected,pages.length-1)];
 const groupIndex=Math.max(0,stage.groups?.findIndex(g=>g.id===page?.groupId)??0);
 const group=stage.groups?.[groupIndex];
 const questions=stage.questions.filter(q=>page?.ids.includes(q.id));
 const [focused,setFocused]=useState('');
 const active=questions.find(q=>q.id===focused)??questions[0];
 const go=(at:number,target?:string)=>{
  if(at<0||at>=pages.length)return;
  setSelected(at);
  if(target)setFocused(target);
  requestAnimationFrame(()=>{
   const item=target&&pages[at].ids.length>1?document.getElementById('jlpt-q-'+target):null;
   if(item){item.scrollIntoView({block:'center'});item.focus({preventScroll:true});}
   else document.getElementById('jlpt-page-heading')?.focus();
  });
 };
 useQuestionShortcuts({onPrevious:()=>go(selected-1),onNext:()=>go(selected+1),onFlag:()=>{if(active)onFlag(active.id);},onOption:at=>{const value=active?.options?.[at];if(value&&!disabled)onChange(active.id,value);}});
 const furigana=<button type="button" className="jlpt-furigana" aria-pressed={readings} onClick={()=>setReadings(!readings)}>ふりがな {readings?'✓':'—'}</button>;
 const groups=(stage.groups??[]).map((g,gi)=>({id:g.id,title:`問題${gi+1} · ${g.title}${livePart===gi+1?' ▶':''}`,items:stage.questions.filter(q=>q.groupId===g.id).map(q=>({id:q.id,label:q.number??'',state:answers[q.id]?.trim()?'answered' as const:undefined,flagged:flags.includes(q.id)}))}));
 const items=<div className="jlpt-items">{questions.map(q=>{
  // Two columns when the longest option fits in half the width, otherwise one per row (three-way choices: up to three).
  const longest=Math.max(1,...(q.options??[]).map((option,i)=>printed(listening&&option===String(i+1)?'音声の選択肢 '+option:option)));
  const layout={['--jlpt-min' as string]:`calc(${longest}em + 80px)`,['--jlpt-share' as string]:q.options?.length===3?'33.33%':'50%'};
  return <article className="jlpt-item" id={'jlpt-q-'+q.id} key={q.id} tabIndex={-1} onFocus={()=>setFocused(q.id)}>
   <header><strong>{q.number}</strong><button type="button" disabled={disabled} aria-pressed={flags.includes(q.id)} aria-label={q.number+' дараа харах'} onClick={()=>onFlag(q.id)}>{flags.includes(q.id)?'⚑ Тэмдэглэсэн':'⚐ Дараа харах'}</button></header>
   <p><JapaneseText text={q.prompt} readings={readings}/></p>
   <fieldset className="jlpt-options" style={layout} disabled={disabled}><legend className="sr-only">{q.number} хариулт</legend>{q.options?.map((option,i)=><label key={option} data-selected={answers[q.id]===option?'':undefined}><input type="radio" name={q.id} checked={answers[q.id]===option} onChange={()=>onChange(q.id,option)}/><span className="jlpt-option-number">{i+1}</span><JapaneseText text={option===String(i+1)&&listening?'音声の選択肢 '+option:option} readings={readings}/></label>)}</fieldset>
  </article>;
 })}</div>;
 return <SheetSitting chrome={chrome} heading={stage.title} groups={groups} current={active?.id} toggles={furigana} label={<span lang="ja">解答用紙</span>}
  onJump={id=>go(pages.findIndex(p=>p.ids.includes(id)),id)}>
  <section className="jlpt-work" aria-label="JLPT даалгавар">
   {listening?<div className={`${player.root} ${player.mock}`}><LockedListeningPlayer attemptId={attemptId} slug={slug} elapsed={elapsed} version={version}/></div>:null}
   <div className="jlpt-group-head">
    <p className="eyebrow"><span lang="ja">問題{groupIndex+1}</span>{livePart===groupIndex+1?' · Тоглож байна':''}</p>
    <h2 id="jlpt-page-heading" tabIndex={-1}>{group?.title}</h2>
    {group?.instructions?<p><JapaneseText text={group.instructions} readings={readings}/></p>:null}
   </div>
   <div className="jlpt-page">
    {page?.passage?<PassageCard label="読解 · ЭХ ТЕКСТ"><aside className="jlpt-passage" aria-label="Унших эх"><JapaneseText text={page.passage} readings={readings}/></aside></PassageCard>:null}
    {items}
   </div>
  </section>
 </SheetSitting>;
}
