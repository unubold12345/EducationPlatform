"""HSK 1 听力 Test 05 (Claude Code, Fable 5.2, 2026-12-02). Format: AUTHORING.md. The right answer is always first."""

TEST = {
    'skill': 'listening', 'level': 1, 'number': 5,
    'summary': 'Эрүүл мэнд, сонирхол, найз нөхөд, огноо',
    'L1': [
        ('牛奶', 'niúnǎi', [('milk', 'A glass of milk'), ('water', 'A glass of water'), ('tea', 'A cup of tea')], '牛奶 нь сүү.'),
        ('学校', 'xuéxiào', [('school_scene', 'A school building'), ('hospital', 'A hospital building'), ('restaurant', 'A restaurant building')], '学校 нь сургууль; эмнэлэг бол 医院.'),
        ('看病', 'kànbìng', [('doctor_scene', 'A doctor examining a patient'), ('classroom', 'A teacher and students in a classroom'), ('restaurant_scene', 'People eating at a table in a restaurant')], '看病 нь «эмчид үзүүлэх».'),
        ('小猫', 'xiǎo māo', [('cat', 'A cat'), ('dog', 'A dog'), ('bird', 'A bird on a branch')], '猫 нь муур; нохой бол 狗.'),
        ('水果', 'shuǐguǒ', [('fruit', 'A bowl of fruit'), ('vegetables', 'A basket of vegetables'), ('eggs', 'Two eggs on a plate')], '水果 нь жимс; ногоо бол 菜.'),
    ],
    'L2': [
        ('医生，我女儿怎么样了？', "Yīshēng, wǒ nǚ'ér zěnmeyàng le?", [('没事，休息两天吧', 'méi shì, xiūxi liǎng tiān ba'), ('没关系，不客气', 'méi guānxi, bú kèqi'), ('没有，我不认识', 'méiyǒu, wǒ bú rènshi')], 'Охины биеийн байдлыг асуусан: зүгээр, хоёр хоног амраарай.'),
        ('你喜欢听中文歌吗？', 'Nǐ xǐhuan tīng Zhōngwén gē ma?', [('喜欢，很好听', 'xǐhuan, hěn hǎotīng'), ('会，我学了两年', 'huì, wǒ xué le liǎng nián'), ('是，我是中国人', 'shì, wǒ shì Zhōngguó rén')], '喜欢…吗 гэсэн асуултад 喜欢-аар хариулна: дуртай, сонсоход сайхан.'),
        ('你朋友哪天来北京？', 'Nǐ péngyou nǎ tiān lái Běijīng?', [('星期四', 'xīngqīsì'), ('坐飞机', 'zuò fēijī'), ('两个朋友', 'liǎng ge péngyou')], '哪天 нь «аль өдөр»: пүрэв гарагт.'),
        ('你弟弟会写汉字吗？', 'Nǐ dìdi huì xiě Hànzì ma?', [('会写一些', 'huì xiě yìxiē'), ('写了一天', 'xiě le yì tiān'), ('是他写的', 'shì tā xiě de')], '会…吗 гэсэн асуултад 会-аар хариулна: хэдэн ханз бичиж чадна.'),
        ('这本书你读了几天？', 'Zhè běn shū nǐ dú le jǐ tiān?', [('三天', 'sān tiān'), ('三本', 'sān běn'), ('三点', 'sān diǎn')], '几天 нь «хэдэн өдөр»: гурван өдөр.'),
    ],
    'L3': {
        'items': [
            ([('男', '这个歌真好听，是谁唱的？', 'Zhège gē zhēn hǎotīng, shì shéi chàng de?'), ('女', '是我姐姐，她很爱唱歌。', 'Shì wǒ jiějie, tā hěn ài chàng gē.')], ('singing', 'A woman singing into a microphone'), 'Эгч нь дуулах дуртай.'),
            ([('女', '你的狗在做什么？', 'Nǐ de gǒu zài zuò shénme?'), ('男', '它在外边玩呢，它不喜欢在家里。', 'Tā zài wàibian wán ne, tā bù xǐhuan zài jiā li.')], ('dog', 'A dog'), 'Нохойныхоо тухай ярьж байна.'),
            ([('男', '你怎么还不起床？', 'Nǐ zěnme hái bù qǐchuáng?'), ('女', '我病了，今天不想吃饭，也不想去学校。', 'Wǒ bìng le, jīntiān bù xiǎng chīfàn, yě bù xiǎng qù xuéxiào.')], ('sick', 'A sick person lying in bed'), 'Өвдсөн тул орноосоо босоогүй.'),
            ([('女', '你在电脑上看什么呢？', 'Nǐ zài diànnǎo shang kàn shénme ne?'), ('男', '我在学习汉语，这里有很多汉字。', 'Wǒ zài xuéxí Hànyǔ, zhèlǐ yǒu hěn duō Hànzì.')], ('computer', 'A desktop computer'), 'Компьютер дээр хятад хэл сурч байна.'),
            ([('男', '早饭你想吃什么？', 'Zǎofàn nǐ xiǎng chī shénme?'), ('女', '我吃面包，再喝一杯牛奶。', 'Wǒ chī miànbāo, zài hē yì bēi niúnǎi.')], ('bread', 'A loaf of bread'), 'Өглөөний цайндаа талх иднэ.'),
        ],
        'spare': ('rice', 'A bowl of rice'),
    },
    'L4': [
        ([('女', '星期天上午我在家学习，下午和朋友去买东西，晚上回家看电视。', 'Xīngqītiān shàngwǔ wǒ zài jiā xuéxí, xiàwǔ hé péngyou qù mǎi dōngxi, wǎnshang huí jiā kàn diànshì.')], ('她星期天下午做什么？', 'Tā xīngqītiān xiàwǔ zuò shénme?'),
         [('买东西', 'mǎi dōngxi'), ('看电视', 'kàn diànshì'), ('学习', 'xuéxí')], 'Үдээс хойш найзтайгаа дэлгүүр хэснэ.'),
        ([('男', '医生说我没有病，是睡觉太少了，要早一点儿睡。', 'Yīshēng shuō wǒ méiyǒu bìng, shì shuìjiào tài shǎo le, yào zǎo yìdiǎnr shuì.')], ('医生要他做什么？', 'Yīshēng yào tā zuò shénme?'),
         [('早睡觉', 'zǎo shuìjiào'), ('多吃饭', 'duō chīfàn'), ('不上班', 'bú shàngbān')], 'Нойр дутуу тул эрт унт гэж эмч хэлсэн.'),
        ([('女', '我哥哥去年还是大学生，今年是中学老师了。', 'Wǒ gēge qùnián hái shì dàxuéshēng, jīnnián shì zhōngxué lǎoshī le.')], ('她哥哥现在做什么？', 'Tā gēge xiànzài zuò shénme?'),
         [('老师', 'lǎoshī'), ('大学生', 'dàxuéshēng'), ('中学生', 'zhōngxuéshēng')], 'Өнгөрсөн жил оюутан байсан, энэ жил дунд сургуулийн багш болсон.'),
        ([('男', '我儿子去年六岁，今年上小学了。', 'Wǒ érzi qùnián liù suì, jīnnián shàng xiǎoxué le.')], ('他儿子今年几岁？', 'Tā érzi jīnnián jǐ suì?'),
         [('七岁', 'qī suì'), ('六岁', 'liù suì'), ('八岁', 'bā suì')], 'Өнгөрсөн жил зургаатай байсан тул энэ жил долоотой.'),
        ([('女', '桌子上的书不是我的，也不是小李的，是小王的。', 'Zhuōzi shang de shū bú shì wǒ de, yě bú shì Xiǎo Lǐ de, shì Xiǎo Wáng de.')], ('桌子上的书是谁的？', 'Zhuōzi shang de shū shì shéi de?'),
         [('小王的', 'Xiǎo Wáng de'), ('小李的', 'Xiǎo Lǐ de'), ('她的', 'tā de')], 'Миний ч биш, Сяо Лигийнх ч биш: Сяо Вангийнх.'),
    ],
}
