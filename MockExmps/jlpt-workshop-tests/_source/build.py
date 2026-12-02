"""Build the JLPT Workshop tests: validate every source file and write the site's JSON and the reviewer papers.

    python -B MockExmps/jlpt-workshop-tests/_source/build.py [--sheets DIR] [--near] [--strict-audio]

Sources: `r_n5_01.py` … (文法・読解) and `l_n5_01.py` … (聴解), one `TEST` each (see AUTHORING.md, parts.py).
Writes `src/modules/jlpt-tests/tests/<skill>-<level>-<NN>.json` (keys, explanations and scripts: server only) and
`MockExmps/jlpt-workshop-tests/<id>.md` (the keyed reviewer paper). `--sheets DIR` also writes key-free solver sheets and
`keys.json` for blind solves. `--near` adds the slow near-duplicate scan. Recording lengths come from
`audio/<id>.json` (generate_audio.py); `--strict-audio` fails when a recording is missing or older than its script.
Standard library only; no app or database access.
"""
import difflib
import hashlib
import importlib
import json
from pathlib import Path
import random
import re
import sys
import unicodedata

sys.dont_write_bytecode = True
HERE = Path(__file__).resolve().parent
PACK = HERE.parent
ROOT = PACK.parents[1]
OUT = ROOT / 'src' / 'modules' / 'jlpt-tests' / 'tests'
AUDIO = PACK / 'audio'
sys.path.insert(0, str(HERE))
sys.stdout.reconfigure(encoding='utf-8')
from speech import read_aloud  # noqa: E402

LEVELS = ['N5', 'N4']
TESTS_PER_LEVEL = 5
READING_TYPES = ['grammar-form', 'sentence-order', 'text-grammar', 'short-reading', 'medium-reading', 'information-retrieval']
LISTENING_TYPES = ['task-comprehension', 'key-points', 'verbal-expressions', 'quick-response']
# Questions per 問題, as the real papers since December 2020 (and the site's mocks).
COUNTS = {
    ('reading', 'N5'): [9, 4, 4, 2, 2, 1], ('reading', 'N4'): [13, 4, 4, 3, 3, 2],
    ('listening', 'N5'): [7, 6, 5, 6], ('listening', 'N4'): [8, 7, 5, 8],
}
SHORT_PASSAGES = {'N5': 2, 'N4': 3}
READING_MINUTES = {'N5': 40, 'N4': 55}
# Seconds a candidate gets to mark an answer after each recording (the real pauses), per 問題.
ANSWER_WINDOW = {'task-comprehension': 12, 'key-points': 12, 'verbal-expressions': 8, 'quick-response': 6}
INSTRUCTIONS = {
    'grammar-form': '（　）に 何を 入れますか。1・2・3・4から いちばん いい ものを 一つ えらんで ください。',
    'sentence-order': '★に 入る ものは どれですか。1・2・3・4から いちばん いい ものを 一つ えらんで ください。',
    'text-grammar': '【1】から 【4】に 何を 入れますか。ぶんしょうの いみを かんがえて、1・2・3・4から いちばん いい ものを 一つ えらんで ください。',
    'short-reading': 'つぎの ぶんしょうを 読んで、しつもんに こたえて ください。こたえは、1・2・3・4から いちばん いい ものを 一つ えらんで ください。',
    'medium-reading': 'つぎの ぶんしょうを 読んで、しつもんに こたえて ください。こたえは、1・2・3・4から いちばん いい ものを 一つ えらんで ください。',
    'information-retrieval': 'おしらせを 見て、下の しつもんに こたえて ください。こたえは、1・2・3・4から いちばん いい ものを 一つ えらんで ください。',
    'task-comprehension': 'もんだい１では、はじめに しつもんを 聞いて ください。それから 話を 聞いて、1から 4の 中から、いちばん いい ものを 一つ えらんで ください。',
    'key-points': 'もんだい２では、はじめに しつもんを 聞いて ください。それから 話を 聞いて、1から 4の 中から、いちばん いい ものを 一つ えらんで ください。',
    'verbal-expressions': 'もんだい３では、ぶんを 読みながら しつもんを 聞いて ください。それから、1から 3の 中から、いちばん いい ものを 一つ えらんで ください。',
    'quick-response': 'もんだい４では、何も 書いて ありません。まず ぶんを 聞いて ください。それから、その へんじを 聞いて、1から 3の 中から、いちばん いい ものを 一つ えらんで ください。',
}
UTTERANCE_TAIL = 'なんと いいますか。'

