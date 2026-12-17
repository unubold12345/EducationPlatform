# Vocabulary

Part of the [project guide](../PROJECT.md).

### Vocabulary (2026-11-09, reorganized 2026-11-11)

- `/workspace/vocabulary` replaces the 2026-11-08 flashcards page; `/workspace/flashcards` redirects there. It is a Workspace rail tab ("Үгсийн сан"); guests are sent to sign-in with the vocabulary page as the return path.
- Words: a student adds a word or phrase with its translation, an optional example and an optional deck; saved words can be edited or deleted. `VocabularyWord` is unique by a case/width-folded `termKey`, so a duplicate term is refused (409) rather than silently doubled. Words are server-stored per account, so they follow the student between devices; every read and write is scoped by `userId` on the server.
- Bank size (2026-11-09, owner rule; plans changed 2026-11-13): 100 words on a free account, 500 with the ЭЕШ plan, 1,500 with Гадаад хэл Basic, 3,000 with Гадаад хэл Pro (or a retired IELTS/SAT plan) (`vocabularyWords` in `subscriptions/plans.ts`, owner rule 2026-11-17; the largest active plan wins, plans do not stack), plus permanent space bought with yellow credits, at most 5,000 in all (`VOCABULARY_LIMITS.maxWords`, the rows the page reads). Adds and saves past the size get a 409 that names the plan and the yellow-credit space; words kept above it after a plan ends stay listed, editable and deletable, but no new word fits until the bank is under its size.
- Permanent space (owner rule 2026-11-13): 100 words for 200 yellow (purchased) credits, never lapsing and kept after a plan ends, up to 4,900 extra words (`MAX_EXTRA_WORDS`). The stats card's "Багтаамж нэмэх" opens a panel; `POST /api/workspace/vocabulary/space` (same origin, verified session, exactly `{ packs, requestId }`, 1–20 packs) takes the credits from `CreditWallet` with a compare-and-set under the same per-student lock as AI holds, never from the month's or plan's credits, and records `VocabularyExpansion` by the page's request id, so a repeated request buys once. It is not an AI action, so it is not a `CreditCharge`.
- Organization (2026-11-11, owner asked for the list to stop being "a scroll dump"): the page opens on four figures (saved / bank size, due now, mastered, reviewed today), a study banner and the library. The library has a deck rail (all words, starred, words in no deck, then the student's decks with counts), search over term, translation, example and source file, level filters with counts (due, new, learning, familiar, mastered, weak), five sort orders, a list or card view (the choice is kept in this browser) and pages of 25. Rows can be selected (one page, or everything the filter matches up to 500) for bulk move to a deck, star, quiz, reset progress or delete. `VocabularyDeck` (name unique per student by a folded `nameKey`, one of six colours, at most 50) is created from the rail, renamed and recoloured in place; deleting a deck keeps its words unless the student chooses to delete them too. Migration `20261111090000_vocabulary_decks_and_study` is additive (one table, defaulted or nullable columns). The page is a size container: its layouts follow the page's own width, so the Workspace rail being open or collapsed does not break the list.
- API: `POST /api/workspace/vocabulary` (one word), `PATCH`/`DELETE …/words/[id]`, `POST …/words` (bulk: `add` a reviewed list, `move`, `star`, `reset`, `delete`; 384 KB body, 500 ids), `POST …/decks`, `PATCH`/`DELETE …/decks/[id]` (`?words=delete`), `POST …/review` and `POST …/import`. Every handler checks same origin, then a verified session; every shape is exact (`contracts.ts`), and a deck id is only used after the server finds it under the same `userId`.
- File scan (2026-11-11 replaces the 10/20/50/all buttons): a file is uploaded as multipart (4 MB maximum) to `POST …/import`, which reuses the shared bounded document pipeline in `src/modules/documents` (signature check, 100 PDF pages, Office ZIP bounds, text decoding). The student sets the most words to find with a slider or a number (`count`, 1–120, lowered to the room left in the bank; missing means 120), and may filter by level (`level`: any, basic A1–A2, intermediate B1–B2, advanced C1–C2) and word type (`kind`: any, nouns, verbs, adjectives/adverbs, phrases); both are fixed choices mapped to fixed prompt sentences. An optional instruction (at most 500 characters) is sent as untrusted data and can only narrow the list. DeepSeek receives only the extracted text (first 45,000 characters) or up to four page photos, and returns term/translation pairs with an optional copied example; a translation the document supplies is kept as written, and the chosen fallback language is used only for terms without one. Malformed output gets one silent retry.
- Review before saving: the scan saves nothing. It returns the words that are not already in the bank (`candidates`; words the student already has are left out and not charged, and a file with nothing new is a refunded 409). The page lists them with checkboxes and editable term and translation, and the student chooses the target: a new deck named after the file, an existing deck or none. Only the chosen words are saved, through the bulk `add`. The list is kept in this browser (`education-vocabulary-scan-v1:<userId>`) until it is saved or discarded, so a reload does not lose a scan that was paid for.
- The import route checks same origin, a verified session, the exact multipart shape, the file signature and the no-open-timed-sitting rule before and after the provider call. It allows 20 scans per student per Ulaanbaatar day with one in flight, using the shared `RateLimit` compare-and-set. The file itself is never stored. A scanned PDF with no text layer is still refused (pages are not rendered on the server); the student can send up to four photos of the pages instead (see "Image input"). The panel shows the price badge only; the worked price examples and the rules about holds were removed at the owner's request (2026-11-11). Price: "AI credits" below.
- Study progress (2026-11-11): each word carries a Leitner box 0–5, right and wrong counts, `reviewedAt` and `dueAt` (`study.ts`, shared by server and browser). A right answer moves a due word up one box and schedules it 1, 2, 4, 8 or 16 days out; a hinted or near-miss answer holds the box; a miss sends the word to box 1, due in 10 minutes. An answer given before a word is due keeps its box and date, so repeating one quiz cannot fake mastery. A quiz session posts one grade per word (`again`, `hard`, `good`) to `POST …/review`; the server computes the new state from the stored one and never accepts a box, date or score from the browser. This is self-study data, not a grade. Levels shown: new (0), learning (1–2), familiar (3–4), mastered (5).
- Quiz (2026-11-11): built in the browser from the saved words (`quiz.ts`), at least four words in the bank. Scope: smart (due, new and weak words first), all, due, new, weak or starred, within one deck or all, or an explicit selection from the list. Six question forms can be mixed, and each word gets a form that suits it and its box (easier forms for new words, recall for familiar ones): four-option choice, typing (alternatives separated by commas count, one or two slips in a longer answer count as a near miss), true/false, listening (the browser's own voice reads the term; offered only when the browser has a voice for the term's script), gap-fill from the word's own example sentence, and self-graded cards. Wrong options come from the student's other words, same deck and similar length first. Settings: 1–50 questions, direction, an optional 10 or 20 second timer per question, re-asking missed words at the end, reading words aloud; they are kept in this browser (`education-vocabulary-quiz-v2:<userId>`). During a question there are a hint (50/50 or the first letter), "don't know", a streak counter and keyboard answers (1–4, Enter, H, Space, Esc). The result shows the score of first attempts, time, best streak, each word's level change, and offers a retry of the missed words and starring them. "Ухаалаг давталт" on the page starts a smart session at once with the saved settings. Leaving early keeps the answered words' progress.
- AI-generated translations and examples are drafts, not teacher-reviewed material. The browser-stored flashcard decks created by the 2026-11-08 page are not migrated into the vocabulary bank; the old local data is simply unused.
- Empty state (owner request 2026-11-28): with no words saved yet, the study card shows only a large card icon in a round tile (`study-card.tsx`, `[data-study-empty]`, labelled «Үг карт хоосон»), with no heading or note.
- Workshop words (2026-11-28): the IELTS, TOEFL and SAT tabs' «Академик үгс» decks add words through `addWords` (exported for them) into the bank decks «Академик үгс · Basic» and «Академик үгс · Pro», source «Workshop · академик үгс», with the translation. Since 2026-11-29 these words also carry the deck's English definition (read from the deck, not stored), and a Монгол / English switch in the list head shows definitions in place of translations in the list, study card and quiz. See [language-decks](./language-decks.md).
- File check (2026-12-10, Claude Code): live scans of a DOCX, CSV, PDF, PPTX and two page photos returned the file's own
  word table with its own translations; the page flow (two photos re-encoded in the browser, review list kept over a
  reload, 12 words saved) worked on 3001. Small, not fixed: a Word text box is read twice (`mc:AlternateContent` holds it
  twice in `word/document.xml`); Word footnotes and headers are not read; the pickers answer a `.doc` file with the general
  hint, so the server's "save it as .docx" message is never seen. Fixed the same day: a file refused before any AI call
  (scanned PDF, too little text, wrong encoding) no longer uses one of the day's 20 scans. Details of the whole check
  and the fixes are in [my-exams](./my-exams.md).

### Pending words (owner request 2026-12-17, Claude Code)

- Owner: "add word to vocabulary option during exam, practice exam, workshop exercises. very simple small input option. The
  added words do not immediately added to word bank … another section in vocabulary … asks translation, students can give
  the translation manually or use ai for translation with credits and upload to word bank".
- Add-word key (`word-catch.tsx`; owner the same day: "nobody will see this +ҮГ, make an 3d like cool widget. can drag
  anywhere in the page. Can disabled in the workshop sidebar"): one extruded keycap («Аа» and a small plus, the site's
  keycap look) that floats over every timed sitting, practice (`/exams/<slug>/practice`) and Workshop pages (`/labs/*`, not
  the Workshop hub). `WorkspaceShell` draws it, signed-in only, outside the sitting's sheet (whose containers would pin a
  fixed element to the sheet). It leans toward the mouse, presses down, and its lamp lights signal orange with a rising
  "+1" when a word is added. Dragged anywhere (pointer captured from the press, 5 px before a drag starts, 12 px from the
  window's edges, never under the rail or the phone's top bar); the place is kept per browser as fractions of the window (`education-word-catch-pos`, root CSS
  `--wc-x`/`--wc-y`, applied before paint by the head script in `app/layout.tsx`), default the right edge at 64 % height.
  The rail's «Үг нэмэх товч» switch (`WordCatchSwitch`) turns it off everywhere in this browser (`education-word-catch`,
  root `data-word-key="off"`). Pressing it opens one input beside the key (above or below it on a phone); text selected
  on the page fills it. Keys typed in the box never reach the sitting (J/K/F), Escape or a press outside closes it.
  Restore the first box: `artifacts/design-backups/design-backup-2026-12-17-word-key/restore.ps1`.
