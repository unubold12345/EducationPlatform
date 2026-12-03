'use client';
import { QuestionPlayer } from '@/modules/exam-practice/listening-view';
import { audioPath, hskQuestionAudio } from '../audio-files';
import './hsk.css';
/** Practice mode: the part's track, cut to this item (its number and both readings), in the same player as IELTS practice. */
export function HskPracticeAudio({slug,questionId,part,revision=1}:{slug:string;questionId:string;part:number;revision?:number}){
 const range=hskQuestionAudio(slug,questionId,revision);
 return <QuestionPlayer className="hsk-practice-audio" src={`/api/exam-practice/${slug}${audioPath(slug,revision)}?part=${part}`} start={range?.start} end={range?.end} label="Хятад сонсох дадлага"/>;
}
