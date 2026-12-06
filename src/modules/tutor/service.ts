import "server-only";
import { randomUUID } from "node:crypto";
import { getDb } from "@/lib/db";
import { ApiError } from "@/lib/api";
import { aiRefusal } from "@/lib/ai-refusal";
import { ownMock } from "@/modules/exams/service";
import { activeTimedSitting } from "@/modules/exams/active-sitting";
import type { ExamState } from "@/modules/exams/types";
import { validTutorInput, tutorDay, type TutorInput, type TutorContext } from "./contracts";
import { tutorContext } from "./context";
import { deepseekTutor } from "./provider";
import { chargeCredits } from "@/modules/credits/service";

async function ensureNoTimedExam(userId:string) {
  if(await activeTimedSitting(userId))throw new ApiError(403,"Хугацаатай шалгалт нээлттэй байна. Шалгалтаа дуусгасны дараа AI багшийг ашиглана уу.");
}

async function contextFor(input: TutorInput,userId: string):Promise<TutorContext> {
  const target=input.target;
  const row=await ownMock(target.attemptId,userId),state=row.state as unknown as ExamState;
  if(row.status!=="SUBMITTED"||!state.finishedAt)throw new ApiError(403,"AI тусламжийг шалгалт дууссаны дараа ашиглана уу.");
  const context=tutorContext(state,target.questionId);
  if(!context)throw new ApiError(404,"Математикийн бодлого олдсонгүй.");
  return context;
}
export async function tutorReply(userId:string,body:unknown) {
  if(!validTutorInput(body))throw new ApiError(400,"AI хүсэлтийн бүтэц буруу байна.");
  const db=getDb(),now=Date.now();
  await ensureNoTimedExam(userId);
  const context=await contextFor(body,userId);
  // Hints never carry the key, even after a prior review.
  if(body.action==="hint"){delete context.answer;delete context.explanation;}
  if(!process.env.DEEPSEEK_API_KEY?.trim())throw new ApiError(503,"AI багш одоогоор холбогдоогүй байна.");
  const key=`education-tutor:${userId}:${tutorDay(now)}`;
  // Credits are held first and refunded if the daily budget, the provider or the exam check fails.
  return chargeCredits(userId,"math-tutor",async meter=>{
    await db.rateLimit.upsert({where:{key},create:{id:randomUUID(),key,count:0,lastRequest:BigInt(0)},update:{}});
    // Database CAS enforces a daily budget and one in-flight request across workers.
    const reserved=await db.rateLimit.updateMany({where:{key,count:{lt:30},lastRequest:{lte:BigInt(now)}},data:{count:{increment:1},lastRequest:BigInt(now+90000)}});
    if(!reserved.count)throw new ApiError(429,aiRefusal((await db.rateLimit.findUnique({where:{key},select:{count:true}}))?.count??0,30));
    try {
      const message=await deepseekTutor(body,context,meter);
      // Another tab may start an exam while a provider response is in flight.
      await ensureNoTimedExam(userId);
      return {message,provider:"DeepSeek"};
    }
    finally {await db.rateLimit.update({where:{key},data:{lastRequest:BigInt(Date.now()+3000)}});}
  },{images:body.images?.length??0});
}

