"""Design the three reference voices of the HSK mocks' CosyVoice recordings (audio revision 2, 2026-12-03).

CosyVoice 3 has no built-in speakers: every line clones a reference clip. The clips are synthetic people, designed
from a description with VoxCPM2 (openbmb/VoxCPM2, Apache-2.0) through VoiceStudio, so no real person's voice is cloned.
The mocks get a man narrator, a woman and a man of their own; the Workshop tests keep their five voices
(MockExmps/hsk-workshop-tests/audio/voices). From the repository root:
  $env:HF_HUB_CACHE="$env:LOCALAPPDATA/OmniVoice/hf_cache"; $env:HF_HUB_OFFLINE="1"
  & "$env:APPDATA/OmniVoice/engines/voxcpm2/voxcpm2/.venv/Scripts/python.exe" -B scripts/audio/design-hsk-mock-voices.py
Writes MockExmps/hsk-mocks/audio/voices/<role>-<key>.wav (kept: a new clip is a new voice) and voices.json beside them,
which scripts/audio/hsk_cosy.py reads. A clip that rambles past its sentence fails: change its seed.
"""
import hashlib
import importlib.util
import json
import os
from pathlib import Path

import numpy as np
import soundfile as sf
import torch

ROOT = Path(__file__).resolve().parents[2]
VOICE_DIR = ROOT / 'MockExmps' / 'hsk-mocks' / 'audio' / 'voices'
SIDECAR = Path(os.environ['APPDATA']) / 'VoiceStudio' / 'runtime' / 'project' / 'backend' / 'engines' / 'voxcpm2_subprocess' / 'main.py'
STEPS = 10
# role -> (voice-design description, reference transcript, seed). Changing any makes a new voice.
VOICES = {
    'narrator': ('A Chinese man in his forties, a professional radio announcer reading a language examination, with a calm, steady, clear voice, standard Mandarin Putonghua, measured even pace, neutral and precise.',
                 '大家好！欢迎参加汉语水平考试。现在开始听力考试，请大家注意听。', 3),
    'woman': ('A Chinese woman in her thirties with a clear, gentle, natural voice, speaking standard Mandarin Putonghua at an unhurried pace, friendly and relaxed, like talking with a neighbour.',
              '今天天气真好，我们下午一起去公园走走吧。回来的时候，我想去超市买一些水果和牛奶。', 6),
    'man': ('A Chinese man in his thirties with a warm, natural, clearly masculine voice, speaking clear standard Mandarin Putonghua in a relaxed everyday conversation.',
            '我每天早上七点起床，八点坐车去公司上班。晚上回家以后，我喜欢看看书，听听歌。', 8),
}


class Sink:
    def write(self, _b): pass
    def flush(self): pass


def main():
    spec = importlib.util.spec_from_file_location('voicestudio_voxcpm2', SIDECAR)
    side = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(side)
    model = side._load_model(Sink())
    rate = side._sample_rate(model)
    VOICE_DIR.mkdir(parents=True, exist_ok=True)
    index = {}
    for role, (description, ref_text, seed) in VOICES.items():
        key = hashlib.sha256(json.dumps([description, ref_text, seed], ensure_ascii=False).encode()).hexdigest()[:12]
        path = VOICE_DIR / f'{role}-{key}.wav'
        if not path.exists():
            torch.manual_seed(seed)
            audio = np.asarray(model.generate(**side.generation_kwargs(ref_text, description=description, num_step=STEPS)), np.float32).reshape(-1)
            sf.write(path, audio, rate)
        seconds = sf.info(str(path)).duration
        print(f'voice {path.name}: {seconds:.1f} s', flush=True)
        assert 2.5 < seconds < 0.3 * len(ref_text) + 3, f'{path.name}: {seconds:.1f} s reference; delete it and change the seed'
        index[role] = {'file': path.name, 'text': ref_text, 'design': description, 'seed': seed}
    (VOICE_DIR / 'voices.json').write_text(json.dumps(index, ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')


if __name__ == '__main__':
    main()
