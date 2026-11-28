# IELTS Reading Lab

Part of the [project guide](../PROJECT.md) (was PROJECT.md section 7). "Section N" in the text means that old numbering; the guide maps it to files.

### IELTS Reading Lab (2026-11-09)

- The owner asked for a Reading lab in the Workshop with five example practices and credit-paid practices made from the student's own
  files or text. `/labs/ielts-reading` is a Workshop tile, a home lab link and a sign-in return path; it shares the labs' pilot switch
  (`readingLabEnabled`) and is `noindex`. Module: `src/modules/reading-lab`.
- Mock reading (owner request 2026-11-19): a «Mock-ийн уншлага» section above «Өөрийн дасгал үүсгэх» lists the IELTS mocks' reading
  (40 questions each; the free half mock too), and the TOEFL tab's `/labs/toefl-reading` lists the nine TOEFL mocks' reading. A card
  opens the mock's practice mode narrowed to reading (`/labs/mock/reading/<slug>`); a locked one links to its briefing. See
  [product-surface](./product-surface.md).
- Samples (`samples.ts`, `sample-sections/`): five original IELTS Academic Reading tests, each with three passages, 2,150–2,750
  words and 40 continuously numbered questions. The original topics (urban heat, the takhi, sleep and memory, the spread of paper
  and bird navigation) are the first passages. Question types include matching headings, information and features, True/False/Not Given,
  multiple choice, sentence completion and summary completion. Every answer has a Mongolian explanation and, except NOT GIVEN,
  an exact quote from its passage. The tests stay open during a timed mock and use no AI. Guests are graded in the browser and
  signed-in students are graded against the server's sample key. [IELTS Academic Reading format](https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-reading/).
