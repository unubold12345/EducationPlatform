"""Machine check of the HSK Workshop recordings: every spoken line is transcribed and compared with its script.

Run from the repository root with VoiceStudio's runtime Python (faster-whisper large-v3 on the GPU) and pypinyin on
PYTHONPATH (`uv pip install --target <dir> pypinyin`):
  $env:HF_HUB_CACHE="$env:LOCALAPPDATA/OmniVoice/hf_cache"; $env:HF_HUB_OFFLINE="1"; $env:PYTHONPATH="<dir>"
  & "$env:APPDATA/VoiceStudio/runtime/project/.venv/Scripts/python.exe" -B MockExmps/hsk-workshop-tests/_source/validate_audio.py [--voices] [--tests 1-01,2-03] [--cpu]

Each line of each test's manifest (audio/<id>.json `lines`) is read from the generator's line cache, heard by Whisper
and compared as pinyin (pypinyin on both sides, so 他 / 她 and other homophones do not count; `ratio` without tones
decides, `tones` is reported). A line is flagged when the pinyin differs by more than the limit, or when its length
per syllable is far from normal (a clipped or rambling take). Lines of up to three syllables (a single word, 第三题)
are heard with a prompt that expects a word and get a lower limit: Whisper is weak on isolated words, so a flag there
means "look", not "wrong". A real fault gets a new seed in audio/lines.json and the test is recorded again.
Transcripts are cached by file, so a rerun only hears new takes. Writes audio/validation.json. It also checks that
every clip file exists and matches its manifest hash. --voices checks the five reference clips instead.
"""
import ctypes
import difflib
import glob
import hashlib
import json
import os
from pathlib import Path
import re
import sys

HERE = Path(__file__).resolve().parent
PACK = HERE.parent
ROOT = PACK.parents[1]
sys.stdout.reconfigure(encoding='utf-8')

AUDIO = PACK / 'audio'
CACHE = ROOT / 'artifacts' / 'voicestudio' / 'hsk-tests-cache'
HEARD = CACHE / 'heard.json'
STEPS, DEFAULT_SEED = 10, 7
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
    """0-9999 as read aloud (Whisper writes 第3题, 180块): 一百八十, 一百零五, 两 is not used."""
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
    # 儿 after a syllable is one sound with it (哪儿 nǎr), and Whisper writes it or not.
    return [s for s, c in zip(out, text) if c != '儿']


def main():
    args = sys.argv[1:]
    wanted = args[args.index('--tests') + 1].split(',') if '--tests' in args else None
    cpu = '--cpu' in args
    if not cpu:
        gpu_libraries()
    from faster_whisper import WhisperModel
    import soundfile as sf
    model = WhisperModel('large-v3', device='cpu' if cpu else 'cuda', compute_type='int8' if cpu else 'float32')
    heard = json.loads(HEARD.read_text(encoding='utf-8')) if HEARD.exists() else {}

    def hear(path, short):
        key = path.name
        if key not in heard:
            prompt = '以下是普通话的词语。' if short else '以下是普通话的句子。'
            segments, _ = model.transcribe(str(path), language='zh', beam_size=5, condition_on_previous_text=False, vad_filter=False, initial_prompt=prompt)
            heard[key] = ''.join(segment.text for segment in segments).strip()
        return heard[key]

    def judge(path, text):
        want = syllables(text, False)
        short = len(want) <= 3
        said = hear(path, short)
        got = syllables(said, False)
        ratio = difflib.SequenceMatcher(None, want, got, autojunk=False).ratio() if want else 0.0
        tones = difflib.SequenceMatcher(None, syllables(text, True), syllables(said, True), autojunk=False).ratio() if want else 0.0
        pace = sf.info(str(path)).duration / max(1, len(want))
        return dict(text=text, heard=said, ratio=round(ratio, 3), tones=round(tones, 3), pace=round(pace, 3), short=short)

    flagged, checked = [], 0
    if '--voices' in args:
        gen = {}
        exec(compile(re.search(r'VOICES = \{.*?\n\}', (HERE / 'generate_audio.py').read_text(encoding='utf-8'), re.S)[0], 'voices', 'exec'), gen)
        for path in sorted((AUDIO / 'voices').glob('*.wav')):
            result = judge(path, gen['VOICES'][path.name.split('-')[0]][1])
            print(path.name, result['ratio'], result['tones'], result['pace'], result['heard'])
        HEARD.write_text(json.dumps(heard, ensure_ascii=False, indent=0), encoding='utf-8')
        return
    seeds = json.loads((AUDIO / 'lines.json').read_text(encoding='utf-8')).get('seeds', {}) if (AUDIO / 'lines.json').exists() else {}
    for manifest_file in sorted(AUDIO.glob('hsk-listening-*.json')):
        manifest = json.loads(manifest_file.read_text(encoding='utf-8'))
        if wanted and manifest['id'].split('listening-')[1] not in wanted:
            continue
        for clip, entry in manifest['clips'].items():
            file = ROOT / 'assets' / 'hsk-tests' / entry['file']
            if not file.exists() or hashlib.sha256(file.read_bytes()).hexdigest() != entry['sha256']:
                flagged.append(dict(test=manifest['id'], clip=clip, problem='file missing or changed since its manifest'))
        seen = set()
        for line in manifest['lines']:
            if (line['voice'], line['text']) in seen:  # every item is read twice from one take
                continue
            seen.add((line['voice'], line['text']))
            seed = seeds.get(f'{line["voice"]}|{line["text"]}', DEFAULT_SEED)
            digest = hashlib.sha256(json.dumps([manifest['voices'][line['voice']], line['text'], STEPS, seed], ensure_ascii=False).encode()).hexdigest()[:24]
            path = CACHE / f'{digest}.wav'
            if not path.exists():
                flagged.append(dict(test=manifest['id'], clip=line['clip'], problem='no cached take', text=line['text']))
                continue
            result = judge(path, line['text'])
            checked += 1
            count = len(syllables(line['text'], False))
            # A short take is mostly its own leading and trailing silence, so its pace limit is wider.
            slow = 0.5 if count >= 8 else 0.8 if count > 3 else 3.0 / max(1, count)
            if result['ratio'] < (SHORT_LIMIT if result['short'] else LIMIT) or not 0.1 <= result['pace'] <= slow:
                flagged.append(dict(test=manifest['id'], clip=line['clip'], voice=line['voice'], seed=seed, **result))
        HEARD.write_text(json.dumps(heard, ensure_ascii=False, indent=0), encoding='utf-8')
        print(f'{manifest["id"]}: checked', flush=True)
    (AUDIO / 'validation.json').write_text(json.dumps(dict(checked=checked, flagged=flagged), ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')
    for item in flagged:
        print(json.dumps(item, ensure_ascii=False))
    print(f'{checked} lines checked, {len(flagged)} flagged')


if __name__ == '__main__':
    main()
