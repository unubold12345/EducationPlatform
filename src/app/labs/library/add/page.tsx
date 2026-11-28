import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { readingLabEnabled } from "@/lib/local-pilot";
import { getSession } from "@/lib/session";
import { bookShelf } from "@/modules/reading-lab/books-service";
import { LIBRARY_PATH } from "@/modules/reading-lab/books";
import { AddBook } from "@/modules/reading-lab/library-client";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Ном нэмэх · Номын сан", robots: { index: false, follow: false } };

// Workshop → Номын сан → Ном нэмэх (2026-11-23): its own page, not a panel on the shelf. Pro only; the shelf explains the lock.
export default async function AddBookPage() {
  if (!readingLabEnabled()) notFound();
  const session = await getSession();
  if (!session) redirect(LIBRARY_PATH);
  const shelf = await bookShelf(session.user.id);
  if (!shelf.pro) redirect(LIBRARY_PATH);
  return <AddBook initial={shelf} />;
}
