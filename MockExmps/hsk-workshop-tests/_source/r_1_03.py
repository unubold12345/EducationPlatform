"""HSK 1 阅读 Test 03 (Claude Code, Fable 5.2, 2026-12-02). Format: AUTHORING.md. The right answer is always first."""

TEST = {
    'skill': 'reading', 'level': 1, 'number': 3,
    'summary': 'Худалдан авалт, цаг ба огноо, тээвэр, цаг агаар',
    'R1': {
        'items': [
            ('早上我喝了一杯牛奶，没吃东西。', 'Zǎoshang wǒ hē le yì bēi niúnǎi, méi chī dōngxi.', ('milk', 'A glass of milk'), 'Өглөө сүү уусан.'),
            ('爸爸开车去公司，我坐他的车去学校。', 'Bàba kāichē qù gōngsī, wǒ zuò tā de chē qù xuéxiào.', ('driving', 'A person driving a car'), 'Аав машин барьж байна.'),
            ('她爱唱歌，在家里也唱。', 'Tā ài chàng gē, zài jiā li yě chàng.', ('singing', 'A person singing'), 'Дуулах дуртай.'),
            ('他生病了，现在住在医院里。', 'Tā shēngbìng le, xiànzài zhù zài yīyuàn li.', ('hospital', 'A hospital building'), 'Өвдөөд эмнэлэгт хэвтэж байна.'),
            ('这本书很好看，我想买。', 'Zhè běn shū hěn hǎokàn, wǒ xiǎng mǎi.', ('book', 'A book'), 'Сонирхолтой номын тухай.'),
        ],
        'spare': ('clock', 'A clock'),
    },
    'R2': {
        'items': [
            ('这件衣服怎么样？', 'Zhè jiàn yīfu zěnmeyàng?', ('很漂亮，也不贵。', 'Hěn piàoliang, yě bú guì.'), 'Хувцас ямар байгааг асуусан: гоё, үнэтэй биш.'),
            ('你妹妹会说汉语吗？', 'Nǐ mèimei huì shuō Hànyǔ ma?', ('会一点儿。', 'Huì yìdiǎnr.'), '会 гэж асуухад 会 гэж хариулна.'),
            ('我们哪天去看电影？', 'Wǒmen nǎ tiān qù kàn diànyǐng?', ('明天晚上吧。', 'Míngtiān wǎnshang ba.'), 'Аль өдрийг асуусан: маргааш орой.'),
            ('喂，请问王老师在吗？', 'Wèi, qǐngwèn Wáng lǎoshī zài ma?', ('他不在，去上课了。', 'Tā bú zài, qù shàngkè le.'), 'Утсаар багшийг асуусан: байхгүй, хичээлд явсан.'),
            ('你想吃什么？', 'Nǐ xiǎng chī shénme?', ('我想吃面条儿。', 'Wǒ xiǎng chī miàntiáor.'), 'Юу идэхийг асуусан: гоймон.'),
        ],
        'spare': ('在桌子上。', 'Zài zhuōzi shang.'),
    },
    'R3': {
        'items': [
            ('我女儿今年五（　）了。', "Wǒ nǚ'ér jīnnián wǔ (  ) le.", ('岁', 'suì'), 'Нас хэлж байна: 五岁 «таван настай».'),
            ('（　）坐，你想喝什么？', '(  ) zuò, nǐ xiǎng hē shénme?', ('请', 'qǐng'), '请坐 «сууна уу».'),
            ('这个字（　）读？我不认识。', 'Zhège zì (  ) dú? Wǒ bú rènshi.', ('怎么', 'zěnme'), '怎么读 «яаж уншдаг вэ».'),
            ('我想买一个新（　），在家工作。', 'Wǒ xiǎng mǎi yí ge xīn (  ), zài jiā gōngzuò.', ('电脑', 'diànnǎo'), 'Гэртээ ажиллахын тулд авах зүйл: компьютер.'),
            ('这个星期我很（　），没有时间看电影。', 'Zhège xīngqī wǒ hěn (  ), méiyǒu shíjiān kàn diànyǐng.', ('忙', 'máng'), 'Цаг байхгүй шалтгаан: завгүй, 忙.'),
        ],
        'spare': ('天气', 'tiānqì'),
    },
    'R4': [
        ('电影是晚上七点的。小李六点下班，坐车去电影院要四十分钟。', 'Diànyǐng shì wǎnshang qī diǎn de. Xiǎo Lǐ liù diǎn xiàbān, zuò chē qù diànyǐngyuàn yào sìshí fēnzhōng.',
         '小李几点能到电影院？', 'Xiǎo Lǐ jǐ diǎn néng dào diànyǐngyuàn?', [('六点四十', 'liù diǎn sìshí'), ('七点', 'qī diǎn'), ('六点', 'liù diǎn')], '6 цагт тараад 40 минут явна: 6:40.'),
        ('我有两个姐姐、一个弟弟。一个姐姐是医生，一个姐姐是大学生。我也是大学生，弟弟还在上小学。', 'Wǒ yǒu liǎng ge jiějie, yí ge dìdi. Yí ge jiějie shì yīshēng, yí ge jiějie shì dàxuéshēng. Wǒ yě shì dàxuéshēng, dìdi hái zài shàng xiǎoxué.',
         '他家有几个大学生？', 'Tā jiā yǒu jǐ ge dàxuéshēng?', [('两个', 'liǎng ge'), ('一个', 'yí ge'), ('三个', 'sān ge')], 'Нэг эгч болон өөрөө: хоёр оюутан.'),
        ('妈妈去超市买东西。牛奶太贵了，她没买。苹果和面包都很便宜，她买了苹果，没买面包，家里还有。', 'Māma qù chāoshì mǎi dōngxi. Niúnǎi tài guì le, tā méi mǎi. Píngguǒ hé miànbāo dōu hěn piányi, tā mǎi le píngguǒ, méi mǎi miànbāo, jiā li hái yǒu.',
         '妈妈买了什么？', 'Māma mǎi le shénme?', [('苹果', 'píngguǒ'), ('苹果和面包', 'píngguǒ hé miànbāo'), ('牛奶和苹果', 'niúnǎi hé píngguǒ')], 'Сүү үнэтэй, талх гэртээ байгаа тул зөвхөн алим авсан.'),
        ('今天是八月三十一日，星期五。小李的哥哥明天坐飞机来北京。', 'Jīntiān shì bā yuè sānshíyī rì, xīngqīwǔ. Xiǎo Lǐ de gēge míngtiān zuò fēijī lái Běijīng.',
         '小李的哥哥几月几号来北京？', 'Xiǎo Lǐ de gēge jǐ yuè jǐ hào lái Běijīng?', [('九月一号', 'jiǔ yuè yī hào'), ('八月三十一号', 'bā yuè sānshíyī hào'), ('九月二号', 'jiǔ yuè èr hào')], 'Өнөөдөр 8 сарын 31, маргааш нь 9 сарын 1.'),
        ('北京今天很冷，上海不冷也不热。小张在上海工作，他给住在北京的妈妈打电话，请她多穿衣服。', 'Běijīng jīntiān hěn lěng, Shànghǎi bù lěng yě bú rè. Xiǎo Zhāng zài Shànghǎi gōngzuò, tā gěi zhù zài Běijīng de māma dǎ diànhuà, qǐng tā duō chuān yīfu.',
         '小张的妈妈那儿今天天气怎么样？', 'Xiǎo Zhāng de māma nàr jīntiān tiānqì zěnmeyàng?', [('很冷', 'hěn lěng'), ('很热', 'hěn rè'), ('不冷也不热', 'bù lěng yě bú rè')], 'Ээж нь Бээжинд амьдардаг, Бээжинд өнөөдөр хүйтэн.'),
    ],
}