- Access: the Workspace requires sign-in. The first sample (`FREE_READING_SAMPLES`, Band 5.5–6.5) is open to free accounts. The
  other four need a plan that opens the IELTS Workshop. The page sends only the samples the student may open (with their key, as
  before) and the rest as cards (`lockedSample`: title, topic, level, summary, types, counts; dashed, linking to the plans
  or sign-in). The client no longer imports `samples.ts`. `PATCH …/samples/[id]` refuses a locked sample with 403
  (`requireExamWorkshop`), for the website and the mobile app; `GET /api/mobile/reading-lab` (the mobile agent's area) still lists all five.
- Runner: passage buttons show each sample's question range. All three passages share one optional 60-minute practice timer, and
  single-passage practices use 20 minutes. The split screen puts lettered paragraphs beside the questions, with separate views
  on phones. After checking, the runner shows a score, explanations and numbered evidence within each passage. A saved short
  sample keeps its original answers and opens for continuation. The PDF prints each passage with its question groups.
  Typed gaps forgive case, hyphens, articles and sentence punctuation. Some sample gaps accept spelling variants.
- Own practice: `POST /api/labs/ielts-reading` (same origin, verified session) takes pasted `text` (1,000–45,000 characters) or one
  document / up to four page photos (`readUploadedSource`, 4 MB), plus the explanation language (Mongolian or English) and, since
  2026-11-15, how many questions to write (`count`, 8–24 with a slider, default 12; a page that sends none gets 12; owner decision:
  24, was a fixed 12 with at most 14 kept). Credits (`reading-practice`, 4–17 by length; see "AI credits") are held before DeepSeek is called, settled to the practice delivered and
  refunded on any failure; the button shows the most the current material can cost ("хамгийн ихдээ N") and the practice shows what
  was spent; a
  15-per-Ulaanbaatar-day quota with one request in flight and the open-sitting rule (before and after the call) apply. The model writes
  an English passage of 450–900 words from the material only (translating non-English material), plus the chosen number of questions
  (fewer when the passage cannot support that many; at least 7 are required) in two or three of TRUE/FALSE/NOT GIVEN, four-option
  choice and two-word gaps. `parseGeneratedReading` keeps only gap answers copied from the
  passage and evidence found in it, groups questions by type, and refuses thin or single-type sets (one silent retry, started only within
  60 seconds).
- Retry (2026-11-15, owner request and decisions): "Шинэ асуулт" under the questions of the student's own practice writes new
  questions on the passage already saved with it, at half price (`reading-retry`; see "AI credits"), and replaces the old ones in
  place; the passage, title and source stay and the answers, results and attempt count are cleared. No schema change was needed:
  the passage is on the row. `POST …/practices/[id]/regenerate` (same origin, verified session, body exactly `{}`) asks for as
  many questions as the practice has (8–24), in its language; the reply has no passage, is read against the stored paragraphs
  with the same rules (gap answers and evidence must be in the passage; one question type or fewer than 70% usable is refused,
  with one silent retry), prompts that repeat a replaced question are dropped, and the new ids are ones the old set did not use,
  so answers from a page still showing the old questions are refused (400) rather than marked. The page prices the button with
  the same function the server holds (`readingRetryPrice`). It shares the 15-a-day quota and the open-sitting rule with a new
  practice; "Дахин оролдох" (the same questions again) stays free. Samples have no retry.
- Storage (2026-11-13; `ReadingPractice`, `ReadingSampleState`, migration `20261112200100_reading_lab_storage`): a generated practice
  is saved on the account with its key (`questions`); the browser gets only the passage and answer-free questions. The account holds
  20 practices; a full library is refused with 409 before credits are held, and counted again just before the row is written.
  Since 2026-11-17 the plan sets how many a student keeps (`readingPractices` in `subscriptions/plans.ts`, `practiceCapacity`
  in `state.ts`): free, ЭЕШ and each Basic 5, each Pro (and retired Гадаад хэл Pro, IELTS, SAT) 15; 20 stays the account ceiling for practices
  moved from a browser. Practices already saved above the plan's size are kept; only new ones are refused, with an upgrade hint
  (`practicesFullMessage`). The page gets the size from `readingLibrary(...).limit`; the mobile app still compares against 20.
  `POST …/grade` marks from the stored key by id; `PATCH …/practices/[id]` saves answers and the timer (0.6 s after a change, retried,
  sent on leaving) or clears for a retry; `DELETE` removes one; `PATCH …/samples/[id]` saves, checks (marked on the server) or clears a
  sample. Every request carries the number of checks the page has seen, so a stale tab gets 409 and a repeated check counts once.
  Guests keep sample progress in the browser's "guest" slot; the text size is a device setting (`education-reading-lab-text-v1`).
- Practices made before the move carry a sealed AES-256-GCM token (`reading-lab/token.ts`, bound to the student). On a signed-in
  visit the browser sends them once to `POST …/import`: only the token is believed (expired tokens accepted, owner required, keyed by
  its SHA-256 so it moves once), the paragraphs must match it, checked answers are marked again from the key and no browser score is
  kept; sample states move too. Moved items leave the browser. A page loaded before the move gets 409 "reload". No new tokens are made.
- PDF (2026-11-16, owner request and decisions): the runner's toolbar has a "PDF" button (icon only on phones) that prints the
  practice through the shared print sheet (`ReadingPdf`; see "Exams from a file"): the passage with lettered paragraphs, the
  questions with blanks and tick boxes, and a last page with the answers and explanations only while the answers are checked
  (after "Дахин оролдох" the page no longer holds the key, so it prints without one). Samples have the button too. There is no
  browser suite for this lab; it was checked by hand-run Playwright on a sample at 1280 and 390 px.
- From a topic (2026-11-17, owner request): a third tab "Сэдвээр (AI)" sends `topic` (at most 500 characters) instead of `file`
  or `text`; any two together get 400. An empty topic gets a random IELTS-style subject from `READING_TOPIC_IDEAS`.
  `readingMessages({ topic })` asks for an ORIGINAL 600–900 word, 5–7 paragraph Academic passage from widely accepted knowledge,
  with no invented statistics, studies, quotations or named researchers; the question rules are unchanged. Saved as
  `sourceKind "topic"`, `sourceName "Сэдэв: …"`; retries work as for any practice (they reuse the saved passage). Hold
  `readingPracticeHold(topic length, 0, count)` = 2 a question. Live DeepSeek run: 786 words, 7 paragraphs, 12 questions.
- Answer positions (2026-11-24, owner request after the TOEFL runs): the only AI-made IELTS practice saved locally had B as
  the key for 6 of its 7 multiple-choice questions, although the prompt asks the model to vary them. `groupQuestions` now
  places the choice keys itself (`placeKeys` / `spreadKeys`, shuffled rounds of A–D; the wrong options keep their order) for
  new practices, retries and book practices. A question whose options are all numbers (years, amounts) keeps the model's
  order, which is usually ascending, so a moved key would stand out; Exam from file's `spreadAnswers` has had the same rule
  since before this change. Practices already saved keep their order. Checked offline on that saved practice
  (CBBBBBB became e.g. BADCABD, same correct options; T/F/NG and gaps unchanged); no new AI call.

### TOEFL own practices (2026-11-24)

- Owner request: "add reading from files for TOEFL reading". `/labs/toefl-reading` renders the same `ReadingLab` with
  `exam="toefl"`: the nine TOEFL mocks' reading first, then «Өөрийн дасгал үүсгэх» (file, page photos, pasted text or a topic)
  and the student's TOEFL practices. Copy per exam is `COPY` in `client.tsx`. No samples and no browser-slot import for TOEFL.
- One create route: `POST /api/labs/ielts-reading` takes an optional `exam` form field (`ielts` default, `toefl`; anything else
  400). Credits, the hold and refund, the 15-a-day quota, one generation in flight and the open-sitting rule are the IELTS ones.
  Like IELTS own practice, it has no plan gate (credits only).
- Format (`contracts.ts`): the model writes an academic passage (300–700 words from material, 350–700 from a topic) and a
  separate 80–120-word paragraph on the same subject. The app, not the model, turns that paragraph into **Complete the Words**
  (`completeTheWords`): from the second sentence on, every other lowercase word of 4+ letters keeps its first ceil(n/2) letters,
  up to 10 gaps (6 at least, else the reply is refused). Each gap is a question whose prompt runs from the last gap to this one;
  the answer accepts the whole word or the missing letters, and `letters` (1–20) tells the page how many are missing. The
  **Academic Passage** group follows: TOEFL four-option questions (factual, negative factual, vocabulary, inference, purpose,
  reference, main idea); other kinds in the reply are dropped. The app places each correct option itself (`spreadKeys`:
  shuffled rounds of A–D; the wrong options keep their order; IELTS too), because the model favours one letter. Mongolian explanations
  are told to call a paragraph «догол мөр», not «багана». The count covers both parts: 15–24, default 20 (at least 5
  passage questions). «Read in Daily Life» is left out on purpose: the student's material has no notices or emails.
- Runner: the words group is one paragraph with inline inputs as wide as the missing letters (`WordsParagraph`, aria-label
  "Question N: K letters missing") and, after checking, a list of the full words; the PDF prints it as a paragraph with blanks.
  Groups carry `format` (`words` or `passage`), validated in `token.ts` and `state.ts`.
- Retry: «Шинэ асуулт» asks for a new paragraph and new questions on the saved passage, at least 15 in all
  (`examRetryCount`), half price as for IELTS; replaced Complete the Words prompts are not sent back as ones to avoid.
- Library: `ReadingPractice.exam` (`ielts` default; additive migration `20261124120000_reading_practice_exam`). One plan
  limit covers both exams' practices (`readingLibrary(userId, exam)` returns `used` across both); each page lists only its own
  exam's practices. The mobile reading-lab route still calls `readingLibrary(user.id)` and so lists IELTS only.
- Tests: `tests/reading-lab-toefl.test.mjs` (offline: Complete the Words cuts on a fixed paragraph, parse, counts, prompts,
  retry, migration, page and client text, key spreading).
- Live DeepSeek run (owner approved, 2026-11-24; scratch script with the service's exact request, nothing saved or charged): the
  takhi sample passage as pasted text, count 20, Mongolian. Complete reply, 1,563 + 2,692 tokens. The parser kept a 532-word,
  6-paragraph passage, 10 gaps and 10 questions using all seven kinds; every key was checked against the passage and is right.
  Findings: 5 of 10 keys were B (now spread by the app, checked offline on the same reply); explanations said «A баганад» for
  "paragraph A" (prompt rule added); the words paragraph had 9 sentences, not 5–7 (accepted, harmless);
  some Mongolian in explanations is clumsy; the EXCEPT item is arguable (capturing foals also thinned the wild herd).
- Second live run (owner approved, same day, after both fixes): the paper-history sample, same settings. Complete reply,
  1,522 + 2,495 tokens; 519 words, 6 paragraphs, 10 gaps, 10 questions, all keys right against the passage. No «багана»;
  six explanations say «… догол мөрөнд». The model's keys leaned on B again (A2 B4 C3 D1); after spreading A2 B2 C3 D3.
  Left as is: two "inferred" questions are answered by a direct statement, and the Mongolian stays clumsy in places
  ("old rags" as «хуучин өрөм»). No teacher has reviewed the output.

### Номын сан (first «Өөрийн ном»): a Pro student's own books (2026-11-23)

- Owner decisions (planning conversation and this session): a Pro student keeps their own book (EPUB or a text-layer PDF) as
  study material, not as an e-reader. Where it lives (owner requests, all 2026-11-23): first the section «Өөрийн ном» on
  `/labs/ielts-reading`, then a Workspace rail tab `/workspace/library`, now a Workshop page. A «Номын сан» tile («Pro · Өөрийн
  ном») ends the IELTS, TOEFL and SAT Workshop tabs, and all three open the same `/labs/library`. The rail marks Workshop, and
  the back link returns to the last Workshop tab by its cookie. There is no Workspace tab or page any more. The Reading Lab keeps
  one line linking there. Access is by tier, so a later JLPT, HSK or TOPIK Pro plan opens it with no change. It follows the
  Reading Lab pilot switch (`readingLabEnabled`, 404 when off). This is not the graded-classics Library the owner removed on
  2026-11-22 ([removed](./removed.md)).
- Pages (owner: "very organized", a page per book, nothing opening inline, like a professional e-library):
  - `/labs/library`, the shelf. It is a grid of covers, generated from the title with a colour per title. Each card shows the
    title, author, chapters and words, and a bar for the parts that have a practice. «Ном нэмэх» and an add card show while a
    slot is free. A book opens its own page; nothing expands in the grid, so no other card moves. A guest or a student without
    Pro sees a locked panel naming the Pro plans on sale (with «Нэвтрэх» for a guest). After Pro ends, saved books stay listed,
    greyed, and can only be deleted. The plan line under the grid (3 books in Pro, slots for yellow credits, free up to
    600 pages) was removed on owner request (2026-11-26); the add page still states the slots and their price.
  - `/labs/library/add`, its own page in the JLPT reading layout. The steps are on the left: pick or drop a file, a free
    preview, save. «Таны тавиур» (a meter of 5 slots) and the rules sit in a 330 px sticky aside. Saving opens the new book's
    page with a note. With every slot used, a slot is bought in a confirm dialog. Guests and students without Pro go to the shelf.
  - `/labs/library/<book>`, the book's page: cover, author, chapters, words, about how many pages, parts with a practice, the
    source and the date. «Уншиж эхлэх», or «Үргэлжлүүлэх» at the last part read (kept in the browser). Delete asks in a confirm
    dialog. Then the contents: one numbered row per part, each a link to its page, with ✓ and the best score once practised.
  - `/labs/library/<book>/<n>`, one part, n counting from 1, in the owner-praised deck layout (`BookPage`). It has the hero with
    the part's place and a numbered parts path: the current part is marked and each ring fills with its practice score. Tools:
    «Асуулт үүсгэх» with an 8–24 count and its price («Дасгал нээх» once the part has one), «20 үг цуглуулах», «Хураангуй
    бичих» (until the part has a summary) and «AI-аас асуух» (see "Part summary and passage help" below). Then the text,
    and previous/next; the last part ends with «Номын төгсгөл», back to the book. The found words open in a dialog. Closing it
    with words unsaved asks first, and so does leaving the page.
  - `/labs/library/<book>/<n>/practice`, the part's practice in the Reading Lab runner (`OwnPracticeRunner`) on its own page,
    graded and retried through the Reading Lab practice routes. Its back button returns to the part. A part with no practice,
    or a library without Pro, goes back to the part.
- Addresses are computed from the title, not stored (`bookSlugBase`):
  - lower-case ASCII, Mongolian and Russian Cyrillic transliterated, accents and apostrophes dropped;
  - at most 60 characters, cut at a word; «book» when nothing is left (a Japanese title); «add» is reserved.
  - `assignBookSlugs` keeps the oldest book's plain address and gives later copies of a title «-2», «-3». An address changes
    only when an older book of the same title is deleted.
  - Only the student's own books resolve; any other address is 404. Sign-in may return to these addresses (`safeReturnPath`).
- Module: `reading-lab/books.ts` (pure rules and addresses), `book-access.ts` (Pro and slots), `books-service.ts` (`bookLibrary`,
  and `findShelfBook` with React `cache`), `books-parse.ts` (browser), `library-view.tsx` (server views), `library-client.tsx`
  (add page, part tools, delete, continue, practice), `library.module.css`. The API routes stay under `/api/workspace/books`.
- Who: any active plan with `tier: "pro"` (SAT, IELTS, TOEFL Pro and the retired Pro plans), checked on the server on every book
  route (`requireBookPlan`) except delete. When Pro ends, books, bought slots and the book's practices are kept but locked (shelf
  capacity 0, parts and retries 403); renewal opens them again. Deleting a book frees its slot and deletes its practices.
- Slots (`BOOK_SLOTS`): Pro includes 3. With every slot in use, «Ном нэмэх зай» buys one more for 300 purchased ("yellow")
  credits, permanent, at most 2 (5 books). Same pattern as vocabulary space: wallet row lock, compare-and-set on `purchased`,
  `ReadingBookSlot` keyed by the page's `requestId` (a repeat buys once), 402 without enough yellow, nothing spent on failure.
  There is no monthly upload limit (owner choice); the slots are the only bound.
- Upload: the browser reads the file (EPUB: OPF spine order, chapter titles from the EPUB 3 nav or EPUB 2 NCX, spine files with
  no contents entry and no heading join the chapter before, files under 40 words dropped; PDF: unpdf page text, lines rejoined
  into paragraphs, chapters from the PDF outline, else blocks of 20 pages; fewer than 80 letters a page = scanned, refused with a
  message, no OCR) and shows a free preview: title, author, chapters, words, about how many pages (250 words a page), price.
  Hint under the box: «EPUB эсвэл PDF · 600 хуудас хүртэл үнэгүй». Only the extracted text is sent (`POST …/books`, JSON, 3.8 MB bound,
  `readBookUpload`), never the file. The server rebuilds the book itself (`buildBook`: cleans text, drops empty chapters, splits
  chapters above 45,000 characters into parts at paragraph breaks, counts words) and trusts no browser count or price.
- Length (owner rules): up to 150,000 words free; 150,001–200,000 costs `bookExtraCredits` (see "AI credits"), and the request
  is saved only when it carries the same price the student confirmed (otherwise the reply is `{ confirm: { price } }` and
  nothing is saved or charged); above 200,000 → 413 «Ном хэт урт байна. Хэсэглэн оруулна уу.».
- Words: spaced languages by words; Japanese/Chinese/Korean by characters (`BOOK_CHARS_PER_WORD`: ja 2, zh 1.5, ko 2 Hangul
  syllables a word). Checked on the 3,000 example sentences of the JLPT, HSK and TOPIK decks against their Mongolian translations:
  about 2.1 (ja), 1.1–1.4 (zh), 1.9 (ko) per Mongolian word, and Mongolian runs about 0.8 English words a word. Not yet checked on
  real book-length parallel texts.
- Storage: `ReadingBook` (title, author, kind, script, words, chars, chapter index JSON, `content` = gzip of the parts' text,
  `extraCredits`, `requestId`), migration `20261123120000_reading_books` (additive; also `ReadingPractice.bookId`/`bookPart`,
  unique per part, cascade on book delete). Measured: English prose gzips to about 0.35–0.45 of its size, so a 150,000-word book
  is about 350–400 KB; a typical Pro student about 0.5 MB, at most about 2 MB (5 long books). Move book text out of Postgres
  (Vercel Blob or object storage, keeping the index in the row) at about 5,000 Pro users with books, or when `ReadingBook` passes
  about half the database size, whichever comes first.
- Reading a part uses no AI and costs nothing: the part page reads the text on the server (Pro only), and
  `GET …/books/[id]/parts/[n]` answers the same. Bookmarks and search inside a book are not built.
- Chapter questions (`POST …/parts/[n]/practice`, `{ language, count }`): the same generation, hold, settle, refund, quota and
  open-sitting rules as a practice from pasted text (`createBookPractice` → `generatePractice` in `service.ts`), priced as
  `reading-practice` by the part's length (12 questions = 24; at most 28 for a full 45,000-character part). Saved with
  `bookId`/`bookPart`, one per part (409 «Шинэ асуулт» hint; the unique index catches a race), not counted in the plan's
  library (`LIBRARY = { bookId: null }` in every library count and list). It is read apart: `listBookPracticeMarks` gives the
  part, best score and question count for the shelf, book and path marks, and `findBookPractice` loads the practice page. Further
  sets on a part are the existing half-price retry (same practice id), which needs Pro for a book practice.
- Chapter words (`POST …/parts/[n]/vocabulary`): the vocabulary import on the part's text (`importVocabularyText`, same price,
  bank size, quota and review step); the student ticks words and saves them with the bulk words route into a deck named after
  the book.
