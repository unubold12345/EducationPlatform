"""TOEFL Reading Lab test 02."""

from parts import academic, daily, q, words

TEST = {
    "number": 2,
    "summary": "Хүлэмжийн нөлөө, хөдөлмөрийн хуваарь, намрын навчны өнгө, чингэлэг тээвэр ба дэлхийн худалдаа болон өдөр тутмын 6 текст",
    "router": [
        words(
            "Environmental science",
            "The greenhouse effect is the warming of a planet's surface by gases in its atmosphere that trap heat. "
            "Sunlight pas[ses] through t[he] air a[nd] warms t[he] ground, wh[ich] then gi[ves] off heat. "
            "Gases su[ch] as car[bon] dioxide abs[orb] part o[f] this heat and send some of it back toward the "
            "surface. "
            "Without this natural effect, Earth would be far too cold for most life. "
            "However, burning coal, oil, and gas adds more of these gases and makes the effect stronger.",
            [
                "passes — нэвтэрч өнгөрдөг. «Sunlight passes through the air» = нарны гэрэл агаараар нэвтэрнэ.",
                "the — тодорхой артикль; «through the air» = агаараар.",
                "and — ба, тэгээд. Нарны гэрлийн хоёр үйлдлийг («passes», «warms») холбоно.",
                "the — тодорхой артикль; «warms the ground» = газрын гадаргууг дулаацуулна.",
                "which — «which then gives off heat»: газар өөрөө дулаан ялгаруулдаг гэж тайлбарласан холбоос үг.",
                "gives — ялгаруулдаг. «gives off heat» = дулаан ялгаруулах; ганц тооны эзэнтэй тул -s.",
                "such — «such as» = жишээлбэл, тухайлбал гэсэн тогтмол хослол.",
                "carbon — нүүрстөрөгч. «carbon dioxide» = нүүрсхүчлийн хий, гол хүлэмжийн хий.",
                "absorb — шингээх. Хий дулааны нэг хэсгийг шингээж, буцааж газар руу илгээнэ.",
                "of — «part of this heat» = энэ дулааны нэг хэсэг.",
            ],
        ),
        words(
            "Economics",
            "The division of labor is the separation of a work process into smaller tasks, each done by a different "
            "person or group. "
            "When peo[ple] focus o[n] a sin[gle] task, th[ey] become fas[ter] and mo[re] skilled at it. "
            "In a la[rge] car fac[tory], for exa[mple], each wor[ker] may repeat just one step many times a day. "
            "In 1776 the economist Adam Smith argued that such specialization is a key source of national wealth.",
            [
                "people — хүмүүс. «they become» гэж олон тоогоор дахин заагдсан эзэн.",
                "on — «focus on» = ...-д анхаарлаа төвлөрүүлэх гэсэн тогтмол хослол.",
                "single — ганц, нэг. «a single task» = ганцхан ажил.",
                "they — тэд. Өгүүлбэрийн хоёр дахь хэсгийн эзэн, «people»-г заана.",
                "faster — илүү хурдан. «faster and more skilled» гэж харьцуулах зэрэг хоёулаа ирнэ.",
                "more — илүү. «more skilled» = илүү чадварлаг; урт тэмдэг нэрийн харьцуулах зэрэг.",
                "large — том. «a large car factory» = машины том үйлдвэр.",
                "factory — үйлдвэр. Машин хийдэг газар: «car factory».",
                "example — жишээ. «for example» = жишээлбэл.",
                "worker — ажилчин. «each» гэсний дараа ганц тооны нэр үг ирнэ.",
            ],
        ),
        daily(
            "notice",
            "Read a notice.",
            """
CAMPUS COPY CENTER
Extended Hours for Final Exams

From Monday, December 8, to Friday, December 19, the Copy Center in the Student Union will be open from 7:00 a.m. to midnight every day, including weekends. During this period, large poster printing will not be available, but regular printing, copying, and binding will continue as usual.

Our normal hours (8:00 a.m. to 6:00 p.m., Monday to Friday) return on Monday, December 22.
""",
            [
                q("What is the main purpose of the notice?",
                  "To explain how to print posters for class projects",
                  "To announce longer opening hours for a short time",
                  "To tell students that the Copy Center is moving",
                  "To say that the Copy Center will close on weekends",
                  "B", "purpose",
                  "Мэдэгдэлд Хувилах төв 12-р сарын 8-19-нд амралтын өдрүүдийг оруулаад өдөр бүр өглөөний 7-оос "
                  "шөнө дунд хүртэл ажиллана гэжээ: шалгалтын үеийн түр сунгасан цаг. Амралтын өдөр ч ажиллах тул (D) буруу.",
                  "will be open from 7:00 a.m. to midnight every day, including weekends"),
                q("Which service will be unavailable from December 8 to December 19?",
                  "Binding documents",
                  "Making photocopies",
                  "Regular printing",
                  "Printing large posters",
                  "D", "detail",
                  "Мэдэгдэлд энэ хугацаанд «large poster printing will not be available» гэж, харин энгийн хэвлэл, "
                  "хувилах, хавтаслах үйлчилгээ хэвээр гэжээ.",
                  "large poster printing will not be available"),
            ],
        ),
        daily(
            "email",
            "Read an email.",
            """
To: New Volunteer Counselors
From: Teresa Lindgren, Camp Pinecrest
Subject: Orientation weekend, June 14-15

Hello everyone,

Welcome to the Camp Pinecrest team! Before campers arrive on June 22, all new counselors must attend our orientation weekend on June 14 and 15. You will learn our safety rules, meet the group leaders, and practice the activities you will lead, such as canoeing and campfire cooking.

A bus will leave the Brookside Station parking lot at 8:00 a.m. on Saturday and bring you back at 5:00 p.m. on Sunday. You will sleep in the cabins, so please bring a sleeping bag, a flashlight, and clothes that can get dirty. All meals are provided.

If you have not yet returned your signed health form, please email it to me by June 10.

See you soon,
Teresa
""",
            [
                q("Why did Teresa write the email?",
                  "To ask counselors to choose the activities they want to lead",
                  "To give new counselors details about a required event",
                  "To thank volunteers for their work during the summer",
                  "To tell counselors that the campers will arrive early",
                  "B", "purpose",
                  "Имэйлд шинэ зөвлөхүүд 6-р сарын 14-15-ны танилцах сургалтад заавал оролцох ёстой гээд, автобус, "
                  "авчрах зүйл зэрэг дэлгэрэнгүйг өгсөн. Хүүхдүүд 22-нд ирэх нь хэвээр тул (D) буруу.",
                  "all new counselors must attend our orientation weekend on June 14 and 15"),
                q("According to the email, what will counselors do during orientation?",
                  "Meet the parents of the campers",
                  "Choose their cabins for the summer",
                  "Practice the activities they will lead",
                  "Fill in their health forms together",
                  "C", "detail",
                  "1-р догол мөрөнд аюулгүйн дүрэм сурах, бүлгийн ахлагчидтай танилцах, удирдах үйл ажиллагаагаа "
                  "дадлагажуулах гэжээ. Эцэг эх биш, бүлгийн ахлагчидтай уулзана (A буруу).",
                  "practice the activities you will lead, such as canoeing and campfire cooking"),
                q("What can be inferred about the orientation weekend?",
                  "It will begin after the campers have arrived.",
                  "Counselors will spend the night at the camp.",
                  "Counselors must bring their own food.",
                  "Counselors will drive themselves to the camp.",
                  "B", "inference",
                  "2-р догол мөрөнд «You will sleep in the cabins» гэж, унтлагын уут авчрахыг хүссэн тул лагерьт "
                  "хонох болно. Хоол бүгд олгогдох тул (C), автобус явах тул (D) буруу.",
                  "You will sleep in the cabins, so please bring a sleeping bag"),
            ],
        ),
        daily(
            "social_post",
            "Read a post on a neighborhood message board.",
            """
Northside Neighbors Board
Posted by Olu Adeyemi, today at 9:20 a.m.

FREE MOVING BOXES! We finished unpacking last weekend and have about 30 boxes in good condition, plus a roll of bubble wrap. They're stacked by the side door of 27 Birch Court. Just take what you need. There's no need to message me first. Anything left by Sunday night goes to recycling, so please come before then!
""",
            [
                q("Why did Olu write the post?",
                  "To ask neighbors to help him move house",
                  "To sell his moving boxes at a low price",
                  "To find someone who can recycle his boxes",
                  "To offer items to anyone who wants them",
                  "D", "purpose",
                  "Олу «FREE MOVING BOXES!» гэж, хайрцгуудаа хэрэгтэй хүн бүр үнэгүй авч болно гэжээ. Тэд аль хэдийн "
                  "нүүж дууссан тул (A), үнэгүй тул (B) буруу.",
                  "Just take what you need."),
                q("What can be inferred from the post?",
                  "People can collect boxes without contacting Olu.",
                  "Olu is getting ready to move to a new home.",
                  "The boxes will be available for several weeks.",
                  "Olu wants people to return the boxes later.",
                  "A", "inference",
                  "Нийтлэлд «There's no need to message me first» гэсэн тул Олутай холбогдохгүйгээр хайрцгаа авч "
                  "болно. Ням гарагийн орой үлдсэнийг дахин боловсруулалтад өгөх тул (C) буруу.",
                  "There's no need to message me first."),
            ],
        ),
        daily(
            "schedule",
            "Read a schedule.",
            """
EASTFIELD COMMUNITY COLLEGE
Evening Courses, Spring Term (8 weeks, starting March 3)

Introduction to Bookkeeping
Mondays and Wednesdays, 6:30-8:30 p.m., Room B12, $120

Basic Car Maintenance
Tuesdays, 7:00-9:00 p.m., Auto Workshop, $95 (safety glasses included)

Digital Photography
Thursdays, 6:00-8:00 p.m., Room C4, $85 (bring your own camera or phone)

Public Speaking
Fridays, 6:00-7:30 p.m., Room A7, $70

Each course is limited to 15 students. Students who sign up for two courses receive $20 off the total. Parking is free after 5:00 p.m. in Lot 3. Register online or at the front office by February 24.
""",
            [
                q("Which course meets more than once a week?",
                  "Public Speaking",
                  "Basic Car Maintenance",
                  "Introduction to Bookkeeping",
                  "Digital Photography",
                  "C", "detail",
                  "Хуваарьт зөвхөн нягтлан бодох бүртгэлийн хичээл «Mondays and Wednesdays» буюу долоо хоногт хоёр "
                  "удаа ордог. Бусад нь долоо хоногт нэг өдөр.",
                  "Introduction to Bookkeeping\nMondays and Wednesdays"),
                q("A student signs up for Digital Photography and Public Speaking. How much will the student pay in "
                  "total?",
                  "$115", "$135", "$155", "$175",
                  "B", "inference",
                  "Гэрэл зураг $85, илтгэх ур чадвар $70, нийт $155. Хоёр хичээлд бүртгүүлбэл «$20 off the total» "
                  "буюу $20 хямдрах тул $135 төлнө.",
                  "Students who sign up for two courses receive $20 off the total."),
                q("Which of the following is NOT mentioned in the schedule?",
                  "The date by which students must register",
                  "Where students can park in the evening",
                  "A discount for taking two courses",
                  "The names of the course teachers",
                  "D", "negative",
                  "Хуваарьт бүртгэлийн эцсийн хугацаа (2-р сарын 24), оройн машины зогсоол (Lot 3), хоёр хичээлийн "
                  "хөнгөлөлт бичигдсэн. Багш нарын нэр огт байхгүй.",
                  ""),
            ],
        ),
        academic(
            "Botany",
            "The Colors of Autumn Leaves",
            [
                "Every autumn, the forests of many cool regions turn yellow, orange, and red. These colors may seem to "
                "appear suddenly, but most of them have been inside the leaves all along. During spring and summer, "
                "leaves are packed with chlorophyll, the green pigment that plants use to capture sunlight and make "
                "food. There is so much chlorophyll that its green hides every other color.",
                "As the days grow shorter and cooler, trees prepare for winter by shutting down their leaves. A layer "
                "of cells forms where each leaf joins its branch, slowly cutting off the flow of water. Chlorophyll is "
                "no longer replaced, and as it breaks down, yellow and orange pigments called carotenoids become "
                "visible. These pigments were present throughout the summer; they were simply hidden.",
                "Red and purple colors have a different origin. In trees such as some maples, the leaves produce new "
                "pigments called anthocyanins in autumn. Scientists think these pigments may act like sunscreen, "
                "protecting the leaf while the tree pulls useful nutrients back into its branches before the leaf "
                "falls. Sunny days and cool nights tend to produce the brightest reds, which is why autumn colors "
                "vary from year to year.",
            ],
            [
                q("According to the passage, why are yellow and orange colors usually not seen in summer?",
                  "Large amounts of green pigment cover them.",
                  "They are made only when the nights turn cold.",
                  "Trees keep them in their branches until autumn.",
                  "Strong summer sunlight breaks them down quickly.",
                  "A", "factual",
                  "1-р догол мөрөнд хлорофилл маш их байдаг тул «its green hides every other color» гэжээ. Шар, улбар "
                  "шар өнгө зуны турш навчинд байсан тул (B) буруу.",
                  "There is so much chlorophyll that its green hides every other color."),
                q('The word "origin" in the passage is closest in meaning to',
                  "appearance", "purpose", "source", "strength",
                  "C", "vocabulary",
                  "«origin» нь гарал үүсэл, эх үүсвэр гэсэн утгатай: улаан өнгө шар өнгөнөөс өөрөөр, шинээр үүсдэг. "
                  "Хамгийн ойр нь «source».",
                  "Red and purple colors have a different origin."),
                q("What can be inferred about the layer of cells that forms where a leaf joins its branch?",
                  "It produces the red pigments found in maple leaves.",
                  "It forms only during unusually sunny autumns.",
                  "It protects the leaf from strong sunlight.",
                  "It plays a part in the leaf losing its green color.",
                  "D", "inference",
                  "2-р догол мөрөнд энэ давхарга усны урсгалыг хааж, үүний дараа хлорофилл нөхөгдөхөө больж задардаг "
                  "гэжээ. Тэгэхээр навч ногоон өнгөө алдахад нөлөөлдөг. Улаан пигментийг навч өөрөө гаргадаг (A буруу).",
                  "slowly cutting off the flow of water. Chlorophyll is no longer replaced"),
                q("Why does the author compare anthocyanins to sunscreen?",
                  "To show that both are made from the same substances",
                  "To describe a possible role that the pigments play",
                  "To suggest that people could use them on their skin",
                  "To explain why leaves stay green during the summer",
                  "B", "purpose",
                  "3-р догол мөрөнд эрдэмтэд эдгээр пигмент нарнаас хамгаалах тос шиг навчийг хамгаалдаг байж магадгүй "
                  "гэжээ: «sunscreen» гэсэн харьцуулалт нь пигментийн боломжит үүргийг тайлбарлана.",
                  "Scientists think these pigments may act like sunscreen, protecting the leaf"),
                q("Which of the following is NOT mentioned as affecting the color of autumn leaves?",
                  "Heavy rain in early autumn",
                  "Days that grow shorter",
                  "Cool temperatures at night",
                  "Sunny weather during the day",
                  "A", "negative_factual",
                  "Өдөр богиносох, хүйтрэх (2-р догол мөр), нартай өдөр ба сэрүүн шөнө (3-р догол мөр) дурдагдсан. "
                  "Намрын хүчтэй борооны тухай эхээс огт дурдаагүй.",
                  ""),
            ],
        ),
    ],
    "lower": [
        words(
            "Geography",
            "A river is a natural stream of water that flows across land toward a sea, a lake, or another river. "
            "Ra[in] and mel[ting] snow i[n] the moun[tains] feed sm[all] streams th[at] join together. "
            "As mo[re] water fl[ows] in, t[he] river gr[ows] wider and stronger. "
            "Rivers carry soil and stones, and they drop much of it where they slow down. "
            "For thousands of years, people have built towns beside rivers for water, food, and transport.",
            [
                "Rain — бороо. «Rain and melting snow» = бороо ба хайлж буй цас; өгүүлбэрийн эхний үг.",
                "melting — хайлж буй. Уулын цас хайлж ус болдог.",
                "in — «in the mountains» буюу ууланд; байршлыг заах угтвар үг.",
                "mountains — уулс. «the» гэсний дараа олон тооны нэр үг; голууд ихэвчлэн уулнаас эхэлдэг.",
                "small — жижиг. «small streams» = жижиг горхи; гол том болохоос өмнө.",
                "that — «streams that join together» = нийлдэг горхинууд; нэр үгийг тодотгоно.",
                "more — илүү. «As more water flows in» = илүү их ус орж ирэх тусам.",
                "flows — урсдаг. Ус «flows in» буюу урсаж орно; ганц тооны эзэнтэй тул -s.",
                "the — тодорхой артикль; «the river» = тэр гол.",
                "grows — болдог, томордог. «grows wider and stronger» = улам өргөн, хүчтэй болно.",
            ],
        ),
        daily(
            "advertisement",
            "Read an advertisement.",
            """
BUSY DAY? WE'LL WALK YOUR DOG!

Paws & Go Dog Walking
- 30-minute walk: $15
- 60-minute walk: $25
- Walks Monday to Friday, 7:00 a.m. to 6:00 p.m.
- We never walk more than three dogs at a time.

Your first walk is free! All of our walkers have at least two years of experience with dogs.

Call or text Teo at 555-0193.
""",
            [
                q("How much does a one-hour walk usually cost?",
                  "$15", "$20", "$25", "$30",
                  "C", "detail",
                  "Зар дээр 60 минутын алхалт $25 гэжээ. $15 бол 30 минутын үнэ.",
                  "60-minute walk: $25"),
                q("What can be inferred about the dog-walking service?",
                  "It does not walk dogs on weekends.",
                  "It walks large groups of dogs together.",
                  "Its walkers are new to working with dogs.",
                  "It charges for the first walk.",
                  "A", "inference",
                  "Зар дээр алхалт зөвхөн Даваагаас Баасан гараг хүртэл гэжээ, тэгэхээр амралтын өдөр ажилладаггүй. "
                  "Нэг удаад гурваас олон нохой авдаггүй тул (B) буруу.",
                  "Walks Monday to Friday, 7:00 a.m. to 6:00 p.m."),
            ],
        ),
        daily(
            "instructions",
            "Read a set of instructions.",
            """
HOW TO RESET YOUR STUDENT PORTAL PASSWORD

1. Go to the Hollis Academy Student Portal and click "Forgot password?" under the login box.
2. Enter your student number. Do not enter your name or email address.
3. A reset link will be sent to the email address that the school has for you. The link works for 30 minutes only.
4. Click the link and choose a new password. It must have at least 10 characters, one capital letter, and one number.
5. Log in with your new password.

Did not get the email? Check your spam folder first. If it is not there, visit the school office with your student ID card. Staff cannot reset passwords by phone.
""",
            [
                q("What should students type in step 2?",
                  "Their name and email address",
                  "The password they forgot",
                  "The number on their phone",
                  "Their student number",
                  "D", "detail",
                  "2-р алхамд «Enter your student number» гэж, нэр, имэйл хаягаа оруулахгүй байхыг анхааруулсан.",
                  "Enter your student number. Do not enter your name or email address."),
                q("What will happen if a student clicks the reset link an hour after getting it?",
                  "The school will send a new password.",
                  "The link will no longer work.",
                  "The student will be asked to call the office.",
                  "The password will be reset automatically.",
                  "B", "inference",
                  "3-р алхамд холбоос «works for 30 minutes only» буюу зөвхөн 30 минут ажиллана гэжээ; нэг цагийн дараа "
                  "ажиллахгүй. Утсаар нууц үг сэргээдэггүй тул (C) буруу.",
                  "The link works for 30 minutes only."),
                q("Which of the following is NOT required for a new password?",
                  "At least ten characters",
                  "A capital letter",
                  "A symbol such as @ or #",
                  "A number",
                  "C", "negative",
                  "4-р алхамд шинэ нууц үг дор хаяж 10 тэмдэгт, нэг том үсэг, нэг тоотой байх ёстой гэжээ. Тусгай "
                  "тэмдэгтийн шаардлага байхгүй.",
                  ""),
            ],
        ),
    ],
    "upper": [
        words(
            "Sociology",
            "Social mobility refers to the movement of individuals or families between positions in a society's "
            "economic and social hierarchy. "
            "It i[s] often meas[ured] by comp[aring] the inc[omes] or jo[bs] of adults with those of their parents. "
            "In soci[eties] where mobi[lity] is hi[gh], children's fut[ures] depend le[ss] on family background. "
            "Studies have found that countries with large gaps between rich and poor tend to have lower mobility, a "
            "pattern sometimes called the Great Gatsby curve.",
            [
                "is — «It is often measured»: үйлдэгдэх хэвийн «be» үйл үг.",
                "measured — хэмжигддэг. «is often measured by» = ихэвчлэн ...-аар хэмжигддэг.",
                "comparing — харьцуулах. «comparing ... with those of» = ...-г ...-тай харьцуулах.",
                "incomes — орлого. «the incomes or jobs of adults» = насанд хүрэгчдийн орлого, ажил.",
                "jobs — ажил, мэргэжил. Орлоготой хамт нийгмийн байр суурийг харуулна.",
                "societies — нийгмүүд. «In societies where» = ...байдаг нийгэмд.",
                "mobility — шилжих чадвар. Догол мөрийн гол ойлголт «social mobility»-г давтана.",
                "high — өндөр. «mobility is high» = шилжилт өндөр.",
                "futures — ирээдүй. «children's futures» = хүүхдийн ирээдүй; «depend» олон тооны үйл үг.",
                "less — бага. «depend less on» = ...-аас бага хамаардаг.",
            ],
        ),
        academic(
            "Business history",
            "The Box That Changed Trade",
            [
                "For most of history, loading a cargo ship was slow and costly. Goods arrived at the docks in sacks, "
                "barrels, and crates of every size, and dockworkers carried them aboard piece by piece. A ship could "
                "spend as long in port as at sea, and theft was common. For many products, long-distance trade was "
                "simply not worth the expense.",
                "In 1956, the American trucking businessman Malcolm McLean sent a converted tanker from Newark to "
                "Houston carrying fifty-eight metal boxes that had been lifted straight off trucks. The idea was not "
                "entirely new, but McLean pursued it with unusual determination, and containers of standard sizes "
                "were gradually adopted worldwide. Because a container could travel by ship, train, and truck without "
                "being opened, cranes could load a vessel in hours rather than days.",
                "The consequences reached far beyond the docks. As shipping costs fell, firms could make parts in one "
                "country, assemble them in another, and sell the finished goods almost anywhere, creating today's "
                "global supply chains. The change was not painless: crowded harbors in old city centers lost business "
                "to new ports with space for cranes, and many dockworkers lost their jobs. Some economists even argue "
                "that the humble box did more to expand world trade than any trade agreement.",
            ],
            [
                q("What is the passage mainly about?",
                  "Why dockworkers resisted new technology in ports",
                  "How Malcolm McLean built a large trucking business",
                  "Why theft was so common in ports in the past",
                  "How a simple way of shipping goods reshaped trade",
                  "D", "main_idea",
                  "Эх бичвэр чингэлэгээс өмнөх удаан ачилт, чингэлэг хэрхэн бий болсон, дэлхийн худалдаанд үзүүлсэн "
                  "нөлөөг өгүүлдэг. Хулгай, ажилчид бол зөвхөн нэг хэсгийн дэлгэрэнгүй.",
                  ""),
                q('The word "consequences" in the passage is closest in meaning to',
                  "dangers", "results", "reasons", "costs",
                  "B", "vocabulary",
                  "«consequences» нь үр дагавар гэсэн утгатай: 3-р догол мөр чингэлэгийн үр дүнг (нийлүүлэлтийн "
                  "сүлжээ, шинэ боомт) тоочдог. Хамгийн ойр нь «results».",
                  "The consequences reached far beyond the docks."),
                q("What can be inferred about the harbors in old city centers?",
                  "They handled more cargo after containers appeared.",
                  "They were the first to use containers of standard sizes.",
                  "They lacked the room that container shipping required.",
                  "They employed fewer dockworkers before the 1950s.",
                  "C", "inference",
                  "3-р догол мөрөнд хотын төвийн хуучин боомтууд «new ports with space for cranes»-д ачаа эргэлтээ "
                  "алдсан гэжээ: тэдэнд чингэлэгт шаардлагатай зай байгаагүй. Тэд ачаагаа алдсан тул (A) буруу.",
                  "crowded harbors in old city centers lost business to new ports with space for cranes"),
                q("Why does the author mention that a ship could spend as long in port as at sea?",
                  "To stress how inefficient loading was before containers",
                  "To show that early cargo ships made only short trips",
                  "To explain why theft became less common over time",
                  "To compare the speed of tankers with other vessels",
                  "A", "purpose",
                  "1-р догол мөр чингэлэгээс өмнөх ачилт хэр удаан, үнэтэй байсныг харуулдаг. Хөлөг далайд байхтай "
                  "адил хугацаа боомтод зарцуулдаг байсан гэдэг нь тэр үр ашиггүй байдлыг онцолсон жишээ.",
                  "A ship could spend as long in port as at sea"),
                q("According to the passage, why could ships carrying containers be loaded so quickly?",
                  "The boxes were lighter than barrels and crates.",
                  "Dockworkers were paid extra for working faster.",
                  "Only converted tankers were used to carry them.",
                  "The goods did not need to be unpacked between vehicles.",
                  "D", "factual",
                  "2-р догол мөрөнд чингэлэгийг хөлөг, галт тэрэг, ачааны машинаар нээлгүй тээж болдог тул кран "
                  "хөлгийг хэдэн өдөр биш хэдэн цагт ачдаг болсон гэжээ.",
                  "Because a container could travel by ship, train, and truck without being opened, cranes could load "
                  "a vessel in hours rather than days."),
            ],
        ),
    ],
}
