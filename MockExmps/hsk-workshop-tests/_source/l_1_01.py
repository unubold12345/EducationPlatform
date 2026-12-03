"""HSK 1 听力 Test 01 (Claude Code, Fable 5.2, 2026-12-02). Format: AUTHORING.md. The right answer is always first."""

TEST = {
    'skill': 'listening', 'level': 1, 'number': 1,
    'summary': 'Гэр бүл, ажил, цаг, үнэ, өдөр тутмын яриа',
    'L1': [
        ('起床', 'qǐchuáng', [('getting_up', 'A person getting out of bed in the morning'), ('sleeping', 'A person asleep in bed'), ('reading', 'A person reading a book')], '起床 (qǐchuáng) нь «орноосоо босох»; унтаж буй зураг биш.'),
        ('出租车', 'chūzūchē', [('taxi', 'A taxi'), ('bus', 'A bus'), ('train', 'A train on a track')], '出租车 нь такси.'),
        ('做饭', 'zuòfàn', [('cooking', 'A person cooking in a kitchen'), ('eating', 'A person eating a meal'), ('restaurant', 'A restaurant building')], '做饭 нь «хоол хийх»; 吃饭 «хоол идэх»-ээс ялгаатай.'),
        ('打电话', 'dǎ diànhuà', [('phone_call', 'A person making a phone call'), ('home_tv', 'A person watching television at home'), ('computer', 'A desktop computer')], '打电话 нь «утсаар ярих».'),
        ('下雨', 'xià yǔ', [('rain', 'A person with an umbrella in the rain'), ('snow', 'A snowman on a snowy day'), ('sun_hot', 'A sunny day with a person fanning himself')], '下雨 нь «бороо орох»; 下雪 бол цас.'),
    ],
    'L2': [
        ('你弟弟在哪儿上班？', 'Nǐ dìdi zài nǎr shàngbān?', [('在医院', 'zài yīyuàn'), ('早上八点', 'zǎoshang bā diǎn'), ('工作很忙', 'gōngzuò hěn máng')], '«Хаана ажилладаг вэ?» гэж асуусан: эмнэлэгт. Бусад нь цаг, ажлын ачааллыг хэлж байна.'),
        ('这个面包多少钱？', 'Zhège miànbāo duōshao qián?', [('五块', 'wǔ kuài'), ('五个', 'wǔ ge'), ('五号', 'wǔ hào')], 'Үнэ асуусан тул 块 (юань) зөв; 个 нь тоо ширхэг, 号 нь өдөр, дугаар.'),
        ('今天冷不冷？', 'Jīntiān lěng bu lěng?', [('不冷，有点儿热', 'bù lěng, yǒudiǎnr rè'), ('不贵，很便宜', 'bú guì, hěn piányi'), ('不忙，在休息', 'bù máng, zài xiūxi')], '«Хүйтэн үү?» гэсэн асуултад 冷-оор хариулна: хүйтэн биш, жаахан халуун.'),
        ('你想吃面条儿吗？', 'Nǐ xiǎng chī miàntiáor ma?', [('想，我很喜欢', 'xiǎng, wǒ hěn xǐhuan'), ('会，我学了一年', 'huì, wǒ xué le yì nián'), ('有，在桌子上', 'yǒu, zài zhuōzi shang')], '想…吗 гэсэн асуултад 想-оор хариулна; 会, 有 нь өөр асуултын хариулт.'),
        ('你女儿上学了吗？', "Nǐ nǚ'ér shàngxué le ma?", [('上了，她是小学生', 'shàng le, tā shì xiǎoxuéshēng'), ('去了，她坐火车', 'qù le, tā zuò huǒchē'), ('买了，她很喜欢', 'mǎi le, tā hěn xǐhuan')], 'Сургуульд орсон уу гэж асуусан: орсон, бага ангийн сурагч.'),
    ],
    'L3': {
        'items': [
            ([('女', '你儿子在做什么？', 'Nǐ érzi zài zuò shénme?'), ('男', '他还在睡觉呢。', 'Tā hái zài shuìjiào ne.')], ('sleeping', 'A person asleep in bed'), 'Хүү нь унтаж байна.'),
            ([('男', '我们怎么去电影院？', 'Wǒmen zěnme qù diànyǐngyuàn?'), ('女', '坐出租车去吧，现在五点半了。', 'Zuò chūzūchē qù ba, xiànzài wǔ diǎn bàn le.')], ('taxi', 'A taxi'), 'Таксигаар явъя гэсэн.'),
            ([('女', '你喝茶吗？', 'Nǐ hē chá ma?'), ('男', '不，我想喝牛奶。', 'Bù, wǒ xiǎng hē niúnǎi.')], ('milk', 'A glass of milk'), 'Цай биш, сүү уумаар байна гэсэн.'),
            ([('男', '这件衣服贵吗？', 'Zhè jiàn yīfu guì ma?'), ('女', '不贵，一百八十块。', 'Bú guì, yìbǎi bāshí kuài.')], ('shirt', 'A shirt'), 'Хувцас үнэтэй эсэхийг асууж байна.'),
            ([('女', '你昨天下午去哪儿了？', 'Nǐ zuótiān xiàwǔ qù nǎr le?'), ('男', '我去医院看病了，医生说要多休息。', 'Wǒ qù yīyuàn kànbìng le, yīshēng shuō yào duō xiūxi.')], ('doctor_scene', 'A doctor examining a patient'), 'Эмнэлэгт үзүүлсэн.'),
        ],
        'spare': ('tea', 'A cup of tea'),
    },
    'L4': [
        ([('女', '我爸爸是老师，我妈妈是医生，我哥哥是大学生。', 'Wǒ bàba shì lǎoshī, wǒ māma shì yīshēng, wǒ gēge shì dàxuéshēng.')], ('她妈妈做什么工作？', 'Tā māma zuò shénme gōngzuò?'),
         [('医生', 'yīshēng'), ('老师', 'lǎoshī'), ('学生', 'xuésheng')], 'Ээж нь эмч; багш бол аав нь.'),
        ([('男', '现在八点半，我们九点上课，我要去学校了。', 'Xiànzài bā diǎn bàn, wǒmen jiǔ diǎn shàngkè, wǒ yào qù xuéxiào le.')], ('他几点上课？', 'Tā jǐ diǎn shàngkè?'),
         [('九点', 'jiǔ diǎn'), ('八点半', 'bā diǎn bàn'), ('八点', 'bā diǎn')], 'Одоо 8:30, хичээл 9 цагт.'),
        ([('男', '今天星期五，明天我不上班，想在家休息。', 'Jīntiān xīngqīwǔ, míngtiān wǒ bú shàngbān, xiǎng zài jiā xiūxi.')], ('明天星期几？', 'Míngtiān xīngqī jǐ?'),
         [('星期六', 'xīngqīliù'), ('星期五', 'xīngqīwǔ'), ('星期天', 'xīngqītiān')], 'Өнөөдөр баасан тул маргааш бямба.'),
        ([('女', '苹果三块钱一个，我要买四个。', 'Píngguǒ sān kuài qián yí ge, wǒ yào mǎi sì ge.')], ('她要给多少钱？', 'Tā yào gěi duōshao qián?'),
         [('十二块', "shí'èr kuài"), ('三块', 'sān kuài'), ('四块', 'sì kuài')], 'Нэг нь 3 юань, дөрвийг авна: 12 юань.'),
        ([('女', '我在大学学了一年汉语，现在会说一点儿。', 'Wǒ zài dàxué xué le yì nián Hànyǔ, xiànzài huì shuō yìdiǎnr.')], ('她学了几年汉语？', 'Tā xué le jǐ nián Hànyǔ?'),
         [('一年', 'yì nián'), ('两年', 'liǎng nián'), ('半年', 'bàn nián')], 'Их сургуульд нэг жил сурсан.'),
    ],
}
