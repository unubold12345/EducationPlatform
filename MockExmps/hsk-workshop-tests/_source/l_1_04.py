"""HSK 1 听力 Test 04 (Claude Code, Fable 5.2, 2026-12-02). Format: AUTHORING.md. The right answer is always first."""

TEST = {
    'skill': 'listening', 'level': 1, 'number': 4,
    'summary': 'Ажил, тээвэр, өдрийн дэглэм, утасны яриа',
    'L1': [
        ('米饭', 'mǐfàn', [('rice', 'A bowl of rice'), ('noodles', 'A bowl of noodles'), ('bread', 'A loaf of bread')], '米饭 нь будаа; гоймон бол 面条儿.'),
        ('很冷', 'hěn lěng', [('cold', 'A person in a coat and scarf with snowflakes'), ('sun_hot', 'A sunny day with a person fanning himself'), ('rain', 'A person with an umbrella in the rain')], '很冷 нь «их хүйтэн»; халуун бол 热.'),
        ('电脑', 'diànnǎo', [('computer', 'A desktop computer'), ('tv', 'A television'), ('mobile', 'A mobile phone')], '电脑 нь компьютер; зурагт бол 电视.'),
        ('看书', 'kàn shū', [('reading', 'A person reading a book'), ('writing', 'A person writing at a desk'), ('home_tv', 'A person watching television at home')], '看书 нь «ном унших».'),
        ('桌子', 'zhuōzi', [('table', 'A table'), ('chair', 'A chair'), ('door', 'An open door')], '桌子 нь ширээ; сандал бол 椅子.'),
    ],
    'L2': [
        ('你们医院有多少个医生？', 'Nǐmen yīyuàn yǒu duōshao ge yīshēng?', [('四十个', 'sìshí ge'), ('四十块', 'sìshí kuài'), ('四十岁', 'sìshí suì')], 'Эмчийн тоо асуусан тул 个; 块 нь мөнгө, 岁 нь нас.'),
        ('你怎么去上班？', 'Nǐ zěnme qù shàngbān?', [('坐朋友的车', 'zuò péngyou de chē'), ('八点去上班', 'bā diǎn qù shàngbān'), ('在医院', 'zài yīyuàn')], '怎么去 нь «яаж явдаг вэ»: найзынхаа машинд сууж.'),
        ('喂，请问王先生在吗？', 'Wèi, qǐngwèn Wáng xiānsheng zài ma?', [('他去公司了', 'tā qù gōngsī le'), ('他是医生', 'tā shì yīshēng'), ('他很高兴', 'tā hěn gāoxìng')], 'Ван гуай байна уу гэж асуусан: байхгүй, компани руугаа явсан.'),
        ('下班后你想做什么？', 'Xiàbān hòu nǐ xiǎng zuò shénme?', [('回家睡觉', 'huí jiā shuìjiào'), ('六点下班', 'liù diǎn xiàbān'), ('在公司', 'zài gōngsī')], 'Ажил тараад юу хийх вэ гэж асуусан: гэртээ харьж унтана.'),
        ('王先生住哪个房间？', 'Wáng xiānsheng zhù nǎge fángjiān?', [('三零五号', 'sān líng wǔ hào'), ('三月五号', 'sān yuè wǔ hào'), ('三点五分', 'sān diǎn wǔ fēn')], 'Өрөөний дугаар асуусан: 305. 三月五号 нь огноо, 三点五分 нь цаг.'),
    ],
    'L3': {
        'items': [
            ([('女', '你爸爸什么时候到北京？', 'Nǐ bàba shénme shíhou dào Běijīng?'), ('男', '他坐的飞机下午三点到。', 'Tā zuò de fēijī xiàwǔ sān diǎn dào.')], ('plane', 'A passenger plane in the sky'), 'Аав нь онгоцоор ирнэ.'),
            ([('男', '八点了，你怎么还不回家？', 'Bā diǎn le, nǐ zěnme hái bù huí jiā?'), ('女', '我还有很多工作，你们吃饭吧，我在公司吃。', 'Wǒ hái yǒu hěn duō gōngzuò, nǐmen chīfàn ba, wǒ zài gōngsī chī.')], ('office', 'A person working at a computer at night'), 'Ажил ихтэй тул компанидаа байгаа.'),
            ([('女', '你看见我的手机了吗？', 'Nǐ kànjiàn wǒ de shǒujī le ma?'), ('男', '它在桌子上，在那本书的前边。', 'Tā zài zhuōzi shang, zài nà běn shū de qiánbian.')], ('mobile', 'A mobile phone'), 'Гар утсаа хайж байна.'),
            ([('男', '你今天起床真早！', 'Nǐ jīntiān qǐchuáng zhēn zǎo!'), ('女', '对，我上午八点有课。', 'Duì, wǒ shàngwǔ bā diǎn yǒu kè.')], ('getting_up', 'A person getting out of bed in the morning'), 'Өнөөдөр эрт боссон тухай ярьж байна.'),
            ([('男', '这是什么茶？真好喝。', 'Zhè shì shénme chá? Zhēn hǎohē.'), ('女', '是我朋友在中国买的。', 'Shì wǒ péngyou zài Zhōngguó mǎi de.')], ('tea', 'A cup of tea'), 'Цайны тухай ярьж байна.'),
        ],
        'spare': ('train', 'A train on a track'),
    },
    'L4': [
        ([('女', '我不是这个医院的医生，我是来看病的，我哥哥是这儿的医生。', 'Wǒ bú shì zhège yīyuàn de yīshēng, wǒ shì lái kànbìng de, wǒ gēge shì zhèr de yīshēng.')], ('她来医院做什么？', 'Tā lái yīyuàn zuò shénme?'),
         [('看病', 'kànbìng'), ('上班', 'shàngbān'), ('上课', 'shàngkè')], 'Эмч нь ах нь; тэр өөрөө эмчид үзүүлэхээр ирсэн.'),
        ([('女', '我星期一到星期五上班，星期六学汉语，星期天休息。', 'Wǒ xīngqīyī dào xīngqīwǔ shàngbān, xīngqīliù xué Hànyǔ, xīngqītiān xiūxi.')], ('她一个星期工作几天？', 'Tā yí ge xīngqī gōngzuò jǐ tiān?'),
         [('五天', 'wǔ tiān'), ('六天', 'liù tiān'), ('七天', 'qī tiān')], 'Даваагаас баасан хүртэл ажилладаг: таван өдөр.'),
        ([('女', '李老师现在不在，他去上课了，你十一点后再打电话吧。', 'Lǐ lǎoshī xiànzài bú zài, tā qù shàngkè le, nǐ shíyī diǎn hòu zài dǎ diànhuà ba.')], ('李老师现在在做什么？', 'Lǐ lǎoshī xiànzài zài zuò shénme?'),
         [('上课', 'shàngkè'), ('打电话', 'dǎ diànhuà'), ('休息', 'xiūxi')], 'Ли багш хичээл заахаар явсан.'),
        ([('男', '我不是坐出租车来的，我朋友开车去公司，我坐他的车来的。', 'Wǒ bú shì zuò chūzūchē lái de, wǒ péngyou kāichē qù gōngsī, wǒ zuò tā de chē lái de.')], ('他是怎么来的？', 'Tā shì zěnme lái de?'),
         [('坐朋友的车', 'zuò péngyou de chē'), ('坐出租车', 'zuò chūzūchē'), ('坐火车', 'zuò huǒchē')], 'Таксигаар биш, найзынхаа машинд сууж ирсэн.'),
        ([('男', '我们的火车九点二十开，现在还有二十分钟。', 'Wǒmen de huǒchē jiǔ diǎn èrshí kāi, xiànzài hái yǒu èrshí fēnzhōng.')], ('现在几点？', 'Xiànzài jǐ diǎn?'),
         [('九点', 'jiǔ diǎn'), ('九点二十', 'jiǔ diǎn èrshí'), ('八点四十', 'bā diǎn sìshí')], 'Галт тэрэг 9:20-д хөдөлнө, 20 минут үлдсэн: одоо 9 цаг.'),
    ],
}
