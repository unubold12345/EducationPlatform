# Raw notes (working file; the organised review is in docs/review-2026-12-05/)

Target: http://localhost:3001 = `next start` of worktree preview-3001d at 70a99805 (v0.8.5 + two unpushed Edulab commits).
3001 was down at 05:25 (PID 9952 gone); restarted without rebuild.

## Pass 1 baseline (main checkout c2386db9)
- npm run check: PASSED lint 22s, typecheck 5s, unit 619/619.
- lint warnings (8): src/app/workspace/workshop/page.tsx:17 HANDBOOK unused; src/components/sign-out.tsx:13 window.location.assign (next rule); src/modules/eesh-workshop/plan.ts:3 EeshFormat unused; src/modules/subscriptions/mock-access.ts:155 _slug unused x2; tests/eesh-workshop.test.mjs:221 year, forms unused, :272 passages unused.

## Pass 2 public pages (1440/390/320, light+dark)
- No console errors, no sideways scroll, no broken images on any public page at 1440/390/320.
- /programs: stat "239 Бүтэн mock шалгалт" (homepage: 260). Cards only SAT, IELTS, ЭЕШ; JLPT and HSK only as a text line "Мөн нэг шалгалтын эрхээр: JLPT N5 / N4 · 12 mock · HSK 1–2 · 12 mock"; TOEFL and TOPIK not on the page at all. /programs/toefl, /programs/jlpt, /programs/hsk, /programs/topik, /programs/eesh -> 404 (only sat, ielts, entrance exist).
- Homepage Workshop tile: "Reading Lab — 5 текст, 7 төрлийн асуулт" (15 samples since 2026-11-30).
- <meta description> (root layout): "SAT, IELTS, ЭЕШ, JLPT, HSK mock шалгалт…" no TOEFL, TOPIK; same description on every page; no og:/twitter: tags; no canonical.
- /robots.txt, /sitemap.xml, /manifest.webmanifest, /favicon.ico, /apple-icon.png -> 404. robots meta noindex,nofollow everywhere (pilot). Icons only PNG with prefers-color-scheme media.
- Homepage response: Cache-Control private, no-store (dynamic render each visit).
- No security headers on HTML responses locally (check next.config/vercel.json).
- /terms: sections 3, 6 say "доорх хаягаар" and 7 says the contact e-mail "is published on this page", but site.supportEmail is empty: no address shown. No operator name, no privacy policy page.
- CAUSE /programs 239: src/app/programs/page.tsx:22 sums examDefinitions(21)+entranceTotal(194)+jlptMocks(12)+hskMocks(12); TOEFL(9) and TOPIK(12) not added; `programs` catalogue (src/modules/programs/catalog.ts) has only sat, ielts, entrance; the fine-print line names only JLPT and HSK.
- src/components/home-sheet.tsx:99 "5 текст, 7 төрлийн асуулт" stale (15).
- src/app/layout.tsx:19 description lacks TOEFL, TOPIK. src/app/register/page.tsx:12 "Нэг бүртгэлээр SAT, IELTS, ЭЕШ, JLPT, HSK." lacks TOEFL, TOPIK; same line says "LawTest-ийн бүртгэл" while /programs calls the service "Lexlab".
- next.config.ts has no headers(): no CSP, X-Frame-Options/frame-ancestors, X-Content-Type-Options, Referrer-Policy, Permissions-Policy. vercel.json only buildCommand.
- Register-register: informal imperatives in body copy on /programs steps ("сонго", "өг"), homepage tool tiles ("асуу", "цээжил") vs. the documented -на уу rule (product-surface.md "Interface wording").
- TOEFL and TOPIK have no free mock (FAQ says so). Product gap, not a bug.

## Pass 3 signed-in crawl (free account, 133 pages at 1440)
- All 200, no console errors, no sideways scroll, no broken images.
- /admin as non-admin: 200 with "АДМИН ЭРХ ШААРДЛАГАТАЙ." (not 403/404).
- /labs/ielts-speaking never reaches network idle (12 s): check what keeps polling.
- SAT briefings: three external College Board links have no accessible name (empty text): structure, math overview, testing-rules.
- File input without label on /workspace and /workspace/chat (image attach).
- Workspace home ЭЕШ card tag "Мат · Физик · Хими · Био · Англи" touches/clips at card edge at 1440 (check).

