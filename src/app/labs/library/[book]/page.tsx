import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { readingLabEnabled } from "@/lib/local-pilot";
import { getSession } from "@/lib/session";
import { bookHighlights, findShelfBook } from "@/modules/reading-lab/books-service";
import { BOOK_SLUG, LIBRARY_PATH } from "@/modules/reading-lab/books";
import { BookView, proPlanNames } from "@/modules/reading-lab/library-view";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ book: string }> };

async function find(slug: string) {
  const session = await getSession();
  return session && BOOK_SLUG.test(slug) ? findShelfBook(session.user.id, slug) : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = readingLabEnabled() ? await find((await params).book) : null;
  return { title: found ? `${found.book.title} · Номын сан` : "Номын сан", robots: { index: false, follow: false } };
}

// Workshop → Номын сан → a book (2026-11-23): /labs/library/<book>, the book's own page with its contents. Only the
// student's own books have an address; another address is not found. With Pro it lists the book's highlights (2026-11-28).
export default async function LibraryBookPage({ params }: Props) {
  if (!readingLabEnabled()) notFound();
  const session = await getSession();
  if (!session) redirect(LIBRARY_PATH);
  const found = await find((await params).book);
  if (!found) notFound();
  const highlights = found.shelf.pro ? await bookHighlights(session.user.id, found.book.id) : [];
  return <BookView shelf={found.shelf} book={found.book} marks={found.marks} highlights={highlights} proPlans={proPlanNames()} />;
}
