# Mock sittings, 2026-12-05

Owner request: "Take all mocks in realtime, and note the problems then fix it." Done by Claude Code (Fable 5.2).

Every one of the 270 mocks (260 full, 10 free) was sat on the running site. Sitting all of them at their real length
would take about 430 hours, so the work was split into four passes. Only problems that were reproduced are listed, and
each fix has a check that failed before it. Result: four problems, all fixed; one design question left for the owner.

## Passes

| # | Pass | What was done | Result |
| --- | --- | --- | --- |
| 1 | Grading, offline | Every mock and every route through the grading code with its own key in every box; the save validator on every stage | 270 mocks, 18,509 keyed questions (367 more are essays or speaking): every key marked right, no blank marked right, no sitting that cannot finish |
| 2 | Live sitting, all mocks | Start, read each stage, save the key, close the stage, finish and read the result through the site's own API (admin skip instead of waiting). SAT and TOEFL also on their lower routes | 270 sittings (plus 19 lower-route): no failed start, save, stage or result; stage lengths, question counts and marks as defined; no key sent to the page; 3,107 pictures and figures load |
| 3 | Recordings | Every recording file measured against the length its timeline assumes | 542 files: none missing, all within 0.5 s, every Listening stage long enough for its recordings |
| 4 | Real clock, in a browser | Sixteen sittings as student accounts, no skip, answered through the page: SAT 02, IELTS 03 and 08, TOEFL 01 and 05, ЭЕШ 2026 (one per subject), JLPT N5 02 and N4 02, HSK 1 02 and HSK 2 02, TOPIK I 02 and II 02 | All sixteen finished by themselves; found M-03 and M-04; see "Real-clock run" |

## Problems found and fixed

### M-01 · High · the Listening recording stays silent when the sitting is opened in a new tab

**Reproduced** 18 times out of 18 for IELTS and TOPIK (`LockedListeningPlayer`, also used by JLPT and HSK) and 3 times
out of 7 for TOEFL (`ClipPlayer`).

A sitting opened by its address (a new tab, a link back, a restored tab, a phone that reloaded the page) arrives from the
server with the audio element already in it. On a tab's first load the recording's metadata is there about 10 to 250 ms
before React starts listening, so `loadedmetadata` has passed and nothing calls `play()`. The clock runs, the recording's
position follows it, but there is no sound and no reconnect button: the student loses the rest of that part (the whole
clip in TOEFL). A plain refresh in the same tab is faster and usually wins, which is why the existing checks passed.

**Fix** `src/modules/exams/listening-section.tsx` and `src/modules/exams/toefl/section.tsx`: an effect also starts the
recording from the element's own `readyState`; a refused autoplay still shows its button.

**Checks** `tests/exams_smoke.py` (IELTS in a new tab) and `tests/toefl_smoke.py` (a long clip in a new tab on a slowed
CPU; `tests/mock_fixture.mjs elapsed` places the stage). Both failed before the fix and pass after it.

### M-02 · Medium · practice mode: wrong clock, and a question's recording plays from the start of the track

**Reproduced** 12 times out of 12 (JLPT N5 01, HSK 1 01, IELTS 03 practice pages opened in a new tab).

The same cause in `PracticePlayer` (`src/modules/exam-practice/listening-view.tsx`): the length and the slice's start were
set only in the `loadedmetadata` handler. On a tab's first load the IELTS player showed "0:00 / 0:00" with a dead seek
bar, and a JLPT or HSK question's Play started at 0:00 of the part's track instead of that question's own start (HSK 1
Mock 01 question 1 should start at 0:24).

**Fix** an effect reads the length and seeks to the slice's start from the element's state.

**Check** `tests/jlpt_smoke.py` opens the practice page in a new tab and expects the player at the slice's start. Failed
before the fix.

### M-03 · High · a sitting left open blocks AI grading, the Writing Lab and the Speaking Lab

**Reproduced** live on the real-clock accounts (both IELTS and both TOEFL results) and by the new check.

A student who started a mock and never came back to it keeps that sitting as "in progress" in the database after its time
has run out, until something reads it. AI grading of a later mock (`ai-grading/service.ts`), the Writing Lab and the
Speaking Lab asked the database for any "in progress" row instead of using the shared check (`activeTimedSitting`, which
settles such sittings first), so they answered "finish your open sitting first" (409 / 403) although nothing was open. The
Writing and Speaking grades of the finished mock never arrived. Reading the old sitting once made the refusal go away.

**Fix** the three services call `activeTimedSitting`. A sitting that is really open still blocks them.

**Check** `tests/exams_smoke.py`: a finished free IELTS mock, a second sitting moved three days back
(`tests/mock_fixture.mjs abandoned`), then the result page's retry and one call to each lab. Failed before each fix.

### M-04 · Medium · a refused AI grade shows "grading… 1–2 minutes" for ever

