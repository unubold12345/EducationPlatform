// Trusted local test fixture, never imported by the application or exposed as an API.
import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";
import { stageFor } from "../src/modules/exams/engine.ts";
const target=new URL(process.env.DATABASE_URL);
if(target.hostname!=="127.0.0.1"||target.port!=="51214"||target.pathname!=="/template1")throw Error("Unexpected test database");
const db=new PrismaClient({adapter:new PrismaPg({connectionString:process.env.DATABASE_URL,max:1,idleTimeoutMillis:1000})});
try{
 const [action,id,offset]=process.argv.slice(2);
 // PGlite serves one client at a time; a read that meets a dropped connection is retried (it changes nothing).
 let row;
 for(let attempt=1;;attempt++){
  try{row=await db.mockAttempt.findUniqueOrThrow({where:{id},include:{user:{select:{email:true}}}});break;}
  catch(error){if(attempt>=6||error?.code!=="P1017")throw error;await new Promise(resolve=>setTimeout(resolve,1500));}
 }
 if(!row.user.email.startsWith("qa-exam-")||!row.user.email.endsWith("@example.invalid"))throw Error("Fixture can only access its disposable QA attempts");
 const state=row.state;
 if(action==="answers"){
  const stage=stageFor(state);
  console.log(JSON.stringify({stageId:stage?.id,responses:Object.fromEntries((stage?.questions??[]).map(q=>[q.id,(q.letters?q.answers[q.letters.at]:q.answers[0])??"Practice response for human review."]))}));
 }else if(action==="deadline"){
  if(state.finishedAt)throw Error("Attempt is complete");
  const milliseconds=Number(offset??"-1");if(!Number.isFinite(milliseconds)||milliseconds>10000||milliseconds< -10000)throw Error("Invalid fixture offset");
  const end=Date.now()+milliseconds;
  state.deadline=new Date(end).toISOString();state.stageStartedAt=new Date(end-stageFor(state).seconds*1000).toISOString();
  await db.mockAttempt.update({where:{id},data:{state,revision:{increment:1}}});console.log(JSON.stringify({adjusted:true}));
 }else if(action==="elapsed"){
  // Puts the current stage `offset` milliseconds in (a Listening clip that starts minutes into the module).
  if(state.finishedAt)throw Error("Attempt is complete");
  const length=(Date.parse(state.deadline)-Date.parse(state.stageStartedAt)),milliseconds=Number(offset);
  if(!Number.isFinite(milliseconds)||milliseconds<0||milliseconds>length-10000)throw Error("Invalid fixture offset");
  const start=Date.now()-milliseconds;
  state.stageStartedAt=new Date(start).toISOString();state.deadline=new Date(start+length).toISOString();
  await db.mockAttempt.update({where:{id},data:{state,revision:{increment:1}}});console.log(JSON.stringify({adjusted:true}));
 }else if(action==="abandoned"){
  // The sitting was left three days ago and never opened again: every stage's time has run out and nothing has read it.
  if(state.finishedAt)throw Error("Attempt is complete");
  const days=3*86400000;
  state.stageStartedAt=new Date(Date.parse(state.stageStartedAt)-days).toISOString();state.deadline=new Date(Date.parse(state.deadline)-days).toISOString();
  await db.mockAttempt.update({where:{id},data:{state,revision:{increment:1}}});console.log(JSON.stringify({adjusted:true}));
 }else if(action==="audio-revision"){
  if(!state.finishedAt||state.definition.program!=="ielts")throw Error("Only completed disposable IELTS attempts");
  const revision=Number(offset);if(![0,1,2].includes(revision))throw Error("Invalid audio revision");
  if(revision===0)delete state.definition.audioRevision;else state.definition.audioRevision=revision;
  await db.mockAttempt.update({where:{id},data:{state,revision:{increment:1}}});console.log(JSON.stringify({adjusted:true}));
 }else throw Error("Unknown fixture action");
}finally{await db.$disconnect();}
