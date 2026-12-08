"""Offline CosyVoice 3 recordings for the TOEFL iBT practice forms 10-12. Never reads or writes website content.

Fun-CosyVoice3-0.5B (FunAudioLLM/CosyVoice, Apache-2.0) run locally from VoiceStudio's CosyVoice engine. The model
has no built-in speakers: every sentence is a zero-shot clone of one of the eight designed reference clips in
voices/ (design_voices.py), which are synthetic people and are used by no other mock. Run from the repository root
with the engine's own Python (FFmpeg on PATH):
  & "$env:APPDATA/OmniVoice/engines/cosyvoice/CosyVoice/.venv/Scripts/python.exe" -B `
      MockExmps/toefl-mocks/_source/generate_audio_cosy.py [--forms 10 ...] [--items "listening-m1-*" ...] [--force]
Writes only mock-NN/audio/ (one MP3 per recording plus audio-manifest.json, the same manifest as generate_audio.py)
and AUDIO.md. One sentence is one take: generated once per (reference clip, sentence, seed) into
artifacts/voicestudio/toefl-cosy-cache and listed in form-NN.lines.json there for validate_takes_cosy.py, which
hears every take with Whisper and gives a garbled one another seed in cosy-seeds.json. Run this again after that:
only the recordings whose takes changed are made again.
"""
from __future__ import annotations

import argparse
import datetime
import fnmatch
import importlib.util
import io
import json
import os
import re
import subprocess
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
import audio_items as A  # noqa: E402

HERE = Path(__file__).resolve().parent
REPO = A.PACK.parents[1]
CACHE = REPO / "artifacts" / "voicestudio" / "toefl-cosy-cache"
SEEDS_FILE = HERE / "cosy-seeds.json"
ENGINE = "Fun-CosyVoice3-0.5B"
MODEL_URL = "https://huggingface.co/FunAudioLLM/Fun-CosyVoice3-0.5B-2512"
SYSTEM_PROMPT = "You are a helpful assistant.<|endofprompt|>"
RATE = 24000
DEFAULT_SEED = 7
SETTINGS = dict(sampleRate=RATE, leadSeconds=0.3, tailSeconds=0.6, sentenceGapSeconds=0.35, turnGapSeconds=0.5,
                minSentenceWords=4, defaultSeed=DEFAULT_SEED, takeRms=0.075, targetRmsDb=-20.0, peakCeiling=0.95,
                bitrate="64k", trim="each take cut to its sound (1% of its peak) with 60 ms kept at both ends")
# Characters the model is given in place of typographic ones; the manifest and the pack keep the script as written.
PLAIN = {"’": "'", "‘": "'", "“": '"', "”": '"', "—": ", ", "–": ", ", "…": "..."}
ALLOWED = re.compile(r"[A-Za-zÀ-ÖØ-öø-ÿ0-9 ,.?!'\":;-]*")  # café, résumé keep their accents
# Compounds the engine stumbled over with their hyphens in every seed tried ("tip a thong", "a own a page").
RESPELL = {"tip-of-the-tongue": "tip of the tongue", "one-page": "one page"}


def model_text(sentence: str) -> str:
    out = sentence
    for mark, plain in {**PLAIN, **RESPELL}.items():
        out = out.replace(mark, plain)
    out = re.sub(r"\s+,", ",", re.sub(r"\s+", " ", out)).strip()
    assert ALLOWED.fullmatch(out), f"a character the speech engine has no rule for: {sentence!r}"
    return out


def sentences(text: str) -> list[str]:
    """One sentence per take, so a bad take is replaced alone and the pauses between sentences are the pack's own.
    A very short sentence ("Hi.", "Oh, no.") is kept with the sentence after it: a clone of two words wanders."""
    parts = [s for s in re.split(r"(?<=[.!?])\s+", text.strip()) if s]
    out, carry = [], ""
    for part in parts:
        part = f"{carry} {part}".strip()
        if len(part.split()) < SETTINGS["minSentenceWords"]:
            carry = part
        else:
            out.append(part)
            carry = ""
    if carry:
        if out:
            out[-1] = f"{out[-1]} {carry}"
        else:
            out.append(carry)
    assert out, text
    return out


def take_digest(clip: str, text: str, seed: int) -> str:
    return A.sha256(json.dumps([ENGINE, clip, text, seed], ensure_ascii=False).encode())[:24]


