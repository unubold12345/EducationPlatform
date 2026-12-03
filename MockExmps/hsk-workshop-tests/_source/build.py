"""Build the HSK Workshop tests: MockExmps/hsk-workshop-tests/_source/[rl]_[12]_NN.py -> the site's JSON, pictures and papers.

Owner request 2026-12-02 ("now make example real tests for HSK … voices different from mock exams"): per level
(HSK 1, HSK 2) five 听力 and five 阅读 papers in the HSK 3.0 parts, new items, harder than the mocks. Source format:
AUTHORING.md. From the repository root:

  python -B MockExmps/hsk-workshop-tests/_source/build.py [--near] [--strict-audio] [--only r_1_01,l_2_03] [--sheets DIR]

Writes src/modules/hsk-tests/tests/<skill>-<level>-<NN>.json (keys, explanations and scripts: server only),
public/hsk-tests/<hash>.svg (the pictures, named by a hash so a URL never names an answer) and the keyed reviewer
paper MockExmps/hsk-workshop-tests/hsk-<skill>-<level>-<NN>.md. --sheets writes key-free sheets and keys.json for a blind
solve. Every item names its right answer first; the build shuffles choices and banks with a seed from the test id.
"""
import difflib
import hashlib
import importlib
import json
import random
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
PACK = HERE.parent
ROOT = PACK.parents[1]
sys.path.insert(0, str(HERE))
sys.path.append(str(ROOT / 'MockExmps' / 'hsk-mocks' / '_source'))  # scenes.py, scenes2.py, scenes3.py
import scenes3  # noqa: E402  (the shared drawing library of the HSK mocks)

OUT = ROOT / 'src' / 'modules' / 'hsk-tests' / 'tests'
PICTURES = ROOT / 'public' / 'hsk-tests'
AUDIO = PACK / 'audio'
CJK = re.compile(r'[㐀-鿿]')
TONE = 'āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ'
LABELS = 'ABCDEF'

