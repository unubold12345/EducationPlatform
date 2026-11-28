import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {getSession} from "@/lib/session";
import {writingLabEnabled} from "@/lib/local-pilot";
import {WritingStudio} from "@/modules/writing-lab/client";
import {expertLibrary} from "@/modules/writing-lab/expert-service";
import {hasExamWorkshop} from "@/modules/subscriptions/mock-access";
import {WorkshopLocked} from "@/components/workshop-locked";
// The TOEFL task card and Build a Sentence boxes are the TOEFL mocks' own views and styles.
import "@/modules/exams/toefl/toefl.css";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:"TOEFL Essay Studio · Workshop",robots:{index:false,follow:false}};

// Workshop → TOEFL → Бичих (owner request 2026-11-19): the IELTS Essay Studio with the TOEFL iBT writing tasks (Build a
// Sentence, Write an Email, Academic Discussion) and the ETS 0-5 scale. Same switch, checks, prices and Claude quota.
// Since 2026-11-23 (owner) only a plan that opens the TOEFL Workshop gets the studio; its APIs check TOEFL tasks again.
export default async function ToeflWritingPage(){
 if(!writingLabEnabled())notFound();
 const session=await getSession();
 if(!session||!await hasExamWorkshop(session.user.id,"toefl"))return <WorkshopLocked exam="toefl" title="TOEFL бичих студи" path="/labs/toefl-writing" signedIn={!!session}/>;
 const expert=await expertLibrary(session.user.id,"toefl");
 return <WritingStudio exam="toefl" signedIn expert={expert}/>;
}
