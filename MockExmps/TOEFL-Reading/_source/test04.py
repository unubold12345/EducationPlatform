"""TOEFL Reading Lab test 04."""

from parts import academic, daily, q, words

TEST = {
    "number": 4,
    "summary": "Ичээлд орох, гаалийн татвар, гэрлийн бохирдол, цай дэлхийд хэрхэн тархсан болон өдөр тутмын 6 текст",
    "router": [
        words(
            "Biology",
            "Hibernation is a state of deep rest that helps an animal survive winter, when food is hard to find. "
            "Its he[art] beats mu[ch] more slo[wly], its bo[dy] temperature dr[ops], and i[t] breathes only a few "
            "times a minute. "
            "By sav[ing] energy i[n] this w[ay], it c[an] live for months on stored fat. "
            "Many bats and ground squirrels hibernate, and some can lower their body temperature to near freezing.",
            [
                "heart — зүрх. «Its heart beats» = түүний зүрх цохилдог.",
                "much — хамаагүй, нэлээд. «much more slowly» = хамаагүй удаан; харьцуулах зэргийг хүчтэй болгоно.",
                "slowly — удаан. «beats ... more slowly» = илүү удаан цохилно; үйл үгийг тодотгох дайвар үг.",
                "body — бие. «body temperature» буюу биеийн хэм; ичээлийн үед энэ хэм буурдаг.",
                "drops — буурдаг. Биеийн хэм буурна; ганц тооны эзэн тул -s төгсгөлтэй.",
                "it — тэр (амьтан). «and it breathes» — өгүүлбэрийн гурав дахь хэсгийн эзэн.",
                "saving — хэмнэх. «By saving energy» = эрчим хүчээ хэмнэснээр.",
                "in — «in this way» = ийм замаар, ингэж.",
                "way — арга, зам. «in this way» = ийм аргаар.",
                "can — чадна. «it can live for months» = хэдэн сар амьдарч чадна.",
            ],
        ),
        words(
            "Economics",
            "A tariff is a tax that a government places on goods imported from other countries. "
            "Because t[he] tax rai[ses] the pr[ice] of for[eign] products, buy[ers] often cho[ose] local goods "
            "instead. "
            "A gover[nment] may al[so] use tar[iffs] to pro[tect] young industries from foreign competition. "
            "However, many economists warn that tariffs raise prices for consumers and can lead other countries to "
            "respond with tariffs of their own.",
            [
                "the — тодорхой артикль; «the tax» нь эхний өгүүлбэрт тайлбарласан татвар.",
                "raises — өсгөдөг. «raises the price» = үнийг өсгөнө; ганц тооны эзэн «tax» тул -s.",
                "price — үнэ. «the price of foreign products» = гадаадын бүтээгдэхүүний үнэ.",
                "foreign — гадаадын. Импортын бараа, «local goods» гэсэнтэй эсрэг.",
                "buyers — худалдан авагчид. «often choose» гэсэн олон тооны үйл үгийн эзэн.",
                "choose — сонгох. «often choose local goods instead» = оронд нь ихэвчлэн дотоодын барааг сонгоно.",
                "government — засгийн газар. Эхний өгүүлбэрт татвар ногдуулдаг байгууллага гэж дурдсан.",
                "also — бас, мөн. Татварын өөр нэг зорилгыг нэмж хэлж байна.",
                "tariffs — гаалийн татвар. Догол мөрийн гол ойлголт «tariff»-ийн олон тоо.",
                "protect — хамгаалах. «protect ... from foreign competition» = гадаадын өрсөлдөөнөөс хамгаалах.",
            ],
        ),
        daily(
            "notice",
            "Read a notice.",
            """
HILLCREST PUBLIC LIBRARY
New Study Room Booking System

Starting November 1, study rooms can no longer be reserved at the front desk. Please book a room online or on the touch screen next to the second-floor elevators. You will need your library card number.

Rooms can be booked for up to two hours a day and up to one week in advance. If you are more than 15 minutes late, your booking will be canceled and the room will be offered to other visitors.
""",
            [
                q("What is the main purpose of the notice?",
                  "To announce that the study rooms will close",
                  "To ask visitors to apply for library cards",
                  "To report that the elevators are not working",
                  "To explain a new way to reserve study rooms",
                  "D", "purpose",
                  "Мэдэгдэлд 11-р сарын 1-ээс өрөөг үйлчилгээний ширээнд биш, онлайнаар эсвэл мэдрэгчтэй дэлгэцээр "
                  "захиална гэжээ: шинэ захиалгын журам. Өрөөнүүд хаагдахгүй (A буруу).",
                  "Please book a room online or on the touch screen next to the second-floor elevators."),
                q("What will happen to a visitor who arrives 20 minutes after the booking begins?",
                  "The visitor will have to pay a late fee.",
                  "The room may be given to someone else.",
                  "The booking will move to another day.",
                  "The visitor will get only one hour.",
                  "B", "detail",
                  "Мэдэгдэлд 15 минутаас илүү хоцорвол захиалга цуцлагдаж, өрөөг бусад зочинд санал болгоно гэжээ. "
                  "20 минут хоцорсон тул өрөөг өөр хүнд өгч болно.",
                  "your booking will be canceled and the room will be offered to other visitors"),
            ],
        ),
        daily(
            "email",
            "Read an email.",
            """
To: Mateo Fernández
From: Priyanka Rao, Human Resources, Orchard Logistics
Subject: Your first day on Monday

Hi Mateo,

We're happy to have you join Orchard Logistics! Please arrive at 8:45 a.m. on Monday, June 2, and go to the reception desk on the third floor of our office at 210 Hamilton Street. I will meet you there and take you to a short welcome session.

Please bring a photo ID and your bank details so that we can set up your salary payments. You do not need to bring a laptop; one will be ready at your desk.

Staff parking is behind the building, but you will not receive a parking pass until Wednesday. Until then, please use the public garage on Clay Street. We will pay you back for the cost.

Best,
Priyanka Rao
""",
            [
                q("Why did Priyanka write to Mateo?",
                  "To prepare a new employee for his first day",
                  "To offer Mateo a position at Orchard Logistics",
                  "To ask Mateo which laptop he would like",
                  "To explain how the company pays salaries",
                  "A", "purpose",
                  "Имэйлд Матео анхны ажлын өдөр хэдэн цагт, хаашаа ирэх, юу авчрах, машинаа хаана тавихыг тайлбарласан. "
                  "Тэр аль хэдийн ажилд орсон тул (B) буруу.",
                  "Please arrive at 8:45 a.m. on Monday, June 2, and go to the reception desk on the third floor"),
                q("What is Mateo asked to bring?",
                  "His own laptop computer",
                  "A pass for the staff parking lot",
                  "Identification and banking information",
                  "A copy of his signed contract",
                  "C", "detail",
                  "2-р догол мөрөнд цалин тохируулахын тулд зурагтай үнэмлэх, банкны мэдээллээ авчрахыг хүссэн. "
                  "Зөөврийн компьютер ширээн дээр нь бэлэн байх тул (A) буруу.",
                  "Please bring a photo ID and your bank details"),
                q("What can be inferred about parking during Mateo's first days?",
                  "He can use the staff lot behind the building.",
                  "The public garage on Clay Street is free.",
                  "Staff passes cost a small fee each month.",
                  "He will not need to pay for parking himself.",
                  "D", "inference",
                  "Лхагва хүртэл нийтийн зогсоол ашиглах ба «We will pay you back for the cost» гэсэн тул зардлыг "
                  "компани буцааж өгнө. Нэвтрэх эрх Лхагвад л ирэх тул (A) буруу.",
                  "We will pay you back for the cost."),
            ],
        ),
        daily(
            "social_post",
            "Read a post on a neighborhood message board.",
            """
Oakmont Neighbors Group
Posted by Chidi Nwosu, Sunday at 4:05 p.m.

Need a ladder or a drill but don't want to buy one? We're starting a tool-lending library! Several neighbors have donated tools, and they'll be kept in the shed behind the Oakmont Community Center. Anyone who lives in the neighborhood can borrow a tool for up to one week for free. The shed will be open on Saturdays from 9:00 a.m. to noon. If you have tools you no longer use, we'd love to add them to the collection.
""",
            [
                q("What is the main purpose of the post?",
                  "To sell some tools that a neighbor no longer needs",
                  "To introduce a new way for neighbors to share tools",
                  "To ask for volunteers to help build a new shed",
                  "To announce new opening hours at the community center",
                  "B", "purpose",
                  "Чиди «We're starting a tool-lending library!» гэж, хөршүүд багаж үнэгүй зээлж болох шинэ санаачилгыг "
                  "танилцуулсан. Багажийг зарахгүй, зээлүүлнэ (A буруу).",
                  "We're starting a tool-lending library!"),
                q("What is true about borrowing a tool?",
                  "It does not cost anything.",
                  "A tool can be kept for a month.",
                  "Tools can be collected on any day.",
                  "Only people who donated tools may borrow.",
                  "A", "detail",
                  "Нийтлэлд хороололд амьдардаг хэн ч багажийг нэг долоо хоног хүртэл «for free» буюу үнэгүй зээлж болно "
                  "гэжээ. Саравч зөвхөн Бямба гарагт нээлттэй тул (C) буруу.",
                  "Anyone who lives in the neighborhood can borrow a tool for up to one week for free."),
            ],
        ),
        daily(
            "webpage",
            "Read a web page.",
            """
THE SAFFRON TABLE COOKING STUDIO
Book a Class

Thai Curries from Scratch
Saturday, March 15, 5:00-8:00 p.m. | $65 per person | 4 places left

Fresh Pasta by Hand
Sunday, March 16, 11:00 a.m.-1:30 p.m. | $55 per person | Full (join the waiting list)

Every class ends with a shared meal of the dishes you cook. Aprons and all ingredients are provided. Please tell us about any food allergies when you book.

Cancellation Policy
- Cancel 7 or more days before the class: full refund.
- Cancel 2 to 6 days before: 50% refund, or move to another class for free.
- Cancel less than 48 hours before: no refund.
""",
            [
                q("What is true about the Fresh Pasta by Hand class?",
                  "It takes place on a Saturday evening.",
                  "It costs more than the curry class.",
                  "No places are available at the moment.",
                  "Students must bring their own aprons.",
                  "C", "detail",
                  "Гоймонгийн хичээлийн хажууд «Full (join the waiting list)» гэжээ: одоогоор сул суудал алга. Энэ нь "
                  "Ням гарагт, $55 тул (A, B) буруу.",
                  "Full (join the waiting list)"),
                q("A student who booked the curry class cancels on March 11. What can the student do?",
                  "Get all of the money back",
                  "Get none of the money back",
                  "Pay a fee to join a later class",
                  "Move to another class at no cost",
                  "D", "inference",
                  "Карригийн хичээл 3-р сарын 15-нд; 11-нд цуцлах нь 4 хоногийн өмнө, «2 to 6 days before» ангилалд "
                  "орно. Тэгвэл 50% буцаалт эсвэл өөр хичээлд үнэгүй шилжих боломжтой.",
                  "Cancel 2 to 6 days before: 50% refund, or move to another class for free."),
                q("Which of the following is NOT included in the price of a class?",
                  "All the ingredients",
                  "Printed recipes",
                  "An apron to wear",
                  "A meal at the end",
                  "B", "negative",
                  "Хуудсанд хичээл бүр хамтын хоолоор төгсөж, хормогч, бүх орц өгнө гэжээ. Хэвлэсэн жорын тухай огт "
                  "дурдаагүй.",
                  ""),
            ],
        ),
        academic(
            "Environmental science",
            "When the Night Disappears",
            [
                "For most of human history, the night sky was filled with stars. Today, light from streetlights, "
                "buildings, and signs creates a glow over cities that can be seen from far away. This glow hides all "
                "but the brightest stars, and many city residents have never seen the Milky Way. Scientists refer to "
                "such excess artificial light as light pollution.",
                "The problem goes beyond our view of the stars. Many animals depend on natural cycles of light and "
                "darkness. Newly hatched sea turtles, for example, find the ocean by crawling toward the brightest "
                "horizon, which on a dark beach is the sky over the water. Bright lights along the shore can lead them "
                "inland instead. In humans, bright light at night can disturb sleep by reducing the body's production "
                "of melatonin, a hormone that helps control when we feel tired.",
                "Unlike many other kinds of pollution, light pollution is fairly easy to reduce. Shielded lamps that "
                "point downward light the ground without brightening the sky, and motion sensors can switch lights "
                "off when no one is around. Some towns that have taken such steps report both darker skies and lower "
                "energy bills. Because the problem disappears the moment the lights go off, its effects can be "
                "reversed almost immediately.",
            ],
            [
                q("According to the passage, why have many city residents never seen the Milky Way?",
                  "A glow from artificial lights hides most stars.",
                  "Tall buildings block their view of the night sky.",
                  "Air pollution makes the sky look cloudy at night.",
                  "The Milky Way can be seen only from the ocean.",
                  "A", "factual",
                  "1-р догол мөрөнд гудамж, барилгын гэрлийн туяа хамгийн тод одноос бусдыг нууж, хотын олон хүн Сүүн "
                  "замыг хэзээ ч хараагүй гэжээ. Барилга харааг хаадаг (B) гэж бичээгүй.",
                  "This glow hides all but the brightest stars, and many city residents have never seen the Milky Way."),
                q('The word "excess" in the passage is closest in meaning to',
                  "dim", "cheap", "extra", "harsh",
                  "C", "vocabulary",
                  "«excess» нь илүүдэл, хэрэгцээнээс хэтэрсэн гэсэн утгатай: гэрлийн бохирдол бол хэрэгтэйгээс илүү "
                  "хиймэл гэрэл. Хамгийн ойр нь «extra».",
                  "Scientists refer to such excess artificial light as light pollution."),
                q("Why does the author mention newly hatched sea turtles?",
                  "To show that turtles prefer beaches with bright lights",
                  "To give an example of animals harmed by artificial light",
                  "To explain why sea turtles lay their eggs at night",
                  "To compare the eyesight of turtles with that of humans",
                  "B", "purpose",
                  "2-р догол мөр гэрлийн бохирдол амьтдад нөлөөлдгийг ярьж, «for example» гэж яст мэлхийн зулзагыг "
                  "дурдсан: эргийн тод гэрэл тэднийг далай биш эх газар руу төөрүүлдэг.",
                  "Bright lights along the shore can lead them inland instead."),
                q("Which of the following is NOT mentioned as an effect of light pollution?",
                  "Fewer stars can be seen at night.",
                  "Young sea turtles head the wrong way.",
                  "People may sleep less well.",
                  "Traffic accidents become more common.",
                  "D", "negative_factual",
                  "Одод харагдахгүй болох (1-р догол мөр), яст мэлхий төөрөх ба хүний нойр алдагдах (2-р догол мөр) "
                  "дурдагдсан. Замын осол нэмэгдэх тухай эх бичвэрт огт байхгүй.",
                  ""),
                q("What can be inferred about light pollution compared with other kinds of pollution?",
                  "Its harm can end as soon as its cause is removed.",
                  "It costs much more money to bring under control.",
                  "It affects only people who live in large cities.",
                  "It has been studied by scientists for longer.",
                  "A", "inference",
                  "3-р догол мөрөнд бусад бохирдлоос ялгаатай нь гэрэл унтармагц асуудал алга болж, нөлөө нь бараг "
                  "даруй арилдаг гэжээ. Хотууд эрчим хүчний зардлаа бууруулсан тул (B) буруу.",
                  "Because the problem disappears the moment the lights go off, its effects can be reversed almost "
                  "immediately."),
            ],
        ),
    ],
    "lower": [
        words(
            "History",
            "The ancient Olympic Games were held in Olympia, in southern Greece, for more than a thousand years. "
            "They to[ok] place ev[ery] four ye[ars] in ho[nor] of Zeus, the king of the gods. "
            "Only fr[ee] men co[uld] take pa[rt] in t[he] races, wres[tling], and ot[her] events. "
            "Winners received a simple crown of olive leaves rather than money. "
            "The modern Olympics, first held in 1896, were inspired by these ancient contests.",
            [
                "took — болсон. «took place» = болж өнгөрсөн; «take place»-ийн өнгөрсөн цаг.",
                "every — бүр. «every four years» = дөрвөн жил тутамд.",
                "years — жилүүд. «four» гэсэн тооны дараа олон тоо.",
                "honor — хүндэтгэл. «in honor of Zeus» = Зевсийг хүндэтгэн.",
                "free — эрх чөлөөтэй. «free men» = боол биш, чөлөөт эрчүүд.",
                "could — чадах, эрхтэй байх. «could take part» = оролцож болдог байсан; «can»-ий өнгөрсөн цаг.",
                "part — хэсэг. «take part in» = ...-д оролцох гэсэн тогтмол хэллэг.",
                "the — тодорхой артикль; «the races» = уралдаанууд.",
                "wrestling — бөх, барилдаан. Уралдааны дараа жагсаасан нэг тэмцээн.",
                "other — бусад. «and other events» = болон бусад төрөл.",
            ],
        ),
        daily(
            "text_messages",
            "Read a chain of text messages.",
            """
Ebru (8:15 p.m.): Hi! Oscar wants to stay up until 9:00 to finish his movie. Is that OK?
Karin (8:17 p.m.): Sorry, no. He has school tomorrow. Bedtime is 8:30.
Ebru (8:18 p.m.): No problem. Can he watch the rest tomorrow?
Karin (8:19 p.m.): Yes. Please let him read in bed for ten minutes first. He likes that.
Ebru (8:20 p.m.): Sure. I'll tell him now.
""",
            [
                q("What time should Oscar go to bed?",
                  "At 8:15", "At 8:20", "At 8:30", "At 9:00",
                  "C", "detail",
                  "Карин «Bedtime is 8:30» гэж бичсэн. 9:00 бол Оскарын хүссэн цаг.",
                  "Bedtime is 8:30."),
                q("What will Oscar probably do before he goes to sleep?",
                  "Read for a short time",
                  "Finish watching his movie",
                  "Call his mother on the phone",
                  "Do his homework for school",
                  "A", "inference",
                  "Карин түүнийг унтахаасаа өмнө орондоо арван минут ном уншуулахыг хүссэн. Киногоо маргааш үзнэ (B буруу).",
                  "Please let him read in bed for ten minutes first."),
            ],
        ),
        daily(
            "form",
            "Read a form.",
            """
BROOKHAVEN PUBLIC LIBRARY
LIBRARY CARD APPLICATION

First name: __________  Last name: __________
Address: ____________________
Phone: __________  Email: __________
Date of birth: __________

Who can get a card?
- Anyone who lives, works, or goes to school in Brookhaven.
- Children under 14 need a parent to sign this form.

What to bring:
- A photo ID, and
- Something with your current address on it, such as a bill or a letter.

Cards are free. A lost card costs $3 to replace.
Card holders can borrow up to 15 items at a time.
""",
            [
                q("Who needs a parent to sign the form?",
                  "People who work in Brookhaven",
                  "Children under 14",
                  "People without a photo ID",
                  "Students at local schools",
                  "B", "detail",
                  "Маягтад «Children under 14 need a parent to sign this form» гэжээ: 14 хүрээгүй хүүхдийн маягтад "
                  "эцэг эх гарын үсэг зурна.",
                  "Children under 14 need a parent to sign this form."),
                q("What should an applicant bring to show where he or she lives?",
                  "A photo ID card only",
                  "A card from another library",
                  "A form signed by a neighbor",
                  "A bill with his or her address",
                  "D", "detail",
                  "«What to bring» хэсэгт зурагтай үнэмлэхээс гадна одоогийн хаяг бүхий төлбөрийн баримт эсвэл захидал "
                  "авчрахыг хүссэн. Зөвхөн үнэмлэх хангалтгүй (A буруу).",
                  "Something with your current address on it, such as a bill or a letter."),
                q("Which of the following is NOT stated on the form?",
                  "The cost of replacing a lost card",
                  "How many items can be borrowed",
                  "How long items may be kept out",
                  "Who is allowed to get a card",
                  "C", "negative",
                  "Маягтад алдсан картын үнэ ($3), нэг удаад авах тоо (15), хэн карт авч болохыг бичсэн. Номыг хэр "
                  "удаан байлгаж болох хугацаа огт байхгүй.",
                  ""),
            ],
        ),
    ],
    "upper": [
        words(
            "Psychology",
            "Groupthink occurs when the desire for harmony or loyalty within a group leads its members to make poor "
            "decisions. "
            "Members supp[ress] their dou[bts], treat sil[ence] as agre[ement], and ign[ore] warnings fr[om] "
            "outsiders. "
            "The res[ult] is of[ten] a pl[an] that n[o] one truly supports but everyone accepts. "
            "The psychologist Irving Janis, who made the term widely known in the 1970s, used it to explain several costly "
            "decisions made by government advisers.",
            [
                "suppress — дарах, нуух. «suppress their doubts» = эргэлзээгээ дарж хэлэхгүй байх.",
                "doubts — эргэлзээ. «their» гэсний дараах олон тооны нэр үг.",
                "silence — чимээгүй байдал. «treat silence as agreement» = дуугүй байхыг зөвшөөрөл гэж үзэх.",
                "agreement — зөвшөөрөл, санал нэгдэл. «treat ... as agreement» хэлбэрт нэр үг ирнэ.",
                "ignore — үл тоох. «ignore warnings» = анхааруулгыг үл тоох.",
                "from — -аас. «warnings from outsiders» = гаднын хүмүүсийн анхааруулга.",
                "result — үр дүн. «The result is often» = үр дүн нь ихэвчлэн ...байдаг.",
                "often — ихэвчлэн. «is often a plan» = ихэнхдээ ...төлөвлөгөө байдаг.",
                "plan — төлөвлөгөө. Бүлгийн гаргасан шийдвэр; «that no one truly supports».",
                "no — «no one» буюу хэн ч ...гүй; араас нь ирэх «but everyone accepts» гэсэн хэсэгтэй эсрэг утга үүсгэнэ.",
            ],
        ),
        academic(
            "History",
            "Tea's Journey Around the World",
            [
                "Tea is made from the leaves of a single plant, Camellia sinensis, native to the region where "
                "southwestern China meets Southeast Asia. For centuries the Chinese valued it mainly as a medicine "
                "before it became an everyday drink. By the eighth century its preparation had become an art, "
                "described by the scholar Lu Yu in The Classic of Tea, and Buddhist monks later carried the custom to "
                "Japan.",
                "Tea traveled west along two very different routes, and the words for it still reveal which one a "
                "society used. Overland traders carried it across Central Asia using the word cha, common in most of "
                "China; this is why Russian, Persian, and many other languages call it chai or chay. Tea that reached "
                "Europe by sea, however, was shipped largely by Dutch merchants from Fujian, where the local word was "
                "te, the source of English tea and French thé.",
                "In Britain, tea was at first a costly luxury, but by the nineteenth century it had become the "
                "national drink. Unwilling to depend on China for their supply, British merchants began growing tea "
                "in India, where a native variety had been found in Assam, and later in Ceylon, now Sri Lanka. These "
                "plantations made tea affordable to ordinary workers, helping it become one of the most widely "
                "consumed drinks on Earth.",
            ],
            [
                q("What is the passage mainly about?",
                  "Why tea was first used as a medicine in China",
                  "How a drink from one region came to be enjoyed worldwide",
                  "How Dutch merchants took control of the tea trade",
                  "Why the British came to prefer Indian tea to Chinese tea",
                  "B", "main_idea",
                  "Эх бичвэр цайны гарал үүслийг, хуурай ба далайн замаар баруун тийш тархсаныг, Британи болон Энэтхэгийн "
                  "тариалангаар дэлхий даяар түгснийг өгүүлдэг. Бусад нь зөвхөн нэг хэсгийн дэлгэрэнгүй.",
                  ""),
                q('The word "reveal" in the passage is closest in meaning to',
                  "hide", "change", "follow", "show",
                  "D", "vocabulary",
                  "«reveal» нь илрүүлэх, харуулах гэсэн утгатай: цайны нэр тухайн нийгэм аль замаар цай авсныг харуулдаг. "
                  "Хамгийн ойр нь «show»; «hide» эсрэг утгатай.",
                  "the words for it still reveal which one a society used"),
                q("What can be inferred about a language in which the word for tea sounds like \"cha\"?",
                  "Its speakers probably first got tea by land.",
                  "Its speakers bought tea mainly from the Dutch.",
                  "Its word for tea came from the region of Fujian.",
                  "Its speakers first drank tea only as a medicine.",
                  "A", "inference",
                  "2-р догол мөрөнд хуурай замын худалдаачид «cha» гэдэг үгийг дагуулсан, тиймээс орос, перс хэлэнд "
                  "«chai» гэдэг гэжээ. Харин Фүжяний «te» нь далайн замаар Голландчуудаар дамжсан (B, C буруу).",
                  "Overland traders carried it across Central Asia using the word cha"),
                q("Why does the author mention English tea and French thé?",
                  "To show that European languages borrowed from Russian",
                  "To explain why tea became the national drink of Britain",
                  "To give examples of words that arrived by the sea route",
                  "To suggest that Dutch merchants preferred French buyers",
                  "C", "purpose",
                  "2-р догол мөрийн төгсгөлд далайгаар Голландын худалдаачид Фүжяниас цай зөөсөн, тэндхийн «te» үгээс "
                  "англи «tea», франц «thé» гарсан гэжээ: далайн замын үгсийн жишээ.",
                  "where the local word was te, the source of English tea and French thé"),
                q("According to the passage, why did British merchants begin growing tea in India?",
                  "Tea plants could not grow in Britain's cold climate.",
                  "They did not want to rely on China for their tea.",
                  "Indian tea was more popular as a medicine.",
                  "Dutch merchants had stopped selling tea to Britain.",
                  "B", "factual",
                  "3-р догол мөрөнд «Unwilling to depend on China for their supply» буюу Хятадаас хамааралтай байхыг "
                  "хүсээгүй тул Энэтхэгт тариалж эхэлсэн гэжээ.",
                  "Unwilling to depend on China for their supply, British merchants began growing tea in India"),
            ],
        ),
    ],
}
