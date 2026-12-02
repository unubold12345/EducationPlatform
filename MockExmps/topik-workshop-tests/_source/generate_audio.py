"""Record the TOPIK Workshop listening tests locally with VoxCPM2 (openbmb/VoxCPM2, Apache-2.0): one MP3 per recording.

Owner request 2026-12-02 (as for the HSK Workshop tests: voices different from the mocks' and more realistic). Every
line, narrator and speakers, is VoxCPM2 cloning one of five designed reference voices (a man narrator, two women, two
men); the mocks have a woman narrator, one woman and one man. Which woman and which man speak in a recording is drawn
from its id. A turn is recorded sentence by sentence. TOPIK Ⅰ reads every recording twice, TOPIK Ⅱ questions 1-10 once
and 11-25 twice (the paper reads 1-20 of 50 once).

Setup as MockExmps/hsk-workshop-tests/_source/generate_audio.py (VoiceStudio with the VoxCPM2 engine installed, ffmpeg on
PATH). From the repository root:
  $env:HF_HUB_CACHE="$env:LOCALAPPDATA/OmniVoice/hf_cache"; $env:HF_HUB_OFFLINE="1"
  & "$env:APPDATA/OmniVoice/engines/voxcpm2/voxcpm2/.venv/Scripts/python.exe" -B MockExmps/topik-workshop-tests/_source/generate_audio.py [--voices] [--tests 1-01,2-03]
--voices only makes the reference clips (audio/voices/<role>-<key>.wav) and stops. Lines are cached in
artifacts/voicestudio/topik-tests-cache by reference, text and seed; a garbled take gets another seed in
audio/lines.json ({"seeds": {"<role>|<text>": seed}}). Writes assets/topik-tests/<skill-level-NN>-<clip>.mp3 and
audio/<test id>.json (lengths, hashes, the script hash build.py compares). Run build.py afterwards.
"""
import hashlib
import importlib.util
import json
import os
from pathlib import Path
import subprocess
import sys

import numpy as np
import soundfile as sf
import torch

HERE = Path(__file__).resolve().parent
PACK = HERE.parent
ROOT = PACK.parents[1]
sys.path.insert(0, str(HERE))
import build  # noqa: E402

OUT = ROOT / 'assets' / 'topik-tests'
AUDIO = PACK / 'audio'
VOICE_DIR = AUDIO / 'voices'
CACHE = ROOT / 'artifacts' / 'voicestudio' / 'topik-tests-cache'
SIDECAR = Path(os.environ['APPDATA']) / 'VoiceStudio' / 'runtime' / 'project' / 'backend' / 'engines' / 'voxcpm2_subprocess' / 'main.py'
RATE = 24000
STEPS = 10
PACE = {1: 0.92, 2: 1.0}  # ffmpeg atempo on every line: TOPIK Ⅰ is read a little slower
LEVEL_RMS = 0.075
GAIN = 1.55
DEFAULT_SEED = 7
# role -> (voice-design description, reference transcript, seed). Changing any makes a new voice.
VOICES = {
    'N': ('A Korean man in his forties, a professional broadcast announcer for a national examination, with a calm, clear, mature voice, standard Seoul Korean, measured even pace, neutral and precise.',
          '지금부터 듣기 평가를 시작하겠습니다. 문제를 잘 듣고 물음에 알맞은 답을 고르십시오.', 3),
    'F1': ('A cheerful Korean woman in her early twenties, a university student with a bright, lively, natural voice, speaking standard Seoul Korean in a relaxed everyday conversation with a friend.',
           '어제 학교 앞에 새로 생긴 빵집에 가 봤는데요, 빵이 정말 맛있어서 내일 또 가려고 해요.', 5),
    'F2': ('A Korean woman in her late forties with a warm, composed, slightly low voice, speaking clear standard Seoul Korean, like an experienced teacher or a radio programme host.',
           '여러분, 오늘은 우리 생활 속에서 쉽게 실천할 수 있는 건강 관리 방법에 대해 이야기해 보겠습니다.', 8),
    'M1': ('A Korean man, about thirty years old, with a low-pitched male baritone voice, relaxed and friendly, speaking natural standard Seoul Korean in an everyday conversation with a colleague.',
           '그러면 이번 주 토요일 오후 두 시에 지하철역 앞에서 만나서 같이 영화를 보러 갈까요?', 3),
    'M2': ('A Korean man in his fifties with a deep, calm, thoughtful voice, speaking clear standard Seoul Korean, like a professor giving a lecture or a company director.',
           '이 문제는 생각보다 간단하지 않습니다. 그래서 우리는 여러 가지 방법을 함께 찾아봐야 합니다.', 4),
}
EXTRA_FILE = AUDIO / 'lines.json'


class Sink:
    def write(self, _b): pass
    def flush(self): pass


def load(path, pace):
    filters = ['-af', f'atempo={pace}'] if pace != 1.0 else []
    cmd = ['ffmpeg', '-v', 'error', '-i', str(path), *filters, '-f', 'f32le', '-ac', '1', '-ar', str(RATE), '-']
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32)


def trim(x, threshold=0.01, pad=0.06):
    loud = np.where(np.abs(x) > threshold * max(float(np.abs(x).max()), 1e-4))[0]
    if not len(loud):
        return x
    return x[max(loud[0] - int(pad * RATE), 0):min(loud[-1] + int(pad * RATE), len(x))]


