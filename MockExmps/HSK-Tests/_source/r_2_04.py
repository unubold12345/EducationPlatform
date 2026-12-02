"""HSK 2 阅读 Test 04 (Claude Code, Fable 5.2, 2026-12-02). Format: AUTHORING.md. The right answer is always first."""

TEST = {
    'skill': 'reading', 'level': 2, 'number': 4,
    'names': ['小黑'],
    'summary': 'Тээвэр, огноо, тэжээвэр амьтан, зочид буудал',
    'R1': {
        'items': [
            ('他在车站等公交车，已经等了十分钟了。', 'Tā zài chēzhàn děng gōngjiāochē, yǐjīng děng le shí fēnzhōng le.', ('bus_stop', 'Three people waiting at a bus stop'), 'Буудал дээр автобус хүлээж байна.'),
            ('这个手表是爷爷给我的，已经二十多年了。', 'Zhège shǒubiǎo shì yéye gěi wǒ de, yǐjīng èrshí duō nián le.', ('watch', 'A wristwatch'), 'Бугуйн цагны тухай.'),
            ('票已经买好了，电影七点开始。', 'Piào yǐjīng mǎihǎo le, diànyǐng qī diǎn kāishǐ.', ('tickets', 'A person buying a ticket at a window'), 'Тасалбар авсан.'),
            ('它每天都在门口等我回家。', 'Tā měi tiān dōu zài ménkǒu děng wǒ huí jiā.', ('dog', 'A dog'), '它 гэдэг нь амьтан: үүдэнд хүлээдэг нохой.'),
            ('吃完晚饭，他喜欢一个人在外面走一走。', 'Chīwán wǎnfàn, tā xǐhuan yí ge rén zài wàimiàn zǒu yi zǒu.', ('walking', 'A person walking outside'), 'Оройн хоолны дараа гадаа алхдаг.'),
        ],
        'spare': ('bread', 'Bread'),
    },
    'R2': {
        'items': [
            ('出了地铁站（　）右走，就能看见那个商场。', 'Chū le dìtiězhàn (  ) yòu zǒu, jiù néng kànjiàn nàge shāngchǎng.', ('往', 'wǎng'), '往右走 «баруун тийш явах».'),
            ('我七点（　）到公司了，那时候一个人也没有。', 'Wǒ qī diǎn (  ) dào gōngsī le, nà shíhou yí ge rén yě méiyǒu.', ('就', 'jiù'), '七点就到了 «долоон цагт аль хэдийн ирсэн» — эрт гэдгийг 就 илтгэнэ.'),
            ('明天我要去机场（　）朋友，不能和你们一起吃饭了。', 'Míngtiān wǒ yào qù jīchǎng (  ) péngyou, bù néng hé nǐmen yìqǐ chīfàn le.', ('送', 'sòng'), '送朋友 «найзаа үдэх».'),
            ('这个电影我看（　）两次了。', 'Zhège diànyǐng wǒ kàn (  ) liǎng cì le.', ('过', 'guo'), '看过 «үзэж байсан» — туршлагыг 过 илтгэнэ.'),
            ('我（　）明年能去中国学习汉语。', 'Wǒ (  ) míngnián néng qù Zhōngguó xuéxí Hànyǔ.', ('希望', 'xīwàng'), 'Хүслээ хэлж байна: 希望 «найдаж байна».'),
        ],
        'spare': ('眼睛', 'yǎnjing'),
    },
    'R3a': {
        'items': [
            ('从酒店去机场，路上要多长时间？', 'Cóng jiǔdiàn qù jīchǎng, lùshang yào duō cháng shíjiān?', ('打车四十分钟，坐地铁要一个小时。', 'Dǎchē sìshí fēnzhōng, zuò dìtiě yào yí ge xiǎoshí.'), 'Хэр удаан явахыг асуусан.'),
            ('今天几号了？', 'Jīntiān jǐ hào le?', ('二十八号，快要过年了。', 'Èrshíbā hào, kuàiyào guònián le.'), 'Өдрийг асуусан.'),
            ('你家的狗叫什么名字？', 'Nǐ jiā de gǒu jiào shénme míngzi?', ('叫小黑，因为它是黑色的。', 'Jiào Xiǎo Hēi, yīnwèi tā shì hēisè de.'), 'Нохойн нэрийг асуусан.'),
            ('请问，你们酒店还有房间吗？', 'Qǐngwèn, nǐmen jiǔdiàn hái yǒu fángjiān ma?', ('有，您要住几天？', 'Yǒu, nín yào zhù jǐ tiān?'), 'Өрөө байгаа эсэхийг асуусан.'),
            ('你怎么来得这么晚？', 'Nǐ zěnme lái de zhème wǎn?', ('路上车太多了，公交车开得很慢。', 'Lùshang chē tài duō le, gōngjiāochē kāi de hěn màn.'), 'Яагаад хоцорсныг асуусан: замын түгжрэл.'),
        ],
        'spare': ('我在门口等你，你快一点儿下来。', 'Wǒ zài ménkǒu děng nǐ, nǐ kuài yìdiǎnr xiàlai.'),
    },
    'R3b': {
        'items': [
            ('我的手表慢了五分钟。', 'Wǒ de shǒubiǎo màn le wǔ fēnzhōng.', ('所以我到车站的时候，车已经开走了。', 'Suǒyǐ wǒ dào chēzhàn de shíhou, chē yǐjīng kāizǒu le.'), 'Цаг хоцорч явсан тул автобуснаас хоцорсон.'),
            ('小猫病了，这两天什么都不吃。', 'Xiǎo māo bìng le, zhè liǎng tiān shénme dōu bù chī.', ('我准备下午送它去看医生。', 'Wǒ zhǔnbèi xiàwǔ sòng tā qù kàn yīshēng.'), '它 нь муурыг заана: эмчид үзүүлнэ.'),
            ('他去年就出国了。', 'Tā qùnián jiù chūguó le.', ('我们已经一年多没见面了。', 'Wǒmen yǐjīng yì nián duō méi jiànmiàn le.'), 'Өнгөрсөн жил гадаад явсан тул жил гаруй уулзаагүй.'),
            ('这家酒店离机场很近。', 'Zhè jiā jiǔdiàn lí jīchǎng hěn jìn.', ('明天早上我们可以多睡一会儿。', 'Míngtiān zǎoshang wǒmen kěyǐ duō shuì yíhuìr.'), 'Нисэх буудал ойрхон тул өглөө удаан унтаж болно.'),
            ('坐地铁的人太多了。', 'Zuò dìtiě de rén tài duō le.', ('来了三次车，我都没上去。', 'Lái le sān cì chē, wǒ dōu méi shàngqu.'), 'Хүн их тул гурван галт тэргэнд сууж чадаагүй.'),
        ],
        'spare': ('那你帮我问问他吧。', 'Nà nǐ bāng wǒ wènwen tā ba.'),
    },
    'R4': [
        ('从小张家到公司，坐公交车要五十分钟，坐地铁三十分钟，开车二十分钟就到了。但是早上路上车多，开车可能要一个多小时。小张不想太早起床。', 'Cóng Xiǎo Zhāng jiā dào gōngsī, zuò gōngjiāochē yào wǔshí fēnzhōng, zuò dìtiě sānshí fēnzhōng, kāichē èrshí fēnzhōng jiù dào le. Dànshì zǎoshang lùshang chē duō, kāichē kěnéng yào yí ge duō xiǎoshí. Xiǎo Zhāng bù xiǎng tài zǎo qǐchuáng.',
         '早上小张怎么去公司最快？', 'Zǎoshang Xiǎo Zhāng zěnme qù gōngsī zuì kuài?', [('坐地铁', 'zuò dìtiě'), ('开车', 'kāichē'), ('坐公交车', 'zuò gōngjiāochē')], 'Өглөө машинаар цаг гаруй, автобусаар 50, метрогоор 30 минут.'),
        ('今天是五月六号，星期三。这个星期六是我妻子的生日，我已经给她买好了手表。下个星期三我要出国，十天后回来。', 'Jīntiān shì wǔ yuè liù hào, xīngqīsān. Zhège xīngqīliù shì wǒ qīzi de shēngrì, wǒ yǐjīng gěi tā mǎihǎo le shǒubiǎo. Xià ge xīngqīsān wǒ yào chūguó, shí tiān hòu huílai.',
         '他妻子的生日是几号？', 'Tā qīzi de shēngrì shì jǐ hào?', [('五月九号', 'wǔ yuè jiǔ hào'), ('五月六号', 'wǔ yuè liù hào'), ('五月十三号', 'wǔ yuè shísān hào')], 'Лхагва 6-ны өдөр бол бямба нь 9-ний өдөр.'),
        ('我家有一只猫和一只狗。猫今年三岁了。狗是去年来我家的，那时候它还不到一岁。吃饭的时候，狗都要等猫吃完再吃。', 'Wǒ jiā yǒu yì zhī māo hé yì zhī gǒu. Māo jīnnián sān suì le. Gǒu shì qùnián lái wǒ jiā de, nà shíhou tā hái bú dào yí suì. Chīfàn de shíhou, gǒu dōu yào děng māo chīwán zài chī.',
         '这只狗现在可能多大？', 'Zhè zhī gǒu xiànzài kěnéng duō dà?', [('一岁多', 'yí suì duō'), ('三岁', 'sān suì'), ('四岁', 'sì suì')], 'Өнгөрсөн жил нэг нас хүрээгүй байсан тул одоо нэг гаруй настай.'),
        ('这家酒店的房间三百元一天。现在住三天，酒店就再送一天。我们要在这儿住四天。', 'Zhè jiā jiǔdiàn de fángjiān sānbǎi yuán yì tiān. Xiànzài zhù sān tiān, jiǔdiàn jiù zài sòng yì tiān. Wǒmen yào zài zhèr zhù sì tiān.',
         '他们要给酒店多少钱？', 'Tāmen yào gěi jiǔdiàn duōshao qián?', [('九百元', 'jiǔbǎi yuán'), ('一千二百元', 'yìqiān èrbǎi yuán'), ('三百元', 'sānbǎi yuán')], 'Гурван өдрийн төлбөр төлөхөд дөрөв дэх өдөр үнэгүй: 300 × 3 = 900.'),
        ('老李每天坐七点十分的公交车上班。今天他出门晚了，到车站的时候，那班车正好开走。十五分钟后，下一班车来了，他坐上了车。', 'Lǎo Lǐ měi tiān zuò qī diǎn shí fēn de gōngjiāochē shàngbān. Jīntiān tā chūmén wǎn le, dào chēzhàn de shíhou, nà bān chē zhènghǎo kāizǒu. Shíwǔ fēnzhōng hòu, xià yì bān chē lái le, tā zuòshàng le chē.',
         '老李今天坐的车是几点的？', 'Lǎo Lǐ jīntiān zuò de chē shì jǐ diǎn de?', [('七点二十五', 'qī diǎn èrshíwǔ'), ('七点十分', 'qī diǎn shí fēn'), ('七点十五', 'qī diǎn shíwǔ')], '7:10-ын автобус явснаас 15 минутын дараа дараагийнх нь ирсэн: 7:25.'),
    ],
}
