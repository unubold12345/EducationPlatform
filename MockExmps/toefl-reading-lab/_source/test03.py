"""TOEFL Reading Lab test 03."""

from parts import academic, daily, q, words

TEST = {
    "number": 3,
    "summary": "Исгэх процесс, хүн амын тооллого, тариалан эрхэлдэг навч зүсэгч шоргоолж, нохойг гаршуулсан түүх болон өдөр тутмын 6 текст",
    "router": [
        words(
            "Food science",
            "Fermentation is a process in which tiny living things, such as yeast and bacteria, break down sugars "
            "in food. "
            "In br[ead], yeast fe[eds] on su[gar] and prod[uces] gas bub[bles] that make the dough rise. "
            "Bact[eria] turn mi[lk] into yog[urt] by chan[ging] its nat[ural] sugar into acid, which gives yogurt "
            "its sour taste. "
            "Fermentation also helps preserve food, because the acid it produces stops many harmful microbes from "
            "growing.",
            [
                "bread — талх. Өгүүлбэрийн төгсгөлд «the dough rise» гэсэн нь талхны зуурсан гурил хөөхийг заана.",
                "feeds — тэжээгддэг. «feeds on sugar» = элсэн чихрээр тэжээгддэг; ганц тооны эзэнтэй тул -s.",
                "sugar — сахар, чихэр. Мөөгөнцөр эхний өгүүлбэрт дурдсан «sugars»-ийг иддэг.",
                "produces — үүсгэдэг. «produces gas bubbles» = хийн бөмбөлөг үүсгэнэ.",
                "bubbles — бөмбөлгүүд. «gas bubbles» = хийн бөмбөлөг; тэдгээр нь зуурмагийг хөөлгөнө.",
                "Bacteria — бактери. Эхний өгүүлбэрт «yeast and bacteria» гэж дурдсан; энд тараг исгэдэг.",
                "milk — сүү. «turn milk into yogurt» = сүүг тараг болгох.",
                "yogurt — тараг. Сүүнээс бактерийн тусламжтай гардаг исгэлэн бүтээгдэхүүн.",
                "changing — өөрчлөх. «by changing ... into acid» = ...-г хүчил болгон хувиргаснаар.",
                "natural — байгалийн. «its natural sugar» = сүүний өөрийн агуулдаг сахар.",
            ],
        ),
        words(
            "Government",
            "A census is an official count of all the people living in a country at a particular time. "
            "In many coun[tries], it i[s] held ev[ery] ten ye[ars], and ea[ch] household mu[st] answer questions "
            "about age, work, and housing. "
            "The res[ults] are us[ed] to dec[ide] where n[ew] schools, roads, and hospitals should be built. "
            "Because the count is so large, many countries now let people answer census questions online.",
            [
                "countries — улс орнууд. «In many» гэсний дараа олон тооны нэр үг ирнэ.",
                "is — «it is held» = (тооллого) явагддаг; үйлдэгдэх хэвийн «be».",
                "every — бүр. «every ten years» = арван жил тутамд.",
                "years — жилүүд. «ten» гэсэн тооны дараа олон тооны хэлбэр.",
                "each — бүр, тус бүр. «each household» = өрх бүр.",
                "must — заавал ...ёстой. «must answer questions» = асуултад заавал хариулах ёстой.",
                "results — үр дүн. Тооллогын «results» нь дараа нь ашиглагддаг.",
                "used — ашиглагддаг. «are used to decide» = шийдвэр гаргахад ашиглагддаг.",
                "decide — шийдэх. «to decide where» = хаана ...-г шийдэх.",
                "new — шинэ. «new schools, roads, and hospitals» = шинэ сургууль, зам, эмнэлэг.",
            ],
        ),
        daily(
            "memo",
            "Read a memo.",
            """
MEMO
To: All staff, Lumen Design Group
From: Victor Achebe, Facilities Manager
Date: October 6
Subject: Fire drill on Thursday

We will hold a fire drill this Thursday, October 9, at 10:30 a.m. When the alarm sounds, stop work, leave your belongings, and walk to the parking lot across Grant Street. Do not use the elevators. The drill should take about 15 minutes. If you have a client meeting at that time, please move it to the afternoon.
""",
            [
                q("What is the purpose of the memo?",
                  "To announce that the elevators will be repaired",
                  "To tell employees about a practice evacuation",
                  "To ask staff to attend a safety training class",
                  "To report on how well a recent drill went",
                  "B", "purpose",
                  "Санамж бичигт энэ Пүрэв гарагт галын сургуулилт болох тул дохио дуугармагц ажлаа зогсоож гарахыг "
                  "заасан. Лифт хэрэглэхгүй гэсэн нь засварын тухай биш (A буруу).",
                  "We will hold a fire drill this Thursday, October 9, at 10:30 a.m."),
                q("What should employees with a client meeting at 10:30 a.m. on Thursday do?",
                  "Hold the meeting in the parking lot",
                  "Move the meeting to later that day",
                  "Invite the client to join the drill",
                  "Report the meeting to Victor Achebe",
                  "B", "detail",
                  "Санамжийн төгсгөлд тэр үед үйлчлүүлэгчтэй уулзалттай бол «please move it to the afternoon» буюу "
                  "үдээс хойш шилжүүлэхийг хүссэн.",
                  "If you have a client meeting at that time, please move it to the afternoon."),
            ],
        ),
        daily(
            "email",
            "Read an email.",
            """
To: Daniela Moreau
From: The Marigold Hotel, Reservations
Subject: Your updated booking

Dear Ms. Moreau,

As you requested, we have changed your reservation. You will now arrive on Friday, July 11, instead of Thursday, July 10, and leave on Sunday, July 13. Your room is a double room with a city view, at $140 per night. Because you made the change more than 48 hours in advance, there is no fee.

You mentioned that your flight lands late. Our front desk is open 24 hours, so you may check in at any time. However, if you expect to arrive after midnight, please call us on the day of arrival. Otherwise, the room may be given to another guest.

We look forward to welcoming you.

Reservations Team
""",
            [
                q("Why did the hotel send the email?",
                  "To confirm changes that a guest asked for",
                  "To tell a guest that her flight has been delayed",
                  "To ask a guest to pay a fee for changing dates",
                  "To offer a guest a room with a better view",
                  "A", "purpose",
                  "Имэйл «As you requested, we have changed your reservation» гэж эхэлдэг: зочны хүссэн өөрчлөлтийг "
                  "баталгаажуулж байна. 48 цагаас өмнө өөрчилсөн тул төлбөргүй (C буруу).",
                  "As you requested, we have changed your reservation."),
                q("How many nights will Ms. Moreau stay at the hotel?",
                  "One", "Two", "Three", "Four",
                  "B", "detail",
                  "Шинэ захиалгаар тэр 7-р сарын 11-нд (Баасан) ирж, 13-нд (Ням) гарна: Баасан, Бямба гарагийн хоёр шөнө. "
                  "Гурван шөнө нь хуучин захиалгаар (10-нд ирэх) байсан.",
                  "You will now arrive on Friday, July 11, instead of Thursday, July 10, and leave on Sunday, July 13."),
                q("What can be inferred about guests who arrive after midnight without calling?",
                  "They must pay an extra charge for checking in late.",
                  "They may find that their room is no longer free.",
                  "They have to wait until the front desk opens.",
                  "They will be moved to a room without a view.",
                  "B", "inference",
                  "2-р догол мөрөнд шөнө дундаас хойш ирэх бол утсаар мэдэгдэх ёстой, эс тэгвэл өрөөг өөр зочинд "
                  "өгч магадгүй гэжээ. Хүлээн авах хэсэг 24 цаг ажилладаг тул (C) буруу.",
                  "Otherwise, the room may be given to another guest."),
            ],
        ),
        daily(
            "text_messages",
            "Read a chain of text messages.",
            """
Aiko (6:10 p.m.): Dad's birthday is next Saturday. Should we take him out for dinner?
Ren (6:14 p.m.): Good idea. He loves that Korean barbecue place on Pine Avenue.
Aiko (6:15 p.m.): It's always full on weekends. I'll call tonight and book a table for four at 7:00.
Ren (6:17 p.m.): Four? Is Grandma coming too?
Aiko (6:18 p.m.): Yes, she's staying with us that week. Could you order the cake? I'll pay for dinner.
Ren (6:20 p.m.): Deal. I'll get one from the bakery near my office.
""",
            [
                q("Why does Ren write \"Four?\"",
                  "He wants to invite one of his friends to the dinner.",
                  "He thinks that the restaurant table is too small.",
                  "He did not know that their grandmother would come.",
                  "He believes that their father prefers a quiet meal.",
                  "C", "inference",
                  "Рен «Four? Is Grandma coming too?» гэж гайхаж асуусан, Айко «Yes» гэж хариулсан. Тэгэхээр эмээ нь "
                  "ирэхийг тэр мэдээгүй байжээ.",
                  "Four? Is Grandma coming too?"),
                q("What will Ren do for the birthday dinner?",
                  "Call the restaurant to book a table",
                  "Pay for everyone's meal",
                  "Pick up their grandmother",
                  "Buy a cake from a bakery",
                  "D", "detail",
                  "Айко бялуу захиалахыг хүсэхэд Рен ажлынхаа ойролцоох талх нарийн боовны газраас авна гэсэн. "
                  "Ширээ захиалах, оройн хоолны мөнгө төлөх нь Айкогийн үүрэг (A, B буруу).",
                  "I'll get one from the bakery near my office."),
            ],
        ),
        daily(
            "flyer",
            "Read a flyer.",
            """
MUSIC ON THE GREEN
Free Summer Concerts at Willow Park

Every Wednesday in July, 7:00 to 8:30 p.m.

July 2: The Brass Lanterns (jazz)
July 9: Sofía Marín Trio (Latin guitar)
July 16: Northwind (folk)
July 23: The City Youth Orchestra
July 30: Big Sky Band (country)

Bring a blanket or a folding chair. Food trucks will be parked near the main gate from 6:00 p.m. Pets are welcome on a leash.

If it rains, the concert will move to the Willow Park Community Hall. The hall has room for only 200 people, so please arrive early.
""",
            [
                q("What kind of music will be played on July 16?",
                  "Jazz", "Country", "Folk", "Latin guitar",
                  "C", "detail",
                  "Хуудсанд 7-р сарын 16-нд «Northwind (folk)» буюу ардын хөгжим тоглоно гэжээ.",
                  "July 16: Northwind (folk)"),
                q("What can be inferred about the concerts?",
                  "Fewer people can attend when the weather is wet.",
                  "Dogs and other pets must be left at home.",
                  "Tickets must be bought before each concert.",
                  "Each concert lasts for about three hours.",
                  "A", "inference",
                  "Бороо орвол тоглолт ердөө 200 хүний багтаамжтай танхимд шилжинэ, тиймээс бороотой үед цөөн хүн "
                  "үзэж чадна. Тоглолт үнэгүй тул (C), 1.5 цаг үргэлжлэх тул (D) буруу.",
                  "The hall has room for only 200 people, so please arrive early."),
                q("Which of the following is NOT mentioned in the flyer?",
                  "Where visitors can park their cars",
                  "What visitors can bring to sit on",
                  "Where visitors can buy food",
                  "Where the concert goes if it rains",
                  "A", "negative",
                  "Хуудсанд суух хөнжил, сандал, гол хаалганы дэргэдэх хоолны машин, бороотой үеийн танхимыг дурдсан. "
                  "Машины зогсоолын тухай огт бичээгүй.",
                  ""),
            ],
        ),
        academic(
            "Biology",
            "Ants That Farm",
            [
                "Leafcutter ants, found in warm parts of the Americas, are often seen marching in long lines, each "
                "worker carrying a piece of leaf larger than itself. It would be natural to assume that the ants eat "
                "these leaves, but they do not. Instead, they carry the pieces into their underground nests, where "
                "they use them to grow food.",
                "Inside the nest, smaller workers chew the leaf fragments into a soft pulp and spread it in special "
                "chambers. On this pulp grows a fungus that the ants tend with great care. The fungus breaks down the "
                "tough plant material, which the ants cannot digest themselves, and in return it produces tiny "
                "swellings rich in nutrients. These swellings are the colony's main food. When a young queen leaves "
                "to start a new colony, she carries a small piece of the fungus in her mouth.",
                "Like human farmers, the ants must deal with pests. A harmful mold can attack their gardens, so the "
                "ants carry bacteria on their bodies that produce chemicals which keep the mold under control. "
                "Workers also move waste to separate chambers away from the fungus. Thanks to this careful "
                "management, a single colony can grow to millions of ants.",
            ],
            [
                q("According to the passage, what do leafcutter ants do with the leaves they collect?",
                  "They eat them as soon as they reach the nest.",
                  "They use them to build the walls of the nest.",
                  "They store them as food for the dry season.",
                  "They use them to grow the fungus they eat.",
                  "D", "factual",
                  "1-р догол мөрөнд шоргоолж навчийг иддэггүй, харин «use them to grow food» гэжээ; 2-р догол мөрөнд "
                  "тэр хүнс нь навчны зутан дээр ургадаг мөөг гэж тайлбарласан.",
                  "they carry the pieces into their underground nests, where they use them to grow food"),
                q('The word "fragments" in the passage is closest in meaning to',
                  "layers", "pieces", "stems", "seeds",
                  "B", "vocabulary",
                  "«fragments» нь хэлтэрхий, жижиг хэсэг гэсэн утгатай: ажилчид авчирсан навчны хэсгүүдийг зажилдаг. "
                  "Хамгийн ойр нь «pieces».",
                  "smaller workers chew the leaf fragments into a soft pulp"),
                q("Why does the author mention that a young queen carries a piece of fungus in her mouth?",
                  "To suggest that queens collect more leaves than workers",
                  "To explain how a queen feeds the workers in the nest",
                  "To describe how the fungus spreads to other insects",
                  "To show that a new colony needs the fungus from the start",
                  "D", "purpose",
                  "2-р догол мөрөнд мөөг нь колонийн гол хүнс гэсэн. Шинэ колони үүсгэх хатан мөөгний хэсгийг авч явдаг "
                  "нь шинэ колони эхнээсээ энэ мөөгөнд түшиглэдгийг харуулна.",
                  "When a young queen leaves to start a new colony, she carries a small piece of the fungus in her "
                  "mouth."),
                q("What can be inferred about the bacteria on the ants' bodies?",
                  "They chew the leaves into a soft pulp.",
                  "They are the colony's main source of food.",
                  "The gardens might suffer from mold without them.",
                  "They are kept in chambers away from the fungus.",
                  "C", "inference",
                  "3-р догол мөрөнд бактери хортой хөгцийг хяналтад байлгах бодис ялгаруулдаг гэжээ, тэгэхээр бактери "
                  "байхгүй бол хөгц цэцэрлэгийг гэмтээж болно. Тусдаа камерт хадгалдаг нь бактери биш, хаягдал (D буруу).",
                  "the ants carry bacteria on their bodies that produce chemicals which keep the mold under control"),
                q("Which of the following is NOT mentioned as a task performed by leafcutter ants?",
                  "Storing seeds for the dry season",
                  "Moving waste to separate chambers",
                  "Carrying leaf pieces to the nest",
                  "Chewing leaves into pulp",
                  "A", "negative_factual",
                  "Эх бичвэрт навч зөөх (1-р догол мөр), навчийг зажилж зутан болгох (2-р), хаягдлыг тусдаа камерт "
                  "зөөх (3-р) ажлыг дурдсан. Үр хадгалах тухай огт байхгүй.",
                  ""),
            ],
        ),
    ],
    "lower": [
        words(
            "Physics",
            "A rainbow is an arc of colors that appears in the sky when sunlight shines through drops of rain. "
            "Each dr[op] acts li[ke] a sm[all] prism a[nd] splits wh[ite] light in[to] different colors. "
            "Red light be[nds] the le[ast] and vio[let] light be[nds] the most, so the colors spread out in order. "
            "To see a rainbow, you must stand with the Sun behind you and the rain in front of you.",
            [
                "drop — дусал. Эхний өгүүлбэрийн «drops of rain»; «Each» гэсний дараа ганц тоо.",
                "like — шиг, адил. «acts like a small prism» = жижиг призм шиг үйлчилнэ.",
                "small — жижиг. «a small prism» = жижигхэн призм; бороон дусал жижиг.",
                "and — ба, тэгээд. «acts like ... and splits» гэж хоёр үйл үгийг холбоно.",
                "white — цагаан. «white light» = цагаан гэрэл, нарны гэрэл.",
                "into — болгон, руу. «splits ... into different colors» = өөр өөр өнгө болгон хуваана.",
                "bends — хазайдаг, хугардаг. Улаан гэрэл хамгийн бага хугардаг; ганц тооны эзэн тул -s.",
                "least — хамгийн бага. «the least ... the most» = хамгийн бага ... хамгийн их.",
                "violet — ягаан, нил ягаан. Солонгын нөгөө захын өнгө, улаанаас эсрэг.",
                "bends — хугардаг. «violet light bends the most» = ягаан гэрэл хамгийн их хугардаг.",
            ],
        ),
        daily(
            "receipt",
            "Read a receipt.",
            """
BRANDT'S HARDWARE
480 Oak Valley Road
April 19, 11:42 a.m.

Paint roller set: $14.99
Painter's tape (2 @ $4.50): $9.00
Wall paint, 1 gallon: $32.00
Price match (wall paint): -$4.00
Subtotal: $51.99
Tax: $3.64
TOTAL: $55.63
Paid by: Cash

PRICE MATCH: We will match any lower price from another local store. Show us the other store's ad at the register. Price matches cannot be made after you have paid.
""",
            [
                q("Why was $4.00 taken off the price?",
                  "Another store had a lower price.",
                  "The paint was on sale that day.",
                  "The customer chose to pay in cash.",
                  "The customer bought two rolls of tape.",
                  "A", "detail",
                  "Баримтад ханын будгийн үнэ «Price match» гэж $4 хасагдсан, доор нь өөр дэлгүүрийн хямд үнийг "
                  "харуулбал тэр үнээр өгдөг гэжээ.",
                  "We will match any lower price from another local store."),
                q("What can be inferred about the customer?",
                  "The customer got a lower price on the roller set.",
                  "The customer asked for it before paying.",
                  "The customer did not need to show anything.",
                  "The customer used a price from an online store.",
                  "B", "inference",
                  "Баримтад «Price matches cannot be made after you have paid» гэжээ; үнэ тааруулалт хийгдсэн тул "
                  "худалдан авагч төлөхөөсөө өмнө хүссэн байна. Хямдрал будаг дээр хийгдсэн (A буруу).",
                  "Price matches cannot be made after you have paid."),
            ],
        ),
        daily(
            "review",
            "Read a review.",
            """
Spoke & Gear Bike Repair
Review by Marcus L. Rating: 4 out of 5

My bike's back wheel was bent after I hit a hole in the road, so I took it to Spoke & Gear on Tuesday. The mechanic, Yuki, looked at it right away and told me the price before starting: $45 for a new wheel and $20 for labor. She said it would be ready on Thursday, and it was.

The bike rides perfectly now, and Yuki even fixed my noisy brakes for free. The only problem is that the shop is very small, and I had to wait outside for 20 minutes when I picked up my bike. Still, I will definitely come back.
""",
            [
                q("Why did Marcus take his bike to the shop?",
                  "Its chain kept coming off.",
                  "Its brakes had stopped working.",
                  "It needed a regular checkup.",
                  "One of its wheels was damaged.",
                  "D", "detail",
                  "Сэтгэгдлийн эхэнд замын нүхэнд орсны дараа арын дугуй нь «bent» буюу муруйсан тул засварт өгсөн "
                  "гэжээ. Тоормос зүгээр л чимээ гаргадаг байсан (B буруу).",
                  "My bike's back wheel was bent after I hit a hole in the road"),
                q("How much did Marcus pay in total for the repair?",
                  "$65", "$45", "$20", "$85",
                  "A", "detail",
                  "Шинэ дугуй $45, ажлын хөлс $20, нийт $65. Тоормосыг «for free» засаж өгсөн тул нэмэлт төлбөргүй.",
                  "$45 for a new wheel and $20 for labor"),
                q("Which of the following is NOT something Marcus says about the shop?",
                  "The mechanic told him the price in advance.",
                  "There was not much room inside the shop.",
                  "The repair was finished on the promised day.",
                  "Its prices were lower than at other shops.",
                  "D", "negative",
                  "Маркус үнийг урьдчилан хэлсэн, амласан өдөр (Пүрэв) бэлэн болсон, газар нь жижиг гэж бичсэн. Бусад "
                  "засварын газраас хямд эсэхийг огт дурдаагүй.",
                  ""),
            ],
        ),
    ],
    "upper": [
        words(
            "Linguistics",
            "Linguistic relativity is the idea that the language a person speaks influences how that person thinks "
            "and perceives the world. "
            "The ext[reme] version, clai[ming] that lang[uage] fully deter[mines] thought, i[s] now lar[gely] "
            "rejected. "
            "How[ever], experiments sug[gest] milder eff[ects]: speakers o[f] languages that use compass directions "
            "instead of left and right are unusually good at knowing which way they face. "
            "Such findings suggest that language may not limit thought but can make certain distinctions habitual.",
            [
                "extreme — туйлын, хэт. «The extreme version» = онолын хамгийн хатуу хувилбар; «milder» гэсэнтэй эсрэг.",
                "claiming — гэж үздэг, батладаг. «claiming that ...» = ...гэж батлах.",
                "language — хэл. Догол мөрийн гол сэдэв: хэл сэтгэлгээг бүрэн тодорхойлдог гэсэн туйлын үзэл.",
                "determines — тодорхойлдог. «fully determines thought» = сэтгэлгээг бүрэн тодорхойлдог.",
                "is — «is now largely rejected» буюу одоо үндсэндээ үгүйсгэгддэг; үйлдэгдэх хэвийн туслах үйл үг.",
                "largely — ихэвчлэн, үндсэндээ. «largely rejected» = үндсэндээ үгүйсгэгдсэн.",
                "However — гэсэн хэдий ч. Өмнөх өгүүлбэрийн эсрэг санааг оруулна.",
                "suggest — илтгэдэг, харуулдаг. «experiments suggest» = туршилтууд ...-г илтгэнэ.",
                "effects — нөлөө. «milder effects» = илүү сул нөлөө.",
                "of — «speakers of languages» = ...хэлээр ярьдаг хүмүүс.",
            ],
        ),
        academic(
            "Anthropology",
            "From Wolf to Dog",
            [
                "Dogs were almost certainly the first animals that humans domesticated, and they were tamed long "
                "before anyone planted crops or herded sheep. Genetic studies show that dogs descend from an ancient "
                "population of wolves, and a dog buried alongside two people in Germany indicates that the partnership "
                "was well established at least fourteen thousand years ago. Exactly where and how it began, however, "
                "remains a matter of debate.",
                "One long-standing view holds that hunters captured wolf pups and raised them deliberately. A "
                "competing theory suggests that wolves largely domesticated themselves. According to this account, "
                "the boldest and least fearful wolves began scavenging near human camps, where leftover food gave them "
                "an advantage. Over many generations, natural selection favored animals that tolerated people, and the "
                "population gradually became tamer without anyone intending it.",
                "Support for the second idea comes partly from a long-running experiment in Russia, begun in the late "
                "1950s, in which foxes were bred only for their friendliness toward humans. Within a few decades, the "
                "tame foxes had developed floppy ears, curled tails, and spotted coats, traits that no one had "
                "selected directly. The results suggest that choosing for tameness alone can trigger a whole package "
                "of changes, which may explain why many domestic animals share similar features.",
            ],
            [
                q("What is the passage mainly about?",
                  "Different explanations of how dogs came to live with humans",
                  "The genetic differences between dogs and the wolves alive today",
                  "The methods used to date ancient animal burials",
                  "How scientists in Russia bred foxes to be pets",
                  "A", "main_idea",
                  "Эх бичвэр нохойг хэзээ гаршуулсныг дурдаад, анчид чонын бэлтрэг өсгөсөн гэх ба чоно өөрөө гаршсан гэх "
                  "хоёр онолыг харьцуулдаг. Үнэгний туршилт бол хоёр дахь онолыг дэмжих нотолгоо (D) төдий.",
                  ""),
                q('The word "trigger" in the passage is closest in meaning to',
                  "prevent", "hide", "slow down", "set off",
                  "D", "vocabulary",
                  "«trigger» нь өдөөх, эхлүүлэх гэсэн утгатай: зөвхөн номхныг сонгох нь олон өөрчлөлтийг өдөөдөг. "
                  "Хамгийн ойр нь «set off».",
                  "choosing for tameness alone can trigger a whole package of changes"),
                q("According to the second theory, what gave the boldest wolves an advantage?",
                  "Hunters fed them by hand.",
                  "People protected them from other predators.",
                  "They learned to hunt together with humans.",
                  "They could eat food left behind by people.",
                  "D", "factual",
                  "2-р догол мөрөнд зоригтой чононууд хүний хуарангийн ойролцоо хоол хайж, «leftover food gave them an "
                  "advantage» буюу үлдсэн хоол давуу тал өгсөн гэжээ. Энэ онолоор хүн санаатай тэжээгээгүй (A буруу).",
                  "the boldest and least fearful wolves began scavenging near human camps, where leftover food gave "
                  "them an advantage"),
                q("Why does the author describe the experiment with foxes?",
                  "To show that foxes were domesticated before dogs",
                  "To explain how ancient hunters raised wolf pups",
                  "To offer evidence for the theory of self-domestication",
                  "To argue that foxes are easier to train than dogs",
                  "C", "purpose",
                  "3-р догол мөр «Support for the second idea» гэж эхэлдэг: зөвхөн номхныг сонгоход л олон өөрчлөлт "
                  "гарсан нь чоно өөрөө гаршсан гэх онолыг дэмжих нотолгоо болно.",
                  "Support for the second idea comes partly from a long-running experiment in Russia"),
                q("What can be inferred about the floppy ears and curled tails of the tame foxes?",
                  "They made the foxes less willing to approach humans.",
                  "The researchers chose foxes with these traits on purpose.",
                  "They appeared as a side effect of breeding for tameness.",
                  "They were already common among foxes in the wild.",
                  "C", "inference",
                  "3-р догол мөрөнд эдгээр шинжийг «no one had selected directly» гэжээ; судлаачид зөвхөн номхныг "
                  "сонгосон тул эдгээр нь дагалдан гарсан үр дагавар. Санаатай сонгосон (B) нь эсрэгээрээ.",
                  "traits that no one had selected directly"),
            ],
        ),
    ],
}
