# HSK 3.0 mock exams (HSK 1 and HSK 2): offline authoring pack

Twelve forms (HSK 1 and HSK 2, six of each), built on 2026-11-19 with Claude Code (Opus 5.5) for the 2026 HSK 3.0
paper and word list. The pack is never deployed (`.vercelignore`). Forms 01–03 replace the HSK 2.0 forms under the same
slugs (`hsk1-mock-01` … `hsk2-mock-03`). Forms 04–06 (`hsk1-mock-04` … `hsk2-mock-06`) were added the same day and are
entirely new: their items are in `_source/forms456.py`, and their pictures are drawn by `_source/scenes3.py` in each
form's own palette.

Sources: the HSK 3.0 word lists for levels 1 and 2 (300 + 200 words, hsk.wordswing.com/vocabulary, the same lists the
Workshop decks use; they equal the official lists) and the official sample paper: 汉考国际, 《新版HSK（1-6级）考试结构与样题示例》,
2025-12 (<https://confucio.unimc.it/it/certificazioni/HSK16.pdf>, pages 2–7 HSK 1, 8–13 HSK 2), with the word and
character tables of 《HSK考试大纲》 (中外语言交流合作中心, 2025-11). The pack was designed on 2026-11-19 from third-party
descriptions and checked against the sample on 2026-12-03: parts, counts, numbering and pinyin matched, except HSK 1
Listening Part 2, which was rewritten that day as the sample has it (a question is heard, 今天天气怎么样？, and the reply
that fits is chosen from three printed ones, 非常热). Every sentence, key and picture is original. Items
the 3.0 paper kept come from the HSK 2.0 forms (frozen in `_source/hsk20/`; the 2.0 packs are archived), reworded where a word left the
syllabus (`OVERRIDES` and `TEXT_FIXES` in `_source/content.py`). Forms 04–06 copy only the shared worked examples of
form 01. In every six-entry bank of these forms, one entry belongs to the worked example, as on the paper.

| Level | Listening | Reading | Writing | Minutes |
| --- | --- | --- | --- | --- |
| HSK 1 | 20: word → 3 pictures, heard question → printed reply, dialogue → picture bank, statement + question | 20: sentence → picture, question → answer, fill the blank, text + ★ question | none | 15 + 25 (40) |
| HSK 2 | 25: sentence → 3 pictures, dialogues → pictures (2 × 5), dialogue + question (10) | 25: sentence → picture, fill the blank, sentence matching (2 × 5), text + ★ question | 10: pick the missing component (5), type the character from its pinyin (5) | 20 + 30 + 10 (60) |

Every word printed or heard is checked against the deck lists in `scripts/build/language-decks/lists.mjs` (plus the names
and implied words in `build.py`). Writing answers come only from the 100 HSK 1–2 handwriting characters
(`HANDWRITING`). Practice score: 100 per section. This is not an official or equated score.

```
_source/content.py   new 3.0 items, rewrites of kept 2.0 items, Writing banks, handwriting characters
_source/forms456.py  forms 04-06 of both levels: every item, key, pinyin, explanation and picture choice
_source/scenes.py    the HSK 1 drawing library (from the 2.0 HSK 1 pack, unchanged; TOPIK and the free paper use it too)
_source/scenes2.py   the HSK 2 drawings on the same primitives (from the 2.0 HSK 2 pack, unchanged)
_source/scenes3.py   the HSK 1 and HSK 2 drawings plus 24 new scenes, and three more palettes (variants 4-6)
_source/hsk20/      frozen HSK 2.0 forms 01-03 and examples that forms 01-03 are composed from (build inputs only)
_source/build.py     compose the forms, validate, copy or draw pictures, write mock.json, manifest.json, validation-report.json
examples/            the 3.0 parts' shared example pictures
hsk1-mock-01 …/      mock.json (with answers) and images/
```

Rebuild from the repository root:

```powershell
python -B -X utf8 MockExmps/hsk-mocks/_source/build.py   # pack (stops on any validation error)
# recordings, audio revision 2 (CosyVoice 3 through VoiceStudio): only the forms whose listening text changed
& "$env:APPDATA/OmniVoice/engines/cosyvoice/CosyVoice/.venv/Scripts/python.exe" -B scripts/audio/generate-hsk-audio-v2.py <slug ...>
# hear every take (VoiceStudio's Python, pypinyin on PYTHONPATH; see the script); repeat both until it gives no new seed
python -B scripts/audio/validate-hsk-cosy.py --reseed MockExmps/hsk-mocks/audio/<slug>.lines.json
node scripts/build/build-hsk-mocks.mjs                     # site definitions, pictures and catalogue
```

Recordings: `assets/hsk-audio-v2` (audio revision 2, owner 2026-12-03: "use cosy … more realistic"). Every line is a
Fun-CosyVoice3-0.5B clone of one of three designed, synthetic reference voices in `audio/voices/` (a narrator, a woman,
a man; `scripts/audio/design-hsk-mock-voices.py`), brought to a slow HSK 1 or HSK 2 pace. `audio/<slug>.lines.json`
lists the takes and `<slug>.lines.validation.json` what Whisper still flags. Revision 1 (Kokoro,
`scripts/audio/generate-hsk3-audio.py`, `assets/hsk-audio`) is frozen: sittings started on it keep playing it.

Known limits:

- Old attempts and practice results keep their snapshot and their recordings: a sitting plays the audio revision in
  its snapshot (0 = the HSK 2.0 paper, `assets/hsk-audio-legacy`; 1 = Kokoro; 2 = CosyVoice). HSK 1 definitions are
  version 3 since Part 2 changed; HSK 2 stays 2.
- The Listening audio is synthetic (CosyVoice) and has had no human listening review (`humanListeningReview: false`).
- The rewritten HSK 1 Part 2 (30 items) had a blind solve by a second model but no teacher's review.
- HSK 1 Reading 1, form 1: the 看书 sentence reuses a 2.0 picture of a man reading a newspaper.
- Forms 04–06 were rechecked the same day (pinyin, pictures, a key-free re-read, a Whisper round trip, a blind solve by
  a second model; detail in `docs/project/exams/hsk.md`) but have had no teacher's review yet.
- Whisper is weak on single words: a flagged L1 word in a `.lines.validation.json` means "listen", not "wrong".
- The free HSK 1 half mock (`MockExmps/free`) is an HSK 3.0 paper since 2026-12-03 and is recorded by the same script
  (`--free`).