# kind: what the candidate does. count: questions. Sets of bank kinds hold all their questions.
BLUEPRINT = {
    ('listening', 1): [('L1', 'word-picture', 5), ('L2', 'question-reply', 5), ('L3', 'dialogue-picture', 5), ('L4', 'statement-question', 5)],
    ('listening', 2): [('L1', 'sentence-picture', 5), ('L2a', 'dialogue-picture', 5), ('L2b', 'dialogue-picture', 5), ('L3', 'dialogue-question', 10)],
    ('reading', 1): [('R1', 'sentence-picture-bank', 5), ('R2', 'question-answer', 5), ('R3', 'gap', 5), ('R4', 'text-question', 5)],
    ('reading', 2): [('R1', 'sentence-picture-bank', 5), ('R2', 'gap', 5), ('R3a', 'sentence-match', 5), ('R3b', 'sentence-match', 5), ('R4', 'text-question', 5)],
}
READING_SECONDS = {1: 25 * 60, 2: 30 * 60}
BANKED = {'dialogue-picture', 'sentence-picture-bank', 'question-answer', 'gap', 'sentence-match'}
# kind -> (paper's task line, its pinyin, Mongolian note)
TASKS = {
    'word-picture': ('听录音，选择对应的图片。', 'Tīng lùyīn, xuǎnzé duìyìng de túpiàn.', 'Нэг үгийг хоёр удаа сонсоно. Гурван зургаас тохирохыг сонгоно.'),
    'sentence-picture': ('听录音，选择对应的图片。', 'Tīng lùyīn, xuǎnzé duìyìng de túpiàn.', 'Өгүүлбэрийг хоёр удаа сонсоно. Гурван зургаас тохирохыг сонгоно.'),
    # The official sample (汉考国际 2025-12): a question is heard, the reply that fits is one of three printed replies.
    'question-reply': ('听录音，选择正确的答案。', "Tīng lùyīn, xuǎnzé zhèngquè de dá'àn.", 'Асуултыг хоёр удаа сонсоно. Асуулт бичигдээгүй; түүнд тохирох хариултыг гурван сонголтоос сонгоно.'),
    # HSK 1 part 4 in the official sample: one speaker's statement, then the narrator's question.
    'statement-question': ('听录音，选择答案。', "Tīng lùyīn, xuǎnzé dá'àn.", 'Нэг хүний хэлсэн үг ба асуултыг хоёр удаа сонсоно. Асуулт бичигдээгүй; гурван хариултаас зөвийг сонгоно.'),
    'dialogue-picture': ('听对话，选择相应的图片。', 'Tīng duìhuà, xuǎnzé xiāngyìng de túpiàn.', 'Яриа бүрийг хоёр удаа сонсоно. Тохирох зургийг A–F-ээс сонгоно; нэг зураг илүү.'),
    'dialogue-question': ('听录音，选择答案。', "Tīng lùyīn, xuǎnzé dá'àn.", 'Яриа ба асуултыг хоёр удаа сонсоно. Асуулт бичигдээгүй; гурван хариултаас зөвийг сонгоно.'),
    'sentence-picture-bank': ('选择相应的图片。', 'Xuǎnzé xiāngyìng de túpiàn.', 'Өгүүлбэр бүрт тохирох зургийг A–F-ээс сонгоно; нэг зураг илүү.'),
    'question-answer': ('选择相应的回答。', 'Xuǎnzé xiāngyìng de huídá.', 'Асуулт бүрт тохирох хариултыг A–F-ээс сонгоно; нэг хариулт илүү.'),
    'gap': ('选词填空。', 'Xuǎn cí tiánkòng.', 'Хоосон зайд тохирох үгийг A–F-ээс сонгоно; нэг үг илүү.'),
    'sentence-match': ('选择相应的句子。', 'Xuǎnzé xiāngyìng de jùzi.', 'Өгүүлбэр бүрт тохирох өгүүлбэрийг A–F-ээс сонгоно; нэг нь илүү.'),
    'text-question': ('阅读短文，选择正确的答案。', "Yuèdú duǎnwén, xuǎnzé zhèngquè de dá'àn.", 'Богино текстийг уншаад ★ асуултын зөв хариултыг гурван сонголтоос сонгоно.'),
}
PART_NAMES = '一二三四'
# Seconds to answer after a recording: a question of its own, or a bank set (its own pauses are inside the recording).
# Raise when a test's questions change, so that progress stored on the site for the old questions starts afresh
# (src/modules/hsk-tests/tests.ts). 2 (2026-12-03): HSK 1 Listening Part 2 became question -> reply, Part 4 one speaker.
REVISION = {('listening', 1): 2}
ANSWER_WINDOW = {'word-picture': 8, 'sentence-picture': 9, 'question-reply': 9, 'statement-question': 11, 'dialogue-question': 11, 'dialogue-picture': 10}

errors = []
warnings = []

# ---------- Words: the HSK 3.0 lists of the word decks (as the mocks' build reads them) ----------
LISTS = (ROOT / 'scripts' / 'build' / 'language-decks' / 'lists.mjs').read_text(encoding='utf-8')


def deck_terms(deck):
    block = re.search(r'id: "%s".*?lessons: \[(.*?)\n    \],' % deck, LISTS, re.S).group(1)
    return [w for _, words in re.findall(r'\["([^"]+)", "([^"]+)"\]', block) for w in words.split()]


HSK1, HSK2 = deck_terms('hsk-1'), deck_terms('hsk-2')
# Names of people and places a paper prints, and tokens the lists imply without listing them alone.
PROPER = ['王月', '李月', '小王', '小李', '小红', '小明', '小张', '老王', '老李', '王', '李', '张', '北京', '上海', '中国']
EXTRA = {1: ['杯', '没', '里边', '上边', '下边', '前边', '后边'], 2: ['杯', '没', '白', '红', '黑', '里边', '上边', '下边', '前边', '后边']}
ALLOWED = {1: sorted(set(HSK1 + PROPER + EXTRA[1]), key=len, reverse=True), 2: sorted(set(HSK1 + HSK2 + PROPER + EXTRA[2]), key=len, reverse=True)}