- Part summary and passage help (owner pick 2026-11-26 from four credit ideas; prices in "AI credits"). Pure rules are in
  `book-help.ts`, the services in `books-service.ts` and the drawer in `library-passage.tsx`.
  - Summary (`POST …/parts/[n]/summary`, `{ language: "mn" | "en" }`). «Хураангуй бичих» in the part's tools shows its price.
    The card «Хураангуй» under the tools has these headings: Товч агуулга, then Гол үйл явдал (fiction) or Гол санаанууд
    (non-fiction), then Дүр, нэр томьёо, or the English ones. It runs to at most about 250 words and uses only this part's
    text, so it never reveals how the book ends. A language not yet
    written shows «Англиар бичих» / «Монголоор бичих» with the price.
  - A summary is stored once per book, part and language in `ReadingBookSummary` (migration
    `20261126120000_reading_book_summaries`, additive, cascades with the book). A repeat request returns it free
    (`repeated: true`); a race gets 409. The part page reads the summaries on the server with the text (Pro only).
  - Passage help (`POST …/parts/[n]/passage`): selecting 2–800 characters inside the part's text shows «AI-аас асуух» under the
    selection (none outside the text or off-screen; above 800 the button says so and is disabled). It opens a right drawer
    (full width on phones) with the passage. It offers the chips Орчуулах, Утгыг тайлбарлах and Дүрэм задлах, a free question
    (600 characters), and a MN/EN reply language. «AI-аас асуух» in the tools opens the drawer, which shows a hint and
    «Текстээс сонгох» when nothing is chosen.
  - What the browser sends: only the selection, the mode, the question and, for a follow-up, the last question and answer
    (clipped to 600/1,500). The server finds the passage in the stored part text (whitespace collapsed; 422 if it is not
    there) and builds the context around it itself: ±900 characters cut at spaces, or ±350 for CJK.
  - Server rules on both routes: same origin, Pro (`ownPart`), no open timed sitting (403), and a provider key (503). They share
    a lease of 80 a day (`education-book-help:<user>:<day>`, 429). The charge runs through `chargeCredits`, so a failed reply
    refunds the hold.
  - Checked 2026-11-26: unit tests `tests/book-help.test.mjs`, then the part page on dev 3008 with Playwright at 1440 light
    and dark and at 390, with the summary and passage replies stubbed (no DeepSeek call). The real routes answered 422, 400 and
    403 before any charge.
  - Live (owner-approved), qa-demo-01, Harry Potter chapter 1 (4,587 words):
    - The Mongolian summary took 11.4 s and charged 12 credits. It came back in the right shape, kept to chapter 1 and
      quoted a few lines in English. After a reload it showed free and no request was sent.
    - The translation of the opening sentence took 4.2 s and charged 5 credits. It added notes on "Privet Drive" and the dry
      "thank you very much". The model spelled the name «Дурсль» in the summary but «Дарсли» in the answer.
