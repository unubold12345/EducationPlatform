"""Record the HSK mocks' listening audio, revision 2 (CosyVoice 3; owner, 2026-12-03: "use cosy … more realistic").

HSK 1 and HSK 2, forms 01-06 (MockExmps/hsk-mocks). One track per listening part (HSK 1: four parts, 20 items; HSK 2:
three parts, 25 items), every item read twice, as on the paper: the same track plan as revision 1
(scripts/audio/generate-hsk3-audio.py, Kokoro), whose files in assets/hsk-audio stay for sittings started on them.
Every line is a CosyVoice clone of one of three designed voices (scripts/audio/hsk_cosy.py; a man narrator, a woman,
a man: MockExmps/hsk-mocks/audio/voices). From the repository root, after the pack's build.py:
  & "$env:APPDATA/OmniVoice/engines/cosyvoice/CosyVoice/.venv/Scripts/python.exe" -B scripts/audio/generate-hsk-audio-v2.py [slug ...]
`--free` records the free half paper hsk1-free instead (MockExmps/free/hsk/hsk1-free.json, HSK 3.0 since 2026-12-03),
into the same folder and catalogue; its HSK 2.0 recording stays in assets/free-audio for sittings of that paper.
Then scripts/audio/validate-hsk-cosy.py --reseed MockExmps/hsk-mocks/audio/<slug>.lines.json … and this again until no
new seed is given; then node scripts/build/build-hsk-mocks.mjs.

Writes assets/hsk-audio-v2/<slug>-part-P.mp3 and <slug>-audio.json (provenance, hashes), the lines the validator hears
(MockExmps/hsk-mocks/audio/<slug>.lines.json) and the slug's answer-free item timings in
src/modules/exams/hsk/audio-catalog-v2.json.
"""
import hashlib
import json
from pathlib import Path
import sys

import numpy as np

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(HERE))
import hsk_cosy  # noqa: E402

PACK = ROOT / 'MockExmps' / 'hsk-mocks'
VOICE_DIR = PACK / 'audio' / 'voices'
OUT = ROOT / 'assets' / 'hsk-audio-v2'
CATALOG = ROOT / 'src' / 'modules' / 'exams' / 'hsk' / 'audio-catalog-v2.json'
RATE = hsk_cosy.RATE
GAIN = 1.55
NARRATOR = 'narrator'
# Seconds after the first and the second reading; the Listening stage length (minutes) the track must leave time in.
GAPS = {1: (5.0, {1: 8.0, 2: 10.0, 3: 10.0, 4: 10.0}), 2: (3.0, {1: 8.0, 2: 8.0, 3: 10.0})}
STAGE_MINUTES = {1: 15, 2: 20}
LEVEL_HAN = {1: '一', 2: '二'}
HAN_DIGITS = '零一二三四五六七八九'
PART_NAMES = ['一', '二', '三', '四']


def number_han(n):
    if n < 10:
        return HAN_DIGITS[n]
    tens, ones = divmod(n, 10)
    return ('' if tens == 1 else HAN_DIGITS[tens]) + '十' + (HAN_DIGITS[ones] if ones else '')


def stable(value):
    return json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(',', ':'))


