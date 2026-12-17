import type { Metadata } from "next";
import { requireUser } from "@/lib/session";
import { vocabularyBank } from "@/modules/vocabulary/service";
import { listInbox } from "@/modules/vocabulary/inbox-service";
import { Vocabulary } from "@/modules/vocabulary/client";

export const metadata: Metadata = { title: "Үгсийн сан" };

export default async function VocabularyPage() {
  const user = await requireUser("/workspace/vocabulary");
  const [{ words, decks, space, now }, inbox] = await Promise.all([vocabularyBank(user.id), listInbox(user.id)]);
  return <Vocabulary userId={user.id} initialWords={words} initialDecks={decks} initialInbox={inbox} space={space} now={now} />;
}
