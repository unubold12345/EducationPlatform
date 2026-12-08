import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {getSession} from "@/lib/session";
import {writingLabEnabled} from "@/lib/local-pilot";
import {WritingStudio} from "@/modules/writing-lab/client";
import {expertLibrary} from "@/modules/writing-lab/expert-service";
import {hasExamWorkshop} from "@/modules/subscriptions/mock-access";
import {BUILD_SETS} from "@/modules/writing-lab/build-sets";
import {WorkshopLocked} from "@/components/workshop-locked";
// The TOEFL task card and Build a Sentence boxes are the TOEFL mocks' own views and styles.
import "@/modules/exams/toefl/toefl.css";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:"TOEFL Essay Studio · Workshop",robots:{index:false,follow:false}};

// Workshop → TOEFL → Бичих (owner request 2026-11-19): the IELTS Essay Studio with the TOEFL iBT writing tasks (Build a
// Sentence, Write an Email, Academic Discussion) and the ETS 0-5 scale. Same switch, checks, prices and Claude quota.
// Since 2026-12-04 (owner; plan-only since 2026-11-23) every signed-in account gets Write an Email and Academic Discussion,
// paid with AI credits like the IELTS studio. Build a Sentence (no AI) and the expert review stay with a plan that opens the
// TOEFL Workshop: its sets are sent only then, and the expert route checks the plan again. Free writing on the student's own
// topic (owner 2026-12-08, like the IELTS tab) is open like Email and Discussion.
export default async function ToeflWritingPage(){
 if(!writingLabEnabled())notFound();
 const session=await getSession();
 if(!session)return <WorkshopLocked exam="toefl" title="TOEFL бичих студи" path="/labs/toefl-writing" signedIn={false}/>;
 const [plan,expert]=await Promise.all([hasExamWorkshop(session.user.id,"toefl"),expertLibrary(session.user.id,"toefl")]);
 return <WritingStudio exam="toefl" signedIn expert={expert} build={plan?BUILD_SETS:null}/>;
}
