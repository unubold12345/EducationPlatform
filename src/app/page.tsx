import "./home-lexlab.css";
import "./home-sheet.css";
import type { Metadata } from "next";
import { HomeSheet } from "@/components/home-sheet";
import { pageMetadata } from "@/lib/seo";

// The homepage displays the same current plan prices as Workspace checkout.
export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata { return pageMetadata("/"); }

export default function HomePage() {
  return <HomeSheet />;
}
