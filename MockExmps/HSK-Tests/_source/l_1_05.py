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
        ('医生说我女儿生病了，要在家休息两天。', "Yīshēng shuō wǒ nǚ'ér shēngbìng le, yào zài jiā xiūxi liǎng tiān.", [('生病', 'shēngbìng'), ('看病', 'kànbìng'), ('上班', 'shàngbān')], '«Өвдсөн» гэж хэлсэн: 生病.'),
        ('我喜欢听中文歌，也喜欢看中国电影。', 'Wǒ xǐhuan tīng Zhōngwén gē, yě xǐhuan kàn Zhōngguó diànyǐng.', [('电影', 'diànyǐng'), ('电视', 'diànshì'), ('电脑', 'diànnǎo')], 'Хятад кино үзэх дуртай гэсэн: 电影.'),
        ('我朋友四月十号来北京。', 'Wǒ péngyou sì yuè shí hào lái Běijīng.', [('四月', 'sì yuè'), ('十月', 'shí yuè'), ('一月', 'yī yuè')], 'Дөрөвдүгээр сарын 10-нд ирнэ: 四月 (sì yuè).'),
        ('我弟弟会说汉语，不会写汉字。', 'Wǒ dìdi huì shuō Hànyǔ, bú huì xiě Hànzì.', [('弟弟', 'dìdi'), ('哥哥', 'gēge'), ('姐姐', 'jiějie')], '«Миний дүү» гэж хэлсэн: 弟弟.'),
        ('这本书很好看，我读了三天。', 'Zhè běn shū hěn hǎokàn, wǒ dú le sān tiān.', [('三天', 'sān tiān'), ('三年', 'sān nián'), ('十天', 'shí tiān')], 'Гурван өдөр уншсан: 三天.'),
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
        ([('男', '你星期天做什么？', 'Nǐ xīngqītiān zuò shénme?'), ('女', '上午在家学习，下午和朋友去买东西，晚上回家看电视。', 'Shàngwǔ zài jiā xuéxí, xiàwǔ hé péngyou qù mǎi dōngxi, wǎnshang huí jiā kàn diànshì.')], ('女的星期天下午做什么？', 'Nǚ de xīngqītiān xiàwǔ zuò shénme?'),
         [('买东西', 'mǎi dōngxi'), ('看电视', 'kàn diànshì'), ('学习', 'xuéxí')], 'Үдээс хойш найзтайгаа дэлгүүр хэснэ.'),
        ([('女', '医生怎么说？', 'Yīshēng zěnme shuō?'), ('男', '医生说我没有病，是睡觉太少了，要早一点儿睡。', 'Yīshēng shuō wǒ méiyǒu bìng, shì shuìjiào tài shǎo le, yào zǎo yìdiǎnr shuì.')], ('医生要男的做什么？', 'Yīshēng yào nán de zuò shénme?'),
         [('早睡觉', 'zǎo shuìjiào'), ('多吃饭', 'duō chīfàn'), ('不上班', 'bú shàngbān')], 'Нойр дутуу тул эрт унт гэж эмч хэлсэн.'),
        ([('男', '你哥哥也是学生吗？', 'Nǐ gēge yě shì xuésheng ma?'), ('女', '不是，他去年还是大学生，今年是中学老师了。', 'Bú shì, tā qùnián hái shì dàxuéshēng, jīnnián shì zhōngxué lǎoshī le.')], ('女的哥哥现在做什么？', 'Nǚ de gēge xiànzài zuò shénme?'),
         [('老师', 'lǎoshī'), ('大学生', 'dàxuéshēng'), ('中学生', 'zhōngxuéshēng')], 'Өнгөрсөн жил оюутан байсан, энэ жил дунд сургуулийн багш болсон.'),
        ([('女', '你儿子几岁了？', 'Nǐ érzi jǐ suì le?'), ('男', '他去年六岁，今年上小学了。', 'Tā qùnián liù suì, jīnnián shàng xiǎoxué le.')], ('男的儿子今年几岁？', 'Nán de érzi jīnnián jǐ suì?'),
         [('七岁', 'qī suì'), ('六岁', 'liù suì'), ('八岁', 'bā suì')], 'Өнгөрсөн жил зургаатай байсан тул энэ жил долоотой.'),
        ([('男', '小李，这是你的书吗？', 'Xiǎo Lǐ, zhè shì nǐ de shū ma?'), ('女', '不是我的，是小王的，我的书在家里。', 'Bú shì wǒ de, shì Xiǎo Wáng de, wǒ de shū zài jiā li.')], ('这本书是谁的？', 'Zhè běn shū shì shéi de?'),
         [('小王的', 'Xiǎo Wáng de'), ('小李的', 'Xiǎo Lǐ de'), ('老师的', 'lǎoshī de')], 'Ном нь Сяо Лигийнх биш, Сяо Вангийнх.'),
    ],
}