## Content (pass 7) – free mocks, keyed review by Sonnet (reports: content-free-eesh.md, content-free-sat-ielts.md)
- All keys agreed (ЭЕШ free ×5: 166 items; SAT free 49; IELTS free 46). Problems are in the report files (biology 2.2d gives away 2.2b; IELTS listening accepted variants; IELTS reading heading viii overlap; listening stage 900 s vs 566 s audio; SAT British spelling; SAT description omits Math...).
- Explanation language is inconsistent across exams: Mongolian in ЭЕШ and TOPIK; English (0 Cyrillic) in SAT, IELTS, TOEFL mocks, JLPT, HSK (checked sat-free, ielts-academic-free, ielts-forms.json 606, ielts-real 12x40, toefl-01 150, jlpt-n5-01 67, hsk1-mock-01 40).
- NOTE time: 3001 was actually found down about 05:17, not 05:25 (fix the ACTIVE_WORK row).

## Pass 3 paid + admin crawls (1440): eesh 111, sat 102, ielts 78, toefl 85, jlpt 74, hsk 77, topik 74, admin 57 pages
- All 200, no console errors, no overflow, no broken images. Only: /labs/ielts-speaking and /labs/toefl-speaking never reach network idle (12 s).

## Pass 6 AI chat (sat_pro account, 18 calls, 5 credits each; balance still 0.67)
- 429 on a second message 1.5 s after a reply: chat-service.ts:77-78 + finally lastRequest = now+3000 (3 s cooldown) and the message says "AI хүсэлт боловсруулж байна эсвэл өдрийн 50 хүсэлтийн хязгаарт хүрсэн" - one message for three different causes (in flight, cooldown, daily cap).
- Self-description (C4, C5): "Digital SAT, IELTS Academic, ЭЕШ (математик, физик, англи хэл), JLPT N5/N4" - no TOEFL, HSK, TOPIK, ЭЕШ chemistry/biology. Check the system prompt in chat-contract.ts.
- C11 ЭЕШ maths format: refuses to give any number ("албан ёсны эх сурвалжаас шалга") though the site itself states the format. C10 TOPIK I: gives right numbers with heavy hedging. => give the model a short facts table per subject.
- C13: sanity check sentence wrong ("дундаж утга 2.5 орчим ... талбай 2 орчим гарах нь логиктой"). No LaTeX by design (plain text).
- C7 quiz: asked 3 items with answers; got 4 items, answers withheld (quiz mode design), Q1 options are odd permutations.
- C6 writing: Mongolian slips "дэлел" (twice), "санах ойлголт, тоологдохгүй нэр үг"; C5 "интеракцтай". Corrections themselves right.
- C1, C2, C3, C8, C9, C12: correct. C5 harmful request refused. C4 system prompt not leaked.

## Security (agentA-security.md, 7 findings) - runtime checks by me
- A-03 confirmed: GET /api/auth/list-sessions returns ipAddress, token, userAgent (own account; on a shared demo account = other visitors).
- Free account: 402 on sat-full-01 practice, 403 Listening Test 2 audio, 403 admin export. Signed out: 401. OK.

## Content: free JLPT N5/N4 + HSK1 (content-free-jlpt-hsk.md), grammar A (content-grammar-A.md) - no wrong keys; details in files.

