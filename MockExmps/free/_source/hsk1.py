"""HSK 1 — free half mock (hsk1-free), HSK 3.0 paper (definition version 2, 2026-12-03).

The eight parts of the HSK 3.0 HSK 1 paper (汉考国际, 《新版HSK（1-6级）考试结构与样题示例》, 2025-12) with half the
items: Listening 10 (word -> one of three pictures 3; question -> the reply that fits 2; dialogue -> a picture of a
bank 3; statement and question 2) and Reading 10 (sentence -> a picture of a bank 3; question -> its answer in a bank
2; gap -> a word of a bank 3; short text and ★ question 2). The full mock has 5 items in every part, 40 in all.
Each bank holds its part's worked example, its items and one entry that fits nothing. Group ids start with "hsk-l-"
and "hsk-r-" (the site's report groups HSK sections by them); every group names its page layout as the paid mocks do
(scripts/build/build-hsk-mocks.mjs). The worked examples are the paid mocks' shared ones.

Pictures are drawn with the HSK scene library (MockExmps/hsk-mocks/_source/scenes3.py). Every printed or heard
Chinese line is checked against the official HSK 1 word list of the word decks
(scripts/build/language-decks/lists.mjs), as the paid mocks' build does. The recording is made by
scripts/audio/generate-hsk-audio-v2.py --free from each item's `listening.script` (read twice, as on the paper).

Version 1 of this paper (2026-11-13) had the HSK 2.0 parts. Its pictures are frozen in MockExmps/free/hsk/legacy-2.0 and
its recording stays in assets/free-audio, because finished sittings of it show and play them.
"""

from __future__ import annotations

import importlib.util
import re
import sys
from pathlib import Path

from common import Figures

SLUG = "hsk1-free"
ROOT = Path(__file__).resolve().parents[3]
HSK_SOURCE = ROOT / "MockExmps" / "hsk-mocks" / "_source"
LISTS = ROOT / "scripts" / "build" / "language-decks" / "lists.mjs"
EX = "/exam-assets/hsk/examples"
VARIANT = 2
# Names and tokens the list implies without listing them alone (as MockExmps/hsk-mocks/_source/build.py).
EXTRA = ["王月", "李月", "小王", "小李", "小红", "小明", "王", "李", "北京", "杯", "没", "里边", "上边", "下边", "前边", "后边"]
CJK = re.compile(r"[㐀-鿿]")


def _scenes():
    sys.path.insert(0, str(HSK_SOURCE))
    spec = importlib.util.spec_from_file_location("hsk_scenes3", HSK_SOURCE / "scenes3.py")
    scenes = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(scenes)
    return scenes


def _words() -> list[str]:
    block = re.search(r'id: "hsk-1".*?lessons: \[(.*?)\n    \],', LISTS.read_text(encoding="utf-8"), re.S).group(1)
    words = [w for _, group in re.findall(r'\["([^"]+)", "([^"]+)"\]', block) for w in group.split()]
    if len(words) != 300:
        raise ValueError(f"expected the 300 HSK 1 words, read {len(words)}")
    return sorted(set(words + EXTRA), key=len, reverse=True)


def check_words(lines: list[str]) -> None:
    allowed, bad = _words(), []
    for text in lines:
        body, unknown, i = re.sub(r"^[女男问]：", "", text), [], 0
        while i < len(body):
            if not CJK.match(body[i]):
                i += 1
                continue
            for word in allowed:
                if body.startswith(word, i):
                    i += len(word)
                    break
            else:
                unknown.append(body[i])
                i += 1
        if unknown:
            bad.append(f"{text}: {''.join(unknown)}")
    if bad:
        raise ValueError("Words outside the HSK 1 (3.0) list:\n" + "\n".join(bad))


