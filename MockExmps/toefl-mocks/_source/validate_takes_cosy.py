"""Machine check of the CosyVoice takes of TOEFL forms 10-12 (generate_audio_cosy.py): Whisper hears every sentence.

Run from the repository root with VoiceStudio's runtime Python (faster-whisper large-v3 on the GPU), offline:
  $env:HF_HUB_CACHE="$env:LOCALAPPDATA/OmniVoice/hf_cache"; $env:HF_HUB_OFFLINE="1"
  & "$env:APPDATA/VoiceStudio/runtime/project/.venv/Scripts/python.exe" -B `
      MockExmps/toefl-mocks/_source/validate_takes_cosy.py [--forms 10 ...] [--reseed] [--cpu] [--voices]

The generator lists the takes of a form in artifacts/voicestudio/toefl-cosy-cache/form-NN.lines.json. Each take is
transcribed and compared with its sentence by validate_audio.py's own normalisation (numbers, contractions,
spellings, homophones). A take is flagged when an ordinary word differs, when its sound per word is far from
normal (cut short, or running on after the sentence, which Whisper may still hear correctly), or when it stalls in
a long silence. A take that differs only in how a name is spelled is listed but not flagged. --reseed gives every
flagged take its next seed in cosy-seeds.json; run the generator again, then this again, until nothing new is
flagged (a sentence that has used every seed keeps its best-heard one and stays listed for a human ear).
--voices checks the reference clips instead: transcript against the clip's text, and the median pitch.
Transcripts are cached by take. Writes form-NN.takes-validation.json beside each lines file. Never run two
Whisper checks at once.
"""
from __future__ import annotations

import argparse
import ctypes
import glob
import json
import os
import re
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
import audio_items as A  # noqa: E402
import validate_audio as V  # noqa: E402

HERE = Path(__file__).resolve().parent
CACHE = A.PACK.parents[1] / "artifacts" / "voicestudio" / "toefl-cosy-cache"
HEARD = CACHE / "heard.json"
SEEDS_FILE = HERE / "cosy-seeds.json"
SEED_ROUND = [7, 23, 11, 3, 42, 5]
PACE = (0.13, 0.62)  # seconds of sound per word
LONGEST_SILENCE = 1.0  # seconds inside one sentence


def gpu_libraries() -> None:
    """CTranslate2 wants cuDNN 8 beside torch's cuDNN 9 (VoiceStudio side-loads it; see its backend/core/cudnn8.py)."""
    site = Path(sys.prefix) / "Lib" / "site-packages"
    for folder in [site / "cudnn8_compat" / "nvidia" / "cudnn" / "bin", site / "torch" / "lib"]:
        if folder.exists():
            os.add_dll_directory(str(folder))
    for library in sorted(glob.glob(str(site / "cudnn8_compat" / "nvidia" / "cudnn" / "bin" / "cudnn*64_8.dll"))):
        ctypes.CDLL(library)


