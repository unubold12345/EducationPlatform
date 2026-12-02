"""Speech-only readings for the JLPT Workshop recordings: numbers with their counters and words a voice misreads.

`read_aloud(text)` gets NFKC text (half-width digits) and returns it with every number written in kana, so the voice
cannot pick a wrong reading (4時 よじ, 10分 じゅっぷん, 300円 さんびゃくえん, 1日 ついたち after a month, 2人 ふたり).
An authored `{display=speech}` is applied before this and wins.
"""
import re

ONES = ['', 'いち', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう']


def number(n):
    """0-99,999 in kana (よん, なな, きゅう; さんびゃく, ろっぴゃく, はっぴゃく, さんぜん, はっせん)."""
    if n == 0:
        return 'ゼロ'
    out = ''
    man, n = divmod(n, 10000)
    if man:
        out += ONES[man] + 'まん'
    sen, n = divmod(n, 1000)
    if sen:
        out += {1: 'せん', 3: 'さんぜん', 8: 'はっせん'}.get(sen, ONES[sen] + 'せん')
    hyaku, n = divmod(n, 100)
    if hyaku:
        out += {1: 'ひゃく', 3: 'さんびゃく', 6: 'ろっぴゃく', 8: 'はっぴゃく'}.get(hyaku, ONES[hyaku] + 'ひゃく')
    tens, ones = divmod(n, 10)
    if tens:
        out += ('' if tens == 1 else ONES[tens]) + 'じゅう'
    return out + ONES[ones]


def counted(n, suffix, ones=None, ten=None):
    """`n` + counter: `ones` overrides the reading of numbers ending in that digit, `ten` of numbers ending in 0."""
    tens, last = divmod(n, 10)
    head = number(tens * 10) if tens else ''
    if last == 0 and ten and n:
        return number(n)[:-len('じゅう')] + ten if n % 100 else number(n) + suffix
    if ones and last in ones:
        return head + ones[last]
    return number(n) + suffix


HOURS = {4: 'よじ', 7: 'しちじ', 9: 'くじ'}
MINUTES = {1: 'いっぷん', 3: 'さんぷん', 4: 'よんぷん', 6: 'ろっぷん', 8: 'はっぷん'}
MONTHS = {4: 'しがつ', 7: 'しちがつ', 9: 'くがつ'}
DAYS = {1: 'ついたち', 2: 'ふつか', 3: 'みっか', 4: 'よっか', 5: 'いつか', 6: 'むいか', 7: 'なのか', 8: 'ようか', 9: 'ここのか', 10: 'とおか',
        14: 'じゅうよっか', 17: 'じゅうしちにち', 19: 'じゅうくにち', 20: 'はつか', 24: 'にじゅうよっか', 27: 'にじゅうしちにち', 29: 'にじゅうくにち'}
THINGS = ['', 'ひとつ', 'ふたつ', 'みっつ', 'よっつ', 'いつつ', 'むっつ', 'ななつ', 'やっつ', 'ここのつ']
PEOPLE = {1: 'ひとり', 2: 'ふたり', 4: 'よにん'}
# counter -> (regular suffix, {last digit: whole reading of that digit + counter}, reading of じゅう + counter)
K = dict(ones={1: 'いっ', 6: 'ろっ', 8: 'はっ'}, ten='じゅっ')
COUNTERS = {
    '本': ('ほん', {1: 'いっぽん', 3: 'さんぼん', 6: 'ろっぽん', 8: 'はっぽん'}, 'じゅっぽん'),
    '杯': ('はい', {1: 'いっぱい', 3: 'さんばい', 6: 'ろっぱい', 8: 'はっぱい'}, 'じゅっぱい'),
    '匹': ('ひき', {1: 'いっぴき', 3: 'さんびき', 6: 'ろっぴき', 8: 'はっぴき'}, 'じゅっぴき'),
    'ひき': ('ひき', {1: 'いっぴき', 3: 'さんびき', 6: 'ろっぴき', 8: 'はっぴき'}, 'じゅっぴき'),
    '階': ('かい', {1: 'いっかい', 3: 'さんがい', 6: 'ろっかい', 8: 'はっかい'}, 'じゅっかい'),
    'かい': ('かい', {1: 'いっかい', 6: 'ろっかい', 8: 'はっかい'}, 'じゅっかい'),
    '回': ('かい', {1: 'いっかい', 6: 'ろっかい', 8: 'はっかい'}, 'じゅっかい'),
    '個': ('こ', {1: 'いっこ', 6: 'ろっこ', 8: 'はっこ'}, 'じゅっこ'),
    'こ': ('こ', {1: 'いっこ', 6: 'ろっこ', 8: 'はっこ'}, 'じゅっこ'),
    'さつ': ('さつ', {1: 'いっさつ', 8: 'はっさつ'}, 'じゅっさつ'),
    '冊': ('さつ', {1: 'いっさつ', 8: 'はっさつ'}, 'じゅっさつ'),
    'さい': ('さい', {1: 'いっさい', 8: 'はっさい'}, 'じゅっさい'),
    '歳': ('さい', {1: 'いっさい', 8: 'はっさい'}, 'じゅっさい'),
    '週間': ('しゅうかん', {1: 'いっしゅうかん', 8: 'はっしゅうかん'}, 'じゅっしゅうかん'),
    'しゅうかん': ('しゅうかん', {1: 'いっしゅうかん', 8: 'はっしゅうかん'}, 'じゅっしゅうかん'),
    'か月': ('かげつ', {1: 'いっかげつ', 6: 'ろっかげつ', 8: 'はっかげつ'}, 'じゅっかげつ'),
    'かげつ': ('かげつ', {1: 'いっかげつ', 6: 'ろっかげつ', 8: 'はっかげつ'}, 'じゅっかげつ'),
    'キロ': ('キロ', {1: 'いちキロ', 6: 'ろっキロ', 8: 'はちキロ'}, 'じゅっキロ'),
    'ページ': ('ページ', {1: 'いちページ', 8: 'はちページ'}, 'じゅっページ'),
    '年': ('ねん', {4: 'よねん', 7: 'しちねん', 9: 'きゅうねん'}, None),
    '時間': ('じかん', {4: 'よじかん', 7: 'しちじかん', 9: 'くじかん'}, None),
    '番': ('ばん', {}, None), 'ばん': ('ばん', {}, None), '枚': ('まい', {}, None), 'まい': ('まい', {}, None),
    '台': ('だい', {}, None), 'だい': ('だい', {}, None), '度': ('ど', {}, None), '倍': ('ばい', {}, None),
    '千円': ('せんえん', {1: 'せんえん', 3: 'さんぜんえん', 8: 'はっせんえん'}, None), '万円': ('まんえん', {}, None),
    '円': ('えん', {4: 'よえん'}, None), 'えん': ('えん', {4: 'よえん'}, None),
}
COUNTER_PATTERN = re.compile(r'(\d+)(' + '|'.join(sorted(map(re.escape, COUNTERS), key=len, reverse=True)) + ')')
# Words a voice may misread; the printed text keeps its kanji.
# First kanji of entries that are also the tail of other words.
LOOSE = '話中上下店入'
WORDS = [
    ('何時間', 'なんじかん'), ('何時', 'なんじ'), ('何曜日', 'なんようび'), ('何人', 'なんにん'), ('何日', 'なんにち'), ('何月', 'なんがつ'), ('何分', 'なんぷん'), ('何年', 'なんねん'),
    ('何番', 'なんばん'), ('何階', 'なんがい'), ('何を', 'なにを'), ('何が', 'なにが'), ('何も', 'なにも'), ('何か', 'なにか'), ('何と', 'なんと'), ('何の', 'なんの'),
    ('何です', 'なんです'), ('何でも', 'なんでも'), ('何で', 'なにで'), ('何に', 'なにに'),
    ('男の人', 'おとこのひと'), ('女の人', 'おんなのひと'), ('男の子', 'おとこのこ'), ('女の子', 'おんなのこ'), ('男の学生', 'おとこのがくせい'), ('女の学生', 'おんなのがくせい'),
    ('一日中', 'いちにちじゅう'), ('今日', 'きょう'), ('明日', 'あした'), ('昨日', 'きのう'), ('今年', 'ことし'), ('今朝', 'けさ'), ('一人', 'ひとり'), ('二人', 'ふたり'),
    ('入口', 'いりぐち'), ('出口', 'でぐち'), ('上手', 'じょうず'), ('下手', 'へた'), ('大人', 'おとな'), ('お金', 'おかね'), ('日本', 'にほん'), ('一つ', 'ひとつ'), ('二つ', 'ふたつ'),
    ('半', 'はん'), ('店の', 'みせの'), ('店で', 'みせで'), ('店は', 'みせは'), ('店が', 'みせが'), ('店に', 'みせに'), ('店を', 'みせを'),
    ('中で', 'なかで'), ('中に', 'なかに'), ('中の', 'なかの'), ('中は', 'なかは'), ('中から', 'なかから'), ('上に', 'うえに'), ('上の', 'うえの'), ('上は', 'うえは'), ('下に', 'したに'), ('下の', 'したの'),
    ('行って', 'いって'), ('行った', 'いった'), ('来ます', 'きます'), ('来ません', 'きません'), ('来ました', 'きました'), ('来て', 'きて'), ('来た', 'きた'), ('来る', 'くる'), ('来ない', 'こない'), ('来られ', 'こられ'), ('来よう', 'こよう'), ('来週', 'らいしゅう'), ('来月', 'らいげつ'), ('来年', 'らいねん'),
    ('入って', 'はいって'), ('入った', 'はいった'), ('入る', 'はいる'), ('入り', 'はいり'), ('入ら', 'はいら'), ('入れて', 'いれて'), ('入れま', 'いれま'), ('入れた', 'いれた'),
    ('店も', 'みせも'), ('店です', 'みせです'), ('店だ', 'みせだ'), ('店へ', 'みせへ'), ('店から', 'みせから'), ('店まで', 'みせまで'), ('中だ', 'なかだ'), ('中です', 'なかです'), ('中を', 'なかを'), ('中へ', 'なかへ'), ('中も', 'なかも'),
    ('話を', 'はなしを'), ('話が', 'はなしが'), ('話は', 'はなしは'), ('話の', 'はなしの'),
]


def read_aloud(text):
    def hours(match):
        n = int(match[1])
        return HOURS.get(n, number(n) + 'じ') + ('はん' if match[2] else '')
    text = re.sub(r'(\d+)時間', lambda m: counted(int(m[1]), 'じかん', COUNTERS['時間'][1]), text)
    text = re.sub(r'(\d+)時(半?)', hours, text)
    text = re.sub(r'(\d+)分', lambda m: counted(int(m[1]), 'ふん', MINUTES, 'じゅっぷん'), text)
    text = re.sub(r'(\d+)月(\d+)日', lambda m: MONTHS.get(int(m[1]), number(int(m[1])) + 'がつ') + DAYS.get(int(m[2]), number(int(m[2])) + 'にち'), text)
    text = re.sub(r'(\d+)月', lambda m: MONTHS.get(int(m[1]), number(int(m[1])) + 'がつ'), text)
    text = re.sub(r'(\d+)日間', lambda m: ('いちにち' if int(m[1]) == 1 else DAYS.get(int(m[1]), number(int(m[1])) + 'にち')) + 'かん', text)
    text = re.sub(r'(\d+)日', lambda m: DAYS.get(int(m[1]), number(int(m[1])) + 'にち'), text)
    text = re.sub(r'(\d+)(?:か|ヶ|ケ)月', lambda m: counted(int(m[1]), *COUNTERS['か月']), text)
    text = re.sub(r'([1-9])つ', lambda m: THINGS[int(m[1])], text)
    text = re.sub(r'(\d+)人', lambda m: PEOPLE.get(int(m[1]), counted(int(m[1]), 'にん', {4: 'よにん', 7: 'しちにん'})), text)
    # Counters an author wrote in kana with their sound change: 1ぴき, 3びき, 1ぽん, 3ぼん, 1ぱい, 3ばい.
    text = re.sub(r'(\d+)[ぴび]き', lambda m: counted(int(m[1]), *COUNTERS['匹']), text)
    text = re.sub(r'(\d+)[ぽぼ]ん', lambda m: counted(int(m[1]), *COUNTERS['本']), text)
    text = re.sub(r'(\d+)[ぱば]い', lambda m: counted(int(m[1]), *COUNTERS['杯']), text)
    text = COUNTER_PATTERN.sub(lambda m: counted(int(m[1]), *COUNTERS[m[2]]), text)
    text = re.sub(r'\d+', lambda m: number(int(m[0])), text)
    for word, kana in WORDS:
        # Not inside a longer kanji word: 電話を is not 電+話を, 午前中に not 午前+中に, 以上に not 以+上に.
        text = re.sub(r'(?<![一-龯々])' + re.escape(word), kana, text) if word[0] in LOOSE else text.replace(word, kana)
    return text


if __name__ == '__main__':
    import sys
    import unicodedata
    sys.stdout.reconfigure(encoding='utf-8')
    for sample in ['９時１０分', '４時半', '１０分', '２０分', '４８０円', '２千円', '１０本', '３階', '５月９日', '１４日', '２人', '４人', '１週間', '７２０円', '３つ', '１か月', '１時間', '１０００円', '３６００円', '１８００円', '１万円', '１本', '２０歳', '１００円', '８００円', '３０分', '１５分']:
        print(sample, read_aloud(unicodedata.normalize('NFKC', sample)))
