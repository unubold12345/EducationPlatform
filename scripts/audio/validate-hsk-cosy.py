"""Machine check of the HSK CosyVoice takes (scripts/audio/hsk_cosy.py): every line is heard by Whisper and compared.

Run from the repository root with VoiceStudio's runtime Python (faster-whisper large-v3 on the GPU) and pypinyin on
PYTHONPATH (`uv pip install --target <dir> pypinyin`):
  $env:HF_HUB_CACHE="$env:LOCALAPPDATA/OmniVoice/hf_cache"; $env:HF_HUB_OFFLINE="1"; $env:PYTHONPATH="<dir>"
  & "$env:APPDATA/VoiceStudio/runtime/project/.venv/Scripts/python.exe" -B scripts/audio/validate-hsk-cosy.py [--reseed] [--cpu] <lines.json> ...

A lines file is what a generator writes: {"lines": [{"ref", "voice", "text", "seed", "take"}]} (the take is the cached
wav's name in artifacts/voicestudio/hsk-cosy-cache). Each take is transcribed and compared as pinyin (pypinyin on both
sides, so 他 / 她 and other homophones do not count; the ratio without tones decides, tones are reported). A line is
flagged when the pinyin differs by more than the limit or its sound per syllable is far from normal (clipped, or
rambling on after the line). Lines of up to three syllables (a single word, 第三题) are heard with a prompt that expects a word and get
a lower limit: Whisper is weak on isolated words, so a flag there means "look", not "wrong".
--reseed gives every flagged line its next seed in scripts/audio/hsk-cosy-lines.json; run the generator again, then
this again, until nothing new is flagged (a line that has used every seed keeps the best-heard one and stays listed).
Transcripts are cached by take. Writes <lines file stem>.validation.json beside each lines file.
"""
import ctypes
import difflib
import glob
import json
import os
from pathlib import Path
import re
import sys

import numpy as np

ROOT = Path(__file__).resolve().parents[2]
sys.stdout.reconfigure(encoding='utf-8')
CACHE = ROOT / 'artifacts' / 'voicestudio' / 'hsk-cosy-cache'
HEARD = CACHE / 'heard.json'
SEEDS_FILE = ROOT / 'scripts' / 'audio' / 'hsk-cosy-lines.json'
SEED_ROUND = [7, 23, 11, 3, 42, 5]
LIMIT, SHORT_LIMIT = 0.86, 0.6
DIGITS = dict(zip('0123456789', '零一二三四五六七八九'))


def gpu_libraries():
    """CTranslate2 wants cuDNN 8 beside torch's cuDNN 9 (VoiceStudio side-loads it; see its backend/core/cudnn8.py)."""
    site = Path(sys.prefix) / 'Lib' / 'site-packages'
    for folder in [site / 'cudnn8_compat' / 'nvidia' / 'cudnn' / 'bin', site / 'torch' / 'lib']:
        if folder.exists():
            os.add_dll_directory(str(folder))
    for library in sorted(glob.glob(str(site / 'cudnn8_compat' / 'nvidia' / 'cudnn' / 'bin' / 'cudnn*64_8.dll'))):
        ctypes.CDLL(library)


def number_cn(n):
    """0-9999 as read aloud (Whisper writes 第3题, 180块)."""
    if n < 10:
        return DIGITS[str(n)]
    out, zero = '', False
    for unit, name in ((1000, '千'), (100, '百'), (10, '十'), (1, '')):
        digit, n = divmod(n, unit)
        if digit:
            out += ('零' if zero and out else '') + ('' if unit == 10 and digit == 1 and not out else DIGITS[str(digit)]) + name
            zero = False
        else:
            zero = bool(out)
    return out


def syllables(text, tones):
    from pypinyin import Style, lazy_pinyin
    text = re.sub(r'\d+', lambda m: number_cn(int(m[0])) if int(m[0]) < 10000 else ''.join(DIGITS[c] for c in m[0]), text)
    text = ''.join(c for c in text if '㐀' <= c <= '鿿')
    out = lazy_pinyin(text, style=Style.TONE3 if tones else Style.NORMAL, neutral_tone_with_five=True, errors='ignore')
    # 儿 after a syllable is one sound with it (哪儿 nǎr), and Whisper writes it or not. 两 and 二 are one number to Whisper.
    return ['er' if s == 'liang' else s for s, c in zip(out, text) if c != '儿']


