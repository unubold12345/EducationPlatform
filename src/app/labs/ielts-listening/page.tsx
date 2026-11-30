import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {listeningLabEnabled} from "@/lib/local-pilot";
import {ListeningLab} from "@/modules/listening-lab/client";
import {listeningDrills} from "@/modules/listening-lab/drill-data";
import {FREE_LISTENING_TEST,totalMarks} from "@/modules/listening-lab/drills";
import {getSession} from "@/lib/session";
import {labMocks} from "@/modules/exam-practice/lab-mocks";
import {hasExamWorkshop,workshopPlanNames} from "@/modules/subscriptions/mock-access";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:"Listening Lab · Workshop",robots:{index:false,follow:false}};
// Open during a timed mock (owner decision 2026-11-07): the tests are not any mock's and use no AI. Since 2026-11-30
// (owner request) they are ten recorded IELTS Listening tests from the owner's pack instead of five synthetic ones.
// Since 2026-11-19 (owner request) the IELTS mocks' listening is listed under them too; each opens in the lab mock page,
// which checks the mock's access and closes during a timed sitting like practice mode.
// Since 2026-11-23 (owner request) only Test 1 is free: Tests 2–10 need a plan that opens the IELTS Workshop. The page
// sends the browser only the tests the student may open; the others go by title only.
export default async function ListeningLabPage(){
 if(!listeningLabEnabled())notFound();
 const session=await getSession();
 const [open,mocks]=await Promise.all([session?hasExamWorkshop(session.user.id,"ielts"):false,labMocks(session?.user.id,"ielts","listening")]);
 const drills=listeningDrills.filter(drill=>open||drill.test===FREE_LISTENING_TEST);
 const locked=listeningDrills.filter(drill=>!drills.includes(drill)).map(drill=>({id:drill.id,test:drill.test,part:drill.part,title:drill.title,skill:drill.skill,marks:totalMarks(drill)}));
 const tests=[...new Set(locked.map(drill=>drill.test))],plans=workshopPlanNames("ielts");
 return <ListeningLab drills={drills} locked={locked} mocks={mocks}
  lockedHref={session?"/workspace/plans?exam=ielts":"/login?next="+encodeURIComponent("/labs/ielts-listening")}
  lockedNote={`Test ${tests[0]}–${tests.at(-1)} ${plans} багцад нээгдэнэ.${session?"":" Багцтай бол нэвтэрнэ үү."}`}/>;
}
