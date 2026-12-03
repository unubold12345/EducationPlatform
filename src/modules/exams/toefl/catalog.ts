import data from './catalog.json' with { type: 'json' };
import timelineData from './timeline.json' with { type: 'json' };
import legacyData from './timeline-legacy.json' with { type: 'json' };
/** Client-safe TOEFL iBT catalogue written by scripts/build/build-toefl-mocks.mjs (no answers, scripts or model answers). */
export type ToeflMock = {slug:string;number:number;title:string;theme:string;questions:{reading:number;listening:number;writing:number;speaking:number};minutes:{lower:number;higher:number}};
export const toeflMocks = data as ToeflMock[];
export const toeflSlugs = () => toeflMocks.map(mock=>mock.slug);
export const isToeflSlug = (slug:string) => toeflMocks.some(mock=>mock.slug===slug);
/** One recording in a listening module: when it starts (stage seconds), how long it plays and when its questions lock.
 * `file` names an older recording in assets/toefl-audio-legacy (only in the schedules of earlier releases). */
export type ToeflClip = {clip:string;start:number;seconds:number;windowEnd:number;questions:string[];file?:string};
type SpeakingEntry = {clip:string;seconds:number;answer?:number;file?:string;stage?:number};
type FormTimeline = {l1:ToeflClip[];'l2-lower':ToeflClip[];'l2-higher':ToeflClip[];speaking:Record<string,SpeakingEntry>};
type ListeningPart = 'l1'|'l2-lower'|'l2-higher';
const timelines = timelineData as Record<string,FormTimeline>;
/** Schedules of earlier releases (scripts/maintenance/toefl-legacy-audio.py, review finding 04, 2026-12-03): a sitting
 * started before a re-recording keeps the clips and windows it was built with. Only the parts that changed are listed. */
const legacy = legacyData as Record<string,{revision:string;parts:Partial<Record<ListeningPart,ToeflClip[]>>&{speaking?:Record<string,SpeakingEntry>}}[]>;
/** A listening question as the stage carries it: its id and, in a sitting or practice form, the window it was built with. */
export type ToeflItem = string|{id:string;window?:{start:number;end:number}};
const idOf = (item:ToeflItem)=>typeof item==='string'?item:item.id;
/** Whether every question that carries a window opens and locks where these clips do. */
const fits = (clips:ToeflClip[],items:ToeflItem[]) => items.every(item=>typeof item==='string'||!item.window||clips.some(entry=>entry.questions.includes(item.id)&&Math.abs(entry.start-item.window!.start)<0.001&&Math.abs(entry.windowEnd-item.window!.end)<0.001));
/** The clips of a listening stage on the route its questions belong to (`toefl01-l2u-…` is the Upper route). Questions
 * with windows (a sitting's snapshot) get the schedule those windows were built with: the current one, or an earlier
 * release's if the form was re-recorded since. */
export function toeflListening(slug:string,stageId:string,questions:ToeflItem[]):ToeflClip[] {
  const form=Object.hasOwn(timelines,slug)?timelines[slug]:undefined;
  if(!form)return [];
  const part:ListeningPart|undefined=stageId==='toefl-l1'?'l1':stageId==='toefl-l2'?(questions.some(item=>/-l2u-/.test(idOf(item)))?'l2-higher':'l2-lower'):undefined;
  if(!part)return [];
  if(fits(form[part],questions))return form[part];
  for(const older of Object.hasOwn(legacy,slug)?legacy[slug]:[]){const clips=older.parts[part];if(clips&&fits(clips,questions))return clips;}
  return form[part];
}
/** The clip a speaking or introduction stage plays first, its length and the answer time after the beep. With the stage's
 * length from a sitting, an earlier release's entry whose stage length differs is used where the form was re-recorded. */
export function toeflSpeaking(slug:string,stageId:string,stageSeconds?:number) {
  const form=Object.hasOwn(timelines,slug)?timelines[slug]:undefined;
  if(!form||!Object.hasOwn(form.speaking,stageId))return undefined;
  if(stageSeconds!==undefined)for(const older of Object.hasOwn(legacy,slug)?legacy[slug]:[]){const entry=older.parts.speaking?.[stageId];if(entry&&entry.stage===stageSeconds)return entry;}
  return form.speaking[stageId];
}
/** Every clip id a form may play, for the audio allowlist. */
export function toeflClips(slug:string):string[] {
  const form=Object.hasOwn(timelines,slug)?timelines[slug]:undefined;
  if(!form)return [];
  return [...form.l1,...form['l2-lower'],...form['l2-higher']].map(entry=>entry.clip).concat(Object.values(form.speaking).map(entry=>entry.clip));
}
/** Which clip may play `elapsed` seconds into a stage, and its recording: the listening clip whose time (1 s early, 5 s late)
 * holds it, or a speaking stage's clip in its first seconds. */
export function toeflPlayingEntry(slug:string,stageId:string,questions:ToeflItem[],elapsed:number,stageSeconds?:number):{clip:string;file?:string}|undefined {
  const speaking=toeflSpeaking(slug,stageId,stageSeconds);
  if(speaking)return elapsed>=-1&&elapsed<=speaking.seconds+5?speaking:undefined;
  return toeflListening(slug,stageId,questions).find(entry=>elapsed>=entry.start-1&&elapsed<=entry.start+entry.seconds+5);
}
export const toeflPlayingClip=(slug:string,stageId:string,questions:ToeflItem[],elapsed:number,stageSeconds?:number)=>toeflPlayingEntry(slug,stageId,questions,elapsed,stageSeconds)?.clip;
/** The recording a sitting's snapshot plays for `clip`: an earlier release's file where the snapshot's windows or stage
 * length belong to it, else the current one. `stages` are the snapshot definition's stages; undefined if no stage plays it. */
export function toeflSnapshotFile(slug:string,stages:{id:string;seconds:number;questions:ToeflItem[];variants?:Record<string,ToeflItem[]>}[],clip:string):string|undefined {
  for(const stage of stages){
    const speaking=toeflSpeaking(slug,stage.id,stage.seconds);
    if(speaking?.clip===clip)return speaking.file??`${slug}-${clip}.mp3`;
    for(const questions of [stage.questions,...Object.values(stage.variants??{})]){
      if(!questions.length)continue;
      const entry=toeflListening(slug,stage.id,questions).find(item=>item.clip===clip);
      if(entry)return entry.file??`${slug}-${clip}.mp3`;
    }
  }
  return undefined;
}