KANJI = '㐀-鿿々'
RUBY = re.compile(f'([{KANJI}]+)（([ぁ-ゖァ-ヺー]+)）')
SPEECH = re.compile(r'\{([^{}=]+)=([^{}=]+)\}')
TAG = re.compile(r'(男２|女２|男|女)：')
errors, warnings = [], []


def level_kanji(level):
    allowed = set()
    for name in ['n5'] + (['n4'] if level == 'N4' else []):
        deck = json.loads((ROOT / 'assets' / 'language-decks' / f'jlpt-kanji-{name}.json').read_text(encoding='utf-8'))
        allowed |= {word['term'] for lesson in deck['lessons'] for word in lesson['words']}
    return allowed


def supporter(readings):
    """{word: kana}: every such word in a printed text gets its reading, unless one is already written."""
    if not readings:
        return lambda text: text
    pattern = re.compile('(' + '|'.join(re.escape(word) for word in sorted(readings, key=len, reverse=True)) + ')(?!（)')
    return lambda text: pattern.sub(lambda match: f'{match[1]}（{readings[match[1]]}）', text)


def shown(text):
    """What is printed: `{3じ=さんじ}` shows 3じ."""
    return SPEECH.sub(r'\1', text)


def spoken(text):
    """What the voice gets: speech-only kana, readings instead of their kanji, no beginner word spacing."""
    text = SPEECH.sub(r'\2', text)
    text = RUBY.sub(r'\2', text)
    text = unicodedata.normalize('NFKC', text).replace('・', '、').replace('...', '。')
    text = re.sub(r'(?<=[^\x00-\x7f])\s+(?=[^\x00-\x7f\s]|\d)|(?<=\d)\s+(?=[^\x00-\x7f])', '', text).strip()
    return re.sub(r'。+', '。', read_aloud(text))


def plain(text):
    """For comparing and measuring: no readings, brackets or spaces."""
    return re.sub(r'[\s【】]', '', RUBY.sub(r'\1', shown(text)))


def split_dialogue(text):
    """`女：…男：…` -> [(tag, line)]."""
    pieces = TAG.split(text.strip())
    if pieces[0].strip():
        raise ValueError('a dialogue starts with a speaker tag (男：/女：): ' + text[:30])
    return [(pieces[i], pieces[i + 1].strip()) for i in range(1, len(pieces), 2)]


def place(rng, count, options):
    """Key positions for `count` items of `options` choices each: as even as possible, in a seeded order."""
    positions = []
    while len(positions) < count:
        block = list(range(options))
        rng.shuffle(block)
        positions.extend(block)
    positions = positions[:count]
    for _ in range(50):  # no three in a row
        if all(not (positions[i] == positions[i + 1] == positions[i + 2]) for i in range(len(positions) - 2)):
            break
        rng.shuffle(positions)
    return positions


def arrange(rng, raw_choices, at):
    """The correct choice (first) at index `at`, the others shuffled around it."""
    correct, *wrong = raw_choices
    rng.shuffle(wrong)
    wrong.insert(at, correct)
    return wrong