- Highlights (owner request 2026-11-28: a button beside the AI one that highlights the selection and saves it to work on
  later). Pure rules are in `book-highlights.ts`, the services in `books-service.ts`, the reader in `library-reader.tsx` (with
  `reader-dom.ts`) and the bar in `library-passage.tsx`. No AI and no credits.
  - A selection in the text shows one bar: «AI-аас асуух» and «Тэмдэглэх». A click inside a saved highlight shows «AI-аас
    асуух» and «Арилгах». Highlights are painted with the CSS Custom Highlight API, so the text is never rewritten. The
    `::highlight()` colours are global in `workspace.css`, since a CSS module renames the highlight.
  - «Тэмдэглэгээ» under the part lists them in reading order. The quote scrolls to the highlight, «AI-аас асуух» opens the
    drawer on it (disabled above 800 characters) and the bin removes it. The book's page lists them by part, each linking to
    `<part>#h-<id>`, which scrolls to the highlight and flashes it.
  - Routes: `POST …/parts/[n]/highlights` (`{ start, end, text }`) and `DELETE …/highlights/[id]`, both same origin. Saving
    needs Pro (`ownPart`). Removing is scoped to the student, book and part, so it still works after Pro ends.
  - The server checks the positions against the stored part text (spaces collapsed; 422 otherwise). It trims the edges,
    widens them to whole words (not for Japanese or Chinese) and stores its own slice. Limits: 2–1,500 characters and 300
    per book (409).
  - A selection that overlaps saved highlights is joined with them into one, under a row lock on the book. A selection
    inside a saved highlight returns that highlight (`repeated: true`).
  - Stored in `ReadingBookHighlight` (migration `20261128120000_reading_book_highlights`, additive, deleted with the book or
    the user). The part and book pages read highlights on the server, Pro only.
  - Checked 2026-11-28:
    - unit tests `tests/book-highlights.test.mjs`;
    - headless Playwright on dev 3008 with a throwaway Pro account, deleted afterwards: save, join overlapping, across
      paragraphs, remove from the bar and the list, open «AI-аас асуух» from the list (nothing sent), reload, book page
      links, server answers 403/400/422/404, light and dark, 390/320 px with no sideways scroll;
    - `npm run check:all`.
  - Not checked: touch selection on phones, Safari, hosted.
