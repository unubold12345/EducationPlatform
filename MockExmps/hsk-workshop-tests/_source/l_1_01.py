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
        ('我哥哥在医院工作，他是医生。', 'Wǒ gēge zài yīyuàn gōngzuò, tā shì yīshēng.', [('医院', 'yīyuàn'), ('学校', 'xuéxiào'), ('公司', 'gōngsī')], 'Ах нь эмнэлэгт ажилладаг: 医院.'),
        ('星期六上午我要去书店买两本书。', 'Xīngqīliù shàngwǔ wǒ yào qù shūdiàn mǎi liǎng běn shū.', [('两本', 'liǎng běn'), ('三本', 'sān běn'), ('几本', 'jǐ běn')], '«Хоёр ном» гэж хэлсэн: 两本.'),
        ('今天太冷了，你多穿一点儿衣服吧。', 'Jīntiān tài lěng le, nǐ duō chuān yìdiǎnr yīfu ba.', [('冷', 'lěng'), ('热', 'rè'), ('忙', 'máng')], '«Өнөөдөр хэтэрхий хүйтэн» гэсэн: 冷.'),
        ('妈妈做的面条儿非常好吃。', 'Māma zuò de miàntiáor fēicháng hǎochī.', [('面条儿', 'miàntiáor'), ('饺子', 'jiǎozi'), ('包子', 'bāozi')], 'Ээжийн хийсэн гоймон: 面条儿.'),
        ('我女儿今年七岁，是小学生。', "Wǒ nǚ'ér jīnnián qī suì, shì xiǎoxuéshēng.", [('七岁', 'qī suì'), ('一岁', 'yī suì'), ('十岁', 'shí suì')], 'Охин нь долоон настай: 七 (qī), 一 (yī) биш.'),
    ],
    'L3': {
        'items': [
            ([('女', '你儿子在做什么？', 'Nǐ érzi zài zuò shénme?'), ('男', '他在房间里睡觉呢。', 'Tā zài fángjiān li shuìjiào ne.')], ('sleeping', 'A person asleep in bed'), 'Хүү нь өрөөндөө унтаж байна.'),
            ([('男', '我们怎么去电影院？', 'Wǒmen zěnme qù diànyǐngyuàn?'), ('女', '坐出租车去吧，现在五点半了。', 'Zuò chūzūchē qù ba, xiànzài wǔ diǎn bàn le.')], ('taxi', 'A taxi'), 'Таксигаар явъя гэсэн.'),
            ([('女', '你喝茶吗？', 'Nǐ hē chá ma?'), ('男', '不，我想喝牛奶。', 'Bù, wǒ xiǎng hē niúnǎi.')], ('milk', 'A glass of milk'), 'Цай биш, сүү уумаар байна гэсэн.'),
            ([('男', '这件衣服多少钱？', 'Zhè jiàn yīfu duōshao qián?'), ('女', '一百八十块，不贵。', 'Yìbǎi bāshí kuài, bú guì.')], ('shirt', 'A shirt'), 'Хувцасны үнийг асууж байна.'),
            ([('女', '你昨天下午去哪儿了？', 'Nǐ zuótiān xiàwǔ qù nǎr le?'), ('男', '我去医院看病了，医生说要多休息。', 'Wǒ qù yīyuàn kànbìng le, yīshēng shuō yào duō xiūxi.')], ('doctor_scene', 'A doctor examining a patient'), 'Эмнэлэгт үзүүлсэн.'),
        ],
        'spare': ('tea', 'A cup of tea'),
    },
    'L4': [
        ([('女', '我爸爸是老师，我妈妈是医生，我哥哥是大学生。', 'Wǒ bàba shì lǎoshī, wǒ māma shì yīshēng, wǒ gēge shì dàxuéshēng.')], ('她妈妈做什么工作？', 'Tā māma zuò shénme gōngzuò?'),
         [('医生', 'yīshēng'), ('老师', 'lǎoshī'), ('学生', 'xuésheng')], 'Ээж нь эмч; багш бол аав нь.'),
        ([('男', '现在几点了？', 'Xiànzài jǐ diǎn le?'), ('女', '八点半了，我们九点上课。', 'Bā diǎn bàn le, wǒmen jiǔ diǎn shàngkè.')], ('他们几点上课？', 'Tāmen jǐ diǎn shàngkè?'),
         [('九点', 'jiǔ diǎn'), ('八点半', 'bā diǎn bàn'), ('八点', 'bā diǎn')], 'Одоо 8:30, хичээл 9 цагт.'),
        ([('男', '今天星期五，明天我不上班，想在家休息。', 'Jīntiān xīngqīwǔ, míngtiān wǒ bú shàngbān, xiǎng zài jiā xiūxi.')], ('明天星期几？', 'Míngtiān xīngqī jǐ?'),
         [('星期六', 'xīngqīliù'), ('星期五', 'xīngqīwǔ'), ('星期天', 'xīngqītiān')], 'Өнөөдөр баасан тул маргааш бямба.'),
        ([('女', '苹果多少钱一个？', 'Píngguǒ duōshao qián yí ge?'), ('男', '三块钱。', 'Sān kuài qián.'), ('女', '我要四个。', 'Wǒ yào sì ge.')], ('女的要给多少钱？', 'Nǚ de yào gěi duōshao qián?'),
         [('十二块', "shí'èr kuài"), ('三块', 'sān kuài'), ('四块', 'sì kuài')], 'Нэг нь 3 юань, дөрвийг авна: 12 юань.'),
        ([('男', '你会说汉语吗？', 'Nǐ huì shuō Hànyǔ ma?'), ('女', '会一点儿，我在大学学了一年。', 'Huì yìdiǎnr, wǒ zài dàxué xué le yì nián.')], ('女的学了几年汉语？', 'Nǚ de xué le jǐ nián Hànyǔ?'),
         [('一年', 'yì nián'), ('两年', 'liǎng nián'), ('半年', 'bàn nián')], 'Их сургуульд нэг жил сурсан.'),
    ],
}
