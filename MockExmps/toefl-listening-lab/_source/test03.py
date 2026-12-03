"""TOEFL Listening Lab test 03."""

from parts import announcement, conversation, lcr, q, talk

ROUTER = [
    lcr("F-UK", "Who should I ask about renting a locker at the gym?",
        "They're fifteen dollars for the whole semester, I think.",
        "Right next to the showers.",
        "I usually go before breakfast.",
        "The man at the front counter handles all of that.",
        "D", "«Who» гэж шүүгээ түрээслэх талаар хэнээс асуухыг лавлаж байна. Зөвхөн D хүнийг заасан: үүдний "
             "лангууны ажилтан. A үнэ, B байршил, C хэзээ явдгаа хэлсэн нь өөр асуултын хариу."),
    lcr("M-AU", "What's the easiest way to get to the art museum from here?",
        "It closes at five on weekdays.",
        "The modern paintings, on the top floor of the east wing.",
        "Take the green line three stops, then walk across the square.",
        "About twelve dollars for adults.",
        "C", "Эрэгтэй музей рүү хэрхэн хамгийн амархан хүрэхийг асууж байна. Зөвхөн C замыг зааж байна: ногоон "
             "шугамаар гурван буудал яваад талбайг гатална. A хаах цаг, D тасалбарын үнэ, B үзмэрийн тухай."),
    lcr("F-US", "Have you chosen a topic for your geography poster yet?",
        "It's due the week after the break.",
        "I hung it beside the classroom door.",
        "Geography is on the third floor.",
        "I'm torn between two.",
        "D", "Эмэгтэй зурагт хуудасныхаа сэдвийг сонгосон уу гэж асууж байна. D «хоёр сэдвийн дунд эргэлзэж байна» "
             "гэж хараахан шийдээгүйгээ хэлсэн. A хугацаа, C анги хаана байгааг хэлсэн, B бол бэлэн болсон хуудасны "
             "тухай."),
    lcr("M-UK", "I think I'll sit this one out. My knee's been acting up.",
        "He's been acting in that play for almost two years.",
        "There's an empty seat right here by the window, if you like.",
        "Fair enough. Rest it, and join us next week.",
        "My knee is fine, thanks.",
        "C", "«Sit this one out» гэдэг нь энэ удаа оролцохгүй гэсэн хэлц, «acting up» нь өвдөг нь өвдөөд байгаа "
             "гэсэн үг. C үүнийг ойлгож, амраагаад дараа долоо хоногт ир гэж байна. B «sit»-ийг суух гэж, A "
             "«acting»-ийг жүжиглэх гэж шууд утгаар нь авсан."),
    lcr("F-AU", "You're not still using that cracked old suitcase, are you?",
        "The crack is in the wall, not the floor.",
        "It suits you very well.",
        "It's survived six trips so far, so I see no reason to stop.",
        "The case was closed last year, as far as I remember.",
        "C", "Эмэгтэй хагархай хуучин чемоданаа одоо болтол хэрэглэж байгаа юм биш биз гэж гайхаж, шүүмжилж байна. C "
             "«тийм» гэж хэлэлгүй, зургаан аялал даасан тул болих шалтгаан алга гэж хэрэглэж байгаагаа хамгаалж "
             "байна. B, D нь «suit», «case» гэсэн үгээр төөрөгдүүлнэ."),
    lcr("M-US", "I could really do with another pair of eyes on this budget spreadsheet.",
        "I've got my glasses on, so I can see them fine.",
        "I spread it on toast.",
        "The budget was cut again.",
        "Send it over. I'm free after two.",
        "D", "«Could do with another pair of eyes» гэдэг нь хэн нэгэн давхар хянаж өгөөсэй гэсэн шууд бус хүсэлт. D "
             "илгээчих, хоёр цагаас хойш завтай гэж туслахаар болж байна. A «eyes»-ийг шууд утгаар нь авсан, B "
             "«spread» гэсэн төстэй үгээр төөрөгдүүлнэ."),
    lcr("F-UK", "Guess what? The landlord's finally agreed to replace the oven.",
        "I guess it's around four hundred dollars.",
        "She agreed to meet us at the station.",
        "It's in the place of the old bookshelf.",
        "It's about time.",
        "D", "Эмэгтэй байрны эзэн зуухыг солихоор эцэст нь зөвшөөрсөн гэсэн сайн мэдээ дуулгаж байна. D «аль "
             "хэдийн болох ёстой байсан юм» гэж хариу үйлдэл үзүүлж байна. A «guess»-ийг таамаглах гэж авч үнэ "
             "хэлсэн, C «replace»-ийг байрлал гэж ойлгосон."),
    lcr("M-AU", "Do you think Mira will turn up for rehearsal after what happened last night?",
        "Could you turn it up? I can hardly hear the violins.",
        "I wouldn't count on it. She was pretty upset.",
        "It happened at about half past nine, as far as I know.",
        "Turn left at the theater.",
        "B", "«Turn up» гэдэг нь ирэх, хүрэлцэн ирэх гэсэн үг. B «үгүй» гэж шууд хэлэхгүй ч «найдахгүй байна, тэр "
             "нэлээд бухимдсан» гэж ирэхгүй байх гэсэн санаагаа илэрхийлж байна. A «turn up»-ыг дуу чангалах гэж, C "
             "хэзээ болсныг хэлсэн."),
    lcr("F-US", "Didn't you tell me this café had the best pastries in town?",
        "It did, until the baker left in the spring.",
        "The town is about an hour away.",
        "I told him to meet us outside the bakery at four o'clock.",
        "I'd like the cheese one, please.",
        "A", "Эмэгтэй энэ кафегийн боов хамгийн сайн гэж чи хэлээгүй билүү гэж сэтгэл дундуур асууж байна. A өмнө нь "
             "тийм байсан, харин хавар талхчин нь явсан гэж тайлбарлаж байна. D захиалга өгч байгаа хариу, C өөр "
             "хүнд хэлсэн үгийн тухай."),
    lcr("M-UK", "I was hoping to borrow your tent again, if it's not too much trouble.",
        "The trouble started when it began to rain.",
        "Any time. It's in the garage.",
        "We went camping there twice last August.",
        "I borrowed too much money last year.",
        "B", "«I was hoping to ..., if it's not too much trouble» гэдэг нь майхнаа дахин зээлүүлээч гэсэн маш эелдэг "
             "хүсэлт. B хэзээ ч болно, гаражид байгаа гэж зөвшөөрч байна. A «trouble», D «borrow» гэсэн үгийг өөр "
             "нөхцөлд давтсан."),
    lcr("F-AU", "Between you and me, I think the new schedule is a recipe for disaster.",
        "My schedule is free on Monday.",
        "The recipe needs two eggs and some flour.",
        "It's between the bank and the bakery.",
        "I agree, but nobody asked us before they printed it.",
        "D", "«Between you and me» нь бид хоёрын хооронд гэсэн үг, «a recipe for disaster» нь бүтэлгүйтэх нь "
             "гарцаагүй гэсэн хэлц. D санал нийлж, гэхдээ хэн ч биднээс асуугаагүй гэж байна. B «recipe»-ийг хоолны "
             "жор гэж, C «between»-ийг байршил гэж шууд утгаар нь авсан."),
    lcr("M-US", "You wouldn't know whether the bakery on Hill Street opens on Sundays, would you?",
        "Only until noon, I believe.",
        "It's the steepest street in the whole city.",
        "A loaf of rye.",
        "I knew the baker's daughter in high school.",
        "A", "«You wouldn't know whether ..., would you?» гэдэг нь ням гарагт ажилладаг эсэхийг эелдгээр асуусан "
             "асуулт. A «тийм» гэж хэлэлгүй, зөвхөн үд хүртэл гэж хариулсан. D «know»-г хүн таних гэж авсан, C юу "
             "авахыг хэлсэн."),
    conversation(
        "Listen to a conversation at a university records office.",
        {"Student": "F-US", "Clerk": "M-UK"},
        [
            ("Student", "Hi. I need an official transcript sent to the Halvorsen Scholarship Fund. Their deadline is "
                        "this Friday."),
            ("Clerk", "Friday. Let's see. Our normal processing time is five working days, and today's Tuesday."),
            ("Student", "Oh no. So it wouldn't get there until next week?"),
            ("Clerk", "Not by regular mail, no. But does the fund accept electronic transcripts? Those go out the "
                      "same day."),
            ("Student", "I'm not sure. The instructions just say, an official transcript."),
            ("Clerk", "Then I'd check with them before you pay. If they insist on paper, there's a rush service. "
                      "It's twenty-five dollars instead of ten, and we'd hand you a sealed envelope tomorrow "
                      "afternoon. You'd have to mail it yourself, though."),
            ("Student", "And the electronic one?"),
            ("Clerk", "Ten dollars, same as usual."),
            ("Student", "Hmm. I can't afford to guess wrong. I'll call the fund right now and come back."),
            ("Clerk", "Good idea. We're open until four thirty. Oh, and bring your student number. I can't look "
                      "you up by name alone."),
        ],
        [
            q("What is the student's problem?",
              "The usual service is too slow for a deadline she has to meet.",
              "She cannot afford the fee for an official transcript.",
              "The office cannot find her by name.",
              "Her scholarship was rejected.",
              "A", "detail",
              "Тэтгэлгийн сангийн эцсийн хугацаа энэ баасан гараг, харин дүнгийн хуудсыг ердийн журмаар ажлын таван өдөрт "
              "гаргадаг, өнөөдөр мягмар гараг. Тэгэхээр ердийн үйлчилгээгээр амжихгүй; мөнгөний асуудал яригдаагүй.",
              "Our normal processing time is five working days, and today's Tuesday."),
            q("What does the student mean when she says, \"I can't afford to guess wrong\"?",
              "She does not have enough money for the rush service.",
              "She has already made one mistake on her application.",
              "A mistake could make her miss the deadline.",
              "She thinks the clerk's advice may be unreliable.",
              "C", "inference",
              "Энд «can't afford» нь мөнгө хүрэхгүй гэсэн үг биш, эрсдэл хийж болохгүй гэсэн утгатай. Сан цахим хувилбар "
              "авах эсэхийг мэдэхгүй тул буруу хэлбэр сонговол хугацаандаа амжихгүй, тиймээс эхлээд утсаар лавлана.",
              "I can't afford to guess wrong. I'll call the fund right now and come back."),
        ],
    ),
    conversation(
        "Listen to a conversation between two friends.",
        {"Man": "M-US", "Woman": "F-AU"},
        [
            ("Man", "Can I tell you something before I tell the coach? I'm thinking of quitting debate."),
            ("Woman", "What? You're our best speaker. Where's this coming from?"),
            ("Man", "Money, mostly. The bookstore offered me twelve more hours a week, and my rent goes up in "
                    "January."),
            ("Woman", "I get that. But twelve hours on top of classes? When would you sleep?"),
            ("Man", "That's why something has to go. Debate takes two evenings plus the weekend tournaments."),
            ("Woman", "The tournaments, sure. But what if you only came to Tuesday practice and skipped the travel? "
                      "Rosa did that last year."),
            ("Man", "Would the coach go for that? He's always saying, all in or all out."),
            ("Woman", "He says that, and then he let Rosa do it. He just doesn't advertise it."),
            ("Man", "Huh. I didn't know that. I'd miss the regional final, though."),
            ("Woman", "You'd miss everything if you quit."),
            ("Man", "True. All right, I'll ask him about Tuesdays only, before I answer the bookstore."),
        ],
        [
            q("Why is the man considering leaving the debate team?",
              "He is tired of traveling to tournaments every weekend.",
              "He disagrees with the coach about how the team should be run.",
              "He needs the time to earn more money.",
              "His grades are falling.",
              "C", "detail",
              "Эрэгтэй гол шалтгаан нь мөнгө гэсэн: номын дэлгүүр долоо хоногт арван хоёр цаг нэмж ажиллахыг санал "
              "болгосон, нэгдүгээр сараас байрны түрээс нь өснө. Тэмцээнд явахаас залхсан гэж хэлээгүй.",
              "The bookstore offered me twelve more hours a week, and my rent goes up in January."),
            q("What does the woman imply about the coach?",
              "He is more flexible in practice than his words suggest.",
              "He dislikes students who have jobs.",
              "He already knows about the man's plan.",
              "He treats the best speakers better than the other members of the team.",
              "A", "inference",
              "Дасгалжуулагч «бүрэн оролц, эсвэл бүү оролц» гэж ярьдаг ч Розад зөвхөн мягмар гарагийн бэлтгэлд "
              "ирэхийг зөвшөөрсөн, зүгээр л зарладаггүй гэж эмэгтэй хэлсэн. Тэгэхээр үгээсээ илүү уян хатан.",
              "He says that, and then he let Rosa do it. He just doesn't advertise it."),
        ],
    ),
    conversation(
        "Listen to a conversation between a student and a professor.",
        {"Student": "M-AU", "Professor": "F-UK"},
        [
            ("Student", "Professor Okonjo, thanks for seeing me. I missed my presentation on Monday because of my "
                        "grandmother's ninetieth birthday. I did email you last week."),
            ("Professor", "You did, and I said we'd find a time. The trouble is, every remaining class already has "
                          "four presentations."),
            ("Student", "Could I do it in your office hours? Just for you?"),
            ("Professor", "I'd rather not. Half the grade is how you handle questions from the audience, and I'm a "
                          "poor substitute for twenty classmates."),
            ("Student", "I see. What about recording it?"),
            ("Professor", "Same problem. Hmm. Here's a thought. Thursday's class ends with a ten-minute review. I "
                          "could drop that and give you the slot, if you can shorten your talk from twelve minutes "
                          "to eight, with two for questions."),
            ("Student", "Eight minutes. I'd have to cut the case study."),
            ("Professor", "Or summarize it in one slide. Frankly, most talks improve when they lose four minutes."),
            ("Student", "All right. Thursday, eight minutes. I'll send you the new slides by Wednesday night."),
        ],
        [
            q("Why does the professor reject the idea of a presentation in her office?",
              "Her office hours are already full of other appointments this week.",
              "The student would have an unfair advantage over his classmates.",
              "No audience would be there to ask questions.",
              "The talk would run longer than the time she can spare.",
              "C", "detail",
              "Дүнгийн тал нь сонсогчдын асуултад хэрхэн хариулахаас хамаардаг бөгөөд профессор ганцаараа хорин оюутныг "
              "орлож чадахгүй гэсэн. Бичлэг хийх саналыг ч мөн адил шалтгаанаар татгалзсан.",
              "Half the grade is how you handle questions from the audience, and I'm a poor substitute for twenty "
              "classmates."),
            q("What does the professor imply when she says, \"most talks improve when they lose four minutes\"?",
              "The student's original talk was badly organized and far too long.",
              "The case study is the weakest part.",
              "Shortening the presentation need not make it worse and may make it better.",
              "She wants to finish class early on Thursday.",
              "C", "inference",
              "Оюутан найман минутад багтаахын тулд жишээ судалгаагаа хасах болно гэж санаа зовсон. Профессор үүнийг нэг "
              "слайдад хураангуйлж болно гээд, ихэнх илтгэл богиносохоороо сайжирдаг гэж тайвшруулсан; түүний илтгэлийг "
              "муу гэж хэлээгүй.",
              "Frankly, most talks improve when they lose four minutes."),
        ],
    ),
    conversation(
        "Listen to a conversation in a hardware store.",
        {"Customer": "F-UK", "Assistant": "M-US"},
        [
            ("Customer", "Hi. I'd like to paint my bedroom. It's a rented room, about three meters by four. How much "
                         "paint do I need?"),
            ("Assistant", "One large can covers two coats in a room that size. What color are the walls now?"),
            ("Customer", "A sort of dark green. I want a pale yellow."),
            ("Assistant", "Ah. Then yellow straight over green won't work. The green would show through. You'll "
                          "need a coat of white primer first."),
            ("Customer", "So that's two products. How much altogether?"),
            ("Assistant", "The primer's eighteen dollars, and the paint's thirty-two. Fifty in total. Can I ask, "
                          "has your landlord agreed to this?"),
            ("Customer", "She said I can paint, as long as I paint it back before I move out."),
            ("Assistant", "Back to dark green? Then, honestly, you'd be buying all of this twice."),
            ("Customer", "Oh. I hadn't thought of that."),
            ("Assistant", "You could ask her whether a neutral color could stay. Landlords often prefer an "
                          "off-white to dark green anyway."),
            ("Customer", "That's worth a phone call. I'll hold off buying anything today."),
        ],
        [
            q("Why does the assistant say that the customer needs primer?",
              "The new color is too light to hide the present one.",
              "Primer is cheaper than a second can of paint.",
              "The landlord requires it.",
              "The walls of rented rooms are usually in poor condition.",
              "A", "detail",
              "Хар ногоон ханан дээр цайвар шар будгийг шууд түрхвэл ногоон нь нэвт харагдана гэж худалдагч хэлсэн. "
              "Тиймээс эхлээд цагаан суурь будаг түрхэх хэрэгтэй.",
              "Then yellow straight over green won't work. The green would show through."),
            q("What will the customer probably do next?",
              "Paint the room dark green instead of yellow",
              "Buy the primer today and the yellow paint later",
              "Ask her landlord whether a color could stay",
              "Look for another store",
              "C", "prediction",
              "Нүүхдээ буцааж ногоон болгох ёстой бол бүгдийг хоёр удаа худалдаж авах болно. Худалдагч саармаг өнгийг "
              "үлдээж болох эсэхийг байрны эзнээс асуухыг зөвлөсөн; үйлчлүүлэгч утасдахаар шийдэж, өнөөдөр юм авахгүй "
              "гэсэн.",
              "That's worth a phone call. I'll hold off buying anything today."),
        ],
    ),
    announcement(
        "Listen to an announcement at a tram stop.",
        "M-AU",
        "Attention, please. This is a service announcement for the number four tram line. This Saturday and Sunday, "
        "the tracks between Market Hall and Riverside will be replaced, so no trams will run on that part of the "
        "line. Trams from the north will end at Market Hall. From there, replacement buses will carry passengers to "
        "Riverside, leaving every ten minutes from the stop outside the bakery, not from the tram platform. Your "
        "tram ticket is valid on the buses. Please allow about fifteen extra minutes for your journey. One more "
        "thing. The buses cannot stop at Mill Lane, because the street is too narrow. Passengers for Mill Lane "
        "should get off at Canal Street and walk back. Normal service resumes on Monday at five a.m.",
        [
            q("What is the main purpose of the announcement?",
              "To announce a permanent change to the number four route",
              "To tell passengers that tram tickets will cost more",
              "To explain how to travel during repair work",
              "To open a new bus stop",
              "C", "purpose",
              "Амралтын хоёр өдөр зам солих тул трамвай шугамын нэг хэсэгт явахгүй, оронд нь автобус явна гэж "
              "тайлбарласан. Өөрчлөлт түр зуурынх: даваа гарагт ердийн үйлчилгээ сэргэнэ.",
              "From there, replacement buses will carry passengers to Riverside"),
            q("What should passengers who are going to Mill Lane do this weekend?",
              "Leave the bus at another stop and go the rest on foot",
              "Wait for a smaller bus",
              "Stay on the tram past Market Hall until it reaches Mill Lane",
              "Buy a separate bus ticket",
              "A", "detail",
              "Гудамж нарийн тул автобус Милл Лэйнд зогсож чадахгүй. Тийшээ явах зорчигчид Канал гудамжинд бууж, буцаж "
              "алхах ёстой. Трамвайн тасалбар автобусанд хүчинтэй тул тусдаа тасалбар хэрэггүй.",
              "Passengers for Mill Lane should get off at Canal Street and walk back."),
        ],
    ),
    announcement(
        "Listen to an announcement in a classroom.",
        "F-US",
        "A few words about the oral exam, since some of you are nervous. Each of you has a fifteen-minute slot "
        "next week. The sign-up list is on my door. When you come in, you'll draw one card from a set of eight "
        "topics. They're the eight on the review sheet, so nothing will surprise you. You then get five minutes to "
        "prepare, with a blank sheet of paper, but no books and no phone. Then you talk for about five minutes, and I ask follow-up questions. Now, please don't memorize a speech. If it sounds recited, I'll "
        "interrupt and take you somewhere else. And if you don't know something, say so and reason it through "
        "aloud. I give credit for how you think, not only for what you remember.",
        [
            q("What is the main purpose of the announcement?",
              "To describe an exam's procedure",
              "To give students the eight topics they must memorize",
              "To explain why the written exam was canceled",
              "To ask students to sign up for office hours",
              "A", "purpose",
              "Профессор аман шалгалт хэрхэн явагдахыг дарааллаар нь тайлбарласан: карт сугалах, таван минут бэлдэх, "
              "ярих, нэмэлт асуултад хариулах. Сэдвүүд давтлагын хуудсанд байгаа бөгөөд цээжлэхийг харин ч хориглосон.",
              "When you come in, you'll draw one card from a set of eight topics."),
            q("What can be inferred about a student who recites a prepared speech during the exam?",
              "The student will receive full credit for good preparation.",
              "The professor will steer the student toward material he or she did not rehearse.",
              "The student will lose the five minutes of preparation.",
              "The student will be asked to draw a second card.",
              "B", "inference",
              "Профессор цээжилсэн юм шиг сонсогдвол яриаг тасалж, өөр тийш аваачна гэж анхааруулсан. Өөрөөр хэлбэл "
              "бэлдээгүй хэсгээс нь асууна; хоёр дахь карт сугалуулах тухай яриагүй.",
              "If it sounds recited, I'll interrupt and take you somewhere else."),
        ],
    ),
    talk(
        "Oceanography", "Why the sea is salty", "M-UK",
        "Here's a question children ask, and adults usually can't answer. Rivers are fresh. Rivers pour into the sea. "
        "So why is the sea salty? Let's start with rain. Rainwater picks up a little carbon dioxide from the air, "
        "which makes it very slightly acidic. When it falls on rock, it slowly dissolves tiny amounts of minerals, "
        "and rivers carry those minerals to the ocean. Now, you can't taste them in river water. The amounts are far "
        "too small. But think about what happens next. The sun evaporates water from the sea surface. The water "
        "leaves. The salts don't. That water falls again as rain, dissolves a little more rock, and returns. So for "
        "billions of years, the ocean has been receiving salts and giving back only fresh water. Rivers aren't the "
        "only source, by the way. Hot springs on the sea floor and undersea volcanoes add minerals too. Now, a sharp "
        "student might object here. If salt keeps arriving, shouldn't the sea get saltier every year? It doesn't, "
        "as far as we can tell. The ocean has stayed at roughly thirty-five grams of salt per liter for a very long "
        "time, because salts also leave. Some are locked into sediments on the sea floor. Some are taken up by "
        "living things. And that explains one more puzzle. River water is rich in calcium, yet seawater is dominated "
        "by sodium and chloride, the ingredients of table salt. Why? Because shellfish and corals pull calcium out "
        "to build their shells, and it ends up as limestone. Sodium and chloride, on the other hand, have few ways "
        "out. So they stay dissolved for millions of years, and they end up making up most of the salt.",
        [
            q("What is the talk mainly about?",
              "How the ocean acquired its salt and why the amount stays stable",
              "How rain becomes acidic",
              "Why corals need calcium to grow",
              "Why rivers in different places taste unlike one another",
              "A", "main_idea",
              "Илтгэгч далай яагаад шорвог вэ гэсэн асуултаар эхэлж, эрдэс бодис гол мөрнөөр орж ирдэг, ус ууршихад давс "
              "үлддэг, мөн давс тунадас, амьд биед шингэж гардаг тул хэмжээ нь тогтвортой байдгийг тайлбарласан."),
            q("According to the professor, why does river water not taste salty?",
              "Its minerals settle on the riverbed before they can be tasted.",
              "Its dissolved minerals are too dilute to notice.",
              "Rain washes the salt away faster than rivers can collect it.",
              "It contains no minerals.",
              "B", "detail",
              "Гол мөрөн ууссан эрдсийг далай руу зөөдөг ч хэмжээ нь хэтэрхий бага тул амтлагддаггүй. Эрдэс огт байхгүй "
              "гэсэн D буруу.",
              "Now, you can't taste them in river water. The amounts are far too small."),
            q("Why does the professor mention what a sharp student might say?",
              "To praise a member of the class who asked a difficult question last week",
              "To correct an error in the textbook",
              "To show that the question has no answer",
              "To raise an objection that the next part of the talk answers",
              "D", "function",
              "Илтгэгч «давс байнга орж ирдэг бол далай жил бүр улам шорвог болох ёстой биш үү» гэсэн эсэргүүцлийг өөрөө "
              "дэвшүүлээд, давс бас гардаг гэж шууд хариулсан. Энэ бол дараагийн тайлбар руу шилжих арга.",
              "If salt keeps arriving, shouldn't the sea get saltier every year?"),
            q("What can be inferred about sodium in the ocean?",
              "Most of it comes from undersea volcanoes.",
              "Rivers carry more of it than they carry calcium.",
              "Shellfish take it in to build their shells.",
              "Few natural processes remove it.",
              "D", "inference",
              "Кальцийг хясаа, шүр хальсаа бүтээхэд авч гаргадаг бол натри, хлорид гарах зам цөөн тул сая сая жил ууссан "
              "хэвээр хуримтлагддаг. Голын усанд харин кальци их байдаг гэсэн тул B буруу.",
              "Sodium and chloride, on the other hand, have few ways out."),
        ],
    ),
    talk(
        "Linguistics", "How the alphabet spread from the Phoenicians", "F-AU",
        "Take a look at the word alphabet itself. Alpha, beta. The first two Greek letters. But those names mean "
        "nothing in Greek. They come from an older language, where the first letter was called aleph, meaning ox, "
        "and the second was bet, meaning house. That language was spoken by the Phoenicians, a trading people on the "
        "eastern coast of the Mediterranean, roughly three thousand years ago. Now, the Phoenicians didn't invent "
        "writing, and they didn't even invent the idea of an alphabet. That came earlier, from people who borrowed a "
        "few Egyptian picture signs to stand for single sounds. What the Phoenicians did was spread it. And why did "
        "it spread so well? Compare it with the alternatives. An Egyptian or Mesopotamian scribe had to learn "
        "hundreds of signs, which took years of schooling. The Phoenician system had twenty-two. A merchant could "
        "learn it in weeks and keep his own accounts. So wherever Phoenician ships went, the letters went too. A few "
        "centuries later, the Greeks picked it up. But they hit a problem. Phoenician letters stood only for "
        "consonants. That works tolerably in a language like Phoenician. It works badly in Greek. So the Greeks took "
        "a few letters for sounds they didn't have, and reused them as vowels. Aleph, a consonant, became alpha, the "
        "vowel. That was the real breakthrough, I'd argue, a script that records nearly every sound of speech. From "
        "the Greeks it passed to Italy, and the Romans gave us the letters we write with today. Meanwhile, to the "
        "east, the same Phoenician letters developed into the Hebrew and Arabic scripts. One small set of signs, and "
        "most of the world's alphabets descend from it.",
        [
            q("What is the talk mainly about?",
              "How the Phoenicians came to dominate Mediterranean trade",
              "How one writing system spread and was adapted",
              "Why Egyptian writing was so difficult for scribes to master",
              "What the names of letters mean",
              "B", "main_idea",
              "Илтгэгч Финикчүүдийн хорин хоёр үсэгтэй бичиг худалдаачдаар дамжин тархаж, Грекчүүд эгшиг нэмж, улмаар "
              "Ром, Еврей, Араб бичиг болон хувирсныг ярьсан. Үсгийн нэрийн утга бол зөвхөн оршил жишээ."),
            q("According to the professor, why did the Phoenician script spread so successfully?",
              "Egyptian scribes taught it abroad.",
              "It was the first system of writing that was ever invented anywhere.",
              "It could record vowels as well as consonants.",
              "Its small number of signs made it quick for ordinary traders to learn.",
              "D", "detail",
              "Египет, Месопотамийн бичээч хэдэн зуун тэмдэгт сурахад олон жил зарцуулдаг байсан бол Финик бичиг ердөө "
              "хорин хоёр үсэгтэй, худалдаачин хэдхэн долоо хоногт сурч чаддаг байв. Эгшгийг хожим Грекчүүд нэмсэн тул "
              "C буруу.",
              "A merchant could learn it in weeks and keep his own accounts."),
            q("Why does the professor mention the words for ox and house?",
              "To explain what Phoenician merchants usually traded",
              "To show that Greek and Phoenician were closely related",
              "To show the letter names are borrowed",
              "To prove that early letters were drawn as pictures",
              "C", "function",
              "«Альфа», «бета» гэсэн нэр Грек хэлэнд ямар ч утгагүй, харин Финик хэлэнд үхэр, байшин гэсэн утгатай үг "
              "байсан. Үүгээр Грек үсгийн нэр өөр хэлнээс зээлсэн болохыг харуулсан.",
              "But those names mean nothing in Greek."),
            q("What does the professor consider the most important step in the history of the alphabet?",
              "The Roman redesign of the shapes of the Greek letters",
              "The first use of Egyptian signs",
              "The Greek decision to turn some letters into vowels",
              "The spread of letters to Arabia",
              "C", "attitude",
              "Грекчүүд өөрсдөд нь хэрэггүй хэдэн гийгүүлэгч үсгийг эгшиг болгон ашигласан. Илтгэгч үүнийг «жинхэнэ "
              "нээлт» гэж өөрийн бодлоор онцолсон, учир нь ингэснээр бичиг ярианы бараг бүх авиаг тэмдэглэдэг болсон.",
              "That was the real breakthrough, I'd argue, a script that records nearly every sound of speech."),
        ],
    ),
]