def trim(x: np.ndarray, threshold: float = 0.01, pad: float = 0.06) -> np.ndarray:
    loud = np.where(np.abs(x) > threshold * max(float(np.abs(x).max()), 1e-4))[0]
    if not len(loud):
        return x
    return x[max(loud[0] - int(pad * RATE), 0):min(loud[-1] + int(pad * RATE), len(x))]


def even_out(x: np.ndarray) -> np.ndarray:
    """Every take at one speech loudness, so the two speakers of a conversation are equally loud."""
    speech = x[np.abs(x) > 0.02 * max(float(np.abs(x).max()), 1e-4)]
    rms = float(np.sqrt(np.mean(speech ** 2))) if speech.size else 0.0
    return x * (SETTINGS["takeRms"] / rms) if rms > 1e-5 else x


class Engine:
    def __init__(self):
        import soundfile as sf
        self.sf = sf
        self.clips = {}
        for code, clip in A.cosy_clips().items():
            path = A.PACK / "voices" / clip["file"]
            assert path.exists(), f"{path}: no reference clip (design_voices.py)"
            self.clips[path.stem] = dict(code=code, path=path, text=clip["text"], sha256=A.sha256(path.read_bytes()),
                                         design=clip["design"], seed=clip["seed"])
        doc = json.loads(SEEDS_FILE.read_text(encoding="utf-8")) if SEEDS_FILE.exists() else {}
        self.seeds = doc.get("seeds", {})
        self.model = None
        self.made = self.reused = 0
        CACHE.mkdir(parents=True, exist_ok=True)

    def load(self):
        checkout = Path(os.environ["APPDATA"]) / "OmniVoice" / "engines" / "cosyvoice" / "CosyVoice"
        sidecars = [Path(os.environ.get("LOCALAPPDATA", "")) / "Programs" / "VoiceStudio" / "resources" / "backend",
                    Path(os.environ["APPDATA"]) / "VoiceStudio" / "runtime" / "project" / "backend"]
        sidecar = next((p / "engines" / "cosyvoice_subprocess" / "main.py" for p in sidecars
                        if (p / "engines" / "cosyvoice_subprocess" / "main.py").exists()), None)
        assert sidecar and checkout.exists(), "VoiceStudio with its CosyVoice engine is not installed"
        os.environ["OMNIVOICE_COSYVOICE_DIR"] = str(checkout)
        # VoiceStudio's sidecar loads the weights in full precision and repairs the Qwen cache mask.
        spec = importlib.util.spec_from_file_location("voicestudio_cosyvoice", sidecar)
        side = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(side)
        here = os.getcwd()
        os.chdir(checkout)
        try:
            self.model = side._load_model(io.BytesIO())
        finally:
            os.chdir(here)
        assert self.model.sample_rate == RATE, self.model.sample_rate

    def take(self, voice: str, sentence: str) -> tuple[np.ndarray, dict]:
        """One sentence in one voice: (trimmed and evened samples, its line for the validator)."""
        clip = self.clips[voice]
        text = model_text(sentence)
        seed = self.seeds.get(f"{voice}|{text}", DEFAULT_SEED)
        digest = take_digest(clip["path"].name, text, seed)
        path = CACHE / f"{digest}.wav"
        if not path.exists():
            import torch
            if self.model is None:
                self.load()
            # The model now and then stops after a few frames; such an empty take is drawn again (seed + 1000,
            # + 2000, ...), which stays repeatable because each draw starts from its own seed.
            floor = RATE * 0.09 * len(text.split())
            for attempt in range(6):
                torch.manual_seed(seed + 1000 * attempt)
                chunks = list(self.model.inference_zero_shot(text, SYSTEM_PROMPT + clip["text"], str(clip["path"]),
                                                             stream=False))
                audio = torch.cat([c["tts_speech"] for c in chunks], dim=1).reshape(-1).cpu().numpy().astype(np.float32)
                if len(trim(audio)) > floor and np.isfinite(audio).all():
                    break
            else:
                raise AssertionError(f"no usable take for {voice}: {text}")
            partial = CACHE / f"{digest}.{os.getpid()}.partial.wav"
            self.sf.write(partial, audio, RATE)
            os.replace(partial, path)
            self.made += 1
            if self.made % 25 == 0:
                print(f"  {self.made} new takes", flush=True)
        else:
            self.reused += 1
        audio, rate = self.sf.read(str(path), dtype="float32")
        assert rate == RATE
        return even_out(trim(audio.reshape(-1))), dict(ref=clip["path"].name, voice=voice, code=clip["code"],
                                                         text=text, seed=seed, take=digest)


def silence(seconds: float) -> np.ndarray:
    return np.zeros(int(round(seconds * RATE)), dtype=np.float32)


