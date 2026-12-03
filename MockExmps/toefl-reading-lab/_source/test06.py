"""TOEFL Reading Lab test 06."""

from parts import academic, daily, q, words

TEST = {
    "number": 6,
    "summary": "Симбиоз, зохиогчийн эрх, мангрын ой, унадаг дугуйн хөгжил болон өдөр тутмын 6 текст",
    "router": [
        words(
            "Biology",
            "Symbiosis is a close and lasting relationship between two different species. "
            "In ma[ny] cases, bo[th] partners ben[efit] from liv[ing] together. "
            "Small cleaner fish, for instance, rem[ove] the ti[ny] animals th[at] live o[n] the sk[in] of "
            "lar[ger] fish, which helps keep those fish healthy. "
            "In other cases, one partner gains at the expense of the other, as when a tick feeds on the blood of "
            "a deer. "
            "Biologists call this second kind of relationship parasitism.",
            [
                "many — олон. «In many cases» буюу «олон тохиолдолд» гэсэн тогтмол хэллэг.",
                "both — хоёулаа. Хоёр түнш хоёулаа ашиг хүртэж байгааг «partners» гэсэн олон тоо харуулна.",
                "benefit — ашиг хүртэх. «from» угтвартай хамт «benefit from» буюу «…-аас ашиг олох» гэсэн утгатай.",
                "living — амьдрах. «from» угтварын дараа үйл үг -ing хэлбэртэй ирнэ: «living together» — хамт амьдрах.",
                "remove — арилгах, зайлуулах. Жижиг загас том загасны арьсан дээрх амьтдыг цэвэрлэж байгааг өгүүлбэр харуулна.",
                "tiny — маш жижиг. «the» ба «animals»-ын хооронд тэмдэг нэр орно; арьсан дээр амьдардаг амьтад маш жижиг.",
                "that — тодотгол өгүүлбэр эхлүүлэх холбоо үг. «animals that live…» — … амьдардаг амьтад.",
                "on — дээр. «live on the skin» — арьсан дээр амьдрах.",
                "skin — арьс. «on the skin of larger fish» — том загасны арьсан дээр.",
                "larger — илүү том. Жижиг цэвэрлэгч загасыг «larger fish» буюу илүү том загастай харьцуулж байна.",
            ],
        ),
        words(
            "Law",
            "Copyright is a legal right that gives the creator of an original work control over how it is copied "
            "and shared. "
            "It cov[ers] many ki[nds] of crea[tive] work, incl[uding] books, so[ngs], photographs, a[nd] computer "
            "prog[rams]. "
            "In mo[st] countries, su[ch] protection la[sts] for the creator's whole life and for several decades "
            "afterward. "
            "When copyright ends, the work enters the public domain, and anyone may use it freely.",
            [
                "covers — хамардаг. «It covers many kinds of…» — олон төрлийн бүтээлийг хамардаг; гуравдагч биеийн -s төгсгөлтэй.",
                "kinds — төрлүүд. «many kinds of» — олон төрлийн гэсэн хэллэг; «many»-ийн дараа олон тоо ирнэ.",
                "creative — бүтээлч. «work» нэр үгийн өмнө тэмдэг нэр орно: бүтээлч ажил, уран бүтээл.",
                "including — үүнд … орно. Жагсаалтыг эхлүүлдэг үг; араас нь ном, дуу, гэрэл зураг гэх жишээ ирж байна.",
                "songs — дуунууд. Ном, гэрэл зурагтай хамт жагсаасан бүтээлийн төрөл, олон тоогоор.",
                "and — ба. Жагсаалтын сүүлчийн зүйлийн өмнө «and» холбоос орно.",
                "programs — програмууд. «computer programs» — компьютерийн програм; бусад зүйлтэй адил олон тоо.",
                "most — ихэнх. «In most countries» — ихэнх улсад гэсэн хэллэг.",
                "such — ийм. «such protection» — өмнөх өгүүлбэрт тайлбарласан ийм хамгаалалт.",
                "lasts — үргэлжилдэг. Хамгаалалт хэр удаан байхыг «for the creator's whole life» заана; «protection» ганц тоо тул -s.",
            ],
        ),
        daily(
            "notice",
            "Read a notice.",
            """
NOTICE TO VISITORS

The Glass and Ceramics Gallery (Room 214) will be closed to visitors from Monday, March 2, through Thursday, March 19, while we install our next exhibition, "Shaped by Fire." All other galleries remain open at their usual times.

Guided tours of the gallery are canceled during this period. If you booked one, our ticket office will contact you about a refund. "Shaped by Fire" opens to the public on Friday, March 20. Museum members are invited to a preview evening on March 19 from 6:00 to 8:00 p.m.

Ostrander Art Museum
""",
            [
                q("What is the main purpose of the notice?",
                  "To announce that the museum will close for almost three weeks",
                  "To ask museum members to help prepare a new exhibition",
                  "To invite visitors to book guided tours of a new exhibition",
                  "To let visitors know that one gallery will be closed for some weeks",
                  "D", "purpose",
                  "Мэдэгдлийн эхэнд зөвхөн нэг галерей 3-р сарын 2-оос 19 хүртэл хаалттай гэжээ. «All other "
                  "galleries remain open» гэсэн тул музей бүхэлдээ хаагдана гэсэн A буруу, аялал цуцлагдсан тул C "
                  "ч буруу.",
                  "will be closed to visitors from Monday, March 2, through Thursday, March 19"),
                q("What can be inferred about the preview evening?",
                  "Anyone who buys a ticket may attend it.",
                  "It will be held after the exhibition opens to everyone.",
                  "It will happen while the gallery is still closed.",
                  "It will last for most of the day on March 19.",
                  "C", "inference",
                  "Урьдчилсан үзлэг 3-р сарын 19-ний орой болно, харин үзэсгэлэн олон нийтэд 3-р сарын 20-нд "
                  "нээгдэнэ. Тэгэхээр үзлэг галерей хаалттай хэвээр байх үед болно. Зөвхөн гишүүд уригдсан тул A, "
                  "оройн 6-8 цагт болох тул D буруу.",
                  "Museum members are invited to a preview evening on March 19 from 6:00 to 8:00 p.m."),
            ],
        ),
        daily(
            "email",
            "Read an email.",
            """
To: Amara Osei
From: Study Abroad Office, Kellerman University
Subject: Your student visa appointment

Dear Amara,

Your visa appointment at the consulate is confirmed for Tuesday, May 12, at 9:30 a.m. Please arrive 20 minutes early, because everyone must pass through a security check. Phones and laptops are not allowed inside, so we recommend leaving them at home.

Please bring your passport, two recent photos, your acceptance letter from your host university, and proof that you can pay your living costs, such as a bank statement. We have already sent your enrollment form to the consulate, so you do not need to bring a copy.

If you need to change the date, please do so at least three days in advance through the online booking system.

Best regards,
Lucia Ferreira
Study Abroad Office
""",
            [
                q("Why did Lucia Ferreira write to Amara?",
                  "To confirm an appointment and explain how to prepare for it",
                  "To ask Amara which date she would prefer for her appointment",
                  "To tell Amara that her visa has already been approved",
                  "To remind Amara to send her enrollment form to the consulate",
                  "A", "purpose",
                  "Эхний догол мөрөнд уулзалт 5-р сарын 12-нд «confirmed» буюу баталгаажсан гэж хэлээд, дараа нь "
                  "хэзээ ирэх, юу авчрахыг тайлбарлажээ. Огноо аль хэдийн тогтсон тул B, виз хараахан олгогдоогүй "
                  "тул C буруу.",
                  "Your visa appointment at the consulate is confirmed for Tuesday, May 12, at 9:30 a.m."),
                q("Which of the following is NOT something Amara is asked to bring?",
                  "Her passport",
                  "A copy of her enrollment form",
                  "Two photographs of herself",
                  "Proof that she can pay her living costs",
                  "B", "negative",
                  "Хоёр дахь догол мөрөнд паспорт, хоёр зураг, хүлээн авсан захидал, амьжиргааны зардлаа төлж "
                  "чадахыг нотлох баримт авчрахыг хүссэн. Элсэлтийн маягтыг оффис консулд аль хэдийн илгээсэн тул "
                  "хуулбар авчрах шаардлагагүй гэжээ.",
                  ""),
                q("Why is Amara asked to arrive 20 minutes early?",
                  "So that she can have her photos taken there",
                  "Because she must pick up her enrollment form",
                  "So that she can leave her laptop with a guard",
                  "Because everyone must pass a security check",
                  "D", "detail",
                  "Эхний догол мөрөнд хүн бүр аюулгүй байдлын шалгалтаар орох тул 20 минутын өмнө ирэхийг хүссэн. "
                  "Зургаа өөрөө авчрах тул A, утас, зөөврийн компьютераа гэртээ үлдээхийг зөвлөсөн тул C буруу.",
                  "Please arrive 20 minutes early, because everyone must pass through a security check."),
            ],
        ),
        daily(
            "social_post",
            "Read a post on a community message board.",
            """
Fenwick Street Community Garden
Posted by Kwame A., 3 hours ago

Good news: one of our 24 plots is free for the rest of the season! It measures 10 by 12 feet and gets sun all day, so it's perfect for tomatoes or peppers. The $30 fee covers water and the use of our shared tools. Plot holders also help at one cleanup day each month. Interested? Send me a message by Friday. If more than one person asks, we'll draw a name.
""",
            [
                q("What does the $30 fee pay for?",
                  "Seeds for tomatoes and peppers",
                  "Water and the use of shared tools",
                  "Help on the monthly cleanup days",
                  "A larger plot next season",
                  "B", "detail",
                  "Нийтлэлд 30 долларын төлбөр ус болон нийтийн багаж хэрэгслийг хэрэглэх эрхийг багтаана гэжээ. "
                  "Сар бүрийн цэвэрлэгээнд оролцох нь төлбөрт багтдаг зүйл биш, талбай эзэмшигчийн үүрэг тул C "
                  "буруу.",
                  "The $30 fee covers water and the use of our shared tools."),
                q("What will happen if several people want the plot?",
                  "The plot will be divided between them.",
                  "The first person to send a message will get it.",
                  "The new gardener will be chosen by chance.",
                  "The person who pays the most will get it.",
                  "C", "inference",
                  "Сүүлийн өгүүлбэрт нэгээс олон хүн хүсвэл «we'll draw a name» буюу сугалаагаар нэр сонгоно гэжээ. "
                  "Тиймээс шинэ эзэмшигч санамсаргүйгээр сонгогдоно; түрүүлж бичсэн хүнд өгнө гэсэн B буруу.",
                  "If more than one person asks, we'll draw a name."),
            ],
        ),
        daily(
            "schedule",
            "Read a schedule.",
            """
UNDERGRADUATE RESEARCH DAY
Thursday, April 16, Linfield Student Center

9:00 to 9:30 a.m. Welcome and coffee (Main Lobby)
9:30 to 11:00 a.m. Short talks: Life Sciences (Room 120) and Social Sciences (Room 140)
11:15 a.m. to 12:30 p.m. Poster session (Ballroom)
12:30 to 1:30 p.m. Lunch for presenters (Room 210)
1:30 to 2:30 p.m. Keynote talk, "Asking Better Questions," by Dr. Irene Vasquez (Room 120)
2:45 p.m. Prizes for the best talk and the best poster (Ballroom)

Notes:
- Each short talk lasts 10 minutes and is followed by 5 minutes of questions.
- Poster presenters should set up their posters in the Ballroom between 10:30 and 11:00 a.m.
- All talks and the poster session are free and open to the public.
""",
            [
                q("How long does each short talk last, including the time for questions?",
                  "5 minutes",
                  "10 minutes",
                  "30 minutes",
                  "15 minutes",
                  "D", "detail",
                  "Тэмдэглэлд богино илтгэл бүр 10 минут үргэлжилж, дараа нь 5 минут асуулт хариулт болно гэжээ. "
                  "Нийлээд 15 минут болно; 10 минут гэсэн B нь асуултын хугацааг тооцоогүй.",
                  "Each short talk lasts 10 minutes and is followed by 5 minutes of questions."),
                q("What can be inferred about students who present posters?",
                  "They will eat lunch in the Ballroom.",
                  "They will receive their prizes in Room 120.",
                  "They will set up their posters after lunch.",
                  "They may miss the last part of the short talks.",
                  "D", "inference",
                  "Постер илтгэгчид 10:30-11:00 цагийн хооронд «Ballroom»-д постероо байрлуулах ёстой, харин богино "
                  "илтгэлүүд 11:00 цаг хүртэл үргэлжилнэ. Тиймээс тэд илтгэлийн сүүлийн хэсгийг алгасаж магадгүй. "
                  "Үдийн хоол 210-р өрөөнд болох тул A буруу.",
                  "Poster presenters should set up their posters in the Ballroom between 10:30 and 11:00 a.m."),
                q("What is true about the keynote talk?",
                  "It begins right after the prizes are given.",
                  "It lasts for one hour.",
                  "It is followed by lunch for presenters.",
                  "It will be held in the Ballroom.",
                  "B", "detail",
                  "Хуваарьт гол илтгэл 1:30-аас 2:30 цагийн хооронд 120-р өрөөнд болно гэжээ, өөрөөр хэлбэл нэг цаг "
                  "үргэлжилнэ. Шагнал гардуулах нь 2:45-д, үдийн хоол гол илтгэлийн өмнө болох тул A, C буруу.",
                  "1:30 to 2:30 p.m. Keynote talk"),
            ],
        ),
        academic(
            "Ecology",
            "Forests at the Edge of the Sea",
            [
                "Along many tropical coasts, where rivers meet the ocean, there are forests that stand in water for "
                "part of every day. These are mangrove forests, made up of trees and shrubs that can live in salty, "
                "muddy ground. Few other trees could survive there, because salt draws water out of most plants and "
                "the wet mud contains very little oxygen for roots to use.",
                "Mangroves have developed several ways to cope with these conditions. Some species stop most of the "
                "salt from entering their roots, while others take it in and later release it through their leaves. "
                "Many also have unusual roots. Some grow down from the trunk in wide arches that hold the tree steady "
                "in the soft mud. Others stick straight up out of the mud like pencils, allowing the tree to take in "
                "air when the tide is low.",
                "These forests are valuable to wildlife and to people. Their tangled roots provide shelter for young "
                "fish, crabs, and shrimp, many of which later move out to the open sea. The roots also slow down "
                "waves, which reduces storm damage and protects the shore from erosion. In addition, mangrove mud "
                "stores large amounts of carbon. Even so, mangroves in many regions have been cleared to make room "
                "for farms and coastal buildings.",
            ],
            [
                q("According to the passage, why are few trees able to grow where mangroves are found?",
                  "The trees are covered by water at all times.",
                  "The water there is fresh rather than salty.",
                  "The ground is salty and poor in oxygen.",
                  "The ground is too hard for roots to enter.",
                  "C", "factual",
                  "1-р догол мөрөнд давс ихэнх ургамлаас усыг сорж гаргадаг, нойтон шаварт үндэст хэрэгтэй "
                  "хүчилтөрөгч маш бага гэжээ. Ой «part of every day» буюу өдөр бүр зөвхөн хэсэг хугацаанд усанд "
                  "байдаг тул A буруу.",
                  "because salt draws water out of most plants and the wet mud contains very little oxygen for roots "
                  "to use"),
                q('The word "cope" in the passage is closest in meaning to',
                  "agree", "deal", "escape", "grow",
                  "B", "vocabulary",
                  "«cope with» гэдэг нь хүнд нөхцөлийг даван туулах, түүнтэй «deal with» хийх гэсэн утгатай. Догол "
                  "мөр мангр модод давс, хүчилтөрөгчийн дутагдалд хэрхэн дасан зохицдогийг тайлбарлажээ.",
                  "Mangroves have developed several ways to cope with these conditions."),
                q("What can be inferred about the mangrove roots that stick up out of the mud?",
                  "They are most useful when the water level drops.",
                  "They release the salt that the tree has taken in.",
                  "They stay underwater even when the tide is low.",
                  "They keep the tree from falling over in the mud.",
                  "A", "inference",
                  "2-р догол мөрөнд шавраас дээш босоо ургадаг үндэс «when the tide is low» буюу түрлэг буурах үед "
                  "модонд агаар авах боломж олгодог гэжээ. Модыг тогтвортой барьдаг нь нуман үндэс тул D, давсыг "
                  "навчаараа ялгаруулдаг тул B буруу.",
                  "Others stick straight up out of the mud like pencils, allowing the tree to take in air when the "
                  "tide is low."),
                q("Why does the author mention young fish, crabs, and shrimp?",
                  "To show how mangroves are useful to wildlife",
                  "To name animals that damage mangrove roots",
                  "To identify the animals that clear mangrove forests",
                  "To give examples of animals that never leave the forests",
                  "A", "purpose",
                  "3-р догол мөр «valuable to wildlife» гэж эхлээд, жишээ болгон орооцолдсон үндэс залуу загас, "
                  "хавч, сам хорхойд хоргодох газар болдгийг дурджээ. Эдгээр амьтад хожим задгай далай руу гардаг "
                  "тул D буруу.",
                  "Their tangled roots provide shelter for young fish, crabs, and shrimp"),
                q("According to the passage, all of the following are benefits of mangrove forests EXCEPT",
                  "They store large amounts of carbon.",
                  "They give shelter to young sea animals.",
                  "They reduce the damage done by storms.",
                  "They supply wood for building homes.",
                  "D", "negative_factual",
                  "3-р догол мөрөнд амьтдад хоргодох газар өгдөг, шуурганы хохирлыг бууруулдаг, их хэмжээний "
                  "нүүрстөрөгч хадгалдаг гэж бичсэн. Барилгын мод нийлүүлдэг тухай огт дурдаагүй; «buildings» гэдэг "
                  "үг зөвхөн ойг огтолж буй шалтгааныг заана.",
                  ""),
            ],
        ),
    ],
    "lower": [
        words(
            "Physics",
            "A thermometer is a tool that measures temperature, and many simple ones contain a liquid inside a "
            "thin glass tube. "
            "Wh[en] the liq[uid] is hea[ted], it exp[ands] and ri[ses] up t[he] tube. "
            "When i[t] cools, t[he] liquid shr[inks] and fa[lls]. "
            "Numbers printed beside the tube show the temperature in degrees. "
            "Today, many thermometers are digital and show the number on a small screen.",
            [
                "When — …үед. Өгүүлбэрийн эхэнд нөхцөл заасан «When …, it …» бүтэц ирж байна.",
                "liquid — шингэн. Эхний өгүүлбэрт дурдсан хоолой доторх шингэнийг «the liquid» гэж дахин нэрлэжээ.",
                "heated — халаагдсан. «is heated» — халаагдах гэсэн үйлдэгдэх хэв; дараагийн «When it cools» өгүүлбэртэй эсрэг утгатай.",
                "expands — тэлэх. Халахад шингэн тэлдэг; «it» гуравдагч бие учир -s төгсгөлтэй.",
                "rises — дээшлэх. «up the tube» буюу хоолойгоор дээш гэсэн чиглэл «rises» үгийг заана.",
                "the — тодорхой артикль. Аль хоолой болох нь мэдэгдэж байгаа тул «the tube» гэнэ.",
                "it — энэ (шингэн). Өмнө дурдсан шингэнийг орлох төлөөний үг.",
                "the — тодорхой артикль. «the liquid» — дээр дурдсан нөгөө шингэн.",
                "shrinks — агших. «expands» (тэлэх)-ийн эсрэг утга; хөрөхөд шингэн агшина.",
                "falls — буурах. «rises» (дээшлэх)-ийн эсрэг утга; шингэн доошилно.",
            ],
        ),
        daily(
            "advertisement",
            "Read an advertisement.",
            """
FOR SALE: UPRIGHT PIANO

Light brown wooden piano, about 25 years old, in very good condition. All the keys work, and it was tuned last month. The matching bench is included.

Price: $650 or best offer

We are selling it because we bought a smaller digital piano. The buyer must arrange to move the piano, which is very heavy. The piano is on the ground floor, so there are no stairs.

Call or text Dmitri at 555-0148 after 5:00 p.m.
""",
            [
                q("What does the buyer get with the piano?",
                  "Free delivery to the buyer's home",
                  "A seat that matches the piano",
                  "A free tuning after the sale",
                  "A small digital piano",
                  "B", "detail",
                  "Зар дээр «The matching bench is included» буюу тохирох сандал хамт өгнө гэжээ. Худалдан авагч "
                  "төгөлдөр хуураа өөрөө зөөх ёстой тул A, хуурыг өнгөрсөн сард тааруулсан тул C буруу.",
                  "The matching bench is included."),
                q("What can be inferred from the advertisement?",
                  "The piano is on a high floor.",
                  "Dmitri will help carry the piano.",
                  "Dmitri may accept less than $650.",
                  "The piano was tuned 25 years ago.",
                  "C", "inference",
                  "Үнийн мөрөнд «$650 or best offer» гэжээ; энэ нь худалдагч хамгийн сайн саналыг, магадгүй арай бага "
                  "үнийг ч зөвшөөрч болно гэсэн үг. Худалдан авагч өөрөө зөөх тул B, нэгдүгээр давхарт байгаа тул A "
                  "буруу.",
                  "Price: $650 or best offer"),
            ],
        ),
        daily(
            "instructions",
            "Read a set of instructions.",
            """
HOW TO PICK UP A PACKAGE FROM A PARCELNEST LOCKER

1. When your package is ready, you will get a text message with a six-digit code.
2. Go to the locker within three days. After three days, the package will be sent back to the post office.
3. Touch the screen and choose "Pick Up."
4. Type in your code. One of the locker doors will open.
5. Take your package and close the door.

Problems? If the door does not open, do not type the code again. Press the Help button on the screen or call 1-800-555-0193 (every day, 8:00 a.m. to 8:00 p.m.).
""",
            [
                q("How will people find out that their package is ready?",
                  "A worker will call them.",
                  "They will get an email.",
                  "They will receive a text message.",
                  "A note will be left at their door.",
                  "C", "detail",
                  "1-р алхамд илгээмж бэлэн болоход зургаан оронтой код бүхий мессеж ирнэ гэжээ. Утсаар залгах, "
                  "имэйл илгээх, хаалган дээр тэмдэглэл үлдээх тухай дурдаагүй.",
                  "you will get a text message with a six-digit code"),
                q("What happens to a package that is not picked up within three days?",
                  "It goes back to the post office.",
                  "It is moved to a different locker.",
                  "It is delivered to the person's home.",
                  "It is kept until the person calls.",
                  "A", "detail",
                  "2-р алхамд гурван өдрийн дотор очиж авахгүй бол илгээмжийг шуудангийн газар руу буцааж илгээнэ "
                  "гэжээ.",
                  "After three days, the package will be sent back to the post office."),
                q("What should a person do if the locker door does not open?",
                  "Ask for help on the screen or by phone",
                  "Go to the post office to get the package",
                  "Type the code in one more time",
                  "Call the help line after 8:00 p.m.",
                  "A", "detail",
                  "«Problems?» хэсэгт хаалга нээгдэхгүй бол кодыг дахин бүү оруул, дэлгэц дээрх «Help» товчийг дар "
                  "эсвэл утсаар залга гэжээ. Тиймээс C буруу; утасны үйлчилгээ орой 8 цаг хүртэл ажилладаг тул D ч "
                  "буруу.",
                  "Press the Help button on the screen or call 1-800-555-0193"),
            ],
        ),
    ],
    "upper": [
        words(
            "Urban studies",
            "Gentrification is the process by which wealthier residents move into a lower-income urban "
            "neighborhood and gradually change its character. "
            "A[s] newcomers reno[vate] older buil[dings] and op[en] new busin[esses], property val[ues] rise. "
            "Supporters point to safer streets and better public services, whe[reas] critics no[te] that "
            "ris[ing] rents c[an] displace long-standing residents. "
            "Many cities now try to limit displacement through rent controls or by requiring new housing "
            "developments to include affordable units.",
            [
                "As — …хэрээр. «As newcomers renovate…, property values rise» — нэг үйл явцын хэрээр нөгөө нь өрнөнө.",
                "renovate — засварлаж шинэчлэх. Шинээр ирэгсэд «older buildings» буюу хуучин барилгуудыг засна.",
                "buildings — барилгууд. «older» тэмдэг нэрийн дараа олон тооны нэр үг ирнэ.",
                "open — нээх. «open new businesses» — шинэ бизнес нээх; «renovate»-тай зэрэгцсэн үйл үг.",
                "businesses — бизнесүүд, аж ахуйн газрууд. «new» тэмдэг нэрийн дараах олон тооны нэр үг.",
                "values — үнэ цэнэ. «property values rise» — үл хөдлөх хөрөнгийн үнэ өсөх; «rise» олон тооны үйл үг.",
                "whereas — харин. Дэмжигчид болон шүүмжлэгчдийн байр суурийг эсрэгцүүлэх холбоос.",
                "note — онцлох, тэмдэглэх. «critics note that…» — шүүмжлэгчид … гэдгийг онцолдог.",
                "rising — өсөж буй. «rents»-ийн өмнөх -ing хэлбэрийн тодотгол: өсөн нэмэгдэж буй түрээс.",
                "can — болох, чадах. «displace» үйл үгийн өмнө модаль үйл үг орно: шахан гаргаж болзошгүй.",
            ],
        ),
        academic(
            "History of technology",
            "From Running Machine to Safety Bicycle",
            [
                "Few machines seem as simple as the bicycle, yet its basic form took most of a century to settle. "
                "The earliest ancestor, built by the German inventor Karl Drais in 1817, had two wheels in a line and "
                "a handlebar for steering, but no pedals: riders sat on it and pushed against the ground with their "
                "feet. Decades then passed before anyone found a practical way to drive the wheels mechanically.",
                "In the 1860s, makers in France attached pedals directly to the front wheel. Since one turn of the "
                "pedals produced exactly one turn of that wheel, the only way to gain speed was to enlarge it, and by "
                "the 1870s the high-wheeler, with its enormous front wheel and tiny rear one, had become fashionable. Such machines were fast but precarious. Perched high above the road, a rider "
                "who hit a stone could easily be thrown over the handlebars.",
                "The solution arrived in the 1880s with the so-called safety bicycle, which had two wheels of similar "
                "size and a chain linking the pedals to the rear wheel. Because gearing, rather than wheel size, now "
                "determined speed, the rider could sit low enough to touch the ground with both feet. Once "
                "air-filled rubber tires were added near the end of the decade, the ride became far smoother, and the "
                "bicycle had essentially reached its modern shape.",
            ],
            [
                q("What is the passage mainly about?",
                  "Why the high-wheeler was popular for so long",
                  "How the bicycle gradually took its modern form",
                  "Why early bicycles were more dangerous than cars",
                  "How Karl Drais invented the first bicycle with pedals",
                  "B", "main_idea",
                  "Өгүүлэл 1817 оны дөрөөгүй машинаас эхлээд урд дугуйдаа дөрөөтэй загвар, аюултай өндөр дугуй, "
                  "эцэст нь гинжтэй «safety bicycle» хүртэлх хөгжлийг өгүүлдэг. Drais-ийн машин дөрөөгүй байсан тул "
                  "D буруу.",
                  "its basic form took most of a century to settle"),
                q("What can be inferred about the high-wheeler's large front wheel?",
                  "It made the machine easier to steer around stones.",
                  "It was later connected to the pedals by a chain.",
                  "It covered more ground with each pedal stroke.",
                  "It was designed to keep riders close to the road.",
                  "C", "inference",
                  "2-р догол мөрөнд дөрөөний нэг эргэлт урд дугуйг яг нэг эргүүлдэг тул хурдлахын тулд дугуйг "
                  "томруулахаас өөр арга байгаагүй гэжээ. Эндээс том дугуй дөрөөний эргэлт бүрт илүү хол зам туулдаг "
                  "байсныг дүгнэнэ. Гинжийг арын дугуйд холбосон тул B буруу.",
                  "Since one turn of the pedals produced exactly one turn of that wheel, the only way to gain speed "
                  "was to enlarge it"),
                q('The word "precarious" in the passage is closest in meaning to',
                  "heavy", "expensive", "unsteady", "fashionable",
                  "C", "vocabulary",
                  "«precarious» гэдэг нь найдваргүй, унах аюултай, тогтворгүй гэсэн утгатай. Дараагийн өгүүлбэрт "
                  "өндөрт суусан унаач чулуу мөргөвөл бариулын дээгүүр шидэгдэж болно гэсэн нь «unsteady»-тэй "
                  "тохирно.",
                  "Such machines were fast but precarious."),
                q("How does the third paragraph relate to the second paragraph?",
                  "It describes an earlier machine that the high-wheeler replaced.",
                  "It describes how the danger in the second paragraph was removed.",
                  "It argues that the high-wheeler was safer than people believed.",
                  "It explains why French makers stopped building bicycles.",
                  "B", "paragraph_relationship",
                  "2-р догол мөрөнд өндөр дугуйны аюулыг тайлбарласан бол 3-р догол мөр «The solution arrived» гэж "
                  "эхэлж, ижил хэмжээтэй дугуйтай, гинжтэй шинэ загварыг танилцуулна. Энэ нь өмнөх асуудлын шийдэл "
                  "юм; хожуу үеийн загвар тул A буруу.",
                  "The solution arrived in the 1880s with the so-called safety bicycle"),
                q("According to the passage, why could riders of the safety bicycle sit closer to the ground?",
                  "Its speed depended on gearing, not wheel size.",
                  "It had no pedals to get in the way.",
                  "Its front wheel was larger than the rear one.",
                  "Its wheels were made of air-filled rubber.",
                  "A", "factual",
                  "3-р догол мөрөнд хурдыг дугуйны хэмжээ бус араа тодорхойлдог болсон учир унаач хоёр хөлөө газарт "
                  "хүргэхүйц нам суудаг болсон гэжээ. Хоёр дугуй ижил хэмжээтэй тул C, хийтэй дугуйг хожим нэмсэн "
                  "тул D буруу.",
                  "Because gearing, rather than wheel size, now determined speed, the rider could sit low enough to "
                  "touch the ground with both feet."),
            ],
        ),
    ],
}
