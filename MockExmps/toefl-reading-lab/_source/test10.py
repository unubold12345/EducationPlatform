"""TOEFL Reading Lab test 10."""

from parts import academic, daily, q, words

TEST = {
    "number": 10,
    "summary": "Мэдрэлийн систем, нийлүүлэлтийн сүлжээ, какаогоос шоколад хүртэл, эвшээхийн шалтгаан болон өдөр тутмын 6 текст",
    "router": [
        words(
            "Biology",
            "The nervous system is the network that carries messages between the brain and the rest of the "
            "body. "
            "It is ma[de] up o[f] the br[ain], the spi[nal] cord, a[nd] a hu[ge] number of nerves. "
            "Nerves ca[rry] signals fr[om] the sen[ses] to t[he] brain, which then sends instructions back to the "
            "muscles. "
            "Along some nerves, these messages can travel at more than 100 meters per second.",
            [
                "made — бүрдсэн. «is made up of» — …-аас бүрддэг гэсэн тогтмол хэллэг.",
                "of — «made up of» хэллэгийн угтвар: …-аас бүрдэх.",
                "brain — тархи. Эхний өгүүлбэрт дурдсан «the brain» буюу тархи.",
                "spinal — нугасны. «the spinal cord» — нугас; «cord»-ын өмнөх тэмдэг нэр.",
                "and — ба. Жагсаалтын сүүлийн зүйлийн өмнө ирнэ.",
                "huge — асар их. «a huge number of nerves» — асар олон мэдрэл.",
                "carry — дамжуулах. «Nerves carry signals» — мэдрэл дохио дамжуулдаг.",
                "from — -аас. «from the senses to the brain» — мэдрэхүйгээс тархи руу.",
                "senses — мэдрэхүйн эрхтнүүд. Нүд, чих зэрэг мэдрэхүйг заана; олон тоо.",
                "the — тодорхой артикль. «to the brain» — дээр дурдсан тархи руу.",
            ],
        ),
        words(
            "Business",
            "A supply chain is the network of businesses and steps that turns raw materials into a finished "
            "product and delivers it to customers. "
            "Ev[en] an ordi[nary] shirt m[ay] pass thr[ough] several coun[tries] before i[t] reaches a store. "
            "Because ea[ch] step dep[ends] on t[he] one bef[ore] it, a delay at a single factory can leave shops "
            "without goods. "
            "For this reason, many companies now buy parts from several suppliers instead of relying on just one.",
            [
                "Even — …ч гэсэн, хүртэл. «Even an ordinary shirt» — энгийн цамц хүртэл; онцолж буй үг.",
                "ordinary — энгийн. «an ordinary shirt» — энгийн цамц; эгшгээр эхэлсэн тул «an».",
                "may — магадгүй. «may pass through» — дамжиж магадгүй; модаль үйл үг.",
                "through — дамжин. «pass through» — хэд хэдэн улсаар дамжин өнгөрөх гэсэн утга.",
                "countries — улсууд. «several» гэсний дараа олон тоо ирнэ.",
                "it — энэ (цамц). «before it reaches a store» — дэлгүүрт хүрэхээсээ өмнө.",
                "each — бүр. «each step» — алхам бүр; ганц тоо.",
                "depends — хамаардаг. «depends on» — …-аас хамаарах; «step» ганц тоо тул -s.",
                "the — тодорхой артикль. «the one before it» — түүний өмнөх нь.",
                "before — өмнө. «the one before it» — түүний өмнөх алхам.",
            ],
        ),
        daily(
            "notice",
            "Read a notice.",
            """
TRAIL CLOSURE

The Cedar Falls Trail is closed between the parking area and Miller's Overlook while the footbridge over Stony Creek is repaired. The closure begins on August 4 and is expected to last about six weeks.

During this time, hikers can reach the overlook on the Ridge Loop, which starts at the same parking area. This route is two miles longer and steeper in places, so allow extra time.

Please do not try to cross the creek on foot. The water is deeper and faster than it looks.

County Parks Department
""",
            [
                q("What is the main purpose of the notice?",
                  "To announce that a new trail has opened in the county",
                  "To inform hikers that part of a trail cannot be used",
                  "To warn visitors about problems in the parking area",
                  "To ask volunteers to help rebuild a footbridge",
                  "B", "purpose",
                  "Мэдэгдлийн эхэнд гүүр засварлах хугацаанд Cedar Falls замын зогсоолоос ажиглалтын цэг хүртэлх "
                  "хэсэг хаалттай гэжээ. Шинэ зам нээгээгүй, харин өөр замаар явахыг зөвлөсөн тул A буруу.",
                  "The Cedar Falls Trail is closed between the parking area and Miller's Overlook"),
                q("What is true about the Ridge Loop?",
                  "It is a longer way to reach the overlook.",
                  "It crosses Stony Creek without a bridge.",
                  "It begins at a different parking area.",
                  "It will also be closed for six weeks.",
                  "A", "detail",
                  "Ridge Loop нь ижил зогсоолоос эхэлдэг бөгөөд хоёр миль урт, зарим газраа эгц гэжээ. Ижил "
                  "зогсоолоос эхэлдэг тул C буруу. Ridge Loop горхи гатална гэж огт дурдаагүй тул B, зургаан долоо "
                  "хоног хаагдах нь Ridge Loop биш, Cedar Falls Trail тул D буруу.",
                  "This route is two miles longer and steeper in places"),
            ],
        ),
        daily(
            "email",
            "Read an email.",
            """
To: All members
From: The Loft Coworking
Subject: Changes to our membership plans starting March 1

Dear members,

Starting March 1, we are simplifying our plans:

- Flex: 10 days per month for $120, now including two hours of meeting-room use each month.
- Desk: your own reserved desk, available 24 hours a day, for $260 per month (up from $240). The price includes a locker.
- The Evening plan will no longer be offered. Current Evening members will be moved to Flex but will keep paying their current price of $90 until June 30.

You do not need to do anything to keep your plan. If you would like to switch plans, please speak to the front desk before February 25.

Thank you for working with us,
Imani Clarke, Community Manager
""",
            [
                q("Why was the email sent?",
                  "To invite members to a party at the coworking space",
                  "To announce that the coworking space is moving",
                  "To explain changes to the membership options",
                  "To ask members to renew their contracts online",
                  "C", "purpose",
                  "Имэйлд 3-р сарын 1-ээс гишүүнчлэлийн төлөвлөгөөг хялбарчилж буйгаа мэдэгдээд, төлөвлөгөө тус "
                  "бүрийн өөрчлөлтийг тайлбарлажээ. Төлөвлөгөөгөө хадгалахад юу ч хийх шаардлагагүй тул D буруу.",
                  "Starting March 1, we are simplifying our plans"),
                q("What can be inferred about current Evening members?",
                  "They must leave the coworking space by March 1.",
                  "They will pay $120 for Flex starting in March.",
                  "They will each be given a reserved desk.",
                  "They may have to pay more after June 30.",
                  "D", "inference",
                  "Оройн төлөвлөгөөний гишүүдийг «Flex» руу шилжүүлэх ч 6-р сарын 30 хүртэл одоогийн 90 долларын "
                  "үнээр төлүүлнэ гэжээ; тэгэхээр түүнээс хойш үнэ нь нэмэгдэж магадгүй. 3-р сараас 120 доллар "
                  "төлөхгүй тул B буруу.",
                  "will keep paying their current price of $90 until June 30"),
                q("According to the email, what is true about the Desk plan?",
                  "It comes with a place to store things.",
                  "Its price will go down in March.",
                  "It can be used only during the day.",
                  "It includes ten days of use per month.",
                  "A", "detail",
                  "«Desk» төлөвлөгөөний үнэд «a locker» буюу эд зүйл хадгалах шүүгээ багтана гэжээ. Үнэ 240-өөс 260 "
                  "болж нэмэгдсэн тул B, 24 цаг ашиглах боломжтой тул C буруу; сард 10 өдөр бол «Flex».",
                  "The price includes a locker."),
            ],
        ),
        daily(
            "social_post",
            "Read a post on a neighborhood message board.",
            """
Linden Court Neighbors
Posted by Haruto S., 5 hours ago

BOOK SWAP this Saturday, 10:00 a.m. to noon, in the courtyard behind Building C! Bring up to five books you have finished with and take home the same number of "new" ones. All kinds of books are welcome, including children's books, but please no textbooks or magazines. Books left at the end will be donated to the school library on Pine Street. If it rains, we'll meet in the lobby of Building A instead.
""",
            [
                q("How many books can each person take home?",
                  "As many as they bring, up to five",
                  "Any number they would like to have",
                  "Only one book for each family",
                  "Five, even if they bring none",
                  "A", "detail",
                  "Нийтлэлд таваас ихгүй ном авчирч, яг тэр тооны «шинэ» ном авч болно гэжээ. Ном авчраагүй хүн "
                  "тав авах боломжгүй тул D буруу.",
                  "Bring up to five books you have finished with and take home the same number"),
                q("What will happen to books that are left at the end of the swap?",
                  "They will be returned to their owners.",
                  "They will be given to a school library.",
                  "They will be saved for the next swap.",
                  "They will be thrown away.",
                  "B", "detail",
                  "Үлдсэн номыг Pine Street дээрх сургуулийн номын санд хандивлана гэжээ.",
                  "Books left at the end will be donated to the school library on Pine Street."),
            ],
        ),
        daily(
            "webpage",
            "Read a web page.",
            """
HALVERSON PLANETARIUM
Shows and Tickets

Shows (45 minutes each):
- "Journey to the Outer Planets": 11:00 a.m. and 2:00 p.m.
- "Night Sky Tonight" (a live talk by one of our astronomers): 4:00 p.m.
- "Little Stars" (for children ages 3 to 6): 10:00 a.m., weekends only

Tickets: $12 adults; $8 children and seniors (65+). Children under 3 are free. Doors close when a show begins, and latecomers cannot enter.

Accessibility:
- Wheelchair spaces are available in the front row. Please request one when you buy your ticket.
- Free headphones with audio description are available at the front desk.
- The theater is dark during shows. Visitors who are uncomfortable in the dark may ask for a seat near an exit, where a small light stays on.
""",
            [
                q("Which show is led by a member of the planetarium's staff?",
                  "Journey to the Outer Planets",
                  "Little Stars",
                  "The 11:00 a.m. show",
                  "Night Sky Tonight",
                  "D", "detail",
                  "«Night Sky Tonight» бол одон орон судлаачийн «a live talk» буюу шууд яриа гэжээ. 11:00 цагийн "
                  "шоу бол «Journey to the Outer Planets» тул C буруу.",
                  "\"Night Sky Tonight\" (a live talk by one of our astronomers): 4:00 p.m."),
                q("A family arrives at 2:05 p.m. for the 2:00 p.m. show. What will most likely happen?",
                  "They will receive a discount on their tickets.",
                  "They will be given seats in the front row.",
                  "They will not be allowed into the theater.",
                  "They will be offered free headphones instead.",
                  "C", "inference",
                  "Шоу эхлэхэд хаалга хаагдаж, хоцорсон хүнийг оруулахгүй гэжээ. Тиймээс 14:05-д ирсэн гэр бүл "
                  "театрт орж чадахгүй.",
                  "Doors close when a show begins, and latecomers cannot enter."),
                q("Which of the following is NOT mentioned as a service for visitors with special needs?",
                  "Headphones that describe the show",
                  "Spaces for wheelchairs",
                  "A sign language interpreter",
                  "Seats close to a lit exit",
                  "C", "negative",
                  "Хүртээмжийн хэсэгт тэргэнцрийн байр, тайлбартай чихэвч, гэрэлтэй гарцын ойролцоох суудлыг дурдсан. "
                  "Дохионы хэлний орчуулагчийн тухай бичээгүй.",
                  ""),
            ],
        ),
        academic(
            "History",
            "From Bitter Drink to Candy Bar",
            [
                "Long before it became a sweet treat, chocolate was a bitter drink. The cacao tree grows in the "
                "tropical forests of the Americas, and people in what is now Mexico and Central America were making "
                "drinks from its seeds thousands of years ago. The Maya and, later, the Aztecs ground the roasted "
                "seeds, mixed them with water and spices such as chili, and poured the liquid from cup to cup to "
                "create foam. The seeds were so valued that the Aztecs used them as money.",
                "Spanish explorers brought cacao to Europe in the sixteenth century. Many Europeans at first found "
                "the drink too bitter, but once it was sweetened with sugar and flavored with cinnamon or vanilla, it "
                "became fashionable among the wealthy. Because both sugar and cacao had to be shipped across the "
                "ocean, it remained a luxury for a long time.",
                "Chocolate as most people know it is the product of nineteenth-century inventions. In the 1820s, a "
                "Dutch chemist developed a press that removed most of the fat, called cocoa butter, from the ground "
                "seeds, leaving a powder that mixed easily with water. In the following decades, makers found that "
                "adding cocoa butter back to the powder produced a paste that could be shaped into solid bars. Toward "
                "the end of the century, Swiss makers added milk, creating the milder milk chocolate that is still "
                "popular today.",
            ],
            [
                q("According to the passage, how did the Maya and the Aztecs make their cacao drink foamy?",
                  "By pouring it from one cup to another",
                  "By heating it until it began to boil",
                  "By mixing cocoa butter into the liquid",
                  "By sweetening it with sugar and vanilla",
                  "A", "factual",
                  "1-р догол мөрөнд майя, ацтекууд шингэнийг аяганаас аяга руу асгаж хөөс үүсгэдэг байсан гэжээ. "
                  "Элсэн чихэр, ванилийг хожим европчууд нэмсэн тул D буруу.",
                  "poured the liquid from cup to cup to create foam"),
                q('The word "fashionable" in the passage is closest in meaning to',
                  "expensive", "unusual", "popular", "healthy",
                  "C", "vocabulary",
                  "«fashionable» гэдэг нь моодонд орсон, олны дунд түгээмэл болсон гэсэн утгатай. Чихэрлэг болсны дараа "
                  "уг ундаа баячуудын дунд түгээмэл болжээ. Үнэтэй байсан нь үнэн ч «expensive» гэдэг нь энэ үгийн "
                  "утга биш.",
                  "it became fashionable among the wealthy"),
                q("What can be inferred about chocolate in Europe before the nineteenth century?",
                  "It was normally drunk without any sugar.",
                  "Most ordinary people could not afford it.",
                  "It was usually eaten in the form of solid bars.",
                  "It was made from cacao grown on European farms.",
                  "B", "inference",
                  "2-р догол мөрөнд шоколадны ундаа баячуудын дунд түгээмэл болсон бөгөөд элсэн чихэр, какаог далай "
                  "дамнан тээдэг байсан тул удаан хугацаанд тансаг зүйл хэвээр байсан гэжээ. Хатуу шоколад 19-р зуунд "
                  "бий болсон тул C буруу.",
                  "Because both sugar and cacao had to be shipped across the ocean, it remained a luxury for a long "
                  "time."),
                q("Why does the author mention that the Aztecs used cacao seeds as money?",
                  "To explain how cacao was brought to Europe",
                  "To suggest that chocolate was cheap in the Americas",
                  "To show how highly the seeds were valued",
                  "To describe the way the seeds were roasted",
                  "C", "purpose",
                  "«The seeds were so valued that…» гэсэн бүтэц нь үрийг ямар их үнэлдэг байсныг онцолж, жишээ болгон "
                  "мөнгө болгон хэрэглэдэг байсныг дурдсан. Энэ нь какао хямд байсан гэсэн B-гийн эсрэг.",
                  "The seeds were so valued that the Aztecs used them as money."),
                q("All of the following are described as steps toward modern chocolate EXCEPT",
                  "removing fat from the seeds to make a powder",
                  "shaping a paste of cocoa into solid bars",
                  "adding milk to create a milder taste",
                  "growing cacao trees on farms in Europe",
                  "D", "negative_factual",
                  "3-р догол мөрөнд өөх тосыг шахаж нунтаг гаргах, зуурмагийг хатуу хавтан болгох, сүү нэмж зөөлөн "
                  "амттай болгох гэсэн алхмыг дурджээ. Харин какаог далай дамнан тээдэг байсан бөгөөд Европт "
                  "тариалсан тухай огт бичээгүй.",
                  ""),
            ],
        ),
    ],
    "lower": [
        words(
            "Geography",
            "A map is a drawing that shows a place, such as a city or a country, as it would look from above. "
            "Ma[ps] help peo[ple] find th[eir] way i[n] new pla[ces]. "
            "Most maps have a key th[at] explains wh[at] each sym[bol] means, a[nd] a sc[ale] that shows "
            "distances. "
            "Today, many people use maps on their phones, which can also show where they are.",
            [
                "Maps — газрын зургууд. Эхний өгүүлбэрт тодорхойлсон «map» үгийн олон тоо; өгүүлбэрийн эзэн.",
                "people — хүмүүс. «help people find» — хүмүүст олоход нь тусална.",
                "their — тэдний. «find their way» — замаа олох гэсэн хэллэг.",
                "in — -д. «in new places» — шинэ газруудад.",
                "places — газрууд. «new» тэмдэг нэрийн дараах олон тооны нэр үг.",
                "that — холбоо үг. «a key that explains» — тэмдгүүдийг тайлбарладаг хэсэг (key).",
                "what — юу. «what each symbol means» — тэмдэг бүр юу гэсэн утгатай болохыг.",
                "symbol — тэмдэг. Газрын зураг дээрх дүрс тэмдэг; «each»-ийн дараа ганц тоо.",
                "and — ба. Газрын зургийн хоёр хэсгийг холбоно.",
                "scale — масштаб. «a scale that shows distances» — зай харуулдаг масштаб.",
            ],
        ),
        daily(
            "receipt",
            "Read a receipt.",
            """
KESTON ELECTRONICS
85 Market Street
April 9, 4:12 p.m.

Wireless keyboard ........ $45.00
USB cable ................ $9.00
Subtotal ................. $54.00
Tax ...................... $4.32
Total .................... $58.32
Paid by credit card

Returns: Unopened items may be returned within 30 days with this receipt.
Warranty: The keyboard has a one-year warranty from the date of purchase. Please keep this receipt as proof of purchase.
""",
            [
                q("Until when is the keyboard covered by the warranty?",
                  "Until May 9 of the same year",
                  "For 30 days after it was bought",
                  "For two years after purchase",
                  "Until April 9 of the next year",
                  "D", "detail",
                  "Баримтад гар (keyboard) худалдан авсан өдрөөс хойш нэг жилийн баталгаатай гэжээ. 4-р сарын "
                  "9-нд авсан тул дараа жилийн 4-р сарын 9 хүртэл. 30 хоног бол буцаалтын хугацаа тул B буруу.",
                  "The keyboard has a one-year warranty from the date of purchase."),
                q("What can be inferred from the receipt?",
                  "The cable can be returned if it is unopened.",
                  "The customer paid for the items in cash.",
                  "The keyboard cost more than $50.",
                  "The store did not charge any tax.",
                  "A", "inference",
                  "Нээгээгүй барааг 30 хоногийн дотор баримттай буцааж болно гэжээ; кабель ч бас бараа тул савлагааг "
                  "нь нээгээгүй бол буцааж болно. Кредит картаар төлсөн тул B буруу.",
                  "Unopened items may be returned within 30 days with this receipt."),
            ],
        ),
        daily(
            "instructions",
            "Read a set of instructions.",
            """
USING THE KITCHEN COFFEE MACHINE

1. Check that the water tank is at least half full. If it is not, fill it with cold water from the sink.
2. Place a cup under the spout.
3. Press the button for the size you want: small, medium, or large.
4. Wait until the light stops flashing before you remove your cup.

Please remember:
- Empty the used coffee container when the red light comes on.
- Milk is in the small fridge. Please put it back after use.
- Clean the machine every Friday afternoon. The cleaning schedule is on the fridge door.

Questions? Ask Ana in the front office.
""",
            [
                q("What should a person do first?",
                  "Clean the coffee machine",
                  "Take the milk out of the fridge",
                  "Wait for the red light to come on",
                  "Make sure there is enough water",
                  "D", "detail",
                  "1-р алхамд усны сав дор хаяж хагас дүүрэн эсэхийг шалгаж, дутуу бол хүйтэн усаар дүүргэ гэжээ. "
                  "Машиныг баасан гарагт цэвэрлэдэг тул A буруу.",
                  "Check that the water tank is at least half full."),
                q("When can a person take the cup away?",
                  "When the water tank is full",
                  "When the red light comes on",
                  "As soon as the button is pressed",
                  "After the light stops flashing",
                  "D", "detail",
                  "4-р алхамд гэрэл анивчихаа болих хүртэл хүлээгээд аягаа ав гэжээ. Улаан гэрэл бол ашигласан кофены "
                  "савыг хоослох дохио тул B буруу.",
                  "Wait until the light stops flashing before you remove your cup."),
                q("Where is the cleaning schedule?",
                  "In the front office",
                  "On the fridge door",
                  "Inside the small fridge",
                  "Next to the sink",
                  "B", "detail",
                  "Цэвэрлэгээний хуваарь хөргөгчийн хаалган дээр байгаа гэжээ. Хөргөгч дотор сүү байдаг тул C буруу.",
                  "The cleaning schedule is on the fridge door."),
            ],
        ),
    ],
    "upper": [
        words(
            "Linguistics",
            "A dialect is a variety of a language that is associated with a particular region or social group. "
            "Dialects m[ay] differ i[n] pronunciation, vocab[ulary], and gra[mmar], yet spea[kers] of "
            "diff[erent] dialects c[an] usually understand one another. "
            "Linguists stress that no dia[lect] is inher[ently] better th[an] another; the standard variety is "
            "simply the one linked to power and education. "
            "In fact, whether a variety counts as a dialect or as a separate language is often decided by politics "
            "rather than by linguistic differences.",
            [
                "may — байж болох. «may differ» — ялгаатай байж болно; модаль үйл үг.",
                "in — -аараа. «differ in pronunciation» — дуудлагаараа ялгаатай байх.",
                "vocabulary — үгсийн сан. Дуудлага, дүрмийн хамт жагсаасан хэлний бүрэлдэхүүн хэсэг.",
                "grammar — дүрэм, хэлзүй. Жагсаалтын сүүлийн зүйл.",
                "speakers — ярьдаг хүмүүс. «speakers of different dialects» — өөр өөр аялгаар ярьдаг хүмүүс.",
                "different — өөр өөр, ялгаатай. Аялгууд нь ялгаатай ч ярьдаг хүмүүс нь бие биенээ ойлгодог.",
                "can — чадах. «can usually understand one another» — ихэвчлэн бие биенээ ойлгож чаддаг.",
                "dialect — аялга. «no dialect is…» — ямар ч аялга … биш; «no»-гийн дараа ганц тоо.",
                "inherently — угаасаа, мөн чанараараа. «inherently better» — угаасаа илүү.",
                "than — -аас. «better than another» — нөгөөгөөсөө илүү гэсэн харьцуулалт.",
            ],
        ),
        academic(
            "Biology",
            "Why Do We Yawn?",
            [
                "Nearly everyone yawns, and so do many other animals, from fish to dogs; scans show that humans start "
                "yawning even before birth. Yet the purpose of yawning remains uncertain. A long-popular explanation "
                "held that people yawn to take in extra oxygen. When researchers tested this idea in the 1980s, "
                "however, they found that breathing air rich in oxygen did not make people yawn less, nor did air "
                "with extra carbon dioxide make them yawn more.",
                "A more recent hypothesis proposes that yawning helps to cool the brain. A deep yawn stretches the "
                "jaw, which increases blood flow to the head, while the rush of air may carry away excess heat. In "
                "support of this view, people tend to yawn less when the surrounding air is hotter than the body, "
                "when a yawn could no longer cool anything, and studies have found that holding a cold pack to the "
                "forehead reduces yawning.",
                "Any complete theory must also account for the odd fact that yawns are contagious. Seeing, hearing, "
                "or even reading about a yawn often triggers one. Such contagion is rare in very young children and "
                "is more common among friends and relatives than among strangers, which has led some researchers to "
                "link it to the ability to share others' feelings. Yawning, in other words, may serve more than one "
                "purpose.",
            ],
            [
                q("Why does the author mention research from the 1980s?",
                  "To explain why an older theory lost support",
                  "To support the idea that yawning adds oxygen to the blood",
                  "To show that yawning was first studied at that time",
                  "To describe how scans revealed yawning before birth",
                  "A", "purpose",
                  "1-р догол мөрөнд хүчилтөрөгч авах гэсэн хуучин тайлбарыг 1980-аад оны туршилтаар шалгахад "
                  "хүчилтөрөгч ихтэй агаар эвшээхийг багасгаагүй гэжээ. Тэгэхээр уг судалгаа хуучин онол яагаад "
                  "дэмжлэгээ алдсныг харуулна; тайлбарыг дэмжээгүй тул B буруу.",
                  "they found that breathing air rich in oxygen did not make people yawn less"),
                q('The word "triggers" in the passage is closest in meaning to',
                  "follows", "prevents", "causes", "copies",
                  "C", "vocabulary",
                  "«trigger» гэдэг нь ямар нэг зүйлийг өдөөх, үүсгэх гэсэн утгатай. Бусдын эвшээхийг харах, сонсох нь "
                  "бидэнд эвшээх хүслийг үүсгэдэг тул «causes» тохирно.",
                  "Seeing, hearing, or even reading about a yawn often triggers one."),
                q("According to the cooling hypothesis, why would people yawn less when the air is very hot?",
                  "Hot air contains less oxygen than cool air does.",
                  "Blood stops flowing to the head when it is hot.",
                  "The body produces more carbon dioxide in hot weather.",
                  "A yawn would bring in air that could not cool the brain.",
                  "D", "inference",
                  "2-р догол мөрөнд эвшээх нь агаараар дамжуулан тархийг хөргөдөг гэсэн таамаглалыг тайлбарлаад, агаар "
                  "биеэс халуун үед «a yawn could no longer cool anything» гэжээ. Тэгэхээр ийм үед эвшээх нь тархийг "
                  "хөргөхгүй тул бага эвшээнэ.",
                  "when a yawn could no longer cool anything"),
                q("How does the third paragraph relate to the first two paragraphs?",
                  "It provides further evidence for the oxygen theory.",
                  "It shows that the cooling theory has been disproved.",
                  "It describes the experiments mentioned in the first paragraph.",
                  "It raises a feature that any explanation still needs to address.",
                  "D", "paragraph_relationship",
                  "3-р догол мөр «Any complete theory must also account for…» гэж эхэлж, эвшээх халдвартай байдаг "
                  "гэсэн шинжийг онолууд тайлбарлах ёстойг онцолжээ. Хөргөх онолыг үгүйсгээгүй тул B буруу.",
                  "Any complete theory must also account for the odd fact that yawns are contagious."),
                q("According to the passage, which of the following is true of contagious yawning?",
                  "It is most common among strangers.",
                  "It is uncommon in very young children.",
                  "It happens only when people see a yawn.",
                  "It was first noticed in the 1980s.",
                  "B", "factual",
                  "3-р догол мөрөнд халдварт эвшээх нь бага насны хүүхдэд ховор гэжээ. Танихгүй хүмүүсээс илүү найз, "
                  "хамаатнуудын дунд түгээмэл тул A, сонсох, уншихад ч үүсдэг тул C буруу.",
                  "Such contagion is rare in very young children"),
            ],
        ),
    ],
}
