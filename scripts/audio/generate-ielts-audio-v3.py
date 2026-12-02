r"""Re-record Part 3 of IELTS Academic Mocks 02-06 as audio revision 3 (2026-11-29).

In ten Part 3 segments the revision-2 source runs a student's line on after another speaker's turn (". Student: ..."),
so the revision-2 recording reads that line in the previous voice, often the tutor's, and says "Student". Revision 3
(ielts-additional-listening.ts, revision >= 3) gives each of those lines its own turn. Only Part 3 changes: Parts 1, 2
and 4 of revision 3 are the revision-2 files. Released files are never rewritten.

Synthesis is the revision-2 path as scripts/audio/generate-free-audio.py reproduces it (onnx-community Kokoro-82M fp32,
kokoro-js voice tables, espeak-ng phonemes, style row = phoneme count, silence trimmed), with the voices, narration,
gaps and pauses of scripts/audio/generate-ielts-audio.py. ffmpeg and ffprobe must be on PATH.
Setup: the Python 3.12 venv described in scripts/audio/generate-free-audio.py (`uv pip install --offline` works from a warm
uv cache).
Run from the repo root (PowerShell):
  & "$env:TEMP/education-ielts-v3-py312/Scripts/python.exe" -I scripts/audio/generate-ielts-audio-v3.py [--check] [paper ...]
--check renders the revision-2 Part 3 of each paper into the temp folder and compares its length with the released
file, a reproduction check of the synthesis path; it writes nothing in the repo.
"""
import hashlib
import importlib.util
import json
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent


def module(name):
    spec = importlib.util.spec_from_file_location(name.replace('-', '_'), ROOT / 'scripts' / f'{name}.py')
    loaded = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(loaded)
    return loaded


FREE = module('generate-free-audio')
PAID = FREE.IELTS  # scripts/audio/generate-ielts-audio.py, as the free generator imports it
ASSETS = ROOT / 'assets' / 'exams'
CATALOG = ROOT / 'src' / 'modules' / 'exams' / 'ielts-audio-v3.json'
MODEL = ROOT / 'artifacts' / 'speaking-voice-cache' / 'onnx-community' / 'Kokoro-82M-v1.0-ONNX'


def load(paper, revision):
    code = ("import {additionalListening} from './src/modules/exams/ielts-additional-listening.ts';"
            "import {createHash} from 'node:crypto';"
            f"const scripts=additionalListening({paper},{revision}).scripts;"
            "console.log(JSON.stringify({scripts,sha256:createHash('sha256').update(JSON.stringify(scripts)).digest('hex')}));")
    out = subprocess.run(['node', '--input-type=module', '-e', code], cwd=ROOT, capture_output=True, text=True,
                         encoding='utf-8', check=True)
    return json.loads(out.stdout)


def main():
    args = sys.argv[1:]
    check = '--check' in args
    papers = [int(arg) for arg in args if arg != '--check'] or [2, 3, 4, 5, 6]
    if any(paper not in (2, 3, 4, 5, 6) for paper in papers):
        raise ValueError('Revision 3 covers papers 2-6 only')
    engine = FREE.Engine(MODEL)
    PAID.say = lambda kokoro, voice, text: engine.english(text, PAID.VOICES[voice], PAID.SPEED)
    v2 = json.loads((ROOT / 'src' / 'modules' / 'exams' / 'ielts-audio-v2.json').read_text(encoding='utf-8'))
    catalog = json.loads(CATALOG.read_text(encoding='utf-8')) if CATALOG.exists() else {}
    for paper in papers:
        slug, number = f'ielts-academic-{paper:02d}', f'{paper:02d}'
        data = load(paper, 2 if check else 3)
        samples = PAID.build_part(None, 3, data['scripts'][2])
        if check:
            path = Path(tempfile.gettempdir()) / f'ielts-{number}-v2-part-3.check.mp3'
            seconds = PAID.encode(samples, str(path))
            released = v2[slug]['seconds'][2]
            print(f'{slug} part 3 rebuilt {seconds:.3f} s, released {released:.3f} s, difference {seconds - released:+.3f} s', flush=True)
            continue
        name = f'ielts-{number}-v3-part-3.mp3'
        path = ASSETS / name
        if path.exists():
            raise FileExistsError(f'{name} is released; never rewrite a recording in place')
        seconds = PAID.encode(samples, str(path))
        body = path.read_bytes()
        released = json.loads((ASSETS / f'manifest-v2-{number}.json').read_text(encoding='utf-8-sig'))
        parts = [dict(part) for part in released['parts']]
        parts[2] = {'part': 3, 'seconds': round(seconds, 3), 'bytes': len(body), 'sha256': hashlib.sha256(body).hexdigest()}
        prefix = v2[slug]['prefix']
        files = [f'{prefix}-part-1.mp3', f'{prefix}-part-2.mp3', name, f'{prefix}-part-4.mp3']
        manifest = {'source': 'Original authored synthetic practice recordings; Kokoro-82M neural voices (Apache-2.0)',
                    'revision': 3, 'paper': paper, 'scriptsSha256': data['sha256'], 'files': files,
                    'reusedFromRevision2': [1, 2, 4], 'model': engine.model, 'voices': PAID.VOICES, 'speed': PAID.SPEED,
                    'pauses': list(PAID.PAUSES), 'parts': parts}
        with open(ASSETS / f'manifest-v3-{number}.json', 'w', encoding='utf-8', newline='\n') as handle:
            handle.write(json.dumps(manifest, indent=2) + '\n')
        catalog[slug] = {'files': files, 'seconds': [part['seconds'] for part in parts]}
        with open(CATALOG, 'w', encoding='utf-8', newline='\n') as handle:
            handle.write(json.dumps(dict(sorted(catalog.items())), indent=2) + '\n')
        print(f'{name}: {seconds:.2f} s (revision 2 part 3: {v2[slug]["seconds"][2]:.2f} s)', flush=True)


if __name__ == '__main__':
    main()
