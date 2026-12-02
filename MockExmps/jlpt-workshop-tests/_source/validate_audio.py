"""Machine check of the JLPT Workshop recordings: every spoken line is transcribed and compared with its script.

Run from the repository root with VoiceStudio's runtime Python (faster-whisper large-v3 on the GPU) and pykakasi on
PYTHONPATH (`uv pip install --target <dir> pykakasi`):
  $env:HF_HUB_CACHE="$env:LOCALAPPDATA/OmniVoice/hf_cache"; $env:HF_HUB_OFFLINE="1"; $env:PYTHONPATH="<dir>"
  & "$env:APPDATA/VoiceStudio/runtime/project/.venv/Scripts/python.exe" -B MockExmps/jlpt-workshop-tests/_source/validate_audio.py [--voices] [--tests n5-01,n4-02] [--cpu]

Each line of each test's manifest (audio/<id>.json `lines`) is read from the generator's line cache, heard by Whisper
and compared in kana (numbers read by speech.py on both sides, kanji by pykakasi on both sides). A line is flagged
when the kana differ by more than the limit, or when its length per kana is far from normal (a clipped or rambling
take). Flagged lines need a look: a real fault gets a new seed in audio/lines.json and the test is recorded again.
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
import unicodedata

HERE = Path(__file__).resolve().parent
PACK = HERE.parent
ROOT = PACK.parents[1]
sys.path.insert(0, str(HERE))
sys.stdout.reconfigure(encoding='utf-8')
import speech  # noqa: E402

AUDIO = PACK / 'audio'
CACHE = ROOT / 'artifacts' / 'voicestudio' / 'jlpt-tests-cache'
HEARD = CACHE / 'heard.json'
STEPS, DEFAULT_SEED = 10, 7
LIMIT = 0.86


def gpu_libraries():
    """CTranslate2 wants cuDNN 8 beside torch's cuDNN 9 (VoiceStudio side-loads it; see its backend/core/cudnn8.py)."""
    site = Path(sys.prefix) / 'Lib' / 'site-packages'
    for folder in [site / 'cudnn8_compat' / 'nvidia' / 'cudnn' / 'bin', site / 'torch' / 'lib']:
        if folder.exists():
            os.add_dll_directory(str(folder))
    for library in sorted(glob.glob(str(site / 'cudnn8_compat' / 'nvidia' / 'cudnn' / 'bin' / 'cudnn*64_8.dll'))):
        ctypes.CDLL(library)


def kana_of(converter, text):
    text = unicodedata.normalize('NFKC', text)
    text = speech.read_aloud(re.sub(r'(?<=\d)\s+(?=\S)|(?<=\S)\s+(?=\d)', '', text))
    hira = ''.join(item['hira'] for item in converter.convert(text))
    hira = ''.join(chr(ord(c) - 0x60) if 'ァ' <= c <= 'ヶ' else c for c in hira)
    hira = re.sub(r'[^ぁ-ゖー]', '', hira)
    # Long vowels are written in several ways (こうえん / こーえん, おおきい): compare without them.
    hira = hira.replace('ー', '')
    hira = re.sub(r'(?<=[おこそとのほもよろごぞどぼぽょ])う', '', hira)
    hira = re.sub(r'(?<=[えけせてねへめれげぜでべぺ])い', '', hira)
    hira = re.sub(r'(.)\1', r'\1', hira)
    return hira.replace('を', 'お').replace('づ', 'ず').replace('ぢ', 'じ')


