"""TOEFL Reading Lab test 07."""

from parts import academic, daily, q, words

TEST = {
    "number": 7,
    "summary": "Үрэлт, олон нийтийн санхүүжилт, залуу амьтдын тоглоом, далайн усыг ундны ус болгох арга болон өдөр тутмын 6 текст",
    "router": [
        words(
            "Physics",
            "Friction is a force that slows things down when two surfaces rub against each other. "
            "Without fric[tion], our sh[oes] would sl[ip] on t[he] ground, a[nd] a mov[ing] car co[uld] not "
            "st[op]. "
            "However, friction al[so] produces he[at] and gradually wears surfaces down. "
            "This is why the moving parts of engines and bicycles need oil, which lets them slide past each "
            "other more easily.",
            [
                "friction — үрэлт. Эхний өгүүлбэрт тодорхойлсон хүчийг «Without friction» буюу «үрэлтгүй бол» гэж дахин дурджээ.",
                "shoes — гутал. «our shoes would slip on the ground» — гутал маань газар гулсах байсан; олон тоо.",
                "slip — гулсах. Үрэлт байхгүй бол газар дээр гулсана; «would»-ийн дараа үйл үгийн үндсэн хэлбэр.",
                "the — тодорхой артикль. «on the ground» — газар дээр гэсэн тогтмол хэллэг.",
                "and — ба. Үрэлтгүй үед гарах хоёр үр дагаврыг холбож буй холбоос.",
                "moving — хөдөлж буй. «a moving car» — явж буй машин; нэр үгийн өмнөх -ing тодотгол.",
                "could — чадах. «could not stop» — зогсож чадахгүй байх байсан; «would»-тэй зэрэгцэх модаль үйл үг.",
                "stop — зогсох. Хөдөлж буй машин үрэлтгүй бол зогсож чадахгүй.",
                "also — бас. «However» гэж эхэлсэн өгүүлбэрт үрэлтийн бас нэг үр дагаврыг нэмж хэлнэ.",
                "heat — дулаан. Гадаргуу үрэлдэхэд дулаан ялгардаг; «produces» үйл үгийн тусагдахуун.",
            ],
        ),
        words(
            "Business",
            "Crowdfunding is a way of paying for a project by collecting small amounts of money from a large "
            "number of people, usually through the internet. "
            "Crea[tors] present th[eir] idea onl[ine] and inv[ite] members o[f] the pub[lic] to sup[port] it. "
            "Supporters w[ho] give mo[ney] often rec[eive] a reward, such as an early copy of the product. "
            "If a project does not raise enough money by its deadline, many websites return the money to the "
            "supporters.",
            [
                "Creators — бүтээгчид. Өгүүлбэрийн эзэн; шинэ санаагаа танилцуулж буй хүмүүс, олон тоо.",
                "their — тэдний. «their idea» — бүтээгчдийн өөрсдийн санаа; «idea» ганц тоо тул «these» тохирохгүй.",
                "online — онлайнаар, интернэтээр. Эхний өгүүлбэрт «through the internet» гэсэнтэй ижил утга.",
                "invite — урих. «invite … to support it» — дэмжихийг урих бүтэц; «and»-аар «present»-тэй холбогдсон үйл үг.",
                "of — -ын. «members of the public» — олон нийтийн гишүүд, энгийн хүмүүс.",
                "public — олон нийт. «the public» — нийт хүмүүс; «members of the public» тогтмол хэллэг.",
                "support — дэмжих. «to support it» — үүнийг дэмжих; «to»-гийн дараах үйл үг.",
                "who — …дог/дэг (хүн) гэсэн утгатай, хүнийг заах холбоо үг. «Supporters who give money» — мөнгө өгдөг дэмжигчид.",
                "money — мөнгө. Эхний өгүүлбэрт дурдсанчлан дэмжигчид бага хэмжээний мөнгө өгдөг.",
                "receive — хүлээн авах. Дэмжигчид шагнал хүлээн авдаг; «often»-ы дараах үйл үг.",
            ],
        ),
        daily(
            "memo",
            "Read a memo.",
            """
MEMO
To: All staff
From: Owen Brandt, Finance Department
Date: September 8
Subject: New expense-report system

Starting October 1, all expense reports must be submitted through ClaimPath, our new online system. Paper forms will no longer be accepted after September 30. To submit a claim, take a photo of each receipt with your phone and upload it to the app. Training sessions will be held on September 22 and 24 in Conference Room B. Please sign up for one with your team leader.
""",
            [
                q("What is the main purpose of the memo?",
                  "To ask employees to keep paper copies of all their receipts",
                  "To invite staff to a meeting about the company's budget",
                  "To tell employees about a change in how expenses are reported",
                  "To remind staff that expense reports are due on September 30",
                  "C", "purpose",
                  "Санамж бичгийн эхэнд 10-р сарын 1-ээс зардлын тайланг шинэ онлайн «ClaimPath» системээр илгээнэ "
                  "гэж мэдэгджээ. 9-р сарын 30 бол цаасан маягт хүлээн авах сүүлийн өдөр болохоос тайлан өгөх "
                  "хугацаа биш тул D буруу.",
                  "Starting October 1, all expense reports must be submitted through ClaimPath, our new online "
                  "system."),
                q("What should employees do with their receipts under the new system?",
                  "Upload photos of them to an app",
                  "Mail them to the Finance Department",
                  "Attach them to a paper expense form",
                  "Give them to their team leader",
                  "A", "detail",
                  "Шинэ системд баримт бүрийн зургийг утсаараа авч, аппликейшнд оруулна гэжээ. Багийн ахлагчаар "
                  "зөвхөн сургалтад бүртгүүлдэг тул D, цаасан маягтыг хүлээн авахаа больсон тул C буруу.",
                  "take a photo of each receipt with your phone and upload it to the app"),
            ],
        ),
        daily(
            "email",
            "Read an email.",
            """
To: Rafael Mendes
From: Northgate Car Rental
Subject: Reservation confirmed: pickup on June 14

Dear Mr. Mendes,

Thank you for your reservation. Your compact car will be ready for pickup at our Airport Road office on Saturday, June 14, at 10:00 a.m. Please bring your driver's license and the credit card you used to book.

The car will have a full tank of fuel. Please return it full as well. If you do not, we will refill it for you at $6 per gallon, which is more than most nearby gas stations charge. You may also choose our prepaid fuel option at pickup. With this option, you pay for a full tank in advance and can return the car with any amount of fuel left.

Our office is open from 7:00 a.m. to 9:00 p.m. every day.

Northgate Car Rental
""",
            [
                q("What is the main purpose of the email?",
                  "To tell Mr. Mendes that his car will be ready a day late",
                  "To ask Mr. Mendes to choose a different pickup office",
                  "To explain why Mr. Mendes was charged $6 for fuel",
                  "To confirm a booking and explain the rules about fuel",
                  "D", "purpose",
                  "Имэйлд захиалгыг (6-р сарын 14, 10:00 цаг) баталгаажуулаад, дараа нь шатахууны дүрмийг "
                  "тайлбарласан. 6 доллар бол машиныг дүүргэлгүй буцаасан үед нэг галлон тутамд авах төлбөр тул C "
                  "буруу.",
                  "Your compact car will be ready for pickup at our Airport Road office on Saturday, June 14, at "
                  "10:00 a.m."),
                q("What can be inferred about the prepaid fuel option?",
                  "It costs $6 for each gallon in the tank.",
                  "It saves the renter from refilling the tank.",
                  "It must be chosen when the reservation is made.",
                  "It is included in the price of every compact car.",
                  "B", "inference",
                  "Урьдчилан төлөх сонголтоор бүтэн савны үнийг урьдчилж төлөөд, машиныг хэдий хэмжээний "
                  "шатахуунтай ч буцааж болно. Тэгэхээр буцаахын өмнө сав дүүргэх шаардлагагүй. Энэ сонголтыг «at "
                  "pickup» буюу машин авахдаа сонгодог тул C буруу.",
                  "you pay for a full tank in advance and can return the car with any amount of fuel left"),
                q("What does Mr. Mendes need to bring when he picks up the car?",
                  "The card he booked with",
                  "A copy of his airline ticket",
                  "A receipt from a gas station",
                  "A letter showing his home address",
                  "A", "detail",
                  "Эхний догол мөрөнд жолооны үнэмлэх болон захиалга хийсэн кредит картаа авчрахыг хүссэн. Онгоцны "
                  "тийз, шатахуун түгээх станцын баримт, гэрийн хаягийн тухай дурдаагүй.",
                  "Please bring your driver's license and the credit card you used to book."),
            ],
        ),
        daily(
            "text_messages",
            "Read a chain of text messages.",
            """
Jonah (7:48 a.m.): The heater stopped working last night. It's freezing in here!
Aiko (7:51 a.m.): Did you try turning it off and on again?
Jonah (7:52 a.m.): Twice. The light comes on, but no warm air comes out.
Aiko (7:55 a.m.): I'll email the landlord on my way to class. Can you stay home this afternoon in case someone comes to fix it?
Jonah (7:56 a.m.): I have a lab until 2:00, but I'll come straight back after that.
Aiko (7:57 a.m.): Thanks! There's an extra blanket in my closet.
""",
            [
                q("What is wrong with the heater?",
                  "It makes a loud noise at night.",
                  "Its light will not turn on.",
                  "It does not blow out warm air.",
                  "It turns itself off every hour.",
                  "C", "detail",
                  "Жона халаагчийн гэрэл асдаг ч «no warm air comes out» буюу дулаан агаар гарахгүй байна гэжээ. "
                  "Гэрэл асдаг тул B буруу.",
                  "The light comes on, but no warm air comes out."),
                q("What will Jonah most likely do this afternoon?",
                  "Send an email to the landlord",
                  "Stay at his lab until the evening",
                  "Buy a new blanket at a store",
                  "Wait at home after his lab has ended",
                  "D", "inference",
                  "Жона 2 цаг хүртэл лабораторид байгаад шууд гэртээ ирнэ гэжээ; Айко түүнийг засварчин ирж магадгүй "
                  "тул үдээс хойш гэртээ байгаарай гэж гуйсан. Байрны эзэнд Айко өөрөө имэйл бичнэ тул A буруу.",
                  "I have a lab until 2:00, but I'll come straight back after that."),
            ],
        ),
        daily(
            "webpage",
            "Read a web page.",
            """
ASHGROVE PUBLIC LIBRARY
Museum Pass Program

Library card holders can borrow free passes to six local museums and gardens. Each pass admits two adults and up to three children.

How it works:
- Reserve a pass online up to 30 days ahead, or ask at the front desk.
- Pick up your pass on the day before or the morning of your visit.
- Return the pass by 5:00 p.m. on the day after your visit. A $10 late fee is charged for each day a pass is late.

Rules:
- You may borrow one pass per week.
- Passes cannot be renewed or given to other people.
- If you lose a pass, you will be charged its replacement cost of $40.
""",
            [
                q("How many people can visit a museum with one pass?",
                  "One adult and as many as four children",
                  "Two adults and up to three children",
                  "Three adults and no children",
                  "Two adults but no children",
                  "B", "detail",
                  "Нэг тасалбар хоёр насанд хүрэгч, гурав хүртэлх хүүхдийг оруулна гэжээ. Хүүхэд оруулах боломжтой "
                  "тул D, насанд хүрэгч хоёроос илүүгүй тул C буруу.",
                  "Each pass admits two adults and up to three children."),
                q("A patron uses a pass to visit a museum on a Saturday. When must the pass be returned?",
                  "By 5:00 p.m. on Sunday",
                  "By 5:00 p.m. on Saturday",
                  "Before the library opens on Saturday",
                  "Within 30 days of the visit",
                  "A", "inference",
                  "Тасалбарыг очсоны дараагийн өдрийн 17:00 цаг гэхэд буцаах ёстой. Бямба гарагт очсон бол ням "
                  "гарагийн 17:00 цаг хүртэл буцаана; 30 хоног бол урьдчилан захиалах хугацаа тул D буруу.",
                  "Return the pass by 5:00 p.m. on the day after your visit."),
                q("Which of the following is NOT allowed by the library's rules?",
                  "Reserving a pass three weeks before a visit",
                  "Picking up a pass on the morning of a visit",
                  "Letting a friend use a pass you borrowed",
                  "Borrowing a pass to visit a garden",
                  "C", "negative",
                  "Дүрэмд тасалбарыг сунгах, бусдад өгөх боломжгүй гэжээ. 30 хоногийн өмнө захиалах, очих өдрийн "
                  "өглөө авах, цэцэрлэгт хүрээлэнгийн тасалбар авах нь бүгд зөвшөөрөгдсөн.",
                  ""),
            ],
        ),
        academic(
            "Animal behavior",
            "Why Young Animals Play",
            [
                "Young animals of many species spend a surprising amount of time playing. Kittens pounce on leaves, "
                "young goats leap and twist in the air, and puppies wrestle for hours. Because play uses energy and "
                "can lead to injuries, and because playing animals pay less attention to danger, biologists have long "
                "asked why it is so common.",
                "One traditional answer is that play is practice for adult life. A kitten that stalks a ball of "
                "string seems to be rehearsing the skills it will later need to hunt. Yet the evidence is mixed: in "
                "some studies, cats that had few chances to play as kittens still became capable hunters. For this "
                "reason, many researchers now think that play does something more general. By putting themselves in "
                "unpredictable situations, such as landing awkwardly or being knocked over, young animals may learn "
                "to stay calm and recover quickly when things go wrong.",
                "Play also seems to build social skills. When dogs play-fight, they use special signals, such as "
                "lowering the front of the body while keeping the rear up, to show that their bites are not serious. "
                "Larger animals often hold back when playing with smaller ones and sometimes let them win. In this "
                "way, young animals learn how to cooperate and how to judge the strength of others.",
            ],
            [
                q("According to the passage, why have biologists found play puzzling?",
                  "It is seen in very few kinds of animals.",
                  "Young animals play for only a few minutes a day.",
                  "It makes young animals more alert to danger.",
                  "It has real costs for the animals that do it.",
                  "D", "factual",
                  "1-р догол мөрөнд тоглох нь эрч хүч зарцуулж, гэмтэл учруулж болох, тоглож буй амьтад аюулд бага "
                  "анхаардаг гэжээ. «pay less attention to danger» гэсэн нь C-гийн эсрэг, «many species» гэсэн тул A "
                  "буруу.",
                  "Because play uses energy and can lead to injuries, and because playing animals pay less attention "
                  "to danger"),
                q('The word "rehearsing" in the passage is closest in meaning to',
                  "forgetting", "practicing", "watching", "inventing",
                  "B", "vocabulary",
                  "«rehearse» гэдэг нь ямар нэг зүйлийг жинхэнэ хийхээс өмнө давтан бэлтгэх, дасгал хийх гэсэн "
                  "утгатай. Зулзага утсан бөмбөг мөшгөхдөө хожим ан хийхэд хэрэгтэй чадвараа дадлагажуулж байна.",
                  "seems to be rehearsing the skills it will later need to hunt"),
                q("What can be inferred from the studies of cats that had few chances to play?",
                  "Kittens that do not play cannot learn to hunt.",
                  "The kittens in the studies spent most of their time playing.",
                  "Play may not be the main way that cats learn to hunt.",
                  "The studies proved that play has no purpose at all.",
                  "C", "inference",
                  "2-р догол мөрөнд бага тоглож өссөн муурнууд ч чадварлаг анчин болсон гэжээ. Тиймээс ан хийж сурах "
                  "гол арга нь тоглоом биш байж болно гэж дүгнэнэ. Тоглоом зайлшгүй байсан бол тэд анчин болохгүй "
                  "байх байсан тул A буруу.",
                  "in some studies, cats that had few chances to play as kittens still became capable hunters"),
                q("Why does the author mention landing awkwardly or being knocked over?",
                  "To give examples of unexpected events in play",
                  "To describe the injuries that make play dangerous",
                  "To show how kittens catch the animals they hunt",
                  "To explain why larger animals let smaller ones win",
                  "A", "purpose",
                  "Зохиогч эвгүй газардах, түлхэгдэж унах зэргийг «unpredictable situations» буюу гэнэтийн нөхцөлийн "
                  "жишээ болгон дурджээ. Эдгээр нь тоглоомын аюулыг бус, амьтад хэрхэн тайван байж сурдгийг харуулах "
                  "тул B буруу.",
                  "By putting themselves in unpredictable situations, such as landing awkwardly or being knocked "
                  "over"),
                q("Which of the following is NOT mentioned as something animals do during social play?",
                  "Use signals to show that their bites are not serious",
                  "Allow smaller partners to win",
                  "Hold back their strength",
                  "Share food after the game ends",
                  "D", "negative_factual",
                  "3-р догол мөрөнд нохойнууд хазалт нь ноцтой биш гэдгийг дохиогоор илэрхийлдэг, том амьтад хүчээ "
                  "барьж, заримдаа жижиг амьтдад хожиж өгдөг гэжээ. Тоглосны дараа хоол хуваалцах тухай дурдаагүй.",
                  ""),
            ],
        ),
    ],
    "lower": [
        words(
            "History of technology",
            "The wheel, which was invented more than five thousand years ago, is one of the most important "
            "inventions in human history. "
            "Early whe[els] were ma[de] from so[lid] pieces o[f] wood a[nd] were ve[ry] heavy. "
            "Later, peo[ple] made lig[hter] wheels wi[th] spokes, wh[ich] helped carts move faster. "
            "Today, wheels are found everywhere, from bicycles and cars to shopping carts and office chairs.",
            [
                "wheels — дугуйнууд. «Early wheels» — эртний дугуйнууд; олон тоо, «were» үйл үгтэй тохирно.",
                "made — хийсэн. «were made from» — …-аар хийгдсэн гэсэн үйлдэгдэх хэв.",
                "solid — цул, бүтэн. «solid pieces of wood» — модны цул хэсгүүд.",
                "of — -ын. «pieces of wood» — модны хэсгүүд.",
                "and — ба. Хоёр шинжийг холбож буй холбоос.",
                "very — маш, их. «very heavy» — маш хүнд; тэмдэг нэрийн утгыг чангатгадаг үг.",
                "people — хүмүүс. «Later, people made…» — хожим хүмүүс … хийсэн; өгүүлбэрийн эзэн.",
                "lighter — илүү хөнгөн. Өмнөх өгүүлбэрийн «very heavy» дугуйтай харьцуулж байна.",
                "with — -тай. «wheels with spokes» — хигээстэй дугуй.",
                "which — энэ нь. Өмнөх хэсгийг тайлбарлах «, which…» холбоо үг.",
            ],
        ),
        daily(
            "notice",
            "Read a notice.",
            """
LOST AND FOUND

Did you leave something behind? Items found in the Hollis Park Community Center are kept at the front desk for 30 days. To collect an item, describe it to a staff member and show a photo ID. Wallets, phones, and keys are kept in a locked drawer. After 30 days, clothing is given to a local charity, and other items are thrown away.

Front desk hours: Monday to Saturday, 8:00 a.m. to 9:00 p.m.
""",
            [
                q("What must people do to get back a lost item?",
                  "Fill out a form on the center's website",
                  "Describe the item and show an ID card",
                  "Pay a small fee at the front desk",
                  "Call the center before they come",
                  "B", "detail",
                  "Мэдэгдэлд эд зүйлээ авахын тулд ажилтанд түүнийгээ тайлбарлаж, зурагтай үнэмлэх үзүүлнэ гэжээ.",
                  "To collect an item, describe it to a staff member and show a photo ID."),
                q("What happens to a lost jacket after 30 days?",
                  "It is thrown away.",
                  "It is kept in a locked drawer.",
                  "It is sold at the front desk.",
                  "It is given to a charity.",
                  "D", "detail",
                  "30 хоногийн дараа хувцсыг буяны байгууллагад өгч, бусад зүйлийг хаядаг гэжээ. Хүрэм бол хувцас "
                  "тул буяны байгууллагад очно; хаягдах нь бусад эд зүйл тул A буруу.",
                  "After 30 days, clothing is given to a local charity"),
            ],
        ),
        daily(
            "review",
            "Read an online review.",
            """
Harbor View Hostel
Review by Lena M. (3 out of 5 stars)

I stayed here for three nights in July. The location is excellent: the hostel is a five-minute walk from the train station and close to the beach. The staff were friendly and gave me a free map of the city. Breakfast (bread, fruit, and coffee) is included in the price.

However, my room had eight beds, and it was very noisy at night. The showers were clean, but there was hot water only in the morning. Also, the Wi-Fi did not work in the bedrooms, only in the lobby.

It is a good choice if you want a cheap place near the beach, but bring earplugs!
""",
            [
                q("What does Lena say about the hostel's location?",
                  "It is near both the station and the beach.",
                  "It is far from the center of the city.",
                  "It is next to a busy airport.",
                  "It is a long walk from the nearest train station.",
                  "A", "detail",
                  "Сэтгэгдэлд буудал галт тэрэгний буудлаас таван минутын зайтай, далайн эрэгт ойрхон гэжээ. "
                  "Тиймээс D буруу.",
                  "the hostel is a five-minute walk from the train station and close to the beach"),
                q("Which of the following is NOT a problem that Lena mentions?",
                  "A noisy room at night",
                  "No hot water in the evening",
                  "Dirty showers",
                  "No Wi-Fi in the bedrooms",
                  "C", "negative",
                  "Шүршүүр «clean» буюу цэвэрхэн байсан гэж бичжээ. Шуугиантай өрөө, оройн цагаар халуун усгүй, "
                  "унтлагын өрөөнд Wi-Fi ажиллахгүй байсан нь бүгд дурдагдсан асуудлууд.",
                  ""),
                q("Who would Lena most likely recommend the hostel to?",
                  "Someone who needs to work online in the bedroom",
                  "A traveler who wants a cheap place near the beach",
                  "A guest who wants a private and quiet room",
                  "Someone who likes to take hot showers at night",
                  "B", "inference",
                  "Сүүлийн өгүүлбэрт далайн эрэгт ойрхон хямд газар хайж байгаа бол сайн сонголт гэжээ. Унтлагын "
                  "өрөөнд Wi-Fi ажиллахгүй тул A, өрөө найман ортой, шуугиантай тул C буруу.",
                  "It is a good choice if you want a cheap place near the beach"),
            ],
        ),
    ],
    "upper": [
        words(
            "Physics",
            "The Doppler effect is the change in a wave's frequency that occurs when its source and an observer "
            "move relative to each other. "
            "As a[n] ambulance appro[aches], the so[und] waves o[f] its si[ren] are compr[essed], so list[eners] "
            "hear a higher pitch; as it drives away, the pitch falls. "
            "Astronomers u[se] the sa[me] principle wi[th] light: the light of a star moving away from Earth is "
            "shifted toward the red end of the spectrum. "
            "Measuring the size of this shift reveals how fast the star is moving away.",
            [
                "an — тодорхойгүй артикль. «ambulance» эгшгээр эхэлсэн тул «a» биш «an» орно.",
                "approaches — ойртох. «As an ambulance approaches» — түргэн тусламж ойртох үед; «drives away»-тэй эсрэгцэнэ.",
                "sound — дуу. «sound waves» — дууны долгион.",
                "of — -ын. «waves of its siren» — дуут дохионы долгион.",
                "siren — дуут дохио. Түргэн тусламжийн машины дуут дохиог «its siren» гэжээ.",
                "compressed — шахагдсан. Ойртох үед долгион шахагдаж ая өндөрсдөг; «are … compressed» үйлдэгдэх хэв.",
                "listeners — сонсогчид. «hear a higher pitch» — өндөр ая сонсдог хүмүүс; олон тоо.",
                "use — ашиглах. «Astronomers use the same principle» — одон орончид ижил зарчмыг ашигладаг.",
                "same — ижил. «the same principle» — дууны жишээнийхтэй ижил зарчим.",
                "with — -тай, -д. «with light» — гэрэлд хэрэглэх.",
            ],
        ),
        academic(
            "Engineering",
            "Drinking Water from the Sea",
            [
                "Nearly all of the water on Earth is in the oceans, yet it is far too salty for people to drink or "
                "for farmers to use on crops. For countries with little rain and few rivers, removing salt from "
                "seawater, a process known as desalination, has therefore become an attractive option. Several dry "
                "nations in the Middle East already obtain a large share of their drinking water in this way.",
                "The oldest method imitates the natural water cycle: seawater is heated until it evaporates, and the "
                "vapor is then cooled so that it condenses as fresh water, leaving the salt behind. Most new plants, "
                "however, rely on reverse osmosis, in which seawater is forced at high pressure through membranes "
                "with pores so small that water molecules pass through but salt is held back. Because it avoids the "
                "expense of boiling large volumes of water, reverse osmosis generally consumes far less energy.",
                "Even so, desalination remains costly, and it has environmental drawbacks. Besides fresh water, "
                "every plant produces a concentrated salty liquid called brine, which is usually pumped back into "
                "the sea. Where it is not spread out properly, this dense brine can sink to the seabed and harm the "
                "organisms living there. Engineers are therefore designing outlets that mix brine rapidly with the "
                "surrounding water.",
            ],
            [
                q("According to the passage, why does reverse osmosis usually use less energy than the older method?",
                  "It avoids boiling large amounts of water.",
                  "It removes the salt without using any pressure.",
                  "It produces no brine as a waste product.",
                  "It allows salt to pass through its membranes.",
                  "A", "factual",
                  "2-р догол мөрөнд урвуу осмос их хэмжээний усыг буцалгах зардлаас зайлсхийдэг тул хамаагүй бага "
                  "эрчим хүч зарцуулдаг гэжээ. Энэ арга өндөр даралт ашигладаг тул B, бүх үйлдвэр давсны өтгөн "
                  "уусмал гаргадаг тул C буруу.",
                  "Because it avoids the expense of boiling large volumes of water, reverse osmosis generally consumes "
                  "far less energy."),
                q('The word "imitates" in the passage is closest in meaning to',
                  "replaces", "speeds up", "copies", "depends on",
                  "C", "vocabulary",
                  "«imitate» гэдэг нь дууриах, хуулбарлах гэсэн утгатай. Хамгийн эртний арга ус ууршиж, хөрөөд дахин "
                  "ус болдог байгалийн эргэлтийг давтдаг тул «copies» тохирно.",
                  "The oldest method imitates the natural water cycle"),
                q("What can be inferred about brine?",
                  "It is lighter than ordinary seawater.",
                  "It is produced only by the older heating method.",
                  "It can be released safely anywhere along a coast.",
                  "Its effects depend partly on the way it is released.",
                  "D", "inference",
                  "3-р догол мөрөнд давсны уусмалыг зохих ёсоор тараахгүй бол далайн ёроолд живж, тэнд амьдардаг "
                  "организмд хор хүргэж болно гэжээ. Тэгэхээр нөлөө нь хэрхэн гаргаж буйгаас хамаарна. «dense» буюу "
                  "нягт, живдэг тул A буруу.",
                  "Where it is not spread out properly, this dense brine can sink to the seabed and harm the "
                  "organisms living there."),
                q("How does the third paragraph relate to the second paragraph?",
                  "It describes a third method that is cheaper than both methods in the second paragraph.",
                  "It discusses problems that remain despite the methods described in the second paragraph.",
                  "It explains why most new plants still use the method that heats seawater.",
                  "It shows that reverse osmosis harms sea life more than the older method does.",
                  "B", "paragraph_relationship",
                  "2-р догол мөрөнд давсыг ялгах хоёр аргыг тайлбарласан бол 3-р догол мөр «Even so» гэж эхэлж, эдгээр "
                  "аргын үед ч хэвээр үлддэг өртөг, байгаль орчны сөрөг талыг авч үзнэ. Шинэ үйлдвэрүүд урвуу осмос "
                  "ашигладаг тул C буруу.",
                  "Even so, desalination remains costly, and it has environmental drawbacks."),
                q("Why does the author mention dry nations in the Middle East?",
                  "To identify the region where the heating method was invented",
                  "To show that desalination is too costly for most countries",
                  "To illustrate that some countries already rely on desalination",
                  "To give an example of places where brine has harmed sea life",
                  "C", "purpose",
                  "Зохиогч Ойрхи Дорнодын хуурай орнууд ундны усныхаа ихээхэн хэсгийг ийм аргаар аль хэдийн гаргаж "
                  "авдгийг дурдаж, давсгүйжүүлэлт бодитоор хэрэглэгдэж байгааг харуулжээ.",
                  "Several dry nations in the Middle East already obtain a large share of their drinking water in "
                  "this way."),
            ],
        ),
    ],
}
