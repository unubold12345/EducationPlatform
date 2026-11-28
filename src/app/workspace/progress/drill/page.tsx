import { redirect } from "next/navigation";
import { SAT_DOMAINS } from "@/modules/pro-perks/service";

export const dynamic = "force-dynamic";

// The SAT skill drill moved into the Workshop with «Ахиц ба таамаг» (owner request 2026-11-23); old links keep their skill.
export default async function OldSatDrillPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const requested = (await searchParams).type, domain = SAT_DOMAINS.find(item => item === requested);
  redirect("/labs/progress/drill" + (domain ? "?type=" + encodeURIComponent(domain) : ""));
}
