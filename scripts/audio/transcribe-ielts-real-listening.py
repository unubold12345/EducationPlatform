"""Whisper transcripts of the recorded IELTS Listening sets (MockExmps/ielts/real-listening, local only), the input of
scripts/build/build-ielts-real-listening.mjs.

Each part file is cut at pauses (Silero VAD) into chunks of up to 24 s, and every chunk is transcribed on its own with
one punctuated prompt, so casing and punctuation cannot drift off for the rest of a recording. Whisper sometimes drops
the speech of a chunk or echoes the prompt instead ("Thank you for calling."), so a second step finds chunks whose
speech no word timestamp covers, or that came back as the prompt's words, and transcribes them again with the text
before them as the prompt; the new text is kept when it covers more of the speech and echoes nothing.

Setup: faster-whisper with the large-v3 model on a CUDA GPU (float32). Here it runs from the local VoiceStudio venv:
  "$env:APPDATA/VoiceStudio/runtime/project/.venv/Scripts/python.exe" -I scripts/transcribe-ielts-real-listening.py
      [--source DIR] [--out DIR] [mock-part ...]      e.g. 04-4 09-2 (default: all 48; existing outputs are kept)
Defaults: --source MockExmps/ielts/real-listening, --out artifacts/ielts-real-whisper3. The model is read from
%LOCALAPPDATA%/OmniVoice/hf_cache (set WHISPER_CACHE to use another folder). Read every repaired chunk in the log:
a repair that ends mid-sentence can invent an ending, which the fixes file then corrects.
The 2026-11-29 transcripts were made by the same two steps run one after the other; a rerun can differ in a few words
(Mock 04 Part 4 did), and the builder then reports each transcript correction it no longer finds.
"""
import json
import os
import re
import sys
import time
from pathlib import Path

VENV_SP = Path(sys.prefix) / "Lib/site-packages"
for dll_dir in (VENV_SP / "cudnn8_compat/nvidia/cudnn/bin", VENV_SP / "torch/lib"):
    if dll_dir.is_dir():
        os.add_dll_directory(str(dll_dir))
        os.environ["PATH"] = str(dll_dir) + os.pathsep + os.environ["PATH"]
sys.stdout.reconfigure(encoding="utf-8")

from faster_whisper import WhisperModel, decode_audio  # noqa: E402
from faster_whisper.vad import VadOptions, get_speech_timestamps  # noqa: E402


def option(name, default):
    return Path(sys.argv[sys.argv.index(name) + 1]) if name in sys.argv else Path(default)


SRC = option("--source", "MockExmps/ielts/real-listening")
OUT = option("--out", "artifacts/ielts-real-whisper3")
skip = {i + 1 for i, a in enumerate(sys.argv) if a in ("--source", "--out")}
WANT = [a for i, a in enumerate(sys.argv[1:], 1) if not a.startswith("--") and i not in skip] or [f"{m:02d}-{p}" for m in range(1, 13) for p in range(1, 5)]
SR = 16000
MAX_CHUNK = 24.0
PROMPT = "Good morning. Thank you for calling. Could you spell that for me, please? Yes, it's S-M-I-T-H. Now turn to Section 2."
ECHO = re.compile(r"thank you for calling|could you spell that for me, please\? yes, it's s-m-i-t-h|\bs-m-i-t-h\b|thank you\.?$", re.I)

model = WhisperModel("large-v3", device="cuda", compute_type="float32", local_files_only=True,
                     download_root=os.environ.get("WHISPER_CACHE") or str(Path(os.environ["LOCALAPPDATA"]) / "OmniVoice/hf_cache"))


