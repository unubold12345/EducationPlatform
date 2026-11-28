import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { readingLabEnabled } from "@/lib/local-pilot";
import { getSession } from "@/lib/session";
import { findShelfBook } from "@/modules/reading-lab/books-service";
import { findBookPractice } from "@/modules/reading-lab/service";
import { BOOK_SLUG, LIBRARY_PATH, findPart, partHref, partLabel, readPartAddress } from "@/modules/reading-lab/books";
import { LibraryPractice } from "@/modules/reading-lab/library-client";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Дасгал · Номын сан", robots: { index: false, follow: false } };
type Props = { params: Promise<{ book: string; part: string }> };

// Workshop → Номын сан → a book → a part → its practice (2026-11-23): the Reading Lab runner on a page of its own; its
// back button returns to the part. A part without a practice, or a locked library, goes back to the part's page.
export default async function LibraryPracticePage({ params }: Props) {
  if (!readingLabEnabled()) notFound();
  const session = await getSession();
  if (!session) redirect(LIBRARY_PATH);
  const { book: slug, part } = await params;
  const n = readPartAddress(part);
  if (!BOOK_SLUG.test(slug) || n === null) notFound();
  const found = await findShelfBook(session.user.id, slug);
  const located = found ? findPart(found.book.chapters, n) : null;
  if (!found || !located) notFound();
  const practice = found.shelf.pro ? await findBookPractice(session.user.id, found.book.id, n) : null;
  if (!practice) redirect(partHref(slug, n));
  return <LibraryPractice initial={practice} back={{ href: partHref(slug, n), label: partLabel(located.chapter, located.part) }} />;
}