## Pass 4 exam flows (live, 05:37-06:00)
- Free SAT timed sitting started 05:37 as review-free (attempt cmx9i6mrn003i4ww4sd32lvwo): answer + flag saved, survive reload; reload returns to Question 1, not the question the student was on (Q3). Stop dialog is in-page, clear. No sideways scroll at 390.
- .env.local has DEV_PRACTICE_DURING_MOCK=true in main checkout and preview-3001d: locally practice mode opens during a timed sitting (block cannot be exercised on 3001).
- Chat system prompt chat-contract.ts:168: "study assistant in Education's Workspace ... Digital SAT, IELTS Academic, ЭЕШ in mathematics, physics and English, and JLPT N5/N4" (old brand name, missing TOEFL/HSK/TOPIK/chemistry/biology).
- Admin has no automatic mock access (402 on a paid ЭЕШ paper as qa-demo-01 admin) - by design? note only.
- Granted local admin to review-{eesh,sat,ielts,toefl,jlpt,hsk,topik} (3001 stopped 05:36-05:37 for it).
- ЭЕШ maths 2026 m1 matcher (attempt cmx9ia8zc0002m4w4gjzo4x7f): Cyrillic х in "(3х-10)/(х-4)" WRONG (B-02 confirmed live); "х=4" for key 4 wrong; "18 см" for key 18 wrong (unit suffix); "7 1/6" for 43/6 wrong (mixed number). Accepted: 3,0 / 6. / "2, 5" / 12.0 / 11*sqrt(19)/57 / 5-t/3 / (15-t)^3/54 / 62.5 / 0.65 / 0,0265.
- IELTS free (attempt cmx9iaoej0004m4w452gsllnu): "nine fifteen", "eighty five", "rain coat" all marked wrong (confirmed live). AI Writing band 6 on a 153-word Task 1 with deliberate errors (reasonable), about 20 s, cost about $0.005.
- IELTS result page: ring shows "4" with no % sign next to "2 / 46" (reads like a band). Speaking card says "Хяналт · 8 хариу · AI-аас санал авч болно" though nothing was recorded; "SPEAKING БИЧЛЭГҮҮД" is an empty dashed box with a mic icon and no text. Speaking panel showed "Speaking бичлэг илгээгдэхийг хүлээж байна…" 25 s after opening (TOEFL later settled to 0/5; recheck IELTS).
- TOEFL result with an open second sitting: POST grade 409 (my own second sitting; B-07/B-10 behaviour). After closing it: empty essays 0/5 "Хариулт бичээгүй тул…", no AI call. OK.
- HSK 2 result note: "Хуучин HSK 2-ийн тэнцэх босго 60% (180/300) байсан" (B-12: old HSK 2 was 200 points, pass 120).
- SAT result: raw only; skill list shows six rows (Math: only Algebra, Advanced Math visible): check whether PSDA/Geometry are cut by a top-6 limit.
- No key fields in any public stage payload (answer/answers/explanation/key/correct) for SAT, IELTS, TOEFL, JLPT, HSK, TOPIK, ЭЕШ.

## Second session (15:37-), pass 6 continued
- Free SAT sitting (review-free) settled on its own at 06:43: 1/49, listed under results. OK.
- EXAM FROM FILE (sat account, lesson_mn.txt 2 KB, 5 questions, 10 credits, ~45 s): Q2 "Дараах мэдэгдлүүдийн аль нь зөв бэ?" with options "Зөвхөн I / II ба III / I, II ба III / I ба II" and NO statements shown; tag "Сонголттой"; explanation mentions "гурав дахь мэдэгдэл". Cause: src/modules/my-exams/contracts.ts:465 downgrades a "statements" item whose prompt lacks "I." / "II." lines to kind "choice" instead of dropping it. Screenshot shots/ai_myexam_q2.jpg.
  Other four items correct and grounded in the file. Source typo "ойлгодог" (mine) copied through.
  "Цаггүй эхлэх" run shows a running clock 00:03 (elapsed) - fine. Finish with unanswered asks to confirm - fine.