def main():
    args = sys.argv[1:]
    wanted = args[args.index('--tests') + 1].split(',') if '--tests' in args else None
    cpu = '--cpu' in args
    if not cpu:
        gpu_libraries()
    from faster_whisper import WhisperModel
    import pykakasi
    import soundfile as sf
    model = WhisperModel('large-v3', device='cpu' if cpu else 'cuda', compute_type='int8' if cpu else 'float32')
    converter = pykakasi.kakasi()
    heard = json.loads(HEARD.read_text(encoding='utf-8')) if HEARD.exists() else {}

    def hear(path):
        key = path.name
        if key not in heard:
            segments, _ = model.transcribe(str(path), language='ja', beam_size=5, condition_on_previous_text=False, vad_filter=False)
            heard[key] = ''.join(segment.text for segment in segments).strip()
        return heard[key]

    def judge(path, text):
        said = hear(path)
        want, got = kana_of(converter, text), kana_of(converter, said)
        ratio = difflib.SequenceMatcher(None, want, got, autojunk=False).ratio() if want else 0.0
        pace = sf.info(str(path)).duration / max(1, len(want))
        return dict(text=text, heard=said, ratio=round(ratio, 3), pace=round(pace, 3), want=want, got=got)

    flagged, checked = [], 0
    if '--voices' in args:
        gen = {}
        exec(compile(re.search(r'VOICES = \{.*?\n\}', (HERE / 'generate_audio.py').read_text(encoding='utf-8'), re.S)[0], 'voices', 'exec'), gen)
        for path in sorted((AUDIO / 'voices').glob('*.wav')):
            result = judge(path, gen['VOICES'][path.name.split('-')[0]][1])
            print(path.name, result['ratio'], result['pace'], result['heard'])
        HEARD.write_text(json.dumps(heard, ensure_ascii=False, indent=0), encoding='utf-8')
        return
    seeds = json.loads((AUDIO / 'lines.json').read_text(encoding='utf-8')).get('seeds', {}) if (AUDIO / 'lines.json').exists() else {}
    for manifest_file in sorted(AUDIO.glob('jlpt-listening-*.json')):
        manifest = json.loads(manifest_file.read_text(encoding='utf-8'))
        if wanted and manifest['id'].split('listening-')[1] not in wanted:
            continue
        for clip, entry in manifest['clips'].items():
            file = ROOT / 'assets' / 'jlpt-tests' / entry['file']
            if not file.exists() or hashlib.sha256(file.read_bytes()).hexdigest() != entry['sha256']:
                flagged.append(dict(test=manifest['id'], clip=clip, problem='file missing or changed since its manifest'))
        for line in manifest['lines']:
            seed = seeds.get(f'{line["voice"]}|{line["text"]}', DEFAULT_SEED)
            digest = hashlib.sha256(json.dumps([manifest['voices'][line['voice']], line['text'], STEPS, seed], ensure_ascii=False).encode()).hexdigest()[:24]
            path = CACHE / f'{digest}.wav'
            if not path.exists():
                flagged.append(dict(test=manifest['id'], clip=line['clip'], problem='no cached take', text=line['text']))
                continue
            result = judge(path, line['text'])
            checked += 1
            # Very short lines (はい。 / ええ。) are judged by length only: Whisper often writes them another way.
            short = len(result['want']) <= 4
            # A short line's take is mostly its own leading and trailing silence, so its pace limit is wider.
            # A choice number or はい。 is a take of at most 3 s whatever its pace.
            slow = 0.42 if len(result['want']) >= 12 else 0.65 if not short else 3.0 / max(1, len(result['want']))
            if (not short and result['ratio'] < LIMIT) or not 0.07 <= result['pace'] <= slow:
                flagged.append(dict(test=manifest['id'], clip=line['clip'], voice=line['voice'], seed=seed, **result))
        HEARD.write_text(json.dumps(heard, ensure_ascii=False, indent=0), encoding='utf-8')
        print(f'{manifest["id"]}: checked', flush=True)
    (AUDIO / 'validation.json').write_text(json.dumps(dict(checked=checked, flagged=flagged), ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')
    for item in flagged:
        print(json.dumps({k: v for k, v in item.items() if k not in ('want', 'got')}, ensure_ascii=False))
    print(f'{checked} lines checked, {len(flagged)} flagged')


if __name__ == '__main__':
    main()
