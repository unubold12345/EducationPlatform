"""TOEFL Listening Lab test 09."""

from parts import announcement, conversation, lcr, q, talk

ROUTER = [
    lcr("M-US", "Which stairs do I take for the rooftop garden?",
        "The ones by the vending machines.",
        "It's open from eight until half past four.",
        "Mostly herbs and tomatoes.",
        "I took her there last week.",
        "A", "Дээврийн цэцэрлэг рүү аль шатаар гарахыг асууж байна. A нь «автомат машинуудын дэргэдэх шатаар» гэж зааж өгсөн. "
             "B нь цагийн хуваарь, C нь юу ургадаг гэсэн өөр асуултын хариу."),
    lcr("F-UK", "Do you happen to know if the pharmacy on Bell Street delivers?",
        "I delivered the parcel myself on Tuesday.",
        "It happened on Bell Street, near the bank.",
        "They do, for a small fee.",
        "The bell rings at nine every morning.",
        "C", "Эмийн сан хүргэлт хийдэг эсэхийг асууж байна. C нь «хийдэг, бага зэрэг төлбөртэй» гэж хариулсан. A нь "
             "«deliver», B нь «happen», D нь «bell» гэдэг үгийг өөр утгаар давтсан урхи."),
    lcr("M-AU", "Whose jacket is that on the back of the chair?",
        "It's on the back seat of the car, I think.",
        "I'd choose the blue one if I were you.",
        "Leather, I believe.",
        "Probably Elif's. She left in a rush.",
        "D", "«Whose...?» гэж сандлын түшлэг дээрх хүрэм хэнийх болохыг асууж байна. D нь «Элифийнх байх, тэр яаран гарсан» "
             "гэж эзнийг нь таамагласан. A нь хаана, C нь юугаар хийсэн гэдэгт хариулсан урхи."),
    lcr("F-US", "I don't suppose you've got room in your suitcase for a pair of boots.",
        "There's a room with two beds on the top floor.",
        "If you don't mind them sitting on top of my wet towels.",
        "I suppose the boots were quite expensive.",
        "It suits you better than the old pair.",
        "B", "Эмэгтэй гутлаа чемоданд нь хийж болох эсэхийг болгоомжтой асууж байна; «room» энд «зай» гэсэн утгатай. B нь "
             "«нойтон алчуурын минь дээр байхад дургүйцэхгүй бол» гэж болзолтой зөвшөөрсөн. A нь «room»-ыг «өрөө» гэж "
             "ойлгосон урхи."),
    lcr("M-UK", "Correct me if I'm wrong, but weren't we told the kitchen would be finished by the end of May?",
        "I corrected all of them by the end of May.",
        "No, I finished everything on my plate.",
        "We were. Builders and calendars don't always agree.",
        "May I come in for a moment?",
        "C", "Эрэгтэй гал тогоог тавдугаар сарын эцэс гэхэд дуусгана гэж хэлээгүй бил үү гэж бухимдангуй лавлаж байна. C "
             "нь «тэгсэн, гэхдээ барилгачид календарьтай тэр бүр таардаггүй» гэж ёжтой баталсан. A нь «correct», D нь "
             "«May» гэдэг үгийг өөр утгаар давтсан урхи."),
    lcr("F-AU", "You're awfully quiet today. Is something on your mind?",
        "Just my driving test tomorrow.",
        "I don't mind sitting at the back if you'd rather.",
        "It's much quieter in the reading room upstairs.",
        "Yes, on the shelf.",
        "A", "«Is something on your mind?» нь «юунд санаа зовоод байна» гэсэн асуулт. A нь «маргаашийн жолооны шалгалт л» "
             "гэж шалтгаанаа хэлсэн. B нь «mind»-ыг «дургүйцэх» утгаар, C нь «quiet»-ыг давтсан урхи."),
    lcr("M-US", "I wouldn't mind grabbing a bite before the match starts.",
        "The dog bit him just before the match started.",
        "I don't mind which team wins in the end.",
        "Mine went out, so I used a lighter.",
        "There's a taco stand by gate four.",
        "D", "«I wouldn't mind grabbing a bite» нь «юм идчихвэл зүгээр байна» гэсэн шууд бус санал. D нь «дөрөвдүгээр хаалганы "
             "дэргэд тако зардаг газар бий» гэж хаана идэхийг санал болгосон. A нь «bite»-ыг «хазах», C нь «match»-ийг "
             "«шүдэнз» гэж ойлгосон урхи."),
    lcr("F-UK", "So much for the forecast. They promised sunshine all weekend.",
        "I promised to pay him back by the end of the weekend.",
        "Good thing I never put the umbrella away.",
        "It costs far too much for me.",
        "Four of them, on Saturday.",
        "B", "«So much for the forecast» нь «цаг агаарын мэдээ ч худлаа гарлаа» гэсэн урам хугарсан үг: нартай гэсэн атал "
             "бороо орж байна. B нь «шүхрээ хураагаагүй минь болж» гэж санал нийлсэн. C нь «much», D нь «forecast»-тай "
             "төстэй «four» гэсэн үгийн урхи."),
    lcr("M-AU", "Would you say the stats course is doable alongside a part-time job?",
        "I'd say the job starts on the first of next month.",
        "Plenty of people manage it.",
        "He said the statue was beside the main gate.",
        "I applied for it part-time, as far as I recall.",
        "B", "Статистикийн хичээлийг цагийн ажилтай хамт дийлэх боломжтой юу гэж санаа бодлыг нь асууж байна. B нь «олон "
             "хүн болгоод л байгаа» гэж шууд бусаар «болно» гэсэн. A нь «say», «job»-ыг давтсан, C нь «stats»-тай төстэй "
             "«statue» гэсэн урхи."),
    lcr("F-US", "It's a shame nobody thought to tape the ceremony.",
        "Shame on whoever used the last of the sticky tape on it.",
        "The ceremony starts at eleven.",
        "I thought it was on Monday.",
        "Actually, Ines filmed most of it on her phone.",
        "D", "Эмэгтэй ёслолыг хэн ч бичиж авъя гэж бодоогүй нь харамсалтай гэж байна. D нь «үнэндээ Инес ихэнхийг нь "
             "утсаараа бичсэн» гэж таамаглалыг нь зассан. A нь «tape»-ийг «наалддаг тууз» гэж ойлгосон урхи."),
    lcr("M-UK", "You couldn't have picked a worse afternoon to ask me for a lift, you know.",
        "I picked them this afternoon, from the garden.",
        "The lift goes up to the ninth floor.",
        "Never mind, then. I'll see if the bus is still running.",
        "It's much worse in the mornings.",
        "C", "Эрэгтэй «машинаар хүргүүлэх гэж өнөөдрөөс дор өдөр сонгож чадахгүй байсан биз» гэж завгүйгээ, өөрөөр хэлбэл "
             "хүргэж чадахгүйгээ далдуур хэлж байна. C нь үүнийг ойлгож, «зүгээр ээ, автобус явж байгаа эсэхийг харъя» "
             "гэсэн. B нь «lift»-ийг «цахилгаан шат» гэж ойлгосон урхи."),
    lcr("F-AU", "Had I known the gallery charged for bags, I'd have left mine in the car.",
        "It's only a dollar. Here, I've got change.",
        "I've known the owner of that gallery for years.",
        "The battery was fully charged when I left this morning.",
        "In the car park.",
        "A", "«Had I known...» нь «мэдсэн бол» гэсэн харамссан үг: галерей цүнх хадгалахад мөнгө авдаг ажээ. A нь «ердөө "
             "нэг доллар, надад задгай мөнгө байна» гэж тайвшруулан тусалсан. C нь «charged»-ыг «цэнэглэсэн» гэж ойлгосон "
             "урхи."),
    conversation(
        "Listen to a conversation between a student and a student employment office employee.",
        {"Student": "M-UK", "Employee": "F-US"},
        [
            ("Student", "Hi. I work at the library front desk, and I realized I never submitted my timesheet for the last two weeks. The deadline was Friday, wasn't it?"),
            ("Employee", "Friday at five, yes. And payroll was processed this morning, so I'm afraid those hours can't go into this month's pay."),
            ("Student", "So I lose them?"),
            ("Employee", "Not at all. You'll still be paid. They simply move to the next pay date, which is the fifteenth of next month."),
            ("Student", "That's a problem. My rent is due on the first."),
            ("Employee", "I understand. There is something called an off-cycle payment. If your supervisor approves the late timesheet by tomorrow noon, we can issue a separate payment on Thursday."),
            ("Student", "Is there a charge for that?"),
            ("Employee", "There isn't, but we only allow it once a year for each student. If this happens again in spring, you'd wait."),
            ("Student", "My supervisor's off today, though. Can the assistant supervisor approve it?"),
            ("Employee", "As long as she's listed in the system as an approver, yes."),
            ("Student", "I'll go and find out right now."),
        ],
        [
            q("What does the woman say about the special payment?",
              "It carries a small fee that is taken out of the student's pay.",
              "It is available to each student no more than one time in a year.",
              "It must be approved by Friday at five.",
              "It is paid on the fifteenth.",
              "B", "detail",
              "Ажилтан тусгай төлбөрт хураамж байхгүй ч «оюутан бүрд жилд нэг л удаа зөвшөөрдөг» гэсэн. Баасан гарагийн "
              "таван цаг бол цагийн хуудасны өнгөрсөн хугацаа, арван тав бол ердийн цалингийн өдөр.",
              "we only allow it once a year for each student"),
            q("What will the student probably do next?",
              "Ask his landlord whether he can pay the rent two weeks late",
              "Wait until his own supervisor returns to work tomorrow",
              "Fill in a new form",
              "Check whether the assistant supervisor can approve it",
              "D", "prediction",
              "Удирдагч нь өнөөдөр амарч байгаа тул оюутан туслах удирдагч зөвшөөрч болох эсэхийг асуухад «системд "
              "зөвшөөрөгчөөр бүртгэлтэй бол болно» гэсэн. Тэр «одоо очоод мэдье» гэсэн тул үүнийг шалгахаар явна.",
              "I'll go and find out right now."),
        ],
    ),
    conversation(
        "Listen to a conversation between two friends.",
        {"Man": "M-AU", "Woman": "F-UK"},
        [
            ("Man", "OK, conference registration opens at nine on Friday. I say we take the night bus on Thursday. It's twenty-two dollars, and it gets in at five forty in the morning."),
            ("Woman", "Five forty? And then what, we sit in the bus station for three hours? I can never sleep on buses."),
            ("Man", "The alternative is the six fifteen train on Friday. It arrives at eight thirty, but it's fifty-eight dollars."),
            ("Woman", "That's tight for nine o'clock, though."),
            ("Man", "The venue's ten minutes on foot. But if the train's delayed, we miss the opening talk."),
            ("Woman", "Your poster session isn't until the afternoon, and I'm only presenting on Saturday. Missing a welcome speech wouldn't be a disaster."),
            ("Man", "True. It's just the price. Thirty-six dollars more each."),
            ("Woman", "Doesn't the department pay back travel?"),
            ("Man", "Up to fifty dollars each way. Oh. So I'd only be out eight dollars."),
            ("Woman", "Eight dollars for a night in your own bed. I know which I'd choose."),
            ("Man", "All right, all right. Train it is. I'll book tonight."),
        ],
        [
            q("What is the woman's main objection to the night bus?",
              "It costs more than the department will pay back.",
              "It arrives too late for the opening talk.",
              "She would get no rest on it.",
              "It leaves before her class ends on Thursday.",
              "C", "detail",
              "Эмэгтэй автобус таван дөчид ирээд гурван цаг буудалд суух болно, тэгээд ч «би автобусанд хэзээ ч унтаж "
              "чаддаггүй» гэсэн. Автобус хорин хоёр доллар буюу хямд, эрт ирдэг тул A, B буруу.",
              "I can never sleep on buses."),
            q("What can be inferred about why the man changes his mind?",
              "He realizes the extra cost to him will be small.",
              "He learns that the train arrives well before the bus does.",
              "He remembers his poster is on Friday morning.",
              "He wants to hear the welcome speech.",
              "A", "inference",
              "Эрэгтэйг зөвхөн үнэ л зовоож байсан. Тэнхим нэг талдаа тавин доллар хүртэл нөхөн олгодгийг санаад «тэгвэл "
              "би ердөө найман доллар л гаргах юм байна» гэсний дараа галт тэргийг сонгосон.",
              "Up to fifty dollars each way. Oh. So I'd only be out eight dollars."),
        ],
    ),
    conversation(
        "Listen to a conversation between a student and a professor.",
        {"Student": "F-AU", "Professor": "M-US"},
        [
            ("Student", "Professor Brandt, for the oral history project, I'd like to interview my grandparents about moving from the countryside to the city in the seventies."),
            ("Professor", "Good topic. Both of them together?"),
            ("Student", "That was my plan. They finish each other's sentences anyway."),
            ("Professor", "That's exactly my worry. In joint interviews, one person tends to become the official storyteller, and the other just nods. Who usually does the talking?"),
            ("Student", "My grandfather, definitely."),
            ("Professor", "Then interview them separately first. You may find your grandmother remembers a rather different move."),
            ("Student", "Hmm. She did once say she never wanted to go."),
            ("Professor", "There you are. Now, your questions. May I see them? Ah. Did you miss your village? That invites a yes or a no."),
            ("Student", "Should I ask something like, tell me about your first week in the city?"),
            ("Professor", "Much better. One more thing. I need a signed consent form from each of them before you record, even though they're family."),
            ("Student", "I'll print two tonight."),
        ],
        [
            q("Why does the professor advise against interviewing the grandparents together?",
              "They are likely to disagree and argue in front of the recorder.",
              "The recording would be too long for the student to transcribe.",
              "Consent is harder to obtain.",
              "One of them would probably dominate the conversation.",
              "D", "detail",
              "Профессор «хамтарсан ярилцлагад нэг хүн нь албан ёсны түүх өгүүлэгч болж, нөгөө нь зөвхөн толгой дохидог» "
              "гэсэн. Өвөө нь ихэвчлэн ярьдаг тул эмээгийн өөр дурсамж сонсогдохгүй үлдэж магадгүй.",
              "In joint interviews, one person tends to become the official storyteller, and the other just nods."),
            q("Why does the professor mention the question \"Did you miss your village?\"",
              "To suggest that the topic is too painful to raise",
              "To show that the student has too many questions",
              "To point out that her questions encourage very short answers",
              "To remind her to ask about the village",
              "C", "function",
              "Профессор энэ асуултыг уншаад «энэ нь тийм эсвэл үгүй гэсэн хариу л авчирна» гэсэн. Оюутан үүнийг ойлгож, "
              "«хотод өнгөрүүлсэн эхний долоо хоногоо яриач» гэсэн нээлттэй асуулт санал болгоход «хамаагүй дээр» гэсэн.",
              "That invites a yes or a no."),
        ],
    ),
    conversation(
        "Listen to a conversation at an art supply store.",
        {"Customer": "F-UK", "Clerk": "M-US"},
        [
            ("Customer", "Hi. I've got a materials list for a watercolor class, and I can't find half of it. Cold-pressed paper, three hundred grams, for a start."),
            ("Clerk", "We're out of the three hundred in pads. I have it in single large sheets, or a pad at two hundred grams."),
            ("Customer", "Would the lighter pad do?"),
            ("Clerk", "For sketching, yes. But with a lot of water it buckles. If your teacher does washes, I'd buy two large sheets and cut them down."),
            ("Customer", "OK, sheets, then. Next, a number ten round brush, sable."),
            ("Clerk", "Real sable is forty-five dollars. Honestly, for a beginner, the synthetic one at twelve holds a point nearly as well."),
            ("Customer", "The list does say sable."),
            ("Clerk", "Teachers write what they paint with themselves. I'd ask before spending forty-five. You can always exchange an unused brush within two weeks."),
            ("Customer", "Then I'll take the synthetic and ask on Monday. And masking fluid?"),
            ("Clerk", "That I do have. Aisle three, bottom shelf."),
        ],
        [
            q("Why does the clerk recommend the large sheets?",
              "The lighter paper may warp when it gets very wet.",
              "The teacher asked for single sheets, not pads.",
              "The store will not have the heavier pads again until the following month.",
              "They fit her bag.",
              "A", "detail",
              "Хоёр зуун граммын хөнгөн цаас ноорог зурахад болох ч «их устай үед атирдаг» гэж худалдагч хэлсэн. Иймээс "
              "гурван зуун граммын том хуудас аваад хайчлахыг зөвлөсөн. Хүнд дэвтэр хэзээ ирэхийг хэлээгүй.",
              "But with a lot of water it buckles."),
            q("What does the clerk imply about the brush on the list?",
              "The store's price for it is lower than anywhere else.",
              "A beginner may not need it.",
              "It is the only kind that works with masking fluid.",
              "It cannot be exchanged once it has been paid for.",
              "B", "inference",
              "Худалдагч «анхлан суралцагчид арван хоёр долларын нийлэг бийр бараг адилхан сайн» гээд, багш нар өөрсдийн "
              "хэрэглэдгээ бичдэг, дөчин тавыг зарахаасаа өмнө асуугаарай гэсэн. Ашиглаагүй бийрийг хоёр долоо хоногт "
              "сольж болох тул D буруу.",
              "Honestly, for a beginner, the synthetic one at twelve holds a point nearly as well."),
        ],
    ),
    announcement(
        "Listen to an announcement at a mountain cable car station.",
        "F-AU",
        "May I have your attention, please. Because of strong gusts at the summit, the cable car is on hold. We check "
        "the wind every fifteen minutes and will restart as soon as it's safe. If you already have a ticket and "
        "prefer not to wait, you may get a full refund at window two, or keep the ticket, which stays valid for "
        "seven days. Please note that if service does resume today, the last car down will still leave the summit at "
        "five thirty. Visitors who are now at the top should stay inside the summit café, where staff will keep you "
        "informed. The walking trail down takes about two hours and is recommended only with proper boots.",
        [
            q("What is the main purpose of the announcement?",
              "To announce that the cable car is closed for the rest of the week",
              "To advise visitors at the top to walk down",
              "To explain a pause in service and what ticket holders can do",
              "To change the time of the last car",
              "C", "purpose",
              "Оргилд хүчтэй салхитай тул дүүжин зам түр зогссон бөгөөд тасалбартай хүмүүс мөнгөө буцааж авах эсвэл "
              "тасалбараа хадгалах боломжтойг зарлаж байна. Сүүлчийн бүхээгийн цаг хэвээр, явган зам нь зөвхөн тохирох "
              "гуталтай хүнд зориулсан.",
              "Because of strong gusts at the summit, the cable car is on hold."),
            q("What is true of a ticket that is not refunded?",
              "It can be exchanged for a meal at the summit café.",
              "It must be stamped at window two before five thirty.",
              "It can be used only on the walking trail.",
              "It can be used within a week.",
              "D", "detail",
              "Тасалбараа буцаахгүй хадгалбал «долоо хоногийн турш хүчинтэй» гэж хэлсэн. Хоёрдугаар цонх бол мөнгө буцааж "
              "авах газар, таван гуч бол оргилоос буух сүүлчийн бүхээгийн цаг.",
              "or keep the ticket, which stays valid for seven days"),
        ],
    ),
    announcement(
        "Listen to an announcement in a classroom.",
        "M-UK",
        "Starting next week, this course is going to run differently. I'll stop lecturing in class. Each lecture will "
        "be a video of about twenty minutes, posted by Friday, and you watch it before Monday's session. Class time "
        "will then go on problems, in groups of three, with me walking around. Why? Because last term I noticed that "
        "the hard part isn't hearing the method, it's getting stuck halfway through a problem at midnight with nobody "
        "to ask. Now you'll get stuck here, where I can help. Two warnings. If you skip the video, the session will "
        "be useless to you. And each class begins with a two-question check on the video, which counts toward your "
        "grade.",
        [
            q("What is the professor announcing?",
              "That next week's lectures will be given by another member of the department",
              "That lectures will move online and class will be for practice",
              "That students will now form groups of three to record short videos",
              "That the course has a new textbook",
              "B", "main_idea",
              "Профессор лекцээ хорин минутын видео болгон урьдчилан байршуулж, ангийн цагийг гурвын бүлгээр бодлого "
              "бодоход зарцуулна гэж зарласан. Видеог оюутнууд биш, профессор өөрөө бэлтгэнэ."),
            q("According to the professor, what difficulty is the change meant to address?",
              "Students used to struggle with problems when no help was at hand.",
              "Students found the lectures too long and too fast to follow.",
              "Too few students attended on Mondays.",
              "Groups of three were hard to arrange.",
              "A", "detail",
              "Профессор хэцүү хэсэг нь аргыг сонсох биш, «шөнө дунд бодлогын дунд гацаад асуух хүнгүй байх» гэдгийг "
              "анзаарсан. Одоо оюутнууд түүний тусалж чадах ангид гацах болно. Лекц урт, хурдан гэж хэлээгүй.",
              "it's getting stuck halfway through a problem at midnight with nobody to ask"),
        ],
    ),
    talk(
        "Botany", "How seeds travel", "F-US",
        "A plant can't walk. And yet its offspring somehow end up hundreds of meters, even hundreds of kilometers, "
        "away. So how do seeds travel, and why do they need to? Let's take the why first. A seed that drops straight "
        "down has to compete with its own parent for light and water, and it usually loses. Getting away is a matter "
        "of survival. Now the how. Some seeds ride on the wind. A dandelion seed hangs under a tiny parachute, and a "
        "maple seed has a wing that makes it spin like a helicopter blade, so it falls slowly and drifts. Others "
        "travel by water. A coconut can float in the sea for weeks and still sprout on a distant beach. But the most "
        "interesting carriers are animals, and here plants have two very different strategies. One is the free ride. "
        "Seeds with tiny hooks cling to fur and get carried off. In fact, a Swiss engineer looked at those hooks "
        "under a microscope after a walk with his dog, and that's where the hook-and-loop fastener on your jacket "
        "comes from. The other strategy is payment. A fruit is sweet for a reason. The animal eats it, wanders off, "
        "and later drops the seeds somewhere else, with a little fertilizer. And notice the timing. Unripe fruit is "
        "green, hard and sour. It's hidden and unpleasant because the seeds inside aren't ready yet. Only when they "
        "are does the fruit change color and turn sweet. People often say fruit exists for us to eat. In a sense "
        "that's true, but the plant is the one getting the service.",
        [
            q("What is the talk mainly about?",
              "The ways seeds are dispersed, and why",
              "How a common fastener was invented after a walk in the countryside",
              "Why unripe fruit tastes different from ripe fruit",
              "How wind shapes the seeds of trees such as the maple",
              "A", "main_idea",
              "Илтгэгч эхлээд үр яагаад эх ургамлаасаа холдох ёстойг, дараа нь салхи, ус, амьтнаар хэрхэн тархдагийг "
              "тайлбарласан. Наалддаг туузны түүх, түүхий жимс нь зөвхөн жишээ."),
            q("According to the professor, why is it a disadvantage for a seed to fall directly beneath its parent plant?",
              "Animals are more likely to find the seed there and eat it before it sprouts.",
              "The ground under the parent is too dry and hard for a seed to sprout.",
              "It would be competing with a larger plant for what it needs.",
              "It would get too much light.",
              "C", "detail",
              "Шууд доошоо унасан үр «гэрэл, усны төлөө өөрийн эх ургамалтайгаа өрсөлдөх хэрэгтэй болж, ихэвчлэн "
              "ялагддаг» гэж хэлсэн. Тэгэхээр гэрэл хэт их биш, харин дутагдана.",
              "A seed that drops straight down has to compete with its own parent for light and water, and it usually loses."),
            q("Why does the professor mention that unripe fruit is green and sour?",
              "To explain why some animals avoid eating fruit altogether",
              "To warn students against eating wild fruit",
              "To show that fruit needs wind to ripen",
              "To show that fruit attracts animals only once its seeds can grow",
              "D", "function",
              "Түүхий жимс ногоон, хатуу, исгэлэн байдаг нь «доторх үр хараахан бэлэн болоогүй» учраас; үр бэлэн болоход л "
              "жимс өнгөө өөрчилж, чихэрлэг болдог. Илтгэгч үүгээр ургамал амьтныг яг хэрэгтэй үедээ л татдагийг "
              "харуулсан.",
              "It's hidden and unpleasant because the seeds inside aren't ready yet."),
            q("What does the professor imply about the saying that fruit exists for people to eat?",
              "It is a claim that botanists have recently shown to be false.",
              "It leaves out what the plant gets in return.",
              "It applies only to fruit grown on farms.",
              "It was first said by a Swiss engineer.",
              "B", "inference",
              "Илтгэгч «нэг талаар үнэн, гэхдээ үйлчилгээ авч байгаа нь ургамал» гэсэн. Өөрөөр хэлбэл жимс бол үрээ "
              "зөөлгөсний хөлс бөгөөд энэ үг ургамлын хожиж буй зүйлийг орхигдуулдаг; бүрэн худал гэж хэлээгүй.",
              "In a sense that's true, but the plant is the one getting the service."),
        ],
    ),
    talk(
        "History of science", "The creation of the metric system", "M-AU",
        "If you bought a length of cloth in France before the seventeen nineties, how much you got depended on the "
        "town you were in. Units with the same name differed from one market to the next, and there were thousands of "
        "local variations. That was wonderful for cheats and terrible for trade. So, during the French Revolution, "
        "scientists were asked to design a system that would belong to no town and no king. Their motto was, for all "
        "time, for all people. And their idea was to take the basic unit from nature itself. The meter would be one "
        "ten-millionth of the distance from the North Pole to the equator. Of course, nobody could measure that "
        "directly. So two astronomers spent about seven years surveying a line from the north coast of France down "
        "to Barcelona, in the middle of a war, and they were arrested more than once as spies. From their figures, "
        "the meter was calculated and a platinum bar was made. Everything else followed from it. A liter is a cube "
        "one tenth of a meter on each side, and a kilogram is the mass of a liter of water. All of it in tens. Now, "
        "two things people forget. First, the survey contained a small error, so the meter is very slightly shorter "
        "than it was meant to be. It was kept anyway. Second, the French public hated the new units. Napoleon "
        "actually let the old names return for everyday trade, and the metric system didn't become compulsory in "
        "France until eighteen forty.",
        [
            q("What is the talk mainly about?",
              "Why the meter is slightly shorter than its designers intended it to be",
              "How two astronomers measured the distance to the North Pole",
              "Why the French kept using old units",
              "How and why France created a new system of measurement",
              "D", "main_idea",
              "Илтгэгч Францад нэгж хот бүрд өөр байсан асуудлаас эхэлж, байгалиас авсан метр, хэмжилтийн аян, шинэ "
              "системийг хүмүүс хэрхэн хүлээж авсныг ярьсан. Метрийн өчүүхэн алдаа, хуучин нэгж рүү буцсан нь зөвхөн "
              "төгсгөлийн хоёр тэмдэглэл."),
            q("According to the professor, why was the basic unit taken from nature?",
              "So that it could be measured without expensive instruments",
              "So that the system would not be tied to any particular place or ruler",
              "So that cloth could be sold in longer pieces",
              "So that it matched the old units",
              "B", "detail",
              "Эрдэмтдээс «ямар ч хотод, ямар ч хаанд харьяалагдахгүй» систем зохиохыг хүссэн, уриа нь «бүх цаг үед, бүх "
              "хүнд» байв. Иймээс үндсэн нэгжийг дэлхийн хэмжээнээс буюу байгалиас авсан.",
              "scientists were asked to design a system that would belong to no town and no king"),
            q("Why does the professor mention that the astronomers were arrested as spies?",
              "To explain why the survey contained an error that was never corrected",
              "To show that the public disliked the new units",
              "To illustrate how difficult the conditions of the survey were",
              "To suggest that they worked for a king",
              "C", "function",
              "Хоёр одон орон судлаач долоо орчим жил, «дайны дундуур» хэмжилт хийж, нэг бус удаа тагнуул гэж баривчлагдсан. "
              "Энэ дэлгэрэнгүй нь хэмжилтийн ажил ямар хүнд нөхцөлд явагдсаныг харуулна; алдааны шалтгаан гэж хэлээгүй.",
              "in the middle of a war, and they were arrested more than once as spies"),
            q("What does the professor imply about the metric system's early years in France?",
              "It was accepted only slowly.",
              "It was welcomed by traders but rejected by scientists.",
              "It replaced the old units within a few months.",
              "It was abandoned for good under Napoleon.",
              "A", "inference",
              "Францын ард түмэн шинэ нэгжийг үзэн ядаж, Наполеон өдөр тутмын худалдаанд хуучин нэрсийг буцаан "
              "зөвшөөрсөн, систем зөвхөн 1840 онд заавал мөрдөх болсон. Тэгэхээр удаан хугацаанд аажмаар л хүлээн "
              "зөвшөөрөгдсөн; бүрмөсөн орхигдоогүй.",
              "the metric system didn't become compulsory in France until eighteen forty"),
        ],
    ),
]

