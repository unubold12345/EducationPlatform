"""Refreshes `scriptSha256` in the HSK recording manifests after a change that is not spoken (an explanation).

Each part's manifest entry carries the hash of its whole listening sets in the pack, explanations included, so a corrected
explanation makes the recording look stale although no spoken line changed. This compares the pack's current sets with the
committed ones (git HEAD) with every `explanation` left out: if they are equal the recording is still right and only the
hash is rewritten; if anything else changed it stops, and the part must be recorded again (generate-hsk-audio-v2.py).

  python -B -X utf8 scripts/audio/hsk-script-hashes.py
"""
import hashlib
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'assets' / 'hsk-audio-v2'


def stable(value):
    return json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(',', ':'))


def unexplained(value):
    if isinstance(value, dict):
        return {key: unexplained(item) for key, item in value.items() if key != 'explanation'}
    return [unexplained(item) for item in value] if isinstance(value, list) else value


def part_sets(mock, part):
    return [entry for entry in next(stage for stage in mock['stages'] if stage['id'] == 'hsk-l')['sets'] if int(entry['key'][1]) == part]


def main():
    changed = 0
    for path in sorted(OUT.glob('*-audio.json')):
        manifest = json.loads(path.read_text(encoding='utf-8'))
        slug = manifest['slug']
        pack = f'MockExmps/hsk-mocks/{slug}/mock.json'
        if not (ROOT / pack).exists():   # the free mock's pack is elsewhere and has its own check
            continue
        now = json.loads((ROOT / pack).read_text(encoding='utf-8'))
        before = json.loads(subprocess.run(['git', 'show', 'HEAD:' + pack], cwd=ROOT, capture_output=True, check=True).stdout.decode('utf-8'))
        for part in manifest['parts']:
            sets = part_sets(now, part['part'])
            digest = hashlib.sha256(stable(sets).encode()).hexdigest()
            if digest == part['scriptSha256']:
                continue
            if stable(unexplained(sets)) != stable(unexplained(part_sets(before, part['part']))):
                sys.exit(f"{slug} part {part['part']}: more than an explanation changed; record it again")
            part['scriptSha256'] = digest
            changed += 1
            print(f"{slug} part {part['part']}: explanation only, hash refreshed")
        path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n', encoding='utf-8', newline='\n')
    print(f'{changed} parts refreshed')


if __name__ == '__main__':
    main()
