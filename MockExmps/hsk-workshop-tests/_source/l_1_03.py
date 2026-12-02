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
        ('今天的菜有点儿贵，我们明天再买吧。', 'Jīntiān de cài yǒudiǎnr guì, wǒmen míngtiān zài mǎi ba.', [('贵', 'guì'), ('多', 'duō'), ('新', 'xīn')], 'Ногоо жаахан үнэтэй гэсэн: 贵.'),
        ('天气太冷了，我想喝一杯热茶。', 'Tiānqì tài lěng le, wǒ xiǎng hē yì bēi rè chá.', [('热茶', 'rè chá'), ('热水', 'rè shuǐ'), ('牛奶', 'niúnǎi')], 'Халуун цай уумаар байна гэсэн: 热茶.'),
        ('这件衣服一百零五块，不便宜。', 'Zhè jiàn yīfu yìbǎi líng wǔ kuài, bù piányi.', [('一百零五', 'yìbǎi líng wǔ'), ('一百五十', 'yìbǎi wǔshí'), ('一百零八', 'yìbǎi líng bā')], 'Үнэ нь 105 юань: 一百零五, 150 биш.'),
        ('这个手机是我去年买的，不是新的。', 'Zhège shǒujī shì wǒ qùnián mǎi de, bú shì xīn de.', [('去年', 'qùnián'), ('今年', 'jīnnián'), ('明年', 'míngnián')], 'Утсаа өнгөрсөн жил авсан: 去年.'),
        ('那边有三个杯子，你要哪个？', 'Nàbian yǒu sān ge bēizi, nǐ yào nǎge?', [('杯子', 'bēizi'), ('包子', 'bāozi'), ('椅子', 'yǐzi')], 'Гурван аяга гэж хэлсэн: 杯子 (bēizi), 包子 (bāozi) биш.'),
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
        ([('女', '这个面包多少钱？', 'Zhège miànbāo duōshao qián?'), ('男', '八块钱一个。', 'Bā kuài qián yí ge.'), ('女', '好，我买一个，给您十块钱。', 'Hǎo, wǒ mǎi yí ge, gěi nín shí kuài qián.')], ('男的要找女的多少钱？', 'Nán de yào zhǎo nǚ de duōshao qián?'),
         [('两块', 'liǎng kuài'), ('八块', 'bā kuài'), ('十块', 'shí kuài')], 'Талх 8 юань, 10 юань өгсөн тул 2 юань хариулна.'),
        ([('男', '昨天下雨，今天下雪，明天不下雨也不下雪，是个好天气。', 'Zuótiān xià yǔ, jīntiān xià xuě, míngtiān bú xià yǔ yě bú xià xuě, shì ge hǎo tiānqì.')], ('哪天下雪？', 'Nǎ tiān xià xuě?'),
         [('今天', 'jīntiān'), ('昨天', 'zuótiān'), ('明天', 'míngtiān')], 'Өчигдөр бороо, өнөөдөр цас орж байна.'),
        ([('女', '你喜欢吃中国菜吗？', 'Nǐ xǐhuan chī Zhōngguó cài ma?'), ('男', '喜欢，我会做饺子，不会做包子。', 'Xǐhuan, wǒ huì zuò jiǎozi, bú huì zuò bāozi.')], ('男的会做什么？', 'Nán de huì zuò shénme?'),
         [('饺子', 'jiǎozi'), ('包子', 'bāozi'), ('米饭', 'mǐfàn')], 'Банш хийж чадна, бууз хийж чадахгүй гэсэн.'),
        ([('男', '我们去饭店吃午饭吧。', 'Wǒmen qù fàndiàn chī wǔfàn ba.'), ('女', '饭店太贵了，去你家吧，我给你做面条儿。', 'Fàndiàn tài guì le, qù nǐ jiā ba, wǒ gěi nǐ zuò miàntiáor.')], ('女的想在哪儿吃午饭？', 'Nǚ de xiǎng zài nǎr chī wǔfàn?'),
         [('男的家', 'nán de jiā'), ('饭店', 'fàndiàn'), ('公司', 'gōngsī')], 'Ресторан үнэтэй тул эрэгтэйн гэрт очиж гоймон хийнэ гэсэн.'),
        ([('女', '妈妈买了十个苹果，我吃了两个，弟弟吃了三个。', 'Māma mǎi le shí ge píngguǒ, wǒ chī le liǎng ge, dìdi chī le sān ge.')], ('现在还有几个苹果？', 'Xiànzài hái yǒu jǐ ge píngguǒ?'),
         [('五个', 'wǔ ge'), ('三个', 'sān ge'), ('十个', 'shí ge')], 'Арваас хоёр, гурвыг идсэн: тав үлдсэн.'),
    ],
}
