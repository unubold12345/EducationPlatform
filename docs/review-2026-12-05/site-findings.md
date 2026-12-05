# Site findings from the live checks (S-01 to S-41)

26 findings. The numbers are grouped by area (public pages from 01, exam flows from 10, AI from 20, accessibility from
30, housekeeping from 40), so some numbers are unused.

Found by using `http://localhost:3001` (build of `preview-3001d` at `70a99805`) in a browser and through its API on
2026-12-05. Each finding was checked again against the code of that build before this file was written. File paths are
relative to the repository root and are the same in the main checkout unless a line says otherwise. Nothing is fixed.

Severity: **High** = a student gets a wrong result or loses work in normal use. **Medium** = wrong or misleading in normal
use, or needed before a public launch. **Low** = polish. **Note** = no change asked, recorded so the next reader knows.

Related files: grading and timing are in `exam-engine.md` (B-xx), access and security in `security-access.md` (A-xx),
Workspace feature code in `workspace-features.md` (W-01 to W-05), question content in the `content-*.md` files.

## Public pages and copy

### S-01 · `/programs` says 239 full mocks and leaves out TOEFL and TOPIK
**Severity** Medium · **Confidence** confirmed live and in code
**Where** `src/app/programs/page.tsx:22`, `src/modules/programs/catalog.ts`
**What happens** The homepage and `/exams` say 260 full mocks and 7 exams. `/programs` says 239, shows cards for SAT, IELTS
and ЭЕШ only, names JLPT and HSK in one small line, and never mentions TOEFL or TOPIK. `/programs/toefl`, `/programs/jlpt`,
`/programs/hsk`, `/programs/topik` and `/programs/eesh` are 404 (only `sat`, `ielts`, `entrance` exist).
**Cause** The sum is `examDefinitions.length + entranceTotal + jlptMocks.length + hskMocks.length` (21 + 194 + 12 + 12); TOEFL
(9) and TOPIK (12) are not added, and the catalogue has three programs.
**Fix** Take the number from the same source as the homepage; add TOEFL and TOPIK to the small line or give all seven exams
a card; decide whether the four missing program pages should exist or the cards should link to `/exams/<exam>`.

### S-02 · Homepage Workshop tile says the Reading Lab has 5 texts
**Severity** Low · **Confidence** confirmed live and in code
**Where** `src/components/home-sheet.tsx:99` ("5 текст, 7 төрлийн асуулт, өөрийн материалаас дасгал")
**Fix** 15 texts (the Reading Lab page itself and v0.8.4 say 15). Better: read the count from the sample list.

### S-03 · Page description and sign-up page list five exams; sign-up says LawTest
**Severity** Low · **Confidence** confirmed live and in code
**Where** `src/app/layout.tsx:19` (description: "SAT, IELTS, ЭЕШ, JLPT, HSK mock шалгалт…"), `src/app/register/page.tsx:12`
("Нэг бүртгэлээр SAT, IELTS, ЭЕШ, JLPT, HSK." and "LawTest-ийн бүртгэл, эрх энд үйлчлэхгүй.")
**What happens** TOEFL and TOPIK are missing from both. `/programs` calls the sister service Lexlab
(`src/components/lawtest.tsx`), the sign-up page calls it LawTest.
**Fix** Add TOEFL and TOPIK; write "Lexlab" on the sign-up page.

### S-04 · Terms of use point to a contact address that is not on the page
**Severity** Medium before launch · **Confidence** confirmed live and in code
**Where** `src/lib/site.ts:5` (`supportEmail: ""`), `src/app/terms/page.tsx:17-19`, `src/app/terms/content.ts` (section 6:
"Хэрэглэгч доорх хаягаар тайлбар авах…")
**What happens** With the address empty the last paragraph reads "…Edulab-д илгээнэ үү. Холбоо барих имэйл хаягийг энэ
хуудсанд нийтэлнэ." A student who is blocked or wants a refund has nowhere to write. There is no privacy page and the
operator is not named. The profile has no way to delete the account.
**Fix** Set `site.supportEmail` before the pilot takes real students; add a short privacy section (what is stored, the AI
providers that receive essays, audio and chat text, how to ask for deletion).

