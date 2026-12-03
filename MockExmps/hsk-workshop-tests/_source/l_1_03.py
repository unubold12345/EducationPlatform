"""HSK 1 听力 Test 03 (Claude Code, Fable 5.2, 2026-12-02). Format: AUTHORING.md. The right answer is always first."""

TEST = {
    'skill': 'listening', 'level': 1, 'number': 3,
    'summary': 'Худалдаа, үнэ, хоол унд, цаг агаар',
    'L1': [
        ('苹果', 'píngguǒ', [('apple', 'An apple'), ('watermelon', 'A watermelon and a slice'), ('vegetables', 'A basket of vegetables')], '苹果 нь алим.'),
        ('医生', 'yīshēng', [('doctor', 'A doctor in a white coat'), ('teacher', 'A teacher at a blackboard'), ('student', 'A student reading at a desk')], '医生 нь эмч; багш бол 老师.'),
        ('唱歌', 'chàng gē', [('singing', 'A woman singing into a microphone'), ('dancing', 'Two people dancing'), ('headphones', 'A person listening to music with headphones')], '唱歌 нь «дуу дуулах»; сонсох бол 听歌.'),
        ('电影院', 'diànyǐngyuàn', [('cinema', 'Two people watching a film in a cinema'), ('home_tv', 'A person watching television at home'), ('restaurant', 'A restaurant building')], '电影院 нь кино театр; зурагт бол 电视.'),
        ('开车', 'kāichē', [('driving', 'A man driving a car'), ('bus_stop', 'Three people waiting at a bus stop'), ('walking', 'A man walking along a path')], '开车 нь «машин жолоодох».'),
    ],
    'L2': [
        ('今天的菜贵吗？', 'Jīntiān de cài guì ma?', [('有点儿贵', 'yǒudiǎnr guì'), ('有点儿冷', 'yǒudiǎnr lěng'), ('有点儿忙', 'yǒudiǎnr máng')], 'Үнэтэй юу гэж асуусан: жаахан үнэтэй.'),
        ('你想喝什么？', 'Nǐ xiǎng hē shénme?', [('一杯热茶', 'yì bēi rè chá'), ('一件衣服', 'yí jiàn yīfu'), ('一个面包', 'yí ge miànbāo')], '喝 нь «уух»: зөвхөн цайг ууна.'),
        ('星期天天气好吗？', 'Xīngqītiān tiānqì hǎo ma?', [('不好，会下雪', 'bù hǎo, huì xià xuě'), ('不贵，很好吃', 'bú guì, hěn hǎochī'), ('不去，我很忙', 'bú qù, wǒ hěn máng')], 'Цаг агаар сайн уу гэж асуусан: сайн биш, цас орно.'),
        ('这个手机是新买的吗？', 'Zhège shǒujī shì xīn mǎi de ma?', [('不是，去年买的', 'bú shì, qùnián mǎi de'), ('不贵，很便宜', 'bú guì, hěn piányi'), ('不买，太贵了', 'bù mǎi, tài guì le')], '是…吗 гэсэн асуултад 不是-ээр хариулна: шинэ биш, өнгөрсөн жил авсан.'),
        ('你要哪个杯子？', 'Nǐ yào nǎge bēizi?', [('那个大的', 'nàge dà de'), ('三个杯子', 'sān ge bēizi'), ('在那边', 'zài nàbian')], '哪个 нь «аль нь»: тэр томыг. 三个 нь тоо, 在那边 нь байршил.'),
    ],
    'L3': {
        'items': [
            ([('男', '今天的午饭是谁做的？', 'Jīntiān de wǔfàn shì shéi zuò de?'), ('女', '是我做的面条儿，你觉得怎么样？', 'Shì wǒ zuò de miàntiáor, nǐ juéde zěnmeyàng?')], ('noodles', 'A bowl of noodles'), 'Үдийн хоол нь гоймон.'),
            ([('女', '我们去外边玩吧。', 'Wǒmen qù wàibian wán ba.'), ('男', '今天太热了，我不想去。', 'Jīntiān tài rè le, wǒ bù xiǎng qù.')], ('sun_hot', 'A sunny day with a person fanning himself'), 'Өнөөдөр хэтэрхий халуун гэсэн.'),
            ([('男', '你买了什么？', 'Nǐ mǎi le shénme?'), ('女', '我在商店买了三件衣服，都很便宜。', 'Wǒ zài shāngdiàn mǎi le sān jiàn yīfu, dōu hěn piányi.')], ('shopping_bags', 'A woman carrying shopping bags'), 'Дэлгүүрээс гурван хувцас худалдаж авсан.'),
            ([('女', '先生，您喝什么？', 'Xiānsheng, nín hē shénme?'), ('男', '请给我一杯水，谢谢。', 'Qǐng gěi wǒ yì bēi shuǐ, xièxie.')], ('water', 'A glass of water'), 'Нэг аяга ус өгөөч гэсэн.'),
            ([('女', '我能坐这个椅子吗？', 'Wǒ néng zuò zhège yǐzi ma?'), ('男', '可以，这儿没有人。', 'Kěyǐ, zhèr méiyǒu rén.')], ('chair', 'A chair'), 'Энэ сандал дээр сууж болох уу гэж асуусан.'),
        ],
        'spare': ('dog', 'A dog'),
    },
    'L4': [
        ([('女', '这个面包八块钱一个，我买了一个，给了十块钱。', 'Zhège miànbāo bā kuài qián yí ge, wǒ mǎi le yí ge, gěi le shí kuài qián.')], ('卖面包的人要找她多少钱？', 'Mài miànbāo de rén yào zhǎo tā duōshao qián?'),
         [('两块', 'liǎng kuài'), ('八块', 'bā kuài'), ('十块', 'shí kuài')], 'Талх 8 юань, 10 юань өгсөн тул 2 юань хариулна.'),
        ([('男', '昨天下雨，今天下雪，明天不下雨也不下雪，是个好天气。', 'Zuótiān xià yǔ, jīntiān xià xuě, míngtiān bú xià yǔ yě bú xià xuě, shì ge hǎo tiānqì.')], ('哪天下雪？', 'Nǎ tiān xià xuě?'),
         [('今天', 'jīntiān'), ('昨天', 'zuótiān'), ('明天', 'míngtiān')], 'Өчигдөр бороо, өнөөдөр цас орж байна.'),
        ([('男', '我喜欢吃中国菜，我会做饺子，不会做包子。', 'Wǒ xǐhuan chī Zhōngguó cài, wǒ huì zuò jiǎozi, bú huì zuò bāozi.')], ('他会做什么？', 'Tā huì zuò shénme?'),
         [('饺子', 'jiǎozi'), ('包子', 'bāozi'), ('米饭', 'mǐfàn')], 'Банш хийж чадна, бууз хийж чадахгүй гэсэн.'),
        ([('女', '饭店太贵了，今天中午我不去饭店，我回家做面条儿吃。', 'Fàndiàn tài guì le, jīntiān zhōngwǔ wǒ bú qù fàndiàn, wǒ huí jiā zuò miàntiáor chī.')], ('她中午在哪儿吃饭？', 'Tā zhōngwǔ zài nǎr chīfàn?'),
         [('家里', 'jiā li'), ('饭店', 'fàndiàn'), ('公司', 'gōngsī')], 'Ресторан үнэтэй тул гэртээ харьж гоймон хийж иднэ.'),
        ([('女', '妈妈买了十个苹果，我吃了两个，弟弟吃了三个。', 'Māma mǎi le shí ge píngguǒ, wǒ chī le liǎng ge, dìdi chī le sān ge.')], ('现在还有几个苹果？', 'Xiànzài hái yǒu jǐ ge píngguǒ?'),
         [('五个', 'wǔ ge'), ('三个', 'sān ge'), ('十个', 'shí ge')], 'Арваас хоёр, гурвыг идсэн: тав үлдсэн.'),
    ],
}
