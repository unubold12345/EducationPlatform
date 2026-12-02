"""TOEFL Reading Lab test 08."""

from parts import academic, daily, q, words

TEST = {
    "number": 8,
    "summary": "Цусны эргэлт, бартер, зааны нам дуу, санах ойн ордны арга болон өдөр тутмын 6 текст",
    "router": [
        words(
            "Biology",
            "The circulatory system is the network that carries blood around the body. "
            "The he[art], a str[ong] muscle i[n] the ch[est], pumps bl[ood] through tu[bes] called blood "
            "vessels. "
            "Arteries ca[rry] blood aw[ay] from t[he] heart, a[nd] veins bring it back. "
            "Along the way, the blood delivers oxygen and food to the body's cells and removes waste such as "
            "carbon dioxide. "
            "At rest, a healthy adult heart usually beats between 60 and 100 times a minute.",
            [
                "heart — зүрх. «a strong muscle in the chest» гэсэн тайлбар цээжинд байдаг хүчтэй булчинг, өөрөөр хэлбэл зүрхийг заана.",
                "strong — хүчтэй. «muscle» нэр үгийн өмнөх тэмдэг нэр: хүчтэй булчин.",
                "in — дотор. «in the chest» — цээжинд.",
                "chest — цээж. Зүрх цээжний хөндийд байрладаг.",
                "blood — цус. Зүрх цус шахдаг; эхний өгүүлбэрт ч «carries blood» гэж дурдсан.",
                "tubes — хоолойнууд. «tubes called blood vessels» — судас гэж нэрлэгддэг хоолойнууд; олон тоо.",
                "carry — зөөх. «Arteries carry blood away…» — артери цусыг зүрхнээс холдуулан зөөдөг.",
                "away — холдуулан. «away from the heart» — зүрхнээс гадагш; «bring it back»-тай эсрэгцэнэ.",
                "the — тодорхой артикль. «the heart» — дээр дурдсан зүрх.",
                "and — ба. Артери ба венийн үүргийг холбож буй холбоос.",
            ],
        ),
        words(
            "Economics",
            "Barter is the direct exchange of goods or services without the use of money. "
            "A far[mer] might, f[or] example, tr[ade] a sa[ck] of pota[toes] for a pair of shoes. "
            "The ma[in] problem wi[th] this sys[tem] is th[at] each per[son] must want what the other offers. "
            "Economists call this requirement a double coincidence of wants, and it helps explain why most "
            "societies eventually adopted money.",
            [
                "farmer — тариачин. Төмс ургуулдаг хүн; «A farmer might…» — тариачин … байж магадгүй.",
                "for — жишээ нь. «for example» тогтмол хэллэг.",
                "trade — солилцох. «trade … for a pair of shoes» — … -ийг нэг хос гутлаар солих.",
                "sack — шуудай. «a sack of potatoes» — нэг шуудай төмс.",
                "potatoes — төмс. Тариачны ургуулдаг бүтээгдэхүүн; олон тоо.",
                "main — гол, хамгийн чухал. «The main problem» — хамгийн гол асуудал.",
                "with — -тай холбоотой. «the problem with this system» — энэ системийн асуудал.",
                "system — систем. Бартерыг солилцооны «system» гэж нэрлэжээ.",
                "that — гэдэг нь. «is that…» — асуудал нь … явдал юм гэсэн бүтэц.",
                "person — хүн. «each person» — хүн бүр; «each»-ийн дараа ганц тоо.",
            ],
        ),
        daily(
            "notice",
            "Read a notice.",
            """
HOLIDAY ORDERS AT HEARTHSTONE BAKERY

Planning a holiday meal? Order your pies, bread, and cakes in advance! Pre-orders must be placed by December 19, either online or at the counter. A $10 deposit is required for each order, and the rest is paid at pickup.

Pickup days: December 22 and 23, 8:00 a.m. to 6:00 p.m.

Please note that we cannot take orders by phone. The bakery will be closed from December 24 to 26.
""",
            [
                q("What is the main purpose of the notice?",
                  "To explain how and when customers can order holiday baked goods",
                  "To announce that the bakery is opening a second location",
                  "To advertise a special discount on holiday pies and cakes",
                  "To explain why the bakery will be closed for several days",
                  "A", "purpose",
                  "Мэдэгдэл баярын бялуу, талх, торт урьдчилан захиалах хугацаа, арга, урьдчилгаа төлбөр, авах "
                  "өдрүүдийг тайлбарлажээ. Хаагдах өдрүүдийг зөвхөн төгсгөлд нь дурдсан тул D гол зорилго биш.",
                  "Order your pies, bread, and cakes in advance! Pre-orders must be placed by December 19"),
                q("What is true about pre-orders?",
                  "They can be placed by telephone.",
                  "They must be paid for in full when ordered.",
                  "They require a small payment in advance.",
                  "They can be picked up on December 24.",
                  "C", "detail",
                  "Захиалга бүрд 10 долларын урьдчилгаа шаардлагатай, үлдсэнийг авахдаа төлнө гэжээ. Утсаар захиалга "
                  "авахгүй тул A, 12-р сарын 24-нд талх нарийн боов хаалттай тул D буруу.",
                  "A $10 deposit is required for each order, and the rest is paid at pickup."),
            ],
        ),
        daily(
            "email",
            "Read an email.",
            """
To: Priyanka Desai
From: Altamira Air
Subject: Schedule change to your trip on August 3

Dear Ms. Desai,

Your first flight on August 3, from Calder City to Port Ellery, will now leave at 11:20 a.m. instead of 8:45 a.m. Because of this change, you would arrive too late for your connecting flight to Westmoor. We have therefore moved you to the next connecting flight, which leaves Port Ellery at 5:30 p.m. and arrives in Westmoor at 7:10 p.m.

If the new plan works for you, you do not need to do anything. If it does not, you can:
- move your whole trip to August 2 or August 4 at no cost, or
- cancel the trip and receive a travel credit worth your ticket price plus $50, valid for one year.

Please choose an option at least 48 hours before departure on our Manage Booking page.

Altamira Air
""",
            [
                q("Why did Altamira Air send the email?",
                  "To tell Ms. Desai that her flight to Port Ellery is canceled",
                  "To explain how a time change affects her connection",
                  "To ask Ms. Desai to pay for a seat on a later flight",
                  "To offer Ms. Desai a seat in a more comfortable class",
                  "B", "purpose",
                  "Имэйлд эхний нислэг хоцорч хөөрөх болсон тул Desai дамжин нисэх нислэгтээ амжихгүй болсныг "
                  "тайлбарлаад, түүнийг дараагийн нислэгт шилжүүлснээ мэдэгджээ. Нислэг цуцлагдаагүй, цаг нь өөрчлөгдсөн "
                  "тул A буруу.",
                  "Because of this change, you would arrive too late for your connecting flight to Westmoor."),
                q("What will happen if Ms. Desai does not respond to the email?",
                  "Her trip will be canceled and she will get a credit.",
                  "She will travel on August 2 instead.",
                  "Her first flight will leave at 8:45 a.m. as planned.",
                  "She will take the 5:30 p.m. connecting flight.",
                  "D", "detail",
                  "Шинэ төлөвлөгөө тохирвол «you do not need to do anything» гэжээ; тэгэхээр хариу өгөхгүй бол "
                  "түүнийг шилжүүлсэн 17:30-ийн нислэгээр нисгэнэ. Эхний нислэг одоо 11:20-д хөөрөх тул C буруу.",
                  "We have therefore moved you to the next connecting flight, which leaves Port Ellery at 5:30 p.m."),
                q("Which of the following is NOT an option offered to Ms. Desai?",
                  "Getting her money back in cash",
                  "Keeping the new connecting flight",
                  "Traveling on a different day for free",
                  "Receiving a credit for a future trip",
                  "A", "negative",
                  "Имэйлд шинэ нислэгийг хүлээн авах, аяллаа 8-р сарын 2 эсвэл 4-нд үнэгүй шилжүүлэх, эсвэл цуцалж "
                  "аяллын кредит авах гэсэн сонголт байна. Мөнгөө бэлнээр буцааж авах тухай дурдаагүй.",
                  ""),
            ],
        ),
        daily(
            "social_post",
            "Read a social media post.",
            """
Eastside Runners
Posted by Marisol T., yesterday at 6:40 p.m.

Want to start running but don't like running alone? Join us! We meet every Tuesday and Thursday at 6:30 a.m. by the fountain in Corley Park, plus a longer run on Saturdays at 8:00 a.m. We have three pace groups, so beginners are welcome. Membership is free; just fill out the form on our website before your first run. Please wear a reflective vest on weekdays, since it's still dark at that hour.
""",
            [
                q("What is the main purpose of the post?",
                  "To announce a race that will be held in Corley Park",
                  "To invite people to join a running group",
                  "To remind members to pay their yearly fees",
                  "To find a new leader for one of the pace groups",
                  "B", "purpose",
                  "Нийтлэл «Join us!» гэж уриалаад, гүйлтийн бүлгийн уулзах цаг, газар, гишүүнчлэлийн нөхцөлийг "
                  "тайлбарлажээ. Гишүүнчлэл үнэгүй тул C буруу.",
                  "Want to start running but don't like running alone? Join us!"),
                q("What can be inferred about the Tuesday and Thursday runs?",
                  "They are only for experienced runners.",
                  "They are longer than the Saturday run.",
                  "They start before the sun comes up.",
                  "They begin outside the club's office.",
                  "C", "inference",
                  "Ажлын өдрүүдэд гүйлт 6:30-д эхэлдэг бөгөөд «it's still dark at that hour» буюу тэр үед харанхуй "
                  "хэвээр байдаг гэжээ. Тэгэхээр нар мандахаас өмнө эхэлнэ. Гурван хурдны бүлэгтэй, эхлэгчдийг "
                  "урьдаг тул A, бямба гарагийн гүйлт урт тул B буруу.",
                  "Please wear a reflective vest on weekdays, since it's still dark at that hour."),
            ],
        ),
        daily(
            "schedule",
            "Read a schedule.",
            """
PINE HOLLOW SUMMER DAY CAMP
Daily Schedule (ages 6 to 11)

8:00 to 8:45 a.m. Drop-off at the Main Lodge
9:00 a.m. Morning meeting
9:30 a.m. Swimming (Groups A and B) / Arts and crafts (Groups C and D)
11:00 a.m. Groups switch activities
12:30 p.m. Lunch (bring your own; no nuts, please)
1:30 p.m. Nature walk or sports
3:30 p.m. Snack and quiet reading
4:00 to 5:00 p.m. Pickup at the Main Lodge

Drop-off and pickup rules:
- A parent or guardian must sign the child in and out every day.
- Children can be picked up only by adults on the approved list. Please show a photo ID.
- A fee of $1 is charged for each minute after 5:00 p.m.
""",
            [
                q("When will a child in Group C most likely go swimming?",
                  "At 9:00 a.m.",
                  "At 9:30 a.m.",
                  "At 12:30 p.m.",
                  "At 11:00 a.m.",
                  "D", "inference",
                  "9:30-д A, B бүлэг усанд сэлж, C, D бүлэг гар урлал хийнэ. 11:00 цагт бүлгүүд үйл ажиллагаагаа "
                  "солих тул C бүлэг 11:00-д усанд орно. 9:30 бол A, B бүлгийн цаг тул B буруу.",
                  "11:00 a.m. Groups switch activities"),
                q("What must a parent do when bringing a child to camp in the morning?",
                  "Sign the child in",
                  "Pay a daily camp fee",
                  "Show the child's photo ID",
                  "Pack a snack with nuts",
                  "A", "detail",
                  "Дүрэмд эцэг эх эсвэл асран хамгаалагч хүүхдээ өдөр бүр бүртгүүлж (sign in), бүртгэлээс гаргах ёстой "
                  "гэжээ. Зурагтай үнэмлэхийг хүүхдийг авч буй насанд хүрэгч үзүүлдэг тул C, самар хориотой тул D "
                  "буруу.",
                  "A parent or guardian must sign the child in and out every day."),
                q("What will happen if a parent arrives to pick up a child at 5:10 p.m.?",
                  "A counselor will drive the child home.",
                  "The parent will be charged $10.",
                  "The child will have to wait until 6:00 p.m.",
                  "The parent will need a new photo ID.",
                  "B", "inference",
                  "17:00 цагаас хойшх минут бүрд 1 доллар төлнө гэжээ. 17:10-д ирвэл 10 минут хоцорсон тул 10 доллар "
                  "төлнө.",
                  "A fee of $1 is charged for each minute after 5:00 p.m."),
            ],
        ),
        academic(
            "Zoology",
            "The Hidden Voices of Elephants",
            [
                "Elephants are known for their loud trumpeting, but much of their communication takes place at "
                "pitches too low for humans to hear. In the 1980s, a researcher working at a zoo noticed a faint "
                "throbbing in the air near the elephants, similar to the feeling of standing beside a large organ. "
                "Recordings later confirmed that the animals were producing deep rumbles below the range of human "
                "hearing.",
                "Such low sounds have an important advantage: they lose less energy as they travel than higher sounds "
                "do, and they pass easily around trees and over hills. As a result, an elephant's rumble can be "
                "detected by other elephants several kilometers away. The range is greatest in the evening, when the "
                "air near the ground is cool and calm. Some scientists believe that elephants can also sense the "
                "vibrations these calls create in the ground, perhaps through their sensitive feet.",
                "This long-distance communication helps elephants manage their complex social lives. Family groups "
                "that have separated to search for food can stay in contact and later meet again. A female that is "
                "ready to mate can announce it to males far away, and a mother can call a calf that has wandered off. "
                "Without such calls, coordinating the movements of animals spread across a wide area would be much "
                "more difficult.",
            ],
            [
                q("According to the passage, why can elephant rumbles be detected so far away?",
                  "They travel only through the ground.",
                  "They are strongest in the middle of a hot day.",
                  "Low sounds lose little energy as they travel.",
                  "Trees and hills make the sounds louder.",
                  "C", "factual",
                  "2-р догол мөрөнд нам дуу өндөр дуунаас бага энерги алдаж, мод, толгодыг амархан тойрон өнгөрдөг "
                  "тул хэдэн километрийн цаанаас сонсогддог гэжээ. Хамгийн хол хүрэх нь орой тул B, мод толгод дууг "
                  "чангатгадаггүй, зүгээр тойрон өнгөрдөг тул D буруу.",
                  "they lose less energy as they travel than higher sounds do, and they pass easily around trees and "
                  "over hills"),
                q('The word "faint" in the passage is closest in meaning to',
                  "sudden", "loud", "regular", "weak",
                  "D", "vocabulary",
                  "«faint» гэдэг нь бүдэг, сул, арай ядан мэдрэгдэх гэсэн утгатай. Судлаач хүний чихэнд сонсогдохгүй "
                  "нам дууны бүдэг доргилтыг мэдэрсэн тул «weak» тохирно; «loud» эсрэг утгатай.",
                  "noticed a faint throbbing in the air near the elephants"),
                q("What can be inferred about the researcher at the zoo?",
                  "The researcher sensed the sounds before they could be explained.",
                  "The researcher heard the rumbles clearly without any equipment.",
                  "The researcher first found the rumbles by studying recordings.",
                  "The researcher was playing an organ near the elephants.",
                  "A", "inference",
                  "1-р догол мөрөнд судлаач агаарт бүдэг доргилт мэдэрсэн бөгөөд «Recordings later confirmed» буюу "
                  "дараа нь бичлэгээр нотлогдсон гэжээ. Дуу хүний сонсох хүрээнээс доогуур тул B, бичлэг "
                  "хожим хийгдсэн тул C буруу.",
                  "Recordings later confirmed that the animals were producing deep rumbles below the range of human "
                  "hearing."),
                q("Why does the author mention a mother calling a calf that has wandered off?",
                  "To show that young elephants cannot produce rumbles",
                  "To give an example of how elephants use long-distance calls",
                  "To explain why female elephants rarely leave their families",
                  "To describe how family groups search for food",
                  "B", "purpose",
                  "3-р догол мөрөнд холын харилцаа зааны нийгмийн амьдралд хэрхэн тусалдгийг тайлбарлаж, жишээ болгон "
                  "салсан бүлгүүд, хослох гэж буй эм заан, тэнүүчилсэн төлөө дуудах эхийг дурджээ.",
                  "a mother can call a calf that has wandered off"),
                q("According to the passage, all of the following are purposes of elephants' low calls EXCEPT",
                  "keeping separated family members in contact",
                  "letting males know that a female is ready to mate",
                  "calling back a young elephant that has wandered away",
                  "warning other elephants that hunters are nearby",
                  "D", "negative_factual",
                  "3-р догол мөрөнд салсан гэр бүлийн бүлгүүд холбоотой байх, эм заан эр зааныг дуудах, эх нь төлөө "
                  "дуудах гэсэн зорилгыг дурдсан. Анчдын тухай сэрэмжлүүлэх тухай огт бичээгүй.",
                  ""),
            ],
        ),
    ],
    "lower": [
        words(
            "History",
            "A lighthouse is a tall tower with a bright light at the top that helps ships find their way at "
            "night. "
            "The li[ght] warns sai[lors] about dang[erous] rocks a[nd] shows th[em] where t[he] coast is. "
            "In the past, kee[pers] lived i[n] or ne[ar] the to[wer] to look after its lamp. "
            "Today, most lighthouses work automatically, so people no longer need to live in them.",
            [
                "light — гэрэл. Эхний өгүүлбэрт дурдсан «a bright light»-ийг «The light» гэж дахин нэрлэжээ.",
                "sailors — далайчид. Усан онгоцоор явдаг хүмүүст аюулыг сануулна; олон тоо.",
                "dangerous — аюултай. «rocks» нэр үгийн өмнөх тэмдэг нэр: аюултай хад.",
                "and — ба. «warns … and shows …» — хоёр үйлийг холбоно.",
                "them — тэднийг, тэдэнд (далайчдад). «shows them where…» — хаана … болохыг тэдэнд харуулна.",
                "the — тодорхой артикль. «where the coast is» — эрэг хаана байгааг.",
                "keepers — манаачид. Гэрэлт цамхагийг хариуцдаг хүмүүс; олон тоо.",
                "in — дотор. «lived in or near the tower» — цамхаг дотор юм уу ойролцоо амьдардаг байсан.",
                "near — ойр. «in or near» — дотор нь эсвэл ойролцоо.",
                "tower — цамхаг. Эхний өгүүлбэрт «a tall tower» гэж дурдсан.",
            ],
        ),
        daily(
            "text_messages",
            "Read a chain of text messages.",
            """
Sofia (3:15 p.m.): Hi Mateo! Did you see a black calculator in Room 108 after chemistry? I think I left it on my desk.
Mateo (3:18 p.m.): Yes! Someone found one and gave it to Professor Lin. She took it to the science office.
Sofia (3:19 p.m.): Great. Is the office still open?
Mateo (3:20 p.m.): Until 4:30, I think. It's on the second floor.
Sofia (3:21 p.m.): Thanks! I'll go there right now.
""",
            [
                q("Where is Sofia's calculator now?",
                  "On her desk in Room 108",
                  "In Mateo's backpack",
                  "In the science office",
                  "In Professor Lin's car",
                  "C", "detail",
                  "Матео хэн нэгэн тооны машиныг олж профессор Линд өгсөн, тэр түүнийг шинжлэх ухааны оффис руу "
                  "аваачсан гэжээ. Тиймээс одоо 108-р өрөөнд биш, оффист байна.",
                  "She took it to the science office."),
                q("What will Sofia most likely do next?",
                  "Go to the second floor",
                  "Wait until tomorrow morning",
                  "Send a message to Professor Lin",
                  "Look in Room 108 again",
                  "A", "inference",
                  "Оффис хоёрдугаар давхарт, 16:30 хүртэл ажиллана гэхэд Софиа «I'll go there right now» буюу одоо "
                  "шууд очно гэжээ.",
                  "It's on the second floor."),
            ],
        ),
        daily(
            "letter",
            "Read a letter.",
            """
Cedar Point Apartments
240 Orchard Avenue

October 5

Dear Residents,

Next week, workers will replace the old windows in all apartments. The work will take place from Monday, October 12, to Friday, October 16, between 9:00 a.m. and 4:00 p.m. Each apartment will need about three hours. A schedule showing the day for your apartment is posted in the lobby.

Please move furniture and plants at least three feet away from your windows before the workers arrive. You do not need to be at home, but please keep pets in a closed room.

The new windows will keep your homes warmer and quieter this winter.

Thank you,
Ruth Abernathy
Building Manager
""",
            [
                q("Why did Ruth Abernathy write the letter?",
                  "To ask residents to pay for their new windows",
                  "To announce that the rent will go up in winter",
                  "To invite residents to a meeting in the lobby",
                  "To tell residents about work in their apartments",
                  "D", "purpose",
                  "Захидлын эхэнд ирэх долоо хоногт бүх байрны хуучин цонхыг солино гэж мэдэгдээд, ажлын цаг, "
                  "оршин суугчдын бэлтгэх зүйлийг тайлбарлажээ.",
                  "Next week, workers will replace the old windows in all apartments."),
                q("How can residents find out which day the workers will come?",
                  "By calling the building manager",
                  "By checking a schedule in the lobby",
                  "By asking the workers on Monday",
                  "By reading a notice on their front door",
                  "B", "detail",
                  "Байр бүрийн өдрийг харуулсан хуваарийг үүдний танхимд (lobby) байршуулсан гэжээ.",
                  "A schedule showing the day for your apartment is posted in the lobby."),
                q("What are residents asked to do before the work?",
                  "Stay at home all day",
                  "Open all their windows",
                  "Move things away from the windows",
                  "Take their pets to stay with a neighbor",
                  "C", "detail",
                  "Ажилчид ирэхээс өмнө тавилга, ургамлаа цонхноос дор хаяж гурван фут холдуулахыг хүссэн. Гэртээ "
                  "байх шаардлагагүй тул A, гэрийн тэжээвэр амьтныг хаалттай өрөөнд байлгах тул D буруу.",
                  "Please move furniture and plants at least three feet away from your windows"),
            ],
        ),
    ],
    "upper": [
        words(
            "Psychology",
            "The anchoring effect is the tendency to rely too heavily on the first piece of information offered "
            "when making a judgment. "
            "In one well-known study, partic[ipants] who h[ad] just se[en] a ran[dom] high num[ber] gave lar[ger] "
            "estimates f[or] an unre[lated] quantity than those who had seen a low number. "
            "Sales staff exp[loit] this bi[as] when they mention a high original price before offering a "
            "discount. "
            "Even experts, such as judges, are affected by anchors they know to be irrelevant.",
            [
                "participants — оролцогчид. Туршилтад оролцсон хүмүүс; араас нь «who had just seen…» тодотгол ирнэ.",
                "had — туслах үйл үг. «had just seen» — дөнгөж харсан байсан; «gave» өнгөрсөн цагийн өмнө болсон үйлдэл тул өнгөрсөн төгс «had»; «has», «have» тохирохгүй.",
                "seen — харсан. «had … seen» — «see» үйл үгийн гуравдугаар хэлбэр.",
                "random — санамсаргүй. «a random high number» — санамсаргүй сонгосон өндөр тоо.",
                "number — тоо. Өндөр тоо («high number») болон бага тоог харьцуулан эсрэгцүүлжээ.",
                "larger — илүү их. «larger estimates … than those…» — бусдаас илүү өндөр тооцоо.",
                "for — -ын талаар. «estimates for an unrelated quantity» — хамааралгүй хэмжигдэхүүний талаарх тооцоо.",
                "unrelated — хамааралгүй. Харсан тоотой ямар ч холбоогүй хэмжигдэхүүн.",
                "exploit — ашиглах. Худалдагчид энэ хандлагыг өөрсдийн ашиг сонирхолд санаатай ашигладаг.",
                "bias — хазайлт, хэвшмэл хандлага. «this bias» — бэхэлгээний нөлөө гэх сэтгэлзүйн хазайлт.",
            ],
        ),
        academic(
            "Psychology",
            "The Memory Palace",
            [
                "Long before paper was cheap, speakers in ancient Greece and Rome had to deliver long speeches "
                "without notes. A technique they relied on, now called the memory palace, is still taught today. The "
                "user pictures a familiar building, such as his or her own home, and mentally places an image of each "
                "item to be remembered at a particular spot inside it. To recall the items, the user takes the same "
                "imaginary walk and \"sees\" each image in turn.",
                "The method takes advantage of a strength of human memory. People are generally far better at "
                "remembering places than abstract information such as lists of words, perhaps because finding one's "
                "way around was essential to survival for most of human history. Linking new information to familiar "
                "locations therefore turns a weak kind of memory into a strong one. The images work best when they "
                "are strange or exaggerated, since unusual pictures stand out.",
                "Almost all competitors in memory championships use some version of the technique. Studies suggest "
                "that their brains are not unusual; their training is. In one experiment, ordinary volunteers who "
                "practiced the method for several weeks greatly improved their recall of word lists. Nevertheless, "
                "the technique has limits: it suits ordered information, but it does little to help people "
                "understand ideas.",
            ],
            [
                q("What is the passage mainly about?",
                  "Why ancient speakers rarely used written notes",
                  "How an old memory technique works and why it is effective",
                  "How competitors are chosen for memory championships",
                  "Why human memory for places has grown weaker over time",
                  "B", "main_idea",
                  "Өгүүлэл эртний илтгэгчдийн хэрэглэж байсан «memory palace» аргыг тайлбарлаад (1-р догол мөр), "
                  "яагаад үр дүнтэй байдгийг (2-р догол мөр), өнөөдрийн хэрэглээ ба хязгаарыг (3-р догол мөр) "
                  "өгүүлдэг. A бол зөвхөн эхлэлийн дэлгэрэнгүй.",
                  "A technique they relied on, now called the memory palace, is still taught today."),
                q('The word "exaggerated" in the passage is closest in meaning to',
                  "familiar", "simplified", "realistic", "overstated",
                  "D", "vocabulary",
                  "«exaggerated» гэдэг нь хэтрүүлсэн, байгаагаас нь томруулсан гэсэн утгатай. Догол мөрөнд хачин, "
                  "хэтрүүлсэн дүрс илүү тод санагддаг гэж тайлбарласан тул «overstated» тохирно.",
                  "The images work best when they are strange or exaggerated"),
                q("What does the author suggest about competitors in memory championships?",
                  "Their success depends more on practice than on natural ability.",
                  "They were born with brains that are larger than average.",
                  "They rarely use the memory palace technique.",
                  "They understand complex ideas better than other people.",
                  "A", "inference",
                  "3-р догол мөрөнд тэдний тархи онцгой биш, харин «their training is» буюу сургалт нь онцгой гэжээ. "
                  "Тиймээс амжилт нь төрөлхийн чадвараас илүү дадлагаас хамаарна. Бараг бүгд энэ аргыг хэрэглэдэг тул "
                  "C буруу.",
                  "Studies suggest that their brains are not unusual; their training is."),
                q("How does the second paragraph relate to the first paragraph?",
                  "It describes an older method that the memory palace replaced.",
                  "It names famous speakers who used the method in the first paragraph.",
                  "It explains why the method described in the first paragraph works.",
                  "It argues that the method in the first paragraph is rarely effective.",
                  "C", "paragraph_relationship",
                  "1-р догол мөрөнд аргыг хэрхэн хэрэглэдгийг тайлбарласан бол 2-р догол мөр «The method takes "
                  "advantage of a strength of human memory» гэж эхэлж, яагаад үр дүнтэй байдгийн шалтгааныг өгнө.",
                  "The method takes advantage of a strength of human memory."),
                q("According to the passage, what is one limitation of the memory palace?",
                  "It is of little help in understanding ideas.",
                  "It works only for people with an unusual memory for places.",
                  "It requires imagining a building the user has never seen.",
                  "It takes many years of practice to learn.",
                  "A", "factual",
                  "Сүүлийн өгүүлбэрт энэ арга дараалсан мэдээлэлд тохиромжтой ч санааг ойлгоход бараг тус болдоггүй "
                  "гэжээ. Энгийн сайн дурынхан хэдхэн долоо хоногт сайжирсан тул B, D, танил барилгыг ашигладаг тул C "
                  "буруу.",
                  "it suits ordered information, but it does little to help people understand ideas."),
            ],
        ),
    ],
}
