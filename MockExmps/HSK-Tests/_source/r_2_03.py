"""HSK 2 阅读 Test 03 (Claude Code, Fable 5.2, 2026-12-02). Format: AUTHORING.md. The right answer is always first."""

TEST = {
    'skill': 'reading', 'level': 2, 'number': 3,
    'summary': 'Шалгалт, худалдан авалт, хоолны газар, сонирхол',
    'R1': {
        'items': [
            ('他正在考试，还有十分钟时间就到了。', 'Tā zhèngzài kǎoshì, hái yǒu shí fēnzhōng shíjiān jiù dào le.', ('exam', 'A student writing a test at a desk under a clock'), 'Шалгалт өгч байна.'),
            ('她在商场买了很多东西，两只手都拿不下了。', 'Tā zài shāngchǎng mǎi le hěn duō dōngxi, liǎng zhī shǒu dōu ná bu xià le.', ('shopping_bags', 'A person carrying shopping bags'), 'Их юм худалдаж авсан.'),
            ('我想买这条鱼，晚上做给孩子吃。', 'Wǒ xiǎng mǎi zhè tiáo yú, wǎnshang zuò gěi háizi chī.', ('fish', 'A fish'), 'Загас авах гэж байна.'),
            ('他很会画画，是跟爷爷学的。', 'Tā hěn huì huà huà, shì gēn yéye xué de.', ('painting', 'A person painting a picture'), 'Зураг сайн зурдаг.'),
            ('他个子很高，从小就爱打篮球。', 'Tā gèzi hěn gāo, cóngxiǎo jiù ài dǎ lánqiú.', ('basketball', 'A boy playing basketball'), 'Багаасаа сагсан бөмбөг тоглох дуртай.'),
        ],
        'spare': ('schoolbag', 'A schoolbag'),
    },
    'R2': {
        'items': [
            ('老师说得太快了，我没听（　）。', 'Lǎoshī shuō de tài kuài le, wǒ méi tīng (  ).', ('懂', 'dǒng'), '没听懂 «сонсоод ойлгосонгүй».'),
            ('这（　）裤子有点儿长，有小一点儿的吗？', 'Zhè (  ) kùzi yǒudiǎnr cháng, yǒu xiǎo yìdiǎnr de ma?', ('条', 'tiáo'), 'Өмдний тооллын үг: 条.'),
            ('我们班小红的汉字写得（　）好看。', 'Wǒmen bān Xiǎo Hóng de Hànzì xiě de (  ) hǎokàn.', ('最', 'zuì'), 'Ангидаа хамгийн гоё: 最好看.'),
            ('对不起，我（　）了你的名字，你姓什么？', 'Duìbuqǐ, wǒ (  ) le nǐ de míngzi, nǐ xìng shénme?', ('忘', 'wàng'), 'Нэрийг дахин асууж байгаа тул мартсан: 忘了.'),
            ('周六你想跟我们（　）去游泳吗？', 'Zhōuliù nǐ xiǎng gēn wǒmen (  ) qù yóuyǒng ma?', ('一起', 'yìqǐ'), '跟…一起 «…-тай хамт».'),
        ],
        'spare': ('机场', 'jīchǎng'),
    },
    'R3a': {
        'items': [
            ('这次考试你考得怎么样？', 'Zhè cì kǎoshì nǐ kǎo de zěnmeyàng?', ('不太好，有两个题不会做。', 'Bú tài hǎo, yǒu liǎng ge tí bú huì zuò.'), 'Шалгалт ямар болсныг асуусан.'),
            ('两位想吃什么？', 'Liǎng wèi xiǎng chī shénme?', ('一条鱼，一个菜，再要两杯绿茶。', 'Yì tiáo yú, yí ge cài, zài yào liǎng bēi lǜchá.'), 'Хоолны захиалга асуусан.'),
            ('这个包多少钱？', 'Zhège bāo duōshao qián?', ('三百二，今天买可以便宜二十。', 'Sānbǎi èr, jīntiān mǎi kěyǐ piányi èrshí.'), 'Үнийг асуусан.'),
            ('你有什么爱好？', 'Nǐ yǒu shénme àihào?', ('我喜欢踢足球，每个周日都去踢。', 'Wǒ xǐhuan tī zúqiú, měi ge zhōurì dōu qù tī.'), 'Сонирхлыг асуусан: хөл бөмбөг.'),
            ('你在网上看什么呢？', 'Nǐ zài wǎngshàng kàn shénme ne?', ('看看有没有便宜的机票。', 'Kànkan yǒu méiyǒu piányi de jīpiào.'), 'Интернэтээс юу харж байгааг асуусан.'),
        ],
        'spare': ('我每天七点半到教室。', 'Wǒ měi tiān qī diǎn bàn dào jiàoshì.'),
    },
    'R3b': {
        'items': [
            ('这家饭馆的菜好吃，也不贵。', 'Zhè jiā fànguǎn de cài hǎochī, yě bú guì.', ('所以每天来吃饭的人都很多。', 'Suǒyǐ měi tiān lái chīfàn de rén dōu hěn duō.'), 'Амттай, хямд тул хүн ихтэй.'),
            ('我的笔坏了。', 'Wǒ de bǐ huài le.', ('你那儿有没有多的？', 'Nǐ nàr yǒu méiyǒu duō de?'), 'Үзэг эвдэрсэн тул илүү үзэг асуусан.'),
            ('妹妹的房间里都是她自己画的画。', 'Mèimei de fángjiān li dōu shì tā zìjǐ huà de huà.', ('有花，有鸟，还有我们一家人。', 'Yǒu huā, yǒu niǎo, hái yǒu wǒmen yì jiā rén.'), 'Зурган дээр юу байгааг үргэлжлүүлсэн.'),
            ('这些题我都做完了。', 'Zhèxiē tí wǒ dōu zuòwán le.', ('但是不知道做得对不对。', 'Dànshì bù zhīdào zuò de duì bu duì.'), 'Бүгдийг хийсэн ч зөв эсэхийг мэдэхгүй.'),
            ('我想给爸爸买一个手表。', 'Wǒ xiǎng gěi bàba mǎi yí ge shǒubiǎo.', ('但是商场里的都太贵了。', 'Dànshì shāngchǎng li de dōu tài guì le.'), 'Цаг авах гэсэн боловч үнэтэй.'),
        ],
        'spare': ('他已经在门口等了半天了。', 'Tā yǐjīng zài ménkǒu děng le bàntiān le.'),
    },
    'R4': [
        ('我们班有四十个学生。这次汉语考试，一半的人考了九十多分，有两个人没考到六十分。老师说，下次考试前大家要多准备。', 'Wǒmen bān yǒu sìshí ge xuésheng. Zhè cì Hànyǔ kǎoshì, yíbàn de rén kǎo le jiǔshí duō fēn, yǒu liǎng ge rén méi kǎodào liùshí fēn. Lǎoshī shuō, xià cì kǎoshì qián dàjiā yào duō zhǔnbèi.',
         '多少人考了九十多分？', 'Duōshao rén kǎo le jiǔshí duō fēn?', [('二十个', 'èrshí ge'), ('四十个', 'sìshí ge'), ('两个', 'liǎng ge')], '40 сурагчийн тал нь: 20.'),
        ('这件红色的衣服三百块，那件白色的比它便宜五十块。我觉得红色的好看，但是我包里就有二百六十块钱。所以我买了白色的。', 'Zhè jiàn hóngsè de yīfu sānbǎi kuài, nà jiàn báisè de bǐ tā piányi wǔshí kuài. Wǒ juéde hóngsè de hǎokàn, dànshì wǒ bāo li jiù yǒu èrbǎi liùshí kuài qián. Suǒyǐ wǒ mǎi le báisè de.',
         '他为什么没买红色的？', 'Tā wèi shénme méi mǎi hóngsè de?', [('他的钱太少', 'tā de qián tài shǎo'), ('他不喜欢红色', 'tā bù xǐhuan hóngsè'), ('白色的好看', 'báisè de hǎokàn')], 'Улаан нь 300, түүнд 260 юань л байсан.'),
        ('我们三个人去饭馆吃饭，点了一条鱼和两个菜。鱼太好吃了，很快就吃完了，我们就再要了一条。那天我们吃得很高兴。', 'Wǒmen sān ge rén qù fànguǎn chīfàn, diǎn le yì tiáo yú hé liǎng ge cài. Yú tài hǎochī le, hěn kuài jiù chīwán le, wǒmen jiù zài yào le yì tiáo. Nà tiān wǒmen chī de hěn gāoxìng.',
         '他们要了几条鱼？', 'Tāmen yào le jǐ tiáo yú?', [('两条', 'liǎng tiáo'), ('一条', 'yì tiáo'), ('三条', 'sān tiáo')], 'Эхлээд нэг, дараа нь дахин нэг: хоёр загас.'),
        ('小红的爱好很多。星期一、三、五下课后她去学跳舞，星期二和星期四学画画，周六上午去游泳。星期天她什么课都没有，可以睡到中午。', "Xiǎo Hóng de àihào hěn duō. Xīngqīyī, sān, wǔ xiàkè hòu tā qù xué tiàowǔ, xīngqī'èr hé xīngqīsì xué huà huà, zhōuliù shàngwǔ qù yóuyǒng. Xīngqītiān tā shénme kè dōu méiyǒu, kěyǐ shuì dào zhōngwǔ.",
         '小红哪天可以很晚起床？', 'Xiǎo Hóng nǎ tiān kěyǐ hěn wǎn qǐchuáng?', [('星期天', 'xīngqītiān'), ('周六', 'zhōuliù'), ('星期五', 'xīngqīwǔ')], 'Ням гарагт хичээлгүй, үд хүртэл унтаж болно.'),
        ('去年爷爷还不会上网，是我教他的。现在他每天在网上看电影，还在网上买东西。奶奶说，爷爷看手机的时间比睡觉的时间还长。', 'Qùnián yéye hái bú huì shàngwǎng, shì wǒ jiāo tā de. Xiànzài tā měi tiān zài wǎngshàng kàn diànyǐng, hái zài wǎngshàng mǎi dōngxi. Nǎinai shuō, yéye kàn shǒujī de shíjiān bǐ shuìjiào de shíjiān hái cháng.',
         '奶奶觉得爷爷怎么样？', 'Nǎinai juéde yéye zěnmeyàng?', [('上网时间太长', 'shàngwǎng shíjiān tài cháng'), ('还不会上网', 'hái bú huì shàngwǎng'), ('不喜欢看手机', 'bù xǐhuan kàn shǒujī')], '«Унтахаасаа ч удаан утас хардаг» гэдэг нь интернэтэд хэт удаан суудаг гэсэн үг.'),
    ],
}
