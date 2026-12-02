"""HSK 2 阅读 Test 01 (Claude Code, Fable 5.2, 2026-12-02). Format: AUTHORING.md. The right answer is always first."""

TEST = {
    'skill': 'reading', 'level': 2, 'number': 1,
    'summary': 'Зам заах, спорт, цаг агаар, төрсөн өдөр',
    'R1': {
        'items': [
            ('天气热的时候，他经常去游泳。', 'Tiānqì rè de shíhou, tā jīngcháng qù yóuyǒng.', ('swimming', 'A person swimming'), 'Халуунд усанд сэлдэг.'),
            ('坐地铁比开车快，所以我每天坐地铁上班。', 'Zuò dìtiě bǐ kāichē kuài, suǒyǐ wǒ měi tiān zuò dìtiě shàngbān.', ('subway', 'A subway train'), 'Ажилдаа метрогоор явдаг.'),
            ('这是朋友送给我的，我还没打开呢。', 'Zhè shì péngyou sòng gěi wǒ de, wǒ hái méi dǎkāi ne.', ('gift', 'One person giving another a wrapped gift'), 'Найзын өгсөн, задлаагүй зүйл: бэлэг.'),
            ('她不爱喝茶，每天早上都要喝一杯咖啡。', 'Tā bú ài hē chá, měi tiān zǎoshang dōu yào hē yì bēi kāfēi.', ('coffee', 'A cup of coffee'), 'Цай биш, кофе уудаг.'),
            ('他每天起床后都去跑步，所以身体很好。', 'Tā měi tiān qǐchuáng hòu dōu qù pǎobù, suǒyǐ shēntǐ hěn hǎo.', ('running', 'A person running'), 'Өглөө бүр гүйдэг.'),
        ],
        'spare': ('football', 'A boy kicking a football'),
    },
    'R2': {
        'items': [
            ('我家（　）公司很近，走路十分钟就到。', 'Wǒ jiā (  ) gōngsī hěn jìn, zǒulù shí fēnzhōng jiù dào.', ('离', 'lí'), '«А 离 Б 很近» — зайг хэлэх бүтэц.'),
            ('他（　）走了，你明天再来找他吧。', 'Tā (  ) zǒu le, nǐ míngtiān zài lái zhǎo tā ba.', ('已经', 'yǐjīng'), '已经…了 «аль хэдийн явсан».'),
            ('药店就在医院（　），你出门往右走。', 'Yàodiàn jiù zài yīyuàn (  ), nǐ chūmén wǎng yòu zǒu.', ('旁边', 'pángbiān'), '在医院旁边 «эмнэлгийн хажууд».'),
            ('跑了一个小时，我有点儿（　），想休息一下。', 'Pǎo le yí ge xiǎoshí, wǒ yǒudiǎnr (  ), xiǎng xiūxi yíxià.', ('累', 'lèi'), 'Нэг цаг гүйгээд ядарсан: 累.'),
            ('这个包太大了，你能（　）我拿一下吗？', 'Zhège bāo tài dà le, nǐ néng (  ) wǒ ná yíxià ma?', ('帮', 'bāng'), '帮我拿 «надад барьж туслаач».'),
        ],
        'spare': ('颜色', 'yánsè'),
    },
    'R3a': {
        'items': [
            ('请问，去火车站怎么走？', 'Qǐngwèn, qù huǒchēzhàn zěnme zǒu?', ('往前走五分钟，就在路的左边。', 'Wǎng qián zǒu wǔ fēnzhōng, jiù zài lù de zuǒbian.'), 'Зам асуухад чиглэл зааж хариулна.'),
            ('你们班男孩儿多还是女孩儿多？', 'Nǐmen bān nánháir duō háishi nǚháir duō?', ('男孩儿多，有十五个，女孩儿就十个。', 'Nánháir duō, yǒu shíwǔ ge, nǚháir jiù shí ge.'), 'Хөвгүүд, охидын алин нь олныг асуусан.'),
            ('现在外面还下雨吗？', 'Xiànzài wàimiàn hái xià yǔ ma?', ('不下了，但是天还阴着。', 'Bú xià le, dànshì tiān hái yīn zhe.'), 'Бороо зогссон, тэнгэр бүрхэг хэвээр.'),
            ('你今天怎么不去踢足球了？', 'Nǐ jīntiān zěnme bú qù tī zúqiú le?', ('这两天我身体不太舒服。', 'Zhè liǎng tiān wǒ shēntǐ bú tài shūfu.'), 'Яагаад тоглохгүйг асуусан: бие тааруу.'),
            ('这件衣服有别的颜色吗？', 'Zhè jiàn yīfu yǒu bié de yánsè ma?', ('有红色和白色的，您想要哪个？', 'Yǒu hóngsè hé báisè de, nín xiǎng yào nǎge?'), 'Өөр өнгө асуухад улаан, цагаан байгааг хэлсэн.'),
        ],
        'spare': ('没关系，我自己坐车去机场。', 'Méi guānxi, wǒ zìjǐ zuò chē qù jīchǎng.'),
    },
    'R3b': {
        'items': [
            ('我给你介绍一下，这位是王老师。', 'Wǒ gěi nǐ jièshào yíxià, zhè wèi shì Wáng lǎoshī.', ('您好，认识您很高兴。', 'Nín hǎo, rènshi nín hěn gāoxìng.'), 'Танилцуулахад мэндчилж хариулна.'),
            ('弟弟的个子比我高。', 'Dìdi de gèzi bǐ wǒ gāo.', ('他打篮球也打得比我好。', 'Tā dǎ lánqiú yě dǎ de bǐ wǒ hǎo.'), '«Бас надаас сайн» гэж дүүгийнхээ тухай үргэлжлүүлсэн.'),
            ('今天的考试题太多了。', 'Jīntiān de kǎoshì tí tài duō le.', ('我还没做完，时间就到了。', 'Wǒ hái méi zuòwán, shíjiān jiù dào le.'), 'Даалгавар олон байсан тул амжаагүй.'),
            ('机场离这儿很远。', 'Jīchǎng lí zhèr hěn yuǎn.', ('我们早一点儿出门，打车去吧。', 'Wǒmen zǎo yìdiǎnr chūmén, dǎchē qù ba.'), 'Хол тул эрт гарч таксигаар явна.'),
            ('今天是妈妈的生日。', 'Jīntiān shì māma de shēngrì.', ('下班后我去商场给她买了花。', 'Xiàbān hòu wǒ qù shāngchǎng gěi tā mǎi le huā.'), '«Түүнд цэцэг авсан» нь ээжийн төрсөн өдөртэй холбогдоно.'),
        ],
        'spare': ('他在教室里等了你一个小时。', 'Tā zài jiàoshì li děng le nǐ yí ge xiǎoshí.'),
    },
    'R4': [
        ('我家离学校不远，走路去要二十分钟，坐公交车五分钟就到。我每天都走路上学。今天我起床晚了，是坐公交车去的。', 'Wǒ jiā lí xuéxiào bù yuǎn, zǒulù qù yào èrshí fēnzhōng, zuò gōngjiāochē wǔ fēnzhōng jiù dào. Wǒ měi tiān dōu zǒulù shàngxué. Jīntiān wǒ qǐchuáng wǎn le, shì zuò gōngjiāochē qù de.',
         '今天他多长时间就到学校了？', 'Jīntiān tā duō cháng shíjiān jiù dào xuéxiào le?', [('五分钟', 'wǔ fēnzhōng'), ('二十分钟', 'èrshí fēnzhōng'), ('二十五分钟', 'èrshíwǔ fēnzhōng')], 'Өнөөдөр автобусаар явсан, автобусаар 5 минут.'),
        ('小明、小张和小李每天早上一起跑步。小明跑得比小张快，但是没有小李快。小张说，明年他要跑得比他们都快。', 'Xiǎo Míng, Xiǎo Zhāng hé Xiǎo Lǐ měi tiān zǎoshang yìqǐ pǎobù. Xiǎo Míng pǎo de bǐ Xiǎo Zhāng kuài, dànshì méiyǒu Xiǎo Lǐ kuài. Xiǎo Zhāng shuō, míngnián tā yào pǎo de bǐ tāmen dōu kuài.',
         '现在谁跑得最快？', 'Xiànzài shéi pǎo de zuì kuài?', [('小李', 'Xiǎo Lǐ'), ('小明', 'Xiǎo Míng'), ('小张', 'Xiǎo Zhāng')], 'Сяо Мин Сяо Жанаас хурдан, гэхдээ Сяо Ли шиг хурдан биш.'),
        ('昨天是晴天，今天阴了，还很冷。妈妈说明天可能下雪，让我多穿衣服。我听了很高兴，因为下了雪就可以和同学在外面玩了。', 'Zuótiān shì qíngtiān, jīntiān yīn le, hái hěn lěng. Māma shuō míngtiān kěnéng xià xuě, ràng wǒ duō chuān yīfu. Wǒ tīng le hěn gāoxìng, yīnwèi xià le xuě jiù kěyǐ hé tóngxué zài wàimiàn wán le.',
         '他希望明天天气怎么样？', 'Tā xīwàng míngtiān tiānqì zěnmeyàng?', [('下雪', 'xià xuě'), ('晴天', 'qíngtiān'), ('阴天', 'yīntiān')], 'Цас орвол гадаа тоглоно гэж баярласан.'),
        ('今天是奶奶七十岁的生日。爸爸送了她一件红色的衣服，妈妈做了一桌子菜，我画了一只鸟送给她。奶奶说，她最喜欢小孩儿自己做的东西。', 'Jīntiān shì nǎinai qīshí suì de shēngrì. Bàba sòng le tā yí jiàn hóngsè de yīfu, māma zuò le yì zhuōzi cài, wǒ huà le yì zhī niǎo sòng gěi tā. Nǎinai shuō, tā zuì xǐhuan xiǎoháir zìjǐ zuò de dōngxi.',
         '奶奶最喜欢什么？', 'Nǎinai zuì xǐhuan shénme?', [('那只鸟', 'nà zhī niǎo'), ('那件衣服', 'nà jiàn yīfu'), ('那些菜', 'nàxiē cài')], 'Хүүхдийн өөрөө хийсэн зүйл гэдэг нь ач хүүхдийн зурсан шувуу.'),
        ('我到书店门口的时候是八点四十。书店九点开门，所以我去旁边的咖啡店坐了一会儿。我没喝咖啡，要了一杯红茶。', 'Wǒ dào shūdiàn ménkǒu de shíhou shì bā diǎn sìshí. Shūdiàn jiǔ diǎn kāimén, suǒyǐ wǒ qù pángbiān de kāfēidiàn zuò le yíhuìr. Wǒ méi hē kāfēi, yào le yì bēi hóngchá.',
         '他为什么去咖啡店？', 'Tā wèi shénme qù kāfēidiàn?', [('书店还没开门', 'shūdiàn hái méi kāimén'), ('他想喝咖啡', 'tā xiǎng hē kāfēi'), ('书店的书太贵', 'shūdiàn de shū tài guì')], '8:40-д ирсэн, номын дэлгүүр 9 цагт онгойдог тул хүлээсэн.'),
    ],
}
