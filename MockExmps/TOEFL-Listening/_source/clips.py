"""What gets recorded for each TOEFL Listening Lab test, shared by build.py and generate_audio.py (standard library only).

One recording ("clip") per spoken item: each Choose a Response prompt, each conversation, announcement and talk.
Nothing here changes a script; the speech-only renderings below are what the engine is handed.
"""
from __future__ import annotations

import hashlib
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
PACK = HERE.parent
ROOT = PACK.parent.parent
AUDIO_SITE = ROOT / "assets" / "toefl-listening"
MANIFESTS = PACK / "audio"
PREFIX = {"router": "r", "lower": "l", "upper": "u"}
MODULES = ("router", "lower", "upper")
FIRST_NUMBER = {"router": 1, "lower": 33, "upper": 33}
RESPONSE_SECONDS = 20
SECONDS_PER_QUESTION = 25
PAGE_SECONDS = 2

# Kokoro-82M has American (a*) and British (b*) stock voices only; the two "AU" codes use a second British woman and
# man (as the mocks' recordings do), so all six codes keep their own voice.
VOICE_MAP = {
    "F-US": "af_heart", "M-US": "am_michael", "F-UK": "bf_emma", "M-UK": "bm_george", "F-AU": "bf_isabella",
    "M-AU": "bm_fable",
}
RENDERINGS = [(r"\bDr\. ", "Doctor "), (r"\bMr\. ", "Mister "), (r"\bMrs\. ", "Missus "), (r"\bMs\. ", "Miz ")]
# What a script may contain: letters, spaces and plain punctuation. Digits and symbols must be written as words.
UNSPEAKABLE = re.compile(r"[^A-Za-zé .,?!'’:;\-]")
ABBREVIATION = re.compile(r"\b(?:St|etc|e\.g|i\.e|vs|No|Prof|approx)\.")


def unspeakable(text: str) -> list[str]:
    """Problems that stop a script from being handed to the speech engine as it is."""
    found = sorted(set(UNSPEAKABLE.findall(text)))
    out = [f"character {c!r}" for c in found]
    out += [f"abbreviation {a!r}" for a in ABBREVIATION.findall(text)]
    if re.search(r"\b[A-Z]{3,}\b", text):
        out.append("a word in capitals: " + ", ".join(sorted(set(re.findall(r"\b[A-Z]{3,}\b", text)))))
    if " - " in text or "--" in text or "..." in text:
        out.append("a dash or ellipsis used as punctuation")
    return out


def spoken(text: str) -> str:
    out = text.replace("’", "'")
    for pattern, replacement in RENDERINGS:
        out = re.sub(pattern, replacement, out)
    return out


def canonical(value) -> str:
    return json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":"))


def sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def number_test(test: dict) -> dict:
    """Question numbers per task: Module 1 is 1-32, each Module 2 is 33-47. Returns {module: [(task, [numbers])]}."""
    out = {}
    for module in MODULES:
        n = FIRST_NUMBER[module]
        rows = []
        for task in test[module]:
            count = 1 if task["type"] == "choose_response" else len(task["questions"])
            rows.append((task, list(range(n, n + count))))
            n += count
        out[module] = rows
    return out


def recordings(test: dict) -> list[dict]:
    """Every clip of one test, in playing order: id ("r-01"), file ("03-r-01.mp3"), module, type, questions,
    source (exact script text), segments [{speaker, code, voice, text}]."""
    items = []
    for module, rows in number_test(test).items():
        for task, numbers in rows:
            kind = task["type"]
            clip = f"{PREFIX[module]}-{numbers[0]:02d}"
            if kind == "choose_response":
                source = task["prompt"]
                segments = [dict(speaker=None, code=task["voice"], text=source)]
            elif kind == "conversation":
                source = [list(turn) for turn in task["script"]]
                segments = [dict(speaker=who, code=task["voices"][who], text=line) for who, line in task["script"]]
            else:
                source = task["script"]
                segments = [dict(speaker=None, code=task["voice"], text=source)]
            for segment in segments:
                segment["voice"] = VOICE_MAP[segment["code"]]
            items.append(dict(id=clip, file=f"{test['number']:02d}-{clip}.mp3", module=module, type=kind,
                              questions=numbers, source=source, segments=segments,
                              sourceSha256=sha256(canonical(source).encode())))
    assert len({i["id"] for i in items}) == len(items)
    return items


def manifest_path(number: int) -> Path:
    return MANIFESTS / f"test-{number:02d}.json"


def load_manifest(number: int) -> dict:
    path = manifest_path(number)
    if not path.exists():
        return {}
    return {r["id"]: r for r in json.loads(path.read_text(encoding="utf-8"))["recordings"]}


def module_seconds(clip_seconds: list[float], responses: int, set_questions: int) -> int:
    """A module's clock: every recording once, the mocks' answer windows (20 s per Choose a Response item, 25 s per
    question of a set) and 2 s per page, rounded up to half a minute."""
    total = sum(clip_seconds) + PAGE_SECONDS * len(clip_seconds) + RESPONSE_SECONDS * responses \
        + SECONDS_PER_QUESTION * set_questions
    return int(-(-total // 30) * 30)
