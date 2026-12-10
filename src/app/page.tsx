import "./home-2026.css";
import type { Metadata } from "next";
import { HomeNext } from "@/components/home-2026";
import { pageMetadata } from "@/lib/seo";

// The homepage displays the same current plan prices as Workspace checkout.
export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata { return pageMetadata("/"); }

export default function HomePage() {
  // The 2026-12-10 homepage; the previous one is <HomeSheet /> from "@/components/home-sheet" (restore script in
  // artifacts/design-backups/design-backup-2026-12-10-dark-2026).
  return <HomeNext />;
}
