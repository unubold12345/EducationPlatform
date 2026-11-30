"""TOEFL Reading Lab test 01."""

from parts import academic, daily, q, words

TEST = {
    "number": 1,
    "summary": "Өнгөлөн далдлалт, нийлмэл хүү, тэмээ цөлд хэрхэн амьдардаг, олны ухаан болон өдөр тутмын 6 текст",
    "router": [
        words(
            "Biology",
            "Camouflage is any color, pattern, or shape that helps an animal blend into its surroundings. "
            "Many ani[mals] depend o[n] their nat[ural] colors t[o] stay hid[den] from pred[ators] that hu[nt] by "
            "sight. "
            "A br[own] moth res[ting] on tr[ee] bark, for example, is almost invisible to a passing bird. "
            "Some creatures, such as the octopus, can change their color and skin texture in less than a second.",
            [
                "animals — амьтад. «Many» гэсний дараа олон тооны нэр үг ирнэ; догол мөр амьтдын тухай.",
                "on — «depend on» (-аас хамаарах, найдах) гэсэн тогтмол хослол.",
                "natural — байгалийн, төрөлхийн. «colors» нэр үгийн өмнө тэмдэг нэр хэрэгтэй.",
                "to — «to stay» гэж үйл үгийн өмнө зорилго заана: нуугдмал байхын тулд.",
                "hidden — нуугдмал, харагдахгүй. «stay hidden from» = ...-аас нуугдмал байх.",
                "predators — махчин амьтад. Амьтдыг идэх гэж хайдаг, «that hunt by sight» гэж тайлбарлагдсан.",
                "hunt — ан хийх. Махчин амьтан «by sight» буюу нүдээрээ харж агнана.",
                "brown — бор. Модны холтостой ижил өнгө; «moth» нэр үгийн өмнөх тэмдэг нэр.",
                "resting — амарч, сууж буй. «A brown moth resting on tree bark» — -ing хэлбэр эрвээхэйг тодотгоно.",
                "tree — мод. «tree bark» = модны холтос.",
            ],
        ),
        words(
            "Economics",
            "Compound interest is interest calculated on both the original sum of money and the interest that has "
            "already been added to it. "
            "Imagine th[at] a sav[ings] account ea[rns] five per[cent] every ye[ar]. "
            "Ea[ch] year t[he] interest i[s] added t[o] the bal[ance], so the next payment is calculated on a "
            "larger amount. "
            "Over many years, this growth can turn even small regular savings into a surprisingly large sum.",
            [
                "that — «Imagine that ...» = «...гэж төсөөлье» гэсэн холбоос үг.",
                "savings — хадгаламж. «savings account» = хадгаламжийн данс.",
                "earns — олдог (хүү). Данс жилд «five percent» хүү олно; ганц тооны эзэнтэй тул -s төгсгөлтэй.",
                "percent — хувь. «five» гэсэн тооны дараа «percent» ирнэ.",
                "year — жил. «every year» буюу жил бүр; хүүг жилээр тооцдог тул энэ нэр үг тохирно.",
                "Each — бүр. «Each year» = жил бүр; өгүүлбэрийн эхний үг тул том үсгээр эхэлнэ.",
                "the — тодорхой артикль; «the interest» буюу дээр дурдсан хүү.",
                "is — «is added» нь үйлдэгдэх хэв: (хүү) нэмэгддэг.",
                "to — «added to» = ...-д нэмэгдэх.",
                "balance — дансны үлдэгдэл, нийт дүн. Хүү энэ дүн дээр нэмэгдэнэ.",
            ],
        ),
        daily(
            "notice",
            "Read a notice.",
            """
CEDARVIEW APARTMENTS: WATER SHUT-OFF

On Tuesday, May 6, plumbers will replace old pipes on the third floor. Water to Apartments 301 to 312 will be off from 10:00 a.m. to 4:00 p.m. Residents on other floors will not be affected.

Before you leave on Tuesday morning, please empty the cabinet under your kitchen sink so that the workers can reach the pipes. Bottled water will be available in the lobby all day.

Management Office
""",
            [
                q("Who will be affected by the work on May 6?",
                  "People living in some apartments on one floor",
                  "Every resident of Cedarview Apartments",
                  "Residents who reported problems with their pipes",
                  "People whose kitchen sinks have stopped working",
                  "A", "detail",
                  "Мэдэгдэлд зөвхөн 301-312 тоот айлын ус хаагдана гэж, «Residents on other floors will not be "
                  "affected» гэж нэмсэн. Тиймээс бүх оршин суугч (B) биш, нэг давхрын хэдэн айл.",
                  "Water to Apartments 301 to 312 will be off from 10:00 a.m. to 4:00 p.m."),
                q("What are residents asked to do?",
                  "Fill some bottles with water the night before",
                  "Stay at home until the plumbers arrive",
                  "Clear out the space below their kitchen sink",
                  "Collect bottled water from the management office",
                  "C", "detail",
                  "Мэдэгдлийн 2-р хэсэгт угаалтуурын доорх шүүгээг хоослохыг хүссэн. Гэртээ хүлээ гэж хаана ч хэлээгүй, "
                  "харин «Before you leave» гэж гарахаасаа өмнө бэлдэхийг хүссэн (B). Савласан ус оффист биш, лоббид "
                  "байна (D).",
                  "please empty the cabinet under your kitchen sink so that the workers can reach the pipes"),
            ],
        ),
        daily(
            "email",
            "Read an email.",
            """
To: Amara Osei
From: Lina Haddad, Northgate Language Institute
Subject: Your class level and first day

Dear Amara,

Thank you for taking our placement test last week. Based on your results, you have been placed in Intermediate 2. Your speaking score was a little higher than your writing score, so your teacher may give you extra writing practice during the first month.

Classes begin on Monday, September 8, at 9:00 a.m. Please come to Room 204 at 8:30 a.m. to collect your student card and textbook. The book is included in your fees, but you will need to bring a photo ID.

If the level feels too easy or too difficult, you may ask to change classes during the first week only.

Best regards,
Lina Haddad
Student Services
""",
            [
                q("What is the main purpose of the email?",
                  "To invite a new student to take a placement test",
                  "To explain why a student's speaking score was low",
                  "To remind a student that she must buy her textbook early",
                  "To give a student her level and first-day information",
                  "D", "purpose",
                  "Имэйлийн эхэнд Амараг «Intermediate 2» түвшинд оруулснаа мэдэгдэж, дараа нь эхний өдөр хаана, "
                  "хэзээ ирэхийг тайлбарласан. Тэр шалгалтаа аль хэдийн өгсөн тул (A) буруу.",
                  "Based on your results, you have been placed in Intermediate 2."),
                q("Why should Amara arrive at 8:30 a.m. on September 8?",
                  "To take the writing part of the test again",
                  "To pick up some things she will need",
                  "To meet privately with a teacher",
                  "To pay her fees at the front desk",
                  "B", "detail",
                  "2-р догол мөрөнд 8:30-д 204 тоот өрөөнд ирж оюутны үнэмлэх, сурах бичгээ авахыг хүссэн. Сурах "
                  "бичиг төлбөрт аль хэдийн багтсан тул (D) буруу.",
                  "Please come to Room 204 at 8:30 a.m. to collect your student card and textbook."),
                q("What can be inferred about moving to a different level?",
                  "It will not be allowed after the first week.",
                  "It requires taking a new placement test.",
                  "It is possible only for students in Intermediate 2.",
                  "It must be requested before classes begin.",
                  "A", "inference",
                  "Имэйлийн төгсгөлд анги солихыг «during the first week only» буюу зөвхөн эхний долоо хоногт "
                  "хүсэж болно гэсэн, тэгэхээр дараа нь боломжгүй. Хичээл эхэлсний дараа ч хүсэж болох тул (D) буруу.",
                  "you may ask to change classes during the first week only"),
            ],
        ),
        daily(
            "text_messages",
            "Read a chain of text messages.",
            """
Julian (7:48 p.m.): Are you driving to the game on Saturday? My car is in the repair shop until Monday.
Kwame (7:52 p.m.): Yes, I can give you a ride. Kickoff is at 10:00, but the coach wants us there by 9:15 to warm up.
Julian (7:53 p.m.): Thanks! Could you also pick up Zeynep? She lives two streets from me.
Kwame (7:55 p.m.): Sure. I'll come to your place at 8:45 and then get her. Tell her to wait outside.
Julian (7:56 p.m.): Will do. I'll bring water for all of us.
""",
            [
                q("Why does Julian send the first message?",
                  "To find out what time the game starts",
                  "To tell Kwame that the coach changed the time",
                  "To ask whether he can travel with Kwame",
                  "To offer to drive Kwame to the game",
                  "C", "purpose",
                  "Жулианы машин засварт байгаа тул «Are you driving to the game on Saturday?» гэж асууж, Кваметай "
                  "хамт явах гэж байна. Тоглолтын цагийг Кваме өөрөө хэлсэн тул (A) буруу.",
                  "Are you driving to the game on Saturday? My car is in the repair shop until Monday."),
                q("What will Kwame most likely do at 8:45 on Saturday?",
                  "Start warming up with the team",
                  "Wait outside Zeynep's home",
                  "Drop his car off at the repair shop",
                  "Arrive at Julian's home",
                  "D", "inference",
                  "Кваме «I'll come to your place at 8:45 and then get her» гэсэн: эхлээд Жулианых руу очиж, дараа "
                  "нь Зейнепийг авна. Засварт байгаа нь Жулианы машин (C биш).",
                  "I'll come to your place at 8:45 and then get her."),
            ],
        ),
        daily(
            "webpage",
            "Read a web page.",
            """
FERNDALE BIKESHARE
Passes and Prices

Single Ride: $3 for one ride of up to 30 minutes
Day Pass: $12 for unlimited rides of up to 45 minutes each for 24 hours
Monthly Pass: $25 for unlimited rides of up to 45 minutes each
Student Monthly Pass: $15 (a valid student ID is required)

Rides that go over the time limit cost $2 for every extra 15 minutes.

Rules for Riders
- Return your bike to any station. Push it into the dock until the light turns green.
- Riders must be at least 16 years old.
- Helmets are not provided, but we strongly recommend wearing one.
- Bikes may not be taken on buses or trains.

Unlock a bike with the Ferndale BikeShare app, or pay by credit card at any station.
""",
            [
                q("A rider with a Monthly Pass keeps a bike for one hour. How much extra will the ride cost?",
                  "Nothing", "$2", "$4", "$25",
                  "B", "inference",
                  "Сарын эрхээр нэг удаад 45 минут унаж болно; нэг цаг унавал 15 минут илүү гарна. Илүү 15 минут "
                  "бүрт $2 төлдөг тул нэмэлт төлбөр $2.",
                  "Rides that go over the time limit cost $2 for every extra 15 minutes."),
                q("What does the web page say about helmets?",
                  "Riders should bring their own.",
                  "Riders under 16 must wear one.",
                  "They can be rented at stations.",
                  "They come with a Monthly Pass.",
                  "A", "detail",
                  "Дүрэмд «Helmets are not provided» буюу дуулга өгдөггүй ч өмсөхийг зөвлөсөн, тэгэхээр өөрөө "
                  "авчирна. 16-аас доош насны хүн огт унах эрхгүй тул (B) буруу.",
                  "Helmets are not provided, but we strongly recommend wearing one."),
                q("Which of the following is NOT a rule for riders?",
                  "Pushing the bike into a dock after a ride",
                  "Being at least 16 years old",
                  "Keeping bikes off buses and trains",
                  "Returning the bike to the station where the ride began",
                  "D", "negative",
                  "Дүрэмд дугуйг «any station» буюу дурын буудалд буцааж болно гэсэн, эхэлсэн буудалдаа буцаах "
                  "шаардлагагүй. Бусад гурав нь дүрэмд шууд бичигдсэн.",
                  ""),
            ],
        ),
        academic(
            "Biology",
            "How Camels Cope with the Desert",
            [
                "Camels are famous for surviving in some of the hottest, driest places on Earth. Many people believe "
                "that a camel's hump is full of water, but this is a myth. The hump actually stores fat, which the "
                "animal can break down for energy when food is scarce. Keeping fat in one place, instead of under the "
                "skin, also helps the rest of the body lose heat.",
                "The camel's real secret is how carefully it uses water. Most mammals sweat to stay cool, but a camel "
                "lets its body temperature rise by several degrees during the day and loses the extra heat at night, "
                "so it sweats far less. Its kidneys produce very concentrated urine, and its droppings are so dry that "
                "they can be burned as fuel. A camel can even lose about a quarter of its body weight in water, far "
                "more than most mammals could tolerate.",
                "When water is available, a thirsty camel can drink more than a hundred liters in a matter of "
                "minutes. In many animals, taking in so much water so quickly would be dangerous, but a camel's oval "
                "red blood cells can swell greatly without bursting. Other features protect it from sand and sun: two "
                "rows of long eyelashes, nostrils that close, and wide padded feet that keep it from sinking.",
            ],
            [
                q("According to the passage, what does a camel's hump contain?",
                  "Water that the camel saves for long trips",
                  "Fat that the camel can turn into energy",
                  "Extra blood that helps the camel stay cool",
                  "Food that the camel has not yet digested",
                  "B", "factual",
                  "1-р догол мөрөнд бөхөнд ус байдаг гэдэг нь домог бөгөөд бөх нь өөх хадгалж, хоол хомс үед "
                  "эрчим хүч болгодог гэжээ. (A) бол үгүйсгэгдсэн тэр домог.",
                  "The hump actually stores fat, which the animal can break down for energy when food is scarce."),
                q('The word "scarce" in the passage is closest in meaning to',
                  "expensive", "spoiled", "limited", "hidden",
                  "C", "vocabulary",
                  "«scarce» нь ховор, хомс гэсэн утгатай: хоол хомс үед тэмээ өөхөө ашигладаг. Хамгийн ойр нь "
                  "«limited» (цөөн, хязгаартай).",
                  "which the animal can break down for energy when food is scarce"),
                q("Why does the author mention that camel droppings can be burned as fuel?",
                  "To show how little water camels lose in their waste",
                  "To explain how desert travelers keep warm at night",
                  "To suggest that camels eat mostly dry desert plants",
                  "To point out that camels are valuable to farmers",
                  "A", "purpose",
                  "2-р догол мөр тэмээ усаа хэрхэн хэмнэдгийг тайлбарладаг. Шээс нь өтгөн, баас нь шатаахаар "
                  "хуурай гэдэг нь ялгадсаараа маш бага ус алддагийг харуулах жишээ юм.",
                  "its droppings are so dry that they can be burned as fuel"),
                q("According to the passage, which of the following does NOT help a camel save water?",
                  "Letting its body temperature rise during the day",
                  "Producing very concentrated urine",
                  "Sweating much less than most mammals",
                  "Storing water inside its hump",
                  "D", "negative_factual",
                  "2-р догол мөрөнд биеийн хэмээ өсгөх, өтгөн шээс ялгаруулах, бага хөлрөх нь ус хэмнэдэг гэжээ. "
                  "Бөхөндөө ус хадгалдаг гэдгийг 1-р догол мөрөнд «a myth» гэж үгүйсгэсэн.",
                  ""),
                q("What can be inferred about most mammals from the passage?",
                  "They store most of their fat in one part of the body.",
                  "They can drink more water at once than camels can.",
                  "They cannot survive as much water loss as camels.",
                  "They stay cool in hot weather without sweating.",
                  "C", "inference",
                  "2-р догол мөрөнд тэмээ жингийнхээ дөрөвний нэгтэй тэнцэх ус алдаж чаддаг нь «far more than most "
                  "mammals could tolerate» гэжээ. Ихэнх хөхтөн хөлөрч сэрүүцдэг тул (D) буруу.",
                  "far more than most mammals could tolerate"),
            ],
        ),
    ],
    "lower": [
        words(
            "Astronomy",
            "The Moon does not make its own light; it shines because it reflects light from the Sun. "
            "As i[t] moves aro[und] our pla[net], we s[ee] different pa[rts] of i[ts] bright side. "
            "These cha[nges] in sh[ape] are cal[led] the pha[ses] of the Moon. "
            "At full moon we see the whole bright side, and at new moon we see almost nothing. "
            "The whole cycle takes about 29.5 days.",
            [
                "it — тэр (Сар). «As it moves» нь өмнөх өгүүлбэрийн «The Moon»-г заана.",
                "around — тойрон. «moves around our planet» = манай гарагийг тойрон хөдлөх.",
                "planet — гараг. «our planet» буюу Дэлхий.",
                "see — харах. «we see» = бид харна; эзэн «we»-гийн дараа үйл үг.",
                "parts — хэсгүүд. «different» гэсний дараа олон тооны нэр үг ирнэ.",
                "its — түүний (Сарны). «its bright side» = түүний гэрэлтэй тал.",
                "changes — өөрчлөлтүүд. «These changes in shape» = хэлбэрийн эдгээр өөрчлөлт.",
                "shape — хэлбэр. Сарны бидэнд харагдах хэлбэр өдөр бүр өөрчлөгддөг.",
                "called — нэрлэгддэг. «are called» = ...гэж нэрлэгддэг.",
                "phases — үе шатууд (сарны хувирал). «the phases of the Moon» = сарны үе шатууд.",
            ],
        ),
        daily(
            "menu",
            "Read a menu.",
            """
THE ROLLING FORK
Food Truck · Lunch Menu

Open Tuesday to Saturday, 11:00 a.m. to 2:30 p.m.
Find us at Fountain Square on weekdays.

Chicken rice bowl: $9
Veggie wrap: $8
Fish tacos (two): $10
Sweet potato fries: $4
Mango juice or iced tea: $2

TODAY'S SPECIAL
Beef noodle soup with a free drink: $11

We take cash and cards. On Saturdays we park in a different place, so check our page online before you come.
""",
            [
                q("What comes with today's special?",
                  "A side of sweet potato fries",
                  "A drink at no extra cost",
                  "A second bowl to take home",
                  "A small discount on tacos",
                  "B", "detail",
                  "Цэсний «TODAY'S SPECIAL» хэсэгт үхрийн махтай гоймонтой шөлийг «with a free drink» буюу үнэгүй "
                  "ундаатай гэжээ.",
                  "Beef noodle soup with a free drink: $11"),
                q("What can be inferred about the food truck?",
                  "It serves breakfast on Saturdays.",
                  "It accepts only cash payments.",
                  "It is open every day of the week.",
                  "It is not at Fountain Square on Saturdays.",
                  "D", "inference",
                  "Цэсэнд ажлын өдрүүдэд Fountain Square-д байдаг, Бямба гарагт өөр газар зогсдог гэжээ. Карт авдаг "
                  "тул (B), Мягмараас Бямба хүртэл ажилладаг тул (C) буруу.",
                  "On Saturdays we park in a different place"),
            ],
        ),
        daily(
            "letter",
            "Read a letter.",
            """
Town of Ashby
Department of Public Works
15 Mill Road

March 2

Dear Resident,

Starting on April 1, recycling will be collected every other week instead of every week. Your new collection day is Thursday. Trash will still be picked up every Monday.

Each home will receive a larger blue recycling bin before the end of March. Please put paper, cans, and plastic bottles together in this bin. Glass will no longer be accepted in the blue bin, so please take it to the drop-off center behind Town Hall.

A calendar showing the collection weeks is included with this letter.

Sincerely,
Owen Mercer
Director of Public Works
""",
            [
                q("Why did the town office send the letter?",
                  "To explain changes to recycling pickup",
                  "To announce a new day for trash pickup",
                  "To ask residents to buy a larger recycling bin",
                  "To invite residents to a meeting at Town Hall",
                  "A", "purpose",
                  "Захидлын эхэнд 4-р сарын 1-ээс дахин боловсруулах хог хоёр долоо хоногт нэг удаа, Пүрэв гарагт "
                  "ачигдана гэжээ. Энгийн хог Даваа гарагтаа хэвээр тул (B) буруу.",
                  "Starting on April 1, recycling will be collected every other week instead of every week."),
                q("What should residents do with glass?",
                  "Put it in the new blue bin",
                  "Leave it out with the trash on Monday",
                  "Take it to a center behind Town Hall",
                  "Keep it until a special bin arrives",
                  "C", "detail",
                  "Захидлын 2-р хэсэгт шилийг цэнхэр саванд хийхээ больж, Town Hall-ын ард байгаа хүлээн авах цэг рүү "
                  "аваачихыг хүссэн.",
                  "please take it to the drop-off center behind Town Hall"),
                q("Which of the following is NOT mentioned in the letter?",
                  "A larger bin for each home",
                  "A charge for extra bins",
                  "A calendar of collection weeks",
                  "A new day for recycling",
                  "B", "negative",
                  "Захидалд айл бүрт том сав, цуглуулах долоо хоногийн хуанли, шинэ өдөр (Пүрэв) гурвыг дурдсан. "
                  "Нэмэлт савны төлбөрийн тухай огт байхгүй.",
                  ""),
            ],
        ),
    ],
    "upper": [
        words(
            "Psychology",
            "Cognitive dissonance is the discomfort people feel when their beliefs and actions contradict each "
            "other. "
            "Because su[ch] tension i[s] unpleasant, peo[ple] are moti[vated] to red[uce] it, of[ten] by changing "
            "one belief. "
            "In a cla[ssic] study, volun[teers] who we[re] paid on[ly] one dollar to call a boring task "
            "interesting later rated it more enjoyable than those paid twenty dollars. "
            "With little reason to lie, they apparently changed their view of the task instead.",
            [
                "such — ийм. «such tension» = ийм хурцадмал байдал (өмнөх өгүүлбэрийн таагүй мэдрэмж).",
                "is — «tension is unpleasant»: ганц тооны нэр үгийн дараах «be» үйл үг.",
                "people — хүмүүс. «are motivated» гэсэн олон тооны үйл үгийн эзэн.",
                "motivated — эрмэлзэлтэй болсон. «are motivated to» = ...хийхийг эрмэлздэг.",
                "reduce — багасгах. «to reduce it» = тэр хурцадмал байдлыг багасгах.",
                "often — ихэвчлэн. «often by changing» = ихэнхдээ ...-г өөрчилснөөр.",
                "classic — сонгодог, алдартай. «a classic study» = сонгодог судалгаа.",
                "volunteers — сайн дурын оролцогчид. Судалгаанд оролцсон хүмүүс; «who were paid» гэж тодотгогдоно.",
                "were — «who were paid»: үйлдэгдэх хэв, тэдэнд мөнгө төлөгдсөн.",
                "only — ердөө, зөвхөн. «only one dollar» = ердөө нэг доллар (хорин доллартай харьцуулж байна).",
            ],
        ),
        academic(
            "Psychology",
            "The Wisdom of Crowds",
            [
                "In 1906 the British scientist Francis Galton visited a country fair where visitors paid a small fee "
                "to guess the weight of an ox. Galton, who had little confidence in the judgment of ordinary people, "
                "later examined about eight hundred of the entries. To his surprise, the middle value of the guesses "
                "was within one percent of the true weight, closer than the great majority of individual estimates.",
                "Later research has explained why this happens. Every estimate contains a mixture of knowledge and "
                "error. When people judge independently, their errors point in different directions, with some "
                "guessing too high and others too low, so the mistakes largely cancel out once the guesses are "
                "combined. The effect is strongest when a crowd is diverse, because people with different backgrounds "
                "tend to make different kinds of mistakes.",
                "The same reasoning predicts when crowds fail. If members hear one another's views before deciding, "
                "their judgments drift toward the earliest or most confident opinions, and errors that would have "
                "canceled out begin to pile up on one side. A committee that debates until everyone agrees may "
                "therefore be less accurate than the same people voting in private. A crowd is wise, in other words, "
                "only when its members think for themselves.",
            ],
            [
                q("What did Galton find when he examined the entries?",
                  "Most visitors had guessed the weight almost exactly.",
                  "The guesses were too varied to tell him anything.",
                  "Few visitors had been willing to pay to take part.",
                  "The middle guess beat most of the single guesses.",
                  "D", "factual",
                  "1-р догол мөрөнд таамгуудын дунд утга жинхэнэ жингээс нэг хувиар ч зөрөөгүй, ихэнх ганц "
                  "таамгаас илүү ойр байсан гэжээ. Тиймээс ихэнх хүн яг таасан (A) биш.",
                  "the middle value of the guesses was within one percent of the true weight, closer than the great "
                  "majority of individual estimates"),
                q('The word "diverse" in the passage is closest in meaning to',
                  "large", "varied", "educated", "friendly",
                  "B", "vocabulary",
                  "«diverse» нь олон янз, төрөл бүрийн гэсэн утгатай; өгүүлбэрийн үргэлжлэлд «people with different "
                  "backgrounds» буюу өөр өөр орчноос гаралтай хүмүүс гэж тайлбарласан. Хамгийн ойр нь «varied».",
                  "The effect is strongest when a crowd is diverse, because people with different backgrounds"),
                q("What can be inferred about people who hear others' views before they decide?",
                  "Their errors are more likely to lean the same way.",
                  "Their estimates become more independent over time.",
                  "They usually ignore the most confident opinions.",
                  "They make fewer mistakes than people who decide alone.",
                  "A", "inference",
                  "3-р догол мөрөнд бусдын санааг сонссон хүмүүсийн дүгнэлт эхний эсвэл хамгийн итгэлтэй санаа руу "
                  "хазайж, алдаа нь нэг тал руу хуримтлагддаг гэжээ. Тэд итгэлтэй санааг дагадаг тул (C) буруу.",
                  "errors that would have canceled out begin to pile up on one side"),
                q("Why does the author mention a committee that debates until everyone agrees?",
                  "To argue that groups should never discuss decisions",
                  "To give an example of a crowd that is very diverse",
                  "To illustrate how discussion can hurt a group's accuracy",
                  "To show that experts judge better than ordinary people",
                  "C", "purpose",
                  "3-р догол мөрөнд маргаж байгаад нэг санаанд хүрдэг хороо нууцаар санал өгсөн ижил хүмүүсээс "
                  "нарийвчлал муутай байж болохыг харуулсан: хэлэлцүүлэг бүлгийн нарийвчлалыг бууруулж болно гэсэн жишээ.",
                  "A committee that debates until everyone agrees may therefore be less accurate than the same people "
                  "voting in private."),
                q("How does the third paragraph relate to the second paragraph?",
                  "It offers a different explanation for Galton's result.",
                  "It uses the same explanation to show when crowds go wrong.",
                  "It describes a study that disproved the earlier claim.",
                  "It gives more examples of diverse crowds succeeding.",
                  "B", "paragraph_relationship",
                  "2-р догол мөр бие даасан алдаанууд бие биеэ нөхдөг гэж тайлбарлаж, 3-р нь «The same reasoning "
                  "predicts when crowds fail» гэж эхлээд тэр тайлбараар олон түмэн хэзээ алддагийг харуулсан.",
                  "The same reasoning predicts when crowds fail."),
            ],
        ),
    ],
}
