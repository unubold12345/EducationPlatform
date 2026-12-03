"""HSK 1 听力 Test 02 (Claude Code, Fable 5.2, 2026-12-02). Format: AUTHORING.md. The right answer is always first."""

TEST = {
    'skill': 'listening', 'level': 1, 'number': 2,
    'summary': 'Гэр бүл, сургууль, огноо, цаг, гэрийн амьтан',
    'L1': [
        ('看电视', 'kàn diànshì', [('home_tv', 'A person watching television at home'), ('cinema', 'Two people watching a film in a cinema'), ('computer', 'A desktop computer')], '看电视 нь «зурагт үзэх»; кино театр бол 电影院.'),
        ('火车', 'huǒchē', [('train', 'A train on a track'), ('plane', 'A passenger plane in the sky'), ('bus', 'A bus')], '火车 нь галт тэрэг; онгоц бол 飞机.'),
        ('鸡蛋', 'jīdàn', [('eggs', 'Two eggs on a plate'), ('apple', 'An apple'), ('bread', 'A loaf of bread')], '鸡蛋 нь өндөг.'),
        ('写字', 'xiě zì', [('writing', 'A person writing at a desk'), ('reading', 'A person reading a book'), ('painting', 'A woman painting at an easel')], '写字 нь «үсэг бичих»; ном унших бол 看书.'),
        ('下雪', 'xià xuě', [('snow', 'A snowman on a snowy day'), ('rain', 'A person with an umbrella in the rain'), ('cloudy', 'Dark clouds over houses')], '下雪 нь «цас орох»; бороо бол 下雨.'),
    ],
    'L2': [
        ('你姐姐今年多大？', 'Nǐ jiějie jīnnián duō dà?', [('二十四岁', 'èrshísì suì'), ('二十四号', 'èrshísì hào'), ('两点四十', 'liǎng diǎn sìshí')], 'Нас асуусан тул 岁 зөв; 号 нь өдөр, 两点四十 нь цаг.'),
        ('你们什么时候去饭店？', 'Nǐmen shénme shíhou qù fàndiàn?', [('星期天中午', 'xīngqītiān zhōngwǔ'), ('学校前边', 'xuéxiào qiánbian'), ('吃饺子', 'chī jiǎozi')], '什么时候 нь «хэзээ»: ням гарагийн үд.'),
        ('这本书是在哪儿买的？', 'Zhè běn shū shì zài nǎr mǎi de?', [('在书店买的', 'zài shūdiàn mǎi de'), ('昨天买的', 'zuótiān mǎi de'), ('同学买的', 'tóngxué mǎi de')], '在哪儿 нь «хаанаас»: номын дэлгүүрээс. Бусад нь хэзээ, хэн гэдгийг хэлж байна.'),
        ('你有手机吗？', 'Nǐ yǒu shǒujī ma?', [('有，是爸爸给我买的', 'yǒu, shì bàba gěi wǒ mǎi de'), ('有，他是我爸爸', 'yǒu, tā shì wǒ bàba'), ('没去，我在家', 'méi qù, wǒ zài jiā')], 'Утас байгаа, аав нь авч өгсөн. «Байгаа, тэр миний аав» гэвэл утгагүй.'),
        ('你怎么不穿这件衣服？', 'Nǐ zěnme bù chuān zhè jiàn yīfu?', [('太大了', 'tài dà le'), ('很好看', 'hěn hǎokàn'), ('二百块', 'èrbǎi kuài')], '怎么不 нь «яагаад …гүй вэ»: хэтэрхий том учраас өмсөхгүй.'),
    ],
    'L3': {
        'items': [
            ([('男', '你家有狗吗？', 'Nǐ jiā yǒu gǒu ma?'), ('女', '没有，我家有一只小猫，它很漂亮。', 'Méiyǒu, wǒ jiā yǒu yì zhī xiǎo māo, tā hěn piàoliang.')], ('cat', 'A cat'), 'Нохой байхгүй, нэг муур байгаа гэсэн.'),
            ([('女', '你妈妈呢？', 'Nǐ māma ne?'), ('男', '她在做饭呢，今天我们吃米饭和鸡蛋。', 'Tā zài zuòfàn ne, jīntiān wǒmen chī mǐfàn hé jīdàn.')], ('cooking', 'A person cooking in a kitchen'), 'Ээж нь хоол хийж байна.'),
            ([('男', '桌子上的苹果是谁的？', 'Zhuōzi shang de píngguǒ shì shéi de?'), ('女', '是我买的，你吃一个吧。', 'Shì wǒ mǎi de, nǐ chī yí ge ba.')], ('apple', 'An apple'), 'Ширээн дээрх алимны тухай ярьж байна.'),
            ([('女', '同学们好，现在我们上课。', 'Tóngxuémen hǎo, xiànzài wǒmen shàngkè.'), ('男', '老师好！', 'Lǎoshī hǎo!')], ('classroom', 'A teacher and students in a classroom'), 'Багш хичээлээ эхэлж байна.'),
            ([('女', '这个电视是新买的吗？真大！', 'Zhège diànshì shì xīn mǎi de ma? Zhēn dà!'), ('男', '是，我爸爸昨天买的，他很喜欢看电影。', 'Shì, wǒ bàba zuótiān mǎi de, tā hěn xǐhuan kàn diànyǐng.')], ('tv', 'A television'), 'Шинэ зурагтын тухай ярьж байна.'),
        ],
        'spare': ('mobile', 'A mobile phone'),
    },
    'L4': [
        ([('女', '我有两个姐姐，没有哥哥，也没有弟弟妹妹。', 'Wǒ yǒu liǎng ge jiějie, méiyǒu gēge, yě méiyǒu dìdi mèimei.')], ('她爸爸妈妈有几个孩子？', 'Tā bàba māma yǒu jǐ ge háizi?'),
         [('三个', 'sān ge'), ('两个', 'liǎng ge'), ('一个', 'yí ge')], 'Хоёр эгч, дээр нь өөрөө: гурван хүүхэд.'),
        ([('女', '今天十号，我后天去上海。', 'Jīntiān shí hào, wǒ hòutiān qù Shànghǎi.')], ('她几号去上海？', 'Tā jǐ hào qù Shànghǎi?'),
         [('十二号', "shí'èr hào"), ('十号', 'shí hào'), ('十一号', 'shíyī hào')], 'Өнөөдөр 10-н, нөгөөдөр явна: 12-нд.'),
        ([('男', '我爸爸不在家，他去公司了，我妈妈在家。', 'Wǒ bàba bú zài jiā, tā qù gōngsī le, wǒ māma zài jiā.')], ('他爸爸在哪儿？', 'Tā bàba zài nǎr?'),
         [('公司', 'gōngsī'), ('家里', 'jiā li'), ('学校', 'xuéxiào')], 'Аав нь гэртээ байхгүй, компани руугаа явсан.'),
        ([('女', '我四点下课，下课后要去书店，五点半回家。', 'Wǒ sì diǎn xiàkè, xiàkè hòu yào qù shūdiàn, wǔ diǎn bàn huí jiā.')], ('她几点回家？', 'Tā jǐ diǎn huí jiā?'),
         [('五点半', 'wǔ diǎn bàn'), ('四点', 'sì diǎn'), ('四点半', 'sì diǎn bàn')], 'Хичээл 4 цагт тарна, гэртээ 5:30-д харина.'),
        ([('女', '这个手机很好看，三千块，有点儿贵，我想看看那个小的。', 'Zhège shǒujī hěn hǎokàn, sānqiān kuài, yǒudiǎnr guì, wǒ xiǎng kànkan nàge xiǎo de.')], ('她觉得这个手机怎么样？', 'Tā juéde zhège shǒujī zěnmeyàng?'),
         [('有点儿贵', 'yǒudiǎnr guì'), ('有点儿小', 'yǒudiǎnr xiǎo'), ('不好看', 'bù hǎokàn')], 'Утас гоё боловч жаахан үнэтэй гэсэн.'),
    ],
}
