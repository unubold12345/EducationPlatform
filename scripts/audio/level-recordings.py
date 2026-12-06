"""Brings the recorded IELTS Listening files to one loudness without re-encoding them (owner request 2026-12-07).

The owner's recordings came at very different levels: Listening Lab Tests 5-6 at about -10.5 LUFS, Tests 7-10 at -22 to
-26, and up to 8.7 LU between two parts of one test. The site's other recordings sit near -21 LUFS, so that is the target.

Lossless: only the `global_gain` field of each MP3 frame is changed (one step = 2^(1/4), about 1.5 dB), as mp3gain does.
The audio data, the length, the file size and every timing stay the same. Taking the steps back restores the delivered
file byte for byte unless a near-silent frame reached the field's limit (`restores` in the record); the record keeps the
delivered file's hash either way. A file is raised only as far as its peak allows (PEAK_CEILING), so nothing new clips.

  python scripts/audio/level-recordings.py plan     measure and print what would change, write nothing
  python scripts/audio/level-recordings.py apply    change the files, check each one, write recording-levels.json

`apply` checks every changed file by decoding it before and after: the new samples must be the old ones times the gain.
It then writes scripts/audio/recording-levels.json (levels, steps and hashes; tests/recording-levels.test.mjs reads it)
and the new hashes into the Listening Lab tests and assets/free-audio/manifest.json. A file already in the record with
its hash is left alone, so `apply` can be run again; a replaced recording is measured and levelled afresh.

Files: assets/listening-lab/*.mp3, assets/ielts-real-audio/*.mp3, and the free JLPT N5 and N4 mocks (their Part 3 was
6 dB above the other parts; scripts/audio/generate-free-audio.py now encodes it at the lower level as well).
ffmpeg must be on PATH; needs numpy.
"""
import hashlib
import json
import re
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[2]
RECORD = Path(__file__).with_name('recording-levels.json')
STEP_DB = 20 * np.log10(2 ** .25)   # 1.505 dB
TARGET = -21.0                      # LUFS, where the site's synthetic recordings sit
PEAK_CEILING = -0.5                 # dBFS: a raised file's peak stays under this
FREE_JLPT = ['jlpt-n5-free', 'jlpt-n4-free']
FREE_JLPT_TARGET = -22.5            # the level of those mocks' other three parts

BITRATES = {1: [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320],
            2: [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160]}
RATES = {3: [44100, 48000, 32000], 2: [22050, 24000, 16000], 0: [11025, 12000, 8000]}


def groups():
    """{group name: [files]}: the parts of one test are levelled and compared together."""
    out = {}
    for file in sorted((ROOT / 'assets' / 'listening-lab').glob('test-*-part-*.mp3'), key=lambda p: [int(n) for n in re.findall(r'\d+', p.name)]):
        out.setdefault('listening-lab ' + file.name.split('-part-')[0], []).append(file)
    for file in sorted((ROOT / 'assets' / 'ielts-real-audio').glob('*-part-*.mp3')):
        out.setdefault('ielts-mock ' + file.name.split('-part-')[0], []).append(file)
    for slug in FREE_JLPT:
        out['free ' + slug] = sorted((ROOT / 'assets' / 'free-audio').glob(slug + '-part-*.mp3'))
    return out


def frame_at(data, at):
    """(length, bit offsets of every global_gain, crc offset or None) of the Layer III frame at `at`, else None."""
    if at + 4 > len(data) or data[at] != 0xFF or data[at + 1] & 0xE0 != 0xE0: return None
    version, layer, crc = data[at + 1] >> 3 & 3, data[at + 1] >> 1 & 3, not data[at + 1] & 1
    bitrate, rate, padding, mono = data[at + 2] >> 4, data[at + 2] >> 2 & 3, data[at + 2] >> 1 & 1, data[at + 3] >> 6 == 3
    if version == 1 or layer != 1 or bitrate in (0, 15) or rate == 3: return None
    mpeg1 = version == 3
    length = (144 if mpeg1 else 72) * BITRATES[1 if mpeg1 else 2][bitrate] * 1000 // RATES[version][rate] + padding
    side = at + 4 + (2 if crc else 0)
    if mpeg1: first, each, count = (18 if mono else 20) + 21, 59, 2 if mono else 4
    else: first, each, count = (9 if mono else 10) + 21, 63, 1 if mono else 2
    size = (17 if mono else 32) if mpeg1 else (9 if mono else 17)
    return length, [side * 8 + first + each * n for n in range(count)], (at + 4 if crc else None), side, size


def crc16(data):
    crc = 0xFFFF
    for byte in data:
        crc ^= byte << 8
        for _ in range(8): crc = (crc << 1 ^ 0x8005 if crc & 0x8000 else crc << 1) & 0xFFFF
    return crc


