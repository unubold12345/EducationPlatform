"""CosyVoice 3 takes for the HSK recordings (owner, 2026-12-03: "do not use the old voice generations, use cosy").

Fun-CosyVoice3-0.5B (FunAudioLLM/CosyVoice, Apache-2.0) run locally from VoiceStudio's CosyVoice engine. The model has
no built-in speakers: every line is a zero-shot clone of a reference clip, and the clips here are designed synthetic
voices (scripts/audio/design-hsk-mock-voices.py; MockExmps/hsk-workshop-tests/audio/voices), never a real person.

Import this from a generator that runs in the engine's own Python:
  & "$env:APPDATA/OmniVoice/engines/cosyvoice/CosyVoice/.venv/Scripts/python.exe" -B <generator>
`Takes(refs).say(text, voice, level)` returns the line at 24 kHz: generated once per (reference, text, seed) into
artifacts/voicestudio/hsk-cosy-cache, trimmed, brought to the level's speaking pace and evened in loudness. A garbled
take gets another seed in scripts/audio/hsk-cosy-lines.json ({"seeds": {"<reference file stem>|<text>": seed}});
scripts/audio/validate-hsk-cosy.py finds such takes with Whisper and writes the seeds.
"""
import hashlib
import importlib.util
import io
import json
import os
from pathlib import Path
import re
import subprocess

import numpy as np

ROOT = Path(__file__).resolve().parents[2]
CACHE = ROOT / 'artifacts' / 'voicestudio' / 'hsk-cosy-cache'
SEEDS_FILE = ROOT / 'scripts' / 'audio' / 'hsk-cosy-lines.json'
ENGINE = 'Fun-CosyVoice3-0.5B'
MODEL_URL = 'https://huggingface.co/FunAudioLLM/Fun-CosyVoice3-0.5B-2512'
SOURCE = ('Original synthetic Mandarin practice audio. Every voice: Fun-CosyVoice3-0.5B (FunAudioLLM/CosyVoice, Apache-2.0) run locally '
          'through VoiceStudio, cloning designed (synthetic) reference voices.')
RATE = 24000
DEFAULT_SEED = 7
SYSTEM_PROMPT = 'You are a helpful assistant.<|endofprompt|>'
# Seconds per syllable a line is brought into (the real HSK 1 recording is slow and clear), and how far ffmpeg's atempo may go.
PACE = {1: (0.31, 0.40), 2: (0.27, 0.36)}
TEMPO_LIMITS = (0.78, 1.2)
LEVEL_RMS = 0.075
CJK = re.compile(r'[㐀-鿿]')


def syllable_count(text):
    return max(1, len(CJK.findall(text)) - text.count('儿'))


def voiced(text):
    """The text the model gets: a bare word gets a full stop, which steadies a short take."""
    return text if text[-1] in '。？！' else text + '。'


def take_digest(ref_name, text, seed):
    return hashlib.sha256(json.dumps([ENGINE, ref_name, text, seed], ensure_ascii=False).encode()).hexdigest()[:24]


def load_seeds():
    return json.loads(SEEDS_FILE.read_text(encoding='utf-8')).get('seeds', {}) if SEEDS_FILE.exists() else {}


def trim(x, threshold=0.01, pad=0.06):
    loud = np.where(np.abs(x) > threshold * max(float(np.abs(x).max()), 1e-4))[0]
    if not len(loud):
        return x
    return x[max(loud[0] - int(pad * RATE), 0):min(loud[-1] + int(pad * RATE), len(x))]


def even_out(x):
    speech = x[np.abs(x) > 0.02 * max(float(np.abs(x).max()), 1e-4)]
    rms = float(np.sqrt(np.mean(speech ** 2))) if speech.size else 0.0
    return x * (LEVEL_RMS / rms) if rms > 1e-5 else x