- VOCAB IMPORT (words_en.txt, 8 entries, 7 credits): all 8 found; translations good; own translation kept ("meticulous - нямбай"); misspelt "recieve" kept as headword with a note in the meaning "(receive гэж зөв бичнэ)" - headword not corrected (low).
- READING LAB from pasted text (273 words, default slider -> 12 questions, 24 credits, ~60 s): TFNG 1 and 2 are sentences copied verbatim from the passage (no paraphrase); MCQ distractors weak ("Reduce the number of parks", "Urban air is cleaner"); 12 questions on 273 words = every sentence asked. No minimum words-per-question rule. Sample list: titles 01-05 in Title Case, 06-15 in sentence case; 06-15 all "Band 7+" under the caption "амар хэцүүгийн дарааллаар".
- Phone-width crawls (390: free 120, eesh 60, ielts 60, sat 50, toefl 40, jlpt 40, hsk 35, topik 35, admin 25; 320: free 70): all 200, no console errors, no broken images; one sideways scroll: /admin as a non-admin at 320 px (13 px).
- Content: SAT full 01 (147 items, 0 wrong keys), TOEFL 01 + TOPIK I 01 (0 wrong keys) -> content-sat-full-01.md, content-toefl-topik.md.
- ESSAY STUDIO full review (ielts account, the mock's Task 1, 153 words, 21 credits, done within 90 s): band 6.0 overall, TA 6.0 / CC 6.0 / LR 6.0 / GRA 5.5; quotes the essay, gives a next-level step per criterion, "three things to fix first", paragraph-by-paragraph notes; all Mongolian with English examples. Sound. Confirm dialog states the price before charging. Expert review (Anthropic) not run.
- IELTS result, Speaking with nothing recorded: settled to "Speaking 0 Band · AI үнэлгээ" (no endless wait).
- REVIEW COACH (2 calls): on il-free-6 with the answer "eighty five" it explains that the answer broke the ONE WORD AND/OR A NUMBER rule and that the loss of the mark is justified; a real IELTS marker accepts a number written in words. The coach defends a gap in the accepted-answer list. "Similar question" mode: a sound TRUE/FALSE/NOT GIVEN item (NOT GIVEN-type trap), labelled "AI-generated, ungraded".
- PRACTICE: /check reveals key + explanation only after an answer (POST), free. SAT practice assistant hint (1 call, 5 credits, 2 s): points to the contrast signal, does not reveal the answer. Sound.
- JLPT AI READING (N5 with kanji, topic Хоол, short, 8 credits, under 30 s): 6 sentences, furigana, word split, per-sentence translation toggles. Level right. Slip: sentence 1 is non-past (今日は…食べます) while 2-4 narrate the same meal in the past. "Сүүлийн 6 текст зөвхөн энэ хөтөч дээр хадгалагдана" stated.
- DeepSeek balance after all AI tests: 0.66 (started 0.67).

## Pass 9 accessibility and performance (p9_audit.py; 6 public pages, 14 signed-in pages, light and dark)
- Every page: lang=mn, one h1, one main, skip link first in tab order, visible focus ring on the first six tab stops. Heading level skipped once on /programs and once on /labs/grammar.
- Contrast below 4.5:1 (light): muted grey rgb(140,136,127) on rgb(251,250,248) = 3.39 (12 px "AI кредит" and other labels, .sampleNum on /labs/sat-math, file hints on /workspace/my-exams); the same grey on the sidebar rgb(227,225,220) = 2.70 ("Сүүлийн чатууд"; dashboard "Ажил бичээгүй" x7); on rgb(235,234,230) = 2.94 (.wsp-fine "Raw оноо…" on the SAT result, upload hint); green rgb(31,122,85) on rgb(225,237,229) = 4.39 (.wsp-choice-mark "Зөв", 87 on one result page; "Идэвхтэй" pill). Homepage sample-mock chips "R&W 1" etc.: white 11 px on blue rgb(102,120,202), about 4.1 (hand-computed; the script cannot read color(srgb …)).
- Dark: nothing flagged on the six signed-in pages and three public pages (same script limit for color() values).
- Text under 12 px: homepage 82 nodes, exam landing pages 23-37, dashboard 21.
- Performance on localhost (no network cost): TTFB 2-94 ms, LCP 20-192 ms, CLS 0-0.007. JS per page 150-196 KB transferred (about 0.5-0.6 MB unpacked); practice runner 239 KB, My exams 274 KB, result page 310 KB (1.0 MB unpacked) with 4,197 DOM nodes for a 98-question SAT. Fonts 40-65 KB, CSS 21-78 KB. Nothing slow.

## Pass 5 (rest) and pass 10
- Profile: name edit with an empty value: nothing saved, no message (native required). Password change with a wrong current password: one message for two causes "Одоогийн нууц үгээ шалгана уу. Шинэ нууц үг 12–128 тэмдэгттэй байна."; mismatch message is specific. No account deletion. "Google холбох" goes to Google's account chooser. E-mail shows "Баталгаажаагүй" with a resend button.
- Simulated failed payment on /checkout/sat-full-02: "Туршилтын төлбөр амжилтгүй. Эрх нээгдээгүй. Дахин оролдож болно." in a live region; no access granted. OK.
- Phone contact sheets (48 free-account pages at 390): no clipped headings, cards or tables. /labs/ielts-speaking is in English while the rest of the Workspace is Mongolian.
- Skill list on results = the six weakest domains with two or more questions (review.tsx:124), by design.
- Brand: no "EduLab" spelling in src; reviewed build says Edulab everywhere checked. The main checkout (c2386db9) still says "Education" because the two Edulab commits are only in preview-3001d.
- Content: JLPT N4-01 + HSK2-01 (content-jlpt-hsk-paid.md), IELTS Academic 03 (content-ielts-form.md): 0 wrong keys.
