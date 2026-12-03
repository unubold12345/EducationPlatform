"""HSK 2 阅读 Test 05 (Claude Code, Fable 5.2, 2026-12-02). Format: AUTHORING.md. The right answer is always first."""

TEST = {
    'skill': 'reading', 'level': 2, 'number': 5,
    'summary': 'Орон сууц, хэл сурах, хувцас ба өнгө, шинэ жил, утас',
    'R1': {
        'items': [
            ('这条裤子是妈妈上个星期给我买的。', 'Zhè tiáo kùzi shì māma shàng ge xīngqī gěi wǒ mǎi de.', ('trousers', 'A pair of trousers'), 'Ээжийн авч өгсөн өмдний тухай.'),
            ('这些花是丈夫送给她的。', 'Zhèxiē huā shì zhàngfu sòng gěi tā de.', ('flowers', 'Flowers'), 'Нөхрийн өгсөн цэцэг.'),
            ('他每天晚上都在网上学习汉语。', 'Tā měi tiān wǎnshang dōu zài wǎngshàng xuéxí Hànyǔ.', ('computer', 'A computer'), 'Интернэтээр суралцахад компьютер хэрэглэнэ.'),
            ('听了这件事，她高兴地笑了。', 'Tīng le zhè jiàn shì, tā gāoxìng de xiào le.', ('laughing', 'Two people laughing'), 'Баярлаж инээсэн.'),
            ('他正在给家里打电话，说过年不回去了。', 'Tā zhèngzài gěi jiā li dǎ diànhuà, shuō guònián bù huíqu le.', ('phone_call', 'A person talking on the phone'), 'Гэр рүүгээ утсаар ярьж байна.'),
        ],
        'spare': ('cooking', 'A person cooking'),
    },
    'R2': {
        'items': [
            ('房间的门开（　）呢，但是里面没有人。', 'Fángjiān de mén kāi (  ) ne, dànshì lǐmiàn méiyǒu rén.', ('着', 'zhe'), '开着 «онгорхой байна» — төлөвийг 着 илтгэнэ.'),
            ('今天（　）昨天冷多了，你多穿一点儿衣服。', 'Jīntiān (  ) zuótiān lěng duō le, nǐ duō chuān yìdiǎnr yīfu.', ('比', 'bǐ'), 'Харьцуулах бүтэц: 今天比昨天冷.'),
            ('她的汉语说（　）真不错。', 'Tā de Hànyǔ shuō (  ) zhēn búcuò.', ('得', 'de'), 'Үйлийн үнэлгээг 得 холбоно: 说得不错.'),
            ('（　）下雨，所以我们没去踢球。', '(  ) xià yǔ, suǒyǐ wǒmen méi qù tī qiú.', ('因为', 'yīnwèi'), '因为…所以… «… учраас».'),
            ('你（　）说话了，孩子们正在睡觉。', 'Nǐ (  ) shuōhuà le, háizimen zhèngzài shuìjiào.', ('别', 'bié'), '别…了 «битгий … ».'),
        ],
        'spare': ('从', 'cóng'),
    },
    'R3a': {
        'items': [
            ('你住在几楼？', 'Nǐ zhù zài jǐ lóu?', ('六楼，左边那个门就是我家。', 'Liù lóu, zuǒbian nàge mén jiù shì wǒ jiā.'), 'Хэдэн давхарт амьдардгийг асуусан.'),
            ('这个词是什么意思？', 'Zhège cí shì shénme yìsi?', ('我也不懂，我们去问问老师吧。', 'Wǒ yě bù dǒng, wǒmen qù wènwen lǎoshī ba.'), 'Үгийн утгыг асуусан: би ч мэдэхгүй.'),
            ('快要过年了，你买票了吗？', 'Kuàiyào guònián le, nǐ mǎi piào le ma?', ('买好了，是下星期二的火车票。', "Mǎihǎo le, shì xià xīngqī'èr de huǒchēpiào."), 'Тийз авсан эсэхийг асуусан.'),
            ('昨天晚上你的电话怎么打不进去？', 'Zuótiān wǎnshang nǐ de diànhuà zěnme dǎ bu jìnqù?', ('我的手机坏了，今天下午去买新的。', 'Wǒ de shǒujī huài le, jīntiān xiàwǔ qù mǎi xīn de.'), 'Утас яагаад холбогдоогүйг асуусан: эвдэрсэн.'),
            ('你觉得我穿哪件好看？', 'Nǐ juéde wǒ chuān nǎ jiàn hǎokàn?', ('黑色的吧，红色那件有点儿大。', 'Hēisè de ba, hóngsè nà jiàn yǒudiǎnr dà.'), 'Аль хувцас зохихыг асуусан.'),
        ],
        'spare': ('他教了二十多年书了。', 'Tā jiāo le èrshí duō nián shū le.'),
    },
    'R3b': {
        'items': [
            ('我们楼下新开了一家药店。', 'Wǒmen lóu xià xīn kāi le yì jiā yàodiàn.', ('现在走两分钟就能买到药了。', 'Xiànzài zǒu liǎng fēnzhōng jiù néng mǎidào yào le.'), 'Эмийн сан нээгдсэн тул эм авахад ойрхон болсон.'),
            ('我学了半年汉语了。', 'Wǒ xué le bàn nián Hànyǔ le.', ('能听懂一些，但是还不太会说。', 'Néng tīngdǒng yìxiē, dànshì hái bú tài huì shuō.'), 'Хагас жил сурсны үр дүнг үргэлжлүүлсэн.'),
            ('妹妹最喜欢绿色。', 'Mèimei zuì xǐhuan lǜsè.', ('她的书包、笔和本子都是这个颜色的。', 'Tā de shūbāo, bǐ hé běnzi dōu shì zhège yánsè de.'), '«Энэ өнгө» нь ногоон өнгийг заана.'),
            ('过年那几天商场里人非常多。', 'Guònián nà jǐ tiān shāngchǎng li rén fēicháng duō.', ('大家都忙着给家人买新衣服。', 'Dàjiā dōu máng zhe gěi jiārén mǎi xīn yīfu.'), 'Шинэ жилээр бүгд шинэ хувцас авдаг тул хүн их.'),
            ('王老师的课很有意思。', 'Wáng lǎoshī de kè hěn yǒu yìsi.', ('所以来听课的学生一年比一年多。', 'Suǒyǐ lái tīng kè de xuésheng yì nián bǐ yì nián duō.'), 'Хичээл сонирхолтой тул сурагч олширсон.'),
        ],
        'spare': ('她准备明天坐飞机回来。', 'Tā zhǔnbèi míngtiān zuò fēijī huílai.'),
    },
    'R4': [
        ('我住在五楼。小王住在我上面那一楼，老李家比小王家还高一楼。我们三个人经常一起下楼跑步。', 'Wǒ zhù zài wǔ lóu. Xiǎo Wáng zhù zài wǒ shàngmiàn nà yì lóu, Lǎo Lǐ jiā bǐ Xiǎo Wáng jiā hái gāo yì lóu. Wǒmen sān ge rén jīngcháng yìqǐ xià lóu pǎobù.',
         '老李住在几楼？', 'Lǎo Lǐ zhù zài jǐ lóu?', [('七楼', 'qī lóu'), ('六楼', 'liù lóu'), ('五楼', 'wǔ lóu')], 'Би 5, Сяо Ван 6, Лао Ли түүнээс нэг давхар дээр: 7.'),
        ('我们班有三个老师。张老师教读和写，一个星期四次课；李老师教听和说，一个星期三次；王老师教汉字，一个星期就一次。我最喜欢上汉字课，但是太少了。', 'Wǒmen bān yǒu sān ge lǎoshī. Zhāng lǎoshī jiāo dú hé xiě, yí ge xīngqī sì cì kè; Lǐ lǎoshī jiāo tīng hé shuō, yí ge xīngqī sān cì; Wáng lǎoshī jiāo Hànzì, yí ge xīngqī jiù yí cì. Wǒ zuì xǐhuan shàng Hànzì kè, dànshì tài shǎo le.',
         '他最喜欢谁的课？', 'Tā zuì xǐhuan shéi de kè?', [('王老师的', 'Wáng lǎoshī de'), ('张老师的', 'Zhāng lǎoshī de'), ('李老师的', 'Lǐ lǎoshī de')], 'Ханзны хичээлд хамгийн дуртай, ханзыг Ван багш заадаг.'),
        ('姐姐给我买了一条黑色的裤子，我穿有点儿长。她说那家商场还有白色的和绿色的，都比黑色的小一点儿。我不喜欢白色，所以让姐姐明天再去一次。', 'Jiějie gěi wǒ mǎi le yì tiáo hēisè de kùzi, wǒ chuān yǒudiǎnr cháng. Tā shuō nà jiā shāngchǎng hái yǒu báisè de hé lǜsè de, dōu bǐ hēisè de xiǎo yìdiǎnr. Wǒ bù xǐhuan báisè, suǒyǐ ràng jiějie míngtiān zài qù yí cì.',
         '姐姐明天可能买什么颜色的裤子？', 'Jiějie míngtiān kěnéng mǎi shénme yánsè de kùzi?', [('绿色', 'lǜsè'), ('白色', 'báisè'), ('黑色', 'hēisè')], 'Хар нь урт, цагаанд дургүй тул ногооныг авна.'),
        ('今年过年，哥哥一家从上海回来了，姐姐因为工作忙没能回来。那天晚上，爸爸、妈妈、哥哥、哥哥的妻子、他们的儿子和我一起吃饺子。饺子是妈妈做的，非常好吃。', 'Jīnnián guònián, gēge yì jiā cóng Shànghǎi huílai le, jiějie yīnwèi gōngzuò máng méi néng huílai. Nà tiān wǎnshang, bàba, māma, gēge, gēge de qīzi, tāmen de érzi hé wǒ yìqǐ chī jiǎozi. Jiǎozi shì māma zuò de, fēicháng hǎochī.',
         '那天晚上几个人一起吃饺子？', 'Nà tiān wǎnshang jǐ ge rén yìqǐ chī jiǎozi?', [('六个', 'liù ge'), ('五个', 'wǔ ge'), ('七个', 'qī ge')], 'Аав, ээж, ах, бэр, тэдний хүү, би: зургаа; эгч ирээгүй.'),
        ('我的手机是三年前买的，现在很慢，有时还打不开。我想买个新的，但是妻子说太贵了，让我再等等。昨天儿子玩我的手机，玩坏了。妻子笑着说，这次可以买了。', 'Wǒ de shǒujī shì sān nián qián mǎi de, xiànzài hěn màn, yǒushí hái dǎ bu kāi. Wǒ xiǎng mǎi ge xīn de, dànshì qīzi shuō tài guì le, ràng wǒ zài děngdeng. Zuótiān érzi wán wǒ de shǒujī, wánhuài le. Qīzi xiào zhe shuō, zhè cì kěyǐ mǎi le.',
         '妻子现在觉得怎么样？', 'Qīzi xiànzài juéde zěnmeyàng?', [('可以买新手机了', 'kěyǐ mǎi xīn shǒujī le'), ('新手机太贵了', 'xīn shǒujī tài guì le'), ('儿子不能玩手机', 'érzi bù néng wán shǒujī')], 'Утас эвдэрсэн тул эхнэр нь одоо шинийг авч болно гэсэн.'),
    ],
}
