/**
 * Search setup: which pages search engines may list, and what they are told about them (owner request 2026-12-06).
 *
 * The site is a test pilot, so the root layout marks every page `noindex`. Nothing here changes that until the owner
 * sets `SITE_INDEXABLE=true` on the host; then the public pages listed below opt in one by one, robots.txt names the
 * sitemap and the sitemap lists them. Every other page (sign-in, Workspace, labs, admin) keeps the root `noindex`.
 */
import type { Metadata, MetadataRoute } from "next";
import { site } from "./site.ts";
import { programs } from "../modules/programs/catalog.ts";

type Env = Record<string, string | undefined>;

/** The site's public address (`SITE_URL`, else the sign-in address), as an origin without a trailing slash. */
export function siteUrl(env: Env = process.env): string | null {
  const raw = env.SITE_URL?.trim() || env.BETTER_AUTH_URL?.trim();
  if (!raw) return null;
  try { const url = new URL(raw); return url.protocol === "http:" || url.protocol === "https:" ? url.origin : null; } catch { return null; }
}

/** True only when the owner switched indexing on and the address is a real https one. */
export function indexable(env: Env = process.env) {
  return env.SITE_INDEXABLE === "true" && !!siteUrl(env)?.startsWith("https://");
}

export type PublicPage = { path: string; title?: string; description: string; priority: number };

/** The pages a guest can read without signing in; only these are ever made indexable. */
export function publicPages(): PublicPage[] {
  return [
    { path: "/", description: "SAT, IELTS, TOEFL, ЭЕШ, JLPT, HSK, TOPIK шалгалтын бүтэн mock, хугацаатай бэлтгэл, хариу бүрийн тайлбартай үр дүн. Үнэгүй mock-оор эхэлнэ үү.", priority: 1 },
    { path: "/programs", title: "Хөтөлбөрүүд", description: "SAT, IELTS, TOEFL, ЭЕШ, JLPT, HSK, TOPIK: шалгалт бүрийн бүтэн mock, хугацаатай бэлтгэл, тайлбартай үр дүн. Хөтөлбөрөө сонгоно уу.", priority: 0.8 },
    ...programs.map(program => ({ path: "/programs/" + program.slug, title: program.title, description: program.description, priority: 0.7 })),
  ];
}

/** Metadata for a page: its title and description always; the indexing opt-in, canonical address and share card only when indexing is on. */
export function pageMetadata(path: string, env: Env = process.env): Metadata {
  const page = publicPages().find(item => item.path === path);
  if (!page) return {};
  const base: Metadata = { ...(page.title ? { title: page.title } : {}), description: page.description };
  const origin = siteUrl(env);
  if (!indexable(env) || !origin) return base;
  const url = origin + page.path;
  const verification = page.path === "/" && env.GOOGLE_SITE_VERIFICATION?.trim() ? { verification: { google: env.GOOGLE_SITE_VERIFICATION.trim() } } : {};
  return {
    ...base, ...verification,
    robots: { index: true, follow: true },
    alternates: { canonical: url },
    openGraph: { type: "website", url, siteName: site.name, locale: "mn_MN", title: page.title ? page.title + " | " + site.name : site.name + " — " + site.descriptor, description: page.description },
  };
}

/** Signed-in areas and the API: nothing there is for search engines. */
const PRIVATE_PATHS = ["/api/", "/admin", "/workspace", "/exams", "/labs", "/checkout", "/subscribe", "/workshops", "/dashboard", "/profile"];

export function robotsFile(env: Env = process.env): MetadataRoute.Robots {
  const origin = siteUrl(env);
  // Off: crawlers may read the pages, which is how they see the `noindex` tag on each of them.
  if (!indexable(env) || !origin) return { rules: { userAgent: "*", allow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: PRIVATE_PATHS }, sitemap: origin + "/sitemap.xml" };
}

export function sitemapEntries(env: Env = process.env): MetadataRoute.Sitemap {
  const origin = siteUrl(env);
  if (!indexable(env) || !origin) return [];
  return publicPages().map(page => ({ url: origin + page.path, changeFrequency: "weekly" as const, priority: page.priority }));
}