def main():
    args = sys.argv[1:]
    reseed, cpu = '--reseed' in args, '--cpu' in args
    files = [Path(a) for a in args if not a.startswith('--')]
    if not cpu:
        gpu_libraries()
    from faster_whisper import WhisperModel
    import soundfile as sf
    model = WhisperModel('large-v3', device='cpu' if cpu else 'cuda', compute_type='int8' if cpu else 'float32')
    heard = json.loads(HEARD.read_text(encoding='utf-8')) if HEARD.exists() else {}
    seeds_doc = json.loads(SEEDS_FILE.read_text(encoding='utf-8')) if SEEDS_FILE.exists() else {'seeds': {}}
    seeds = seeds_doc.setdefault('seeds', {})
    scores = seeds_doc.setdefault('heard', {})  # "<ref stem>|<text>" -> {seed: ratio}: what each tried seed scored

    def judge(line):
        path = CACHE / f'{line["take"]}.wav'
        if not path.exists():
            return dict(problem='no cached take')
        want = syllables(line['text'], False)
        short = len(want) <= 3
        if line['take'] not in heard:
            prompt = '以下是普通话的词语。' if short else '以下是普通话的句子。'
            segments, _ = model.transcribe(str(path), language='zh', beam_size=5, condition_on_previous_text=False, vad_filter=False, initial_prompt=prompt)
            heard[line['take']] = ''.join(segment.text for segment in segments).strip()
        said = heard[line['take']]
        ratio = difflib.SequenceMatcher(None, want, syllables(said, False), autojunk=False).ratio()
        tones = difflib.SequenceMatcher(None, syllables(line['text'], True), syllables(said, True), autojunk=False).ratio()
        # Seconds of sound per syllable, silence at both ends left out: a take that says its line and then goes on
        # (a breath, a hum, a second try) is heard correctly by Whisper, so only its length gives it away.
        audio, rate = sf.read(str(path), dtype='float32')
        loud = np.where(np.abs(audio) > 0.01 * max(float(np.abs(audio).max()), 1e-4))[0]
        sound = (loud[-1] - loud[0]) / rate if len(loud) else 0.0
        pace = sound / max(1, len(want))
        slow = 0.9 if len(want) == 1 else 0.6 if len(want) <= 3 else 0.55
        ok = bool(ratio >= (SHORT_LIMIT if short else LIMIT) and 0.1 <= pace <= slow)
        return dict(heard=said, ratio=round(ratio, 3), tones=round(tones, 3), pace=round(float(pace), 3), short=short, ok=ok)

    total_flagged = total_reseeded = 0
    for file in files:
        lines = json.loads(file.read_text(encoding='utf-8'))['lines']
        flagged = []
        for line in lines:
            result = judge(line)
            if result.get('ok'):
                continue
            key = f'{Path(line["ref"]).stem}|{line["text"]}'
            entry = dict(line, **result)
            if reseed and 'ratio' in result:
                tried = scores.setdefault(key, {})
                tried[str(line['seed'])] = result['ratio'] if 0.1 <= result['pace'] else 0.0
                untried = [seed for seed in SEED_ROUND if str(seed) not in tried]
                if untried:
                    seeds[key] = untried[0]
                    entry['nextSeed'] = untried[0]
                    total_reseeded += 1
                else:
                    best = max(tried, key=lambda seed: tried[seed])
                    seeds[key] = int(best)
                    entry['keptSeed'] = int(best)
                    if int(best) != line['seed']:
                        total_reseeded += 1
            flagged.append(entry)
        out = file.with_name(file.name.replace('.json', '') + '.validation.json')
        out.write_text(json.dumps(dict(checked=len(lines), flagged=flagged), ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')
        HEARD.write_text(json.dumps(heard, ensure_ascii=False, indent=0), encoding='utf-8')
        for item in flagged:
            print(file.stem, json.dumps({k: item.get(k) for k in ('voice', 'text', 'heard', 'ratio', 'tones', 'pace', 'seed', 'nextSeed', 'keptSeed', 'problem')}, ensure_ascii=False))
        total_flagged += len(flagged)
        print(f'{file.stem}: {len(lines)} lines, {len(flagged)} flagged', flush=True)
    if reseed:
        SEEDS_FILE.write_text(json.dumps(seeds_doc, ensure_ascii=False, indent=1, sort_keys=True) + '\n', encoding='utf-8', newline='\n')
    print(f'TOTAL flagged {total_flagged}, new seeds {total_reseeded}')


if __name__ == '__main__':
    main()