def retime(x, factor):
    if abs(factor - 1.0) < 0.02:
        return x
    cmd = ['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(RATE), '-ac', '1', '-i', '-', '-af', f'atempo={factor:.4f}', '-f', 'f32le', '-ac', '1', '-ar', str(RATE), '-']
    return np.frombuffer(subprocess.run(cmd, input=x.astype('<f4').tobytes(), capture_output=True, check=True).stdout, np.float32)


def silence(seconds):
    return np.zeros(int(seconds * RATE), np.float32)


def write_mp3(samples, path):
    pcm = (np.clip(samples, -0.98, 0.98) * 32767).astype('<i2').tobytes()
    subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-f', 's16le', '-ar', str(RATE), '-ac', '1', '-i', '-', '-b:a', '48k', '-ac', '1', str(path)], input=pcm, check=True)
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', str(path)], text=True))


class Takes:
    """refs: {voice key: (reference wav path, its transcript)}."""

    def __init__(self, refs):
        import soundfile as sf
        self.sf = sf
        self.refs = {key: (Path(path), text) for key, (path, text) in refs.items()}
        for path, _ in self.refs.values():
            assert path.exists(), f'{path}: no reference clip'
        self.seeds = load_seeds()
        self.model = None
        self.made = 0
        self.lines = {}  # digest -> the line, for the validator
        CACHE.mkdir(parents=True, exist_ok=True)

    def _load(self):
        checkout = Path(os.environ['APPDATA']) / 'OmniVoice' / 'engines' / 'cosyvoice' / 'CosyVoice'
        local = os.environ.get('LOCALAPPDATA', '')
        sidecar = next((p for p in [Path(local) / 'Programs' / 'VoiceStudio' / 'resources' / 'backend' / 'engines' / 'cosyvoice_subprocess' / 'main.py',
                                    Path(os.environ['APPDATA']) / 'VoiceStudio' / 'runtime' / 'project' / 'backend' / 'engines' / 'cosyvoice_subprocess' / 'main.py'] if p.exists()), None)
        assert sidecar and checkout.exists(), 'VoiceStudio with its CosyVoice engine is not installed'
        os.environ['OMNIVOICE_COSYVOICE_DIR'] = str(checkout)
        # VoiceStudio's sidecar loads the weights in full precision and repairs the Qwen cache mask for current Transformers.
        spec = importlib.util.spec_from_file_location('voicestudio_cosyvoice', sidecar)
        side = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(side)
        here = os.getcwd()
        os.chdir(checkout)
        try:
            self.model = side._load_model(io.BytesIO())
        finally:
            os.chdir(here)
        assert self.model.sample_rate == RATE, self.model.sample_rate

    def seed_of(self, voice, text):
        return self.seeds.get(f'{self.refs[voice][0].stem}|{text}', DEFAULT_SEED)

    def raw(self, text, voice):
        """The cached take's path, generating it if it is not there."""
        ref, ref_text = self.refs[voice]
        seed = self.seed_of(voice, text)
        digest = take_digest(ref.name, text, seed)
        path = CACHE / f'{digest}.wav'
        self.lines[digest] = {'ref': ref.name, 'voice': voice, 'text': text, 'seed': seed, 'take': digest}
        if not path.exists():
            import torch
            if self.model is None:
                self._load()
            torch.manual_seed(seed)
            chunks = list(self.model.inference_zero_shot(voiced(text), SYSTEM_PROMPT + ref_text, str(ref), stream=False))
            audio = torch.cat([chunk['tts_speech'] for chunk in chunks], dim=1).reshape(-1).cpu().numpy().astype(np.float32)
            self.sf.write(path, audio, RATE)
            self.made += 1
            if self.made % 25 == 0:
                print(f'  {self.made} new lines', flush=True)
        return path

    def say(self, text, voice, level):
        audio, rate = self.sf.read(str(self.raw(text, voice)), dtype='float32')
        assert rate == RATE
        audio = trim(audio.reshape(-1))
        pace = len(audio) / RATE / syllable_count(text)
        slow, fast = PACE[level][1], PACE[level][0]
        factor = pace / fast if pace < fast else pace / slow if pace > slow else 1.0
        return even_out(retime(audio, min(max(factor, TEMPO_LIMITS[0]), TEMPO_LIMITS[1])))

    def line_list(self):
        return sorted(self.lines.values(), key=lambda line: (line['ref'], line['text']))
