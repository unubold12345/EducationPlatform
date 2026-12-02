"""Build the TOPIK Workshop tests: MockExmps/topik-workshop-tests/_source/[rl]_[12]_NN.py -> the site's JSON, pictures and papers.

Owner request 2026-12-02 ("now make for topik", after the JLPT and HSK Workshop tests): per level (TOPIK Ⅰ, TOPIK Ⅱ)
five 듣기 and five 읽기 papers with every task type of the paper-based TOPIK at about half its length, new items,
harder than the mocks, the listening in its own voices. Source format: AUTHORING.md. From the repository root:

  python -B MockExmps/topik-workshop-tests/_source/build.py [--near] [--strict-audio] [--only r_1_01,l_2_03] [--sheets DIR]

Writes src/modules/topik-tests/tests/<skill>-<level>-<NN>.json (keys, explanations and scripts: server only),
public/topik-tests/<hash>.svg (the pictures, named by a hash so a URL never names an answer) and the keyed reviewer
paper MockExmps/topik-workshop-tests/topik-<skill>-<level>-<NN>.md. --sheets writes key-free sheets and keys.json for a blind
solve. Every item names its right answer first; the build shuffles the choices with a seed from the test id.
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
for old in ('hsk1-legacy', 'hsk2-legacy', 'hsk-mocks'):
    sys.path.append(str(ROOT / 'MockExmps' / old / '_source'))
import scenes3  # noqa: E402  (the shared drawing library of the HSK mocks: plain scenes without words)

OUT = ROOT / 'src' / 'modules' / 'topik-tests' / 'tests'
PICTURES = ROOT / 'public' / 'topik-tests'
AUDIO = PACK / 'audio'
HANGUL = re.compile(r'[가-힣]')
MONGOLIAN = re.compile(r'[А-Яа-яӨөҮүЁё]{3}')
CIRCLED = '①②③④'
GAPS = '㉠㉡㉢㉣'
SPEAKERS = ('남자', '여자')
ME = '(남자|여자)'

ANSWER = '다음을 듣고 물음에 답하십시오.'
READ = '다음을 읽고 물음에 답하십시오.'
L_SAME = '들은 내용과 같은 것을 고르십시오.'
L_FITS = '들은 내용으로 맞는 것을 고르십시오.'
R_SAME_1 = '이 글의 내용과 같은 것을 고르십시오.'
R_SAME_2 = '위 글의 내용과 같은 것을 고르십시오.'
GAP_1 = '㉠에 들어갈 알맞은 말을 고르십시오.'


def block(task, count, instruction, note, **more):
    """One printed block. `pair`: its questions share one recording or text; `prompts`: the question line each one
    prints (a string, or a pattern the author's `prompt` must match). `voices`: 1 for a one-speaker recording.
    `print`: what a set must carry (passage, doc, chart, blank, gap, underline, order, insert)."""
    return {'task': task, 'count': count, 'instruction': instruction, 'note': note, 'pair': False, 'prompts': None, 'voices': None, 'print': (), **more}


def pattern(text):
    return re.compile(text + r'\Z')


# The paper-based TOPIK's blocks in their order, each at about half its real length (TOPIK Ⅰ 듣기 30 -> 20, 읽기 40 -> 25;
# TOPIK Ⅱ 듣기 50 -> 25, 읽기 50 -> 25). The instructions are the paper's own (MockExmps/topik-mocks/_source/structure.py)
# without "<보기>와 같이": these papers print no worked examples.
BLUEPRINT = {
    ('listening', 1): [
        block('answer', 3, '다음을 듣고 물음에 맞는 대답을 고르십시오.', 'Асуултыг сонсоод тохирох хариултыг сонгоно.'),
        block('continue', 2, '다음을 듣고 이어지는 말을 고르십시오.', 'Хэлсэн үгийн дараа хэлэх тохиромжтой үгийг сонгоно.'),
        block('place', 3, '여기는 어디입니까? 알맞은 것을 고르십시오.', 'Яриа хаана болж байгааг сонгоно.'),
        block('topic', 2, '다음은 무엇에 대해 말하고 있습니까? 알맞은 것을 고르십시오.', 'Юуны тухай ярьж байгааг сонгоно.'),
        block('picture', 2, '다음 대화를 듣고 알맞은 그림을 고르십시오.', 'Ярианд тохирох зургийг сонгоно.'),
        block('match', 3, '다음을 듣고 대화 내용과 같은 것을 고르십시오.', 'Ярианы агуулгатай таарах өгүүлбэрийг сонгоно.'),
        block('woman-idea', 1, '다음을 듣고 여자의 중심 생각을 고르십시오.', 'Эмэгтэйн гол санааг сонгоно.'),
        block('announcement', 2, ANSWER, 'Нэг хүний мэдэгдэл, зар. Хоёр асуулттай.', pair=True, voices=1,
              prompts=[pattern(ME + '가 왜 이 이야기를 하고 있는지 고르십시오\\.'), L_SAME]),
        block('interview', 2, ANSWER, 'Урт яриа. Хоёр асуулттай.', pair=True,
              prompts=[pattern(ME + '가 .+(이유|까닭)를 고르십시오\\.'), L_SAME]),
    ],
    ('reading', 1): [
        block('topic', 2, '무엇에 대한 이야기입니까? 알맞은 것을 고르십시오.', 'Хоёр өгүүлбэр юуны тухай болохыг сонгоно.', print=('passage',)),
        block('blank', 5, '(    )에 들어갈 가장 알맞은 것을 고르십시오.', 'Хоосон зайд тохирох үгийг сонгоно.', print=('passage', 'blank')),
        block('doc-not', 2, '다음을 읽고 맞지 않는 것을 고르십시오.', 'Зар, мэдэгдэлтэй ТААРАХГҮЙ өгүүлбэрийг сонгоно.', print=('doc',)),
        block('match', 2, '다음의 내용과 같은 것을 고르십시오.', 'Текстийн агуулгатай таарах өгүүлбэрийг сонгоно.', print=('passage',)),
        block('main-idea', 2, '다음을 읽고 중심 생각을 고르십시오.', 'Текстийн гол санааг сонгоно.', print=('passage',)),
        block('passage', 2, READ, 'Нэг текст, хоёр асуулт.', pair=True, print=('passage', 'gap'), prompts=[GAP_1, R_SAME_1]),
        block('passage', 2, READ, 'Нэг текст, хоёр асуулт.', pair=True, print=('passage', 'gap'), prompts=[GAP_1, '무엇에 대한 이야기인지 맞는 것을 고르십시오.']),
        block('order', 2, '다음을 순서대로 맞게 나열한 것을 고르십시오.', 'Дөрвөн өгүүлбэрийн зөв дарааллыг сонгоно.', print=('passage', 'order')),
        block('passage', 2, READ, 'Нэг текст, хоёр асуулт: өгүүлбэр оруулах байр, агуулга.', pair=True, print=('passage', 'insert'), prompts=['다음 문장이 들어갈 곳을 고르십시오.', R_SAME_1]),
        block('doc', 2, READ, 'Захидал, мэдэгдэл. Хоёр асуулттай.', pair=True, print=('doc',), prompts=['왜 이 글을 썼는지 맞는 것을 고르십시오.', R_SAME_1]),
        block('passage', 2, READ, 'Нэг текст, хоёр асуулт.', pair=True, print=('passage', 'gap'), prompts=[GAP_1, '이 글의 내용으로 알 수 있는 것을 고르십시오.']),
    ],
    ('listening', 2): [
        block('picture', 2, '다음을 듣고 알맞은 그림 또는 그래프를 고르십시오.', 'Ярианд тохирох зураг, мэдээнд тохирох графикийг сонгоно.'),
        block('next-line', 3, '다음 대화를 잘 듣고 이어질 수 있는 말로 가장 알맞은 것을 고르십시오.', 'Ярианы дараагийн үгийг сонгоно.'),
        block('next-action', 2, '다음 대화를 잘 듣고 여자가 이어서 할 행동으로 알맞은 것을 고르십시오.', 'Эмэгтэй дараа нь юу хийхийг сонгоно.'),
        block('match', 3, '다음을 듣고 들은 내용과 같은 것을 고르십시오.', 'Яриа, мэдэгдэл, мэдээний агуулгатай таарахыг сонгоно.'),
        block('man-idea', 3, '다음을 듣고 남자의 중심 생각을 고르십시오.', 'Эрэгтэйн гол санааг сонгоно.'),
        block('dialogue', 2, ANSWER, 'Яриа. Хоёр асуулттай.', pair=True, prompts=['남자의 중심 생각으로 가장 알맞은 것을 고르십시오.', L_FITS]),
        block('interview', 2, ANSWER, 'Ярилцлага. Хоёр асуулттай.', pair=True, prompts=[pattern(ME + '가 누구인지 고르십시오\\.'), L_FITS]),
        block('debate', 2, ANSWER, 'Маргаан. Хоёр асуулттай.', pair=True, prompts=['남자의 중심 생각으로 가장 알맞은 것을 고르십시오.', '남자의 태도로 가장 알맞은 것을 고르십시오.']),
        block('lecture', 2, ANSWER, 'Нэг хүний лекц. Хоёр асуулттай.', pair=True, voices=1, prompts=['무엇에 대한 내용인지 가장 알맞은 것을 고르십시오.', L_FITS]),
        block('talk', 2, '다음은 대담입니다. 잘 듣고 물음에 답하십시오.', 'Ярианы дундаас эхэлсэн хэлэлцүүлэг. Хоёр асуулттай.', pair=True,
              prompts=['이 담화 앞의 내용으로 가장 알맞은 것을 고르십시오.', L_SAME]),
        block('lecture', 2, '다음은 강연입니다. 잘 듣고 물음에 답하십시오.', 'Нэг хүний илтгэл. Хоёр асуулттай.', pair=True, voices=1,
              prompts=[L_SAME, pattern(ME + '의 태도로 가장 알맞은 것을 고르십시오\\.')]),
    ],
    ('reading', 2): [
        block('blank-grammar', 2, '(    )에 들어갈 가장 알맞은 것을 고르십시오.', 'Хоосон зайд тохирох хэлзүйн хэлбэрийг сонгоно.', print=('passage', 'blank')),
        block('similar', 2, '밑줄 친 부분과 의미가 비슷한 것을 고르십시오.', 'Доогуур зураастай хэсэгтэй ойролцоо утгатайг сонгоно.', print=('passage', 'underline')),
        block('what-about', 2, '다음은 무엇에 대한 글인지 고르십시오.', 'Зар сурталчилгаа юуны тухай болохыг сонгоно.', print=('doc',)),
        block('match', 3, '다음 글 또는 그래프의 내용과 같은 것을 고르십시오.', 'Мэдэгдэл, график, нийтлэлийн агуулгатай таарахыг сонгоно.'),
        block('order', 2, '다음을 순서대로 맞게 배열한 것을 고르십시오.', 'Дөрвөн өгүүлбэрийн зөв дарааллыг сонгоно.', print=('passage', 'order')),
        block('blank-content', 2, '다음을 읽고 (    )에 들어갈 내용으로 가장 알맞은 것을 고르십시오.', 'Хоосон зайд орох агуулгыг сонгоно.', print=('passage', 'blank')),
        block('passage', 2, READ, 'Нэг текст, хоёр асуулт: хэлц үг, агуулга.', pair=True, print=('passage', 'blank'), prompts=['(    )에 들어갈 가장 알맞은 것을 고르십시오.', R_SAME_2]),
        block('headline', 2, '다음은 신문 기사의 제목입니다. 가장 잘 설명한 것을 고르십시오.', 'Сонины гарчгийг хамгийн зөв тайлбарласныг сонгоно.', print=('passage',)),
        block('theme', 2, '다음 글의 주제로 가장 알맞은 것을 고르십시오.', 'Текстийн гол сэдвийг сонгоно.', print=('passage',)),
        block('insert', 2, '주어진 문장이 들어갈 곳으로 가장 알맞은 것을 고르십시오.', 'Өгөгдсөн өгүүлбэр орох байрыг сонгоно.', print=('passage', 'insert')),
        block('story', 2, READ, 'Уран зохиолын хэсэг. Хоёр асуулттай.', pair=True, print=('passage', 'underline'),
              prompts=[pattern('밑줄 친 부분에 나타난 ‘[^’]+’의 심정으로 가장 알맞은 것을 고르십시오\\.'), pattern('위 글의 내용(과 같은 것을|으로 알 수 있는 것을) 고르십시오\\.')]),
        block('passage', 2, READ, 'Нийтлэл. Хоёр асуулттай.', pair=True, print=('passage', 'blank'),
              prompts=['(    )에 들어갈 내용으로 가장 알맞은 것을 고르십시오.', '위 글에 나타난 필자의 태도로 가장 알맞은 것을 고르십시오.']),
    ],
}
READING_SECONDS = {1: 40 * 60, 2: 35 * 60}
LEVEL_NAME = {1: 'Ⅰ', 2: 'Ⅱ'}
# TOPIK Ⅰ plays every recording twice; TOPIK Ⅱ plays its first two fifths once (1-20 of 50; here 1-10 of 25).
ONCE_UNTIL = {1: 0, 2: 10}
# Seconds to answer after a recording, per question it asks.
ANSWER_WINDOW = {1: 10, 2: 12}
DOC_KINDS = {'notice', 'ticket', 'memo', 'message', 'email', 'ad', 'menu', 'schedule', 'poster', 'receipt', 'card', 'sign'}
CHART_TYPES = {'bar', 'hbar', 'line', 'pie', 'table'}

errors = []
warnings = []


def bare(text):
    return ''.join(HANGUL.findall(text))


def plays_of(level, number):
    return 1 if number <= ONCE_UNTIL[level] else 2


# ---------- Pictures ----------
drawn = {}


def picture(scene, alt, variant):
    if scene not in scenes3.SCENES:
        errors.append(f'unknown scene {scene!r} (see AUTHORING.md for the list)')
        return {'src': '', 'alt': alt}
    svg = scenes3.render(scene, variant)
    name = hashlib.sha256(svg.encode('utf-8')).hexdigest()[:16] + '.svg'
    drawn[name] = svg
    return {'src': f'/topik-tests/{name}', 'alt': alt}


# ---------- Printed material ----------
def check_doc(where, doc):
    if not isinstance(doc, dict) or doc.get('kind') not in DOC_KINDS or not isinstance(doc.get('lines'), list) or not doc['lines']:
        errors.append(f'{where}: a doc is {{kind (one of {sorted(DOC_KINDS)}), title, lines, footer}}')
        return None
    extra = set(doc) - {'kind', 'title', 'lines', 'footer', 'from', 'to'}
    if extra:
        errors.append(f'{where}: unknown doc keys {sorted(extra)}')
    return {key: doc[key] for key in ('kind', 'title', 'lines', 'footer', 'from', 'to') if key in doc}


def check_chart(where, chart):
    ok = isinstance(chart, dict) and chart.get('type') in CHART_TYPES and isinstance(chart.get('title'), str) and isinstance(chart.get('labels'), list) and isinstance(chart.get('series'), list) and chart['series']
    if ok:
        for series in chart['series']:
            ok = ok and isinstance(series.get('name'), str) and len(series.get('values', [])) == len(chart['labels']) and all(isinstance(v, (int, float)) for v in series['values'])
    if not ok:
        errors.append(f'{where}: a chart is {{type, title, unit, labels, series: [{{name, values}}], note}} with one value per label')
        return None
    if chart['type'] == 'pie' and chart.get('unit') == '%' and abs(sum(chart['series'][0]['values']) - 100) > 0.01:
        errors.append(f'{where}: a % pie adds up to 100')
    return {key: chart[key] for key in ('type', 'title', 'unit', 'labels', 'series', 'note') if key in chart}


def check_print(where, spec, entry):
    """A reading set carries what its block prints, marked as the paper marks it."""
    needs = spec['print']
    passage = entry.get('passage', '')
    if 'passage' in needs and not passage:
        errors.append(f'{where}: this block prints a passage')
    if 'doc' in needs and 'doc' not in entry:
        errors.append(f'{where}: this block prints a doc')
    if 'blank' in needs and '(    )' not in passage:
        errors.append(f'{where}: the passage marks its blank as (    ) with four spaces')
    if 'gap' in needs and '( ㉠ )' not in passage:
        errors.append(f'{where}: the passage marks its blank as ( ㉠ )')
    if 'underline' in needs and not re.search('【[^】]+】', passage):
        errors.append(f'{where}: the passage marks the underlined part as 【…】')
    if 'order' in needs and [line[:3] for line in passage.split('\n')] != ['(가)', '(나)', '(다)', '(라)']:
        errors.append(f'{where}: an ordering passage is four lines starting (가), (나), (다), (라)')
    if 'insert' in needs and not all(f'( {gap} )' in passage for gap in GAPS):
        errors.append(f'{where}: an insertion passage marks four places ( ㉠ ) ( ㉡ ) ( ㉢ ) ( ㉣ )')


# ---------- Assembly ----------
def turns_of(where, script, voices):
    out = []
    for turn in script or []:
        if len(turn) != 2 or turn[0] not in SPEAKERS:
            errors.append(f'{where}: a turn is (남자 or 여자, text): {turn!r}')
            continue
        text = turn[1].strip()
        if re.search(r'[0-9A-Za-z()\[\]]', text):
            errors.append(f'{where}: a script is written as it is spoken, in Hangul (no digits, Latin letters or brackets): {text}')
        if not HANGUL.search(text):
            errors.append(f'{where}: empty turn')
        out.append({'speaker': turn[0], 'text': text})
    if not out:
        errors.append(f'{where}: a listening set needs a script')
    if voices == 1 and len({turn['speaker'] for turn in out}) > 1:
        errors.append(f'{where}: this recording has one speaker')
    return out


def assemble(source):
    skill, level, number = source['skill'], source['level'], source['number']
    test_id = f'topik-{skill}-{level}-{number:02d}'
    rng = random.Random(int(hashlib.sha256(test_id.encode()).hexdigest()[:12], 16))
    variant = number + (3 if skill == 'reading' else 0) + (5 if level == 2 else 0)
    test = {'id': test_id, 'skill': skill, 'level': level, 'number': number, 'summary': source.get('summary', ''), 'seconds': 0, 'groups': []}
    if not MONGOLIAN.search(test['summary']):
        errors.append(f'{test_id}: summary must be a Mongolian line of topics')
    sets = list(source.get('sets', []))
    blueprint = BLUEPRINT[(skill, level)]
    expected = sum(1 if spec['pair'] else spec['count'] for spec in blueprint)
    if len(sets) != expected:
        errors.append(f'{test_id}: {len(sets)} sets, expected {expected} (a paired block is one set of two questions)')
        return test
    n = 0
    at = 0
    spots = []
    for group_number, spec in enumerate(blueprint, 1):
        first = n + 1
        group = {'number': group_number, 'range': f'{first}～{first + spec["count"] - 1}', 'task': spec['task'], 'instruction': spec['instruction'], 'note': spec['note'], 'sets': []}
        test['groups'].append(group)
        for _ in range(1 if spec['pair'] else spec['count']):
            raw = sets[at]
            at += 1
            where = f'{test_id} set {at} ({spec["task"]} {n + 1})'
            entry = {'id': f's{at:02d}', 'questions': []}
            asked = raw.get('q', [])
            if len(asked) != (2 if spec['pair'] else 1):
                errors.append(f'{where}: {len(asked)} questions, expected {2 if spec["pair"] else 1}')
                asked = asked[:2 if spec['pair'] else 1]
            unknown = set(raw) - {'script', 'passage', 'doc', 'chart', 'q'}
            if unknown:
                errors.append(f'{where}: unknown keys {sorted(unknown)}')
            if skill == 'listening':
                entry['clip'] = f'q{n + 1:02d}'
                entry['plays'] = plays_of(level, n + 1)
                # Picture and graph items of TOPIK Ⅱ: a dialogue, then a one-speaker report.
                voices = 1 if spec['task'] == 'picture' and level == 2 and 'charts' in (asked[0] if asked else {}) else spec['voices']
                entry['transcript'] = turns_of(where, raw.get('script'), voices)
                if set(raw) & {'passage', 'doc', 'chart'}:
                    errors.append(f'{where}: a listening set prints nothing but its questions')
            else:
                if 'script' in raw:
                    errors.append(f'{where}: a reading set has no script')
                check_print(where, spec, raw)
                if raw.get('passage'):
                    entry['passage'] = raw['passage']
                if 'doc' in raw:
                    doc = check_doc(where, raw['doc'])
                    if doc:
                        entry['doc'] = doc
                if 'chart' in raw:
                    chart = check_chart(where, raw['chart'])
                    if chart:
                        entry['chart'] = chart
                if not (set(raw) & {'passage', 'doc', 'chart'}):
                    errors.append(f'{where}: a reading set prints a passage, a doc or a chart')
            for index, item in enumerate(asked):
                n += 1
                spot = f'{test_id} {n}'
                q = {'id': f'q{n:02d}', 'number': n}
                unknown = set(item) - {'prompt', 'options', 'pictures', 'charts', 'insert', 'sentence', 'why'}
                if unknown:
                    errors.append(f'{spot}: unknown keys {sorted(unknown)}')
                rule = spec['prompts'][index] if spec['prompts'] else None
                if isinstance(rule, str):
                    if item.get('prompt', rule) != rule:
                        errors.append(f'{spot}: this question prints 「{rule}」 (leave `prompt` out)')
                    q['prompt'] = rule
                elif rule is not None:
                    if not rule.match(item.get('prompt', '')):
                        errors.append(f'{spot}: `prompt` must match {rule.pattern!r}: {item.get("prompt")!r}')
                    q['prompt'] = item.get('prompt', '')
                elif 'prompt' in item:
                    errors.append(f'{spot}: a single question prints no question line (the instruction says the task)')
                why = item.get('why', '')
                if not MONGOLIAN.search(why):
                    errors.append(f'{spot}: `why` is the Mongolian explanation')
                q['explanation'] = why
                kinds = [key for key in ('options', 'pictures', 'charts', 'insert') if key in item]
                if len(kinds) != 1:
                    errors.append(f'{spot}: one of options, pictures, charts or insert')
                    kinds = kinds[:1] or ['options']
                kind = kinds[0]
                if kind == 'insert':
                    if item['insert'] not in GAPS or not HANGUL.search(item.get('sentence', '')):
                        errors.append(f'{spot}: an insertion question gives `sentence` and `insert` (one of ㉠ ㉡ ㉢ ㉣)')
                        item = {**item, 'insert': '㉠'}
                    q['sentence'] = item.get('sentence', '')
                    q['choices'] = list(GAPS)
                    q['answer'] = GAPS.index(item['insert'])
                    if 'insert' not in spec['print']:
                        errors.append(f'{spot}: this block has no insertion question')
                else:
                    values = list(item[kind])
                    if len(values) != 4:
                        errors.append(f'{spot}: four {kind}, the right one first')
                        values = (values + values[:1] * 4)[:4]
                    if kind == 'options':
                        if not all(isinstance(v, str) and v.strip() for v in values) or len(set(values)) != 4:
                            errors.append(f'{spot}: four different text options')
                        made = [str(v).strip() for v in values]
                    elif kind == 'pictures':
                        if len({v[0] for v in values}) != 4:
                            errors.append(f'{spot}: four different scenes')
                        made = [picture(v[0], v[1], variant) for v in values]
                    else:
                        made = [check_chart(spot, v) or {} for v in values]
                        if len({json.dumps(v, ensure_ascii=False, sort_keys=True) for v in made}) != 4:
                            errors.append(f'{spot}: four different charts')
                    if spec['task'] == 'picture':
                        # TOPIK Ⅰ: two dialogues with pictures. TOPIK Ⅱ: a dialogue with pictures, then a report with graphs.
                        wanted = 'charts' if level == 2 and group['sets'] else 'pictures'
                        if kind != wanted:
                            errors.append(f'{spot}: this question has four {wanted}')
                    elif kind != 'options':
                        errors.append(f'{spot}: this question has text options')
                    # The key's place comes from a shuffled round of the four places, so no number is a safe guess.
                    if not spots:
                        spots.extend(rng.sample(range(4), 4))
                    order = [1, 2, 3]
                    rng.shuffle(order)
                    order.insert(spots.pop(), 0)
                    q['choices' if kind == 'options' else kind] = [made[i] for i in order]
                    q['answer'] = order.index(0)
                    if 'sentence' in item:
                        errors.append(f'{spot}: `sentence` belongs to an insertion question')
                if skill == 'listening':
                    for option in q.get('choices', []):
                        for turn in entry['transcript']:
                            if len(bare(turn['text'])) >= 12 and bare(turn['text']) in bare(option):
                                errors.append(f'{spot}: an option prints a whole spoken turn: {option}')
                entry['questions'].append(q)
            if spec['task'] == 'match' and skill == 'reading' and level == 2:
                # 7 a notice, 8 a graph, 9 an article.
                wanted = ('doc', 'chart', 'passage')[len(group['sets'])]
                if wanted not in entry:
                    errors.append(f'{where}: this question prints a {wanted}')
            group['sets'].append(entry)
    if skill == 'reading':
        test['seconds'] = READING_SECONDS[level]
    else:
        test['seconds'] = add_recordings(test)
    return test


def questions(test):
    return [q for group in test['groups'] for entry in group['sets'] for q in entry['questions']]


# ---------- Recordings ----------
SINO = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구']


def sino(n):
    tens, ones = divmod(n, 10)
    return ('' if tens == 0 else '십' if tens == 1 else SINO[tens] + '십') + SINO[ones]


def sentences(text):
    """A turn is read sentence by sentence (each take cached on its own, so one bad take can be redone)."""
    parts = [part.strip() for part in re.split(r'(?<=[.?!])\s+', text.strip()) if part.strip()]
    out = []
    for part in parts:  # a short interjection stays with the sentence after it
        if out and len(bare(out[-1])) < 5:
            out[-1] += ' ' + part
        else:
            out.append(part)
    return out


def segments(test, group, entry):
    """What one recording says, in order: [role, text] lines and [None, seconds] pauses. Roles: N narrator, 남자, 여자."""
    out = []
    if entry is group['sets'][0]:
        out += [['N', group['instruction']], [None, 1.2]]
    numbers = [q['number'] for q in entry['questions']]
    head = f'{sino(numbers[0])} 번.' if len(numbers) == 1 else f'{sino(numbers[0])} 번부터 {sino(numbers[-1])} 번까지.'
    once = []
    for turn in entry['transcript']:
        for index, sentence in enumerate(sentences(turn['text'])):
            if index:
                once.append([None, 0.35])
            once.append([turn['speaker'], sentence])
        once.append([None, 0.6])
    once.pop()
    out += [['N', head], [None, 0.9]] + once
    if entry['plays'] == 2:
        out += [[None, 2.0]] + once
    return out + [[None, 0.5]]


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
            total += entry['seconds'] + ANSWER_WINDOW[test['level']] * len(entry['questions'])
    return int(-(-total // 30) * 30)  # up to the half minute


STRICT_AUDIO = False

# ---------- Checks across items ----------


def length_tells(test):
    """A candidate who always takes the longest (or shortest) text option must not beat chance by much."""
    longest = shortest = counted = 0
    for q in questions(test):
        texts = q.get('choices')
        if not texts or 'sentence' in q:
            continue
        lengths = [len(bare(t)) for t in texts]
        if max(lengths) - min(lengths) < 2:
            continue
        counted += 1
        key = lengths[q['answer']]
        longest += key == max(lengths) and lengths.count(key) == 1
        shortest += key == min(lengths) and lengths.count(key) == 1
    if counted >= 10:
        for name, count in (('longest', longest), ('shortest', shortest)):
            share = count / counted
            if share > 0.45:
                errors.append(f'{test["id"]}: the right answer is the only {name} option in {count} of {counted} items (at most 45%; aim for about a quarter)')
            elif share > 0.36:
                warnings.append(f'{test["id"]}: the right answer is the only {name} option in {count} of {counted} items')


def sentences_of(test):
    for group in test['groups']:
        for entry in group['sets']:
            for turn in entry.get('transcript', []):
                yield entry['id'], turn['text']
            if entry.get('passage'):
                yield entry['id'], entry['passage']
            for line in entry.get('doc', {}).get('lines', []):
                yield entry['id'], line


def pieces(text):
    for piece in re.split(r'(?<=[.?!])\s+|\n', text):
        key = bare(piece)
        if len(key) >= 14:
            yield key, piece.strip()


def mock_sentences():
    """Every sentence the TOPIK mocks print or say (their source forms), to keep these papers new."""
    out = {}

    def walk(value, home):
        if isinstance(value, str):
            for key, _ in pieces(value):
                out.setdefault(key, home)
        elif isinstance(value, list):
            for item in value:
                walk(item, home)
        elif isinstance(value, dict):
            for name, item in value.items():
                if name not in ('prompt', 'explanation', 'theme', 'themeMn'):
                    walk(item, home)

    for file in sorted((ROOT / 'MockExmps' / 'topik-mocks').glob('topik-*/mock-0?.json')):
        walk(json.loads(file.read_text(encoding='utf-8')), f'{file.parent.name}/{file.stem}')
    return out


def check_repeats(tests, near):
    seen = mock_sentences()
    mine = {}
    for test in tests:
        for where, text in sentences_of(test):
            for key, piece in pieces(text):
                if key in seen:
                    errors.append(f'{test["id"]} {where}: repeats {seen[key]}: {piece}')
                elif key in mine and mine[key] != test['id']:
                    errors.append(f'{test["id"]} {where}: repeats {mine[key]}: {piece}')
                mine.setdefault(key, test['id'])
    if near:
        mock_keys = list(seen.items())
        for a, home in mine.items():
            for b, other in mock_keys + list(mine.items()):
                if a != b and home != other and abs(len(a) - len(b)) < 6 and difflib.SequenceMatcher(None, a, b).ratio() > 0.86:
                    warnings.append(f'{home}: close to {other}: {a} / {b}')


# ---------- Papers ----------
def chart_text(chart):
    rows = '; '.join(f'{s["name"]}: ' + ', '.join(f'{label} {value}{chart.get("unit", "")}' for label, value in zip(chart['labels'], s['values'])) for s in chart['series'])
    return f'[{chart["type"]} chart: {chart["title"]}. {rows}]'


def doc_text(doc):
    head = [f'[{doc["kind"]}] {doc.get("title", "")}'.strip()]
    if doc.get('from') or doc.get('to'):
        head.append(f'보낸 사람: {doc.get("from", "")} / 받는 사람: {doc.get("to", "")}')
    return [f'> {line}' for line in head + list(doc['lines']) + ([doc['footer']] if doc.get('footer') else [])]


def paper(test, keyed):
    skill = '듣기' if test['skill'] == 'listening' else '읽기'
    out = [f'# {test["id"]} · TOPIK {LEVEL_NAME[test["level"]]} {skill} Test {test["number"]:02d}', '', test['summary'], '',
           'Original practice material, not an official paper. One answer per question.', '']
    for group in test['groups']:
        out += [f'## [{group["range"]}] {group["instruction"]}', '']
        for entry in group['sets']:
            if 'transcript' in entry:
                out += [f'> {turn["speaker"]}: {turn["text"]}' for turn in entry['transcript']] + ['']
            if 'doc' in entry:
                out += doc_text(entry['doc']) + ['']
            if 'chart' in entry:
                out += [chart_text(entry['chart']), '']
            if 'passage' in entry:
                out += [f'> {line}' for line in entry['passage'].split('\n')] + ['']
            for q in entry['questions']:
                out += [f'**{q["number"]}.** {q.get("prompt", "")}'.rstrip(), '']
                if 'sentence' in q:
                    out += [f'문장: {q["sentence"]}', '']
                for i in range(4):
                    if 'pictures' in q:
                        body = f'[picture: {q["pictures"][i]["alt"]}]'
                    elif 'charts' in q:
                        body = chart_text(q['charts'][i])
                    else:
                        body = q['choices'][i]
                    out.append(f'{CIRCLED[i]} {body}')
                if keyed:
                    out += ['', f'**Key: {CIRCLED[q["answer"]]}** — {q["explanation"]}']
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
        test = assemble(source)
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
        (OUT / f'{test["id"][6:]}.json').write_text(json.dumps(test, ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')
        (PACK / f'{test["id"]}.md').write_text(paper(test, True), encoding='utf-8', newline='\n')
    if '--sheets' in args:
        sheets = Path(args[args.index('--sheets') + 1])
        sheets.mkdir(parents=True, exist_ok=True)
        for test in tests:
            (sheets / f'{test["id"]}.md').write_text(paper(test, False), encoding='utf-8', newline='\n')
        keys = {test['id']: {str(q['number']): q['answer'] + 1 for q in questions(test)} for test in tests}
        (sheets / 'keys.json').write_text(json.dumps(keys, ensure_ascii=False, indent=1), encoding='utf-8')
    print(f'Built {len(tests)} tests, {sum(len(questions(t)) for t in tests)} questions, {len(drawn)} pictures, {len(warnings)} warnings.')


if __name__ == '__main__':
    main()
