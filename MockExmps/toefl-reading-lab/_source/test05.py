"""TOEFL Reading Lab test 05."""

from parts import academic, daily, q, words

TEST = {
    "number": 5,
    "summary": "Элэгдэл, хувьцааны зах зээл, монгол гэрийн бүтэц, толинд өөрийгөө таньдаг амьтад болон өдөр тутмын 6 текст",
    "router": [
        words(
            "Earth science",
            "Erosion is the process by which water, wind, and ice wear away rock and soil and carry them to new "
            "places. "
            "Over lo[ng] periods, riv[ers] can c[ut] deep val[leys] into ha[rd] rock. "
            "Wi[nd] blows ti[ny] grains o[f] sand aga[inst] rocks a[nd] slowly wears them away. "
            "Farmers try to slow erosion by planting trees and grasses, whose roots hold the soil firmly in place.",
            [
                "long — урт. «Over long periods» = урт хугацааны турш.",
                "rivers — голууд. «can cut deep valleys» — урсгал ус хөндий зүсдэг; олон тоо.",
                "cut — зүсэх, огтлох. «can cut deep valleys into hard rock» = хатуу чулуулагт гүн хөндий зүсэх.",
                "valleys — хөндийнүүд. «deep» тэмдэг нэрийн дараах олон тооны нэр үг.",
                "hard — хатуу. «hard rock» = хатуу чулуулаг; «rock» нэр үгийг тодотгосон тэмдэг нэр.",
                "Wind — салхи. Эхний өгүүлбэрт «water, wind, and ice» гэж дурдсан хүчний нэг; «blows» үйл үгийн эзэн.",
                "tiny — өчүүхэн, жижигхэн. «tiny grains of sand» = элсний жижигхэн ширхэг.",
                "of — «grains of sand» = элсний ширхэг.",
                "against — -ыг мөргөн, ...руу. «blows ... against rocks» = чулуу руу үлээж мөргүүлэх.",
                "and — ба, тэгээд. Салхины хоёр үйлдлийг (үлээх, аажмаар элээх) холбосон холбоос үг.",
            ],
        ),
        words(
            "Economics",
            "The stock market is a system in which people buy and sell shares, which are small pieces of ownership "
            "in companies. "
            "When a com[pany] sells sha[res] to t[he] public, i[t] raises mo[ney] that it can use to grow. "
            "Inve[stors] then tr[ade] the sha[res] among thems[elves], and pri[ces] rise or fall with demand. "
            "A share's price therefore reflects what investors believe the company will earn in the future.",
            [
                "company — компани. «When a company sells shares» — «a» гэсний дараах ганц тооны нэр үг.",
                "shares — хувьцаа. Эхний өгүүлбэрт тайлбарласан «shares»; компани олон нийтэд зардаг.",
                "the — тодорхой артикль; «to the public» = олон нийтэд.",
                "it — тэр (компани). Өгүүлбэрийн хоёр дахь хэсгийн эзэн; өмнөх «a company»-г заана.",
                "money — мөнгө. «raises money» = мөнгө босгох, хөрөнгө татах.",
                "Investors — хөрөнгө оруулагчид. Хувьцаа худалдан авч арилждаг хүмүүс; өгүүлбэрийн эхний үг.",
                "trade — арилжих. «trade the shares among themselves» = хувьцааг хоорондоо арилжих.",
                "shares — хувьцаа. Хөрөнгө оруулагчид хоорондоо арилждаг зүйл.",
                "themselves — өөрсдөө. «among themselves» буюу өөр хоорондоо; хөрөнгө оруулагчид бие биетэйгээ арилжина.",
                "prices — үнэ. «prices rise or fall with demand» = үнэ эрэлтээс хамаарч өснө эсвэл буурна.",
            ],
        ),
        daily(
            "notice",
            "Read a notice.",
            """
EASTGATE STATION: TICKET MACHINES BEING REPLACED

From Monday, February 9, to Sunday, February 15, the ticket machines in the main hall will be removed and replaced with new ones. During this time, please buy your ticket in one of these ways:
- At the ticket office next to Platform 1 (open 6:00 a.m. to 10:00 p.m.)
- Through the Eastgate Rail app
- On the train, from the conductor (cash only, no extra charge this week)

The new machines will accept cards, phones, and cash.
""",
            [
                q("What is the main purpose of the notice?",
                  "To introduce a new kind of monthly train ticket",
                  "To announce that the station will close for a week",
                  "To explain other ways to buy tickets",
                  "To warn travelers that ticket prices will go up",
                  "C", "purpose",
                  "Мэдэгдэлд 2-р сарын 9-15-ны хооронд тасалбарын машинуудыг солих тул тасалбараа өөр гурван аргаар "
                  "авахыг тайлбарласан. Буудал хаагдахгүй, касс ажиллана (B буруу).",
                  "During this time, please buy your ticket in one of these ways:"),
                q("What is true about buying a ticket on the train this week?",
                  "It costs more than usual.",
                  "It must be paid for in cash.",
                  "It is allowed only after 10:00 p.m.",
                  "It can be paid for by phone.",
                  "B", "detail",
                  "Мэдэгдэлд галт тэрэг дээр кондуктороос «cash only» буюу зөвхөн бэлнээр, энэ долоо хоногт нэмэлт "
                  "төлбөргүй авна гэжээ. Тиймээс (A) буруу.",
                  "On the train, from the conductor (cash only, no extra charge this week)"),
            ],
        ),
        daily(
            "email",
            "Read an email.",
            """
To: All students and staff
From: Halden University IT Services
Subject: Moving to the new email system

Dear students and colleagues,

On the weekend of March 21-22, all university email accounts will be moved to our new system, CampusMail. Your email address and password will not change, and all of your old messages will be copied automatically.

During the move, from 6:00 p.m. on Friday, March 20, until Monday morning, you will be able to receive messages but not send them. Please send any urgent emails before then.

After the move, you will need to install the CampusMail app on your phone, because the old app will stop working on March 23. Saved contacts will not be copied, so please export them before Friday.

IT Services
""",
            [
                q("What is the main purpose of the email?",
                  "To ask users to choose a new password",
                  "To prepare users for a new email system",
                  "To announce that email addresses will change",
                  "To report a problem with the university's network",
                  "B", "purpose",
                  "Имэйлд бүх хаягийг 3-р сарын 21-22-нд CampusMail шинэ системд шилжүүлэх тул хэрэглэгчид юу хийхийг "
                  "тайлбарласан. Хаяг, нууц үг өөрчлөгдөхгүй тул (A, C) буруу.",
                  "all university email accounts will be moved to our new system, CampusMail"),
                q("According to the email, what will happen during the move?",
                  "Users will be unable to send emails.",
                  "Users will lose their old messages.",
                  "Users will receive new email addresses.",
                  "Users will not get any new messages.",
                  "A", "detail",
                  "2-р догол мөрөнд Баасан гарагийн оройноос Даваа гарагийн өглөө хүртэл захидал хүлээн авч болох ч "
                  "илгээж болохгүй гэжээ. Хүлээн авах боломжтой тул (D) буруу.",
                  "you will be able to receive messages but not send them"),
                q("What can be inferred about users' saved contacts?",
                  "They will appear in the new app.",
                  "They can still be copied after March 23.",
                  "They will be lost unless users export them.",
                  "They are stored safely by IT Services.",
                  "C", "inference",
                  "Имэйлийн төгсгөлд хадгалсан харилцагчид хуулагдахгүй тул Баасан гарагаас өмнө экспортлохыг хүссэн. "
                  "Тэгэхээр экспортлохгүй бол алга болно. Мессежүүд л автоматаар хуулагдана (A буруу).",
                  "Saved contacts will not be copied, so please export them before Friday."),
            ],
        ),
        daily(
            "text_messages",
            "Read a chain of text messages.",
            """
Bongani (9:32 a.m.): The printer on our floor is jammed again, and the client meeting starts at 10:00. I need ten copies of the report.
Claire (9:34 a.m.): Oh no. The one on the fourth floor works, but you need a code to use it. Mine is 4417.
Bongani (9:35 a.m.): Thanks! Should I also email the report to the client in case they want a digital copy?
Claire (9:36 a.m.): Good idea. I'll call IT about our printer.
""",
            [
                q("Why does Claire give Bongani a number?",
                  "So that he can use a different printer",
                  "So that he can join the meeting online",
                  "So that he can unlock the meeting room",
                  "So that he can call the IT office",
                  "A", "inference",
                  "Клэр дөрөвдүгээр давхрын принтер ажилладаг ч код хэрэгтэй гээд өөрийн кодыг өгсөн. Тэгэхээр тоо нь "
                  "өөр принтер ашиглахад зориулагдсан. IT руу Клэр өөрөө залгана (D буруу).",
                  "The one on the fourth floor works, but you need a code to use it. Mine is 4417."),
                q("What will Claire do next?",
                  "Contact IT about the jammed printer",
                  "Email the report to the client",
                  "Print the copies for Bongani",
                  "Move the meeting to a later time",
                  "A", "detail",
                  "Клэр «I'll call IT about our printer» гэж бичсэн. Тайланг үйлчлүүлэгч рүү имэйлээр явуулах санааг "
                  "Бонгани гаргасан (B буруу).",
                  "I'll call IT about our printer."),
            ],
        ),
        daily(
            "menu",
            "Read a menu.",
            """
LAKEMONT MIDDLE SCHOOL CAFETERIA
Lunch Menu: Week of October 13

Monday: Chicken noodle soup with bread (G)
Tuesday: Bean and cheese tacos (D)
Wednesday: Fish sticks with rice (F, G)
Thursday: Vegetable fried rice (S)
Friday: Cheese pizza (D, G)

Every lunch comes with fruit and a choice of milk or juice. Water is available at no cost.

Allergy key: D = dairy, F = fish, G = gluten, S = soy
Our kitchen does not use peanuts or tree nuts.

Students with allergies can ask for a special meal. A parent must fill out a form at the school office at least one week in advance.
""",
            [
                q("Which main dish would be safe for a student who cannot eat dairy or gluten?",
                  "Chicken noodle soup",
                  "Vegetable fried rice",
                  "Fish sticks with rice",
                  "Bean and cheese tacos",
                  "B", "inference",
                  "Тэмдэглэгээгээр сүүн бүтээгдэхүүн нь D, цавуулаг нь G. Аль алиныг нь агуулаагүй хоол бол зөвхөн S "
                  "тэмдэгтэй ногоотой шарсан будаа. Тако (D), шөл (G), загас (F, G) тохирохгүй.",
                  "Thursday: Vegetable fried rice (S)"),
                q("What must happen before a student can get a special meal?",
                  "A parent must pay an extra fee at the school office.",
                  "The student must call the cafeteria the day before.",
                  "The student must bring a note from home that day.",
                  "A parent must complete a form a week ahead.",
                  "D", "detail",
                  "Цэсний төгсгөлд тусгай хоол авахын тулд эцэг эх нь сургуулийн оффист дор хаяж долоо хоногийн өмнө "
                  "маягт бөглөх ёстой гэжээ. Нэмэлт төлбөрийн тухай байхгүй (A буруу).",
                  "A parent must fill out a form at the school office at least one week in advance."),
                q("Which of the following is NOT stated on the menu?",
                  "Each lunch includes fruit.",
                  "Water is free of charge.",
                  "A lunch costs $3.50 a day.",
                  "The kitchen does not use nuts.",
                  "C", "negative",
                  "Цэсэнд үдийн хоол бүр жимстэй, ус үнэгүй, гал тогоо самар хэрэглэдэггүй гэж бичсэн. Үдийн хоолны "
                  "үнийн тухай огт дурдаагүй.",
                  ""),
            ],
        ),
        academic(
            "Architecture",
            "The Mongolian Ger",
            [
                "For centuries, herding families on the Mongolian steppe have lived in gers, round tents that can be "
                "taken apart and moved with the seasons. The frame consists of wooden lattice walls that fold like an "
                "accordion, long roof poles, and a wooden ring at the top called the toono. This frame is wrapped in layers of "
                "felt made from sheep's wool and covered with a waterproof outer cloth, all tied in place with ropes. "
                "An experienced family can put up a ger in a few hours.",
                "Every part of the design suits a harsh climate. The round shape offers little resistance to strong "
                "winds, and it encloses the most space with the least material. A stove in the center heats the "
                "interior evenly, and its smoke escapes through the toono, which also lets in daylight. In winter, "
                "families add extra layers of felt; in summer, they roll up the lower edge of the covering to let air "
                "flow through.",
                "The ger is more than a shelter. Its door traditionally faces south, and the patch of sunlight that "
                "falls through the toono moves around the inside during the day, once serving as a kind of clock. "
                "Today gers remain common in the countryside and on the edges of Ulaanbaatar, and their light, "
                "portable design continues to interest architects.",
            ],
            [
                q("According to the passage, what is the toono?",
                  "A wall made of folding wooden strips",
                  "A layer of felt added in winter",
                  "A ring at the top of the frame",
                  "A stove in the center of the ger",
                  "C", "factual",
                  "1-р догол мөрөнд хүрээ нь эвхэгддэг хана, унь, дээд талын «a wooden ring at the top called the toono» "
                  "буюу тооноос бүрдэнэ гэжээ. Эвхэгддэг модон тор (A) нь тооно биш, хана.",
                  "a wooden ring at the top called the toono"),
                q('The word "harsh" in the passage is closest in meaning to',
                  "dry", "mild", "changing", "severe",
                  "D", "vocabulary",
                  "«harsh» нь хатуу ширүүн гэсэн утгатай: хүчтэй салхи, хүйтэн өвөлтэй уур амьсгал. Хамгийн ойр нь "
                  "«severe»; «mild» эсрэг утгатай.",
                  "Every part of the design suits a harsh climate."),
                q("Why does the author mention that the round shape \"encloses the most space with the least "
                  "material\"?",
                  "To show that gers are larger than other tents",
                  "To explain one advantage of the ger's form",
                  "To suggest that felt is costly to produce",
                  "To describe how the frame is put together",
                  "B", "purpose",
                  "2-р догол мөр гэрийн загвар бүр хатуу уур амьсгалд тохирдгийг харуулдаг. Дугуй хэлбэр бага материалаар "
                  "их зай хүрээлдэг гэдэг нь энэ хэлбэрийн нэг давуу тал.",
                  "Every part of the design suits a harsh climate. The round shape offers little resistance to strong "
                  "winds, and it encloses the most space with the least material."),
                q("Which of the following is NOT mentioned as a way the ger suits its climate?",
                  "Its shape resists strong winds.",
                  "Felt layers can be added in winter.",
                  "Its covering can be rolled up in summer.",
                  "Its walls are made of heavy stone.",
                  "D", "negative_factual",
                  "2-р догол мөрөнд дугуй хэлбэр салхинд тэсвэртэй, өвөл эсгий нэмдэг, зун туургыг шуудаг гэжээ. Хана нь "
                  "чулуу биш, эвхэгддэг мод (1-р догол мөр).",
                  ""),
                q("What can be inferred about the patch of sunlight that falls through the toono?",
                  "It was the main source of heat in winter.",
                  "It shone mostly on the door of the ger.",
                  "It helped people tell the time.",
                  "It was used to dry the felt in summer.",
                  "C", "inference",
                  "3-р догол мөрөнд тооноор тусах нарны гэрэл өдрийн турш гэрийн дотор эргэлдэж, «a kind of clock» "
                  "болдог байсан гэжээ: байрлалаар нь цагийг тааварладаг байжээ. Гэрийг зуух халаадаг (A буруу).",
                  "moves around the inside during the day, once serving as a kind of clock"),
            ],
        ),
    ],
    "lower": [
        words(
            "Environmental science",
            "Recycling is the process of collecting used materials, such as glass, paper, and metal, and turning "
            "them into new products. "
            "Used gl[ass] bottles c[an] be mel[ted] and sha[ped] into n[ew] ones. "
            "Pa[per] is mi[xed] with wa[ter] and tur[ned] into fr[esh] sheets. "
            "Recycling saves energy and raw materials, and it means that less waste ends up in landfills. "
            "Many cities ask people to sort their waste into separate bins at home.",
            [
                "glass — шил. «glass bottles» = шилэн сав; эхний өгүүлбэрт «glass» дурдагдсан.",
                "can — чадна, болно. «can be melted» = хайлуулж болно.",
                "melted — хайлуулсан. Шилийг халааж хайлуулдаг; «be» дараа -ed хэлбэр.",
                "shaped — хэлбэржүүлсэн. «melted and shaped into new ones» = хайлуулж, шинэ сав болгон хэлбэржүүлнэ.",
                "new — шинэ. «new ones» = шинэ савнууд.",
                "Paper — цаас. Эхний өгүүлбэрт дурдсан материал; «sheets» гэсэн нь цаасыг заана.",
                "mixed — холисон. «mixed with water» = устай холино.",
                "water — ус. Цаасыг устай холиж зутан болгоно.",
                "turned — болгосон. «turned into» = ...болгон хувиргах.",
                "fresh — шинэ, цэвэр. «fresh sheets» = шинэ цаасан хуудас.",
            ],
        ),
        daily(
            "flyer",
            "Read a flyer.",
            """
STORY HOUR AT TURNPAGE BOOKS
Every Saturday at 10:30 a.m.

Bring your little ones (ages 3 to 6) to hear a story read aloud by one of our staff. After the story, children can color pictures from the book.

This week: a funny story about a snail who learns to swim.

Free! No need to sign up. Parents must stay in the store during story hour.
""",
            [
                q("Who is story hour for?",
                  "Young children aged three to six",
                  "Parents who want to buy new books",
                  "Children who can already read alone",
                  "Children aged six to ten",
                  "A", "detail",
                  "Хуудсанд «Bring your little ones (ages 3 to 6)» гэжээ: 3-6 настай бяцхан хүүхдүүдэд зориулсан.",
                  "Bring your little ones (ages 3 to 6) to hear a story read aloud"),
                q("What can be inferred about story hour?",
                  "Families can come without booking a place.",
                  "Parents may leave the store during it.",
                  "Children must bring a book from home.",
                  "It takes place twice every week.",
                  "A", "inference",
                  "Хуудсанд «No need to sign up» буюу бүртгүүлэх шаардлагагүй гэсэн тул гэр бүлүүд урьдчилан захиалахгүй "
                  "ирж болно. Эцэг эх дэлгүүрт үлдэх ёстой тул (B) буруу.",
                  "Free! No need to sign up."),
            ],
        ),
        daily(
            "email",
            "Read an email.",
            """
To: Samuel Okonkwo
From: Willowbrook Animal Clinic
Subject: Reminder: Biscuit's yearly checkup

Dear Mr. Okonkwo,

This is a reminder that your dog, Biscuit, is due for her yearly checkup. We have booked her in with Dr. Petrova on Thursday, May 8, at 4:15 p.m.

Please do not feed Biscuit for six hours before the visit, because the doctor will do a blood test. Water is fine. Bring her on a leash or in a carrier.

If this time does not work for you, please call us at 555-0128 at least one day before. We are open Monday to Saturday.

Best wishes,
Willowbrook Animal Clinic
""",
            [
                q("Why did the clinic send the email?",
                  "To ask the owner to choose a new doctor",
                  "To remind the owner of his dog's appointment",
                  "To invite the owner to a free training class",
                  "To give the owner the results of a blood test",
                  "B", "purpose",
                  "Имэйл «This is a reminder» гэж эхэлж, Бискитийн жилийн үзлэг 5-р сарын 8-нд болохыг сануулсан. Цусны "
                  "шинжилгээг үзлэгийн үеэр авна, хариу биш (D буруу).",
                  "This is a reminder that your dog, Biscuit, is due for her yearly checkup."),
                q("What should Mr. Okonkwo do before the visit?",
                  "Not let Biscuit drink any water",
                  "Give Biscuit no food for six hours",
                  "Bring a sample of Biscuit's food",
                  "Arrive one hour before the visit",
                  "B", "detail",
                  "Имэйлд цусны шинжилгээ авах тул үзлэгээс зургаан цагийн өмнөөс хоол өгөхгүй байхыг хүссэн. «Water is "
                  "fine» гэсэн тул (A) буруу.",
                  "Please do not feed Biscuit for six hours before the visit"),
                q("Which of the following is NOT mentioned in the email?",
                  "The name of the doctor",
                  "The time of the visit",
                  "The cost of the checkup",
                  "How to change the visit time",
                  "C", "negative",
                  "Имэйлд эмчийн нэр (Dr. Petrova), цаг (4:15), цагаа солих арга (утсаар залгах) бичигдсэн. Үзлэгийн "
                  "үнийн тухай огт байхгүй.",
                  ""),
            ],
        ),
    ],
    "upper": [
        words(
            "Psychology",
            "The bystander effect is the tendency for individuals to be less likely to help a person in need when "
            "other people are present. "
            "Each obse[rver] assumes th[at] another per[son] will st[ep] in, s[o] no one does. "
            "The lar[ger] the cr[owd], the le[ss] responsible ea[ch] member fe[els]. "
            "In experiments in the late 1960s, people who thought they alone could hear an emergency helped far "
            "more often than those who believed others were also listening.",
            [
                "observer — ажиглагч, гэрч. «Each» гэсний дараа ганц тооны нэр үг; явдлыг харж буй хүн.",
                "that — «assumes that ...» = ...гэж таамагладаг гэсэн холбоос үг.",
                "person — хүн. «another person» буюу өөр нэг хүн; гэрч бүр тусламжийг бусдаас хүлээдэг.",
                "step — алхам. «step in» = оролцох, тусламж үзүүлэхээр орох.",
                "so — тиймээс. «so no one does» = тиймээс хэн ч тусалдаггүй.",
                "larger — илүү том. «The larger ..., the less ...» = ...том байх тусам ...бага.",
                "crowd — олон хүн, цугласан хүмүүс. Гэрчүүдийн бүлэг.",
                "less — бага. «the less responsible» = төдий чинээ бага хариуцлага мэдэрнэ.",
                "each — бүр. «each member» = гишүүн бүр.",
                "feels — мэдэрдэг. «each member feels» = гишүүн бүр мэдэрнэ; ганц тоо тул -s.",
            ],
        ),
        academic(
            "Animal cognition",
            "Who Is in the Mirror?",
            [
                "In 1970 the psychologist Gordon Gallup devised a simple test of self-recognition. After chimpanzees "
                "had grown used to a mirror, he placed an odorless red mark on their brows while they were under "
                "anesthesia. When the animals woke and saw their reflections, they repeatedly touched the mark on "
                "their own faces, behavior suggesting that they understood the image to be themselves rather than "
                "another chimpanzee.",
                "Since then, the mark test has been tried on many species. Chimpanzees and orangutans usually pass, "
                "and so, according to some studies, do bottlenose dolphins, Asian elephants, and Eurasian magpies. "
                "Most monkeys, by contrast, fail even after long experience with mirrors, and human children "
                "typically pass only between about eighteen months and two years of age.",
                "Critics caution against reading too much into these results. The test depends heavily on vision, so "
                "it may underestimate species that rely chiefly on smell, such as dogs. When researchers presented dogs "
                "with samples of their own scent and that of other dogs, the animals treated the two differently, a "
                "hint of self-awareness that a mirror would never reveal. Failing the mark test, in other words, does "
                "not prove that an animal lacks a sense of self.",
            ],
            [
                q("According to the passage, what did the chimpanzees in Gallup's study do?",
                  "They tried to remove the marks from other chimpanzees.",
                  "They behaved as if another animal were in the mirror.",
                  "They ignored the mirror once the mark had been added.",
                  "They touched a mark that only the mirror showed them.",
                  "D", "factual",
                  "1-р догол мөрөнд шимпанзе толинд тусгалаа хараад нүүрэн дээрх тэмдэг рүүгээ дахин дахин гараа "
                  "хүргэсэн гэжээ. Тэд тусгалыг өөр амьтан биш өөрсдөө гэж ойлгосон тул (B) буруу.",
                  "they repeatedly touched the mark on their own faces"),
                q('The word "caution" in the passage is closest in meaning to',
                  "hope", "agree", "decide", "warn",
                  "D", "vocabulary",
                  "«caution against» нь ...-аас сэрэмжлүүлэх гэсэн утгатай: шүүмжлэгчид үр дүнг хэт их тайлбарлахаас "
                  "сэрэмжлүүлдэг. Хамгийн ойр нь «warn».",
                  "Critics caution against reading too much into these results."),
                q("What can be inferred about the dogs in the scent study?",
                  "They could tell their own scent from others'.",
                  "They preferred the scent of other dogs to any mirror.",
                  "They passed the mirror test when it was repeated.",
                  "They quickly lost interest in all of the samples.",
                  "A", "inference",
                  "3-р догол мөрөнд нохойнууд өөрийн болон бусад нохойн үнэрийг «treated the two differently» буюу "
                  "өөрөөр хүлээж авсан гэжээ: өөрийн үнэрийг бусдынхаас ялгадаг. Нохой толины сорилыг давсан гэж бичээгүй (C буруу).",
                  "the animals treated the two differently, a hint of self-awareness that a mirror would never reveal"),
                q("How does the third paragraph relate to the first two paragraphs?",
                  "It explains why chimpanzees did better than monkeys.",
                  "It describes a newer form of Gallup's experiment.",
                  "It gives more examples of species that pass the test.",
                  "It questions what the test described earlier can show.",
                  "D", "paragraph_relationship",
                  "1, 2-р догол мөр толины сорил, түүнийг давсан амьтдыг тайлбарласан. 3-р нь «Critics caution» гэж "
                  "эхэлж, сорил харааны мэдрэмжид тулгуурладаг тул бүх зүйлийг харуулж чадахгүйг тайлбарлана.",
                  "Failing the mark test, in other words, does not prove that an animal lacks a sense of self."),
                q("Why does the author mention human children in the second paragraph?",
                  "To argue that young children are less clever than apes",
                  "To explain how Gallup first developed the mark test",
                  "To show that even humans pass only after a certain age",
                  "To suggest that monkeys learn faster than children",
                  "C", "purpose",
                  "2-р догол мөрөнд хүүхдүүд ихэвчлэн 18 сараас хоёр нас хүртэлх үед л сорилыг давдаг гэжээ: хүн ч "
                  "тодорхой наснаас хойш л өөрийгөө таньдгийг харуулсан жишээ.",
                  "human children typically pass only between about eighteen months and two years of age"),
            ],
        ),
    ],
}
