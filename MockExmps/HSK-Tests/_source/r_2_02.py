"""HSK 2 阅读 Test 02 (Claude Code, Fable 5.2, 2026-12-02). Format: AUTHORING.md. The right answer is always first."""

TEST = {
    'skill': 'reading', 'level': 2, 'number': 2,
    'summary': 'Эрүүл мэнд, аялал, гэр бүл, ажил',
    'R1': {
        'items': [
            ('医生让我每天吃三次药，吃完饭再吃。', 'Yīshēng ràng wǒ měi tiān chī sān cì yào, chīwán fàn zài chī.', ('medicine', 'Medicine'), 'Өдөрт гурван удаа эм ууна.'),
            ('爷爷奶奶身体都很好，每天一起出去走走。', 'Yéye nǎinai shēntǐ dōu hěn hǎo, měi tiān yìqǐ chūqu zǒuzou.', ('grandparents', 'A grandfather and a grandmother'), 'Өвөө, эмээ хоёрын тухай.'),
            ('妈妈正在洗衣服，没听见电话。', 'Māma zhèngzài xǐ yīfu, méi tīngjiàn diànhuà.', ('washing', 'A woman washing clothes'), 'Хувцас угааж байна.'),
            ('她从小就爱跳舞，现在是跳舞老师。', 'Tā cóngxiǎo jiù ài tiàowǔ, xiànzài shì tiàowǔ lǎoshī.', ('dancing', 'A person dancing'), 'Бүжиглэх дуртай.'),
            ('她拿着包，准备出门去旅游。', 'Tā ná zhe bāo, zhǔnbèi chūmén qù lǚyóu.', ('travel', 'A traveller with a suitcase and a bag'), 'Цүнхээ барьж аялалд гарах гэж байна.'),
        ],
        'spare': ('painting', 'A person painting a picture'),
    },
    'R2': {
        'items': [
            ('我头有点儿（　），想回去休息。', 'Wǒ tóu yǒudiǎnr (  ), xiǎng huíqu xiūxi.', ('疼', 'téng'), '头疼 «толгой өвдөх».'),
            ('医生（　）他多喝水，少喝咖啡。', 'Yīshēng (  ) tā duō hē shuǐ, shǎo hē kāfēi.', ('让', 'ràng'), '让他… «түүнийг … гэж хэлсэн».'),
            ('（　）外面下着雨，但是他还是出去跑步了。', '(  ) wàimiàn xià zhe yǔ, dànshì tā háishi chūqu pǎobù le.', ('虽然', 'suīrán'), '虽然…但是… «хэдийгээр … боловч».'),
            ('北京我去过两（　），非常好玩儿。', 'Běijīng wǒ qù guo liǎng (  ), fēicháng hǎowánr.', ('次', 'cì'), '两次 «хоёр удаа».'),
            ('你能给我们（　）一下你们公司吗？', 'Nǐ néng gěi wǒmen (  ) yíxià nǐmen gōngsī ma?', ('介绍', 'jièshào'), '介绍一下 «танилцуулах».'),
        ],
        'spare': ('门口', 'ménkǒu'),
    },
    'R3a': {
        'items': [
            ('你今天哪儿不舒服？', 'Nǐ jīntiān nǎr bù shūfu?', ('眼睛疼，可能是电脑看得太多了。', 'Yǎnjing téng, kěnéng shì diànnǎo kàn de tài duō le.'), 'Хаана нь өвдөж байгааг асуусан: нүд.'),
            ('机票买好了吗？', 'Jīpiào mǎihǎo le ma?', ('买了，是明天上午十点的。', 'Mǎi le, shì míngtiān shàngwǔ shí diǎn de.'), 'Тийз авсан эсэхийг асуусан.'),
            ('你丈夫是做什么的？', 'Nǐ zhàngfu shì zuò shénme de?', ('他在一家外国公司上班。', 'Tā zài yì jiā wàiguó gōngsī shàngbān.'), 'Нөхрийн ажлыг асуусан.'),
            ('这个药怎么吃？', 'Zhège yào zěnme chī?', ('一天两次，饭后吃。', 'Yì tiān liǎng cì, fàn hòu chī.'), 'Эмийг яаж уухыг асуусан.'),
            ('你们是怎么认识的？', 'Nǐmen shì zěnme rènshi de?', ('我们从小就是同学。', 'Wǒmen cóngxiǎo jiù shì tóngxué.'), 'Яаж танилцсаныг асуусан: багаасаа ангийнхан.'),
        ],
        'spare': ('他比我大两岁。', 'Tā bǐ wǒ dà liǎng suì.'),
    },
    'R3b': {
        'items': [
            ('我女儿下个月就要上小学了。', "Wǒ nǚ'ér xià ge yuè jiù yào shàng xiǎoxué le.", ('我已经给她买好了新书包。', 'Wǒ yǐjīng gěi tā mǎihǎo le xīn shūbāo.'), 'Сургуульд орох охиндоо цүнх авсан.'),
            ('老王今天没来上班。', 'Lǎo Wáng jīntiān méi lái shàngbān.', ('他妻子打电话说他病了。', 'Tā qīzi dǎ diànhuà shuō tā bìng le.'), 'Ажилд ирээгүй шалтгаан: өвдсөн.'),
            ('这次旅游我们玩得很高兴。', 'Zhè cì lǚyóu wǒmen wán de hěn gāoxìng.', ('但是每天要走很多路，有点儿累。', 'Dànshì měi tiān yào zǒu hěn duō lù, yǒudiǎnr lèi.'), 'Хөгжилтэй байсан ч их алхаж ядарсан.'),
            ('别让孩子看太长时间的电视。', 'Bié ràng háizi kàn tài cháng shíjiān de diànshì.', ('那样对眼睛不好。', 'Nàyàng duì yǎnjing bù hǎo.'), 'Зурагт удаан үзэх нь нүдэнд муу.'),
            ('我哥哥在机场工作。', 'Wǒ gēge zài jīchǎng gōngzuò.', ('他每天都能看见很多飞机。', 'Tā měi tiān dōu néng kànjiàn hěn duō fēijī.'), 'Нисэх буудалд ажилладаг тул онгоц их хардаг.'),
        ],
        'spare': ('那家饭馆的鱼做得最好吃。', 'Nà jiā fànguǎn de yú zuò de zuì hǎochī.'),
    },
    'R4': [
        ('小李这几天身体不舒服，头疼，也不想吃东西。医生说他没什么大病，就是睡得太少了。医生没给他药，让他每天晚上十点前上床睡觉。', 'Xiǎo Lǐ zhè jǐ tiān shēntǐ bù shūfu, tóu téng, yě bù xiǎng chī dōngxi. Yīshēng shuō tā méi shénme dà bìng, jiù shì shuì de tài shǎo le. Yīshēng méi gěi tā yào, ràng tā měi tiān wǎnshang shí diǎn qián shàng chuáng shuìjiào.',
         '小李为什么不舒服？', 'Xiǎo Lǐ wèi shénme bù shūfu?', [('休息得不好', 'xiūxi de bù hǎo'), ('吃得太少', 'chī de tài shǎo'), ('吃错了药', 'chīcuò le yào')], 'Эмч «хэт бага унтсан» гэсэн, өөрөөр хэлбэл сайн амраагүй.'),
        ('我们一家四口坐火车去上海旅游：我和丈夫，还有两个孩子。大人的票一百八十元，小孩儿的票便宜一半。我们上午九点出门。', 'Wǒmen yì jiā sì kǒu zuò huǒchē qù Shànghǎi lǚyóu: wǒ hé zhàngfu, hái yǒu liǎng ge háizi. Dàren de piào yìbǎi bāshí yuán, xiǎoháir de piào piányi yíbàn. Wǒmen shàngwǔ jiǔ diǎn chūmén.',
         '他们买票要多少钱？', 'Tāmen mǎi piào yào duōshao qián?', [('五百四十元', 'wǔbǎi sìshí yuán'), ('七百二十元', 'qībǎi èrshí yuán'), ('三百六十元', 'sānbǎi liùshí yuán')], '180 × 2 + 90 × 2 = 540 юань.'),
        ('我有一个哥哥和一个妹妹。哥哥比我大五岁，妹妹比我小两岁。妹妹今年二十岁了，正在读大学。', 'Wǒ yǒu yí ge gēge hé yí ge mèimei. Gēge bǐ wǒ dà wǔ suì, mèimei bǐ wǒ xiǎo liǎng suì. Mèimei jīnnián èrshí suì le, zhèngzài dú dàxué.',
         '哥哥今年多大？', 'Gēge jīnnián duō dà?', [('二十七岁', 'èrshíqī suì'), ('二十五岁', 'èrshíwǔ suì'), ('二十二岁', "èrshí'èr suì")], 'Дүү 20, би 22, ах надаас 5 ах: 27.'),
        ('小王在商场卖手表。星期一到星期五来买东西的人不多，他不太忙。周六和周日人多，他要从早上九点工作到晚上九点。所以他每个星期一休息一天。', 'Xiǎo Wáng zài shāngchǎng mài shǒubiǎo. Xīngqīyī dào xīngqīwǔ lái mǎi dōngxi de rén bù duō, tā bú tài máng. Zhōuliù hé zhōurì rén duō, tā yào cóng zǎoshang jiǔ diǎn gōngzuò dào wǎnshang jiǔ diǎn. Suǒyǐ tā měi ge xīngqīyī xiūxi yì tiān.',
         '小王一个星期工作几天？', 'Xiǎo Wáng yí ge xīngqī gōngzuò jǐ tiān?', [('六天', 'liù tiān'), ('五天', 'wǔ tiān'), ('七天', 'qī tiān')], 'Зөвхөн даваа гарагт нэг өдөр амардаг: 7 − 1 = 6.'),
        ('爷爷今年七十多岁了，眼睛不太好，但是他很爱读书。他让我每天晚上给他读半个小时。有时我还没读完，他就睡着了。', 'Yéye jīnnián qīshí duō suì le, yǎnjing bú tài hǎo, dànshì tā hěn ài dúshū. Tā ràng wǒ měi tiān wǎnshang gěi tā dú bàn ge xiǎoshí. Yǒushí wǒ hái méi dúwán, tā jiù shuìzháo le.',
         '爷爷为什么让别人给他读书？', 'Yéye wèi shénme ràng biéren gěi tā dúshū?', [('他眼睛不好', 'tā yǎnjing bù hǎo'), ('他不认识字', 'tā bú rènshi zì'), ('他想早一点儿睡觉', 'tā xiǎng zǎo yìdiǎnr shuìjiào')], 'Ном унших дуртай ч нүд нь муу тул уншуулдаг.'),
    ],
}
