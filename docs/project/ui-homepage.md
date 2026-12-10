# Homepage, theme, stylesheets and scratchpad

Part of the [project guide](../PROJECT.md).

### Homepage, theme and scratchpad

- **Homepage since 2026-12-10** (owner: "change the main website homepage completely, it can be completely different", with the
  dark redesign below). `src/app/page.tsx` renders `HomeNext` (`src/components/home-2026.tsx`, styles in `src/app/home-2026.css`),
  built only from what linear.app, raycast.com, vercel.com and partiful.com showed that day (values in the CSS header):
  - **Hero**: a pill badge (total mocks, 7 exams → `#programs`); the h1 is the seven exam names in giant capitals (Partiful),
    each a link to its exams with its mock count as a Geist Mono superscript; the names rise in word by word on load
    (Linear's `enter` keyframes, 1 s, 30 ms apart, only without reduced motion) and pointing at one dims the others to .22.
    Then one line of site facts, «Бэлтгэлээ эхлэх» (/workspace) and «Нэг асуулт бодох» (#try), and three free-account facts in mono.
  - Numbered sections (Linear), label in a sticky left column: **01** `#programs` is an exam explorer
    (`home-2026-explorer.tsx`, client): a list of seven exams (a seven-cell row on phones) switches one panel at a time,
    by click, arrow keys, or the keys 1–7 while the explorer is on screen (Raycast keycaps). Every panel stays in the page
    with `id="program-<program>"`; a link to `/#program-ielts` opens that panel, and without JavaScript all seven show.
    Panels give mocks, free half mocks, the Basic price and each level's sections as a to-scale bar in Linear's status
    colours (reading blue, listening teal, writing yellow, speaking orange, maths green, paper grey, breaks hatched) with
    a labelled list under it. **02** `#try` is the sample question (`home-try.tsx`, unchanged component, restyled).
    **03** `#workspace`: four tools as tiles split by 1px lines (Vercel) and the eight Workshop links as rows (`#workshop`).
    **04** `#plans`: one row per exam, Basic and Pro monthly prices from the server (Pro only for SAT, IELTS, TOEFL).
    **05** `#questions`: the FAQ. No closing call to action, Lexlab card or limits table (still removed).
  `tests/homepage_polish_smoke.py` pins this page. Restore the previous homepage, theme and font with
  `artifacts/design-backups/design-backup-2026-12-10-dark-2026/restore.ps1` (it also puts back the three tests for them).
- **Previous layout, 2026-11-20 to 2026-12-10** (still on disk; owner: "change the layout, remove the typing title, add more details, keep the colours and
  background"; three wireframes were turned down with "think different", so the concept was chosen by the agent).
  `src/app/page.tsx` rendered `HomeSheet` (`src/components/home-sheet.tsx`, styles in `src/app/home-sheet.css`), top to bottom:
  - **Hero**: the dark card (graph-paper texture, blue glows; dark in both themes) holds **a sample question to answer** on the
    left (`home-try.tsx`, client) and the site details (below), two links and the free-account
    facts on the right (owner, 2026-11-20: swap them). The copy stays first in the source so the h1 leads; grid placement swaps
    the two only while the card has two columns, so phones show the headline first: one tab per exam (SAT, IELTS, TOEFL, ЭЕШ, JLPT, HSK, TOPIK), answer bubbles like the mocks'
    answer sheet, an instant verdict with the explanation and a link to that exam's hub. The seven items were written for the
    homepage only, are not mock content, and their keys sit in the client on purpose: nothing is saved or scored. The seven
    exam links with mock counts run along the card's bottom edge (`.launch-panel`, used by `theme_smoke`).
  - **Structure** (`#programs`, rows `#program-<program>`, so old `#program-entrance` links still land): every level's
    sections drawn to scale on one 0–180 minute axis, shaded by skill in tints of the one blue, with total time, question
    detail, full mocks and free half mocks. Section labels are Mongolian, or the English section names SAT/IELTS/TOEFL use;
    never Japanese, Chinese or Korean (owner: not everyone reads them). Under each multi-section bar a list names every
    section with its minutes, so a label too long for its segment is hidden instead of cut (`labelHidden` in
    `home-sheet.tsx`). JLPT, HSK and TOPIK levels carry a plain stage (Анхан шат…) under the level name. Counts, questions and the TOEFL range come from the catalogues; the section
    minutes are a table in `src/components/home-data.ts` (taken from each programme's first mock on 2026-11-20), so a format
    change in a mock builder needs that table updated.
  - The **Films** section (`#demos`, three product loops) and the hero's «Хэрхэн ажилладгийг харах» link to it were removed
    on 2026-11-27 (owner); the loops and posters stay in `public/home/` for a restore from git.
  - The "made for this site, not official material" notes were removed the same day (owner): under the homepage
    chart, the `/exams` footer, the ЭЕШ programme page and the ЭЕШ hub (its price line stays), then the shared footer's line.
    The TOEFL briefing's ETS trademark item remains.
  - **Workspace** (`#workspace`, `#workshop`): the sticky Workshop photo, four Workspace tools (dashboard and notifications left out by owner request: common to any app; «Миний үр дүн» names the Pro forecast and monthly report) and eight Workshop links: Speaking, Essay Studio, Listening, Reading, SAT Workshop, the English grammar handbook (topic count from `HANDBOOK`), ЭЕШ and the Asian-language Workshop (updated 2026-11-22, owner: the page was out of date).
  - **Plans by goal** (`#plans`): Mongolian university (ЭЕШ), universities abroad (SAT, IELTS, TOEFL Basic) and Asian languages
    (JLPT, HSK, TOPIK), one plan per exam (2026-11-20), with server-read prices and photos, then free and single-mock rows and the simulated-payment note.
    The folding limits table («Багцуудын хязгаарыг харьцуулах») was removed on 2026-11-27 (owner); `/workspace/plans` still
    list each plan's limits.
  - FAQ (`#questions`), a light closing panel and the Lexlab link.
  Restore the 2026-11-16 page: `artifacts/design-backups/design-backup-2026-11-20-home/restore.ps1` (old page files and the two browser
  tests that assert the homepage).
- **Ten layout previews (2026-12-09), rejected:** answer sheet, metro map, distance chart from Ulaanbaatar, exam clock, sitting screen, catalogue search, periodic table, three goal columns, magazine, bookshelf. Owner: "all of them are so bad. delete them"; the gallery page and files were deleted, so do not offer these concepts again. Unbounded, Wix Madefor Display, Jost, Dela Gothic One, Russo One and Kanit lack Mongolian Ө and Ү; test a new font for them first.
- No atmosphere layer, backdrop sketches or scroll reveals since 2026-11-25 (owner: "anti AI slop"): `HomeMotion` is a plain
  wrapper, `home-atmosphere.tsx`/`.css` and `education-backdrop.tsx` were deleted on 2026-12-02. The hero sits on the stone page
  (no navy card or glows): sample question left, site details right, the seven exams as a ruled strip below. On 2026-11-26
  the owner dropped the slogan headline, turned down a sample result card and an exam booklet, then asked for plain text
  about the site, not motivation. The h1 is the count («260 бүтэн mock, 7 шалгалт.», from `totalMocks` and `homeExams`);
  `dl.home-hero-facts` follows with four ruled rows: Mock (real section order and timing, timed or untimed practice), Дүн
  (every question explained, AI grading of IELTS/TOEFL Writing and Speaking), ЭЕШ (year range and paper count from
  `entranceMocks`, the five subjects) and Workspace (AI assistant, vocabulary, exams from your own file, a Workshop per
  exam). The buttons are unchanged; the free-account row keeps the free half mocks and monthly AI credits (its exam count
  was dropped as a repeat of the h1). Phones show the text before the question. Restore the old
  headline: `artifacts/design-backups/design-backup-2026-11-26-hero/restore.ps1`; the result card and the booklet:
  `artifacts/design-backups/design-backup-2026-11-26-hero-card/` and `artifacts/design-backups/design-backup-2026-11-26-hero-booklet/`.
  Media and prompts: `docs/project/homepage-media.md`;
  optimised images/videos: `public/home/`. `scripts/media/home-loops/capture.py` uses local disposable QA accounts only; no live
  AI calls. Artwork is selected by `HOME_ART_STYLE` in `src/components/home-art.ts` (`editorial`; the `handdrawn` set stays
  on disk). The product loops are not shown since 2026-11-27. TOEFL and
  TOPIK have no photo of their own.

- The site is dark unless light was chosen (2026-12-10; before, it followed the browser): the header switch saves the
  choice in `education-theme` localStorage. Site, Workspace and admin use self-hosted Geist, with Geist Mono for counts,
  prices and labels (`next/font/google`, latin + cyrillic + cyrillic-ext; Ө and Ү checked in a browser), since 2026-12-10,
  replacing Manrope (2026-11-25). Geist capitals touch at the old -.04em tracking, so h1/h2 use -.02em (`design-2026.css`).
  The only serif left is KaTeX maths.
- `src/app/design-2026.css` (2026-12-10, loaded last) holds the reference-led parts used site-wide: a blurred see-through
  header (Linear), pill buttons 44px (36px small) and pill nav links, Raycast keycaps for `kbd` and the answer letters in
  every mock (the chosen letter is filled), pill status chips with a signal-orange dot, orange text selection, and the
  `edulab-enter` keyframes. One hue: signal orange `--signal` (`#f54e00` dark, Cursor's; `#d94400` light) for small marks
  only (section numbers, badge dot, the current Workspace icon); buttons stay colourless as the owner asked on 2026-11-26.
- Every heading (h1–h6, site, Workspace and admin) is in capitals since 2026-11-26 (owner picked ALL CAPS over Title Case):
  one `text-transform` rule in `globals.css`, so the source text and accessible names keep their case. Exam content is
  exempt: question-prompt headings carry `.keep-case` (runner, ЭЕШ sitting, TOEFL speaking, practice, pace, the AI
  examiner's cue card, the vocabulary quiz prompt), and `.katex`, `code`, `kbd`, `pre` never change case. A new heading that holds a question or a
  formula needs `.keep-case`. Undo: delete the two rules under the h1–h3 font line.
- Light palette (owner, 2026-11-25): stone page `#ebeae6` (`--page`, `--wsp-bg`), off-white surfaces `#fbfaf8` (`--white`,
  `--surface`, `--wsp-card`), near-black text `#1d1c1a`, warm-grey secondary `#64615a` and lines `#d9d6cf`. One ballpoint-blue
  accent `#2c46b8` for what the learner marks or follows (selected answers, links, focus, progress); primary buttons are ink
  (`--btn-bg`, `--wsp-primary`). Not used: aurora/grid backgrounds, corner glows,
  gradient text, glass header, all-caps tracked micro labels (labels are sentence case, at least 11.5px), coloured second
  headline lines, decorative step numbers.
- Dark palette since 2026-12-10, Linear's measured values: page `#08090a`, cards `#0f1011` (hover `#16171a`, chips
  `#1a1b1e`), lines `#2c2e33` (strong `#3b3e44`), text `#f7f8f8`, secondary `#8a8f98`, Workspace text `#d0d6e0`; buttons
  and the colourless accent `#e5e5e6` with `#08090a` type (`--on-accent`), hover white. The theme test checks the page
  `rgb(8, 9, 10)`, the button colour and its 999px radius. The values below are the earlier palettes.
- Dark palette 2026-11-28 to 2026-12-10: near-black (owner: "more black darker color"), replacing Google AI Studio's neutral
  greys of 2026-11-26 (page `#1f1f1f`, cards `#2a2a2a`), which had replaced the blue-black `#0b0d11` one with its `#3d95ff`
  buttons and glows. Page `#0a0a0a`, surfaces and cards `#161616` (hover and chips `#1f1f1f`), Workspace rail `#050505`,
  lines `#303030` (strong `#404040`; owner, same day: "make the card borders a bit lighter", from `#262626`/`#363636`);
  cards sit only 1.09:1 off the page, so their borders carry the separation. Status
  tints are darker to match (good `#13211a`, warn `#241d0f`, bad `#2b1614`). Text is unchanged: off-white `#eceae4` (15:1
  on the cards), secondary `#a29e95` (6.8:1), Workspace soft text `#96928a` (5.8:1). Primary buttons are the text colour with ink type, as
  light mode's are ink. The accent has no hue (owner, 2026-11-26, after a periwinkle `#6f86ee` read as purple and a
  true blue `#4d8df5` was disliked, chosen from a side-by-side with ochre and sage in
  `artifacts/dark-theme/accent-options/`): off-white `#e4e1da`, strong `#ffffff`, chip backgrounds `#222222`, 13.9:1 as
  text on the cards. Text on an accent fill (selected chips, answer letters, active tabs, avatars, the homepage chart's
  darker segments) uses `--on-accent`: `#fff` in light mode, so light is unchanged, and `#0a0a0a` in dark. Every
  accent fill must use it, never a literal white. Programme symbols follow the accent; the dashboard heat map is grey
  shades `#262626` → `#e4e1da`.
  The one hue left in dark mode: the Workshop tile drawings (owner, 2026-11-26: "bring back colorings for workshop
  images") keep the true blue `#4d8df5` through one rule on `.workshop-tile-art` in `theme.css`, which sets `--blue` and
  `--wsp-accent` inside the art box only, so buttons, links and tabs stay off-white. The Workspace home cards' drawings
  (`.wsp-art`) still follow the off-white accent.
  Exam tickets: grey stubs `#222222` (stub edge `#2e2e2e`) with white type, the plans ticket `#262626`.
  Same tokens in `theme.css` and the Workspace (`workspace.css`); `tests/theme_smoke.py` checks the page and button.
  Restore the AI Studio greys: `artifacts/design-backups/design-backup-2026-11-28-dark-black/restore.ps1` (it also puts back the
  theme test's `rgb(31, 31, 31)` page check); the warm graphite and colourless drawings:
  `artifacts/design-backups/design-backup-2026-11-26-grey/restore.ps1`; the true
  blue accent: `artifacts/design-backups/design-backup-2026-11-26-dark-ink/restore.ps1`; the blue-black palette:
  `artifacts/design-backups/design-backup-2026-11-26-dark/restore.ps1`.
- Question text and answer text share one setting: `--qa-size` 16px, `--qa-weight` 500, `--qa-leading` 1.6 (JLPT, HSK and
  TOPIK papers use `--qa-size-cjk` 18px for both); every renderer's stem and option rules point at these tokens.
  Maths inside them stays in KaTeX's own fonts at 1.1em (owner, 2026-11-25, after a side-by-side with Manrope maths):
  KaTeX builds ≠ from a private glyph only its font has (Manrope showed ≡) and places powers from its own letter metrics,
  so a Manrope swap crowds m², t² and fakes italics. `math-paper.css` also keeps short formulas from overflowing (3px
  right padding, `.base` at max-content), which used to draw a stray scrollbar under answers such as 3/10.
  Restore the previous look: `artifacts/design-backups/design-backup-2026-11-25-manrope/restore.ps1`.
- The 2026 interface layer lives in `src/app/theme.css`, loaded after `globals.css`. It is
  built on the stone/off-white palette above, with matching charcoal surfaces in dark mode, and styles the sticky solid header/footer,
  homepage hero, cards, auth, dashboard, exam surfaces, admin and mobile navigation without
  changing route semantics, server checks or test hooks.
- Plans (own CSS in `src/app/workspace/plans/plans.css`) and Workshop live in the Workspace; the shell's styles
  are in `src/modules/workspace/workspace.css` (scoped under `.wsp`).
  The rest of the site uses the full display scale and copy. `src/app/footer-compact.css` keeps the
  shared footer to one link row (its «College Board болон IELTS-ийн албан ёсны үйлчилгээ биш.» line was removed on
  2026-11-27, owner); delete its import in `layout.tsx` to restore
  the taller footer.
- `/workspace/profile` and `/admin` share `src/app/workspace.css` (card surface, status pill and tokens) through their own
  stylesheets, with readable type and no monospace Cyrillic labels. Despite its name, that file is not the Workspace's
  stylesheet (`src/modules/workspace/workspace.css`).
- Mathematics and Physics tests expose a collapsible scratchpad with graph paper, mouse/pen/touch drawing,
  last-stroke undo, confirmed clear and keyboard-accessible typed notes.
- The imported ЭЕШ surfaces live in `src/modules/exams/entrance/entrance.css` (hub, briefing, sitting,
  answer sheet and results), scoped under `.eesh-*` so SAT and IELTS keep their existing CSS.
- Scratch work is stored only in this browser under `education-scratchpad-v1:<attemptId>`, capped at
  8,000 characters, 200 strokes / 12,000 points and 1,500 points per stroke. It never enters graded
  responses, server scoring or deadlines. SAT Math modules in one sitting share the pad; different
  attempts do not.

- 2026-12-04 (Claude Code, Fable 5.2; owner screenshots): the closing call to action, the Lexlab card (kept on `/programs`), the Free and
  single-mock rows with the pilot-payment note, and the Workspace photo left the homepage; the Workspace section is one
  column. Restore: `artifacts/design-backups/design-backup-2026-12-04-home-trim/restore.ps1`.