LOWER = [
    lcr("F-AU", "Did you feed the cat this morning?",
        "It sleeps on my bed.",
        "Not yet. I'll do it right now.",
        "He is four years old.",
        "Good morning to you.",
        "B", "Өнөө өглөө муурыг хооллосон эсэхийг асууж байна. B нь «хараахан үгүй, одоо хийе» гэж хариулсан. A, C нь муурын "
             "тухай боловч асуултад хариулаагүй, D нь «morning» гэдэг үгийг давтсан урхи."),
    lcr("M-UK", "Which tram goes to the zoo?",
        "It opens at ten every day, I think.",
        "I saw the lions and the bears there.",
        "By tram.",
        "Take the number six.",
        "D", "Амьтны хүрээлэн рүү аль трамвай явдгийг асууж байна. D нь «зургаа дугаарынхаар яв» гэж дугаарыг нь хэлсэн. "
             "A нь хэдэн цагт нээгддэг, C нь юугаар явах гэсэн өөр асуултын хариу."),
    lcr("F-US", "Whose turn is it to wash the dishes?",
        "Turn left at the kitchen door.",
        "They are in the top cupboard.",
        "Mine, sadly.",
        "I washed my hair last night.",
        "C", "Аяга угаах хэний ээлж болохыг асууж байна. C нь «харамсалтай нь минийх» гэж хариулсан. A нь «turn»-ийг "
             "«эргэх» утгаар, D нь «wash» гэдэг үгийг давтсан урхи."),
    lcr("M-AU", "Can I borrow your ruler for a second?",
        "Sure, it's in my pencil case.",
        "The second one is longer than the first.",
        "It's fifteen centimeters.",
        "I borrowed a book.",
        "A", "Шугамыг чинь түр авч болох уу гэсэн хүсэлт. A нь «болно, харандааны саванд минь байгаа» гэж зөвшөөрсөн. B "
             "нь «second»-ыг «хоёр дахь» гэж ойлгосон, C нь шугамын урт хэлсэн урхи."),
    lcr("F-UK", "Are you coming to the school concert tonight?",
        "I came by bus this morning with my sister.",
        "It was a very long concert last year.",
        "Yes, I am at school.",
        "I can't. My aunt is visiting.",
        "D", "Өнөө орой сургуулийн тоглолтод ирэх эсэхийг асууж байна. D нь «чадахгүй, нагац эгч маань ирж байгаа» гэж "
             "шалтгаантай татгалзсан. C нь «Yes» гэсэн ч ирэх тухай биш, одоо хаана байгаагаа хэлсэн урхи."),
    lcr("M-US", "That box looks heavy. Do you want some help?",
        "It looks like rain this afternoon.",
        "Thanks. Grab that side.",
        "I want a box of chocolates.",
        "He weighs about sixty kilos.",
        "B", "Хайрцаг хүнд харагдаж байна, туслах уу гэсэн санал. B нь талархаж, «тэр талаас нь бариарай» гэж хүлээн "
             "авсан. A нь «looks», C нь «want», «box» гэдэг үгийг давтсан урхи."),
    lcr("F-AU", "Who taught you to draw so well?",
        "My grandfather did.",
        "I drew a horse and two small dogs.",
        "Very well, thanks.",
        "In two weeks.",
        "A", "Ийм сайн зурахыг хэн заасан бэ гэж асууж байна. A нь «өвөө маань» гэж хүнийг нь хэлсэн. B "
             "нь юу зурсан, D нь хэзээ гэсэн өөр асуултын хариу; C нь «well» гэдэг үгийг давтсан."),
    conversation(
        "Listen to a conversation between two students.",
        {"Man": "M-UK", "Woman": "F-US"},
        [
            ("Man", "Hi, Noor. Do you still have my laptop charger? I lent it to you on Monday."),
            ("Woman", "Oh, I'm so sorry. I forgot to give it back. It's in my room."),
            ("Man", "I need it today. My battery is at ten percent, and I have a report to finish."),
            ("Woman", "I have class until four. Can you wait until then?"),
            ("Man", "Not really. The report is due at three."),
            ("Woman", "Then take my key. My roommate is at home, but she sleeps in the afternoon. The charger is on my desk, next to the lamp."),
            ("Man", "Are you sure? I can be quiet."),
            ("Woman", "Yes. Just leave the key in my mailbox when you finish."),
        ],
        [
            q("Why can't the man wait until four o'clock?",
              "His battery is already empty.",
              "His class starts at three.",
              "He must hand in some work before then.",
              "The woman's roommate is leaving.",
              "C", "detail",
              "Эмэгтэй дөрөв хүртэл хичээлтэй ч эрэгтэй «тайлангаа гурван цагт өгөх ёстой» гэсэн. Зай нь хоосон биш, арван "
              "хувьтай байгаа; гурван цагт хичээл биш, тайлангийн хугацаа.",
              "The report is due at three."),
            q("What will the man do with the key afterward?",
              "Give it to the woman's roommate",
              "Leave it on the desk by the lamp",
              "Bring it to the woman's class",
              "Put it in her mailbox",
              "D", "detail",
              "Эмэгтэй «дуусаад түлхүүрийг шуудангийн хайрцагт минь үлдээгээрэй» гэсэн. Чийдэнгийн хажууд, ширээн дээр "
              "байгаа нь түлхүүр биш, цэнэглэгч.",
              "Just leave the key in my mailbox when you finish."),
        ],
    ),
    announcement(
        "Listen to an announcement in a classroom.",
        "M-AU",
        "OK, everyone, a word about our class garden. The beans are growing well, but they need water every school "
        "day. So I have made a list. Two students water the garden each morning before the first lesson. Your names "
        "are on the door, next to the day. If it rained the night before, you do not need to water. Just check that "
        "the soil is wet. Take the green can, not the hose, because the hose is too strong for young plants. If you "
        "are sick, ask a friend to do your day.",
        [
            q("What is the teacher explaining?",
              "How the class will share a daily job",
              "Why the beans in the garden are not growing well",
              "When to pick the beans",
              "What to plant next",
              "A", "main_idea",
              "Багш ангийн цэцэрлэгийг өдөр бүр хоёр сурагч ээлжлэн услах жагсаалт гаргаснаа тайлбарлаж байна. Буурцаг "
              "сайн ургаж байгаа гэсэн тул B буруу."),
            q("When can students skip the watering?",
              "When the hose is being used by another class",
              "When the ground is wet from rain",
              "When they come to school before the first lesson",
              "When it is cold",
              "B", "detail",
              "«Өмнөх шөнө нь бороо орсон бол услах шаардлагагүй. Зүгээр л хөрс чийгтэй эсэхийг шалга» гэсэн. Хоолойг "
              "харин огт хэрэглэхгүй, ногоон услагуураар услана.",
              "If it rained the night before, you do not need to water."),
        ],
    ),
    announcement(
        "Listen to an announcement at a community center.",
        "F-UK",
        "Hello, neighbors. This Saturday is Free Bike Check Day at the community center. From ten until two, our "
        "volunteers will look at your brakes, tires and lights, and it costs nothing. Small jobs, like pumping tires "
        "or oiling a chain, are done while you wait. For bigger problems, they will give you a note that says what "
        "to fix, but they cannot do the repair here. Children are welcome, but please come with an adult. If it "
        "rains, we move inside to the sports hall.",
        [
            q("What is the announcement mainly about?",
              "A bike race for children and adults",
              "A shop that sells brakes and tires",
              "A new sports hall for the center",
              "A free bike checkup",
              "D", "main_idea",
              "Бямба гарагт сайн дурынхан дугуйн тоормос, дугуй, гэрлийг үнэгүй шалгаж өгөх өдрийг зарлаж байна. Уралдаан, "
              "дэлгүүрийн тухай биш; спорт заал бол бороо орвол шилжих газар."),
            q("What will volunteers do about a big problem with a bike?",
              "Fix it while the owner waits",
              "Send the bike to a shop",
              "Write down what needs to be repaired",
              "Move it into the sports hall",
              "C", "detail",
              "Том асуудалд «юуг засах хэрэгтэйг бичсэн тэмдэглэл өгнө, гэхдээ засварыг энд хийж чадахгүй» гэсэн. Эзнийг "
              "хүлээж байх зуур хийдэг нь зөвхөн жижиг ажил.",
              "they will give you a note that says what to fix, but they cannot do the repair here"),
        ],
    ),
    announcement(
        "Listen to an announcement in a school canteen.",
        "M-US",
        "Attention, students. The card machines in the canteen are not working today. This means we can only take "
        "cash at lunch. If you do not have cash with you, do not worry. Give your name and class to the cashier, and "
        "you can pay tomorrow. Please have small bills or coins ready, because we do not have much change. The "
        "machine in the hallway that sells drinks still takes cards. We hope to fix the problem by tomorrow morning.",
        [
            q("What is the problem in the canteen today?",
              "The canteen has run out of some lunch dishes.",
              "Payment by card is not possible.",
              "The drink machine in the hallway is broken.",
              "Lunch is late.",
              "B", "main_idea",
              "Гуанзны картын машинууд ажиллахгүй байгаа тул өнөөдөр үдийн хоолонд зөвхөн бэлэн мөнгө авна. Коридорын "
              "ундааны автомат харин картаар ажиллаж байгаа тул C буруу."),
            q("What can students without cash do?",
              "Eat now and pay the next day",
              "Borrow money from the cashier at the front desk",
              "Buy lunch in the hall",
              "Wait until one",
              "A", "detail",
              "Бэлэн мөнгөгүй бол «нэр, ангиа кассчинд хэлээд маргааш төлж болно» гэсэн. Кассчин мөнгө зээлдүүлэхгүй, "
              "зөвхөн нэрийг нь тэмдэглэнэ.",
              "Give your name and class to the cashier, and you can pay tomorrow."),
        ],
    ),
]

