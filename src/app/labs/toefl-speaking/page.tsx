import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {getSession} from "@/lib/session";
import {speakingLabEnabled} from "@/lib/local-pilot";
import {ToeflSpeaking} from "@/modules/toefl-speaking/client";
import {hasExamWorkshop} from "@/modules/subscriptions/mock-access";
import {WorkshopLocked} from "@/components/workshop-locked";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:"TOEFL Speaking · Workshop",robots:{index:false,follow:false}};

// Workshop → TOEFL → Ярих (owner request 2026-11-19): Listen and Repeat and Take an Interview on the Speaking Lab's
// voices, microphone and transcription; same switch and report price as the IELTS Speaking Lab. Since 2026-11-23 (owner:
// "speaking and writing are free, fix it") only a plan that opens the TOEFL Workshop gets the page; the report API checks again.
export default async function ToeflSpeakingPage(){
 if(!speakingLabEnabled())notFound();
 const session=await getSession();
 if(!session||!await hasExamWorkshop(session.user.id,"toefl"))return <WorkshopLocked exam="toefl" title="TOEFL ярих дадлага" path="/labs/toefl-speaking" signedIn={!!session}/>;
 return <ToeflSpeaking signedIn/>;
}