LOWER = [
    lcr("M-UK", "Does this train go to the airport?",
        "I trained for it all through the summer.",
        "My flight leaves at seven in the evening.",
        "You need the one on platform two.",
        "By taxi.",
        "C", "Эрэгтэй энэ галт тэрэг нисэх буудал руу явдаг уу гэж асууж байна. C «үгүй» гэж хэлэхгүй ч хоёрдугаар "
             "тавцангийн галт тэрэг хэрэгтэй гэж зааж өгсөн. A-д «train» нь бэлтгэл хийх гэсэн өөр утгатай."),
    lcr("F-AU", "What happened to your hand?",
        "I burned it on the oven door last night.",
        "It happens every year.",
        "Please hand it to me when you finish.",
        "On the left one.",
        "A", "Эмэгтэй гар чинь яасан бэ гэж асууж байна. A өчигдөр орой зуухны хаалганд түлсэн гэж болсон явдлыг "
             "хэлсэн. C-д «hand» нь өгөх гэсэн үйл үг, B зөвхөн «happen» гэсэн үгийг давтсан."),
    lcr("M-US", "Can you recommend a good place for breakfast?",
        "I usually eat at about seven thirty.",
        "Try the café on First.",
        "Eggs and toast, most mornings.",
        "It was very good, thank you.",
        "B", "Эрэгтэй өглөөний цай уух сайн газар зааж өгөөч гэж байна. B нэгэн кафег санал болгосон. A хэдэн "
             "цагт, C юу иддэгээ хэлсэн нь өөр асуултын хариу."),
    lcr("F-UK", "I think this milk has gone bad.",
        "It went to the wrong address, so they sent it back.",
        "The bad news came on Monday.",
        "Two liters, please.",
        "Throw it out. I'll buy more later.",
        "D", "«Has gone bad» гэдэг нь сүү муудсан гэсэн үг. D асгачих, дараа шинийг авна гэж тохирох хариу өгсөн. A "
             "«gone»-ыг явсан гэж, B «bad»-ыг муу мэдээ гэж өөр утгаар авсан."),
    lcr("M-AU", "What's your brother studying?",
        "He studies in the library until it closes.",
        "Engineering, in his second year.",
        "About four hours every single evening.",
        "In Toronto.",
        "B", "«What» гэж ах чинь ямар мэргэжлээр сурдгийг асууж байна. Зөвхөн B мэргэжлийг хэлсэн: инженер. A хаана, "
             "C хэдэн цаг хичээллэдэг, D аль хотод гэдгийг хэлсэн."),
    lcr("F-US", "Are you free on Thursday evening?",
        "It's free for students.",
        "It was a lovely evening.",
        "Thursday comes after Wednesday, doesn't it?",
        "I have choir until eight, but after that I am.",
        "D", "Эмэгтэй пүрэв гарагийн орой завтай юу гэж асууж байна. D найм хүртэл найрал дуутай, түүний дараа "
             "завтай гэж хариулсан. A-д «free» нь үнэгүй гэсэн өөр утгатай."),
    lcr("M-UK", "I love your scarf. Is it new?",
        "It was my mother's.",
        "I knew it was going to be cold.",
        "The news starts at six tonight.",
        "I'd love a cup of tea, thanks.",
        "A", "Эрэгтэй ороолтыг магтаад, шинэ үү гэж асууж байна. A «үгүй» гэж хэлэлгүй, ээжийнх байсан гэж шинэ биш "
             "гэдгийг ойлгуулсан. B, C нь «new»-тэй төстэй сонсогддог «knew», «news» гэсэн үгээр төөрөгдүүлнэ."),
    conversation(
        "Listen to a conversation between two students.",
        {"Man": "M-UK", "Woman": "F-AU"},
        [
            ("Man", "Oh, come on. I put in two dollars, and nothing came out."),
            ("Woman", "Did you press the button for the juice?"),
            ("Man", "Three times. The machine just kept my money."),
            ("Woman", "That happened to me last month. Don't hit it. There's a sticker on the side with a phone "
                      "number."),
            ("Man", "I don't want to wait on the phone for two dollars."),
            ("Woman", "You don't have to call. You can also go to the front desk in this building. They write down "
                      "your name and give the money back."),
            ("Man", "Really? Right away?"),
            ("Woman", "Yes. But go before five. The desk closes then."),
            ("Man", "It's four forty now. I'll go at once. Do you want anything from the café on my way back?"),
            ("Woman", "A tea would be nice. Thanks."),
        ],
        [
            q("What is the man's problem?",
              "He does not have enough coins to buy the juice he wants.",
              "He cannot find the front desk.",
              "His phone is not working.",
              "A machine took his money and gave him nothing.",
              "D", "detail",
              "Эрэгтэй хоёр доллар хийсэн ч юу ч гараагүй, автомат мөнгийг нь зүгээр л авчихсан гэж хэлсэн. Мөнгө нь "
              "хүрээгүй биш, машин эвдэрсэн.",
              "The machine just kept my money."),
            q("What will the man do next?",
              "Call the number on the sticker",
              "Hit the side of the machine",
              "See the staff at the desk",
              "Buy some juice at the café",
              "C", "prediction",
              "Эрэгтэй утсаар хүлээхийг хүсээгүй. Эмэгтэй үүдний ширээн дээр мөнгийг шууд буцааж өгдөг, таваас өмнө "
              "оч гэхэд эрэгтэй одоо дөрөв дөч болж байна, даруй явъя гэсэн.",
              "It's four forty now. I'll go at once."),
        ],
    ),
    announcement(
        "Listen to an announcement to a tour group at a hotel.",
        "M-US",
        "Good evening, everyone. Before you go to your rooms, a few words about tomorrow. Breakfast is in the dining "
        "room on the ground floor, from six thirty to eight. That is earlier than usual, because our bus leaves for "
        "the lake at eight fifteen. So please don't come down at eight and expect a long breakfast. Bring your room "
        "key. The staff will ask for your room number. If you want to sleep longer, tell me tonight, and the kitchen "
        "will pack a breakfast box for the bus. See you in the morning.",
        [
            q("Why is the guide speaking to the group?",
              "To tell the group when and where breakfast will be served",
              "To give room keys to the group",
              "To describe tomorrow's visit to the lake",
              "To cancel tomorrow's bus trip to the lake",
              "A", "purpose",
              "Хөтөч маргаашийн өглөөний цай нэг давхрын хоолны өрөөнд зургаа хагасаас найм хүртэл гэдгийг, яагаад эрт "
              "болохыг хэлсэн. Нуурын аяллыг тайлбарлаагүй, зөвхөн автобус хөдлөх цагийг дурдсан.",
              "Breakfast is in the dining room on the ground floor, from six thirty to eight."),
            q("What should people do if they want to sleep late?",
              "Speak to the guide this evening",
              "Come to the dining room at eight fifteen",
              "Ask the kitchen staff in the morning",
              "Take a later bus",
              "A", "detail",
              "Удаан унтмаар хүн өнөө орой хөтөчид хэлэх ёстой, тэгвэл гал тогоо автобусанд идэх өглөөний цайны "
              "хайрцаг бэлдэж өгнө. Найм арван тав бол автобус хөдлөх цаг.",
              "If you want to sleep longer, tell me tonight"),
        ],
    ),
    announcement(
        "Listen to an announcement in a classroom.",
        "F-UK",
        "Good news, class. Next Friday, our school will hold a spelling contest. Everyone in this class can join. You "
        "don't have to, but I hope you will. Here is how to get ready. Today I'll give you a list of one hundred "
        "words. In the contest, you'll hear twenty of them, and you write each one down. This time you write the words down. You "
        "don't spell them aloud. The three best spellers from each class go to the school final in May. If you want to "
        "join, put your name on the sheet by Wednesday.",
        [
            q("What is the teacher mainly talking about?",
              "A list of words for this week's homework",
              "The results of last week's spelling test",
              "An event students may enter",
              "A school trip that will happen in May",
              "C", "main_idea",
              "Багш ирэх баасан гарагт болох зөв бичгийн уралдааны тухай, хэрхэн бэлдэх, яаж бүртгүүлэхийг хэлсэн. "
              "Оролцох нь заавал биш, сайн дурынх. Үгийн жагсаалт бол гэрийн даалгавар биш, бэлтгэлийн материал."),
            q("What will students do in the contest?",
              "Write down words that are spoken to them",
              "Read twenty words from a list",
              "Say the letters of one hundred words aloud",
              "Choose the three best spellers",
              "A", "detail",
              "Уралдаанд сурагчид хорин үг сонсоод, тус бүрийг бичнэ. Багш энэ удаа чангаар үсэглэхгүй, бичнэ гэдгийг "
              "тусгайлан хэлсэн тул C буруу.",
              "In the contest, you'll hear twenty of them, and you write each one down."),
        ],
    ),
    announcement(
        "Listen to an announcement at a sports center.",
        "M-AU",
        "Hello, members. Please note that the climbing wall is closed today and tomorrow. Every six months, an "
        "engineer checks all the ropes and holds, and that takes two days. The wall will open again on Thursday "
        "morning. If you booked a climbing lesson for today or tomorrow, you don't need to do anything. We have moved "
        "your lesson to the same time next week. If that time doesn't suit you, come to the front desk and we'll "
        "find another. The gym and the pool are open as usual.",
        [
            q("Why is the climbing wall closed?",
              "An engineer is building new holds for the wall.",
              "It is having a regular safety check.",
              "Someone was hurt there.",
              "The ropes were stolen.",
              "B", "detail",
              "Зургаан сар тутам инженер бүх олс, бариулыг шалгадаг бөгөөд энэ нь хоёр өдөр үргэлжилдэг. Шинэ бариул "
              "хийж байгаа биш, байгааг нь шалгаж байгаа.",
              "Every six months, an engineer checks all the ropes and holds"),
            q("What has happened to climbing lessons that were booked for today?",
              "They will take place in the gym or the pool.",
              "They have been canceled.",
              "They have been moved to the same hour a week later.",
              "They must be booked again at the front desk.",
              "C", "detail",
              "Өнөөдөр, маргаашийн хичээлийг ирэх долоо хоногийн яг тэр цагт шилжүүлсэн тул юу ч хийх шаардлагагүй. "
              "Үүдний ширээнд зөвхөн тэр цаг таарахгүй хүн очно.",
              "We have moved your lesson to the same time next week."),
        ],
    ),
]

