// Search setup: robots.txt, sitemap.xml and page metadata, off until the owner switches indexing on (2026-12-06).
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const { siteUrl, indexable, publicPages, pageMetadata, robotsFile, sitemapEntries } = await import("../src/lib/seo.ts");
const text = path => readFileSync(new URL(path, import.meta.url), "utf8");
const ON = { SITE_INDEXABLE: "true", SITE_URL: "https://edulab.example/" };

test("indexing is off unless the switch is on and the address is a real https one", () => {
  assert.equal(indexable({}), false);
  assert.equal(indexable({ SITE_URL: "https://edulab.example" }), false, "an address alone does not switch it on");
  assert.equal(indexable({ SITE_INDEXABLE: "true" }), false, "no address");
  assert.equal(indexable({ SITE_INDEXABLE: "true", SITE_URL: "http://localhost:3008" }), false, "a local address is never indexed");
  assert.equal(indexable({ SITE_INDEXABLE: "TRUE", SITE_URL: "https://edulab.example" }), false, "only the exact word true");
  assert.equal(indexable(ON), true);
  assert.equal(siteUrl(ON), "https://edulab.example");
  assert.equal(siteUrl({ SITE_URL: "not a url" }), null);
  // The sign-in address is the site's address when no separate one is given.
  assert.equal(siteUrl({ BETTER_AUTH_URL: "https://pilot.example/app" }), "https://pilot.example");
  assert.equal(indexable({ SITE_INDEXABLE: "true", BETTER_AUTH_URL: "https://pilot.example" }), true);
});

test("the public pages are the homepage, the programme list and one page per programme", () => {
  assert.deepEqual(publicPages().map(page => page.path), ["/", "/programs", "/programs/sat", "/programs/ielts", "/programs/entrance"]);
  for (const page of publicPages()) assert.ok(page.description.length >= 50 && page.description.length <= 200, page.path + " description: " + page.description.length);
});

test("off: a page keeps the site-wide noindex and gets no canonical address", () => {
  const meta = pageMetadata("/programs/sat", {});
  assert.equal(meta.robots, undefined, "the root layout's noindex stays in force");
  assert.equal(meta.alternates, undefined);
  assert.equal(meta.openGraph, undefined);
  assert.ok(meta.description);
});

test("on: a public page is indexable with its own canonical address and share card", () => {
  const meta = pageMetadata("/programs/sat", ON);
  assert.deepEqual(meta.robots, { index: true, follow: true });
  assert.equal(meta.alternates.canonical, "https://edulab.example/programs/sat");
  assert.equal(meta.openGraph.url, "https://edulab.example/programs/sat");
  assert.equal(meta.openGraph.locale, "mn_MN");
  assert.equal(meta.title, "SAT");
  assert.equal(pageMetadata("/", ON).alternates.canonical, "https://edulab.example/");
  assert.equal(pageMetadata("/", ON).title, undefined, "the homepage keeps the site's default title");
  assert.equal(pageMetadata("/", { ...ON, GOOGLE_SITE_VERIFICATION: "abc123" }).verification.google, "abc123");
  assert.equal(pageMetadata("/programs", { ...ON, GOOGLE_SITE_VERIFICATION: "abc123" }).verification, undefined, "only the homepage carries it");
});

test("a page that is not public is never made indexable", () => {
  for (const path of ["/login", "/workspace", "/programs/unknown", "/admin"]) {
    const meta = pageMetadata(path, ON);
    assert.equal(meta.robots, undefined, path);
    assert.equal(meta.alternates, undefined, path);
  }
});

test("robots.txt: off allows crawling so the noindex tag is seen; on lists the sitemap and keeps private areas out", () => {
  const off = robotsFile({});
  assert.deepEqual(off.rules, { userAgent: "*", allow: "/" });
  assert.equal(off.sitemap, undefined);
  const on = robotsFile(ON);
  assert.equal(on.sitemap, "https://edulab.example/sitemap.xml");
  assert.equal(on.rules.allow, "/");
  for (const path of ["/api/", "/admin", "/workspace", "/exams", "/labs", "/checkout", "/subscribe", "/workshops"]) assert.ok(on.rules.disallow.includes(path), path);
});

test("sitemap.xml: empty while off, the public pages when on", () => {
  assert.deepEqual(sitemapEntries({}), []);
  assert.deepEqual(sitemapEntries(ON).map(entry => entry.url), ["https://edulab.example/", "https://edulab.example/programs", "https://edulab.example/programs/sat", "https://edulab.example/programs/ielts", "https://edulab.example/programs/entrance"]);
});

test("the route files and the public pages use the one helper, and the root layout keeps its noindex default", () => {
  assert.match(text("../src/app/robots.ts"), /robotsFile\(/);
  assert.match(text("../src/app/sitemap.ts"), /sitemapEntries\(/);
  for (const page of ["../src/app/page.tsx", "../src/app/programs/page.tsx", "../src/app/programs/[slug]/page.tsx"]) assert.match(text(page), /pageMetadata\(/, page);
  assert.match(text("../src/app/layout.tsx"), /robots: \{ index: false, follow: false \}/);
});