def even_out(x):
    voiced = x[np.abs(x) > 0.02 * max(float(np.abs(x).max()), 1e-4)]
    rms = float(np.sqrt(np.mean(voiced ** 2))) if voiced.size else 0.0
    return x * (LEVEL_RMS / rms) if rms > 1e-5 else x


def cast(test_id, clip):
    """Which reference voice each tag gets in this recording: drawn from the ids, so a rerun keeps the same people."""
    pick = hashlib.sha256(f'{test_id}:{clip}'.encode()).digest()
    return {'N': 'N', '여자': 'F1' if pick[0] % 2 else 'F2', '남자': 'M1' if pick[1] % 2 else 'M2'}


def voiced(text):
    """The text the model gets: a line without closing punctuation gets a full stop, which steadies a short take."""
    return text if text[-1] in '.?!' else text + '.'


def main():
    args = sys.argv[1:]
    wanted = args[args.index('--tests') + 1].split(',') if '--tests' in args else None
    spec = importlib.util.spec_from_file_location('voicestudio_voxcpm2', SIDECAR)
    side = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(side)
    model = side._load_model(Sink())
    model_rate = side._sample_rate(model)
    VOICE_DIR.mkdir(parents=True, exist_ok=True)
    CACHE.mkdir(parents=True, exist_ok=True)
    OUT.mkdir(parents=True, exist_ok=True)
    refs = {}
    for role, (description, ref_text, seed) in VOICES.items():
        key = hashlib.sha256(json.dumps([description, ref_text, seed], ensure_ascii=False).encode()).hexdigest()[:12]
        path = VOICE_DIR / f'{role}-{key}.wav'
        if not path.exists():
            torch.manual_seed(seed)
            audio = np.asarray(model.generate(**side.generation_kwargs(ref_text, description=description, num_step=STEPS)), np.float32).reshape(-1)
            sf.write(path, audio, model_rate)
        seconds = sf.info(str(path)).duration
        print(f'voice {path.name}: {seconds:.1f} s', flush=True)
        # A designed voice that rambles past its sentence would be cloned into every line.
        assert 2.5 < seconds < 0.25 * len(ref_text) + 3, f'{path.name}: {seconds:.1f} s reference; delete it and change the seed'
        refs[role] = (path, ref_text)
    if '--voices' in args:
        return
    seeds = json.loads(EXTRA_FILE.read_text(encoding='utf-8')).get('seeds', {}) if EXTRA_FILE.exists() else {}
    made = 0

    def say(text, voice, pace):
        nonlocal made
        ref, ref_text = refs[voice]
        seed = seeds.get(f'{voice}|{text}', DEFAULT_SEED)
        digest = hashlib.sha256(json.dumps([ref.name, text, STEPS, seed], ensure_ascii=False).encode()).hexdigest()[:24]
        path = CACHE / f'{digest}.wav'
        if not path.exists():
            torch.manual_seed(seed)
            audio = np.asarray(model.generate(**side.generation_kwargs(voiced(text), ref_audio=str(ref), ref_text=ref_text, num_step=STEPS)), np.float32).reshape(-1)
            sf.write(path, audio, model_rate)
            made += 1
            if made % 25 == 0:
                print(f'  {made} new lines', flush=True)
        return even_out(trim(load(path, pace)))

    tests = [test for test in build.load_tests(only=[f'l_{name.replace("-", "_")}' for name in wanted] if wanted else None) if test['skill'] == 'listening']
    assert not build.errors, build.errors
    for test in tests:
        pace = PACE[test['level']]
        manifest = {}
        lines = []
        for group in test['groups']:
            for entry in group['sets']:
                clip = entry['clip']
                parts = build.segments(test, group, entry)
                voices = cast(test['id'], clip)
                chunks = []
                for role, value in parts:
                    if role is None:
                        chunks.append(np.zeros(int(value * RATE), np.float32))
                    else:
                        chunks.append(say(value, voices[role], pace))
                        lines.append({'clip': clip, 'voice': voices[role], 'text': value})
                samples = np.clip(np.concatenate(chunks) * GAIN, -0.98, 0.98)
                filename = f'{test["id"][6:]}-{clip}.mp3'
                pcm = (samples * 32767).astype('<i2').tobytes()
                subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-f', 's16le', '-ar', str(RATE), '-ac', '1', '-i', '-', '-b:a', '48k', '-ac', '1', str(OUT / filename)], input=pcm, check=True)
                manifest[clip] = {'file': filename, 'seconds': round(len(samples) / RATE, 2), 'sha256': hashlib.sha256((OUT / filename).read_bytes()).hexdigest(),
                                  'scriptSha256': build.script_hash(parts), 'voices': sorted({voices[role] for role, _ in parts if role})}
        (AUDIO / f'{test["id"]}.json').write_text(json.dumps({
            'id': test['id'],
            'source': 'Original synthetic Korean practice audio. Every voice: VoxCPM2 (openbmb/VoxCPM2, Apache-2.0) run locally through VoiceStudio, cloning designed reference voices.',
            'modelUrl': 'https://huggingface.co/openbmb/VoxCPM2', 'voices': {role: refs[role][0].name for role in refs},
            'voiceDesign': {role: VOICES[role][0] for role in VOICES}, 'pace': pace, 'steps': STEPS, 'humanListeningReview': False,
            'clips': manifest, 'lines': lines,
        }, ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')
        total = sum(clip['seconds'] for clip in manifest.values())
        print(f'FINISHED {test["id"]}: {len(manifest)} clips, {total / 60:.1f} min', flush=True)


if __name__ == '__main__':
    main()
