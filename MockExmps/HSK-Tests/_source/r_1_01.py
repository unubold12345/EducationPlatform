"""HSK 1 阅读 Test 01 (Claude Code, Fable 5.2, 2026-12-02). Format: AUTHORING.md. The right answer is always first."""

TEST = {
    'skill': 'reading', 'level': 1, 'number': 1,
    'summary': 'Гэр бүл, худалдаа, цаг хугацаа, өдөр тутмын амьдрал',
    'R1': {
        'items': [
            ('他们在饭店吃饭，菜很多。', 'Tāmen zài fàndiàn chīfàn, cài hěn duō.', ('restaurant_scene', 'People eating at a table in a restaurant'), 'Зоогийн газарт хооллож байна.'),
            ('下雪了，外边非常冷。', 'Xià xuě le, wàibian fēicháng lěng.', ('snow', 'A snowman on a snowy day'), 'Цас орж, гадаа хүйтэн байна.'),
            ('我弟弟很喜欢这只小狗。', 'Wǒ dìdi hěn xǐhuan zhè zhī xiǎo gǒu.', ('dog', 'A dog'), 'Дүү нь энэ гөлөгт дуртай.'),
            ('她坐飞机去北京工作。', 'Tā zuò fēijī qù Běijīng gōngzuò.', ('plane', 'A passenger plane in the sky'), 'Онгоцоор Бээжин явна.'),
            ('爸爸正在看电视呢。', 'Bàba zhèngzài kàn diànshì ne.', ('home_tv', 'A person watching television at home'), 'Аав зурагт үзэж байна.'),
        ],
        'spare': ('cat', 'A cat'),
    },
    'R2': {
        'items': [
            ('你的手机是在哪儿买的？', 'Nǐ de shǒujī shì zài nǎr mǎi de?', ('在学校前边的商店。', 'Zài xuéxiào qiánbian de shāngdiàn.'), 'Хаанаас авсныг асуусан: сургуулийн урд талын дэлгүүр.'),
            ('你女儿几岁了？', "Nǐ nǚ'ér jǐ suì le?", ('她今年六岁。', 'Tā jīnnián liù suì.'), 'Насыг асуусан.'),
            ('你怎么去公司？', 'Nǐ zěnme qù gōngsī?', ('我坐出租车去。', 'Wǒ zuò chūzūchē qù.'), 'Яаж явдгийг асуусан.'),
            ('这本书是谁的？', 'Zhè běn shū shì shéi de?', ('是我同学的。', 'Shì wǒ tóngxué de.'), 'Хэнийх болохыг асуусан.'),
            ('你什么时候回家？', 'Nǐ shénme shíhou huí jiā?', ('下午五点半。', 'Xiàwǔ wǔ diǎn bàn.'), 'Хэзээг асуусан.'),
        ],
        'spare': ('一百二十块。', 'Yìbǎi èrshí kuài.'),
    },
    'R3': {
        'items': [
            ('我想（　）一杯水。', 'Wǒ xiǎng (  ) yì bēi shuǐ.', ('喝', 'hē'), 'Ус уух: 喝.'),
            ('这件衣服太（　）了，我不买。', 'Zhè jiàn yīfu tài (  ) le, wǒ bù mǎi.', ('贵', 'guì'), 'Авахгүй шалтгаан нь үнэтэй: 贵.'),
            ('你什么（　）去中国？', 'Nǐ shénme (  ) qù Zhōngguó?', ('时候', 'shíhou'), '什么时候 «хэзээ».'),
            ('很高兴（　）你。', 'Hěn gāoxìng (  ) nǐ.', ('认识', 'rènshi'), '«Тантай танилцсандаа баяртай байна».'),
            ('请问，你叫什么（　）？', 'Qǐngwèn, nǐ jiào shénme (  )?', ('名字', 'míngzi'), '«Таны нэр хэн бэ?».'),
        ],
        'spare': ('漂亮', 'piàoliang'),
    },
    'R4': [
        ('我家有四口人：爸爸、妈妈、姐姐和我。姐姐在医院工作，我是大学生。', 'Wǒ jiā yǒu sì kǒu rén: bàba, māma, jiějie hé wǒ. Jiějie zài yīyuàn gōngzuò, wǒ shì dàxuéshēng.',
         '他家有几个孩子？', 'Tā jiā yǒu jǐ ge háizi?', [('两个', 'liǎng ge'), ('四个', 'sì ge'), ('三个', 'sān ge')], 'Дөрвөн ам бүл: аав, ээж, эгч, би. Хүүхэд нь хоёр.'),
        ('今天是星期四。明天上午我有汉语课，下午和朋友去看电影。', 'Jīntiān shì xīngqīsì. Míngtiān shàngwǔ wǒ yǒu Hànyǔ kè, xiàwǔ hé péngyou qù kàn diànyǐng.',
         '他星期几去看电影？', 'Tā xīngqī jǐ qù kàn diànyǐng?', [('星期五', 'xīngqīwǔ'), ('星期四', 'xīngqīsì'), ('星期六', 'xīngqīliù')], 'Өнөөдөр пүрэв, кино маргааш: баасан.'),
        ('这个商店的水果很便宜，苹果三块钱一个。我买了五个，给了二十块。', 'Zhège shāngdiàn de shuǐguǒ hěn piányi, píngguǒ sān kuài qián yí ge. Wǒ mǎi le wǔ ge, gěi le èrshí kuài.',
         '五个苹果多少钱？', 'Wǔ ge píngguǒ duōshao qián?', [('十五块', 'shíwǔ kuài'), ('二十块', 'èrshí kuài'), ('三块', 'sān kuài')], '3 юань × 5 = 15 юань; 20 бол өгсөн мөнгө.'),
        ('小王昨天晚上十二点睡觉，今天早上六点起床。他现在很想睡觉。', "Xiǎo Wáng zuótiān wǎnshang shí'èr diǎn shuìjiào, jīntiān zǎoshang liù diǎn qǐchuáng. Tā xiànzài hěn xiǎng shuìjiào.",
         '小王睡了几个小时？', 'Xiǎo Wáng shuì le jǐ ge xiǎoshí?', [('六个小时', 'liù ge xiǎoshí'), ('十二个小时', "shí'èr ge xiǎoshí"), ('八个小时', 'bā ge xiǎoshí')], '12 цагаас 6 цаг хүртэл: зургаан цаг.'),
        ('我的朋友小李是北京人，现在在上海上大学。他爸爸妈妈都住在北京。', 'Wǒ de péngyou Xiǎo Lǐ shì Běijīng rén, xiànzài zài Shànghǎi shàng dàxué. Tā bàba māma dōu zhù zài Běijīng.',
         '小李现在在哪儿？', 'Xiǎo Lǐ xiànzài zài nǎr?', [('上海', 'Shànghǎi'), ('北京', 'Běijīng'), ('医院', 'yīyuàn')], 'Бээжингийн хүн боловч одоо Шанхайд сурч байна.'),
    ],
}
