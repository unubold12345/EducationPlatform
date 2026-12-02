"""Record the JLPT Workshop listening tests locally with VoxCPM2 (openbmb/VoxCPM2, Apache-2.0): one MP3 per question.

Owner request 2026-12-01: voices different from the mocks' and more natural. Every line, narrator and speakers, is
VoxCPM2 cloning one of five designed reference voices (a woman narrator, two women, two men); the mocks use Kokoro
speakers and a man narrator. Which woman and which man speak in a question is drawn from the question's id.

Setup as scripts/audio/generate-jlpt-audio-v2.py (VoiceStudio with the VoxCPM2 engine installed, ffmpeg on PATH). From the
repository root:
  $env:HF_HUB_CACHE="$env:LOCALAPPDATA/OmniVoice/hf_cache"; $env:HF_HUB_OFFLINE="1"
  & "$env:APPDATA/OmniVoice/engines/voxcpm2/voxcpm2/.venv/Scripts/python.exe" -B MockExmps/jlpt-workshop-tests/_source/generate_audio.py [--voices] [--tests n5-01,n4-02]
--voices only makes the reference clips (audio/voices/<role>-<key>.wav) and stops. Lines are cached in
artifacts/voicestudio/jlpt-tests-cache by reference, text and seed; a garbled take gets another seed in
audio/lines.json ({"seeds": {"<role>|<speech text>": seed}}). Writes assets/jlpt-tests/<skill-level-NN>-<clip>.mp3 and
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

OUT = ROOT / 'assets' / 'jlpt-tests'
AUDIO = PACK / 'audio'
VOICE_DIR = AUDIO / 'voices'
CACHE = ROOT / 'artifacts' / 'voicestudio' / 'jlpt-tests-cache'
SIDECAR = Path(os.environ['APPDATA']) / 'VoiceStudio' / 'runtime' / 'project' / 'backend' / 'engines' / 'voxcpm2_subprocess' / 'main.py'
RATE = 24000
STEPS = 10
PACE = {'N5': 0.9, 'N4': 0.96}  # ffmpeg atempo on every line: the real N5 recording is slow and clear
LEVEL_RMS = 0.075
GAIN = 1.55
DEFAULT_SEED = 7
# role -> (voice-design description, reference transcript, seed). Changing any makes a new voice.
VOICES = {
    'N': ('A Japanese woman in her forties, a professional announcer for a language examination, with a calm, mature, low-pitched alto voice, standard Tokyo Japanese, measured even pace, neutral and precise.',
          'これから、聴解試験を始めます。問題用紙を開けてください。メモを取ってもかまいません。', 4),
    'F1': ('A cheerful Japanese woman in her twenties with a bright natural voice, speaking standard Japanese in a relaxed everyday conversation with a friend.',
           'ねえ、聞いて。きのう駅の前に新しいパン屋さんができたんだけど、すごくおいしかったよ。', 5),
    'F2': ('A Japanese woman in her fifties with a soft, slightly low, kind voice, speaking polite natural standard Japanese, like a friendly shop clerk or a teacher.',
           'いらっしゃいませ。こちらの商品は今週だけ安くなっておりますので、どうぞごゆっくりご覧ください。', 4),
    'M1': ('A Japanese man in his late twenties with a clearly masculine, low-pitched, friendly baritone voice, speaking natural casual standard Japanese in an everyday conversation.',
           'あ、そうなんだ。じゃあ、今度の土曜日にいっしょに行ってみようか。ぼくも食べてみたいな。', 1),
    'M2': ('A Japanese man in his fifties with a deep calm voice, speaking polite natural standard Japanese, like an office manager or a doctor.',
           'そうですね。では、来週の月曜日にもう一度来てください。薬は一日に三回、食事のあとで飲んでください。', 2),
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
    """Which reference voice each tag gets in this clip: drawn from the ids, so a rerun keeps the same people."""
    pick = hashlib.sha256(f'{test_id}:{clip}'.encode()).digest()
    women = ['F1', 'F2'] if pick[0] % 2 else ['F2', 'F1']
    men = ['M1', 'M2'] if pick[1] % 2 else ['M2', 'M1']
    return {'N': 'N', '女': women[0], '女２': women[1], '男': men[0], '男２': men[1]}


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
        assert 2.5 < seconds < 0.2 * len(ref_text) + 3, f'{path.name}: {seconds:.1f} s reference; delete it and change the seed'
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
            audio = np.asarray(model.generate(**side.generation_kwargs(text, ref_audio=str(ref), ref_text=ref_text, num_step=STEPS)), np.float32).reshape(-1)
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
                filename = f'{test["id"][5:]}-{clip}.mp3'
                pcm = (samples * 32767).astype('<i2').tobytes()
                subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-f', 's16le', '-ar', str(RATE), '-ac', '1', '-i', '-', '-b:a', '48k', '-ac', '1', str(OUT / filename)], input=pcm, check=True)
                manifest[clip] = {'file': filename, 'seconds': round(len(samples) / RATE, 2), 'sha256': hashlib.sha256((OUT / filename).read_bytes()).hexdigest(),
                                  'scriptSha256': build.script_hash(parts), 'voices': sorted({voices[role] for role, _ in parts if role})}
        (AUDIO / f'{test["id"]}.json').write_text(json.dumps({
            'id': test['id'],
            'source': 'Original synthetic Japanese practice audio. Every voice: VoxCPM2 (openbmb/VoxCPM2, Apache-2.0) run locally through VoiceStudio, cloning designed reference voices.',
            'modelUrl': 'https://huggingface.co/openbmb/VoxCPM2', 'voices': {role: refs[role][0].name for role in refs},
            'voiceDesign': {role: VOICES[role][0] for role in VOICES}, 'pace': pace, 'steps': STEPS, 'humanListeningReview': False,
            'clips': manifest, 'lines': lines,
        }, ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')
        total = sum(clip['seconds'] for clip in manifest.values())
        print(f'FINISHED {test["id"]}: {len(manifest)} clips, {total / 60:.1f} min', flush=True)


if __name__ == '__main__':
    main()
