# Keeps the recordings and clip schedules that older TOEFL sittings were built with (review finding 04, 2026-12-03).
#
# A sitting freezes its questions, including each listening question's `window` (clip start and window end), but the
# timeline and the MP3s are looked up by form. When a release re-records clips or changes the Lower schedule, a sitting
# started before it would play the new clip in its old windows. This script compares each earlier release with the
# current pack and writes, for every form part that differs:
#   - src/modules/exams/toefl/timeline-legacy.json: the old part's whole clip list (listening) or entry (speaking, with the
#     stage length that tells it apart), and `file` for each clip whose recording differs from the current one;
#   - assets/toefl-audio-legacy/<slug>-<clip>.<sha8>.mp3: those old recordings, content-addressed, never overwritten.
# catalog.ts picks the schedule whose windows match the sitting's own; the attempt audio route serves `file`.
# Run from the repository root after any TOEFL recording or timing change, and add the release that is being replaced
# to RELEASES first (its commit, before the change). It fails if two schedules cannot be told apart.
import hashlib, json, pathlib, subprocess, sys

RELEASES = [  # newest first
    ("b", "16265cf", "2026-11-29 re-check: Lower listening before the adult re-recording of b4271a8"),
    ("a", "c032899", "2026-11-18 first release: before three clips were re-recorded in 16265cf"),
]
ROOT = pathlib.Path.cwd()
SLUGS = [f"toefl-{i:02d}" for i in range(1, 10)]
LISTENING = ["l1", "l2-lower", "l2-higher"]
LEGACY_DIR = ROOT / "assets" / "toefl-audio-legacy"
OUT = ROOT / "src" / "modules" / "exams" / "toefl" / "timeline-legacy.json"


def git(*args):
    return subprocess.run(["git", *args], capture_output=True, check=True).stdout


def blobs(commit):
    out = {}
    for line in git("ls-tree", "-r", commit, "--", "assets/toefl-audio").decode().splitlines():
        meta, path = line.split("\t")
        out[path.rsplit("/", 1)[-1]] = meta.split()[2]
    return out


def sha(data):
    return hashlib.sha256(data).hexdigest()


def windows(clips):
    return sorted((q, round(c["start"], 3), round(c["windowEnd"], 3)) for c in clips for q in c["questions"])


def stage_seconds(definition):
    return {stage["id"]: stage["seconds"] for stage in definition["stages"]}


current = json.loads((ROOT / "src/modules/exams/toefl/timeline.json").read_text(encoding="utf-8"))
current_sha = {p.name: sha(p.read_bytes()) for p in (ROOT / "assets" / "toefl-audio").glob("*.mp3")}
current_stage = {slug: stage_seconds(json.loads((ROOT / "assets/toefl" / f"{slug}.json").read_text(encoding="utf-8"))) for slug in SLUGS}

legacy, files, errors = {}, {}, []
for name, commit, _ in RELEASES:
    timeline = json.loads(git("show", f"{commit}:src/modules/exams/toefl/timeline.json"))
    tree = blobs(commit)
    for slug in SLUGS:
        old_stage = stage_seconds(json.loads(git("show", f"{commit}:assets/toefl/{slug}.json")))
        parts = {}

        def recording(clip):
            """The old recording's legacy file name if it differs from the current one, else None."""
            base = f"{slug}-{clip}.mp3"
            data = git("cat-file", "blob", tree[base])
            digest = sha(data)
            if current_sha.get(base) == digest:
                return None
            target = f"{slug}-{clip}.{digest[:8]}.mp3"
            files[target] = data
            return target

        for part in LISTENING:
            old = timeline[slug][part]
            clips = []
            changed_audio = False
            for entry in old:
                file = recording(entry["clip"])
                changed_audio |= bool(file)
                clips.append({**entry, **({"file": file} if file else {})})
            if json.dumps(old) == json.dumps(current[slug][part]):
                if changed_audio:
                    errors.append(f"{name} {slug} {part}: a recording changed but the schedule did not, so sittings cannot be told apart")
                continue
            if windows(old) == windows(current[slug][part]):
                errors.append(f"{name} {slug} {part}: the schedule changed but no question window did")
                continue
            parts[part] = clips
        speaking = {}
        for stage_id, entry in timeline[slug]["speaking"].items():
            file = recording(entry["clip"])
            if not file and json.dumps(entry) == json.dumps(current[slug]["speaking"].get(stage_id)):
                continue
            if old_stage[stage_id] == current_stage[slug][stage_id]:
                errors.append(f"{name} {slug} {stage_id}: the clip changed but the stage length did not")
                continue
            speaking[stage_id] = {**entry, "stage": old_stage[stage_id], **({"file": file} if file else {})}
        if speaking:
            parts["speaking"] = speaking
        if not parts:
            continue
        # A part identical to the newer release's legacy part adds nothing: that one already serves it.
        newer = legacy.get(slug, [])
        for part in list(parts):
            if any(json.dumps(item["parts"].get(part)) == json.dumps(parts[part]) for item in newer):
                del parts[part]
        if parts:
            legacy.setdefault(slug, []).append({"revision": name, "commit": commit, "parts": parts})

# Two legacy listening parts of one form must differ in their windows, or a sitting could match the wrong one.
for slug, items in legacy.items():
    for part in LISTENING:
        seen = [windows(item["parts"][part]) for item in items if part in item["parts"]]
        if len(seen) != len({json.dumps(w) for w in seen}):
            errors.append(f"{slug} {part}: two older schedules have the same windows")
if errors:
    sys.exit("\n".join(errors))

LEGACY_DIR.mkdir(exist_ok=True)
for target, data in sorted(files.items()):
    path = LEGACY_DIR / target
    if path.exists():
        if sha(path.read_bytes()) != sha(data):
            sys.exit(f"{target} exists with other content")
        continue
    path.write_bytes(data)
OUT.write_text(json.dumps(legacy, indent=1, ensure_ascii=False) + "\n", encoding="utf-8", newline="\n")
print(f"{sum(len(v) for v in legacy.values())} older schedules in {len(legacy)} forms; {len(files)} recordings in {LEGACY_DIR.relative_to(ROOT)}")
for slug, items in legacy.items():
    print(" ", slug, "; ".join(f"{i['revision']}: " + ", ".join(i["parts"]) for i in items))