def unknown_words(text, level, extra=()):
    """Characters of `text` that no allowed word covers (greedy longest match, as the mocks' build does)."""
    allowed = sorted(set(ALLOWED[level]) | set(extra), key=len, reverse=True) if extra else ALLOWED[level]
    out, i = [], 0
    while i < len(text):
        if not CJK.match(text[i]):
            i += 1
            continue
        for word in allowed:
            if text.startswith(word, i):
                i += len(word)
                break
        else:
            out.append(text[i])
            i += 1
    return out


def syllables(pinyin):
    """Rough count of syllables in a pinyin line: every syllable has exactly one vowel group."""
    return len(re.findall(r'[aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]+', pinyin.lower()))


def check_line(where, text, pinyin, level, extra=()):
    if not text or not pinyin:
        errors.append(f'{where}: text and pinyin are both needed: {text!r} / {pinyin!r}')
        return
    if re.search(r'[0-9０-９]', text):
        errors.append(f'{where}: write numbers in characters, not digits: {text}')
    missing = unknown_words(text, level, extra)
    if missing:
        errors.append(f'{where}: outside the HSK {level} list: {"".join(missing)} in 「{text}」')
    hanzi = len(CJK.findall(text))
    heard = syllables(pinyin)
    # 儿 after a syllable is written r (nǎr, yìdiǎnr), so a line may have fewer syllables than characters.
    if not hanzi - text.count('儿') <= heard <= hanzi + 1:
        errors.append(f'{where}: pinyin does not fit the characters ({hanzi} characters, {heard} syllables): {text} / {pinyin}')
    if not any(mark in pinyin for mark in TONE) and hanzi > 1:
        errors.append(f'{where}: pinyin without tone marks: {pinyin}')


def bare(text):
    return re.sub(r'[\s，。？！、：；“”（）()…—·]', '', text)


# ---------- Pictures ----------
drawn = {}


def picture(scene, alt, variant):
    if scene not in scenes3.SCENES:
        errors.append(f'unknown scene {scene!r} (see AUTHORING.md for the list)')
        return {'src': '', 'alt': alt}
    svg = scenes3.render(scene, variant)
    name = hashlib.sha256(svg.encode('utf-8')).hexdigest()[:16] + '.svg'
    drawn[name] = svg
    return {'src': f'/hsk-tests/{name}', 'alt': alt}


# ---------- Assembly ----------
def line(pair):
    return {'text': pair[0], 'pinyin': pair[1]}


def turns_of(where, turns, level, extra):
    out = []
    for turn in turns:
        if len(turn) != 3 or turn[0] not in ('男', '女'):
            errors.append(f'{where}: a turn is (男 or 女, text, pinyin): {turn!r}')
            continue
        check_line(where, turn[1], turn[2], level, extra)
        out.append({'speaker': turn[0], 'text': turn[1], 'pinyin': turn[2]})
    return out


def voice_of(text, turn):
    """Who reads a single sentence: men and women in turn, unless the sentence says who is speaking."""
    if re.search('我(的)?(丈夫|男朋友)', text):
        return '女'
    if re.search('我(的)?(妻子|女朋友)', text):
        return '男'
    return turn