- Checked (2026-11-23): unit tests `tests/reading-books.test.mjs`; a ledger script on the local database with DeepSeek stubbed
  (free/Basic 403, 160k-word quote 50 then SPENT 50, 210k 413, slots 402/300/repeat/409/max 5, practice SPENT 16 for 8
  questions, one per part, not in the library, words 4 credits, Pro ended → locked, delete cascades); the real component in a
  StrictMode harness with a generated EPUB (chapter join, cover dropped) and a Chromium-printed PDF with bookmarks (3 chapters
  from the outline), no page errors, no sideways scroll at 390/320 px.
- Seen on the rebuilt 3001 while it was still in the Reading Lab (owner request, 2026-11-23; headless browser, throwaway `@example.invalid` account, simulated Pro
  and credit pack): free account shows the locked card and the server refuses upload and slot (403); EPUB and PDF previews
  and saves (the request is JSON text, never the file: 60 KB, 867 KB); 210,616 words refused in the browser, nothing sent;
  158,128 words priced 50 and charged 50 from the month only after «Зөвшөөрч хадгалах»; a slot refused with 0 yellow, bought
  with a 500 pack (3/4, wallet 300 used); delete frees a slot; Pro ended shows «Таны 1 ном хадгалагдсан» with part, practice
  and upload 403 and delete 200; no console errors, no sideways scroll at 390/320 px. It showed two faults, fixed and seen
  again on a second build: book text was grey (globals.css greys every `<p>`; now `--wsp-text`), and at 320 px the title was
  cut to «The L…» (below 420 px the mark hides and the title wraps). Not checked: the question and word buttons on 3001 (real
  DeepSeek), real commercial EPUBs (DRM ones fail with a message), CJK books, hosted.
