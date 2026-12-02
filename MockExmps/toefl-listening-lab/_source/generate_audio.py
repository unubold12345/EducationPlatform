"""Offline Kokoro recordings for the TOEFL Listening Lab tests 01-10.

Run from the repository root with the Python 3.12 environment that has kokoro-onnx, onnxruntime and numpy (see
MockExmps/toefl-mocks/AUDIO.md, "Regenerate"); FFmpeg must be on PATH:

    & "$env:TEMP/education-free-audio-py312/Scripts/python.exe" -B MockExmps/toefl-listening-lab/_source/generate_audio.py [--tests 1 2 ...] [--items "r-*" ...] [--force]

The engine, voices, pacing, levelling, encoding and pronunciation corrections are the TOEFL pack's own
(`MockExmps/toefl-mocks/_source/generate_audio.py`, loaded, never changed), so these recordings sound like the mocks'. One
MP3 per clip goes to `assets/toefl-listening/NN-<clip>.mp3` (server-side files of the website; never public) and one
manifest per test to `MockExmps/toefl-listening-lab/audio/test-NN.json`. A clip whose script, voices, settings, model and
voice tables are unchanged is kept, so the script can be re-run after correcting one script; a changed script yields
the next revision of that file only. Run build.py afterwards: it reads the lengths from the manifests.
"""
from __future__ import annotations

import argparse
import datetime
import fnmatch
import importlib
import importlib.util
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
PACK_SOURCE = HERE.parents[1] / "toefl-mocks" / "_source"

spec = importlib.util.spec_from_file_location("toefl_pack_audio", PACK_SOURCE / "generate_audio.py")
G = importlib.util.module_from_spec(spec)
spec.loader.exec_module(G)  # puts the pack's folder on sys.path for its own audio_items
sys.path.insert(0, str(HERE))
import clips as C  # noqa: E402

np = G.np


def make(engine, number: int, item: dict, previous: dict | None, force: bool) -> dict:
    path = C.AUDIO_SITE / item["file"]
    segments = [dict(s, spoken=C.spoken(s["text"])) for s in item["segments"]]
    for s in segments:
        s["phonemes"], s["fixes"] = engine.phonemes(s["spoken"], s["voice"])
    basis = [item["sourceSha256"], [[s["speaker"], s["voice"], s["spoken"]] for s in segments], G.SETTINGS,
             engine.model["modelSha256"], sorted({engine.voiceSha256[s["voice"]] for s in segments}),
             [[s["fixes"], s["phonemes"]] for s in segments if s["fixes"]]]
    fingerprint = C.sha256(C.canonical(basis).encode())
    if (not force and previous and previous.get("fingerprint") == fingerprint and path.exists()
            and previous.get("sha256") == C.sha256(path.read_bytes())):
        return dict(previous, status="kept")
    lead, gap, turn = G.SETTINGS["leadSeconds"], G.SETTINGS["sentenceGapSeconds"], G.SETTINGS["turnGapSeconds"]
    parts, timeline, cursor = [G.silence(lead)], [], lead
    for index, segment in enumerate(segments):
        if index:
            parts.append(G.silence(turn))
            cursor += turn
        start = cursor
        for n, chunk in enumerate(engine.chunks(segment["phonemes"])):
            if n:
                parts.append(G.silence(gap))
                cursor += gap
            samples = engine.chunk(chunk, segment["voice"])
            parts.append(samples)
            cursor += len(samples) / G.RATE
        entry = dict(speaker=segment["speaker"], code=segment["code"], voice=segment["voice"], start=round(start, 3),
                     seconds=round(cursor - start, 3), text=segment["text"])
        if segment["spoken"] != segment["text"]:
            entry["spoken"] = segment["spoken"]
        if segment["fixes"]:
            entry["phonemeFixes"] = segment["fixes"]
        timeline.append(entry)
    parts.append(G.silence(G.SETTINGS["tailSeconds"]))
    audio, gain = G.level(np.concatenate(parts))
    G.encode(audio, path, f"TOEFL Listening Lab {number:02d} - {item['id']} {item['type']}")
    revision = 1 if not previous else previous.get("revision", 1) + (previous.get("fingerprint") != fingerprint)
    return dict(id=item["id"], file=item["file"], module=item["module"], type=item["type"],
                questions=item["questions"], seconds=round(G.probe(path), 3), bytes=path.stat().st_size,
                sha256=C.sha256(path.read_bytes()), sourceSha256=item["sourceSha256"], fingerprint=fingerprint,
                revision=revision, gain=gain, segments=timeline, status="made")


def generate(engine, number: int, patterns: list[str] | None, force: bool) -> None:
    test = importlib.import_module(f"test{number:02d}").TEST
    items = C.recordings(test)
    for item in items:
        for segment in item["segments"]:
            problems = C.unspeakable(segment["text"])
            assert not problems, (number, item["id"], problems)
    C.AUDIO_SITE.mkdir(parents=True, exist_ok=True)
    C.MANIFESTS.mkdir(parents=True, exist_ok=True)
    old = C.load_manifest(number)
    records = []
    for item in items:
        selected = not patterns or any(fnmatch.fnmatch(item["id"], p) for p in patterns)
        previous = old.get(item["id"])
        if not selected:
            if previous:
                records.append(dict(previous, status="kept"))
            continue
        record = make(engine, number, item, previous, force)
        records.append(record)
        if record["status"] == "made":
            print(f"Test {number:02d} {item['id']}: {record['seconds']:.1f} s (revision {record['revision']})", flush=True)
    for record in records:
        record.pop("status", None)
    expected = {i["file"] for i in items}
    stray = sorted(p.name for p in C.AUDIO_SITE.glob(f"{number:02d}-*.mp3") if p.name not in expected)
    if stray:
        print(f"Test {number:02d}: files not in the clip list (left untouched): {stray}", flush=True)
    manifest = dict(test=number, generated=datetime.date.today().isoformat(),
                    generator="MockExmps/toefl-listening-lab/_source/generate_audio.py",
                    complete=[r["id"] for r in records] == [i["id"] for i in items],
                    engine=dict(engine.model, packages=engine.packages, voiceSha256=engine.voiceSha256),
                    settings=G.SETTINGS, voiceMap=C.VOICE_MAP, recordings=records)
    C.manifest_path(number).write_text(json.dumps(manifest, ensure_ascii=False, indent=1) + "\n", encoding="utf-8",
                                       newline="\n")
    speech = sum(r["seconds"] for r in records)
    print(f"Test {number:02d}: {len(records)} of {len(items)} clips, {speech / 60:.1f} min of recordings", flush=True)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--tests", nargs="+", type=int, default=list(range(1, 11)))
    parser.add_argument("--items", nargs="+", help="clip ids or shell-style patterns, e.g. 'r-0*' 'u-*'")
    parser.add_argument("--force", action="store_true", help="make the selected clips again")
    parser.add_argument("--threads", type=int, default=8)
    args = parser.parse_args()
    engine = G.Engine(G.MODEL_DIR, G.VOICE_DIR, args.threads)
    for number in args.tests:
        if not (HERE / f"test{number:02d}.py").exists():
            print(f"Test {number:02d}: no source file yet", flush=True)
            continue
        generate(engine, number, args.items, args.force)
    print(f"Done: {engine.made} sentences synthesised, {engine.reused} reused from the cache", flush=True)
    print("Phoneme corrections: " + ("; ".join(f"{note} x{count}" for note, count in sorted(engine.fixes_used.items()))
                                     or "none"), flush=True)


if __name__ == "__main__":
    main()
