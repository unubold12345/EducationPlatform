"""Machine check of the TOEFL Listening Lab recordings: files, hashes, and a Whisper round trip against each script.

Run from the repository root with a Python that has faster-whisper and numpy (the audio environment has both):

    & "$env:TEMP/education-free-audio-py312/Scripts/python.exe" -B MockExmps/toefl-listening-lab/_source/validate_audio.py [--tests 1 2 ...] [--device cuda]

Every clip of every test must exist, match its manifest hash and be newer than its script. Each is then transcribed
(faster-whisper `small.en`; a clip that differs is heard again with `medium.en` and the better transcript counts) and
compared with its script by the TOEFL pack's own comparison (`MockExmps/toefl-mocks/_source/validate_audio.py`, loaded,
never changed: numbers, contractions, fillers, spelling variants and homophones are normalised). Writes
`MockExmps/toefl-listening-lab/audio-validation.json` and prints the clips whose transcript differs: each of those needs a
look (a swallowed or mispronounced word shows here; so does a name Whisper spells its own way).
"""
from __future__ import annotations

import argparse
import datetime
import importlib
import importlib.util
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
PACK = HERE.parent
PACK_SOURCE = HERE.parents[1] / "toefl-mocks" / "_source"

spec = importlib.util.spec_from_file_location("toefl_pack_validate", PACK_SOURCE / "validate_audio.py")
V = importlib.util.module_from_spec(spec)
spec.loader.exec_module(V)
sys.path.insert(0, str(HERE))
import clips as C  # noqa: E402

sys.stdout.reconfigure(encoding="utf-8")


class Listener(V.Listener):
    """The pack's listener (25-second pieces cut at pauses, transcripts cached by file hash), on the chosen device."""

    def __init__(self, threads: int, device: str):
        super().__init__(threads)
        self.device = device

    def hear(self, path: Path, digest: str, name: str) -> str:
        if name not in self.models:
            from faster_whisper import WhisperModel
            self.models[name] = WhisperModel(name, device=self.device, cpu_threads=self.threads,
                                             compute_type="float32" if self.device == "cuda" else "int8")
        return super().hear(path, digest, name)


def names_of(tests: dict[int, dict]) -> set[str]:
    """Words written with a capital inside a sentence and never in lower case: personal and place names."""
    capital, lower = set(), set()
    for test in tests.values():
        for item in C.recordings(test):
            for segment in item["segments"]:
                text = segment["text"]
                for match in re.finditer(r"[A-Za-zé'’-]+", text):
                    word = match.group(0)
                    before = re.sub(r"\b(Dr|Mr|Mrs|Ms)\.$", r"\1", text[:match.start()].rstrip())
                    for part in V.words(word):
                        if word[0].isupper() and before and before[-1] not in ".!?":
                            capital.add(part)
                        elif word[0].islower():
                            lower.add(part)
    return capital - lower - V.NOT_NAMES


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--tests", nargs="+", type=int, default=list(range(1, 11)))
    parser.add_argument("--device", default="cpu", choices=["cpu", "cuda"])
    parser.add_argument("--threads", type=int, default=8)
    args = parser.parse_args()
    tests = {n: importlib.import_module(f"test{n:02d}").TEST for n in args.tests if (HERE / f"test{n:02d}.py").exists()}
    names = names_of(tests)
    listener = Listener(args.threads, args.device)
    problems, rows, total_words, total_errors, clips = [], [], 0, 0, 0
    for number, test in tests.items():
        manifest = C.load_manifest(number)
        for item in C.recordings(test):
            where = f"test {number:02d} {item['id']}"
            record, path = manifest.get(item["id"]), C.AUDIO_SITE / item["file"]
            if not record or not path.exists():
                problems.append(f"{where}: no recording")
                continue
            digest = C.sha256(path.read_bytes())
            if digest != record["sha256"]:
                problems.append(f"{where}: file differs from its manifest hash")
            if record["sourceSha256"] != item["sourceSha256"]:
                problems.append(f"{where}: recording is older than its script")
                continue
            seconds, fault = V.probe(path)
            if fault:
                problems.append(f"{where}: {fault}")
            expected = " ".join(C.spoken(s["text"]) for s in item["segments"])
            check = V.compare(expected, listener.hear(path, digest, "small.en"), names)
            if check["errors"]:
                other = V.compare(expected, listener.hear(path, digest, "medium.en"), names)
                if V.better(check, other):
                    check = other
            clips += 1
            total_words += check["words"]
            total_errors += check["errors"]
            rate = check["words"] / max(seconds - 0.9, 1) * 60
            rows.append(dict(test=number, id=item["id"], type=item["type"], seconds=round(seconds, 2),
                             wordsPerMinute=round(rate), **{k: check[k] for k in ("words", "errors", "wordErrors", "nameErrors")},
                             diffs=check["diffs"]))
    differing = [r for r in rows if r["errors"]]
    summary = (f"{clips} clips in {len(tests)} tests: {clips - len(differing)} match their script word for word after "
               f"normalisation; {len(differing)} differ ({total_errors} word differences in {total_words} words).")
    out = dict(date=datetime.date.today().isoformat(), status="failed" if problems else "needs review" if differing else "passed",
               summary=summary, problems=problems, needsHumanEar=differing, recordings=rows)
    (PACK / "audio-validation.json").write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8",
                                                newline="\n")
    for line in problems:
        print("PROBLEM:", line)
    for row in sorted(differing, key=lambda r: (-r["wordErrors"], r["test"], r["id"])):
        for expected, heard, category in row["diffs"]:
            print(f"test {row['test']:02d} {row['id']} [{category}] script: {expected!r} | heard: {heard!r}")
    print(summary, f"({listener.made} new transcripts)")
    return 1 if problems else 0


if __name__ == "__main__":
    raise SystemExit(main())