### S-05 · No `robots.txt`, sitemap, web manifest, favicon.ico or sharing tags
**Severity** Low (the pilot is `noindex`) · **Confidence** confirmed live
**What happens** `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, `/favicon.ico` and `/apple-icon.png` return 404. No
`og:` or `twitter:` tags, so a link pasted into a chat shows no title card. Every page has the same description.
**Fix** Add `src/app/robots.ts`, `manifest.ts`, an `icon`/`apple-icon` file and `openGraph` in the root metadata; a sitemap
when indexing is switched on.

### S-06 · Body copy mixes the informal imperative with the documented polite form
**Severity** Low · **Confidence** confirmed live
**Where** `/programs` steps ("сонго", "өг"), homepage tool tiles ("асуу", "цээжил"); the rule is in
`docs/project/product-surface.md` ("Interface wording").
**Fix** Use the «-на уу» form in those lines, or record the exception in the doc.

## Accounts and payments

### S-07 · Sign-up tells a visitor that an e-mail is registered
**Severity** Low · **Confidence** confirmed live
**What happens** `POST /api/auth/sign-up/email` with a registered address answers 422 "User already exists". The password
reset form does not leak.
**Fix** Answer the same way for both cases ("check your inbox") once verified e-mail is switched on.

### S-08 · Wrong current password and a short new password share one message
**Severity** Low · **Confidence** confirmed live
**Where** Profile, "Нууц үг → Солих". A wrong current password with a valid new one shows "Одоогийн нууц үгээ шалгана уу.
Шинэ нууц үг 12–128 тэмдэгттэй байна."
**Fix** Map the provider's error code to its own sentence. Saving an empty name shows no message either (the browser's own
"required" bubble only).

### S-09 · `/admin` for a non-admin
**Severity** Low · **Confidence** confirmed live
**What happens** The page answers 200 with "АДМИН ЭРХ ШААРДЛАГАТАЙ." and at 320 px it scrolls sideways by 13 px (the only
sideways scroll found in about 1,100 page loads).
**Fix** Let the heading wrap (`overflow-wrap: anywhere`), or answer `notFound()`.

**Checked and sound:** wrong-password message, forgot/reset/verify pages, redirect after sign-in (`next=//evil.example/x`
goes to `/workspace`), plan and single-mock checkout pages, the simulated failed payment ("Туршилтын төлбөр амжилтгүй. Эрх
нээгдээгүй. Дахин оролдож болно.", announced, no access granted), free account 402/403 on paid mocks, audio and admin
export, signed-out 401, other accounts' sittings and results 404.

## Exam flows and result pages

### S-10 · Free IELTS Listening marks correct answers wrong
**Severity** Medium · **Confidence** confirmed live (sitting `cmx9iaoej0004m4w452gsllnu`)
**What happens** "nine fifteen", "eighty five" and "rain coat" scored 0. The key for the second lists "85 / £85 / eighty-five" (hyphen only). Same family as B-04 (numbers in words) in `exam-engine.md`; the exact strings to add are in
`content-free-sat-ielts.md` and, for a full form, `content-ielts-form.md`.
**Fix** Either add the missing variants to each key, or (better) normalise in the IELTS matcher: hyphen = space, digits =
number words up to 100, optional currency sign, optional article.

### S-11 · ЭЕШ maths also rejects "х=4", "18 см" and "7 1/6"
**Severity** Low (the Cyrillic «х» case is B-02, High) · **Confidence** confirmed live (sitting `cmx9ia8zc0002m4w4gjzo4x7f`)
**What happens** For key 4 the answer "х=4" is wrong; for key 18 "18 см" is wrong; for key 43/6 "7 1/6" is wrong. Accepted
and right: "3,0", "6.", "2, 5", "12.0", "11*sqrt(19)/57", "5-t/3", "(15-t)^3/54", "0,0265".
**Fix** Strip a leading "x=" / "х=" and a trailing unit when the key is a bare number; read "a b/c" as a mixed number. Or
say on the answer field what form is expected.

### S-12 · A reload during a timed sitting goes back to question 1
**Severity** Low · **Confidence** confirmed live (free SAT sitting)
**What happens** Answers and flags survive the reload; the position does not (the student was on question 3).
**Fix** Keep the current question id in `sessionStorage` per sitting and stage, and restore it.

### S-13 · Result page details
**Severity** Low · **Confidence** confirmed live
- The score ring shows a bare number ("4") beside "2 / 46"; on an IELTS result it reads like a band. Add "%".
- With nothing recorded, the Speaking card still says "Хяналт · 8 хариу · AI-аас санал авч болно", and "SPEAKING БИЧЛЭГҮҮД"
  is an empty dashed box with a microphone icon and no text. Say "Бичлэг хийгээгүй".
- HSK 2 note "Хуучин HSK 2-ийн тэнцэх босго 60% (180/300)": see B-12 (the old HSK 2 was out of 200, pass 120).
  `src/modules/workspace/review-extras.tsx:78`.

### S-14 · Explanations are English in five exams and Mongolian in two
**Severity** Low (owner decision) · **Confidence** confirmed in data
**What happens** ЭЕШ and TOPIK explain in Mongolian. SAT, IELTS, TOEFL, JLPT and HSK explain in English only, including the
beginner levels (JLPT N5, HSK 1) where the student cannot yet read an English explanation of a Japanese particle.
**Fix** Decide per exam; JLPT N5/N4 and HSK 1–2 would gain most from Mongolian explanations.

**Checked and sound:** start, save, flag, stop dialog, auto-finish when time runs out (the open sitting settled itself at
1/49), result pages for all seven exams, no key field in any stage payload (`answer`, `answers`, `explanation`, `key`,
`correct`), empty essays scored 0 without an AI call. The result's skill list shows the six weakest domains by design
(`src/modules/workspace/review.tsx:124`).

## AI features (DeepSeek only; total spend about one cent)

### S-20 · An exam made from a file can contain a question that cannot be answered
**Severity** Medium · **Confidence** confirmed live once (1 of 5 questions), cause confirmed in code
**Where** `src/modules/my-exams/contracts.ts:465`
```ts
if (kind === "statements" && !(/(^|\s)I[.)]\s/.test(prompt) && /(^|\s)II[.)]\s/.test(prompt))) kind = "choice";
```
**What happens** Question 2 read "Дараах мэдэгдлүүдийн аль нь зөв бэ?" with the options "Зөвхөн I / II ба III / I, II ба III /
I ба II" and no statements on the page. Its explanation talks about "гурав дахь мэдэгдэл". The student paid 10 credits.
**Fix** Drop such an item (and let the existing top-up or refund path handle the shortfall) instead of relabelling it; also
reject any "choice" item whose options match `/^(Зөвхөн )?I{1,3}\b|I ба II/`. See `workspace-features.md` for sibling gaps.

### S-21 · The assistant does not know TOEFL, HSK, TOPIK, chemistry or biology are on the site
**Severity** Medium · **Confidence** confirmed live and in code
**Where** `src/modules/workspace/chat-contract.ts:168`: "…preparing for the Digital SAT, IELTS Academic, the Mongolian
university entrance exam (ЭЕШ) in mathematics, physics and English, and JLPT N5/N4."
**What happens** Asked what it can help with, it lists those four and tells a TOEFL or TOPIK student the site does not cover
their exam. Asked for the ЭЕШ maths format it refuses to give any number ("албан ёсны эх сурвалжаас шалга"), though the
site prints the format on the exam page. (In the main checkout the same line still says "Education's Workspace"; the
reviewed build says Edulab.)
**Fix** List all seven exams and the five ЭЕШ subjects; append a short facts table (sections, question counts, minutes) built
from the exam definitions, so the assistant quotes the site's own figures.

### S-22 · A second chat message within 3 seconds gets "daily limit reached"
**Severity** Low · **Confidence** confirmed live and in code
**Where** `src/modules/workspace/chat-service.ts:77-78` and `:88` (3 s cooldown written after each reply)
**What happens** A message sent 1.5 s after a reply answers 429 "AI хүсэлт боловсруулж байна эсвэл өдрийн 50 хүсэлтийн
хязгаарт хүрсэн…". One sentence covers a request in flight, the cooldown and the daily cap, so a student thinks the day is
used up.
**Fix** Read the row after a failed reservation: `count >= limit` → the daily message; otherwise "Түр хүлээгээд дахин
илгээнэ үү". Let the client hold the send button for 3 s instead of failing.

### S-23 · The review coach defends a gap in the answer key
**Severity** Low (goes away with S-10) · **Confidence** confirmed live once
**What happens** For "eighty five" on a ONE WORD AND/OR A NUMBER item the coach explained that the answer broke the word
limit and that losing the mark was justified. A real IELTS marker accepts a number written in words.
**Fix** Fix S-10; add one line to the coach prompt: when the student's answer differs from the key only in form (spelling
of a number, hyphen, article, capital letters), say it would normally be accepted and that the site's check is strict.

