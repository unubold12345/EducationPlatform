"""HSK 1 听力 Test 02 (Claude Code, Fable 5.2, 2026-12-02). Format: AUTHORING.md. The right answer is always first."""

TEST = {
    'skill': 'listening', 'level': 1, 'number': 2,
    'summary': 'Гэр бүл, сургууль, огноо, цаг, гэрийн амьтан',
    'L1': [
        ('看电视', 'kàn diànshì', [('home_tv', 'A person watching television at home'), ('cinema', 'Two people watching a film in a cinema'), ('computer', 'A desktop computer')], '看电视 нь «зурагт үзэх»; кино театр бол 电影院.'),
        ('火车', 'huǒchē', [('train', 'A train on a track'), ('plane', 'A passenger plane in the sky'), ('bus', 'A bus')], '火车 нь галт тэрэг; онгоц бол 飞机.'),
        ('鸡蛋', 'jīdàn', [('eggs', 'Two eggs on a plate'), ('apple', 'An apple'), ('bread', 'A loaf of bread')], '鸡蛋 нь өндөг.'),
        ('写字', 'xiě zì', [('writing', 'A person writing at a desk'), ('reading', 'A person reading a book'), ('painting', 'A woman painting at an easel')], '写字 нь «үсэг бичих»; ном унших бол 看书.'),
        ('下雪', 'xià xuě', [('snow', 'A snowman on a snowy day'), ('rain', 'A person with an umbrella in the rain'), ('cloudy', 'Dark clouds over houses')], '下雪 нь «цас орох»; бороо бол 下雨.'),
    ],
    'L2': [
        ('我姐姐今年二十四岁，在上海上大学。', 'Wǒ jiějie jīnnián èrshísì suì, zài Shànghǎi shàng dàxué.', [('二十四岁', 'èrshísì suì'), ('二十岁', 'èrshí suì'), ('四十二岁', "sìshí'èr suì")], 'Эгч нь хорин дөрвөн настай: 二十四岁.'),
        ('星期天中午我们去饭店吃饺子。', 'Xīngqītiān zhōngwǔ wǒmen qù fàndiàn chī jiǎozi.', [('中午', 'zhōngwǔ'), ('上午', 'shàngwǔ'), ('下午', 'xiàwǔ')], 'Ням гарагийн үд дунд гэж хэлсэн: 中午.'),
        ('这本书是我在学校前边的书店买的。', 'Zhè běn shū shì wǒ zài xuéxiào qiánbian de shūdiàn mǎi de.', [('书店', 'shūdiàn'), ('商店', 'shāngdiàn'), ('饭店', 'fàndiàn')], 'Номоо номын дэлгүүрээс авсан: 书店 (shūdiàn), 商店 (shāngdiàn) биш.'),
        ('我儿子不喜欢喝牛奶，他爱喝水。', 'Wǒ érzi bù xǐhuan hē niúnǎi, tā ài hē shuǐ.', [('儿子', 'érzi'), ('女儿', "nǚ'ér"), ('孩子', 'háizi')], '«Миний хүү» гэж хэлсэн: 儿子.'),
        ('妹妹说这件衣服太大了，她不想要。', 'Mèimei shuō zhè jiàn yīfu tài dà le, tā bù xiǎng yào.', [('太大', 'tài dà'), ('太小', 'tài xiǎo'), ('太贵', 'tài guì')], 'Хувцас хэтэрхий том гэсэн: 太大.'),
    ],
    'L3': {
        'items': [
            ([('男', '你家有狗吗？', 'Nǐ jiā yǒu gǒu ma?'), ('女', '没有，我家有一只小猫，它很漂亮。', 'Méiyǒu, wǒ jiā yǒu yì zhī xiǎo māo, tā hěn piàoliang.')], ('cat', 'A cat'), 'Нохой байхгүй, нэг муур байгаа гэсэн.'),
            ([('女', '你妈妈呢？', 'Nǐ māma ne?'), ('男', '她在做饭呢，今天我们吃米饭和鸡蛋。', 'Tā zài zuòfàn ne, jīntiān wǒmen chī mǐfàn hé jīdàn.')], ('cooking', 'A person cooking in a kitchen'), 'Ээж нь хоол хийж байна.'),
            ([('男', '桌子上的苹果是谁的？', 'Zhuōzi shang de píngguǒ shì shéi de?'), ('女', '是我买的，你吃一个吧。', 'Shì wǒ mǎi de, nǐ chī yí ge ba.')], ('apple', 'An apple'), 'Ширээн дээрх алимны тухай ярьж байна.'),
            ([('女', '同学们好，现在我们上课。', 'Tóngxuémen hǎo, xiànzài wǒmen shàngkè.'), ('男', '老师好！', 'Lǎoshī hǎo!')], ('classroom', 'A teacher and students in a classroom'), 'Багш хичээлээ эхэлж байна.'),
            ([('女', '这个电视是新买的吗？真大！', 'Zhège diànshì shì xīn mǎi de ma? Zhēn dà!'), ('男', '是，我爸爸昨天买的，他很喜欢看电影。', 'Shì, wǒ bàba zuótiān mǎi de, tā hěn xǐhuan kàn diànyǐng.')], ('tv', 'A television'), 'Шинэ зурагтын тухай ярьж байна.'),
        ],
        'spare': ('mobile', 'A mobile phone'),
    },
    'L4': [
        ([('女', '我有两个姐姐，没有哥哥，也没有弟弟妹妹。', 'Wǒ yǒu liǎng ge jiějie, méiyǒu gēge, yě méiyǒu dìdi mèimei.')], ('她爸爸妈妈有几个孩子？', 'Tā bàba māma yǒu jǐ ge háizi?'),
         [('三个', 'sān ge'), ('两个', 'liǎng ge'), ('一个', 'yí ge')], 'Хоёр эгч, дээр нь өөрөө: гурван хүүхэд.'),
        ([('男', '你哪天去上海？', 'Nǐ nǎ tiān qù Shànghǎi?'), ('女', '今天十号，我后天去。', 'Jīntiān shí hào, wǒ hòutiān qù.')], ('女的几号去上海？', 'Nǚ de jǐ hào qù Shànghǎi?'),
         [('十二号', "shí'èr hào"), ('十号', 'shí hào'), ('十一号', 'shíyī hào')], 'Өнөөдөр 10-н, нөгөөдөр явна: 12-нд.'),
        ([('女', '小明，你爸爸在家吗？', 'Xiǎo Míng, nǐ bàba zài jiā ma?'), ('男', '不在，他去公司了，我妈妈在。', 'Bú zài, tā qù gōngsī le, wǒ māma zài.')], ('小明的爸爸在哪儿？', 'Xiǎo Míng de bàba zài nǎr?'),
         [('公司', 'gōngsī'), ('家里', 'jiā li'), ('学校', 'xuéxiào')], 'Аав нь гэртээ байхгүй, компани руугаа явсан.'),
        ([('男', '你几点下课？', 'Nǐ jǐ diǎn xiàkè?'), ('女', '四点下课，下课后我要去书店，五点半回家。', 'Sì diǎn xiàkè, xiàkè hòu wǒ yào qù shūdiàn, wǔ diǎn bàn huí jiā.')], ('女的几点回家？', 'Nǚ de jǐ diǎn huí jiā?'),
         [('五点半', 'wǔ diǎn bàn'), ('四点', 'sì diǎn'), ('四点半', 'sì diǎn bàn')], 'Хичээл 4 цагт тарна, гэртээ 5:30-д харина.'),
        ([('女', '这个手机很好看，多少钱？', 'Zhège shǒujī hěn hǎokàn, duōshao qián?'), ('男', '三千块。', 'Sānqiān kuài.'), ('女', '有点儿贵，我看看那个小的吧。', 'Yǒudiǎnr guì, wǒ kànkan nàge xiǎo de ba.')], ('女的觉得这个手机怎么样？', 'Nǚ de juéde zhège shǒujī zěnmeyàng?'),
         [('有点儿贵', 'yǒudiǎnr guì'), ('有点儿小', 'yǒudiǎnr xiǎo'), ('不好看', 'bù hǎokàn')], 'Утас гоё боловч жаахан үнэтэй гэсэн.'),
    ],
}