def level(audio: np.ndarray) -> tuple[np.ndarray, float]:
    """One constant gain per file, as in generate_audio.py: speech RMS (20 ms frames above -50 dBFS) to the
    target, peak kept below the ceiling."""
    frames = audio[: len(audio) // 480 * 480].reshape(-1, 480)
    rms = np.sqrt((frames.astype(np.float64) ** 2).mean(axis=1))
    active = rms[rms > 10 ** (-50 / 20)]
    speech = float(np.sqrt((active ** 2).mean())) if active.size else 1e-3
    gain = 10 ** (SETTINGS["targetRmsDb"] / 20) / speech
    gain = min(gain, SETTINGS["peakCeiling"] / max(float(np.abs(audio).max()), 1e-6))
    return audio * gain, round(gain, 4)


def encode(audio: np.ndarray, path: Path, title: str) -> None:
    pcm = (np.clip(audio, -1, 1) * 32767).astype("<i2").tobytes()
    partial = path.with_suffix(".partial.mp3")
    subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-f", "s16le", "-ar", str(RATE), "-ac", "1",
                    "-i", "-", "-codec:a", "libmp3lame", "-b:a", SETTINGS["bitrate"], "-fflags", "+bitexact",
                    "-flags:a", "+bitexact", "-metadata", f"title={title}", str(partial)], input=pcm, check=True)
    os.replace(partial, path)


def probe(path: Path) -> float:
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of",
                                          "default=noprint_wrappers=1:nokey=1", str(path)], text=True))


def title(form: int, item: dict) -> str:
    if item["section"] == "listening":
        numbers = item["questions"]
        span = f"Q{numbers[0]}" + (f"-{numbers[-1]}" if len(numbers) > 1 else "")
        return f"TOEFL practice {form:02d} - Listening {A.MODULE_TITLES[item['module']]} - {span} {A.TYPES[item['type']]}"
    what = item["type"].replace("_", " ")
    return f"TOEFL practice {form:02d} - Speaking - {what}" + (f" {item['questions'][0]}" if item["questions"] else "")


def make(engine: Engine, form: int, item: dict, previous: dict | None, force: bool, lines: list[dict]) -> dict:
    folder = A.PACK / f"mock-{form:02d}" / "audio"
    path = folder / item["file"]
    segments = [dict(s, spoken=A.spoken(s["text"])) for s in item["segments"]]
    plan = []  # per segment: its sentences with the seed each will use
    for s in segments:
        s["sentences"] = sentences(s["spoken"])
        plan.append([[s["speaker"], s["voice"], model_text(x),
                      engine.seeds.get(f"{s['voice']}|{model_text(x)}", DEFAULT_SEED)] for x in s["sentences"]])
    basis = [item["sourceSha256"], plan, SETTINGS, ENGINE,
             sorted({engine.clips[s["voice"]]["sha256"] for s in segments})]
    fingerprint = A.sha256(A.canonical(basis).encode())
    kept = (not force and previous and previous.get("fingerprint") == fingerprint and path.exists()
            and previous.get("sha256") == A.sha256(path.read_bytes()))
    if kept:  # its takes are still listed for the validator; nothing is generated or read
        for segment in plan:
            for _, voice, text, seed in segment:
                clip = engine.clips[voice]
                lines.append(dict(ref=clip["path"].name, voice=voice, code=clip["code"], text=text, seed=seed,
                                  take=take_digest(clip["path"].name, text, seed), recording=item["id"]))
        return dict(previous, status="kept")
    parts, timeline, cursor = [silence(SETTINGS["leadSeconds"])], [], SETTINGS["leadSeconds"]
    for index, segment in enumerate(segments):
        if index:
            parts.append(silence(SETTINGS["turnGapSeconds"]))
            cursor += SETTINGS["turnGapSeconds"]
        start = cursor
        for n, sentence in enumerate(segment["sentences"]):
            if n:
                parts.append(silence(SETTINGS["sentenceGapSeconds"]))
                cursor += SETTINGS["sentenceGapSeconds"]
            samples, line = engine.take(segment["voice"], sentence)
            lines.append(dict(line, recording=item["id"]))
            parts.append(samples)
            cursor += len(samples) / RATE
        entry = dict(speaker=segment["speaker"], code=segment["code"], voice=segment["voice"],
                     start=round(start, 3), seconds=round(cursor - start, 3), text=segment["text"])
        if segment["spoken"] != segment["text"]:
            entry["spoken"] = segment["spoken"]
        timeline.append(entry)
    parts.append(silence(SETTINGS["tailSeconds"]))
    audio, gain = level(np.concatenate(parts))
    encode(audio, path, title(form, item))
    revision = 1 if not previous else previous.get("revision", 1) + (previous.get("fingerprint") != fingerprint)
    voices = {}
    for s in timeline:
        voices[s["speaker"] or "Speaker"] = dict(code=s["code"], voice=s["voice"])
    return dict(id=item["id"], file=item["file"], section=item["section"], module=item["module"], type=item["type"],
                questions=item["questions"], voices=voices, seconds=round(probe(path), 3),
                pcmSeconds=round(len(audio) / RATE, 3), pauseAfterSeconds=item["pause"], bytes=path.stat().st_size,
                sha256=A.sha256(path.read_bytes()), sourceSha256=item["sourceSha256"], fingerprint=fingerprint,
                revision=revision, gain=gain, segments=timeline, status="made")