def assemble(source, name):
    skill, level, number = source['skill'], source['level'], source['number']
    test_id = f'jlpt-{skill}-{level.lower()}-{number:02}'
    rng = random.Random(test_id)
    support = supporter(source.get('readings'))
    fail = lambda message: errors.append(f'{name}: {message}')
    types = READING_TYPES if skill == 'reading' else LISTENING_TYPES
    if skill == 'reading':
        shorts = source['short']
        if len(shorts) != SHORT_PASSAGES[level] or any(len(p['questions']) != 1 for p in shorts):
            fail(f'short: {SHORT_PASSAGES[level]} passages with one question each')
        banks = [source['grammar'], source['order'], [source['text']], shorts, [source['medium']], [source['info']]]
        sizes = [len(source['grammar']), len(source['order']), len(source['text']['questions']), len(shorts),
                 len(source['medium']['questions']), len(source['info']['questions'])]
    else:
        banks = [source['task'], source['points'], source['utterance'], source['quick']]
        sizes = [len(bank) for bank in banks]
    if sizes != COUNTS[skill, level]:
        fail(f'question counts {sizes}, expected {COUNTS[skill, level]}')
    option_count = lambda kind: 3 if kind in LISTENING_TYPES[2:] else 4
    groups, number_at, set_at = [], 0, 0
    for group_number, (kind, bank) in enumerate(zip(types, banks), 1):
        total = sum(len(item['questions']) if 'questions' in item else 1 for item in bank)
        positions = iter(place(rng, total, option_count(kind)))
        sets = []
        for item in bank:
            set_at += 1
            entry = dict(id=f's{set_at:02}')
            raw_questions = item['questions'] if 'questions' in item else [item]
            if 'passage' in item:
                entry['passage'] = support(item['passage'])
            questions = []
            for raw in raw_questions:
                number_at += 1
                q = dict(id=f'q{number_at:02}', number=number_at)
                at = next(positions)
                if kind == 'sentence-order':
                    chunks = [support(chunk) for chunk in raw['chunks']]
                    if len(chunks) != 4 or len(set(chunks)) != 4:
                        fail(f'{q["id"]}: sentence order needs four different chunks')
                        chunks = (chunks + ['?'] * 4)[:4]
                    q['prompt'] = support(raw['prefix']) + ' ＿＿＿ ＿＿＿ ＿★＿ ＿＿＿ ' + support(raw['suffix'])
                    q['options'] = arrange(rng, [chunks[2], chunks[0], chunks[1], chunks[3]], at)
                    q['answer'] = q['options'].index(chunks[2])
                    q['solution'] = (support(raw['prefix']) + ' ' + ' '.join(chunks) + ' ' + support(raw['suffix'])).strip()
                else:
                    options = [support(choice) for choice in raw['choices']]
                    if len(options) != option_count(kind) or len({plain(o) for o in options}) != len(options) or not all(options):
                        fail(f'{q["id"]}: needs {option_count(kind)} different choices, has {options}')
                        options = (options + ['?', '??', '???', '????'])[:option_count(kind)]
                    q['options'] = arrange(rng, options, at)
                    q['answer'] = q['options'].index(options[0])
                    if kind in ('task-comprehension', 'key-points'):
                        q['prompt'] = support(raw['question'])
                        try:
                            turns = split_dialogue(raw['dialogue'])
                        except ValueError as error:
                            fail(f'{q["id"]}: {error}')
                            turns = []
                        entry['transcript'] = [dict(speaker=None, text=support(raw['situation'] + ' ' + raw['question']))] \
                            + [dict(speaker=tag, text=support(line)) for tag, line in turns] + [dict(speaker=None, text=support(raw['question']))]
                    elif kind == 'verbal-expressions':
                        if raw['voice'] not in ('男', '女'):
                            fail(f'{q["id"]}: voice must be 男 or 女')
                        q['prompt'] = support(raw['situation'])
                        q['spoken'] = True
                        entry['transcript'] = [dict(speaker=None, text=support(raw['situation']) + ' ' + UTTERANCE_TAIL)] \
                            + [dict(speaker=raw['voice'], text=f'{i}　{option}') for i, option in enumerate(q['options'], 1)]
                    elif kind == 'quick-response':
                        try:
                            (tag, line), = split_dialogue(raw['line'])
                        except ValueError:
                            fail(f'{q["id"]}: a quick-response line is one tagged sentence (男：… or 女：…)')
                            tag, line = '男', raw['line']
                        other = {'男': '女', '女': '男', '男２': '女', '女２': '男'}[tag]
                        q['prompt'] = ''
                        q['spoken'] = True
                        entry['transcript'] = [dict(speaker=tag, text=support(line))] \
                            + [dict(speaker=other, text=f'{i}　{option}') for i, option in enumerate(q['options'], 1)]
                    else:
                        q['prompt'] = support(raw['prompt'])
                explanation = raw['explanation']
                if not re.search('[А-Яа-яӨөҮү]', explanation) or len(explanation) < 12:
                    fail(f'{q["id"]}: the explanation is Mongolian (Cyrillic), one or two sentences')
                q['explanation'] = explanation
                questions.append(q)
            entry['questions'] = questions
            if skill == 'listening':
                entry['clip'] = questions[0]['id']
            sets.append(entry)
        groups.append(dict(number=group_number, type=kind, instructions=INSTRUCTIONS[kind], sets=sets))
    test = dict(id=test_id, skill=skill, level=level, number=number, summary=source.get('theme', ''), seconds=0, groups=groups)
    if not re.search('[А-Яа-яӨөҮү]', test['summary']):
        fail('theme: one Mongolian line naming the topics')
    return test


