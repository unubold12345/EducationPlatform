// The ten recorded IELTS Listening tests (4 parts each) of the Workshop Listening Lab; see drills.ts for the format and
// helpers. ./tests/NN.json is Lab Test NN: the owner's offline pack test it came from, and per part the title, the
// recording's cut and hash, the transcript lines with times and the question groups with keys and evidence
// (scripts/build/build-listening-lab.mjs cuts the audio, drafts and checks them). Imported by the server page, the audio route
// and the unit tests, never by the browser code, so a locked test's questions, answers and transcript stay on the server
// (owner 2026-11-23: only Test 1 free).
import t01 from "./tests/01.json" with {type:"json"};
import t02 from "./tests/02.json" with {type:"json"};
import t03 from "./tests/03.json" with {type:"json"};
import t04 from "./tests/04.json" with {type:"json"};
import t05 from "./tests/05.json" with {type:"json"};
import t06 from "./tests/06.json" with {type:"json"};
import t07 from "./tests/07.json" with {type:"json"};
import t08 from "./tests/08.json" with {type:"json"};
import t09 from "./tests/09.json" with {type:"json"};
import t10 from "./tests/10.json" with {type:"json"};
import type {ListeningDrill,ListeningLine,QuestionGroup} from "./drills.ts";

type StoredPart={part:1|2|3|4;title:string;skill:string;intro:string;audio:{from:number;seconds:number;sha256:string};lines:ListeningLine[];groups:QuestionGroup[]};
export type StoredListeningTest={test:number;source:string;parts:StoredPart[]};
export const listeningTests=[t01,t02,t03,t04,t05,t06,t07,t08,t09,t10] as unknown as StoredListeningTest[];

export const listeningDrills:ListeningDrill[]=listeningTests.flatMap(test=>test.parts.map(part=>({
 id:`test-${test.test}-part-${part.part}`,test:test.test,part:part.part,title:part.title,intro:part.intro,skill:part.skill,
 duration:part.audio.seconds,lines:part.lines,groups:part.groups,
})));

export function findListeningDrill(id:string){return listeningDrills.find(d=>d.id===id);}
