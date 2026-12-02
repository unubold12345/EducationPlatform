"""HSK 1 阅读 Test 02 (Claude Code, Fable 5.2, 2026-12-02). Format: AUTHORING.md. The right answer is always first."""

TEST = {
    'skill': 'reading', 'level': 1, 'number': 2,
    'summary': 'Сургууль, цаг агаар, хоол, нас ба тоо',
    'R1': {
        'items': [
            ('外边下雨了，我们明天再去吧。', 'Wàibian xià yǔ le, wǒmen míngtiān zài qù ba.', ('rain', 'Rain falling outside'), 'Гадаа бороо орж байгаа тухай өгүүлбэр.'),
            ('现在是晚上十一点，他睡觉了。', 'Xiànzài shì wǎnshang shíyī diǎn, tā shuìjiào le.', ('sleeping', 'A person sleeping in bed'), 'Орой 11 цагт унтсан.'),
            ('这个苹果真大，我想吃。', 'Zhège píngguǒ zhēn dà, wǒ xiǎng chī.', ('apple', 'An apple'), 'Том алимны тухай.'),
            ('这是我们的汉语老师，学生都很喜欢上汉语课。', 'Zhè shì wǒmen de Hànyǔ lǎoshī, xuésheng dōu hěn xǐhuan shàng Hànyǔ kè.', ('teacher', 'A teacher'), 'Хятад хэлний багшийн тухай.'),
            ('我的新手机是哥哥给我买的。', 'Wǒ de xīn shǒujī shì gēge gěi wǒ mǎi de.', ('mobile', 'A mobile phone'), 'Ах нь авч өгсөн шинэ гар утас.'),
        ],
        'spare': ('train', 'A train'),
    },
    'R2': {
        'items': [
            ('你姐姐现在在哪儿上班？', 'Nǐ jiějie xiànzài zài nǎr shàngbān?', ('在医院，她是医生。', 'Zài yīyuàn, tā shì yīshēng.'), 'Хаана ажилладгийг асуусан: эмнэлэгт.'),
            ('你怎么不吃饭？', 'Nǐ zěnme bù chīfàn?', ('我现在不想吃。', 'Wǒ xiànzài bù xiǎng chī.'), 'Яагаад идэхгүй байгааг асуусан: одоо идмээргүй байна.'),
            ('这些水果多少钱？', 'Zhèxiē shuǐguǒ duōshao qián?', ('三十八块。', 'Sānshíbā kuài.'), 'Үнийг асуусан.'),
            ('你喜欢喝什么？', 'Nǐ xǐhuan hē shénme?', ('我爱喝茶。', 'Wǒ ài hē chá.'), 'Юу уух дуртайг асуусан: цай.'),
            ('前边那个人是谁？', 'Qiánbian nàge rén shì shéi?', ('是李先生。', 'Shì Lǐ xiānsheng.'), 'Хэн болохыг асуусан: ноён Ли.'),
        ],
        'spare': ('我不会开车。', 'Wǒ bú huì kāichē.'),
    },
    'R3': {
        'items': [
            ('今天太（　）了，我不想去外边。', 'Jīntiān tài (  ) le, wǒ bù xiǎng qù wàibian.', ('热', 'rè'), '«太…了»-ийн дунд тэмдэг нэр орно: 热 «халуун».'),
            ('你（　）在哪儿？我想去你家玩。', 'Nǐ (  ) zài nǎr? Wǒ xiǎng qù nǐ jiā wán.', ('住', 'zhù'), '住在哪儿 «хаана амьдардаг вэ».'),
            ('你们学校有（　）学生？', 'Nǐmen xuéxiào yǒu (  ) xuésheng?', ('多少', 'duōshao'), 'Тоо асууж байна: 多少 «хэдэн».'),
            ('我（　）哥哥，有一个姐姐。', 'Wǒ (  ) gēge, yǒu yí ge jiějie.', ('没有', 'méiyǒu'), 'Эгчтэй, харин ахгүй: 没有.'),
            ('请你（　）一下，这是什么歌？', 'Qǐng nǐ (  ) yíxià, zhè shì shénme gē?', ('听', 'tīng'), 'Дууг сонсоно: 听.'),
        ],
        'spare': ('椅子', 'yǐzi'),
    },
    'R4': [
        ('小王买了六个包子。他吃了两个，给了妹妹一个。', 'Xiǎo Wáng mǎi le liù ge bāozi. Tā chī le liǎng ge, gěi le mèimei yí ge.',
         '小王现在有几个包子？', 'Xiǎo Wáng xiànzài yǒu jǐ ge bāozi?', [('三个', 'sān ge'), ('两个', 'liǎng ge'), ('四个', 'sì ge')], '6 − 2 − 1 = 3 бууз үлдсэн.'),
        ('现在是上午十点。我的汉语课十点半上课，要上一个小时。', 'Xiànzài shì shàngwǔ shí diǎn. Wǒ de Hànyǔ kè shí diǎn bàn shàngkè, yào shàng yí ge xiǎoshí.',
         '他几点下课？', 'Tā jǐ diǎn xiàkè?', [('十一点半', 'shíyī diǎn bàn'), ('十点半', 'shí diǎn bàn'), ('十一点', 'shíyī diǎn')], '10:30-д эхэлж нэг цаг үргэлжилнэ: 11:30.'),
        ('老李的儿子在医院工作，女儿是中学老师。老李说，两个孩子的工作都很好。', "Lǎo Lǐ de érzi zài yīyuàn gōngzuò, nǚ'ér shì zhōngxué lǎoshī. Lǎo Lǐ shuō, liǎng ge háizi de gōngzuò dōu hěn hǎo.",
         '老李的女儿在哪儿工作？', "Lǎo Lǐ de nǚ'ér zài nǎr gōngzuò?", [('学校', 'xuéxiào'), ('医院', 'yīyuàn'), ('商店', 'shāngdiàn')], 'Охин нь дунд сургуулийн багш тул сургуульд ажилладаг; эмнэлэгт хүү нь ажилладаг.'),
        ('我星期六和星期天不上班。昨天我休息，在家看了一天电视。明天我要去公司上班。', 'Wǒ xīngqīliù hé xīngqītiān bú shàngbān. Zuótiān wǒ xiūxi, zài jiā kàn le yì tiān diànshì. Míngtiān wǒ yào qù gōngsī shàngbān.',
         '今天星期几？', 'Jīntiān xīngqī jǐ?', [('星期天', 'xīngqītiān'), ('星期六', 'xīngqīliù'), ('星期一', 'xīngqīyī')], 'Өчигдөр амарсан, маргааш ажилтай: өнөөдөр ням гараг.'),
        ('我今年十八岁，明年上大学。弟弟小我六岁，他是小学生。', 'Wǒ jīnnián shíbā suì, míngnián shàng dàxué. Dìdi xiǎo wǒ liù suì, tā shì xiǎoxuéshēng.',
         '弟弟今年几岁？', 'Dìdi jīnnián jǐ suì?', [('十二岁', "shí'èr suì"), ('十八岁', 'shíbā suì'), ('六岁', 'liù suì')], 'Дүү нь 6 насаар дүү: 18 − 6 = 12.'),
    ],
}
