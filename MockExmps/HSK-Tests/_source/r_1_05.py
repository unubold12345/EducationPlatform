"""HSK 1 阅读 Test 05 (Claude Code, Fable 5.2, 2026-12-02). Format: AUTHORING.md. The right answer is always first."""

TEST = {
    'skill': 'reading', 'level': 1, 'number': 5,
    'summary': 'Аялал, хятад хэл сурах, тэжээвэр амьтан, өдрийн хуваарь',
    'R1': {
        'items': [
            ('今天是星期日，他十点起床。', 'Jīntiān shì xīngqīrì, tā shí diǎn qǐchuáng.', ('getting_up', 'A person getting out of bed'), 'Орноосоо босож байна.'),
            ('我们坐火车去上海，要坐五个小时。', 'Wǒmen zuò huǒchē qù Shànghǎi, yào zuò wǔ ge xiǎoshí.', ('train', 'A train'), 'Галт тэргээр Шанхай явна.'),
            ('这家商店的东西很便宜。', 'Zhè jiā shāngdiàn de dōngxi hěn piányi.', ('shop', 'A shop'), 'Дэлгүүрийн тухай.'),
            ('姐姐正在给朋友打电话。', 'Jiějie zhèngzài gěi péngyou dǎ diànhuà.', ('phone_call', 'A person talking on the phone'), 'Утсаар ярьж байна.'),
            ('我想喝水，请给我一杯。', 'Wǒ xiǎng hē shuǐ, qǐng gěi wǒ yì bēi.', ('water', 'A glass of water'), 'Нэг аяга ус хүссэн.'),
        ],
        'spare': ('eggs', 'Eggs'),
    },
    'R2': {
        'items': [
            ('你来中国几年了？', 'Nǐ lái Zhōngguó jǐ nián le?', ('两年多了。', 'Liǎng nián duō le.'), 'Хэдэн жил болсныг асуусан.'),
            ('这是你的狗吗？', 'Zhè shì nǐ de gǒu ma?', ('不是，是我朋友的。', 'Bú shì, shì wǒ péngyou de.'), 'Хэний нохой болохыг асуусан: найзынх.'),
            ('你怎么不去上课？', 'Nǐ zěnme bú qù shàngkè?', ('我生病了，要去医院。', 'Wǒ shēngbìng le, yào qù yīyuàn.'), 'Яагаад хичээлд явахгүйг асуусан: өвдсөн.'),
            ('北京明天天气怎么样？', 'Běijīng míngtiān tiānqì zěnmeyàng?', ('很冷，会下雪。', 'Hěn lěng, huì xià xuě.'), 'Цаг агаарыг асуусан.'),
            ('这些汉字你都认识吗？', 'Zhèxiē Hànzì nǐ dōu rènshi ma?', ('有的认识，有的不认识。', 'Yǒude rènshi, yǒude bú rènshi.'), 'Ханз таних эсэхийг асуусан: заримыг нь танина.'),
        ],
        'spare': ('好的，我去买。', 'Hǎo de, wǒ qù mǎi.'),
    },
    'R3': {
        'items': [
            ('我们家的人（　）爱吃饺子。', 'Wǒmen jiā de rén (  ) ài chī jiǎozi.', ('都', 'dōu'), 'Гэрийнхэн бүгд: 都.'),
            ('你写的这个字不（　），请再写一个。', 'Nǐ xiě de zhège zì bú (  ), qǐng zài xiě yí ge.', ('对', 'duì'), 'Дахин бичүүлж байгаа тул буруу: 不对.'),
            ('我今天六点（　），七点去上班。', 'Wǒ jīntiān liù diǎn (  ), qī diǎn qù shàngbān.', ('起床', 'qǐchuáng'), 'Ажилд явахын өмнө 6 цагт боссон: 起床.'),
            ('这个（　）真漂亮，是在哪儿买的？', 'Zhège (  ) zhēn piàoliang, shì zài nǎr mǎi de?', ('杯子', 'bēizi'), 'Худалдаж авсан гоё эд зүйл: 杯子 «аяга».'),
            ('对不起，我明天不（　）去你家了。', 'Duìbuqǐ, wǒ míngtiān bù (  ) qù nǐ jiā le.', ('能', 'néng'), '不能去 «очиж чадахгүй».'),
        ],
        'spare': ('下雨', 'xià yǔ'),
    },
    'R4': [
        ('小李会说汉语，也能看中国电影。他认识的汉字很少，不能读中文书。', 'Xiǎo Lǐ huì shuō Hànyǔ, yě néng kàn Zhōngguó diànyǐng. Tā rènshi de Hànzì hěn shǎo, bù néng dú Zhōngwén shū.',
         '小李的汉语怎么样？', 'Xiǎo Lǐ de Hànyǔ zěnmeyàng?', [('会说，不太会读', 'huì shuō, bú tài huì dú'), ('会读，不会说', 'huì dú, bú huì shuō'), ('不会说，也不会读', 'bú huì shuō, yě bú huì dú')], 'Ярьж чадна, харин ханз цөөн таньдаг тул ном уншиж чадахгүй.'),
        ('我家的小猫白天睡觉，晚上不睡。我晚上想睡觉的时候，它来找我玩。', 'Wǒ jiā de xiǎo māo báitiān shuìjiào, wǎnshang bú shuì. Wǒ wǎnshang xiǎng shuìjiào de shíhou, tā lái zhǎo wǒ wán.',
         '小猫什么时候睡觉？', 'Xiǎo māo shénme shíhou shuìjiào?', [('白天', 'báitiān'), ('晚上', 'wǎnshang'), ('不睡觉', 'bú shuìjiào')], 'Муур өдөр унтаж, орой унтдаггүй.'),
        ('今天上午我们上了四个小时的课，下午还有两个小时。中午我们休息一个半小时。', 'Jīntiān shàngwǔ wǒmen shàng le sì ge xiǎoshí de kè, xiàwǔ hái yǒu liǎng ge xiǎoshí. Zhōngwǔ wǒmen xiūxi yí ge bàn xiǎoshí.',
         '他们今天上几个小时的课？', 'Tāmen jīntiān shàng jǐ ge xiǎoshí de kè?', [('六个小时', 'liù ge xiǎoshí'), ('四个小时', 'sì ge xiǎoshí'), ('七个半小时', 'qī ge bàn xiǎoshí')], '4 + 2 = 6 цаг; үдийн амралт хичээл биш.'),
        ('去年我和妈妈去了北京，今年我们想去上海。爸爸工作很忙，去年没去，今年他说能去。', 'Qùnián wǒ hé māma qù le Běijīng, jīnnián wǒmen xiǎng qù Shànghǎi. Bàba gōngzuò hěn máng, qùnián méi qù, jīnnián tā shuō néng qù.',
         '今年几个人去上海？', 'Jīnnián jǐ ge rén qù Shànghǎi?', [('三个', 'sān ge'), ('两个', 'liǎng ge'), ('一个', 'yí ge')], 'Энэ жил аав нь ч явна: би, ээж, аав гурав.'),
        ('这本书我是在学校的书店买的，四十块。同学说，外边的书店便宜五块钱。', 'Zhè běn shū wǒ shì zài xuéxiào de shūdiàn mǎi de, sìshí kuài. Tóngxué shuō, wàibian de shūdiàn piányi wǔ kuài qián.',
         '外边的书店这本书卖多少钱？', 'Wàibian de shūdiàn zhè běn shū mài duōshao qián?', [('三十五块', 'sānshíwǔ kuài'), ('四十块', 'sìshí kuài'), ('四十五块', 'sìshíwǔ kuài')], '40 юаниас 5 юаниар хямд: 35 юань.'),
    ],
}