def shifted(body, steps):
    """The MP3 with `steps` added to every frame's global_gain (kept inside 0..255), and the number of frames changed."""
    data, at, frames = bytearray(body), 0, 0
    if data[:3] == b'ID3': at = 10 + (data[6] << 21 | data[7] << 14 | data[8] << 7 | data[9])
    while at < len(data) - 4:
        frame = frame_at(data, at)
        after = at + frame[0] if frame else 0
        if not frame or (after + 4 <= len(data) and not frame_at(data, after) and data[after:after + 3] != b'TAG'): at += 1; continue
        length, gains, crc, side, size = frame
        if not any(tag in data[side + size:side + size + 4] for tag in (b'Xing', b'Info', b'VBRI')):  # the header frame holds no audio
            for bit in gains:
                byte, shift = bit // 8, bit % 8
                word = data[byte] << 8 | data[byte + 1]
                gain = max(0, min(255, (word >> 8 - shift & 0xFF) + steps))
                word = word & ~(0xFF << 8 - shift) | gain << 8 - shift
                data[byte], data[byte + 1] = word >> 8, word & 0xFF
            if crc is not None: data[crc:crc + 2] = crc16(data[at + 2:at + 4] + data[side:side + size]).to_bytes(2, 'big')
            frames += 1
        at = after
    return bytes(data), frames


def decoded(body):
    out = subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-i', '-', '-f', 'f32le', '-'], input=body, capture_output=True, check=True).stdout
    return np.frombuffer(out, dtype='<f4').astype(np.float64)


def measured(path):
    """Integrated loudness (EBU R128, gated: silences are left out) and the sample peak in dBFS."""
    log = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', str(path), '-af', 'ebur128', '-f', 'null', '-'],
                         capture_output=True, text=True, encoding='utf-8', errors='replace').stderr
    samples = decoded(path.read_bytes())
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', log)[-1]), float(20 * np.log10(max(np.max(np.abs(samples)), 1e-9)))


def steps_for(lufs, peak, target):
    steps = round((target - lufs) / STEP_DB)
    while steps > 0 and peak + steps * STEP_DB > PEAK_CEILING: steps -= 1
    return steps


def sha(body): return hashlib.sha256(body).hexdigest()


def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else ''
    if mode not in ('plan', 'apply'): sys.exit(__doc__)
    sys.stdout.reconfigure(encoding='utf-8')
    record = json.loads(RECORD.read_text(encoding='utf-8')) if RECORD.exists() else {'files': {}}
    files, swaps = {}, {}
    todo = [(group, path) for group, paths in groups().items() for path in paths]
    known = {path: record['files'].get(path.relative_to(ROOT).as_posix()) for _, path in todo}
    fresh = [path for _, path in todo if not known[path] or known[path]['sha256'] != sha(path.read_bytes())]
    with ThreadPoolExecutor(6) as pool: levels = dict(zip(fresh, pool.map(measured, fresh)))
    for group, path in todo:
        name = path.relative_to(ROOT).as_posix()
        if path not in levels: files[name] = known[path]; continue
        lufs, peak = levels[path]
        steps = steps_for(lufs, peak, FREE_JLPT_TARGET if group.startswith('free') else TARGET)
        body = path.read_bytes()
        entry = {'group': group, 'from': {'sha256': sha(body), 'lufs': lufs, 'peak': round(peak, 1)}, 'steps': steps,
                 'lufs': round(lufs + steps * STEP_DB, 1), 'peak': round(peak + steps * STEP_DB, 1), 'sha256': sha(body)}
        if steps and mode == 'apply':
            new, frames = shifted(body, steps)
            before, after = decoded(body), decoded(new)
            gain = 2 ** (steps / 4)
            error = float(np.sqrt(np.mean((after - before * gain) ** 2)) / max(np.sqrt(np.mean((before * gain) ** 2)), 1e-12))
            back, _ = shifted(new, -steps)
            if len(new) != len(body) or len(after) != len(before) or error > 2e-3:
                sys.exit(f'{name}: the levelled file is not the old one times {gain:.3f} (error {error:.5f}, {frames} frames); nothing written for it')
            path.write_bytes(new)
            entry.update(sha256=sha(new), frames=frames, restores=back == body)
            swaps[entry['from']['sha256']] = entry['sha256']
        files[name] = entry
        print(f"{name:58} {lufs:6.1f} LUFS peak {peak:5.1f}  {steps:+d} steps -> {entry['lufs']:6.1f}", flush=True)
    by_group = {}
    for entry in files.values(): by_group.setdefault(entry['group'], []).append(entry['lufs'])
    print('\nafter: ' + '  '.join(f"{group.split(' ')[1]} {min(v):.1f}..{max(v):.1f}" for group, v in by_group.items()))
    if mode == 'plan': return
    RECORD.write_text(json.dumps({'note': 'Written by scripts/audio/level-recordings.py. lufs and peak are the levels after `steps` global_gain steps '
                                          '(1.505 dB each); `from` is the file as it was delivered.', 'target': TARGET, 'files': files}, indent=1) + '\n', encoding='utf-8')
    # The places that pin these files by hash.
    pinned = sorted((ROOT / 'src' / 'modules' / 'listening-lab' / 'tests').glob('*.json')) + [ROOT / 'assets' / 'free-audio' / 'manifest.json']
    for file in pinned:
        raw = file.read_bytes()
        text = raw.decode('utf-8')
        for old, new in swaps.items(): text = text.replace(old, new)
        if text.encode('utf-8') != raw: file.write_bytes(text.encode('utf-8')); print('hashes updated in', file.relative_to(ROOT).as_posix())
    print(f'{len(swaps)} files levelled, {len(files) - len(swaps)} left as they were')


if __name__ == '__main__': main()
