import type { MetadataRoute } from "next";
import { robotsFile } from "@/lib/seo";

// Built with the host's settings: off (the default) it only allows crawling, so the noindex tag on every page is seen.
export default function robots(): MetadataRoute.Robots { return robotsFile(); }
