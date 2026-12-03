import "server-only";
import { getDb } from "@/lib/db";
import { findExam } from "@/modules/exams/definitions";
import { guidedTasks } from "@/modules/workshops/guided";
import type { ExamDefinition } from "@/modules/exams/types";
import { validateContentShape } from "./validation";
export function sourceContent(key:string) { return findExam(key)??guidedTasks.find(task=>task.slug===key); }
export async function publishedRecord(key:string) {return getDb().publishedContent.findFirst({where:{key},orderBy:{version:"desc"}});}
/** Stale-override policy (2026-12-03): a published revision is served only while it still fits the deployed paper
 * (same IDs, kinds, timing, figures and recordings: validateContentShape). When a deploy changes those, the deployed
 * source is served, the admin content page says so and lists the corrections to carry over, and the next question fix
 * starts from the deployed source. Sittings already started keep their own snapshot either way. */
export function fitsSource(key:string,body:unknown) {const base=sourceContent(key);return !!base&&validateContentShape(base,body);}
async function liveRecord(key:string) {const record=await publishedRecord(key);return record&&fitsSource(key,record.body)?record:null;}
export async function getExam(key:string):Promise<ExamDefinition|undefined> {
  const base=findExam(key);if(!base)return;
  const record=await liveRecord(key);return record?{...record.body as unknown as ExamDefinition,version:record.version}:base;
}
export async function getWorkshop(key:string) {
  const base=guidedTasks.find(task=>task.slug===key);if(!base)return;
  const record=await liveRecord(key);return record?record.body as unknown as typeof base:base;
}