def assemble(source, stem):
    skill, level, number = source['skill'], source['level'], source['number']
    test_id = f'hsk-{skill}-{level}-{number:02d}'
    rng = random.Random(int(hashlib.sha256(test_id.encode()).hexdigest()[:12], 16))
    extra = tuple(source.get('names', ()))
    variant = number + (3 if skill == 'reading' else 0)
    test = {'id': test_id, 'skill': skill, 'level': level, 'number': number, 'summary': source.get('summary', ''), 'seconds': 0, 'groups': []}
    if (skill, level) in REVISION:
        test['revision'] = REVISION[(skill, level)]
    if not re.search(r'[А-Яа-яӨөҮү]{3}', test['summary']):
        errors.append(f'{test_id}: summary must be a Mongolian line of topics')
    n = 0
    sets = 0
    spots = []
    for at, (key, kind, count) in enumerate(BLUEPRINT[(skill, level)], 1):
        part = source.get(key)
        task, task_pinyin, note = TASKS[kind]
        part_number = int(key[1])
        title = f'第{PART_NAMES[part_number - 1]}部分'
        group = {'number': at, 'part': part_number, 'type': kind, 'title': title, 'task': {'text': task, 'pinyin': task_pinyin}, 'note': note, 'sets': []}
        test['groups'].append(group)
        where = f'{test_id} {key}'
        if part is None:
            errors.append(f'{where}: missing')
            continue
        items = part['items'] if kind in BANKED else part
        if len(items) != count:
            errors.append(f'{where}: {len(items)} items, expected {count}')
        if kind in BANKED:
            sets += 1
            entry = {'id': f's{sets:02d}', 'questions': []}
            if skill == 'listening':
                entry['clip'] = f'p{at}'
                entry['transcript'] = []
            # The bank: every item's own answer plus the spare, shuffled.
            pictures = kind in ('dialogue-picture', 'sentence-picture-bank')
            answers = [item[-2] for item in items] + [part.get('spare')]
            if part.get('spare') is None:
                errors.append(f'{where}: a bank needs a spare entry')
                answers.pop()
            order = list(range(len(answers)))
            rng.shuffle(order)
            bank = []
            for label, index in zip(LABELS, order):
                value = answers[index]
                if pictures:
                    bank.append({'label': label, **picture(value[0], value[1], variant)})
                else:
                    check_line(f'{where} bank', value[0], value[1], level, extra)
                    bank.append({'label': label, 'text': value[0], 'pinyin': value[1]})
            if len({(e.get('src') or e.get('text')) for e in bank}) != len(bank):
                errors.append(f'{where}: two bank entries are the same')
            entry['bank'] = bank
            for index, item in enumerate(items):
                n += 1
                q = {'id': f'q{n:02d}', 'number': n, 'options': [e['label'] for e in bank], 'answer': order.index(index), 'explanation': item[-1]}
                if kind == 'dialogue-picture':
                    said = turns_of(f'{where} {n}', item[0], level, extra)
                    q['script'] = said
                    entry['transcript'] += [{'speaker': None, 'text': f'{n}.', 'pinyin': ''}] + said
                else:
                    check_line(f'{where} {n}', item[0], item[1], level, extra)
                    q['line'] = line(item)
                    if kind == 'gap' and '（　）' not in item[0]:
                        errors.append(f'{where} {n}: a gap sentence shows its gap as （　）')
                    if kind == 'gap' and '(  )' not in item[1]:
                        errors.append(f'{where} {n}: the pinyin of a gap sentence shows the gap as (  )')
                entry['questions'].append(q)
            group['sets'].append(entry)
            continue
        for item in items:
            n += 1
            sets += 1
            entry = {'id': f's{sets:02d}', 'questions': []}
            q = {'id': f'q{n:02d}', 'number': n}
            if kind in ('word-picture', 'sentence-picture'):
                text, pinyin, choices, why = item
                check_line(f'{where} {n}', text, pinyin, level, extra)
                spoken = [{'speaker': voice_of(text, '男' if n % 2 else '女'), 'text': text, 'pinyin': pinyin}]
                options = [picture(scene, alt, variant) for scene, alt in choices]
            elif kind == 'question-reply':
                text, pinyin, choices, why = item
                check_line(f'{where} {n}', text, pinyin, level, extra)
                spoken = [{'speaker': voice_of(text, '女' if n % 2 else '男'), 'text': text, 'pinyin': pinyin}]
                options = [line(choice) for choice in choices]
            elif kind in ('dialogue-question', 'statement-question'):
                turns, question, choices, why = item
                if kind == 'statement-question' and len(turns) != 1:
                    errors.append(f'{where} {n}: HSK 1 part 4 is a statement by one speaker and a question, not a dialogue')
                spoken = turns_of(f'{where} {n}', turns, level, extra)
                check_line(f'{where} {n} question', question[0], question[1], level, extra)
                spoken.append({'speaker': None, 'text': '问：' + question[0], 'pinyin': 'Wèn: ' + question[1]})
                options = [line(choice) for choice in choices]
            else:  # text-question
                text, pinyin, question, qpinyin, choices, why = item
                check_line(f'{where} {n}', text, pinyin, level, extra)
                check_line(f'{where} {n} question', question, qpinyin, level, extra)
                q['line'] = {'text': text, 'pinyin': pinyin}
                q['statement'] = {'text': question, 'pinyin': qpinyin}
                spoken = None
                options = [line(choice) for choice in choices]
            if len(options) != 3:
                errors.append(f'{where} {n}: three choices, the right one first')
            for option in options:
                if 'text' in option:
                    check_line(f'{where} {n} choice', option['text'], option['pinyin'], level, extra)
            if len({(o.get('src') or o.get('text')) for o in options}) != len(options):
                errors.append(f'{where} {n}: two choices are the same')
            # The key's place comes from a shuffled A-B-C round, so no letter is a safe guess on a paper.
            if not spots:
                spots.extend(rng.sample(range(3), 3))
            order = list(range(1, len(options)))
            rng.shuffle(order)
            order.insert(min(spots.pop(), len(order)), 0)
            q['options'] = list(LABELS[:len(options)])
            q['choices'] = [{'label': LABELS[i], **options[index]} for i, index in enumerate(order)]
            q['answer'] = order.index(0)
            q['explanation'] = why
            if spoken is not None:
                entry['clip'] = q['id']
                entry['transcript'] = spoken
            entry['questions'].append(q)
            group['sets'].append(entry)
    for q in questions(test):
        if not re.search(r'[А-Яа-яӨөҮү]{3}', q['explanation']):
            errors.append(f'{test_id} {q["id"]}: the explanation is in Mongolian')
    if skill == 'reading':
        test['seconds'] = READING_SECONDS[level]
    else:
        test['seconds'] = add_recordings(test)
    return test