def generate(engine: Engine, form: int, patterns: list[str] | None, force: bool) -> None:
    mock = A.load(form)
    items = A.recordings(mock)
    folder = A.PACK / f"mock-{form:02d}" / "audio"
    folder.mkdir(exist_ok=True)
    manifest_path = A.manifest_path(form)
    old = {}
    if manifest_path.exists():
        old = {r["id"]: r for r in json.loads(manifest_path.read_text(encoding="utf-8"))["recordings"]}
    records, lines = [], []
    for item in items:
        selected = not patterns or any(fnmatch.fnmatch(item["id"], p) for p in patterns)
        previous = old.get(item["id"])
        if not selected:
            if previous:
                records.append(dict(previous, status="kept"))
            continue
        record = make(engine, form, item, previous, force, lines)
        records.append(record)
        if record["status"] == "made":
            print(f"Form {form:02d} {item['id']}: {record['seconds']:.1f} s (revision {record['revision']})", flush=True)
    complete = [r["id"] for r in records] == [i["id"] for i in items]
    for record in records:
        record.pop("status", None)
    expected = {i["file"] for i in items} | {"audio-manifest.json"}
    stray = sorted(p.name for p in folder.iterdir() if p.name not in expected)
    if stray:
        print(f"Form {form:02d}: files not in the recording list (left untouched): {stray}", flush=True)
    seconds = {r["id"]: r["seconds"] for r in records}
    voice_map, narrators = A.voices_for(form)
    manifest = dict(form=form, id=mock["id"], generated=datetime.date.today().isoformat(),
                    generator="MockExmps/toefl-mocks/_source/generate_audio_cosy.py", complete=complete,
                    engine=dict(model=f"{ENGINE} (FunAudioLLM/CosyVoice, Apache-2.0), zero-shot clones of the "
                                      "designed reference clips in voices/", url=MODEL_URL,
                                runner="VoiceStudio CosyVoice engine, local GPU",
                                clips={c["code"]: dict(file=c["path"].name, sha256=c["sha256"], transcript=c["text"],
                                                       design=c["design"], seed=c["seed"])
                                       for c in engine.clips.values()}),
                    settings=SETTINGS, voiceMap=voice_map, narrators=narrators,
                    renderings=[dict(pattern=p, spoken=r) for p, r in A.RENDERINGS],
                    timing=A.timing(items, seconds, mock) if complete else None, recordings=records)
    A.write_json(manifest_path, manifest)
    if not patterns:
        A.write_json(CACHE / f"form-{form:02d}.lines.json", dict(form=form, lines=lines))
    if complete:
        t = manifest["timing"]
        print(f"Form {form:02d}: {len(records)} recordings, {len(lines)} takes; sitting time " + ", ".join(
            f"{k} {A.clock(v['totalSeconds'])} (blueprint {v['blueprintMinutes']} min)" for k, v in t.items()),
            flush=True)
    else:
        print(f"Form {form:02d}: manifest written for {len(records)} of {len(items)} recordings", flush=True)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--forms", nargs="+", type=int, default=list(A.COSY_FORMS))
    parser.add_argument("--items", nargs="+", help="recording ids or shell-style patterns, e.g. 'speaking-*'")
    parser.add_argument("--force", action="store_true", help="encode the selected recordings again")
    args = parser.parse_args()
    assert set(args.forms) <= set(A.COSY_FORMS), args.forms
    engine = Engine()
    for form in args.forms:
        generate(engine, form, args.items, args.force)
    A.render_index()
    print(f"Done: {engine.made} takes generated, {engine.reused} reused from the cache", flush=True)


if __name__ == "__main__":
    main()