**Reproduced** on the result pages of the real-clock IELTS and TOEFL sittings and by the new check.

When the grading request is refused before a grade is saved (another sitting is open, AI not connected, a network error),
the page showed the reason for at most five seconds. The next read of the grades answered "no grade yet" and replaced it
with the spinner «AI үнэлж байна… ихэвчлэн 1–2 минут», with no retry, for as long as the page stayed open.

**Fix** `src/modules/exams/ai-grading/panel.tsx` keeps the refusal and its «Дахин оролдох» button until the student asks
again, and stops re-reading for that part.

**Check** `tests/exams_smoke.py`: with another sitting open the reason is still there after seven seconds, with its retry.

## Real-clock run

Sixteen sittings ran side by side for three hours on a production build (`next start`), each in its own browser page as a
student account, with no skip. All sixteen ended by themselves at the server's deadline and opened their result page.

| Sitting | Length | Answered through the page | Marked right |
| --- | --- | --- | --- |
| SAT Full Mock 02 | 2 h 14 min | 98 of 98 | 98 |
| IELTS Academic 03, 08 | 2 h 45 min | 80 of 80 keyed (essays and speaking left blank) | 80, 80 |
| TOEFL 01, 05 | 1 h 25 min | 67 (Reading choices, all of Listening) | 65, 66: see "Seen, not changed" |
| ЭЕШ 2026: M2, P2, C2, B2, E2 | 80–100 min | every choice question: 36, 46, 40, 46, 67 | all |
| JLPT N5 02, N4 02 | 75, 95 min | 67, 85 (all) | all |
| HSK 1 02, HSK 2 02 | 40, 55 min | 40 (all), 55 of 60 | all |
| TOPIK I 02, II 02 | 100, 180 min | 70 (all), 100 of 104 | all |

- **Clock and stages.** Every stage closed on the server's time and the page moved on within the driver's five-second
  look, except during the database drops below. The shown clock stayed within 1.3 s of the server's deadline.
- **Recordings.** In all twelve Listening stages every sample (one each 15 s) found the right recording playing at the
  right position (never more than 1.0 s off), from the first second, across part changes, and again after a refresh.
- **Saved answers.** At the end, what the page showed and what the server had saved were the same in every sitting but the
  three TOEFL answers below.
- **Not entered by the driver:** ЭЕШ typed answers, TOEFL gap fills and Build a Sentence, five HSK 2 and four TOPIK II
  items of other shapes, essays and speaking. Their keys were checked in passes 1 and 2. Autoplay was allowed by a browser
  flag, so the browser's own autoplay block was not part of this run (the reconnect button covers it; `exams_smoke.py`).
- **Local database drops.** At minutes 29–32, 41, 55 and 88 the local database (one connection) answered "timeout
  exceeded when trying to connect" under sixteen parallel sittings. Pages showed «Холболт тасарсан байна», saved again by
  themselves, and stages that ended inside a drop moved on 5 to 40 s late. This is the local database, not the hosted one.

## Seen, not changed

- **TOEFL Listening: an answer chosen in time is lost if its save fails.** Three answers (TOEFL 01 questions 3 and 8, TOEFL
  05 question 9) were chosen inside their answer window while the local database was down. The page saved again a few
  seconds later, after the window had closed, and the server dropped them as late: they are blank on the result. The
  server refuses late answers on purpose (the page's clock cannot be trusted), so this is the owner's decision: keep it,
  or accept a windowed answer for some seconds longer when an earlier save of the same sitting failed.
  *2026-12-06:* the page now gives up a stalled save sooner and retries faster while such a window is closing
  ([assessments](../project/assessments.md#answers-held-on-the-device-owner-request-2026-12-06)); the server rule is unchanged.

## Not problems

- SAT keys list forms such as "0.4706" that do not fit the 5-character answer box. The box accepts ".4706" and the same
  key lists it, so nothing a student can type is refused.
- IELTS Listening questions appear in two stages (Listening and the final answer check) with the same ids: by design,
  each is marked once.

## Checks run after the fixes

`npm run check -- core toefl jlpt hsk topik free practice mocks writing` passed: lint, typecheck, 631 unit tests and the
browser suites browser, accounts, exams, toefl, jlpt, hsk, topik, free_mocks, exam_practice, additional_exams, writing_lab
and writing_expert. `tests/mock-grading.test.mjs` pinned the old open-sitting query by its text and now pins the shared
check. Not run: the other browser groups (their code was not touched) and the Speaking Lab suite, which is outside the
groups.

## Left on the machine

Local database only: about 310 finished test sittings on `review-*-1205@example.invalid`, and seven student accounts
`rt-*-1205@example.invalid` with simulated plans, their sixteen real-clock sittings and a few trial sittings. No AI provider
was called: the test server pointed DeepSeek and Anthropic at a closed local port.
