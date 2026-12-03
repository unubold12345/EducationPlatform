"""HSK 1 阅读 Test 04 (Claude Code, Fable 5.2, 2026-12-02). Format: AUTHORING.md. The right answer is always first."""

TEST = {
    'skill': 'reading', 'level': 1, 'number': 4,
    'summary': 'Эрүүл мэнд, ажил, гэр, утасны яриа',
    'R1': {
        'items': [
            ('她是医生，在这家医院工作了六年。', 'Tā shì yīshēng, zài zhè jiā yīyuàn gōngzuò le liù nián.', ('doctor', 'A doctor'), 'Эмч хүний тухай.'),
            ('中午我吃了面条儿，很好吃。', 'Zhōngwǔ wǒ chī le miàntiáor, hěn hǎochī.', ('noodles', 'A bowl of noodles'), 'Үдэд гоймон идсэн.'),
            ('我们坐出租车去吧，十分钟能到。', 'Wǒmen zuò chūzūchē qù ba, shí fēnzhōng néng dào.', ('taxi', 'A taxi'), 'Таксигаар явъя гэсэн.'),
            ('他正在写汉字，写了很多。', 'Tā zhèngzài xiě Hànzì, xiě le hěn duō.', ('writing', 'A person writing'), 'Ханз бичиж байна.'),
            ('这是我家的猫，它很爱睡觉。', 'Zhè shì wǒ jiā de māo, tā hěn ài shuìjiào.', ('cat', 'A cat'), 'Гэрийн муурын тухай.'),
        ],
        'spare': ('chair', 'A chair'),
    },
    'R2': {
        'items': [
            ('你哥哥现在做什么工作？', 'Nǐ gēge xiànzài zuò shénme gōngzuò?', ('他是开出租车的。', 'Tā shì kāi chūzūchē de.'), 'Ажлыг асуусан: таксины жолооч.'),
            ('你们家有几口人？', 'Nǐmen jiā yǒu jǐ kǒu rén?', ('五口，我有两个妹妹。', 'Wǔ kǒu, wǒ yǒu liǎng ge mèimei.'), 'Ам бүлийн тоог асуусан: тав.'),
            ('谢谢你来医院看我。', 'Xièxie nǐ lái yīyuàn kàn wǒ.', ('不客气，你多休息。', 'Bú kèqi, nǐ duō xiūxi.'), 'Талархахад «зүгээр» гэж хариулна.'),
            ('明天你能来我家吗？', 'Míngtiān nǐ néng lái wǒ jiā ma?', ('能，我下午去。', 'Néng, wǒ xiàwǔ qù.'), '能 гэж асуухад 能 гэж хариулна.'),
            ('那个小朋友是谁？', 'Nàge xiǎopéngyǒu shì shéi?', ('是我姐姐的儿子。', 'Shì wǒ jiějie de érzi.'), 'Хэн болохыг асуусан: эгчийн хүү.'),
        ],
        'spare': ('我在看书呢。', 'Wǒ zài kàn shū ne.'),
    },
    'R3': {
        'items': [
            ('我（　）这个电影很好看，你呢？', 'Wǒ (  ) zhège diànyǐng hěn hǎokàn, nǐ ne?', ('觉得', 'juéde'), 'Санал хэлж байна: 觉得 «гэж бодож байна».'),
            ('昨天我买了一（　）衣服，很漂亮。', 'Zuótiān wǒ mǎi le yí (  ) yīfu, hěn piàoliang.', ('件', 'jiàn'), 'Хувцасны тооллын үг: 件.'),
            ('妈妈六点下班，六点半（　）家。', 'Māma liù diǎn xiàbān, liù diǎn bàn (  ) jiā.', ('回', 'huí'), '回家 «гэртээ харих».'),
            ('桌子上有（　）水果，你吃吧。', 'Zhuōzi shang yǒu (  ) shuǐguǒ, nǐ chī ba.', ('一些', 'yìxiē'), '一些水果 «хэдэн жимс».'),
            ('昨天（　）我十一点睡觉，今天起床很晚。', 'Zuótiān (  ) wǒ shíyī diǎn shuìjiào, jīntiān qǐchuáng hěn wǎn.', ('晚上', 'wǎnshang'), '11 цагт унтсан үе: 晚上 «орой».'),
        ],
        'spare': ('高兴', 'gāoxìng'),
    },
    'R4': [
        ('小红病了，医生说她要在家休息三天。今天星期二，是她休息的第一天。', "Xiǎo Hóng bìng le, yīshēng shuō tā yào zài jiā xiūxi sān tiān. Jīntiān xīngqī'èr, shì tā xiūxi de dì yī tiān.",
         '小红星期几能去上学？', 'Xiǎo Hóng xīngqī jǐ néng qù shàngxué?', [('星期五', 'xīngqīwǔ'), ('星期四', 'xīngqīsì'), ('星期二', "xīngqī'èr")], 'Мягмар, лхагва, пүрэвт амарна; баасанд сургуульдаа явна.'),
        ('我们公司有三十个人，男的少，女的多。男的有十二个。', "Wǒmen gōngsī yǒu sānshí ge rén, nán de shǎo, nǚ de duō. Nán de yǒu shí'èr ge.",
         '公司里女的有多少个？', 'Gōngsī li nǚ de yǒu duōshao ge?', [('十八个', 'shíbā ge'), ('十二个', "shí'èr ge"), ('三十个', 'sānshí ge')], '30 − 12 = 18 эмэгтэй.'),
        ('喂，小明，我是妈妈。我今天晚上八点下班，你和爸爸吃饭吧，不要给我做了。', 'Wèi, Xiǎo Míng, wǒ shì māma. Wǒ jīntiān wǎnshang bā diǎn xiàbān, nǐ hé bàba chīfàn ba, búyào gěi wǒ zuò le.',
         '今天晚上谁和小明吃饭？', 'Jīntiān wǎnshang shéi hé Xiǎo Míng chīfàn?', [('爸爸', 'bàba'), ('妈妈', 'māma'), ('爸爸和妈妈', 'bàba hé māma')], 'Ээж нь оройтож тарах тул Сяо Мин аавтайгаа хооллоно.'),
        ('这个房间里的椅子能坐四个人。今天来了六个人，有的人没有椅子坐。', 'Zhège fángjiān li de yǐzi néng zuò sì ge rén. Jīntiān lái le liù ge rén, yǒude rén méiyǒu yǐzi zuò.',
         '几个人没有椅子坐？', 'Jǐ ge rén méiyǒu yǐzi zuò?', [('两个', 'liǎng ge'), ('四个', 'sì ge'), ('六个', 'liù ge')], '6 хүн, 4 сандал: хоёр хүнд сандал байхгүй.'),
        ('小张今天没吃早饭，也没吃午饭，下午三点在公司吃了一些面包。晚上回家，他吃了很多米饭。', 'Xiǎo Zhāng jīntiān méi chī zǎofàn, yě méi chī wǔfàn, xiàwǔ sān diǎn zài gōngsī chī le yìxiē miànbāo. Wǎnshang huí jiā, tā chī le hěn duō mǐfàn.',
         '小张今天中午吃了什么？', 'Xiǎo Zhāng jīntiān zhōngwǔ chī le shénme?', [('什么都没吃', 'shénme dōu méi chī'), ('面包', 'miànbāo'), ('米饭', 'mǐfàn')], 'Үдийн хоол идээгүй; талхыг 3 цагт, будааг орой идсэн.'),
    ],
}