def chunks_of(audio):
    speech = get_speech_timestamps(audio, VadOptions(min_silence_duration_ms=300, speech_pad_ms=150, max_speech_duration_s=MAX_CHUNK))
    groups = []
    for s in speech:
        start, end = s["start"] / SR, s["end"] / SR
        if groups and end - groups[-1]["start"] <= MAX_CHUNK and start - groups[-1]["end"] < 2.0:
            groups[-1]["end"] = end
            groups[-1]["speech"].append((start, end))
        else:
            groups.append({"start": start, "end": end, "speech": [(start, end)]})
    return groups


def transcribe(audio, chunk, prompt, repaired=False):
    a, b = max(0, int((chunk["start"] - 0.1) * SR)), min(len(audio), int((chunk["end"] + 0.1) * SR))
    result, _ = model.transcribe(audio[a:b], language="en", beam_size=5, word_timestamps=True,
                                 condition_on_previous_text=False, vad_filter=False, initial_prompt=prompt)
    offset = a / SR
    return [{
        "start": round(s.start + offset, 2), "end": round(s.end + offset, 2), "text": s.text.strip(),
        "avg_logprob": round(s.avg_logprob, 3), "no_speech_prob": round(s.no_speech_prob, 3), **({"repaired": True} if repaired else {}),
        "words": [{"w": w.word, "s": round(w.start + offset, 2), "e": round(w.end + offset, 2), "p": round(w.probability, 3)} for w in (s.words or [])],
    } for s in result]


def coverage(segments, chunk):
    words = [w for s in segments for w in s["words"]]
    def covered(a, b):
        total = sum(max(0.0, min(b, w["e"] + 0.15) - max(a, w["s"] - 0.15)) for w in words)
        return min(1.0, total / max(0.01, b - a))
    speech = sum(e - s for s, e in chunk["speech"])
    return sum(covered(s, e) * (e - s) for s, e in chunk["speech"]) / max(0.01, speech), speech


OUT.mkdir(parents=True, exist_ok=True)
for want in WANT:
    mock, part = want.split("-")
    name = f"ielts-{mock}-real-part-{part}"
    dest = OUT / f"{name}.json"
    if dest.exists():
        continue
    t0 = time.time()
    audio = decode_audio(str(SRC / f"mock-{mock}" / "audio" / f"{name}.mp3"), sampling_rate=SR)
    chunks = chunks_of(audio)
    segments = [segment for chunk in chunks for segment in transcribe(audio, chunk, PROMPT)]
    repairs = 0
    for chunk in chunks:
        near = [s for s in segments if s["start"] < chunk["end"] + 0.3 and s["end"] > chunk["start"] - 0.3]
        cover, speech = coverage(segments, chunk)
        echo = any(ECHO.search(s["text"]) for s in near)
        if not ((speech > 1.5 and cover < 0.6) or echo):
            continue
        before = [s for s in segments if s["end"] <= chunk["start"] + 0.3]
        fresh = transcribe(audio, chunk, " ".join(s["text"] for s in before[-3:])[-220:] or None, repaired=True)
        new_cover, _ = coverage(fresh, chunk)
        keep = bool(fresh) and (new_cover > cover + 0.05 or echo) and not any(ECHO.search(s["text"]) for s in fresh)
        print(f"{name} {chunk['start']:.1f}-{chunk['end']:.1f} cover {cover:.2f} -> {new_cover:.2f} {'KEPT' if keep else 'kept old'}: "
              f"{' '.join(s['text'] for s in fresh)[:300]}", flush=True)
        if keep:
            repairs += 1
            # Replace only the segments centred in this chunk, so a neighbour that merely touches it stays.
            owned = {id(s) for s in segments if chunk["start"] - 0.1 <= (s["start"] + s["end"]) / 2 <= chunk["end"] + 0.1}
            segments = sorted([s for s in segments if id(s) not in owned] + fresh, key=lambda s: s["start"])
    dest.write_text(json.dumps({"file": f"{name}.mp3", "duration": len(audio) / SR, "segments": segments}, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"{name}: {len(segments)} segments, {repairs} repaired chunks, {time.time() - t0:.0f}s", flush=True)
print("DONE", flush=True)