# ---------- Recordings ----------

def segments(test, group, entry):
    """What one clip says, in order: [role, text] lines and [None, seconds] pauses. Roles: N narrator, 男/女 (+２)."""
    kind = group['type']
    q = entry['questions'][0]
    lines = entry['transcript']
    out = []
    if entry is group['sets'][0]:
        out += [['N', spoken(group['instructions'])], [None, 1.4]]
    out += [['N', f'{number_kana(q["number"])}ばん。'], [None, 0.8]]
    if kind in ('task-comprehension', 'key-points'):
        out += [['N', spoken(lines[0]['text'])], [None, 3.0 if kind == 'key-points' else 0.9]]
        for line in lines[1:-1]:
            out += [[line['speaker'], spoken(line['text'])], [None, 0.45]]
        out[-1][1] = 0.9
        out += [['N', spoken(lines[-1]['text'])]]
    else:
        first = lines[0]
        out += [['N' if first['speaker'] is None else first['speaker'], spoken(first['text'])], [None, 0.8]]
        for i, line in enumerate(lines[1:], 1):
            # The choice number is its own take: said in one breath with the sentence it ran into it (さん、ペン…).
            out += [[line['speaker'], f'{number_kana(i)}。'], [None, 0.35], [line['speaker'], spoken(line["text"].split("　", 1)[1])], [None, 0.8]]
        out.pop()
    out += [[None, 0.5]]
    return out