def questions(test):
    return [q for group in test['groups'] for entry in group['sets'] for q in entry['questions']]


# ---------- Recordings ----------
CN = '零一二三四五六七八九'


def number_cn(n):
    tens, ones = divmod(n, 10)
    return ('' if tens == 0 else '十' if tens == 1 else CN[tens] + '十') + (CN[ones] if ones or not tens else '')


def spoken(text):
    """What the voice gets: no gap marks, no quotes; a pause mark stays."""
    return text.replace('问：', '').replace('（　）', '').replace('“', '').replace('”', '').strip()


def segments(test, group, entry):
    """What one recording says, in order: [role, text] lines and [None, seconds] pauses. Roles: N narrator, 男, 女.
    Every item is heard twice, as on the paper's recording."""
    out = []
    if entry is group['sets'][0]:
        out += [['N', f'{group["title"]}。'], [None, 0.5], ['N', group['task']['text']], [None, 1.2]]

    def item(number, lines):
        part = [['N', f'第{number_cn(number)}题。'], [None, 0.7]]
        once = []
        for said in lines:
            if said['speaker'] is None:
                once += [[None, 0.5], ['N', spoken(said['text'])], [None, 0.4]]
            else:
                once += [[said['speaker'], spoken(said['text'])], [None, 0.4]]
        once.pop()
        return part + once + [[None, 1.6]] + once

    if group['type'] == 'dialogue-picture':
        for q in entry['questions']:
            out += item(q['number'], q['script']) + [[None, 4.0]]
        out[-1][1] = 0.5
    else:
        q = entry['questions'][0]
        said = entry['transcript']
        # A statement and its question: the question is the narrator's, after a short pause.
        out += item(q['number'], said) + [[None, 0.5]]
    return out


