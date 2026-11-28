import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { readingLabEnabled } from "@/lib/local-pilot";
import { getSession } from "@/lib/session";
import { findShelfBook, partHighlights, partSummaries, readBookPart } from "@/modules/reading-lab/books-service";
import { BOOK_SLUG, LIBRARY_PATH, findPart, partLabel, readPartAddress } from "@/modules/reading-lab/books";
import { PartView, proPlanNames } from "@/modules/reading-lab/library-view";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ book: string; part: string }> };

async function find({ book, part }: { book: string; part: string }) {
  const session = await getSession();
  const n = readPartAddress(part);
  if (!session || !BOOK_SLUG.test(book) || n === null) return null;
  const found = await findShelfBook(session.user.id, book);
  const located = found ? findPart(found.book.chapters, n) : null;
  return found && located ? { ...found, userId: session.user.id, n, label: partLabel(located.chapter, located.part) } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = readingLabEnabled() ? await find(await params) : null;
  return { title: found ? `${found.label} · ${found.book.title}` : "Номын сан", robots: { index: false, follow: false } };
}

// Workshop → Номын сан → a book → one part (2026-11-23): /labs/library/<book>/<n>, n counting from 1. The text is read
// on the server (Pro only; without Pro the page shows the lock and no text). No AI and no credits to read. The part's
// saved summaries (2026-11-26) and highlights (2026-11-28) are shown with it, free; writing a summary, or asking about a
// passage, costs credits.
export default async function LibraryPartPage({ params }: Props) {
  if (!readingLabEnabled()) notFound();
  if (!await getSession()) redirect(LIBRARY_PATH);
  const found = await find(await params);
  if (!found) notFound();
  const [text, summaries, highlights] = found.shelf.pro
    ? await Promise.all([
      readBookPart(found.userId, found.book.id, found.n).then(part => part.text), partSummaries(found.userId, found.book.id, found.n),
      partHighlights(found.userId, found.book.id, found.n),
    ])
    : [null, [], []];
  return <PartView shelf={found.shelf} book={found.book} marks={found.marks} n={found.n} text={text} summaries={summaries} highlights={highlights} proPlans={proPlanNames()} />;
}
