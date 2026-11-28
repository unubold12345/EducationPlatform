import { redirect } from "next/navigation";
import { findTrack } from "@/modules/pro-perks/scores";

export const dynamic = "force-dynamic";

// «Ахиц ба таамаг» moved into the Workshop (owner request 2026-11-23); old links open it there on the same exam.
export default async function OldProgressPage({ searchParams }: { searchParams: Promise<{ exam?: string }> }) {
  const track = findTrack((await searchParams).exam ?? "")?.id;
  redirect("/labs/progress" + (track ? "?exam=" + track : ""));
}