- Tip (owner the same day: "pop up instruction … with check button with do not show it again then close. If student will
  not check … it will show up everytime in workshop, exams, practices"): a card beside the key with an arrow to it
  («Үг нэмэх товч», what it does, where the words go, drag and off). «Ойлголоо» closes it for that page; it comes back on
  the next sitting, practice or Workshop page (or a reload) until «Дахиж харуулахгүй» is ticked
  (`education-word-catch-tip` = "hidden", per browser). The key's lamp breathes while it is shown. The server draws no tip.
  Forced since the same day ("darkens the other screen that user cannot do anything untill presses the close button"):
  a modal (`role="dialog"`) over a dark layer with a lit hole and an orange ring on the key; the dock rises to z 70 over
  the rail and notices. Presses land on the layer, keys outside the tip are dropped (J/K/F, A–E included), Escape does
  nothing, Tab stays on the tick and «Ойлголоо». Before a sitting it shows on the 30-second countdown (see
  [assessments](./assessments.md#sitting-start-and-leaving-the-window-owner-request-2026-12-17)); closed there, it stays
  closed in that sitting (`sessionStorage` `education-word-catch-tip-page`). Browser suites start with the tip ticked
  away (`tests/smoke_context.py`); `tests/sitting_start_smoke.py` tests it.
- The word's source is the
  page's `data-word-source` (practice: «Дадлага · …», Workshop: «Workshop · …», a sitting: mock and section) or the page
  title. Edge punctuation is trimmed (`cleanCaughtTerm`); a word already in the bank is refused (409), one already waiting
  is reported, not doubled. Adding uses no AI and no credits, so it stays open during a timed sitting.
- Waiting list: `VocabularyInboxWord` (term, folded `termKey` unique per student, source, translation), at most 200 per
  student, kept apart from the bank and its size. Migration `20261217100000_vocabulary_inbox` is additive (one table).
- Vocabulary page: «Хүлээгдэж буй үгс» (`pending.tsx`, `#pending`) appears above the library while words wait. Each row has
  a checkbox, the term and a translation field (both editable), its source and a delete (confirm modal); drafts are kept in
  this browser (`education-vocabulary-pending-v1:<userId>`). «AI орчуулга (n)» translates the picked words without a
  translation (at most 40 a request, Монгол or English) and fills the fields for the student to check. Saving needs a
  translation on every picked word and a target (no deck, an existing deck or a new one); saved words, and words the bank
  already has, leave the list; a word the bank has no room for keeps waiting.
- API (same origin, verified session, exact bounded shapes in `inbox.ts`, every query scoped by `userId`):
  `POST /api/workspace/vocabulary/inbox` (add; 4 KB body), `…/inbox/translate`, `…/inbox/save` (both 384 KB),
  `…/inbox/delete`. Saving goes through `addWords`, so the bank size, deck checks and duplicate rule are the bank's own.
- AI translation (`vocabulary-translate`): DeepSeek gets the terms as JSON data and returns `{words:[{i,translation}]}`; a
  term it cannot translate stays empty and is not charged. Closed while a timed sitting is open (checked before and after the
  provider call; typing a translation stays open). 30 requests per student per Ulaanbaatar day, one in flight (shared
  `RateLimit` compare-and-set); one silent retry on a malformed reply. Price: "AI credits" in
  [ai-credits](./ai-credits.md).
- Checked locally on 3001 (2026-12-17): adds from a Workshop page, a practice page and a real SAT sitting (J/K/F untouched,
  translation refused 403 in the sitting), guest and cross-origin adds refused, the pending list (AI reply stubbed in the
  browser, a typed translation kept over a reload, 3 of 4 saved), desktop and 390 px phone. Not run: a live DeepSeek
  translation (no key in that environment).