UPPER = [
    lcr("F-US", "I'm not saying the keynote was dull, but I did notice half the front row checking their phones.",
        "I'd say the front row is the best place to check your phone.",
        "Half past nine, in the main hall.",
        "The key was in my pocket.",
        "That's a generous way of putting it. I nearly dozed off.",
        "D", "«I'm not saying it was dull, but ...» гэдэг нь үнэндээ илтгэл уйтгартай байсан гэсэн далд шүүмжлэл. D "
             "«чи бүр зөөлөн хэлж байна, би бараг унтчихсан» гэж санал нийлж, шүүмжийг улам тодруулж байна. C "
             "«keynote»-ийн «key»-г түлхүүр гэж авсан."),
    lcr("M-UK", "Had I realized the grant application ran to forty pages, I might not have been so quick to "
                "volunteer to proofread it.",
        "Shall I take the second half?",
        "The volunteers ran forty kilometers for the charity.",
        "It was granted in the spring, as far as I know.",
        "I volunteered there for forty days last summer, actually.",
        "A", "«Had I realized ..., I might not have ...» гэдэг нь дөчин хуудас гэдгийг мэдсэн бол хянахаар сайн "
             "дураараа зүтгэхгүй байсан гэсэн харамсал, далд гомдол. A ачааг нь хуваалцаж, хоёр дахь хагасыг нь авъя "
             "гэж санал болгож байна. B «ran»-ыг гүйх гэж ойлгосон."),
    lcr("F-AU", "With respect, I'm not sure a Friday afternoon is the ideal moment to announce a pay freeze to the "
                "whole staff.",
        "It froze on Friday, so we all stayed inside the office.",
        "I respect the staff a great deal.",
        "You may be right. Would Monday's meeting be a wiser choice?",
        "The afternoon pay is slightly higher.",
        "C", "«With respect, I'm not sure ...» гэдэг нь цалин царцаах тухай баасан гарагийн үдээс хойш зарлах нь буруу "
             "гэсэн эелдэг эсэргүүцэл. C үүнийг хүлээн авч, даваа гарагийн хурал дээр зарлавал ямар вэ гэж асууж "
             "байна. A «freeze»-ийг хөлдөх гэж шууд утгаар нь авсан."),
    conversation(
        "Listen to a conversation between a graduate student and his thesis supervisor.",
        {"Student": "M-US", "Supervisor": "F-UK"},
        [
            ("Student", "Dr. Castell, I finished the analysis last night. There's no difference between the two "
                        "groups. Six months of work, and I've found nothing."),
            ("Supervisor", "Sit down, Jonas. First, are you confident in the result? No errors in the data?"),
            ("Student", "I checked everything twice. And we had ninety people, more than the earlier study had."),
            ("Supervisor", "Then I wouldn't call it nothing. The earlier study claimed that background music "
                           "improves memory for word lists. You repeated it carefully, with a bigger sample, and "
                           "the effect wasn't there. That's a finding."),
            ("Student", "It doesn't feel like one. Who publishes a paper saying, we saw no effect?"),
            ("Supervisor", "More journals than you'd think, these days. And a thesis isn't judged on whether the "
                           "hypothesis came out your way. It's judged on whether the work can be trusted."),
            ("Student", "So I just write it up as it is?"),
            ("Supervisor", "Write it up honestly, and add a chapter on why your result might differ from theirs. "
                           "Their group was tested in the evening, wasn't it? Yours in the morning. Start there."),
            ("Student", "I hadn't considered that. I'll draft that chapter first."),
        ],
        [
            q("What is the supervisor's attitude toward the student's result?",
              "She finds it unsurprising.",
              "She suspects that it was caused by errors in his data.",
              "She is disappointed but tries hard not to show it.",
              "She regards it as a legitimate contribution.",
              "D", "attitude",
              "Оюутан юу ч олсонгүй гэж гутарсан ч удирдагч «би үүнийг юу ч биш гэж хэлэхгүй», өмнөх судалгааг том "
              "түүврээр нягт давтаад нөлөө илрээгүй нь өөрөө үр дүн гэж хэлсэн. Алдааг эхэнд зөвхөн лавлаж асуусан.",
              "You repeated it carefully, with a bigger sample, and the effect wasn't there. That's a finding."),
            q("What does the supervisor imply when she mentions the time of day at which each group was tested?",
              "The student should repeat his whole experiment in the evening instead.",
              "A difference in conditions might account for the two studies' conflicting results.",
              "The earlier researchers were careless.",
              "Morning is the better time to study.",
              "B", "inference",
              "Удирдагч оюутны үр дүн яагаад өмнөх судалгаанаас ялгаатай байж болох тухай бүлэг нэмэхийг зөвлөөд, тэд "
              "орой, оюутан өглөө туршсан гэдгээс эхэл гэсэн. Өөрөөр хэлбэл нөхцөлийн ялгаа зөрүүг тайлбарлаж магадгүй.",
              "add a chapter on why your result might differ from theirs"),
        ],
    ),
    announcement(
        "Listen to an announcement in a research methods class.",
        "M-AU",
        "Good afternoon. I'm from the Research Ethics Office, and I'll be brief. Many of you will collect data from "
        "people this term, through surveys or interviews. Starting this semester, every student who does so must "
        "first complete our online training module. It takes roughly two hours, and it ends with a short test. Why "
        "the change? Last year several class surveys asked for names alongside quite personal answers, and stored "
        "them where anyone in the group could open them. Nobody meant harm, but that is exactly how harm happens. So "
        "here is the rule. No certificate, no data collection, and your instructor will ask to see it. There is one "
        "exception. If you only analyze data that is already public, such as published statistics, you don't need "
        "the training. If you're unsure which case applies to you, ask us before you start, not afterward.",
        [
            q("What is the main purpose of the announcement?",
              "To report that students misused personal information on purpose last year",
              "To invite students to take part in a survey",
              "To announce a requirement for students who gather data from people",
              "To explain how to analyze public statistics",
              "C", "purpose",
              "Зарлагч энэ улирлаас хүмүүсээс судалгаа, ярилцлагаар мэдээлэл цуглуулах оюутан бүр эхлээд цахим сургалтад "
              "хамрагдах ёстой гэж мэдэгдсэн. Өнгөрсөн жилийн алдаа санаатай биш байсан гэж хэлсэн тул A буруу.",
              "every student who does so must first complete our online training module"),
            q("What can be inferred about a student whose project relies only on published census figures?",
              "The student must still show a certificate to the instructor.",
              "The student may skip the module.",
              "The student should ask classmates to share their data.",
              "The student needs only the short test at the end.",
              "B", "inference",
              "Зөвхөн нийтэд аль хэдийн ил болсон өгөгдөл, жишээ нь хэвлэгдсэн статистикт дүн шинжилгээ хийх оюутанд "
              "сургалт шаардлагагүй. Хүн амын тооллогын хэвлэгдсэн тоо бол яг ийм өгөгдөл.",
              "If you only analyze data that is already public, such as published statistics, you don't need the "
              "training."),
        ],
    ),
    talk(
        "Behavioral economics", "The sunk cost fallacy", "F-US",
        "Imagine you've paid sixty dollars for a concert ticket. On the night, it's pouring with rain, you're "
        "exhausted, and you'd honestly prefer to stay home. Do you go? Most people say yes. And when you ask why, "
        "they say, because otherwise I've wasted sixty dollars. Now look at that reasoning. The sixty dollars is gone "
        "whether you go or not. Economists call it a sunk cost, and the standard advice is simple. Ignore it. Only "
        "future costs and benefits should count. Letting past spending drive present choices is what we call the "
        "sunk cost fallacy. And it's easy to demonstrate. In a classic study from the nineteen eighties, a "
        "university theater sold season tickets. Some buyers, chosen at random, paid full price. Others got a "
        "discount. Same seats, same plays. Yet over the following months, the people who'd paid more turned up to "
        "more performances. Scale that up, and you get companies pouring money into failing projects because, well, "
        "we've already invested so much. So is it simply a mistake? This is where I'd ask you to slow down. First, "
        "notice that the effect in the theater study faded. By the second half of the season, the two groups "
        "attended about equally. Second, some researchers argue that honoring past investments isn't always foolish. "
        "If you abandon things the moment they become unpleasant, you'll never finish a degree, or a marathon. A "
        "rule like, don't waste what you've paid for, may serve us well most of the time, even though it misfires "
        "with a concert ticket. And third, there's reputation. A manager who cancels a project is admitting an "
        "error, and that has a real cost for the manager, even when it's the right call for the firm. So I'd put it "
        "this way. The logic of ignoring sunk costs is sound. Calling everyone who fails to follow it irrational is "
        "too quick.",
        [
            q("What is the main purpose of the talk?",
              "To show that companies waste more money on failing projects than individuals do",
              "To explain a reasoning error and ask whether it is always an error",
              "To describe how a university theater increased attendance by changing its prices",
              "To teach students how to budget",
              "B", "purpose",
              "Илтгэгч эхлээд живсэн зардлын алдаа гэж юу болохыг жишээгээр тайлбарлаад, дараа нь «энэ зүгээр л алдаа "
              "юу» гэж асууж, гурван эсрэг үндэслэл гаргасан. Театрын судалгаа бол жишээ, гол сэдэв биш.",
              "So is it simply a mistake? This is where I'd ask you to slow down."),
            q("What happened in the theater study that the professor describes?",
              "People who had paid the full price came to more plays, at least at first.",
              "Both groups stopped attending by midseason.",
              "People with discounted tickets attended far more often than the others.",
              "Full-price buyers asked for refunds.",
              "A", "detail",
              "Бүтэн үнээр авсан хүмүүс дараагийн саруудад илүү олон тоглолтод ирсэн боловч улирлын хоёрдугаар хагаст "
              "хоёр бүлэг ойролцоо болсон. Тиймээс «эхэндээ» гэсэн тодотголтой A зөв.",
              "the people who'd paid more turned up to more performances"),
            q("Why does the professor mention finishing a degree or a marathon?",
              "To suggest persistence can pay off",
              "To give examples of goals that most people abandon",
              "To show that students are prone to the fallacy",
              "To compare physical effort with mental effort",
              "A", "function",
              "Зарим судлаач өмнөх хөрөнгө оруулалтаа хүндлэх нь үргэлж тэнэг хэрэг биш гэж үздэг. Хэцүү болох бүрд "
              "хаядаг бол хүн хэзээ ч зэрэг хамгаалж, марафон дуусгаж чадахгүй гэсэн жишээгээр тууштай байхын ашгийг "
              "харуулсан.",
              "If you abandon things the moment they become unpleasant, you'll never finish a degree, or a marathon."),
            q("What does the professor imply about a manager who keeps a failing project going?",
              "The manager has probably never heard of the sunk cost fallacy.",
              "The manager is acting in the firm's interest.",
              "The manager may be protecting his or her own standing.",
              "The manager expects the project to succeed.",
              "C", "inference",
              "Төслийг зогсоох нь алдаагаа хүлээн зөвшөөрч байгаа хэрэг бөгөөд компанид зөв шийдвэр байсан ч менежерт "
              "өөрт нь бодит хохиролтой. Тиймээс үргэлжлүүлж буй менежер нэр хүндээ хамгаалж байж магадгүй.",
              "A manager who cancels a project is admitting an error, and that has a real cost for the manager, "
              "even when it's the right call for the firm."),
        ],
    ),
    talk(
        "Archaeology", "The Antikythera mechanism", "M-UK",
        "In nineteen oh one, sponge divers working on an ancient shipwreck near the Greek island of Antikythera "
        "brought up a lump of corroded bronze about the size of a shoebox. For months nobody paid it much "
        "attention. The statues from the wreck were far more glamorous. Then the lump split open, and inside were "
        "gear wheels. Tiny, precise, with triangular teeth. Now, why was that so startling? Because the ship went "
        "down more than two thousand years ago, and nothing else with gearing this fine survives from the following "
        "thousand years. So what was it for? For decades, scholars could only guess. The breakthrough came when the "
        "fragments were examined with X-rays, and later with powerful scanners that could make out text hidden "
        "inside the corrosion. It turns out that the device was a kind of calendar computer. You turned a handle, "
        "and pointers showed the position of the sun and the moon, the phase of the moon, even the dates of coming "
        "eclipses. One dial counted the four-year cycle of the great athletic games. Thirty gears survive. But "
        "here's where we have to be careful. You'll see handsome reconstructions, in museums and online, showing the "
        "planets circling on the front. The inscriptions do mention the planets. The gears that would have driven "
        "them, though, are lost. So those models are educated proposals, not recovered facts, and specialists "
        "disagree about them. We don't know who built it, either. Some link it to the tradition of Archimedes, but "
        "that's a guess. What I find most sobering is this. A machine so refined can't have been the first of its "
        "kind. There must have been earlier, cruder ones. And every one of them has vanished. That should make us "
        "humble about how much of ancient technology we've simply lost.",
        [
            q("What is the talk mainly about?",
              "How sponge divers located an ancient shipwreck",
              "How X-ray scanners can make hidden text visible",
              "Why Greek statues are so highly valued by museums",
              "What an ancient device did and how much about it remains uncertain",
              "D", "main_idea",
              "Илтгэгч Антикитерийн механизм нар, сарны байрлал, хиртэлтийг үзүүлдэг хуанлийн тооцоолуур байсныг "
              "тайлбарлаад, гаригийн хэсэг, хэн бүтээсэн зэрэг юу нь одоо болтол тодорхойгүйг онцолсон."),
            q("How did researchers finally learn what the device was for?",
              "By comparing it with similar machines from other ancient shipwrecks",
              "By using imaging to find writing inside the fragments",
              "By building a working copy",
              "By reading Archimedes' notes",
              "B", "detail",
              "Хэдэн арван жил эрдэмтэд зөвхөн таамаглаж байсан. Хэлтэрхийг рентгенээр, дараа нь зэврэлтийн доторх "
              "бичээсийг ялгаж чаддаг хүчирхэг сканнераар шинжилснээр эргэлт гарсан. Түүнтэй төстэй өөр машин "
              "олдоогүй.",
              "The breakthrough came when the fragments were examined with X-rays, and later with powerful scanners "
              "that could make out text hidden inside the corrosion."),
            q("What is the professor's attitude toward reconstructions that show the planets?",
              "They are reasonable but unproven.",
              "They are confirmed by the thirty surviving gears.",
              "They are pure fantasy.",
              "They are careless and ought to be removed from museums.",
              "A", "attitude",
              "Бичээст гаригуудыг дурдсан ч тэднийг хөдөлгөх араанууд алга болсон. Тиймээс илтгэгч эдгээр загварыг "
              "«мэдлэгт суурилсан санал, сэргээгдсэн баримт биш» гэж нэрлэсэн: үндэслэлтэй ч батлагдаагүй.",
              "So those models are educated proposals, not recovered facts, and specialists disagree about them."),
            q("What does the professor imply by saying that the machine cannot have been the first of its kind?",
              "Other examples are still waiting to be found in the wreck.",
              "Much earlier technology has been lost.",
              "The builders copied a design from another civilization.",
              "Ancient records describe many machines like it.",
              "B", "inference",
              "Ийм нарийн машинаас өмнө илүү бүдүүлэг хувилбарууд байсан байх ёстой ч бүгд ор мөргүй алга болсон. "
              "Илтгэгч эндээс эртний технологийн хичнээн ихийг бид алдсаныг даруухнаар бодох хэрэгтэй гэж дүгнэсэн.",
              "There must have been earlier, cruder ones. And every one of them has vanished."),
        ],
    ),
]

TEST = {
    "number": 3,
    "summary": "Далайн ус яагаад шорвог, цагаан толгойн гарал, живсэн зардлын алдаа, Антикитерийн механизм",
    "router": ROUTER,
    "lower": LOWER,
    "upper": UPPER,
}