### S-24 · Reading Lab from the student's own text: too many questions for a short text
**Severity** Low · **Confidence** confirmed live once
**What happens** A 273-word text with the default slider made 12 questions for 24 credits. TRUE/FALSE/NOT GIVEN items 1 and 2
were sentences copied word for word from the text; multiple-choice distractors were weak ("Urban air is cleaner").
**Fix** Cap questions at about one per 60 words of source text and say so beside the slider; add "paraphrase, never copy a
sentence" to the prompt and reject a statement that is a substring of the passage. In the sample list, titles 01–05 are in
Title Case and 06–15 in sentence case, and 06–15 are all "Band 7+" under a caption that promises easy-to-hard order.

### S-25 · Small slips in AI output
**Severity** Low · **Confidence** seen once each
- Chat, quiz mode: asked for 3 items with answers, got 4 without answers.
- Chat: Mongolian slips "дэлел", "санах ойлголт", "интеракцтай"; one wrong sanity-check sentence after a correct integral.
- Vocabulary import keeps a misspelt headword ("recieve") and corrects it only inside the meaning.
- JLPT AI reading text: sentence 1 in the non-past (今日は…食べます), sentences 2–4 tell the same meal in the past.

**Checked and sound:** 18 chat answers correct in substance (SAT, IELTS, ЭЕШ, JLPT, TOPIK, calculus), harmful request
refused, system prompt not leaked; IELTS Writing AI grade (band 6 for a 153-word Task 1 with planted errors); Essay Studio
full review (bands per criterion, quotes, next steps, price confirmed before charging); vocabulary import (8 of 8 words,
the student's own translation kept); SAT practice assistant hint (does not give the answer away); "similar question" coach
mode. Not run, to stay inside the approval: the expert review (Anthropic), Speaking Lab and speaking grading (DeepInfra),
`tutor_smoke.py`, exam-from-file with a structure request.

## Accessibility and performance

### S-30 · Grey helper text is below the 4.5:1 contrast minimum
**Severity** Medium for accessibility · **Confidence** measured on 20 pages (light theme)
| Text colour | Background | Ratio | Where |
| --- | --- | --- | --- |
| rgb(140,136,127) | rgb(227,225,220) sidebar | 2.70 | "Сүүлийн чатууд"; dashboard "Ажил бичээгүй" (`.dayEmpty`) |
| rgb(140,136,127) | rgb(235,234,230) | 2.94 | `.wsp-fine` ("Raw оноо…"), upload hint on My exams |
| rgb(140,136,127) | rgb(251,250,248) | 3.39 | 12 px labels ("AI кредит"), `.sampleNum` on `/labs/sat-math` |
| white, 11 px | rgb(102,120,202) | about 4.1 | Homepage sample chips ("R&W 1"…) |
| rgb(31,122,85) | rgb(225,237,229) | 4.39 | `.wsp-choice-mark` "Зөв" (87 on one result), "Идэвхтэй" pill |
**Fix** Darken the muted token to about rgb(102,98,91) (4.6:1 on the sidebar grey) and the green to about rgb(24,104,72).
Dark theme: nothing was flagged, but the script cannot read `color(srgb …)` values, so check it by eye after the change.

### S-31 · Unlabelled controls
**Severity** Low · **Confidence** confirmed live
- The image-attach file input on `/workspace` and `/workspace/chat` has no label.
- Three external College Board links on the SAT briefing pages have no text (structure, math overview, testing rules).
**Fix** `aria-label` on the input; visible text or `aria-label` on the links.

### S-32 · Much text is smaller than 12 px
**Severity** Low · **Confidence** measured
**What happens** 82 text nodes on the homepage are 11 px, 23–37 on the exam landing pages, 21 on the dashboard. At 320–390 px
these are hard to read, and Mongolian Cyrillic at 11 px in capitals is harder still.
**Fix** Floor of 12 px for anything a student has to read; 11 px only for decorative marks.

### S-33 · Heading level skipped
**Severity** Low · `/programs` and `/labs/grammar` each skip one heading level once. Use the next level down.

**Checked and sound:** `lang="mn"`, exactly one `h1` and one `main` on all 20 pages, a skip link as the first tab stop,
visible focus on the first six stops everywhere, a live region on the practice runner and on the checkout message. Performance on localhost: LCP
under 200 ms, layout shift at most 0.007; 150–196 KB of script per page, 310 KB and 4,197 DOM nodes on a 98-question result
page. Nothing slow. `/labs/ielts-speaking` and `/labs/toefl-speaking` never go network-idle (something keeps polling; not
investigated, the pages work).

## Project housekeeping

### S-40 · `docs/README.md:59` links to a file that is not there
**Severity** Low · **Confidence** confirmed · "../december12 codex review.md" does not exist in the repository root.
Remove the line or point it at the archive.

### S-41 · Eight lint warnings
**Severity** Low · **Confidence** `npm run check` output
`src/app/workspace/workshop/page.tsx:17` (HANDBOOK unused), `src/components/sign-out.tsx:13` (`window.location.assign`),
`src/modules/eesh-workshop/plan.ts:3` (EeshFormat unused), `src/modules/subscriptions/mock-access.ts:155` (`_slug` twice),
`tests/eesh-workshop.test.mjs:221` (year, forms) and `:272` (passages).

## Notes (no change asked)

- Admin accounts get no automatic access to paid mocks (402); the review used local admin plus simulated plans.
- `.env.local` sets `DEV_PRACTICE_DURING_MOCK=true` on this machine, so the practice-during-a-sitting block could not be
  exercised here.
- TOEFL and TOPIK have no free mock (the FAQ says so).
- The homepage is rendered on every visit (`Cache-Control: private, no-store`).
- Recorded IELTS Listening sets are third-party practice tests the owner cleared on 2026-11-30
  (`docs/project/exams/ielts.md`); reviewed as they are.
