import { redirect } from "next/navigation";
import { findHandbookTopic } from "@/modules/english-grammar/handbook";

export const dynamic = "force-dynamic";

// The TOEFL grammar lessons became the English grammar handbook (owner request 2026-11-21); old links open it with the TOEFL
// filter, on the same topic when its id still exists.
export default async function ToeflGrammarPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const topic = findHandbookTopic((await searchParams).topic)?.topic.id;
  redirect("/labs/grammar?" + (topic ? "topic=" + topic + "&" : "") + "exam=toefl");
}
