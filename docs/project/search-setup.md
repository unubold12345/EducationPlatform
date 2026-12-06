# Search setup (robots, sitemap, page metadata)

Part of the [project guide](../PROJECT.md). Owner request 2026-12-06 ("do 1,2,8", item 2: be findable on Google).

**State: built, switched off.** The site is a test pilot, so the root layout marks every page `noindex` and nothing here
changes that until the owner sets the switch on the host.

| Setting (host environment) | Meaning |
| --- | --- |
| `SITE_INDEXABLE=true` | The switch. Only the exact word `true`, and only with an `https` address, turns indexing on |
| `SITE_URL` | The public address, for example the bought domain. Without it the sign-in address (`BETTER_AUTH_URL`) is used |
| `GOOGLE_SITE_VERIFICATION` | Optional Search Console tag value; shown on the homepage only |

All of it is in `src/lib/seo.ts`; `src/app/robots.ts` and `src/app/sitemap.ts` only call it.

- **Public pages** (`publicPages`): `/`, `/programs` and one page per programme (`/programs/sat`, `ielts`, `entrance`). Only
  these can become indexable; each has its own title and description (`pageMetadata`), always.
- **Off (now):** the pages keep the root `noindex`, have no canonical address; `/robots.txt` says `Allow: /` (crawlers must be
  able to read a page to see its `noindex` tag) and `/sitemap.xml` is empty.
- **On:** the public pages get `index, follow`, a canonical address and a share card (Open Graph); `/robots.txt` names the
  sitemap and keeps `/api/`, `/admin`, `/workspace`, `/exams`, `/labs`, `/checkout`, `/subscribe`, `/workshops`, `/dashboard`
  and `/profile` out; `/sitemap.xml` lists the public pages. Sign-in, the Workspace, labs and admin keep `noindex` either way.
- The values are read when the site is built, so changing them on Vercel needs a redeploy.

To switch on: set `SITE_INDEXABLE=true` (and `SITE_URL` once there is a domain) in Vercel, redeploy, then add the site in
Google Search Console and submit `/sitemap.xml`.

Not built, on purpose: public pages for TOEFL, JLPT, HSK and TOPIK (they have no public programme page today; adding them is
a design decision) and public question pages (keys and explanations stay on the server).

Checks: `tests/seo.test.mjs`; `tests/browser_smoke.py` asserts the off state on the running site.