DIGITS = ['', 'いち', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう']


def number_kana(n):
    tens, ones = divmod(n, 10)
    return ('' if tens == 0 else 'じゅう' if tens == 1 else DIGITS[tens] + 'じゅう') + DIGITS[ones]


def script_hash(parts):
    return hashlib.sha256(json.dumps(parts, ensure_ascii=False, separators=(',', ':')).encode()).hexdigest()


def add_recordings(test, strict):
    manifest_file = AUDIO / f'{test["id"]}.json'
    manifest = json.loads(manifest_file.read_text(encoding='utf-8'))['clips'] if manifest_file.exists() else {}
    total = 0.0
    for group in test['groups']:
        for entry in group['sets']:
            clip = manifest.get(entry['clip'])
            current = clip is not None and clip['scriptSha256'] == script_hash(segments(test, group, entry))
            if not current:
                (errors if strict else warnings).append(f'{test["id"]} {entry["clip"]}: ' + ('no recording' if clip is None else 'the recording is older than its script'))
            entry['seconds'] = round(clip['seconds'], 1) if clip else 0
            total += entry['seconds'] + ANSWER_WINDOW[group['type']]
    return int(-(-total // 30) * 30)  # up to the half minute


# ---------- Validation ----------

def printed_texts(test):
    for group in test['groups']:
        yield 'instructions', group['instructions']
        for entry in group['sets']:
            if 'passage' in entry:
                yield entry['id'] + ' passage', entry['passage']
            for line in entry.get('transcript', []):
                yield entry['id'] + ' script', line['text']
            for q in entry['questions']:
                yield q['id'] + ' prompt', q['prompt']
                for option in q['options']:
                    yield q['id'] + ' option', option
                if 'solution' in q:
                    yield q['id'] + ' solution', q['solution']


def validate(test):
    fail = lambda message: errors.append(f'{test["id"]}: {message}')
    allowed = level_kanji(test['level'])
    for where, text in printed_texts(test):
        if '�' in text or '|' in text:
            fail(f'{where}: stray character in {text[:40]}')
        if re.search(r'[ぁ-ゖァ-ヺー]（[ぁ-ゖァ-ヺー]+）', text):
            fail(f'{where}: a reading （かな） must follow its kanji directly: {text[:50]}')
        bare = set(re.findall(f'[{KANJI}]', RUBY.sub('', shown(text)))) - allowed - {'々'}
        if bare:
            fail(f'{where}: kanji above {test["level"]} without a reading: {"".join(sorted(bare))} in 「{shown(text)[:40]}」')
        if '{' in shown(text) or '}' in shown(text):
            fail(f'{where}: unbalanced {{display=speech}} in {text[:40]}')
    for group in test['groups']:
        kind = group['type']
        for entry in group['sets']:
            if kind == 'text-grammar':
                for i, q in enumerate(entry['questions'], 1):
                    if f'【{i}】' not in entry['passage']:
                        fail(f'{entry["id"]}: the text has no 【{i}】')
                    if q['prompt'] != f'【{i}】':
                        fail(f'{q["id"]}: text-grammar stems are 【1】…【4】 in order')
            if kind == 'grammar-form':
                for q in entry['questions']:
                    if '（　）' not in q['prompt']:
                        fail(f'{q["id"]}: a grammar stem has one blank （　）')
    # Length tells: guessing "always the longest" (or shortest, or any fixed length rank) must not pay.
    items = [q for group in test['groups'] if group['type'] != 'sentence-order' for entry in group['sets'] for q in entry['questions'] if len(q['options']) == 4]
    if items:
        for rank in range(4):
            hits = sum(1 for q in items if sorted(range(4), key=lambda i: (len(plain(q['options'][i])), i))[rank] == q['answer'])
            if hits / len(items) > 0.42:
                fail(f'length tell: the key is the {["shortest", "second shortest", "second longest", "longest"][rank]} choice in {hits} of {len(items)} four-choice items (limit 42 %)')


def stimulus(test):
    """(where, text) of everything that must not repeat: stems, texts, scripts."""
    for group in test['groups']:
        for entry in group['sets']:
            if 'passage' in entry:
                yield f'{test["id"]} {entry["id"]}', plain(entry['passage'])
            elif 'transcript' in entry:
                yield f'{test["id"]} {entry["id"]}', plain(''.join(line['text'] for line in entry['transcript'][:-1 if group['type'] in ('task-comprehension', 'key-points') else 1]))
            else:
                for q in entry['questions']:
                    yield f'{test["id"]} {q["id"]}', plain(q.get('solution', q['prompt']))


def mock_stimulus():
    for file in sorted((ROOT / 'MockExmps' / 'jlpt-mocks').glob('N?/mock-*/mock.json')):
        pack = json.loads(file.read_text(encoding='utf-8'))
        seen = set()
        for section in pack['sections']:
            for group in section['groups']:
                for q in group['questions']:
                    text = plain(q.get('script') or q.get('passage') or q.get('solutionSentence') or q['prompt'])
                    if text not in seen:
                        seen.add(text)
                        yield f'mock {pack["id"]} {q["id"]}', text


def check_repeats(tests, near):
    seen = {}
    for where, text in mock_stimulus():
        seen.setdefault(text, where)
    ours = [pair for test in tests for pair in stimulus(test)]
    for where, text in ours:
        if text in seen:
            errors.append(f'{where}: repeats {seen[text]}: {text[:40]}')
        seen[text] = where
    if near:
        pool = list(seen.items())
        for where, text in ours:
            if len(text) < 14:
                continue
            for other, origin in pool:
                if origin == where or other == text or abs(len(other) - len(text)) > 0.4 * len(text):
                    continue
                matcher = difflib.SequenceMatcher(None, text, other, autojunk=False)
                if matcher.quick_ratio() > 0.8 and matcher.ratio() > 0.8:
                    warnings.append(f'{where}: close to {origin}: {text[:36]} / {other[:36]}')


# ---------- Papers ----------

def label(speaker):
    return 'ナレーター' if speaker is None else speaker


def paper(test, keyed):
    out = [f'# {test["id"]} · JLPT {test["level"]} {"文法・読解" if test["skill"] == "reading" else "聴解"} Test {test["number"]:02}\n\n{test["summary"]}\n\n']
    out.append('Original practice material, not an official paper. ' + ('Keyed reviewer copy.\n\n' if keyed else 'Choose one answer per question.\n\n'))
    for group in test['groups']:
        out.append(f'## 問題{group["number"]} · {group["type"]}\n\n{group["instructions"]}\n\n')
        for entry in group['sets']:
            if 'passage' in entry:
                out.append('\n'.join('> ' + line for line in entry['passage'].splitlines()) + '\n\n')
            if 'transcript' in entry and (keyed or test['skill'] == 'listening'):
                # A solver cannot hear: the script stands in for the recording (spoken choices are in it).
                out.append('\n'.join(f'> {label(line["speaker"])}：{shown(line["text"])}' for line in entry['transcript']) + '\n\n')
            for q in entry['questions']:
                out.append(f'**{q["number"]}**　{shown(q["prompt"])}\n\n')
                if not (q.get('spoken') and not keyed):
                    out.extend(f'{i}. {shown(option)}\n' for i, option in enumerate(q['options'], 1))
                else:
                    out.append('(choices 1–3 are in the script above)\n')
                if keyed:
                    out.append(f'\n**Key: {q["answer"] + 1}** — {q["explanation"]}\n')
                    if 'solution' in q:
                        out.append(f'Full sentence: {q["solution"]}\n')
                out.append('\n')
    return ''.join(out)


def load_tests(strict_audio=False, only=None):
    """`only`: file stems (`l_n5_01`) to load instead of every source file."""
    tests = []
    for file in sorted(HERE.glob('[rl]_n[45]_[0-9][0-9].py')):
        if only and file.stem not in only:
            continue
        module = importlib.import_module(file.stem)
        source = module.TEST
        expected = ('reading' if file.stem[0] == 'r' else 'listening', file.stem[2:4].upper(), int(file.stem[5:7]))
        if (source['skill'], source['level'], source['number']) != expected:
            errors.append(f'{file.name}: TEST is {source["skill"]} {source["level"]} {source["number"]}')
            continue
        before = len(errors)
        test = assemble(source, file.name)
        if len(errors) > before:
            continue
        test['seconds'] = READING_MINUTES[test['level']] * 60 if test['skill'] == 'reading' else add_recordings(test, strict_audio)
        validate(test)
        tests.append(test)
    return tests


def main():
    args = sys.argv[1:]
    # `--only r_n5_01,l_n5_01`: build just these source files (while others are still being written).
    only = set(args[args.index('--only') + 1].split(',')) if '--only' in args else None
    tests = load_tests('--strict-audio' in args, only)
    check_repeats(tests, '--near' in args)
    for warning in warnings:
        print('warning:', warning)
    if errors:
        for error in errors:
            print('ERROR:', error)
        sys.exit(1)
    OUT.mkdir(parents=True, exist_ok=True)
    for test in tests:
        (OUT / f'{test["id"][5:]}.json').write_text(json.dumps(test, ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')
        (PACK / f'{test["id"]}.md').write_text(paper(test, True), encoding='utf-8', newline='\n')
    if '--sheets' in args:
        sheets = Path(args[args.index('--sheets') + 1])
        sheets.mkdir(parents=True, exist_ok=True)
        keys = {}
        for test in tests:
            (sheets / f'{test["id"]}.md').write_text(paper(test, False), encoding='utf-8', newline='\n')
            keys[test['id']] = {str(q['number']): q['answer'] + 1 for group in test['groups'] for entry in group['sets'] for q in entry['questions']}
        (sheets / 'keys.json').write_text(json.dumps(keys, indent=1), encoding='utf-8')
    count = sum(len(entry['questions']) for test in tests for group in test['groups'] for entry in group['sets'])
    print(f'Built {len(tests)} tests, {count} questions, {len(warnings)} warnings.')


if __name__ == '__main__':
    main()
