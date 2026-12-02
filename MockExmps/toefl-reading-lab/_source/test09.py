"""TOEFL Reading Lab test 09."""

from parts import academic, daily, q, words

TEST = {
    "number": 9,
    "summary": "Соронзон, археологи, босоо ферм, дохионы хэл бүрэн хэл болох нь болон өдөр тутмын 6 текст",
    "router": [
        words(
            "Physics",
            "Magnetism is an invisible force that allows certain materials to pull on or push away one another. "
            "Wh[en] two mag[nets] are bro[ught] close toge[ther], their unl[ike] ends mo[ve] toward ea[ch] other, "
            "but matching ends push apart. "
            "This invi[sible] force i[s] strongest ne[ar] the ends, or poles, of a magnet. "
            "Earth itself acts like a giant magnet, which is why the needle of a compass points north.",
            [
                "When — …үед. Хоёр соронзыг бие биед нь ойртуулах үед юу болохыг өгүүлбэр тайлбарлана.",
                "magnets — соронзууд. «two» тооны дараа олон тоо ирнэ: хоёр соронз.",
                "brought — ойртуулсан. «are brought close» — ойртуулагдах; «bring» үйл үгийн гуравдугаар хэлбэр.",
                "together — бие биедээ. «close together» — бие биедээ ойрхон.",
                "unlike — ялгаатай, адил бус. «unlike ends» — ялгаатай (хойд ба өмнөд) үзүүрүүд; араас нь ирэх «matching ends»-тэй эсрэгцэнэ.",
                "move — хөдлөх. «move toward each other» — бие бие рүүгээ хөдөлнө.",
                "each — «each other» — бие биенээ гэсэн тогтмол хэллэг.",
                "invisible — үл үзэгдэх. Эхний өгүүлбэрт «an invisible force» гэж дурдсан хүчийг давтаж байна.",
                "is — «is strongest» — хамгийн хүчтэй байдаг; ганц тооны «force»-той тохирно.",
                "near — ойр. «near the ends» — үзүүрүүдийн ойролцоо.",
            ],
        ),
        words(
            "Anthropology",
            "Archaeology is the study of the human past through the objects and structures that people left "
            "behind. "
            "Archaeologists dig care[fully] through lay[ers] of so[il] and rec[ord] the ex[act] position o[f] "
            "every obj[ect] they find. "
            "Because dee[per] layers a[re] usually ol[der], this record helps them work out when each object was "
            "used. "
            "From such evidence, they can reconstruct how ancient communities lived, worked, and traded.",
            [
                "carefully — болгоомжтой. «dig carefully» — болгоомжтой ухах; үйл үгийг тодотгох -ly үг.",
                "layers — давхаргууд. «layers of soil» — хөрсний давхаргууд; олон тоо.",
                "soil — хөрс. «layers of soil» — хөрсний давхарга.",
                "record — тэмдэглэх. «dig … and record» — ухаж, тэмдэглэнэ; «dig»-тэй зэрэгцсэн үйл үг.",
                "exact — яг, нарийн. Эд зүйл бүр хаана олдсоныг яг нарийн тэмдэглэдэг гэсэн утга.",
                "of — -ын. «position of every object» — эд зүйл бүрийн байрлал гэсэн харьяалах утга.",
                "object — эд зүйл. «every object» — эд зүйл бүр; «every»-гийн дараа ганц тоо.",
                "deeper — илүү гүн. «deeper layers» — илүү гүн давхарга; «older» гэсэн үгтэй уялдана.",
                "are — «layers are» — олон тооны эзэнтэй тохирох үйл үг.",
                "older — илүү эртний. Гүн давхарга нь ихэвчлэн илүү эртний байдаг.",
            ],
        ),
        daily(
            "notice",
            "Read a notice.",
            """
TEXTBOOK BUYBACK DAYS

Sell your used textbooks back to the Westfield College Bookstore!

When: May 11 to May 15, 9:00 a.m. to 5:00 p.m.
Where: Student Union, first-floor lobby (not inside the bookstore)

We pay up to 50% of the original price for books that will be used again next semester. Books must be in good condition, with no missing pages. Please bring your student ID. You can choose to be paid in cash or in store credit, and store credit is worth an extra 10%.
""",
            [
                q("What is the notice mainly about?",
                  "A sale on new textbooks for next semester",
                  "A change in the bookstore's opening hours",
                  "A new location for the college bookstore",
                  "A chance for students to sell their books",
                  "D", "purpose",
                  "Мэдэгдэл оюутнуудад хэрэглэсэн сурах бичгээ номын дэлгүүрт буцааж зарахыг урьж, хэзээ, хаана, "
                  "ямар нөхцөлтэй болохыг тайлбарлажээ. Номыг буцаан авах цэг дэлгүүр дотор биш, Student Union-ий лоббид байх ч дэлгүүр нүүж байгаа тухай биш тул C буруу.",
                  "Sell your used textbooks back to the Westfield College Bookstore!"),
                q("What can be inferred about store credit?",
                  "It is offered only for books in perfect condition.",
                  "It gives students more value than cash does.",
                  "It is paid instead of cash for every book.",
                  "It is worth exactly half of a book's price.",
                  "B", "inference",
                  "Мэдэгдлийн сүүлд дэлгүүрийн кредит нэмэлт 10%-ийн үнэ цэнэтэй гэжээ; тэгэхээр бэлэн мөнгөнөөс "
                  "илүү ашигтай. Ном «good condition» буюу сайн байдалтай байхад хангалттай тул A, бэлэн мөнгө "
                  "сонгож болох тул C буруу.",
                  "store credit is worth an extra 10%"),
            ],
        ),
        daily(
            "email",
            "Read an email.",
            """
To: Gabriel Okonkwo
From: Lantern Street Theater
Subject: Canceled performance: The Glass Orchard, March 7

Dear Mr. Okonkwo,

We are sorry to tell you that the 7:30 p.m. performance of The Glass Orchard on Saturday, March 7, has been canceled because of a problem with our stage lighting system. You have two tickets for this performance.

You may choose one of the following:
- Exchange your tickets for any other performance of The Glass Orchard before March 29, subject to availability.
- Receive a full refund, including the $4 booking fee. Refunds take five to seven business days.

Please reply to this email or call our box office at 555-0162 by March 14. If we do not hear from you by then, we will refund your tickets automatically.

With apologies,
Lantern Street Theater Box Office
""",
            [
                q("Why was the email sent?",
                  "To announce a new play at the theater",
                  "To ask Mr. Okonkwo to pay a booking fee",
                  "To tell a ticket holder that a show will not take place",
                  "To invite Mr. Okonkwo to a special evening performance",
                  "C", "purpose",
                  "Имэйлийн эхэнд 3-р сарын 7-ны тоглолт тайзны гэрэлтүүлгийн асуудлаас болж цуцлагдсан гэж "
                  "мэдэгдээд, тасалбар эзэмшигчид сонголт санал болгожээ. 4 долларын хураамжийг ч буцааж өгнө тул B "
                  "буруу.",
                  "has been canceled because of a problem with our stage lighting system"),
                q("What will happen if Mr. Okonkwo does not reply by March 14?",
                  "His money will be returned to him.",
                  "His tickets will be moved to another date.",
                  "His tickets will no longer be valid.",
                  "He will have to pay the booking fee.",
                  "A", "detail",
                  "Имэйлд 3-р сарын 14 гэхэд хариу өгөхгүй бол тасалбарын мөнгийг автоматаар буцаана гэжээ. "
                  "Тасалбарыг өөр өдөр рүү автоматаар шилжүүлэхгүй тул B буруу.",
                  "If we do not hear from you by then, we will refund your tickets automatically."),
                q("What can be inferred about the exchange option?",
                  "It allows Mr. Okonkwo to see a different play.",
                  "It must be arranged at the box office in person.",
                  "It is available only on Saturday evenings.",
                  "Seats for the date he wants may be sold out.",
                  "D", "inference",
                  "Солих сонголтод «subject to availability» буюу суудал байгаа тохиолдолд гэсэн нөхцөл бий; тэгэхээр "
                  "хүссэн өдрийнх нь суудал дууссан байж болно. Зөвхөн «The Glass Orchard»-ын өөр тоглолтоор солих "
                  "тул A, имэйл эсвэл утсаар хариулж болох тул B буруу.",
                  "Exchange your tickets for any other performance of The Glass Orchard before March 29, subject to "
                  "availability."),
            ],
        ),
        daily(
            "text_messages",
            "Read a chain of text messages.",
            """
Kofi, Ridgeway Couriers (1:42 p.m.): Hi, I'm outside 18 Birch Lane with your package, but no one is answering the door.
Elena (1:44 p.m.): Sorry, I'm at work. Could you leave it with my neighbor at number 20? She's usually home.
Kofi (1:47 p.m.): I tried, but she isn't home either. Is there a safe place to leave it?
Elena (1:48 p.m.): There's a wooden box next to the garage. Please put it inside and close the lid.
Kofi (1:50 p.m.): Done! I've sent you a photo.
""",
            [
                q("Why does Kofi send the first message?",
                  "Nobody came to the door when he arrived.",
                  "He could not find Birch Lane on his map.",
                  "The package was damaged on the way.",
                  "He needed Elena to sign for the package.",
                  "A", "purpose",
                  "Кофи илгээмжтэй 18 Birch Lane-ийн гадаа ирсэн ч «no one is answering the door» буюу хаалга хэн ч "
                  "онгойлгохгүй байна гэжээ. Тэр хаягаа олсон тул B буруу.",
                  "I'm outside 18 Birch Lane with your package, but no one is answering the door."),
                q("Where did Kofi leave the package?",
                  "With the neighbor at number 20",
                  "Inside Elena's garage",
                  "In a box beside the garage",
                  "At Elena's workplace",
                  "C", "detail",
                  "Элена гаражийн хажууд модон хайрцаг байгаа, тэнд хийгээд тагийг нь хаагаарай гэж гуйсан бөгөөд "
                  "Кофи «Done!» гэж хариулжээ. Хөрш нь гэртээ байгаагүй тул A, илгээмж гараж дотор биш, хажуудах "
                  "хайрцагт тул B буруу.",
                  "There's a wooden box next to the garage. Please put it inside and close the lid."),
            ],
        ),
        daily(
            "flyer",
            "Read a flyer.",
            """
"OUR CITY, OUR SEASONS"
Photography Contest at the Brennan Public Library

Show us how our city changes through the year! The contest is open to all city residents aged 14 and over.

How to enter:
- Submit up to three photos taken within the city since January 1 of this year.
- Photos must be your own work. Small changes to color and brightness are fine, but do not add or remove objects.
- Upload your entries at brennanlibrary.example/contest by September 30.

Prizes: First place wins $300 and a framed print of the winning photo. Twenty finalists will have their photos shown in the library's main hall in November.

Winners will be announced on October 20.
""",
            [
                q("Who can enter the contest?",
                  "Only professional photographers",
                  "City residents who are at least 14",
                  "Only local high school students",
                  "Anyone who visits the library",
                  "B", "detail",
                  "Флаерт тэмцээн 14 ба түүнээс дээш насны хотын бүх оршин суугчдад нээлттэй гэжээ. Мэргэжлийн "
                  "гэрэл зурагчин эсвэл сурагч гэх хязгаарлалт байхгүй.",
                  "The contest is open to all city residents aged 14 and over."),
                q("Which of the following is NOT allowed?",
                  "Entering three different photos",
                  "Making a photo slightly brighter",
                  "Sending a winter street scene from the city",
                  "Removing a car from the background",
                  "D", "negative",
                  "Гурав хүртэл зураг илгээх, өнгө, гэрлийг бага зэрэг засах, хотод авсан зураг оруулахыг "
                  "зөвшөөрнө. Харин «do not add or remove objects» гэсэн тул арын машиныг арилгаж болохгүй.",
                  ""),
                q("What can be inferred about the exhibition in the library's main hall?",
                  "It will include more photos than the winning one.",
                  "It will open before the winners are announced.",
                  "It will show photos from several different cities.",
                  "It will show only photos that were taken in November.",
                  "A", "inference",
                  "11-р сард төв танхимд 20 шигшээ оролцогчийн зургийг үзүүлнэ гэжээ; тэгэхээр зөвхөн "
                  "ялагчийн зураг биш. Ялагчдыг 10-р сарын 20-нд зарлаж, үзэсгэлэн 11-р сард болох тул B буруу.",
                  "Twenty finalists will have their photos shown in the library's main hall in November."),
            ],
        ),
        academic(
            "Agriculture",
            "Farms That Grow Upward",
            [
                "In a vertical farm, crops are grown not in fields but in stacked trays inside a building, sometimes "
                "many levels high. Instead of sunlight, the plants receive light from rows of LED lamps, and instead "
                "of soil, their roots usually sit in water that contains the nutrients they need. Computers control "
                "the temperature, humidity, and lighting, so growing conditions stay the same in every season.",
                "Supporters point to several advantages. Because the trays are stacked, a vertical farm can produce "
                "far more food from a given area of land than a field can. Its water is collected and reused, so it "
                "needs only a small fraction of the water that outdoor crops consume. Pests rarely enter the sealed "
                "buildings, reducing the need for chemical sprays. Moreover, vertical farms can be built in cities, "
                "so fresh vegetables reach shoppers within hours.",
                "The main obstacle is energy. Replacing free sunlight with electric light is expensive, and so is "
                "keeping the indoor climate steady. For this reason, most vertical farms grow quick, high-value crops "
                "such as lettuce and herbs. Staple crops like wheat need a great deal of light and sell for low "
                "prices, so growing them indoors is rarely worthwhile. Several companies in the industry have already "
                "gone out of business.",
            ],
            [
                q("All of the following are mentioned as advantages of vertical farms EXCEPT",
                  "using less water than crops grown in fields",
                  "needing fewer chemical sprays against pests",
                  "requiring only small amounts of electricity",
                  "getting fresh vegetables to shoppers quickly",
                  "C", "negative_factual",
                  "2-р догол мөрөнд ус бага хэрэглэх, химийн бодис бага цацах, хотод ойр тул ногоо хурдан хүргэх "
                  "давуу талыг дурджээ. Харин 3-р догол мөрөнд эрчим хүч нь гол бэрхшээл гэж бичсэн тул C давуу тал "
                  "биш.",
                  ""),
                q('The word "obstacle" in the passage is closest in meaning to',
                  "goal", "difficulty", "opportunity", "result",
                  "B", "vocabulary",
                  "«obstacle» гэдэг нь саад, бэрхшээл гэсэн утгатай. Нарны үнэгүй гэрлийг цахилгаан гэрлээр орлуулах "
                  "нь үнэтэй гэж тайлбарласан тул эрчим хүч бол босоо фермийн гол бэрхшээл юм.",
                  "The main obstacle is energy."),
                q("What can be inferred about growing wheat in a vertical farm?",
                  "It is already common in most vertical farms.",
                  "It needs less light than growing lettuce does.",
                  "It brings higher prices than growing herbs.",
                  "It would usually cost more than the crop is worth.",
                  "D", "inference",
                  "3-р догол мөрөнд улаан буудай их гэрэл шаарддаг бөгөөд хямд зарагддаг тул дотор тариалах нь "
                  "«rarely worthwhile» буюу бараг ашиггүй гэжээ. Ихэнх ферм шанцайны ногоо, ногоон амтлагч тариалдаг "
                  "тул A буруу.",
                  "Staple crops like wheat need a great deal of light and sell for low prices, so growing them indoors "
                  "is rarely worthwhile."),
                q("Why does the author mention that fresh vegetables reach shoppers within hours?",
                  "To show an advantage of farming close to cities",
                  "To explain why vertical farms use LED lamps",
                  "To argue that traditional farms waste food",
                  "To describe how vertical farms reuse their water",
                  "A", "purpose",
                  "Энэ өгүүлбэр 2-р догол мөрийн давуу талуудын нэг бөгөөд босоо фермийг хотод барьж болох тул шинэ "
                  "ногоо худалдан авагчдад хурдан хүрдэг гэдгийг харуулна.",
                  "vertical farms can be built in cities, so fresh vegetables reach shoppers within hours"),
                q("According to the passage, why do most vertical farms grow crops such as lettuce and herbs?",
                  "These crops need no water at all.",
                  "These crops need more light than wheat.",
                  "These crops grow fast and sell for a lot.",
                  "These crops cannot be grown in fields.",
                  "C", "factual",
                  "3-р догол мөрөнд эрчим хүчний зардал өндөр тул ихэнх ферм «quick, high-value crops» буюу хурдан "
                  "ургадаг, өндөр үнэтэй ургамал тариалдаг гэжээ. Улаан буудай их гэрэл шаарддаг тул B буруу.",
                  "most vertical farms grow quick, high-value crops such as lettuce and herbs"),
            ],
        ),
    ],
    "lower": [
        words(
            "History",
            "A calendar is a system for dividing time into days, weeks, months, and years. "
            "Ma[ny] early cale[ndars] were ba[sed] on t[he] Moon, wh[ich] takes ab[out] 29 and a half days to go "
            "through its phases. "
            "For farming, however, people nee[ded] a cale[ndar] that foll[owed] the sea[sons]. "
            "The calendar used in most countries today is based on the time Earth takes to travel around the Sun.",
            [
                "Many — олон. «Many early calendars» — олон эртний хуанли; олон тооны нэр үгийн өмнө ирнэ.",
                "calendars — хуанлиуд. Эхний өгүүлбэрт тодорхойлсон «calendar» үгийн олон тоо.",
                "based — үндэслэсэн. «were based on» — …-д үндэслэсэн байв.",
                "the — тодорхой артикль. «the Moon» — Сар; ганц л байдаг тул «the» хэрэглэнэ.",
                "which — энэ нь. Сарыг тайлбарласан «, which takes…» холбоо үг.",
                "about — ойролцоогоор. «about 29 and a half days» — 29.5 орчим хоног.",
                "needed — хэрэгтэй байсан. «needed a calendar» — хуанли хэрэгтэй байв; өнгөрсөн цаг.",
                "calendar — хуанли. Тариаланд улирлыг дагадаг хуанли хэрэгтэй байсан; ганц тоо, «a»-ийн дараа.",
                "followed — дагасан. Улирлын өөрчлөлтийг дагадаг байсан; өнгөрсөн цагийн -ed хэлбэр.",
                "seasons — улирлууд. «the seasons» — жилийн дөрвөн улирал; тариаланд хамгийн чухал зүйл.",
            ],
        ),
        daily(
            "advertisement",
            "Read an advertisement.",
            """
RIDGEFIELD FARMERS MARKET
Every Saturday and Sunday, May to October
7:00 a.m. to 1:00 p.m., Town Square parking lot

Fresh fruit and vegetables, eggs, honey, and homemade bread from more than 30 local farms!

- Free parking on Garner Road
- Live music on Sunday mornings
- Please bring your own bags. We do not give out plastic bags.
""",
            [
                q("When is the market open?",
                  "On weekend mornings",
                  "Every afternoon",
                  "Only on Sundays",
                  "On weekday evenings",
                  "A", "detail",
                  "Зар дээр зах бямба, ням гарагт өглөөний 7-оос өдрийн 1 цаг хүртэл ажиллана гэжээ. Тиймээс амралтын "
                  "өдрүүдийн өглөө нээлттэй.",
                  "Every Saturday and Sunday, May to October 7:00 a.m. to 1:00 p.m."),
                q("What should shoppers bring to the market?",
                  "Their own eggs",
                  "Money for parking",
                  "Shopping bags",
                  "A plastic container",
                  "C", "detail",
                  "Сүүлийн мөрөнд өөрийн цүнхээ авчраарай, хуванцар уут өгөхгүй гэжээ. Зогсоол үнэгүй тул B буруу.",
                  "Please bring your own bags."),
            ],
        ),
        daily(
            "form",
            "Read a form.",
            """
HARLAN CREEK 5K FUN RUN: REGISTRATION FORM
Sunday, June 8, 9:00 a.m. Start and finish: Calloway Park

Name: ______________
Age: ______
T-shirt size (circle one): S M L XL
Emergency contact (name and phone): ______________

Fees: adults $25, children under 12 $10
Register by May 31 to get a free T-shirt. After May 31, each fee is $5 higher.

Water and fruit will be given to all runners at the finish.

Runners under 16 must have a parent sign below.
Parent's signature: ______________

Return this form to the front desk of the Calloway Recreation Center, or register online.
""",
            [
                q("What do runners who register by May 31 receive?",
                  "A lower price for children",
                  "A free T-shirt",
                  "A medal at the finish line",
                  "Free parking at the park",
                  "B", "detail",
                  "Маягтад 5-р сарын 31 гэхэд бүртгүүлбэл үнэгүй футболк авна гэжээ. Хүүхдийн хямд үнэ бол ердийн "
                  "төлбөр тул A буруу.",
                  "Register by May 31 to get a free T-shirt."),
                q("How much will a 30-year-old runner pay if she registers on June 3?",
                  "$10",
                  "$15",
                  "$25",
                  "$30",
                  "D", "inference",
                  "Насанд хүрэгчийн төлбөр 25 доллар, 5-р сарын 31-ээс хойш 5 доллараар нэмэгдэнэ. 6-р сарын 3-нд "
                  "бүртгүүлбэл 25 + 5 = 30 доллар төлнө.",
                  "After May 31, each fee is $5 higher."),
                q("Who must have a parent sign the form?",
                  "Every runner in the race",
                  "Runners younger than 16",
                  "Only children under 12",
                  "Runners who register online",
                  "B", "detail",
                  "Маягтад 16-аас доош насны гүйгчид эцэг эхээрээ гарын үсэг зуруулах ёстой гэжээ. 12 нас бол зөвхөн "
                  "хүүхдийн хөнгөлөлттэй төлбөрийн хязгаар тул C буруу.",
                  "Runners under 16 must have a parent sign below."),
            ],
        ),
    ],
    "upper": [
        words(
            "Economics",
            "The prisoner's dilemma is a situation in which two people acting in their own interest end up worse "
            "off than if they had cooperated. "
            "In t[he] classic ver[sion], two susp[ects] are quest[ioned] separately, a[nd] each i[s] offered a "
            "reduced sentence for betraying the other. "
            "Whatever the ot[her] does, betr[aying] seems t[he] safer cho[ice], yet if both betray, both are "
            "punished more heavily than if both had stayed silent. "
            "The model helps explain why rivals often fail to cooperate even when cooperation would benefit them "
            "all.",
            [
                "the — тодорхой артикль. «the classic version» — сонгодог хувилбар.",
                "version — хувилбар. «In the classic version» — сонгодог хувилбартаа.",
                "suspects — сэжигтнүүд. «two suspects» — хоёр сэжигтэн; олон тоо.",
                "questioned — байцаагдсан. «are questioned separately» — тус тусад нь байцаагдана; үйлдэгдэх хэв.",
                "and — ба. Хоёр бие даасан өгүүлбэрийг холбоно.",
                "is — «each is offered» — тус бүрд нь санал болгодог; «each» ганц тоо тул «is».",
                "other — нөгөө. «Whatever the other does» — нөгөө нь юу ч хийсэн.",
                "betraying — урвах. Өмнөх өгүүлбэрийн «for betraying the other»-той ижил үг; энд өгүүлбэрийн эзэн болжээ.",
                "the — тодорхой артикль. Харьцуулах зэргийн өмнө «the safer choice» — хоёроос илүү аюулгүй нь.",
                "choice — сонголт. «the safer choice» — илүү аюулгүй сонголт.",
            ],
        ),
        academic(
            "Linguistics",
            "Languages of the Hands",
            [
                "For centuries, the sign languages of deaf communities were dismissed as crude systems of gesture or "
                "as clumsy ways of spelling out spoken words. Linguists now reject both views. Sign languages are "
                "complete natural languages, with grammars as rich as those of any spoken tongue. Tellingly, they are "
                "not versions of the languages spoken around them: users of British and American Sign Language "
                "cannot easily understand each other, even though both countries speak English.",
                "Research beginning in the 1960s showed that signs, like spoken words, are built from a small set of "
                "meaningless units, here handshapes, locations, and movements, which combine according to rules. "
                "Grammar is expressed partly through space: a signer may place a person at a point to one side and "
                "later refer to that person simply by pointing there. Facial expressions also do grammatical work; "
                "raised eyebrows, for instance, can turn a statement into a yes-or-no question.",
                "Further evidence comes from childhood and the brain. Deaf children exposed to sign from birth pass "
                "through the same stages as hearing children learning speech, even \"babbling\" with their hands. "
                "Moreover, damage to the left side of the brain, which disrupts speech, impairs signing in similar "
                "ways, suggesting that the brain treats signing as language rather than as ordinary movement.",
            ],
            [
                q("Why does the author mention British and American Sign Language?",
                  "To show that sign languages are easy to learn",
                  "To argue that all sign languages share one grammar",
                  "To explain how signing spread from Britain to America",
                  "To show that sign languages do not depend on spoken ones",
                  "D", "purpose",
                  "1-р догол мөрөнд дохионы хэл эргэн тойрныхоо ярианы хэлний хувилбар биш гэж хэлээд, нотолгоо болгон "
                  "хоёр орон хоёулаа англиар ярьдаг ч Британи, Америкийн дохионы хэлийг хэрэглэгчид бие биеэ сайн "
                  "ойлгодоггүйг дурджээ. Тэд ойлголцдоггүй тул B буруу.",
                  "they are not versions of the languages spoken around them"),
                q('The word "dismissed" in the passage is closest in meaning to',
                  "treated as unimportant", "studied with great care", "banned by governments", "admired by many people",
                  "A", "vocabulary",
                  "«dismiss» гэдэг нь ач холбогдолгүй гэж үзэж, тоохгүй орхих гэсэн утгатай. Дохионы хэлийг удаан "
                  "хугацаанд бүдүүлэг дохио зангаа гэж дорд үзэж байсныг өгүүлбэр харуулна.",
                  "the sign languages of deaf communities were dismissed as crude systems of gesture"),
                q("What can be inferred about raised eyebrows in a sign language?",
                  "They express surprise and nothing else.",
                  "They take the place of the hands.",
                  "They can mark a sentence as a question.",
                  "They are used to spell out spoken words.",
                  "C", "inference",
                  "2-р догол мөрөнд нүүрний хувирал дүрмийн үүрэг гүйцэтгэдэг, жишээ нь хөмсөг өргөх нь өгүүлэх "
                  "өгүүлбэрийг «тийм/үгүй» асуулт болгож чадна гэжээ. Тиймээс энэ нь зөвхөн гайхшрал илэрхийлдэг гэсэн "
                  "A буруу.",
                  "raised eyebrows, for instance, can turn a statement into a yes-or-no question"),
                q("How does the third paragraph relate to the second paragraph?",
                  "It contradicts the research findings in the second paragraph.",
                  "It adds other kinds of evidence for the same overall claim.",
                  "It describes how the research in the second paragraph began.",
                  "It explains how the units in the second paragraph are combined.",
                  "B", "paragraph_relationship",
                  "2-р догол мөр дохионы бүтэц, дүрмээс нотолгоо өгсөн бол 3-р догол мөр «Further evidence» гэж "
                  "эхэлж, хүүхдийн хөгжил ба тархинаас нэмэлт нотолгоо авчирна. Аль аль нь дохионы хэл бүрэн хэл "
                  "гэдгийг дэмжинэ.",
                  "Further evidence comes from childhood and the brain."),
                q("According to the passage, what happens when the left side of the brain is damaged?",
                  "Signing usually becomes easier than speaking.",
                  "Speech is affected, but signing is not.",
                  "Both speech and signing can be harmed.",
                  "Ordinary movements stop, but signing improves.",
                  "C", "factual",
                  "3-р догол мөрөнд тархины зүүн талын гэмтэл яриаг алдагдуулдаг бөгөөд дохиог ч мөн адил байдлаар "
                  "алдагдуулдаг гэжээ. Тиймээс B буруу.",
                  "damage to the left side of the brain, which disrupts speech, impairs signing in similar ways"),
            ],
        ),
    ],
}