UPPER = [
    lcr("M-AU", "I'd have thought a draft that's been through three rounds of edits would have fewer typos than this one does.",
        "I thought the draft from the window was three times worse.",
        "There were three rounds, and we lost every single one of them.",
        "Ouch. I'll go through it again line by line tonight.",
        "He types faster than I do.",
        "C", "Эрэгтэй «гурван удаа хянасан ноорогт ийм олон алдаа байхгүй байх ёстой сон» гэж шууд бусаар шүүмжилж байна. "
             "C нь шүүмжийг хүлээн авч, «өнөө орой мөр мөрөөр дахин шалгая» гэсэн. A нь «draft»-ыг «сэнгэнэх салхи», B нь "
             "«rounds»-ыг тэмцээний үе гэж ойлгосон урхи."),
    lcr("F-UK", "Not to put too fine a point on it, but if the venue falls through again, we may as well cancel.",
        "Then let's line up a backup this week.",
        "It fell through the gap between the stage and the floor.",
        "The point is finer on the other pencil, I think.",
        "I canceled mine as well, the day before yesterday.",
        "A", "«Not to put too fine a point on it» нь «шулуухан хэлэхэд» гэсэн үг; «falls through» нь «бүтэлгүйтэх». Эмэгтэй "
             "газар дахиад бүтэхгүй бол цуцлахаас өөр аргагүй гэж анхааруулж байна. A нь «тэгвэл энэ долоо хоногт нөөц "
             "газар олъё» гэсэн шийдэл. B, C нь хэлцийг шууд утгаар авсан урхи."),
    lcr("M-US", "It's hardly my place to say, but three group projects in one semester strikes me as a lot to ask of first-years.",
        "My place is just across from the first-year dormitory, as a matter of fact.",
        "They asked me three times.",
        "The strike lasted one semester.",
        "The department is reconsidering that, as it happens.",
        "D", "«It's hardly my place to say, but...» гэж эхлээд эрэгтэй нэг улиралд гурван бүлгийн төсөл нэгдүгээр "
             "курсийнхэнд хэтэрхий их гэж болгоомжтой шүүмжилсэн. D нь «тэнхим үүнийг дахин хэлэлцэж байгаа» гэж санааг нь "
             "хүлээн авсан. A нь «place»-ийг «гэр», C нь «strikes»-ыг «ажил хаялт» гэж ойлгосон урхи."),
    conversation(
        "Listen to a conversation between a student and a department chair.",
        {"Student": "F-US", "Chair": "M-UK"},
        [
            ("Student", "Thank you for making time, Professor Harland. It's about the research methods requirement. The course was canceled this spring, and I'm supposed to graduate in May."),
            ("Chair", "Yes, I'm aware. We lost the instructor. What are you proposing?"),
            ("Student", "I took a statistics course in the psychology department last year. It covered sampling, survey design and data analysis. I'd like it to count in place of methods."),
            ("Chair", "I've seen the syllabus you sent. It's a solid course. But it has no fieldwork component, and ours does. That's rather the point of ours."),
            ("Student", "I understand. Though, if I may say so, the catalog says the course will be offered every spring. I planned around that."),
            ("Chair", "You did, and that's a fair thing to point out. We didn't hold up our side."),
            ("Student", "So is there a way to make up the fieldwork part separately?"),
            ("Chair", "Possibly. Dr. Mbeki is running a small community survey in March. If you worked on it for, say, twenty hours and wrote a short report, I could sign the substitution."),
            ("Student", "I'd be glad to. Should I contact her directly?"),
            ("Chair", "Let me speak to her first. I'd rather not volunteer her time without asking. You'll hear from me by Friday."),
        ],
        [
            q("What does the chair imply when he says, \"We didn't hold up our side\"?",
              "The psychology department refused to cooperate with his department.",
              "The department bears some responsibility for the student's difficulty.",
              "The student failed to plan her courses carefully.",
              "The instructor left without giving any notice.",
              "B", "inference",
              "Оюутан «каталогт энэ хичээлийг хавар бүр заана гэсэн, би түүгээр төлөвлөсөн» гэхэд тэнхимийн эрхлэгч «энэ "
              "бол зөв шүүмж» гээд ингэж хэлсэн. Тэнхим амласнаа биелүүлээгүй, өөрөөр хэлбэл оюутны бэрхшээлд тэнхим ч "
              "буруутай гэдгийг хүлээн зөвшөөрч байна.",
              "You did, and that's a fair thing to point out. We didn't hold up our side."),
            q("Under what condition will the chair approve the substitution?",
              "If the methods course is offered again before the student graduates in May",
              "If the psychology department adds fieldwork to its statistics course",
              "If she retakes statistics",
              "If she completes practical work on a survey and reports on it",
              "D", "detail",
              "Статистикийн хичээлд хээрийн ажил байхгүй тул эрхлэгч гуравдугаар сарын судалгаанд хорь орчим цаг ажиллаж, "
              "богино тайлан бичвэл орлуулалтад гарын үсэг зурж болно гэсэн. Ингэж дутуу хэсгийг тусад нь нөхнө.",
              "If you worked on it for, say, twenty hours and wrote a short report, I could sign the substitution."),
        ],
    ),
    announcement(
        "Listen to an announcement from a university sustainability office.",
        "F-AU",
        "A message from the Sustainability Office to everyone moving out of the residence halls this month. Last "
        "year, more than twenty tons of usable goods went into the dumpsters during move-out week. This year, "
        "donation stations will be set up in every lobby from the tenth to the seventeenth. Please sort what you "
        "give. Clothing and bedding must be washed and bagged. Small appliances are welcome only if they work, and "
        "their cords should be taped to them. Unopened food goes in the blue bins. Opened food cannot be accepted. "
        "We cannot take mattresses or anything with broken glass. Furniture is collected separately, but only if you "
        "book a pickup online at least two days ahead. And please do not leave items beside a station that is full. "
        "Anything left on the floor is treated as trash, and your hall may be charged for its removal.",
        [
            q("What is the main purpose of the announcement?",
              "To explain how to donate unwanted items",
              "To announce new fines for students who move out after the seventeenth",
              "To ask for volunteers to staff the donation stations",
              "To report how much waste was recycled last year",
              "A", "purpose",
              "Байрнаас гарч буй оюутнуудад хандивын цэг хаана, хэзээ байх, юуг хэрхэн ангилж өгөхийг тайлбарлаж байна. "
              "Төлбөр нь зөвхөн дүүрсэн цэгийн хажууд шалан дээр эд зүйл орхисон тохиолдолд хамаарна.",
              "donation stations will be set up in every lobby from the tenth to the seventeenth"),
            q("What can be inferred about a student who wants to donate a desk?",
              "She should leave it in the lobby beside the station by the seventeenth.",
              "She will be charged a fee for having it removed.",
              "She has to arrange for its collection ahead of time.",
              "She must tape its cords to it.",
              "C", "inference",
              "Ширээ бол тавилга бөгөөд «тавилгыг тусад нь цуглуулна, гэхдээ дор хаяж хоёр хоногийн өмнө цахимаар захиалсан "
              "тохиолдолд л» гэсэн. Цэгийн хажууд орхисон зүйлийг хог гэж үзэх тул A буруу.",
              "Furniture is collected separately, but only if you book a pickup online at least two days ahead."),
        ],
    ),
    talk(
        "Psychology", "The cocktail party effect", "M-AU",
        "You're at a crowded party. A dozen conversations are going on around you, and yet you can follow the one "
        "person you're talking to. Then, from across the room, somebody says your name, and your head turns. "
        "Psychologists call this the cocktail party effect, and it raises a real puzzle. If you were ignoring those "
        "other conversations, how did you catch your name? The classic experiments were done in the nineteen "
        "fifties. Listeners wore headphones with a different message in each ear, and they had to repeat one message "
        "aloud as they heard it. Afterwards, they could say almost nothing about the other message. They noticed if "
        "the voice changed from a man's to a woman's. But they didn't notice when it switched to another language, "
        "and most missed it even when the speech was played backwards. From this came the filter theory. The brain, "
        "it said, selects one channel early, on the basis of simple physical features like pitch and direction, and "
        "blocks everything else before its meaning is processed. It's a neat theory. Unfortunately, your name gets "
        "through. In a later study, about a third of listeners did notice their own name in the ignored ear. So the "
        "filter was revised. The unattended message isn't blocked, it's turned down, and only very important words "
        "are strong enough to break through. Now, notice that figure again. A third. Most people did not hear their "
        "name. And more recent work found that those who did tended to score lower on tests of working memory. In "
        "other words, catching your name may not show a clever monitoring system. It may show attention that had "
        "already drifted away from the task. I find that a useful warning about how we tell stories from data.",
        [
            q("What is the talk mainly about?",
              "How people learn to recognize their own names in childhood",
              "Why headphones are used in experiments on hearing",
              "How working memory is measured",
              "How theories of selective listening were built and then revised",
              "D", "main_idea",
              "Илтгэгч олон ярианы дундаас нэгийг сонгон сонсох үзэгдлийг тайлбарласан шүүлтүүрийн онол, түүнийг өөрийн нэрийг "
              "сонсдог баримтаар зассан, хожмын судалгаа дахин өөрөөр тайлбарласныг дараалан ярьсан."),
            q("According to the filter theory, on what basis does the brain choose which message to follow?",
              "The importance of the words to the listener",
              "Basic features of the sound",
              "The language in which a message is spoken",
              "The capacity of working memory",
              "B", "detail",
              "Шүүлтүүрийн онолоор тархи нэг сувгийг «өнгө, чиглэл зэрэг энгийн физик шинжээр» эрт сонгож, бусдыг нь утгыг "
              "боловсруулахаас өмнө хаадаг. Үгийн ач холбогдол нь хожим засварласан хувилбарт л орсон.",
              "selects one channel early, on the basis of simple physical features like pitch and direction"),
            q("Why does the professor repeat the figure of a third?",
              "To stress that most listeners missed their names",
              "To show that the early filter theory had been right after all",
              "To suggest the later study used too few listeners to be reliable",
              "To correct a number given earlier",
              "A", "function",
              "Илтгэгч «тэр тоог дахин анзаар. Гуравны нэг. Ихэнх хүн нэрээ сонсоогүй» гэсэн. Ингэж нэрээ сонсох нь "
              "хүн бүрд тохиолддог зүйл биш гэдгийг онцолж, дараагийн тайлбартаа бэлтгэсэн.",
              "A third. Most people did not hear their name."),
            q("What does the more recent research suggest about people who notice their name in the ignored message?",
              "They are better than others at following two conversations at the same time.",
              "They have unusually sharp hearing.",
              "They may have been concentrating less well on the task.",
              "They were told to listen for it.",
              "C", "inference",
              "Нэрээ сонссон хүмүүс ажлын санах ойн тестэд доогуур оноо авах хандлагатай байсан тул нэрээ барьж авах нь "
              "ухаалаг хяналтын систем биш, «даалгавраас аль хэдийн сарнисан анхаарлыг» харуулж магадгүй гэсэн.",
              "It may show attention that had already drifted away from the task."),
        ],
    ),
    talk(
        "Evolutionary biology", "Island dwarfs and giants", "F-UK",
        "On the island of Sicily, a few hundred thousand years ago, there lived an elephant that stood only about one meter tall at the shoulder. On "
        "other islands, at various times, there were rats the size of cats, and tortoises you could ride. Biologists "
        "have a name for this pattern, the island rule. Put simply, large animals that settle on islands tend to "
        "shrink over many generations, and small ones tend to grow. Why would that be? The usual explanation has two "
        "halves. For a big animal, the problem is food. An island has less of it, and a smaller body needs less, so "
        "smaller individuals do better. For a small animal, the pressure works the other way. On the mainland, being "
        "tiny helps you hide from predators. Many islands have no such predators, so there's nothing to hide from, "
        "and a bigger body can store more energy and outcompete rivals. It's a tidy story, and you'll find it in "
        "every textbook. So let me complicate it. When researchers gathered measurements for a great many island "
        "mammals, some groups followed the rule clearly, and others showed no trend at all. Critics said the rule "
        "was really a handful of spectacular cases that we remember precisely because they're spectacular. Larger "
        "and more recent analyses have found that the pattern is real on average, but weak, and that it depends "
        "heavily on the island's size and isolation. And some famous giants may not be island products at all. The "
        "Komodo dragon, for instance, seems to descend from big lizards that once lived in Australia. It didn't grow "
        "on its island. It simply survived there. The island was a refuge, not a workshop. So treat the island rule as a "
        "tendency, not a law.",
        [
            q("What is the talk mainly about?",
              "How elephants reached islands such as Sicily in the distant past",
              "A pattern in the size of island animals and how well it holds up",
              "Why predators are absent from so many of the world's most remote islands",
              "How the Komodo dragon got to its island",
              "B", "main_idea",
              "Илтгэгч арлын дүрэм буюу том амьтан жижгэрч, жижиг амьтан томордог хандлагыг, түүний ердийн тайлбарыг, "
              "дараа нь энэ дүрэм бодит өгөгдөлд хэр нийцдэгийг ярьсан."),
            q("According to the usual explanation, why do small animals become larger on islands?",
              "More food is available on islands than on the nearby mainland.",
              "Larger bodies lose heat more slowly in sea winds.",
              "Without hunters to hide from, the advantages of a bigger body win out.",
              "They no longer need to swim.",
              "C", "detail",
              "Эх газарт жижиг бие махчнаас нуугдахад тустай; олон аралд тийм махчин байхгүй тул нуугдах шаардлагагүй болж, "
              "том бие илүү энерги нөөцөлж, өрсөлдөгчөө давдаг. Арал дээр хоол бага гэсэн тул A буруу.",
              "Many islands have no such predators, so there's nothing to hide from, and a bigger body can store more energy and outcompete rivals."),
            q("Why does the professor mention the Komodo dragon?",
              "To give the clearest example of a small animal growing large on an island",
              "To show that reptiles follow the rule more strictly than mammals do",
              "To describe a living island predator",
              "To show that not every island giant grew large on its island",
              "D", "function",
              "Комодо луу Австралид амьдарч байсан том гүрвэлүүдээс гаралтай бололтой, «арал дээрээ томроогүй, зүгээр л "
              "тэнд амьд үлдсэн» гэж хэлсэн. Энэ нь зарим алдартай аварга амьтан арлын дүрмийн үр дүн биш байж болохын "
              "жишээ.",
              "It didn't grow on its island. It simply survived there."),
            q("What is the professor's overall view of the island rule?",
              "It is a loose trend with exceptions.",
              "It has been disproved by recent large studies.",
              "It applies to elephants but not to any other group.",
              "It is as reliable as any law in biology.",
              "A", "attitude",
              "Илтгэгч сүүлийн үеийн томоохон шинжилгээгээр энэ зүй тогтол дунджаар бодитой боловч сул гэж гарсныг хэлээд, "
              "«арлын дүрмийг хууль биш, хандлага гэж үз» гэж дүгнэсэн. Тэгэхээр үгүйсгэгдээгүй ч үл хамаарах тохиолдол "
              "олонтой.",
              "So treat the island rule as a tendency, not a law."),
        ],
    ),
]

TEST = {
    "number": 9,
    "summary": "Үр хэрхэн тархдаг, метрийн систем үүссэн нь, коктейль үдэшлэгийн эффект, арлын амьтад яагаад одой эсвэл аварга болдог",
    "router": ROUTER,
    "lower": LOWER,
    "upper": UPPER,
}
