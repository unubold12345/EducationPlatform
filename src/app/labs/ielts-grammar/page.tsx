import { redirect } from "next/navigation";
import { findHandbookTopic } from "@/modules/english-grammar/handbook";

export const dynamic = "force-dynamic";

// The IELTS grammar lessons became the English grammar handbook (owner request 2026-11-21); old links open it with the IELTS
// filter, on the same topic when its id still exists.
export default async function IeltsGrammarPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const topic = findHandbookTopic((await searchParams).topic)?.topic.id;
  redirect("/labs/grammar?" + (topic ? "topic=" + topic + "&" : "") + "exam=ielts");
}