def build(takes, slug):
    if slug == FREE_SLUG:
        source, stage_seconds = free_as_pack()
    else:
        source = json.loads((PACK / slug / 'mock.json').read_text(encoding='utf-8'))
        stage_seconds = STAGE_MINUTES[source['level']] * 60
    level, number = source['level'], source['number']
    item_id = (lambda n: f'{FREE_SLUG}-{n:02}') if slug == FREE_SLUG else (lambda n: f'hsk{level}-{number:02}-{n:02}')
    first_gap, second_gaps = GAPS[level]
    listening = next(stage for stage in source['stages'] if stage['id'] == 'hsk-l')
    parts = {}
    for entry in listening['sets']:
        parts.setdefault(int(entry['key'][1]), []).append(entry)
    takes.lines = {}
    tracks, questions = [], {}
    for part, sets in sorted(parts.items()):
        chunks = []
        length = lambda: sum(len(c) for c in chunks) / RATE  # noqa: E731

        def speak(turns, gap_after):
            for i, (text, role) in enumerate(turns):
                chunks.append(takes.say(text, role, level))
                chunks.append(hsk_cosy.silence(0.55 if i < len(turns) - 1 else gap_after))

        def turns_of(item):
            return [(turn['text'], turn['role']) for turn in item['turns']]

        if part == 1:
            speak([(f'汉语水平考试{LEVEL_HAN[level]}级模拟考试。听力考试现在开始。', NARRATOR)], 2.0)
        count = sum(len(entry['items']) for entry in sets)
        speak([(f'第{PART_NAMES[part - 1]}部分，一共{number_han(count)}个题，每题听两次。', NARRATOR), (sets[0]['audio'][0], NARRATOR)], 1.5)
        example = sets[0].get('example')
        if example and example.get('turns'):
            speak([('例如：', NARRATOR)], 0.6)
            speak(turns_of(example), 2.5)
            speak(turns_of(example), 3.0)
        for set_index, entry in enumerate(sets):
            if set_index:
                first, last = entry['items'][0]['n'], entry['items'][-1]['n']
                speak([(f'现在开始第{number_han(first)}到{number_han(last)}题。', NARRATOR)], 1.5)
            for item in entry['items']:
                start = length()
                speak([(f"第{number_han(item['n'])}题。", NARRATOR)], 0.8)
                turns = turns_of(item)
                speak(turns, first_gap)
                speak(turns, 0.01)
                questions[item_id(item['n'])] = {'start': round(start, 3), 'end': round(length(), 3), 'part': part}
                chunks.append(hsk_cosy.silence(second_gaps[part]))
        if part == max(parts):
            speak([('听力考试现在结束。', NARRATOR)], 2.0)
        filename = f'{slug}-part-{part}.mp3'
        seconds = hsk_cosy.write_mp3(np.concatenate(chunks) * GAIN, OUT / filename)
        tracks.append({'part': part, 'file': filename, 'seconds': round(seconds, 3), 'sha256': hashlib.sha256((OUT / filename).read_bytes()).hexdigest(), 'scriptSha256': hashlib.sha256(stable(sets).encode()).hexdigest()})
        print(f'FINISHED {filename}: {seconds:.1f}s', flush=True)
    total = sum(track['seconds'] for track in tracks)
    assert total < stage_seconds - 60, f'{slug}: {total:.0f} s leaves under a minute of the {stage_seconds}-second Listening stage'
    manifest = {'slug': slug, 'paper': 'HSK 3.0', 'audioRevision': 2, 'source': hsk_cosy.SOURCE, 'modelUrl': hsk_cosy.MODEL_URL,
                'voices': {role: path.name for role, (path, _) in takes.refs.items()},
                'readings': f'Every item twice: {first_gap:g} s after the first reading, then {", ".join(f"{s:g} s (Part {p})" for p, s in second_gaps.items())}.',
                'parts': tracks, 'humanListeningReview': False}
    (OUT / f'{slug}-audio.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n', encoding='utf-8', newline='\n')
    (PACK / 'audio' / f'{slug}.lines.json').write_text(json.dumps({'slug': slug, 'lines': takes.line_list()}, ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')
    print(f'{slug}: {total:.0f} s', flush=True)
    return {'seconds': [track['seconds'] for track in tracks], 'questions': questions}


FREE = ROOT / 'MockExmps' / 'free' / 'hsk' / 'hsk1-free.json'
FREE_SLUG = 'hsk1-free'


def free_as_pack():
    """The free half paper (site-shaped JSON, MockExmps/free/_source/hsk1.py) as the listening sets build() reads.

    Its worked examples and task lines are the paid HSK 1 mocks' shared ones, so they are taken from hsk1-mock-01. A
    line's speaker is its 女/男 prefix; a statement before 问：他… is the man's, before 问：她… the woman's; other
    single lines alternate (odd items the woman, even the man).
    """
    paper = json.loads(FREE.read_text(encoding='utf-8'))
    shared = {entry['key']: entry for entry in next(stage for stage in json.loads((PACK / 'hsk1-mock-01' / 'mock.json').read_text(encoding='utf-8'))['stages'] if stage['id'] == 'hsk-l')['sets']}
    stage = next(stage for stage in paper['stages'] if stage['id'] == 'hsk-l')
    sets = []
    for group in stage['groups']:
        key = 'L' + group['id'][-1]
        items = []
        for question in (q for q in stage['questions'] if q['groupId'] == group['id']):
            texts = question['listening']['script'].split('\n')[0::2]
            n, turns = int(question['number']), []
            for index, text in enumerate(texts):
                if text[:2] in ('女：', '男：'):
                    turns.append({'text': text[2:], 'role': 'woman' if text[0] == '女' else 'man'})
                elif text.startswith('问：'):
                    turns.append({'text': text, 'role': NARRATOR})
                else:
                    asked = texts[index + 1] if index + 1 < len(texts) else ''
                    turns.append({'text': text, 'role': 'man' if asked.startswith('问：他') else 'woman' if asked.startswith('问：她') or n % 2 else 'man'})
            items.append({'n': n, 'turns': turns})
        sets.append({'key': key, 'audio': shared[key]['audio'], 'example': shared[key]['example'], 'items': items})
    return {'level': 1, 'number': 0, 'stages': [{'id': 'hsk-l', 'sets': sets}]}, stage['seconds']


def main():
    args = sys.argv[1:]
    free = '--free' in args
    slugs = [a for a in args if a != '--free'] or ([] if free else [f'hsk{level}-mock-{number:02}' for level in (1, 2) for number in range(1, 7)])
    voices = json.loads((VOICE_DIR / 'voices.json').read_text(encoding='utf-8'))
    takes = hsk_cosy.Takes({role: (VOICE_DIR / entry['file'], entry['text']) for role, entry in voices.items()})
    OUT.mkdir(parents=True, exist_ok=True)
    for slug in slugs + ([FREE_SLUG] if free else []):
        timings = build(takes, slug)
        catalog = json.loads(CATALOG.read_text(encoding='utf-8')) if CATALOG.exists() else {}
        catalog[slug] = timings
        CATALOG.write_text(json.dumps(dict(sorted(catalog.items())), indent=2) + '\n', encoding='utf-8', newline='\n')
    print(f'{takes.made} new takes', flush=True)


if __name__ == '__main__':
    main()
