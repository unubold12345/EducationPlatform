import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { readingLabEnabled } from "@/lib/local-pilot";
import { getSession } from "@/lib/session";
import { bookLibrary } from "@/modules/reading-lab/books-service";
import { ShelfView, proPlanNames } from "@/modules/reading-lab/library-view";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Номын сан · Workshop", robots: { index: false, follow: false } };

// Workshop → IELTS / TOEFL / SAT → Номын сан (owner requests 2026-11-23): a Pro student's own books. It began in the Reading
// Lab, was briefly a Workspace tab and is now a Workshop page with a page per book (/labs/library/<book>), per part and per
// practice. Open to every Pro plan (by tier, so a later JLPT, HSK or TOPIK Pro has it too); the API routes check Pro again.
// Guests and students without Pro see what it is and which plans open it. Follows the Reading Lab's pilot switch.
export default async function LibraryPage() {
  if (!readingLabEnabled()) notFound();
  const session = await getSession();
  if (!session) return <ShelfView shelf={null} marks={[]} proPlans={proPlanNames()} />;
  const { shelf, marks } = await bookLibrary(session.user.id);
  return <ShelfView shelf={shelf} marks={marks} proPlans={proPlanNames()} />;
}
