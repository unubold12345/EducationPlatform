"""Design the eight reference voices of the CosyVoice recordings of TOEFL forms 10-12 (2026-12-08).

CosyVoice 3 has no built-in speakers: every line clones a reference clip. The clips are synthetic people, designed
from a description with VoxCPM2 (openbmb/VoxCPM2, Apache-2.0) through VoiceStudio, so no real person's voice is cloned.
These voices are used by no other mock: forms 01-09 are Kokoro stock voices, and the other exams have their own clips.
From the repository root:
  $env:HF_HUB_CACHE="$env:LOCALAPPDATA/OmniVoice/hf_cache"; $env:HF_HUB_OFFLINE="1"
  & "$env:APPDATA/OmniVoice/engines/voxcpm2/voxcpm2/.venv/Scripts/python.exe" -B MockExmps/toefl-mocks/_source/design_voices.py
Writes MockExmps/toefl-mocks/voices/<code>-<key>.wav (kept: a new clip is a new voice) and voices.json beside them,
which generate_audio_cosy.py reads. A clip that rambles past its sentence fails: change its seed.
validate_takes_cosy.py --voices then hears each clip and measures its pitch (two seeds gave the British man a
woman's pitch).
"""
import hashlib
import importlib.util
import json
import os
from pathlib import Path

import numpy as np
import soundfile as sf
import torch

PACK = Path(__file__).resolve().parents[1]
VOICE_DIR = PACK / "voices"
SIDECAR = Path(os.environ["APPDATA"]) / "VoiceStudio" / "runtime" / "project" / "backend" / "engines" / "voxcpm2_subprocess" / "main.py"
STEPS = 10
# voice key -> (voice-design description, reference transcript, seed). Changing any makes a new voice.
VOICES = {
    "F-US": ("A woman in her late twenties from the American Midwest with a bright, clear, friendly voice, General American accent, "
             "natural conversational pace, like a university student talking to a classmate.",
             "Hi, thanks for coming in today. I just wanted to go over the schedule for next week before we get started.", 11),
    "M-US": ("A man in his forties from California with a warm, steady baritone voice, General American accent, relaxed and clear, "
             "like a college lecturer explaining an idea to a class.",
             "So, let's pick up where we left off last time. Does anyone remember the main point of the reading?", 12),
    "F-UK": ("A woman in her forties from southern England with a calm, precise, well-spoken voice, standard southern British accent, "
             "measured pace, like a radio presenter.",
             "Good morning, everyone. Before we begin, I'd like to remind you that the library closes early on Fridays.", 13),
    "M-UK": ("A man in his thirties from London with a deep, low-pitched, clear and friendly male voice, standard British accent, "
             "natural pace, like a helpful colleague.",
             "I'm afraid the earlier train was cancelled, so I caught the next one and got here about half past nine.", 36),
    "F-AU": ("A woman in her thirties from Sydney with a lively, warm voice and a clear Australian accent, natural conversational pace.",
             "No worries, I can meet you at the station tomorrow afternoon, and we can walk over to the market together.", 15),
    "M-AU": ("A man in his fifties from Melbourne with a deep, relaxed, friendly voice and a clear Australian accent, unhurried pace.",
             "We had a great weekend down at the coast. The weather was perfect, and the water was warmer than I expected.", 16),
    "narrator-F": ("A woman in her fifties with a neutral, even, professional voice, General American accent, slow clear pace, "
                   "reading the instructions of a language test.",
                   "You will hear a short recording. Listen carefully, and then answer the question that follows.", 17),
    "narrator-M": ("A man in his fifties with a neutral, even, professional voice, General American accent, slow clear pace, "
                   "reading the instructions of a language test.",
                   "In this part of the test, you will listen to a speaker and then respond. Please begin when you are ready.", 18),
}


class Sink:
    def write(self, _b): pass
    def flush(self): pass


def main():
    spec = importlib.util.spec_from_file_location("voicestudio_voxcpm2", SIDECAR)
    side = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(side)
    model = side._load_model(Sink())
    rate = side._sample_rate(model)
    VOICE_DIR.mkdir(parents=True, exist_ok=True)
    index = {}
    for code, (description, ref_text, seed) in VOICES.items():
        key = hashlib.sha256(json.dumps([description, ref_text, seed], ensure_ascii=False).encode()).hexdigest()[:12]
        path = VOICE_DIR / f"{code}-{key}.wav"
        if not path.exists():
            torch.manual_seed(seed)
            audio = np.asarray(model.generate(**side.generation_kwargs(ref_text, description=description, num_step=STEPS)), np.float32).reshape(-1)
            sf.write(path, audio, rate)
        seconds = sf.info(str(path)).duration
        print(f"voice {path.name}: {seconds:.1f} s", flush=True)
        assert 3.0 < seconds < 0.085 * len(ref_text) + 3, f"{path.name}: {seconds:.1f} s reference; delete it and change the seed"
        index[code] = {"file": path.name, "text": ref_text, "design": description, "seed": seed}
    (VOICE_DIR / "voices.json").write_text(json.dumps(index, ensure_ascii=False, indent=1) + "\n", encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
