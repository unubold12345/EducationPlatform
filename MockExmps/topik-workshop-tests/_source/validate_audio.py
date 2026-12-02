"""Machine check of the TOPIK Workshop recordings: every spoken line is transcribed and compared with its script.

Run from the repository root with VoiceStudio's runtime Python (faster-whisper large-v3 on the GPU):
  $env:HF_HUB_CACHE="$env:LOCALAPPDATA/OmniVoice/hf_cache"; $env:HF_HUB_OFFLINE="1"
  & "$env:APPDATA/VoiceStudio/runtime/project/.venv/Scripts/python.exe" -B MockExmps/topik-workshop-tests/_source/validate_audio.py [--voices] [--tests 1-01,2-03] [--cpu]

Each line of each test's manifest (audio/<id>.json `lines`) is read from the generator's line cache, heard by Whisper
and compared letter by letter (Hangul broken into its jamo, so 예요 / 에요 or a changed final consonant costs little).
Whisper writes numbers as digits (3시, 5천 원): each digit group is tried in its Sino-Korean and native readings and
the best fit counts. A line is flagged when it differs by more than the limit, or when its length per syllable is far
from normal (a clipped or rambling take). Lines of up to three syllables (일 번.) get a lower limit. Known false
flags: loanwords heard in Latin letters, homophones (무리다 / 물이다), an unreleased final stop before a pause. A real
fault gets a new seed in audio/lines.json and the test is recorded again. Transcripts are cached by file, so a rerun
only hears new takes. Writes audio/validation.json. It also checks that every clip file exists and matches its
manifest hash. --voices checks the five reference clips instead.
"""
import ctypes
import difflib
import glob
import hashlib
import itertools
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
CACHE = ROOT / 'artifacts' / 'voicestudio' / 'topik-tests-cache'
HEARD = CACHE / 'heard.json'
STEPS, DEFAULT_SEED = 10, 7
LIMIT, SHORT_LIMIT = 0.86, 0.6
SINO = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구']
NATIVE_ONES = ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉']
NATIVE_TENS = ['', '열', '스물', '서른', '마흔', '쉰', '예순', '일흔', '여든', '아흔']
LEADS = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'
VOWELS = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'
TAILS = ' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'


def gpu_libraries():
    """CTranslate2 wants cuDNN 8 beside torch's cuDNN 9 (VoiceStudio side-loads it; see its backend/core/cudnn8.py)."""
    site = Path(sys.prefix) / 'Lib' / 'site-packages'
    for folder in [site / 'cudnn8_compat' / 'nvidia' / 'cudnn' / 'bin', site / 'torch' / 'lib']:
        if folder.exists():
            os.add_dll_directory(str(folder))
    for library in sorted(glob.glob(str(site / 'cudnn8_compat' / 'nvidia' / 'cudnn' / 'bin' / 'cudnn*64_8.dll'))):
        ctypes.CDLL(library)


def sino(n):
    """0-99,999,999 as read in Sino-Korean numbers (천오백, 이만, 백이십)."""
    if n == 0:
        return '영'
    out = ''
    for unit, name in ((10000, '만'), (1, '')):
        part, n = divmod(n, unit)
        if not part:
            continue
        piece = ''
        for small, small_name in ((1000, '천'), (100, '백'), (10, '십'), (1, '')):
            digit, part = divmod(part, small)
            if digit:
                piece += ('' if digit == 1 and small > 1 else SINO[digit]) + small_name
        out += ('' if piece == '일' and name else piece) + name
    return out


def native(n):
    """1-99 before a counter (한 시, 스무 살, 열두 개)."""
    tens, ones = divmod(n, 10)
    return '스무' if n == 20 else NATIVE_TENS[tens] + NATIVE_ONES[ones]


def readings(text):
    """The ways a heard line may be read aloud: every digit group in its Sino-Korean and, up to 99, native reading."""
    text = text.replace('%', '퍼센트')
    groups = list(re.finditer(r'\d[\d,]*(?:\.\d+)?', text))
    if not groups:
        return [text]
    options = []
    for group in groups[:5]:
        whole, _, decimal = group[0].replace(',', '').partition('.')
        number = int(whole)
        ways = [sino(number) + ('점' + ''.join(SINO[int(d)] or '영' for d in decimal) if decimal else '')]
        if not decimal and 0 < number < 100:
            ways.append(native(number))
        options.append(ways)
    out = []
    for pick in itertools.product(*options):
        made, last = '', 0
        for group, way in zip(groups, pick):
            made += text[last:group.start()] + way
            last = group.end()
        out.append(made + text[last:])
    return out


def jamo(text):
    out = []
    for char in text:
        code = ord(char) - 0xAC00
        if 0 <= code < 11172:
            lead, rest = divmod(code, 588)
            vowel, tail = divmod(rest, 28)
            out += [LEADS[lead], VOWELS[vowel]] + ([TAILS[tail]] if tail else [])
    return out


def syllable_count(text):
    return len(re.findall('[가-힣]', text))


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

    def hear(path):
        key = path.name
        if key not in heard:
            # The prompt shows numbers spelled out, which nudges Whisper away from digits.
            segments, _ = model.transcribe(str(path), language='ko', beam_size=5, condition_on_previous_text=False, vad_filter=False,
                                           initial_prompt='다음은 한국어 문장입니다. 세 시 반에 만나서 오천 원을 냈어요.')
            heard[key] = ''.join(segment.text for segment in segments).strip()
        return heard[key]

    def judge(path, text):
        want = jamo(text)
        count = syllable_count(text)
        short = count <= 3
        said = hear(path)
        ratio = max(difflib.SequenceMatcher(None, want, jamo(way), autojunk=False).ratio() for way in readings(said)) if want else 0.0
        pace = sf.info(str(path)).duration / max(1, count)
        return dict(text=text, heard=said, ratio=round(ratio, 3), pace=round(pace, 3), short=short)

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
    for manifest_file in sorted(AUDIO.glob('topik-listening-*.json')):
        manifest = json.loads(manifest_file.read_text(encoding='utf-8'))
        if wanted and manifest['id'].split('listening-')[1] not in wanted:
            continue
        for clip, entry in manifest['clips'].items():
            file = ROOT / 'assets' / 'topik-tests' / entry['file']
            if not file.exists() or hashlib.sha256(file.read_bytes()).hexdigest() != entry['sha256']:
                flagged.append(dict(test=manifest['id'], clip=clip, problem='file missing or changed since its manifest'))
        seen = set()
        for line in manifest['lines']:
            if (line['voice'], line['text']) in seen:  # a text read twice is one take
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
            count = syllable_count(line['text'])
            # A short take is mostly its own leading and trailing silence, so its pace limit is wider.
            slow = 0.4 if count >= 8 else 0.7 if count > 3 else 3.0 / max(1, count)
            if result['ratio'] < (SHORT_LIMIT if result['short'] else LIMIT) or not 0.07 <= result['pace'] <= slow:
                flagged.append(dict(test=manifest['id'], clip=line['clip'], voice=line['voice'], seed=seed, **result))
        HEARD.write_text(json.dumps(heard, ensure_ascii=False, indent=0), encoding='utf-8')
        print(f'{manifest["id"]}: checked', flush=True)
    (AUDIO / 'validation.json').write_text(json.dumps(dict(checked=checked, flagged=flagged), ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')
    for item in flagged:
        print(json.dumps(item, ensure_ascii=False))
    print(f'{checked} lines checked, {len(flagged)} flagged')


if __name__ == '__main__':
    main()