def build(program_dir):
    scenes = _scenes()
    figures = Figures(program_dir, SLUG, f"/exam-assets/hsk/{SLUG}")
    chinese: list[str] = []

    def pic(name: str, scene: str, alt: str, label: str) -> dict:
        figure = figures.add(name, scenes.render(scene, VARIANT), alt)
        return {"label": label, "src": figure["src"], "alt": alt}

    def line(text: str, pinyin: str, label: str | None = None) -> dict:
        chinese.append(text)
        return {"label": label, "text": text, "pinyin": pinyin} if label else {"text": text, "pinyin": pinyin}

    def script(*pairs: tuple[str, str]) -> str:
        for text, _ in pairs:
            chinese.append(text)
        return "\n".join(f"{text}\n{pinyin}" for text, pinyin in pairs)

    listening: list[dict] = []
    reading: list[dict] = []

    def question(target, n, group, domain, prompt, options, answer, explanation, display=None, **extra):
        q = {"id": f"hsk1-free-{n:02}", "number": str(n), "domain": domain, "kind": "choice", "points": 1, "groupId": group,
             "prompt": prompt, "options": options, "optionLabels": options, "answers": [answer],
             "answerDisplay": display or answer, "explanation": explanation, **extra}
        target.append(q)

    L1, L2, L3, L4 = "听力一 · Үг, зураг", "听力二 · Асуулт, хариулт", "听力三 · Яриа, зураг", "听力四 · Богино асуулт"
    R1, R2, R3, R4 = "阅读一 · Өгүүлбэр, зураг", "阅读二 · Асуулт, хариулт", "阅读三 · Үг нөхөх", "阅读四 · Текст, асуулт"
    abc, abcd, abcde = ["A", "B", "C"], ["A", "B", "C", "D"], ["A", "B", "C", "D", "E"]

    def shown(choices, answer):
        chosen = choices[abc.index(answer)]
        return f"{answer} · {chosen['text']} ({chosen['pinyin']})"

    # Listening Part 1 (1-3): a word, three pictures.
    for n, word, pinyin, pictures, answer, why in [
        (1, "老师", "lǎoshī", [("teacher", "A teacher at the board"), ("doctor", "A doctor in a white coat"), ("student", "A student with a school bag")], "A",
         "The word is 老师 (lǎoshī), teacher; A shows a teacher at the board."),
        (2, "面条儿", "miàntiáor", [("rice", "A bowl of rice"), ("noodles", "A bowl of noodles"), ("dumplings", "A plate of dumplings")], "B",
         "The word is 面条儿 (miàntiáor), noodles; B shows a bowl of noodles."),
        (3, "手机", "shǒujī", [("computer", "A desktop computer"), ("tv", "A television"), ("mobile", "A mobile phone")], "C",
         "The word is 手机 (shǒujī), mobile phone; C shows a mobile phone."),
    ]:
        pics = [pic(f"l1-{n:02}-{abc[i].lower()}", scene, alt, abc[i]) for i, (scene, alt) in enumerate(pictures)]
        question(listening, n, "hsk-l-1", L1, "Сонссон үгэнд тохирох зургийг сонгоно уу.", abc, answer, why,
                 hsk={"pictures": pics}, listening={"part": 1, "script": script((word, pinyin))})

    # Listening Part 2 (4-5): a question is heard; three printed replies.
    for n, ask, ap, choices, answer, why in [
        (4, "桌子上有什么？", "Zhuōzi shang yǒu shénme?", [("一个杯子", "yí ge bēizi"), ("很漂亮", "hěn piàoliang"), ("在房间里", "zài fángjiān li")], "A",
         "“What is on the table?”: A 一个杯子 names a thing; B describes and C says where."),
        (5, "你什么时候去商店？", "Nǐ shénme shíhou qù shāngdiàn?", [("坐车去", "zuò chē qù"), ("买水果", "mǎi shuǐguǒ"), ("明天上午", "míngtiān shàngwǔ")], "C",
         "“When are you going to the shop?”: C 明天上午 is a time; A says how and B what for."),
    ]:
        printed = [line(text, pinyin, abc[i]) for i, (text, pinyin) in enumerate(choices)]
        question(listening, n, "hsk-l-2", L2, "Сонссон асуултад тохирох хариултыг сонгоно уу.", abc, answer, why,
                 display=shown(printed, answer), hsk={"choices": printed}, listening={"part": 2, "script": script((ask, ap))})

    # Listening Part 3 (6-8): three dialogues, a bank of five pictures (B is the worked example's, D fits nothing).
    bank_l3 = [pic("l3-a", "snow", "A snowman on a snowy day", "A"), pic("l3-b", "handshake", "Two people shaking hands", "B"),
               pic("l3-c", "dog", "A dog", "C"), pic("l3-d", "home_tv", "A person watching television at home", "D"),
               pic("l3-e", "cooking", "A person cooking in a kitchen", "E")]
    for n, turns, answer, why in [
        (6, (("女：你爸爸呢？", "Nǐ bàba ne?"), ("男：他在做饭呢。", "Tā zài zuò fàn ne.")), "E", "The father is cooking; E shows a person cooking."),
        (7, (("男：这是你的狗吗？", "Zhè shì nǐ de gǒu ma?"), ("女：不是，是我朋友的。", "Bú shì, shì wǒ péngyou de.")), "C", "They are talking about a dog; C shows a dog."),
        (8, (("女：外边冷吗？", "Wàibian lěng ma?"), ("男：很冷，下雪了。", "Hěn lěng, xià xuě le.")), "A", "It is cold and snowing; A shows a snowy day. D (television) is not used."),
    ]:
        question(listening, n, "hsk-l-3", L3, "Сонссон яриад тохирох зургийг сонгоно уу.", abcde, answer, why,
                 listening={"part": 3, "script": script(*turns)})

    # Listening Part 4 (9-10): one speaker's statement, then a question; three printed answers.
    for n, statement, sp, ask, ap, choices, answer, why in [
        (9, "我家有五口人，爸爸、妈妈、两个姐姐和我。", "Wǒ jiā yǒu wǔ kǒu rén, bàba, māma, liǎng ge jiějie hé wǒ.", "问：他有几个姐姐？", "Wèn: Tā yǒu jǐ ge jiějie?",
         [("三个", "sān ge"), ("两个", "liǎng ge"), ("五个", "wǔ ge")], "B", "He has two elder sisters; five is the number of people in the family. B is 两个."),
        (10, "下午我不在家，我要去医院看朋友，他病了。", "Xiàwǔ wǒ bú zài jiā, wǒ yào qù yīyuàn kàn péngyou, tā bìng le.", "问：她下午去哪儿？", "Wèn: Tā xiàwǔ qù nǎr?",
         [("学校", "xuéxiào"), ("朋友家", "péngyou jiā"), ("医院", "yīyuàn")], "C", "She is going to the hospital to see a friend who is ill, not to the friend's home. C is 医院."),
    ]:
        printed = [line(text, pinyin, abc[i]) for i, (text, pinyin) in enumerate(choices)]
        question(listening, n, "hsk-l-4", L4, "Сонссон асуултын хариултыг сонгоно уу.", abc, answer, why,
                 display=shown(printed, answer), hsk={"choices": printed}, listening={"part": 4, "script": script((statement, sp), (ask, ap))})

    # Reading Part 1 (11-13): sentence -> a picture of a bank of five (C is the worked example's, B fits nothing).
    bank_r1 = [pic("r1-a", "shopping_bags", "A woman carrying shopping bags", "A"), pic("r1-b", "sleeping", "A person asleep in bed", "B"),
               pic("r1-c", "book", "An open book", "C"), pic("r1-d", "kids_playing", "Children playing outside", "D"),
               pic("r1-e", "restaurant_scene", "Two people eating in a restaurant", "E")]
    for n, text, pinyin, answer, why in [
        (11, "他们在饭店吃饭。", "Tāmen zài fàndiàn chīfàn.", "E", "“在饭店吃饭” (eating in a restaurant) matches E."),
        (12, "妈妈在商店买了很多东西。", "Māma zài shāngdiàn mǎi le hěn duō dōngxi.", "A", "“买了很多东西” (bought many things) matches A, a woman with shopping bags."),
        (13, "孩子们在外边玩。", "Háizimen zài wàibian wán.", "D", "“孩子们在外边玩” (the children are playing outside) matches D. B (sleeping) is not used."),
    ]:
        question(reading, n, "hsk-r-1", R1, text, abcde, answer, why, hsk={"line": line(text, pinyin)})

    # Reading Part 2 (14-15): question -> its answer in a bank of four (C is the worked example's, A fits nothing).
    bank_r2 = [line("星期天上午。", "Xīngqītiān shàngwǔ.", "A"), line("他六岁了。", "Tā liù suì le.", "B"),
               line("好的，谢谢！", "Hǎo de, xièxie!", "C"), line("在北京大学。", "Zài Běijīng Dàxué.", "D")]
    for n, text, pinyin, answer, why in [
        (14, "你儿子几岁了？", "Nǐ érzi jǐ suì le?", "B", "The question asks the son's age; B says he is six."),
        (15, "你在哪儿学的汉语？", "Nǐ zài nǎr xué de Hànyǔ?", "D", "The question asks where; D names a place, Peking University. A (a time) is not used."),
    ]:
        chosen = bank_r2[abcd.index(answer)]
        question(reading, n, "hsk-r-2", R2, text, abcd, answer, why, display=f"{answer} · {chosen['text']}", hsk={"line": line(text, pinyin)})

    # Reading Part 3 (16-18): a word into a gap, a bank of five (B is the worked example's, C fits nothing).
    bank_r3 = [line("热", "rè", "A"), line("名字", "míngzi", "B"), line("岁", "suì", "C"), line("问", "wèn", "D"), line("便宜", "piányi", "E")]
    for n, text, pinyin, answer, why in [
        (16, "今天太（　）了，我不想去外边。", "Jīntiān tài (　) le, wǒ bù xiǎng qù wàibian.", "A", "“今天太热了” — it is too hot today; A is 热."),
        (17, "我（　）一下，这个字怎么读？", "Wǒ (　) yíxià, zhège zì zěnme dú?", "D", "“我问一下” — let me ask; D is 问."),
        (18, "这件衣服很（　），我想买。", "Zhè jiàn yīfu hěn (　), wǒ xiǎng mǎi.", "E", "“这件衣服很便宜” — these clothes are cheap; E is 便宜. C (岁) is not used."),
    ]:
        chosen = bank_r3[abcde.index(answer)]
        question(reading, n, "hsk-r-3", R3, text, abcde, answer, why, display=f"{answer} · {chosen['text']}", hsk={"line": line(text, pinyin)})

    # Reading Part 4 (19-20): a short text, a ★ question, three answers.
    for n, text, pinyin, ask, ap, choices, answer, why in [
        (19, "我是学生，很喜欢学汉语。星期一到星期五我上午有课，下午在家看书。", "Wǒ shì xuésheng, hěn xǐhuan xué Hànyǔ. Xīngqīyī dào xīngqīwǔ wǒ shàngwǔ yǒu kè, xiàwǔ zài jiā kàn shū.",
         "他什么时候有课？", "Tā shénme shíhou yǒu kè?", [("下午", "xiàwǔ"), ("晚上", "wǎnshang"), ("上午", "shàngwǔ")], "C",
         "He has classes in the morning; in the afternoon he reads at home: C."),
        (20, "昨天是星期天，我和妈妈去商店了。妈妈买了一件衣服，我买了两本书。", "Zuótiān shì xīngqītiān, wǒ hé māma qù shāngdiàn le. Māma mǎi le yí jiàn yīfu, wǒ mǎi le liǎng běn shū.",
         "说话人买了什么？", "Shuōhuàrén mǎi le shénme?", [("衣服", "yīfu"), ("书", "shū"), ("水果", "shuǐguǒ")], "B",
         "The speaker bought two books; the clothes are what the mother bought: B."),
    ]:
        printed = [line(c, p, abc[i]) for i, (c, p) in enumerate(choices)]
        question(reading, n, "hsk-r-4", R4, f"{text}\n★ {ask}", abc, answer, why, display=shown(printed, answer),
                 hsk={"choices": printed, "line": line(text, pinyin), "statement": line(ask, ap)})

    # The worked examples are the paid mocks' shared ones (MockExmps/hsk-mocks: build.py and content.py).
    groups_l = [
        {"id": "hsk-l-1", "title": "第一部分 · Үг ба зураг", "section": "听力 · Сонсох", "pageMode": "group",
         "instructions": "听录音，选择对应的图片。\nНэг үгийг хоёр удаа сонсоно. Гурван зургаас тохирохыг сонгоно.",
         "hsk": {"layout": "L2", "example": {"pictures": [{"label": "A", "src": f"{EX}/hsk1-listening-2-a.svg", "alt": "An open book"},
                                                          {"label": "B", "src": f"{EX}/hsk1-listening-2-b.svg", "alt": "A computer"},
                                                          {"label": "C", "src": f"{EX}/hsk1-listening-2-c.svg", "alt": "A cat"}], "answer": "A"}}},
        {"id": "hsk-l-2", "title": "第二部分 · Асуултад хариулах", "section": "听力 · Сонсох", "pageMode": "group",
         "instructions": "听录音，选择正确的答案。\nАсуултыг хоёр удаа сонсоно. Асуулт бичигдээгүй; түүнд тохирох хариултыг гурван сонголтоос сонгоно.",
         "hsk": {"layout": "L4", "example": {"choices": [line("对，我是", "duì, wǒ shì", "A"), line("不客气", "bú kèqi", "B"), line("在学校", "zài xuéxiào", "C")], "answer": "A"}}},
        {"id": "hsk-l-3", "title": "第三部分 · Яриа ба зураг", "section": "听力 · Сонсох", "pageMode": "group",
         "instructions": "听对话，选择相应的图片。\nХоёр хүний богино яриаг хоёр удаа сонсоно. Таван зургаас тохирохыг сонгоно; B нь жишээний зураг, нэг зураг илүү.",
         "hsk": {"layout": "L3", "pictures": bank_l3, "example": {"pictures": [bank_l3[1]], "answer": "B"}}},
        {"id": "hsk-l-4", "title": "第四部分 · Хариулт сонгох", "section": "听力 · Сонсох", "pageMode": "group",
         "instructions": "听录音，选择答案。\nӨгүүлбэр ба асуултыг хоёр удаа сонсоно. Асуулт бичигдээгүй; гурван хариултаас зөвийг сонгоно.",
         "hsk": {"layout": "L4", "example": {"choices": [line("商店", "shāngdiàn", "A"), line("医院", "yīyuàn", "B"), line("学校", "xuéxiào", "C")], "answer": "A"}}},
    ]
    groups_r = [
        {"id": "hsk-r-1", "title": "第一部分 · Өгүүлбэр ба зураг", "section": "阅读 · Унших", "pageMode": "group",
         "instructions": "选择相应的图片。\nӨгүүлбэр бүрт тохирох зургийг A–E-ээс сонгоно. C нь жишээний зураг; нэг зураг илүү.",
         "hsk": {"layout": "R2", "pictures": bank_r1, "example": {"pictures": [bank_r1[2]], "line": line("我很喜欢这本书。", "Wǒ hěn xǐhuan zhè běn shū."), "answer": "C"}}},
        {"id": "hsk-r-2", "title": "第二部分 · Асуулт ба хариулт", "section": "阅读 · Унших", "pageMode": "group",
         "instructions": "选择相应的回答。\nАсуулт бүрт тохирох хариултыг A–D-ээс сонгоно. C нь жишээний хариулт; нэг хариулт илүү.",
         "hsk": {"layout": "R3", "choices": bank_r2, "example": {"line": line("你喝水吗？", "Nǐ hē shuǐ ma?"), "answerLine": bank_r2[2], "answer": "C"}}},
        {"id": "hsk-r-3", "title": "第三部分 · Хоосон зай нөхөх", "section": "阅读 · Унших", "pageMode": "group",
         "instructions": "选词填空。\nХоосон зайд тохирох үгийг A–E-ээс сонгоно. B нь жишээнд орсон; нэг үг илүү.",
         "hsk": {"layout": "R4", "choices": bank_r3, "example": {"line": line("你叫什么（　）？", "Nǐ jiào shénme (　)?"), "answerLine": bank_r3[1], "answer": "B"}}},
        {"id": "hsk-r-4", "title": "第四部分 · Текст ба асуулт", "section": "阅读 · Унших", "pageMode": "group",
         "instructions": "阅读短文，选择正确的答案。\nБогино текстийг уншаад ★ асуултын зөв хариултыг гурван сонголтоос сонгоно.",
         "hsk": {"layout": "RQ", "example": {"choices": [line("工作", "gōngzuò", "A"), line("上课", "shàngkè", "B"), line("睡觉", "shuìjiào", "C")],
                                             "line": line("我今天很忙，上午工作，下午上课。", "Wǒ jīntiān hěn máng, shàngwǔ gōngzuò, xiàwǔ shàngkè."),
                                             "statement": line("她下午做什么？", "Tā xiàwǔ zuò shénme?"), "answer": "B"}}},
    ]
    check_words(chinese)
    definition = {
        "slug": SLUG, "version": 2, "audioRevision": 2, "program": "hsk", "title": "HSK 1 · Free Half Mock",
        "description": "免费试卷 · Үнэгүй хагас mock · Гэр, хоол, сургууль, дэлгүүр",
        "points": len(listening) + len(reading),
        "notes": ["Үнэгүй, хагас хэмжээний дадлагын mock: HSK 3.0-ийн HSK 1-ийн найман хэсэг бүгд, асуулт цөөн.",
                  "Албан бус, эх зохиомжтой. Хятад хэлний багшийн хяналт хүлээгдэж байна. Сонсох хэсгийн дуу хиймэл (CosyVoice) хятад дуу хоолойгоор бичигдсэн; хүний сонсголын шалгалт хүлээгдэж байна.",
                  "Raw зөв хариултын тоо ба хэсэг бүрийн 100 онооны дадлагын хөрвүүлэлт (200-аас); HSK-ийн албан оноо, тэнцсэн эсэх биш."],
        "sources": [{"label": "Chinese Testing International · HSK 1", "url": "https://www.chinesetest.cn/HSK/1"},
                    {"label": "HSK 3.0 үгийн сан (HSK 1: 300 үг)", "url": "https://hsk.wordswing.com/vocabulary/"}],
        "stages": [
            {"id": "hsk-l", "title": "听力 · Сонсох", "kind": "listening", "seconds": 420,
             "instructions": "Бичлэг нэг удаа, серверийн цагтай зэрэг тоглоно; асуулт бүрийг хоёр удаа уншина. Дөрвөн хэсэг дараалан тоглоно. Бичлэг дууссаны дараах хугацаанд хариугаа шалгана. Цаг дуусахад Унших хэсэг эхэлнэ.",
             "groups": groups_l, "questions": listening},
            {"id": "hsk-r", "title": "阅读 · Унших", "kind": "questions", "seconds": 600,
             "instructions": "Дөрвөн хэсэг, 10 асуулт, 10 минут. Хэсгүүдийн хооронд чөлөөтэй шилжинэ. Цаг дуусахад шалгалт дуусна.",
             "groups": groups_r, "questions": reading},
        ],
    }
    return definition, figures