def script_hash(parts):
    return hashlib.sha256(json.dumps(parts, ensure_ascii=False, separators=(',', ':')).encode()).hexdigest()


def add_recordings(test):
    manifest_file = AUDIO / f'{test["id"]}.json'
    manifest = json.loads(manifest_file.read_text(encoding='utf-8'))['clips'] if manifest_file.exists() else {}
    total = 0.0
    for group in test['groups']:
        for entry in group['sets']:
            clip = manifest.get(entry['clip'])
            current = clip is not None and clip['scriptSha256'] == script_hash(segments(test, group, entry))
            if not current:
                (errors if STRICT_AUDIO else warnings).append(f'{test["id"]} {entry["clip"]}: ' + ('no recording' if clip is None else 'the recording is older than its script'))
            entry['seconds'] = round(clip['seconds'], 1) if clip else 0
            total += entry['seconds'] + ANSWER_WINDOW[group['type']]
    return int(-(-total // 30) * 30)  # up to the half minute


STRICT_AUDIO = False

# ---------- Checks across items ----------


def length_tells(test):
    """A candidate who always takes the longest (or shortest) text choice must not beat chance by much."""
    ranks = [0, 0, 0]
    counted = 0
    for q in questions(test):
        texts = [c.get('text') for c in q.get('choices', [])]
        if len(texts) != 3 or not all(texts):
            continue
        lengths = [len(bare(t)) for t in texts]
        if len(set(lengths)) == 1:
            continue
        counted += 1
        key = lengths[q['answer']]
        if key == max(lengths) and lengths.count(key) == 1:
            ranks[0] += 1
        if key == min(lengths) and lengths.count(key) == 1:
            ranks[2] += 1
    if counted >= 8:
        for name, count in (('longest', ranks[0]), ('shortest', ranks[2])):
            if count / counted > 0.5:
                errors.append(f'{test["id"]}: the right answer is the only {name} choice in {count} of {counted} items')


def sentences_of(test):
    for group in test['groups']:
        for entry in group['sets']:
            for said in entry.get('transcript', []):
                if said['speaker'] is not None:
                    yield entry['id'], said['text']
            for q in entry['questions']:
                for key in ('line', 'statement'):
                    if key in q:
                        yield q['id'], q[key]['text']


def mock_sentences():
    out = {}
    for file in sorted((ROOT / 'assets' / 'hsk').glob('hsk*.json')):
        data = json.loads(file.read_text(encoding='utf-8'))
        for stage in data['stages']:
            for q in stage['questions']:
                texts = [q.get('hsk', {}).get(key, {}).get('text') for key in ('line', 'statement')]
                texts += (q.get('listening', {}).get('script') or '').split('\n')[::2]
                for text in texts:
                    for piece in re.split(r'(?<=[。？！])', re.sub(r'^[男女问]：', '', text or '')):
                        if len(bare(piece)) >= 6:
                            out.setdefault(bare(piece), file.stem)
    return out


def check_repeats(tests, near):
    seen = mock_sentences()
    mine = {}
    for test in tests:
        for where, text in sentences_of(test):
            for piece in re.split(r'(?<=[。？！])', text):
                key = bare(piece)
                if len(key) < 6:
                    continue
                if key in seen:
                    errors.append(f'{test["id"]} {where}: repeats {seen[key]}: {piece}')
                elif key in mine and mine[key] != test['id']:
                    errors.append(f'{test["id"]} {where}: repeats {mine[key]}: {piece}')
                mine.setdefault(key, test['id'])
    if near:
        keys = list(seen.items()) + list(mine.items())
        for i, (a, home) in enumerate(mine.items()):
            for b, other in keys:
                if a != b and home != other and len(a) >= 8 and difflib.SequenceMatcher(None, a, b).ratio() > 0.86:
                    warnings.append(f'{home}: close to {other}: {a} / {b}')


# ---------- Papers ----------
def paper(test, keyed):
    skill = '听力' if test['skill'] == 'listening' else '阅读'
    out = [f'# {test["id"]} · HSK {test["level"]} {skill} Test {test["number"]:02d}', '', test['summary'], '',
           'Original practice material, not an official paper. One answer per question.', '']
    for group in test['groups']:
        out += [f'## {group["title"]} · {group["type"]}', '', group['task']['text'], '']
        for entry in group['sets']:
            if 'bank' in entry:
                for e in entry['bank']:
                    out.append(f'- {e["label"]}: ' + (f'[picture: {e["alt"]}]' if 'src' in e else f'{e["text"]} ({e["pinyin"]})'))
                out.append('')
            if 'transcript' in entry and 'bank' not in entry:
                out += [f'> {said["speaker"] or "旁白"}：{said["text"]}' for said in entry['transcript']] + ['']
            for q in entry['questions']:
                if 'script' in q:
                    out += [f'> {said["speaker"]}：{said["text"]}' for said in q['script']]
                head = f'**{q["number"]}**'
                if 'line' in q:
                    head += f'　{q["line"]["text"]}'
                if 'statement' in q:
                    head += f'　★ {q["statement"]["text"]}'
                out += [head, '']
                for c in q.get('choices', []):
                    out.append(f'{c["label"]}. ' + (f'[picture: {c["alt"]}]' if 'src' in c else c['text']))
                if keyed:
                    out += ['', f'**Key: {q["options"][q["answer"]]}** — {q["explanation"]}']
                out.append('')
    return '\n'.join(out) + '\n'


def load_tests(strict_audio=False, only=None):
    """`only`: file stems (`l_1_01`) to load instead of every source file."""
    global STRICT_AUDIO
    STRICT_AUDIO = strict_audio
    tests = []
    for file in sorted(HERE.glob('[rl]_[12]_[0-9][0-9].py')):
        if only and file.stem not in only:
            continue
        source = importlib.import_module(file.stem).TEST
        expected = ('reading' if file.stem[0] == 'r' else 'listening', int(file.stem[2]), int(file.stem[4:6]))
        if (source['skill'], source['level'], source['number']) != expected:
            errors.append(f'{file.name}: skill, level and number must match the file name')
            continue
        test = assemble(source, file.stem)
        length_tells(test)
        tests.append(test)
    return tests


def main():
    args = sys.argv[1:]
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
    PICTURES.mkdir(parents=True, exist_ok=True)
    for name, svg in drawn.items():
        (PICTURES / name).write_text(svg, encoding='utf-8', newline='\n')
    if not only:  # a full build owns the folder: pictures no paper uses any more go
        for file in PICTURES.glob('*.svg'):
            if file.name not in drawn:
                file.unlink()
    for test in tests:
        (OUT / f'{test["id"][4:]}.json').write_text(json.dumps(test, ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')
        (PACK / f'{test["id"]}.md').write_text(paper(test, True), encoding='utf-8', newline='\n')
    if '--sheets' in args:
        sheets = Path(args[args.index('--sheets') + 1])
        sheets.mkdir(parents=True, exist_ok=True)
        for test in tests:
            (sheets / f'{test["id"]}.md').write_text(paper(test, False), encoding='utf-8', newline='\n')
        keys = {test['id']: {str(q['number']): q['options'][q['answer']] for q in questions(test)} for test in tests}
        (sheets / 'keys.json').write_text(json.dumps(keys, ensure_ascii=False, indent=1), encoding='utf-8')
    print(f'Built {len(tests)} tests, {sum(len(questions(t)) for t in tests)} questions, {len(drawn)} pictures, {len(warnings)} warnings.')


if __name__ == '__main__':
    main()
