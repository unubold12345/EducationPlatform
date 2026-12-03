"""Record the HSK Workshop listening tests locally with CosyVoice 3: one MP3 per recording.

Owner, 2026-12-03: "do not use the old voice generations, use cosy ... make it more realistic". Every line, narrator
and speakers, is a Fun-CosyVoice3-0.5B clone (scripts/audio/hsk_cosy.py) of one of five designed reference voices (a
woman narrator, two women, two men; audio/voices, designed with VoxCPM2 on 2026-12-02 and kept). Which woman and which
man speak in a recording is drawn from its id. As on the real recording every word, sentence and dialogue is read twice.

Setup: VoiceStudio with its CosyVoice engine installed, ffmpeg on PATH. From the repository root:
  & "$env:APPDATA/OmniVoice/engines/cosyvoice/CosyVoice/.venv/Scripts/python.exe" -B MockExmps/hsk-workshop-tests/_source/generate_audio.py [--tests 1-01,2-03]
Lines are cached in artifacts/voicestudio/hsk-cosy-cache by reference, text and seed; a garbled take gets another seed
in scripts/audio/hsk-cosy-lines.json, which scripts/audio/validate-hsk-cosy.py --reseed audio/<test id>.lines.json
writes (run this again afterwards, until no new seed is given). Writes assets/hsk-tests/<skill-level-NN>-<clip>.mp3,
audio/<test id>.json (lengths, hashes, the script hash build.py compares) and audio/<test id>.lines.json (the takes the
validator hears). Run build.py afterwards.
"""
import hashlib
import json
from pathlib import Path
import sys

import numpy as np

HERE = Path(__file__).resolve().parent
PACK = HERE.parent
ROOT = PACK.parents[1]
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(ROOT / 'scripts' / 'audio'))
import build  # noqa: E402
import hsk_cosy  # noqa: E402

OUT = ROOT / 'assets' / 'hsk-tests'
AUDIO = PACK / 'audio'
VOICE_DIR = AUDIO / 'voices'
RATE = hsk_cosy.RATE
GAIN = 1.55
# role -> (voice-design description, reference transcript, seed). Changing any makes a new voice.
VOICES = {
    'N': ('A Chinese woman in her forties, a professional announcer for a language examination, with a calm, mature, clear voice, standard Mandarin Putonghua, measured even pace, neutral and precise.',
          '大家好！欢迎参加汉语水平考试。现在开始听力考试，请大家注意听。', 4),
    'F1': ('A cheerful young Chinese woman in her twenties with a bright natural voice, speaking standard Mandarin Putonghua clearly in a relaxed everyday conversation with a friend.',
           '你知道吗？学校旁边新开了一家饭店，他们做的面条儿特别好吃，我们明天一起去吧。', 5),
    'F2': ('A Chinese woman in her fifties with a soft, warm, slightly low voice, speaking clear standard Mandarin Putonghua, like a kind teacher talking to her students.',
           '同学们，今天我们学习第五课。请大家打开书，先听我读一遍，然后跟我一起读。', 9),
    'M1': ('A Chinese man in his late twenties with a clearly masculine, friendly baritone voice, speaking natural clear standard Mandarin Putonghua in an everyday conversation.',
           '好啊，那我们星期六上午十点在学校门口见吧。我也很想去看看那个新开的书店。', 1),
    'M2': ('A Chinese man in his fifties with a deep calm voice, speaking clear standard Mandarin Putonghua, like a doctor or an office manager.',
           '没关系，你先回家好好休息几天，多喝水，这个药一天吃三次，下个星期再来医院看看。', 2),
}


def cast(test_id, clip):
    """Which reference voice each tag gets in this recording: drawn from the ids, so a rerun keeps the same people."""
    pick = hashlib.sha256(f'{test_id}:{clip}'.encode()).digest()
    return {'N': 'N', '女': 'F1' if pick[0] % 2 else 'F2', '男': 'M1' if pick[1] % 2 else 'M2'}



def main():
    args = sys.argv[1:]
    wanted = args[args.index('--tests') + 1].split(',') if '--tests' in args else None
    refs = {}
    for role, (description, ref_text, seed) in VOICES.items():
        key = hashlib.sha256(json.dumps([description, ref_text, seed], ensure_ascii=False).encode()).hexdigest()[:12]
        refs[role] = (VOICE_DIR / f'{role}-{key}.wav', ref_text)
    takes = hsk_cosy.Takes(refs)
    OUT.mkdir(parents=True, exist_ok=True)
    tests = [test for test in build.load_tests(only=[f'l_{name.replace("-", "_")}' for name in wanted] if wanted else None) if test['skill'] == 'listening']
    assert not build.errors, build.errors
    for test in tests:
        manifest = {}
        takes.lines = {}
        for group in test['groups']:
            for entry in group['sets']:
                clip = entry['clip']
                parts = build.segments(test, group, entry)
                voices = cast(test['id'], clip)
                chunks = [hsk_cosy.silence(value) if role is None else takes.say(value, voices[role], test['level']) for role, value in parts]
                filename = f'{test["id"][4:]}-{clip}.mp3'
                seconds = hsk_cosy.write_mp3(np.concatenate(chunks) * GAIN, OUT / filename)
                manifest[clip] = {'file': filename, 'seconds': round(seconds, 2), 'sha256': hashlib.sha256((OUT / filename).read_bytes()).hexdigest(),
                                  'scriptSha256': build.script_hash(parts), 'voices': sorted({voices[role] for role, _ in parts if role})}
        (AUDIO / f'{test["id"]}.json').write_text(json.dumps({
            'id': test['id'], 'source': hsk_cosy.SOURCE, 'modelUrl': hsk_cosy.MODEL_URL, 'voices': {role: refs[role][0].name for role in refs},
            'voiceDesign': {role: VOICES[role][0] for role in VOICES}, 'secondsPerSyllable': list(hsk_cosy.PACE[test['level']]), 'humanListeningReview': False,
            'clips': manifest,
        }, ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')
        (AUDIO / f'{test["id"]}.lines.json').write_text(json.dumps({'id': test['id'], 'lines': takes.line_list()}, ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')
        total = sum(clip['seconds'] for clip in manifest.values())
        print(f'FINISHED {test["id"]}: {len(manifest)} clips, {total / 60:.1f} min', flush=True)
    print(f'{takes.made} new takes', flush=True)


if __name__ == '__main__':
    main()