- Checked as Workshop pages (2026-11-23): `npm run check`, with unit tests in `tests/reading-books.test.mjs` for addresses
  (English, French, Mongolian, Russian and Japanese titles, copies «-2»/«-3», part numbers), the five routes, no `<details>`,
  `aria-expanded` or `window.confirm` in the library, the three tiles, the rail, sign-in return paths and tier access. On the
  rebuilt 3001 (headless browser, throwaway `@example.invalid` accounts with simulated TOEFL Pro and credit pack, deleted after):
  - the tile ends the IELTS, TOEFL and SAT tabs, none in JLPT; the shelf's «Workshop» link returns to the tab it came from;
  - a guest sees the locked shelf with «Нэвтрэх» and returns to it after sign-in; the add, book and part addresses send it to
    the shelf; a free account sees SAT, IELTS and TOEFL Pro named, upload and slot 403;
  - with Pro: an EPUB preview saves (60 KB of JSON text) and opens `/labs/library/the-bee-book` with a note; hovering or
    opening a card moves no other card; each contents row opens its part; part pages show the path, the next part and
    «Номын төгсгөл»; «Үргэлжлүүлэх» after part 2; the PDF saves as `the-pdf-bee-book` and the same EPUB again as
    `the-bee-book-2`; a 158,128-word book is charged 50 only after confirming; a slot is refused with 0 yellow and bought
    after a pack (3 / 4); delete on a book's page returns to the shelf; wrong addresses are 404;
  - a part practice made by the real service with DeepSeek stubbed (16 credits SPENT from the plan month) shows on the shelf
    card («1/3 хэсэгт дасгал»), the contents row and the parts path; it opens on its own page with the part as the back
    button, grades 8 answers on the server (4/8, as answered) and shows «Шилдэг дүн 4/8» on the part and 4/8 on the book;
  - after Pro ended: the shelf keeps «Таны 3 ном хадгалагдсан» greyed, contents are unlinked, a part shows no text, practice
    and add go back, delete still works;
  - no console errors, no sideways scroll at 390/320 px.
  One fault, fixed and seen again after a rebuild: the add page's preview cover lost its title, because percentage padding
  follows the box's width, not the cover's (now pixels). `check:all` (build before that fix) passed every group except
  `subscriptions`: `tests/subscriptions_smoke.py:70` and `:313` still expect the old Pro 3-month price ₮53,300 (the page
  shows ₮44,600) after another agent's price change. The groups after it passed when run separately. Not checked: the
  question and word buttons with real DeepSeek, real commercial EPUBs, CJK books, hosted. The runner still asks with the
  browser's `window.confirm` when answers are missing (Reading Lab code, not changed here).
