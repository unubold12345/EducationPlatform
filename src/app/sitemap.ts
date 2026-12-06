import type { MetadataRoute } from "next";
import { sitemapEntries } from "@/lib/seo";

// Empty until the owner switches indexing on (SITE_INDEXABLE); then the public pages.
export default function sitemap(): MetadataRoute.Sitemap { return sitemapEntries(); }