def sound(audio: np.ndarray, rate: int) -> tuple[float, float]:
    """(seconds from the first to the last sound, longest silence between them)."""
    peak = max(float(np.abs(audio).max()), 1e-4)
    loud = np.where(np.abs(audio) > 0.01 * peak)[0]
    if not len(loud):
        return 0.0, 0.0
    frame = rate // 100
    body = audio[loud[0]:loud[-1] + 1]
    frames = body[: len(body) // frame * frame].reshape(-1, frame)
    quiet = np.sqrt((frames.astype(np.float64) ** 2).mean(axis=1)) < 0.02 * peak
    longest = run = 0
    for q in quiet:
        run = run + 1 if q else 0
        longest = max(longest, run)
    return (loud[-1] - loud[0]) / rate, longest * frame / rate


def pitch(audio: np.ndarray, rate: int) -> float:
    """Median pitch in Hz of the voiced 40 ms frames (autocorrelation, 60-400 Hz)."""
    size, low, high = int(0.04 * rate), rate // 400, rate // 60
    values = []
    peak = float(np.abs(audio).max())
    for start in range(0, len(audio) - size, size // 2):
        frame = audio[start:start + size].astype(np.float64)
        if np.sqrt((frame ** 2).mean()) < 0.1 * peak:
            continue
        frame = frame - frame.mean()
        corr = np.correlate(frame, frame, mode="full")[size - 1:]
        if corr[0] <= 0:
            continue
        lag = low + int(np.argmax(corr[low:high]))
        if corr[lag] / corr[0] > 0.5:
            values.append(rate / lag)
    return float(np.median(values)) if values else 0.0


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--forms", nargs="+", type=int, default=list(A.COSY_FORMS))
    parser.add_argument("--reseed", action="store_true")
    parser.add_argument("--cpu", action="store_true")
    parser.add_argument("--voices", action="store_true", help="check the reference clips instead of the takes")
    args = parser.parse_args()
    sys.stdout.reconfigure(encoding="utf-8")
    if not args.cpu:
        gpu_libraries()
    import soundfile as sf
    from faster_whisper import WhisperModel
    model = WhisperModel("large-v3", device="cpu" if args.cpu else "cuda",
                         compute_type="int8" if args.cpu else "float32")

    def transcribe(path: Path) -> str:
        segments, _ = model.transcribe(str(path), language="en", beam_size=5, temperature=0.0,
                                       condition_on_previous_text=False, vad_filter=False)
        return " ".join(s.text.strip() for s in segments).strip()

    if args.voices:
        bad = 0
        for code, clip in A.cosy_clips().items():
            path = A.PACK / "voices" / clip["file"]
            audio, rate = sf.read(str(path), dtype="float32")
            heard = transcribe(path)
            check = V.compare(clip["text"], heard)
            hz = pitch(audio.reshape(-1), rate)
            woman = code.startswith("F") or code.endswith("-F")
            fits = (150 <= hz <= 300) if woman else (70 <= hz <= 160)
            bad += bool(check["errors"]) or not fits
            print(f"{code}: {len(audio) / rate:.1f} s, median pitch {hz:.0f} Hz ({'fits' if fits else 'DOES NOT FIT'} a "
                  f"{'woman' if woman else 'man'}), {check['errors']} word differences; heard: {heard}")
        return 1 if bad else 0

    names = V.pack_names()
    heard = json.loads(HEARD.read_text(encoding="utf-8")) if HEARD.exists() else {}
    seeds_doc = json.loads(SEEDS_FILE.read_text(encoding="utf-8")) if SEEDS_FILE.exists() else {}
    seeds = seeds_doc.setdefault("seeds", {})
    scores = seeds_doc.setdefault("heard", {})  # "<voice>|<sentence>" -> {seed: score}: what each tried seed scored
    total_flagged = total_reseeded = total_names = 0
    for form in args.forms:
        file = CACHE / f"form-{form:02d}.lines.json"
        if not file.exists():
            print(f"form {form:02d}: no lines file (run generate_audio_cosy.py without --items)")
            continue
        lines = json.loads(file.read_text(encoding="utf-8"))["lines"]
        flagged, name_only, seen = [], [], set()
        for line in lines:
            if line["take"] in seen:
                continue
            seen.add(line["take"])
            path = CACHE / f"{line['take']}.wav"
            if not path.exists():
                flagged.append(dict(line, problem="no cached take"))
                continue
            if line["take"] not in heard:
                heard[line["take"]] = transcribe(path)
            said = heard[line["take"]].replace("&", " and ")  # "Cobb & Finch"
            check = V.compare(line["text"], said, names)
            audio, rate = sf.read(str(path), dtype="float32")
            seconds, gap = sound(audio.reshape(-1), rate)
            # Words as spoken: the comparison counts "twenty-one hundred" as one number, the voice says three words.
            spoken = len(re.findall(r"[A-Za-z0-9']+", line["text"]))
            pace = seconds / max(spoken, 1)
            # A take of a few words ("Hi, everyone.", "It's long, I know.") is said slowly, with its pause; only a
            # much longer one is a fault.
            slow = PACE[1] if spoken >= 5 else 1.0
            reasons = []
            if check["wordErrors"]:
                reasons.append("words")
            if not PACE[0] <= pace <= slow:
                reasons.append("pace")
            if gap > LONGEST_SILENCE:
                reasons.append("silence")
            entry = dict(line, heard=said, wordErrors=check["wordErrors"], nameErrors=check["nameErrors"],
                         words=check["words"], diffs=check["diffs"], pace=round(pace, 3), silence=round(gap, 2),
                         reasons=reasons)
            if not reasons:
                if check["nameErrors"]:
                    name_only.append(entry)
                continue
            key = f"{line['voice']}|{line['text']}"
            if args.reseed:
                tried = scores.setdefault(key, {})
                score = 1 - check["wordErrors"] / max(check["words"], 1)
                tried[str(line["seed"])] = round(score if reasons == ["words"] else min(score, 0.5), 4)
                untried = [seed for seed in SEED_ROUND if str(seed) not in tried]
                if untried:
                    seeds[key] = untried[0]
                    entry["nextSeed"] = untried[0]
                    total_reseeded += 1
                else:
                    best = max(tried, key=lambda seed: tried[seed])
                    seeds[key] = int(best)
                    entry["keptSeed"] = int(best)
                    total_reseeded += int(best) != line["seed"]
            flagged.append(entry)
        A.write_json(CACHE / f"form-{form:02d}.takes-validation.json",
                     dict(form=form, checked=len(seen), flagged=flagged, nameOnly=name_only))
        HEARD.write_text(json.dumps(heard, ensure_ascii=False, indent=0), encoding="utf-8")
        for item in flagged:
            print(f"form {form:02d}", json.dumps({k: item.get(k) for k in (
                "recording", "code", "reasons", "text", "heard", "diffs", "pace", "silence", "seed", "nextSeed",
                "keptSeed", "problem") if item.get(k) is not None}, ensure_ascii=False))
        for item in name_only:
            print(f"form {form:02d} name only:", json.dumps({k: item[k] for k in ("recording", "code", "diffs")},
                                                               ensure_ascii=False))
        total_flagged += len(flagged)
        total_names += len(name_only)
        print(f"form {form:02d}: {len(seen)} takes, {len(flagged)} flagged, {len(name_only)} differ only in a name",
              flush=True)
    if args.reseed:
        SEEDS_FILE.write_text(json.dumps(seeds_doc, ensure_ascii=False, indent=1, sort_keys=True) + "\n",
                              encoding="utf-8", newline="\n")
    print(f"TOTAL flagged {total_flagged}, name-only {total_names}, new seeds {total_reseeded}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
