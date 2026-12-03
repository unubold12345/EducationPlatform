"""TOEFL Listening Lab test 02."""

from parts import announcement, conversation, lcr, q, talk

ROUTER = [
    lcr("M-AU", "How many pages is the history reading for Thursday?",
        "It's due on Thursday morning.",
        "I borrowed mine from the library.",
        "Chapter six is about the Romans.",
        "Around forty, I think.",
        "D", "«How many pages» гэж хэдэн хуудас уншихыг асууж байна. Зөвхөн D тоо хэлсэн: дөч орчим. A хэзээ, B номоо "
             "хаанаас авсан, C ямар сэдэвтэй гэдгийг хэлсэн нь өөр асуултын хариу."),
    lcr("F-US", "Where did you learn to juggle like that?",
        "Three balls, sometimes four.",
        "For about three years now, on and off.",
        "I'd love to learn the guitar.",
        "My uncle taught me one summer.",
        "D", "Эмэгтэй жонглёрдож хаанаас сурсныг асууж байна. D газрын нэр хэлэхгүй ч авга ах маань нэг зун заасан "
             "гэж яаж сурснаа хэлж байна. B хэр удаан, A хэдэн бөмбөгөөр гэдгийг хэлсэн."),
    lcr("M-UK", "Did the landlord say when the plumber is coming?",
        "He lives on the ground floor, I think.",
        "Sometime Thursday morning.",
        "It's been dripping since Sunday night.",
        "About eighty dollars.",
        "B", "Сантехникч хэзээ ирэхийг байрны эзэн хэлсэн үү гэж асууж байна. B цагийг нь хэлсэн: пүрэв гарагийн "
             "өглөө. A хаана амьдардаг, D үнэ, C цорго хэзээнээс дусалж байгааг хэлсэн нь асуултын хариу биш."),
    lcr("F-UK", "I'm having second thoughts about signing up for the marathon.",
        "Why? You've been training for months, haven't you?",
        "I signed it this morning.",
        "It's about forty kilometers long, isn't it?",
        "The second one starts at noon.",
        "A", "«Having second thoughts» гэдэг нь бүртгүүлэх эсэхдээ эргэлзэж эхэлсэн гэсэн хэлц. A гайхаж, хэдэн сар "
             "бэлдсэн биз дээ гэж шалтгааныг нь асууж байна. D «second»-ыг хоёр дахь гэж, B «sign»-ыг гарын үсэг "
             "зурах гэж ойлгосон."),
    lcr("M-US", "You don't happen to know a good dentist around here, do you?",
        "Mine's on Oak Street.",
        "It happened around noon yesterday.",
        "I haven't known him for very long.",
        "My tooth feels much better today.",
        "A", "«You don't happen to know ...?» гэдэг нь сайн шүдний эмч зааж өгөөч гэсэн эелдэг хүсэлт. A «тийм» гэж "
             "хэлэлгүй, өөрийнхөө явдаг эмчийн хаягийг хэлж байна. B «happen»-ыг болсон явдал гэж, C «know»-г хүн "
             "таних гэж авсан."),
    lcr("F-AU", "I was wondering if anyone's heading past the pharmacy later.",
        "It's past the bank, on the left-hand side.",
        "I wonder why it closed down.",
        "She headed home early.",
        "I am. What do you need?",
        "D", "Эмэгтэй шууд гуйхгүй ч эмийн сангаар дайрах хүн байвал юм авахуулах санаатай байна. D би явна, юу "
             "хэрэгтэй вэ гэж туслахаар хариулж байна. A эмийн сан хаана байгааг заасан нь өөр асуултын хариу."),
    lcr("M-AU", "They've just put up the cast list, and guess whose name is at the top.",
        "I guess it's about two meters from top to bottom.",
        "The list price is forty dollars.",
        "My arm was in a cast last year.",
        "Seriously? I thought my audition was a disaster.",
        "D", "«Cast list» нь жүжигт тоглох хүмүүсийн жагсаалт; эрэгтэй чиний нэр хамгийн дээр байна гэж сэжүүр өгч "
             "байна. D гайхаж, шалгаруулалтаа муу өгсөн гэж бодсон гэж хариулж байна. C-д «cast» нь гипс гэсэн "
             "өөр утгатай."),
    lcr("F-US", "Should we call off the picnic, or wait and see what the sky does?",
        "Let's give it until noon. The clouds may clear by then.",
        "It's off the main road, behind the lake.",
        "I saw it there on Sunday afternoon.",
        "I called her twice, but she didn't pick up.",
        "A", "«Call off» гэдэг нь цуцлах гэсэн үг; эмэгтэй зугаалгыг цуцлах уу, хүлээх үү гэж асууж байна. A үд "
             "хүртэл хүлээе гэж хоёр дахь сонголтыг сонгож байна. D «call»-ыг утсаар залгах гэж ойлгосон."),
    lcr("M-UK", "Isn't this the shelf where the dictionaries used to be?",
        "I used to shelve books there on weekends.",
        "I can't define it either.",
        "It's the heaviest dictionary I've ever seen.",
        "They moved them upstairs last month.",
        "D", "Эрэгтэй толь бичгүүд энэ тавиур дээр байдаг байсан биз дээ гэж гайхаж байна. D «тийм» гэж хэлэлгүй, "
             "өнгөрсөн сард дээд давхарт шилжүүлсэн гэж тайлбарлаж байна. A, C нь «shelf», «dictionary» гэсэн үгийг "
             "давтсан төдий."),
    lcr("F-UK", "You wouldn't want to split a taxi to the airport on Friday, would you?",
        "What time's your flight? Mine's not until the evening.",
        "I'd rather split it into three smaller pieces, to be honest.",
        "The taxi was yellow, I think.",
        "I flew there last Friday.",
        "A", "«Split a taxi» гэдэг нь таксины мөнгийг хувааж хамт явах гэсэн үг. A шууд зөвшөөрөхгүй, татгалзахгүй, "
             "цаг таарах эсэхийг мэдэхийн тулд нислэгийн цагийг асууж байна. B «split»-ийг юм хэсэглэх гэж шууд "
             "утгаар нь авсан."),
    lcr("M-US", "That pop quiz in geography really caught me off guard.",
        "The guard checks every bag at the door.",
        "Same here. Total surprise.",
        "It's off this Friday, isn't it?",
        "I caught the earlier train this morning.",
        "B", "«Caught me off guard» гэдэг нь гэнэтийн, бэлтгэлгүй байхад таарсан гэсэн хэлц. B би ч бас, огт "
             "санаандгүй байлаа гэж санал нийлж байна. A «guard»-ыг харуул гэж, D «caught»-ыг галт тэргэнд амжих гэж "
             "ойлгосон."),
    lcr("F-AU", "I'd offer to drive, but my car's been making a strange rattling sound.",
        "I learned to drive last summer.",
        "The baby loves that rattle.",
        "That sounds like my alarm clock.",
        "Let's not risk it. We can all fit in mine.",
        "D", "Эмэгтэй машинаараа хүргэмээр байгаа ч машин нь сонин дуу гаргаад байгаа гэж эргэлзэж байна. D эрсдэл "
             "хийхээ больё, миний машинд бүгд багтана гэж өөр шийдэл санал болгож байна. B, C нь «rattle», «sound» "
             "гэсэн үгээр төөрөгдүүлнэ."),
    conversation(
        "Listen to a conversation at a campus lost-and-found office.",
        {"Student": "M-UK", "Clerk": "F-US"},
        [
            ("Student", "Hi. I think I left my headphones in the engineering library on Monday night. Has anyone "
                        "handed in a black pair?"),
            ("Clerk", "We get a lot of black headphones. Can you describe them?"),
            ("Student", "They go over the ears, and, oh, there's a strip of green tape on the left side. I put it there when the cushion came loose."),
            ("Clerk", "Green tape. Hmm. I do have a pair like that, but the log says they came from the gym, not "
                      "the library, and on Tuesday."),
            ("Student", "Oh. Actually, that could be right. I went swimming on Tuesday morning, and I can't swear I "
                        "had them after that."),
            ("Clerk", "Well, the tape matches, so I'm fairly convinced. I just need to see your student card, and "
                      "you'll have to sign the log."),
            ("Student", "Ah. My card's in my other jacket, back at the dorm."),
            ("Clerk", "Then I'm afraid they stay here for now. We're open until six, though, and we keep things for thirty days."),
            ("Student", "I'd rather not wait. I'll be back in half an hour."),
        ],
        [
            q("What convinces the clerk that the headphones belong to the student?",
              "The library where he remembers leaving them",
              "A repair he describes before seeing them",
              "The entry that the gym staff wrote in the log",
              "The fact that the pair is black",
              "B", "detail",
              "Оюутан чихэвчээ харахаас өмнө зүүн талд нь ногоон тууз наасан гэж хэлсэн бөгөөд ажилтан «тууз таарч "
              "байна, тиймээс итгэлээ» гэсэн. Алдсан газар, өдөр нь бүртгэлтэй таараагүй, хар чихэвч бол олон ирдэг.",
              "Well, the tape matches, so I'm fairly convinced."),
            q("What will the student probably do next?",
              "Look for the headphones at the gym",
              "Wait at the office until six o'clock",
              "Sign the log and take the headphones",
              "Go to his room to fetch the identification he needs",
              "D", "prediction",
              "Чихэвчийг авахын тулд оюутны үнэмлэх үзүүлэх ёстой, гэтэл үнэмлэх нь дотуур байранд байгаа. Оюутан "
              "хүлээхийг хүсэхгүй, хагас цагийн дараа эргэж ирнэ гэсэн тул үнэмлэхээ авахаар явна.",
              "My card's in my other jacket, back at the dorm."),
        ],
    ),
    conversation(
        "Listen to a conversation between two roommates.",
        {"Woman": "F-UK", "Man": "M-AU"},
        [
            ("Woman", "Daniel, can I ask you something? My cousin Leila wants to visit next week. Could she stay with us?"),
            ("Man", "Next week? That's exam week. I've got three finals, and the last one's on Thursday."),
            ("Woman", "I know the timing's awful. She'd arrive on Wednesday and stay until Sunday."),
            ("Man", "Hmm. It's not that I mind Leila. She was great last time. It's just that the sofa is right "
                    "outside my door, and I'll be studying late."),
            ("Woman", "What if she slept in my room? I've got that folding mattress."),
            ("Man", "That helps. But could she come a day later? By Thursday afternoon I'm done, and then, honestly, "
                    "she could bring a marching band."),
            ("Woman", "Her bus ticket is for Wednesday, and I don't think she can change it. But she could spend "
                      "the day at the museum and come home after dinner, and I'll make sure we're quiet."),
            ("Man", "All right. Wednesday it is, as long as the evening stays quiet."),
            ("Woman", "Deal. And she's promised to cook for us on Friday."),
        ],
        [
            q("What is the man's main concern about the visit?",
              "He did not get along with the cousin the last time she stayed with them.",
              "He needs quiet in the apartment while he prepares for his exams.",
              "There is nowhere for her to sleep.",
              "The cousin plans to stay too long.",
              "B", "detail",
              "Эрэгтэй Лейлаг дургүйцээгүй, өмнөх удаа сайхан байсан гэсэн. Гол асуудал нь шалгалтын долоо хоногт орой "
              "болтол хичээл давтах үед нь буйдан яг хаалганых нь гадаа байдаг, өөрөөр хэлбэл чимээ шуугиан юм.",
              "It's just that the sofa is right outside my door, and I'll be studying late."),
            q("What does the man mean when he says, \"she could bring a marching band\"?",
              "Noise will no longer bother him.",
              "He expects the visit to be loud and tiring.",
              "He hopes the cousin will play music for them.",
              "He wants to celebrate with a big party.",
              "A", "inference",
              "Пүрэв гарагийн үдээс хойш сүүлийн шалгалт нь дуусна. Тэрнээс хойш үлээвэр найрал хөгжим дагуулаад ирсэн ч "
              "яахав гэж хошигносон нь шуугиан түүнд огт хамаагүй болно гэсэн утгатай.",
              "By Thursday afternoon I'm done, and then, honestly, she could bring a marching band."),
        ],
    ),
    conversation(
        "Listen to a conversation between a student and a professor.",
        {"Student": "F-AU", "Professor": "M-US"},
        [
            ("Student", "Professor Hartmann, I got fifty-eight on the midterm, and I'm wondering whether I should drop the course. The deadline to drop is Friday."),
            ("Professor", "I'm glad you came before deciding. Where did you lose the points?"),
            ("Student", "Mostly the last two problems. I ran out of time, and I never understood the probability unit."),
            ("Professor", "Then here's some context. The midterm is twenty percent of the grade. The final is forty, "
                          "and it leans on the second half of the course far more than on probability."),
            ("Student", "So one bad exam doesn't sink me."),
            ("Professor", "Not by itself. I've had students go from a midterm like yours to a B. But not by hoping. They came to the Tuesday problem sessions every week, and they worked through old exams with a timer."),
            ("Student", "I've never been to one. I work on Tuesday afternoons."),
            ("Professor", "There's another on Thursday evenings. I won't tell you to stay, but I'd hate for you to drop because of one number."),
            ("Student", "I'll try Thursday's session first, and decide after that."),
        ],
        [
            q("Why does the professor explain how the course grade is calculated?",
              "To warn her that the final will be harder",
              "To show that her midterm result does less damage than she assumes",
              "To explain why two problems were worth so much",
              "To persuade her that probability is unimportant",
              "B", "function",
              "Профессор явцын шалгалт нийт дүнгийн ердөө хорин хувь, улирлын шалгалт дөчин хувь гэж хэлсэн. Оюутан ч "
              "«нэг муу шалгалт намайг унагахгүй юм байна» гэж ойлгосон; өөрөөр хэлбэл нөхцөл байдал түүний бодсон шиг "
              "муу биш.",
              "The midterm is twenty percent of the grade."),
            q("What will the student probably do before Friday?",
              "Attend an evening problem session",
              "Ask her manager for Tuesday afternoons off",
              "Retake the last two problems with a timer",
              "Drop the course",
              "A", "prediction",
              "Мягмар гарагийн үдээс хойш тэр ажилтай тул пүрэв гарагийн оройн дасгалын цагт очиж үзээд дараа нь "
              "шийднэ гэсэн. Хичээлээс гарах эцсийн хугацаа баасан гараг учраас энэ нь түүнээс өмнө болно.",
              "I'll try Thursday's session first, and decide after that."),
        ],
    ),
    conversation(
        "Listen to a conversation at an optician's shop.",
        {"Customer": "F-US", "Optician": "M-UK"},
        [
            ("Customer", "Hello. I picked up these glasses on Saturday, and they keep sliding down my nose. By the "
                         "afternoon I get a headache as well."),
            ("Optician", "I'm sorry about that. Let's have a look. Hmm. The frame is sitting a little low on the "
                         "left. Do you get the headache with your old pair?"),
            ("Customer", "Never. So I wondered whether the lenses were made wrong."),
            ("Optician", "I doubt it. We checked them against your prescription before you collected them. More "
                         "likely it's the fit. When a frame slips, you end up looking through the wrong part of the "
                         "lens, and that tires the eyes."),
            ("Customer", "So what can you do?"),
            ("Optician", "I can tighten the arms and reshape the nose pads now. It takes five minutes, and there's "
                         "no charge."),
            ("Customer", "And if the headaches don't stop?"),
            ("Optician", "Then come back, and we'll test the lenses again. Give it a week, though. A new pair "
                         "usually needs a few days anyway."),
            ("Customer", "Fine. I'll wait while you do it."),
        ],
        [
            q("What does the optician think is causing the customer's headaches?",
              "Lenses that were made to the wrong prescription",
              "The customer's habit of wearing her old pair",
              "A frame that sits badly",
              "Arms that were tightened too much",
              "C", "detail",
              "Үйлчлүүлэгч шилийг буруу хийсэн болов уу гэж сэжиглэсэн ч оптикч «эргэлзэж байна», жорыг нь тулгаж "
              "шалгасан гээд, шалтгаан нь хүрээ таараагүйд байх гэсэн. Хүрээ гулсахаар шилний буруу хэсгээр хардаг.",
              "More likely it's the fit."),
            q("What can be inferred about the lenses?",
              "They were never compared with the customer's prescription before pickup.",
              "They will be re-examined only if the adjustment fails to help.",
              "They are identical to the old ones.",
              "They will be replaced free of charge.",
              "B", "inference",
              "Оптикч эхлээд хүрээг тааруулна, толгой өвдөх нь зогсохгүй бол эргэж ирээрэй, тэгвэл шилийг дахин "
              "шалгана гэсэн. Тэгэхээр шилийг шалгах нь зөвхөн тохируулга тус болоогүй тохиолдолд хийх дараагийн алхам.",
              "Then come back, and we'll test the lenses again."),
        ],
    ),
    announcement(
        "Listen to an announcement at a ferry terminal.",
        "M-AU",
        "Good morning, passengers. This is an announcement for everyone booked on the eight forty ferry to Garnet "
        "Island. Because of thick fog in the channel, the harbor master has stopped all sailings for the moment. We "
        "expect to leave at about ten fifteen, but only if visibility improves, so please stay close enough to hear any "
        "announcements. Now, about your tickets. Standard tickets remain valid for any sailing today or tomorrow, so "
        "you needn't do anything. Discount tickets bought online are normally fixed to one sailing. Today, we'll "
        "accept them on the next departure, but not on later ones. If you'd rather not travel at all, the ticket "
        "office will refund you in full until noon. The café upstairs is open while you wait.",
        [
            q("What is the main purpose of the announcement?",
              "To advertise the café on the upper floor",
              "To announce that all of today's sailings are canceled",
              "To report a weather delay and explain what it means for ticket holders",
              "To tell passengers how to buy discount tickets",
              "C", "purpose",
              "Зарлагч манангаас болж усан онгоц одоохондоо хөдлөхгүй гээд, энгийн болон хөнгөлөлттэй тасалбар ямар "
              "аялалд хүчинтэй, мөнгөө хэрхэн буцааж авахыг тайлбарласан. Аялал бүрмөсөн цуцлагдаагүй, арав арван "
              "тавд хөдлөх төлөвтэй.",
              "Because of thick fog in the channel, the harbor master has stopped all sailings for the moment."),
            q("What is true of passengers who hold discount tickets bought online?",
              "They may travel on any sailing they like today or tomorrow.",
              "They must exchange their tickets at the office before noon.",
              "They may board the next ferry, but not a later one.",
              "They cannot get their money back.",
              "C", "detail",
              "Онлайнаар авсан хөнгөлөлттэй тасалбарыг өнөөдөр зөвхөн дараагийн аялалд хүлээн авна, түүнээс хойших "
              "аялалд авахгүй. Өнөөдөр, маргааш аль ч аялалд хүчинтэй нь энгийн тасалбар.",
              "Today, we'll accept them on the next departure, but not on later ones."),
        ],
    ),
    announcement(
        "Listen to an announcement in a biology laboratory.",
        "F-UK",
        "One practical matter before we start. From next week, the sign-up sheet on the lab door is gone. You'll "
        "reserve the microscopes and the two centrifuges through the department website instead. Last month the "
        "paper sheet disappeared twice, and three groups turned up for the same machine. Online, you can book up to "
        "two hours at a time, and no more than three slots a week, so nobody can block the equipment. If you finish "
        "early, please release the rest of your time. One warning. The system opens only on Monday at eight, for "
        "that week alone, so don't try to reserve a month ahead. And if you aren't there fifteen minutes after your "
        "slot begins, it goes to whoever is next.",
        [
            q("What is the main purpose of the announcement?",
              "To complain that students have been wasting the lab's time",
              "To explain a new way of reserving laboratory equipment",
              "To announce new opening hours for the lab",
              "To teach students how to use a centrifuge",
              "B", "purpose",
              "Профессор ирэх долоо хоногоос хаалган дээрх цаасан бүртгэлийн оронд тоног төхөөрөмжийг тэнхимийн "
              "цахим хуудсаар захиална гээд, дүрмийг нь тайлбарласан. Даваа гарагийн найман цаг бол лаборатори биш, "
              "захиалга нээгдэх цаг.",
              "You'll reserve the microscopes and the two centrifuges through the department website instead."),
            q("What can be inferred about a student who arrives twenty minutes after a booked slot begins?",
              "The student is banned from booking for the rest of the week.",
              "The student may find the slot given away.",
              "The student may keep the last hour and forty minutes.",
              "The student's slot is moved to the following Monday.",
              "B", "inference",
              "Захиалсан цаг эхэлснээс хойш арван таван минутын дотор ирээгүй бол тэр цаг дараагийн хүнд шилжинэ. "
              "Хорин минут хоцорсон оюутан цагаа алдсан байж магадгүй; хориг, шилжүүлгийн тухай яриагүй.",
              "And if you aren't there fifteen minutes after your slot begins, it goes to whoever is next."),
        ],
    ),
    talk(
        "Geology", "How geysers erupt", "M-US",
        "How many of you have seen a geyser erupt, even on video? Quite a few. So let me ask a harder question. Why "
        "are they so rare? There are only about a thousand on the whole planet, and roughly half of them are in one "
        "place, Yellowstone. The reason is that a geyser needs three things at once. It needs heat, usually from "
        "magma not far below the surface. It needs a steady supply of water. And it needs the right plumbing, a "
        "system of narrow cracks in the rock that can hold pressure. That third one is the rare part. Here's how it "
        "works. Water seeps down and fills the cracks. At the bottom it's heated well past a hundred degrees "
        "Celsius. Now, you'd expect it to boil. It doesn't, because the weight of all the cooler water above keeps "
        "it under pressure, and under pressure, water needs a higher temperature to boil. So the heat just keeps "
        "building. Eventually a little water near the top bubbles over. That takes some weight off. The pressure "
        "below drops, and suddenly the deep water is far too hot for its new pressure. It flashes into steam, all at "
        "once, and steam takes up vastly more room than water. Everything above it is thrown out. That's your "
        "eruption. Then the cracks refill, and the cycle starts again. That's also why geysers are fragile, by the "
        "way. If minerals clog the cracks, or an earthquake shifts the plumbing, a geyser can change its timing or "
        "stop completely. Even Old Faithful isn't quite as punctual as its name suggests. Its intervals have grown "
        "longer over the past decades.",
        [
            q("What is the talk mainly about?",
              "Why Yellowstone has more hot springs than other regions",
              "How earthquakes have altered a famous geyser",
              "The conditions that produce a geyser",
              "How scientists measure heat under the ground",
              "C", "main_idea",
              "Илтгэгч гейзерт дулаан, ус, даралт барих ан цавын систем гурав зэрэг хэрэгтэй гээд, оргилолт хэрхэн "
              "явагддагийг алхам алхмаар тайлбарласан. Газар хөдлөлт, Йеллоустоун бол зөвхөн жишээ."),
            q("According to the professor, why does the deep water not boil at first?",
              "Minerals in it raise its boiling point.",
              "It has not yet been heated to a hundred degrees Celsius.",
              "The cracks are too narrow for bubbles.",
              "It is squeezed by the water lying above it.",
              "D", "detail",
              "Гүний ус зуун хэмээс хол давж халсан ч дээрх хүйтэн усны жин түүнийг даралтад барьдаг, даралттай үед ус "
              "илүү өндөр хэмд буцалдаг. Тэгэхээр хангалттай халаагүй гэсэн B буруу.",
              "because the weight of all the cooler water above keeps it under pressure"),
            q("Why does the professor mention Old Faithful at the end of the talk?",
              "To give an example of a geyser that has stopped",
              "To explain where most geysers are found",
              "To show that Yellowstone geysers are unusually regular",
              "To illustrate that even a famous geyser's behavior can shift over time",
              "D", "function",
              "Илтгэгч гейзер эмзэг, ан цав бөглөрөх юм уу шилжвэл хугацаа нь өөрчлөгддөг гэж хэлээд, Олд Фэйтфул "
              "хүртэл нэр шигээ цаг баримталдаггүй, завсар нь уртассан гэж жишээ болгосон. Тэр зогсоогүй тул A буруу.",
              "Even Old Faithful isn't quite as punctual as its name suggests."),
            q("What can be inferred about a region that has underground heat and plenty of water but no geysers?",
              "Its underground water is probably not hot enough to boil.",
              "Its rock probably cannot hold pressure.",
              "It probably receives too much rain.",
              "Its magma probably lies too close to the surface.",
              "B", "inference",
              "Гейзерт дулаан, ус, даралт барих ан цавын систем гурав хэрэгтэй бөгөөд гурав дахь нь ховор гэж илтгэгч "
              "хэлсэн. Дулаан, ус нь байгаа газарт гейзер байхгүй бол дутагдаж байгаа нь даралт барих чулуулгийн бүтэц.",
              "And it needs the right plumbing, a system of narrow cracks in the rock that can hold pressure. That "
              "third one is the rare part."),
        ],
    ),
    talk(
        "Business history", "The long road to the barcode", "F-AU",
        "Next time you buy groceries, listen for the beep at the checkout. That little sound took about twenty-five "
        "years to arrive. The idea goes back to the late nineteen forties. A graduate student named Bernard Silver "
        "heard that a supermarket chain wanted a way to record products automatically at the checkout. He told a "
        "friend, Joseph Woodland. The story goes that Woodland was sitting on a beach, thinking about Morse code, and he dragged his fingers through the "
        "sand. Dots and dashes, stretched downward, became thin lines and thick lines. The two friends patented the "
        "idea. And then, almost nothing happened. Why? Well, to read those lines you need a bright, narrow beam of "
        "light and a computer to make sense of the signal. In nineteen fifty, a suitable light source didn't exist, "
        "and computers filled whole rooms. The idea had to wait for the laser and the microchip. But technology "
        "wasn't the only obstacle. Think about it from a store's point of view. Scanners are expensive, and they're "
        "useless unless the packages carry codes. And why would a soup company pay to print codes if no store had a "
        "scanner? Each side was waiting for the other. What broke the deadlock was that the grocery industry finally "
        "agreed on one common code, in nineteen seventy-three. The following year, a pack of chewing gum became the "
        "first product scanned at a supermarket checkout, in Ohio. Now, shoppers noticed the shorter lines. Store "
        "owners noticed something else. For the first time, they knew exactly what had sold, and when. That "
        "information, not the faster checkout, turned out to be the real prize.",
        [
            q("What is the talk mainly about?",
              "How Morse code was adapted for use by supermarket and grocery chains",
              "How lasers changed the grocery business",
              "Why a simple invention took decades to come into everyday use",
              "Why scanners made checkout lines shorter",
              "C", "main_idea",
              "Илтгэгч зураасан кодын санаа 1940-өөд оны сүүлээр гарсан ч хорин таван жилийн дараа л хэрэглээнд орсон "
              "шалтгааныг, тухайлбал технологи болон дэлгүүр, үйлдвэрлэгч хоёр бие биеэ хүлээсэн явдлыг тайлбарласан."),
            q("According to the professor, why could the barcode not be used when it was first patented?",
              "Supermarkets had no interest in recording products.",
              "The tools needed to read it did not exist.",
              "Morse code was still protected by an earlier patent.",
              "The inventors could not agree on a single design.",
              "B", "detail",
              "Зураасыг уншихад тод, нарийн гэрлийн цацраг, дохиог боловсруулах компьютер хэрэгтэй. 1950 онд тохирох "
              "гэрлийн эх үүсвэр байгаагүй, компьютер бүхэл өрөө дүүрдэг байсан тул лазер, микрочипийг хүлээх болсон.",
              "In nineteen fifty, a suitable light source didn't exist, and computers filled whole rooms."),
            q("Why does the professor mention a soup company?",
              "To show why makers and stores each held back",
              "To name the first product that carried a printed code",
              "To explain why canned goods were difficult to scan",
              "To show who paid for scanners",
              "A", "function",
              "Дэлгүүр код хэвлэгдээгүй бол уншигч авахгүй, шөлний үйлдвэр уншигчгүй дэлгүүрийн төлөө код хэвлэхгүй. Хоёр "
              "тал бие биеэ хүлээж байсныг харуулах жишээ; анх уншуулсан бараа бол бохь.",
              "Each side was waiting for the other."),
            q("What does the professor imply was the most valuable result of the barcode?",
              "Shoppers spent less time in line.",
              "Packaging became cheaper to print.",
              "Grocery companies began to cooperate.",
              "Stores gained detailed knowledge of their own sales.",
              "D", "inference",
              "Худалдан авагчид дараалал богиноссоныг анзаарсан бол дэлгүүрийн эзэд юу, хэзээ зарагдсаныг анх удаа яг "
              "таг мэддэг болсон. Илтгэгч жинхэнэ шагнал нь хурдан касс биш, энэ мэдээлэл байсан гэж хэлсэн.",
              "That information, not the faster checkout, turned out to be the real prize."),
        ],
    ),
]

LOWER = [
    lcr("F-AU", "Are these your gloves?",
        "I love your new scarf.",
        "Oh, thanks! I was looking for those.",
        "Size seven, I think.",
        "It's a glove shop, on the corner of the next street.",
        "B", "Эмэгтэй олсон бээлийгээ үзүүлж, чинийх үү гэж асууж байна. B баярлалаа, хайж байсан юм гэж минийх "
             "гэдгээ хэлж байна. D бээлийний дэлгүүр хаана байгааг, C хэмжээг хэлсэн нь асуултын хариу биш."),
    lcr("M-UK", "How do you take your coffee?",
        "Usually at the café near the station.",
        "About three cups a day.",
        "I take the train to work.",
        "Black, no sugar.",
        "D", "«How do you take your coffee?» гэдэг нь кофегоо сүү, сахартай уудаг уу гэж асууж байгаа хэрэг. D хар, "
             "сахаргүй гэж хариулсан. A хаана уудаг, B өдөрт хэдийг уудаг гэдэг өөр асуултын хариу."),
    lcr("F-US", "The pool's closed on Mondays, isn't it?",
        "Monday is my favorite day.",
        "I closed it before I left.",
        "Only in the morning. It opens again at noon.",
        "The water is very cold today, isn't it?",
        "C", "Эмэгтэй бассейн даваа гарагт хаалттай биз дээ гэж лавлаж байна. C зөвхөн өглөө хаалттай, үдээс "
             "нээгддэг гэж засаж хэлсэн. Бусад нь «closed», «Monday» гэсэн үгийг давтсан төдий."),
    lcr("M-AU", "I can't get this jar open.",
        "The shop opens at nine tomorrow.",
        "I got it at the market.",
        "Here, let me try.",
        "Strawberry jam.",
        "C", "Эрэгтэй лонхны тагийг онгойлгож чадахгүй байна гэж байгаа нь тусламж хүссэн үг. C би оролдоод үзье "
             "гэж тусалж байна. A-д «open» нь дэлгүүр нээгдэх тухай, B лонхыг хаанаас авсныг хэлсэн."),
    lcr("F-UK", "When's your sister's wedding?",
        "The first weekend in June.",
        "In a garden by the lake, about an hour from here.",
        "She's wearing white.",
        "About eighty guests.",
        "A", "«When» гэж хурим хэзээ болохыг асууж байна. Зөвхөн A цаг хугацаа хэлсэн: зургаадугаар сарын эхний "
             "амралтын өдөр. B хаана, D хэдэн хүн ирэхийг хэлсэн."),
    lcr("M-US", "Could you pass me the salt?",
        "Here you go.",
        "I passed the test, I think.",
        "It's too salty for me.",
        "The pass costs ten dollars.",
        "A", "Эрэгтэй давс дамжуулж өгөөч гэж гуйж байна. A «май» гэж өгч байна. B-д «pass» нь шалгалтад тэнцэх, D-д "
             "тасалбар гэсэн өөр утгатай, C хоолны амтыг хэлсэн."),
    lcr("F-AU", "Why is the dog barking so much?",
        "He's three years old in June.",
        "A big brown one.",
        "I think he heard someone at the door.",
        "Twice a day, usually.",
        "C", "«Why» гэж нохой яагаад хуцаад байгааг асууж байна. Зөвхөн C шалтгаан хэлсэн: хаалганы дэргэд хүн "
             "ирснийг сонссон байх. A нас, B зүс, D хэр ойр ойрхон гэдгийг хэлсэн."),
    conversation(
        "Listen to a conversation between two friends.",
        {"Woman": "F-UK", "Man": "M-US"},
        [
            ("Woman", "Are you coming to the movie in the park tonight? It's free."),
            ("Man", "I'd like to. What time does it start?"),
            ("Woman", "When it gets dark, so about nine. But people arrive early to get a good spot. I'm going at "
                      "eight."),
            ("Man", "Eight is hard for me. I finish work at eight thirty."),
            ("Woman", "That's fine. I'll save you a place near the big tree. Just look for my red blanket."),
            ("Man", "Great. Should I bring anything? Chairs?"),
            ("Woman", "No chairs. They aren't allowed, because they block the screen. Bring a jacket, though. It "
                      "gets cold after ten."),
            ("Man", "All right. And I'll pick up some popcorn on the way."),
            ("Woman", "Perfect. See you there."),
        ],
        [
            q("Why will the woman go to the park at eight?",
              "Because the movie begins at that time",
              "Because she finishes work at eight thirty",
              "To find a good place to sit",
              "To buy popcorn",
              "C", "detail",
              "Кино харанхуй болоход, есөн цагийн орчим эхэлнэ. Харин хүмүүс сайн байр эзлэхийн тулд эрт ирдэг учраас "
              "эмэгтэй наймд очно. Найм хагаст ажлаа тардаг нь эрэгтэй.",
              "But people arrive early to get a good spot."),
            q("What does the woman tell the man to bring?",
              "A chair to sit on",
              "Something warm to wear later in the evening",
              "A red blanket",
              "Some popcorn for both of them to share",
              "B", "detail",
              "Эмэгтэй сандал авчрахыг хориглодог гээд, харин аравын дараа хүйтэрдэг тул хүрэм авчир гэж хэлсэн. Попкорн "
              "авах нь эрэгтэйн өөрийнх нь санаа, улаан хөнжил бол эмэгтэйнх.",
              "Bring a jacket, though. It gets cold after ten."),
        ],
    ),
    announcement(
        "Listen to an announcement in a dance studio.",
        "M-UK",
        "Welcome, everyone, to beginners' dance. Before we start, here are a few rules for this studio. First, no "
        "outdoor shoes on this floor. Dance in socks today, and next week bring soft shoes. Second, please be on "
        "time. We warm up for the first ten minutes, and if you miss the warm-up, you can hurt yourself. So if you "
        "come late, you will have to sit and watch that day. Third, water bottles are fine, but leave food outside. "
        "Finally, don't worry about mistakes. Everybody in this room is new.",
        [
            q("Why is the teacher speaking to the students?",
              "To explain the rules of a dance class",
              "To show the first dance steps to the new students",
              "To sell dance shoes",
              "To change the class time",
              "A", "purpose",
              "Багш хичээл эхлэхээс өмнө энэ студийн хэдэн дүрмийг хэлье гээд гутал, цаг баримтлах, хоол ундны тухай "
              "ярьсан. Бүжгийн алхам зааж эхлээгүй байна.",
              "Before we start, here are a few rules for this studio."),
            q("What happens to students who arrive late?",
              "They must warm up alone in the hall.",
              "They have to dance in their socks.",
              "They must leave food outside.",
              "They only watch that day.",
              "D", "detail",
              "Бие халаалтыг алгасвал бэртэж болзошгүй тул хоцорсон сурагч тэр өдөр сууж, харж байх ёстой. Оймстой "
              "бүжиглэх нь өнөөдөр бүх хүнд хамаатай дүрэм.",
              "So if you come late, you will have to sit and watch that day."),
        ],
    ),
    announcement(
        "Listen to an announcement at a school.",
        "F-US",
        "Good morning, students. This is Ms. Varga with news about our recycling competition. It starts on Monday and "
        "runs for two weeks. Each class will get a blue box for paper and a green box for plastic bottles. Every "
        "Friday, we will weigh the boxes. The class with the most kilograms wins a pizza lunch. But be careful. If "
        "we find trash in a box, for example food, that class loses points. So please put only clean paper and "
        "empty bottles in the boxes. Good luck to every class.",
        [
            q("What is the announcement mainly about?",
              "A new lunch menu that starts on Monday",
              "A cleaning day for the whole school",
              "A box for lost things",
              "A contest between classes",
              "D", "main_idea",
              "Зарлагч ангиудын хооронд хоёр долоо хоног үргэлжлэх дахин боловсруулах уралдааны тухай мэдээлсэн. Пицца "
              "бол шинэ цэс биш, ялсан ангийн шагнал."),
            q("How can a class lose points?",
              "By collecting too little paper",
              "By putting the wrong things in a recycling box",
              "By weighing the boxes on Monday",
              "By forgetting the green box",
              "B", "detail",
              "Хайрцагнаас хог, жишээ нь хоол олдвол тэр анги оноо хасуулна. Тиймээс зөвхөн цэвэр цаас, хоосон сав "
              "хийх ёстой.",
              "If we find trash in a box, for example food, that class loses points."),
        ],
    ),
    announcement(
        "Listen to an announcement at a cinema.",
        "M-AU",
        "Ladies and gentlemen, may I have your attention, please. The seven o'clock showing of Mountain Summer in "
        "screen three will start late. There is a problem with the sound, and our technician is fixing it now. We "
        "hope to begin at seven twenty. You can wait in your seats or in the lobby. To say sorry, we are giving "
        "everyone in screen three a free small drink. Just show your ticket at the snack bar. If you cannot stay, we "
        "will change your ticket to tomorrow night. Thank you for waiting.",
        [
            q("What is the main purpose of the announcement?",
              "To ask people to move to another screen",
              "To announce a new film for tomorrow night",
              "To explain a delay",
              "To advertise the snack bar",
              "C", "purpose",
              "Дууны төхөөрөмжийн гэмтлээс болж долоон цагийн үзвэр хоцорч, долоо хорьд эхлэх төлөвтэй гэж мэдэгдсэн. "
              "Үнэгүй ундаа бол уучлал гуйсан бэлэг, зар сурталчилгаа биш.",
              "The seven o'clock showing of Mountain Summer in screen three will start late."),
            q("What can people do if they are unable to wait?",
              "Get their money back at the snack bar counter",
              "Come to see the film the next evening",
              "Watch a different film in screen three tonight",
              "Ask for a seat nearer the screen",
              "B", "detail",
              "Үлдэж чадахгүй хүмүүсийн тасалбарыг маргааш оройн үзвэрт сольж өгнө. Мөнгө буцаах, суудал солих тухай яриагүй.",
              "If you cannot stay, we will change your ticket to tomorrow night."),
        ],
    ),
]

UPPER = [
    lcr("M-UK", "I suppose the caterers did what they could, given that nobody told them about the extra forty "
                "guests.",
        "I suppose I could give them a lift home.",
        "They told me the extra one costs forty dollars.",
        "True, though running out of plates by eight was hard to forgive.",
        "Forty is what I guessed, give or take.",
        "C", "Эрэгтэй хоол үйлчилгээнийхнийг өмөөрч, дөчин нэмэлт зочны тухай тэдэнд хэн ч хэлээгүй гэж "
             "байна. C зөвшөөрөх зуураа шүүмжээ нэмж байна: найман "
             "цагт таваг дууссаныг уучлахад хэцүү. B, D нь «forty», «told» гэсэн үгийг давтсан төдий."),
    lcr("F-US", "You might want to run those figures past accounting before the dean sees them, just to be on the "
                "safe side.",
        "The safe is on that side of the dean's office.",
        "She ran past the accounting office this morning.",
        "I'd count on four, to be safe.",
        "Good thinking. I'll send them over today.",
        "D", "«You might want to ...» нь зөөлөн зөвлөгөө, «run something past someone» нь шалгуулах гэсэн үг: тоонуудыг "
             "деканд үзүүлэхээс өмнө санхүүгийн албаар хянуулаарай. D зөвлөгөөг хүлээн авч байна. A «safe»-ийг "
             "сейф гэж, B «ran past»-ыг хажуугаар гүйх гэж ойлгосон."),
    lcr("M-AU", "Not to put too fine a point on it, but this is the third time the minutes have gone out with my name "
                "misspelled.",
        "I'm so sorry. I'll correct them and resend them right away.",
        "It's a fine point, roughly three minutes into the second half.",
        "I timed it at three minutes exactly.",
        "My name is on the door.",
        "A", "«Not to put too fine a point on it» гэдэг нь шулуухан хэлэхэд гэсэн үг; эрэгтэй хурлын тэмдэглэлд "
             "(«minutes») нэрийг нь гурав дахь удаагаа буруу бичсэнд гомдоллож байна. A уучлалт гуйж, засаж дахин "
             "илгээнэ гэж байна. B «minutes»-ийг минут гэж ойлгосон."),
    conversation(
        "Listen to a conversation between a student editor and the faculty adviser of a campus newspaper.",
        {"Editor": "F-AU", "Adviser": "M-UK"},
        [
            ("Editor", "Dr. Whitlock, you asked to see me about Friday's issue? I assume it's the cafeteria piece."),
            ("Adviser", "It is. First, I think it's a story worth telling. Students do pay more here than at the two "
                        "colleges down the road, and your reporter's price table shows it clearly."),
            ("Editor", "Thank you. We spent a week checking those numbers."),
            ("Adviser", "I could tell. Which is why the headline surprised me. It says the cafeteria robs students. "
                        "That's quite a claim."),
            ("Editor", "Well, it gets attention."),
            ("Adviser", "Oh, it certainly does that. I just wonder whether it gets the kind you want. Did anyone ask "
                        "the dining manager why the prices went up?"),
            ("Editor", "We emailed her on Wednesday. She hadn't answered by our deadline."),
            ("Adviser", "One email, two days before printing. Hmm. If I were her, I might feel I hadn't really been "
                        "asked."),
            ("Editor", "So you want us to hold the story."),
            ("Adviser", "I didn't say that, and it isn't my decision. It's your paper. But a week's delay would cost "
                        "you very little, and her answer, whatever it is, would make the piece harder to dismiss."),
            ("Editor", "I'll talk to the reporter. Maybe we run the price table now and the full story next week."),
        ],
        [
            q("What is the adviser's opinion of the article?",
              "It should not be published, because its numbers are unreliable.",
              "It is excellent and should appear on Friday exactly as written.",
              "It is unfair to the two colleges it compares prices with.",
              "Its facts are sound, but it is not yet fair.",
              "D", "attitude",
              "Зөвлөх энэ түүхийг бичих үнэ цэнтэй, үнийн хүснэгт нь тодорхой гэж магтсан. Гэхдээ гарчиг хэтэрсэн, "
              "гуанзны менежерээс хариу аваагүй гэдгийг зөөлөн шүүмжилсэн тул баримт нь зөв ч шударга байдал дутуу "
              "гэж үзэж байна.",
              "Students do pay more here than at the two colleges down the road, and your reporter's price table "
              "shows it clearly."),
            q("What does the adviser imply when he says, \"One email, two days before printing\"?",
              "The newspaper made too little effort to get the manager's side.",
              "The manager was wrong to ignore a message from student journalists.",
              "The reporter worked quickly.",
              "Email is an unreliable way to reach staff.",
              "A", "inference",
              "Зөвлөх менежерийн оронд байсан бол надаас жинхэнэ утгаар асуугаагүй гэж бодох байсан гэсэн. Өөрөөр "
              "хэлбэл хэвлэхээс хоёр хоногийн өмнө ганц имэйл илгээх нь нөгөө талын тайлбарыг авах хангалттай оролдлого "
              "биш.",
              "If I were her, I might feel I hadn't really been asked."),
        ],
    ),
    announcement(
        "Listen to an announcement in a history class.",
        "F-US",
        "May I have your attention for a moment. I'm the undergraduate coordinator for the history department, and "
        "I'm visiting every third-year class this week. From next semester, the rules for independent study are "
        "changing. Until now, you simply needed a professor's signature. In practice, some projects were approved in "
        "a hallway conversation and never had a clear plan. So, from January, you'll submit a two-page proposal with "
        "a reading list and a schedule of meetings, and a small committee will approve it, not just your "
        "supervisor. Proposals are due by the end of the tenth week of the previous semester. There's also a limit "
        "now. Independent study can count for six credits toward the major at most. Anything you've already "
        "completed is unaffected, though it does count toward the six. Forms are on the department website.",
        [
            q("What is the main purpose of the announcement?",
              "To encourage third-year students to begin an independent study project",
              "To explain why some professors refuse to supervise independent work",
              "To outline stricter requirements for self-directed projects",
              "To introduce the members of a new committee",
              "C", "purpose",
              "Зарлагч ирэх улирлаас бие даасан судалгааны дүрэм өөрчлөгдөнө гээд, хоёр хуудас төсөл бичих, хороогоор "
              "батлуулах, зургаан кредитийн хязгаар зэрэг шинэ, чанга шаардлагыг танилцуулсан.",
              "From next semester, the rules for independent study are changing."),
            q("What can be inferred about a student who has already completed four credits of independent study?",
              "The student can still earn six more credits.",
              "Those credits will be removed from the student's record.",
              "The student must now write a proposal for them.",
              "Only two more such credits will count toward the student's major.",
              "D", "inference",
              "Өмнө нь дууссан кредит хүчинтэй хэвээр боловч зургаан кредитийн хязгаарт тооцогдоно. Тэгэхээр дөрвөн "
              "кредиттэй оюутанд мэргэжлийн хөтөлбөртөө тооцуулах ердөө хоёр кредит үлдэнэ.",
              "Anything you've already completed is unaffected, though it does count toward the six."),
        ],
    ),
    talk(
        "Psychology", "The marshmallow test, reconsidered", "M-AU",
        "You've probably heard of the marshmallow test. A child of about four sits alone at a table with one "
        "marshmallow. The researcher says, you can eat it now, but if you wait until I come back, you'll get two. "
        "Then the researcher leaves for up to fifteen minutes. Some children eat the treat at once. Others cover "
        "their eyes, sing, or sit on their hands, and manage to wait. These experiments were run by Walter Mischel "
        "at Stanford, beginning in the nineteen sixties. But what made them famous came later. When his team "
        "followed up some of the children as teenagers, those who had waited longer tended to do better on college "
        "entrance exams and to cope better with stress. The message that reached the public was simple. "
        "Self-control at four predicts success in life, so teach children willpower. Now, I want you to be "
        "suspicious of simple messages. Who were those children? Mostly the sons and daughters of professors and "
        "graduate students at one university, and the follow-up included fewer than a hundred of them. In twenty "
        "eighteen, another team repeated the analysis with about nine hundred children from far more varied "
        "families. The link between waiting and later achievement was still there, but it was roughly half the "
        "size. And once the researchers took account of family income and the child's early abilities, most of it "
        "disappeared. There's a second problem. Is waiting always the smart choice? In one study, an adult first "
        "promised children better art supplies and then failed to bring them. Those children waited only about "
        "three minutes for the second marshmallow. Children whose adult had kept the promise waited four times as "
        "long. So eating the marshmallow may not show weak willpower at all. It may show a sensible judgment about "
        "whether adults can be trusted.",
        [
            q("What is the talk mainly about?",
              "How researchers designed an experiment that young children would find tempting",
              "Why willpower should be taught at school",
              "How family income shapes exam results",
              "Why a famous finding about self-control deserves a more careful reading",
              "D", "main_idea",
              "Илтгэгч алдартай туршилтыг танилцуулаад, «энгийн дүгнэлтэд сэжигтэй ханд» гэж сануулж, түүврийн "
              "хязгаарлагдмал байдал, 2018 оны давтан судалгаа, итгэлцлийн туршилтаар анхны дүгнэлтийг эргэн харсан."),
            q("Why does the professor point out who the children in the original study were?",
              "To question how widely the results apply",
              "To show that the children were unusually intelligent",
              "To explain how the team located them years later",
              "To praise the care with which they were selected",
              "A", "function",
              "Хүүхдүүд голдуу нэг их сургуулийн профессор, ахисан түвшний оюутнуудын хүүхдүүд, дагаж судалсан нь зуу хүрэхгүй "
              "байсан. Ийм явцуу түүврээс гарсан дүгнэлтийг бүх хүүхдэд хамааруулж болох эсэхэд эргэлзэх үндэс болгож "
              "дурдсан.",
              "Mostly the sons and daughters of professors and graduate students at one university, and the "
              "follow-up included fewer than a hundred of them."),
            q("What did the study published in 2018 find?",
              "Children from wealthier families waited for a shorter time.",
              "The connection with later achievement was weaker and largely explained by background.",
              "Waiting had no connection at all with later school results.",
              "The original experiments had never actually been carried out.",
              "B", "detail",
              "Есөн зуу орчим хүүхэдтэй давтан шинжилгээнд хүлээх чадвар, хожмын амжилтын холбоо хэвээр байсан ч "
              "хоёр дахин сул гарсан бөгөөд гэр бүлийн орлого, хүүхдийн эрт үеийн чадварыг тооцоход ихэнх нь алга "
              "болсон. Огт холбоогүй гэсэн C хэтрүүлэг.",
              "And once the researchers took account of family income and the child's early abilities, most of it "
              "disappeared."),
            q("What does the professor imply about a child who eats the marshmallow immediately?",
              "The child is likely to struggle with stress as a teenager.",
              "The child may have good reason to doubt the promise.",
              "The child probably comes from a family of professors.",
              "The child lacks willpower.",
              "B", "inference",
              "Амласан зүйлээ авчраагүй насанд хүрэгчтэй таарсан хүүхдүүд ердөө гурван минут орчим хүлээсэн. Тиймээс "
              "шууд идэх нь сул хүсэл зоригийн шинж биш, насанд хүрэгчдэд итгэж болох эсэх талаарх ухаалаг дүгнэлт "
              "байж магадгүй гэж илтгэгч хэлсэн.",
              "It may show a sensible judgment about whether adults can be trusted."),
        ],
    ),
    talk(
        "Biology", "How starling flocks move without a leader", "F-UK",
        "If you've ever watched starlings at dusk, you'll know the sight. Thousands of birds, sometimes hundreds of "
        "thousands, turning in the sky like a single creature. The obvious question is, who's in charge? For a long "
        "time, people assumed there had to be a leader that the others followed. One bird-watcher in the early "
        "twentieth century was so puzzled that he seriously proposed the birds were sharing thoughts. The real "
        "answer is stranger, I think. Nobody's in charge. In the nineteen eighties, a computer programmer showed "
        "that flocking on a screen needs just three rules. Don't crowd your neighbors. Head the same way they're "
        "heading. And don't drift off alone. No leader, no plan, and yet the simulated flock moved convincingly. But "
        "a simulation only shows what could work. What do real birds do? Here the story gets better. In Rome, "
        "physicists filmed flocks from several cameras at once and rebuilt the position of every bird in three "
        "dimensions. Everyone had assumed that a bird responds to all the birds within a certain distance. It "
        "doesn't. Each starling keeps track of a fixed number of neighbors, six or seven, whether they're near or "
        "far apart. Why would that matter? Think about a falcon diving in. The flock stretches and thins. If birds "
        "only watched a fixed distance, a thinned-out flock would simply fall apart. Counting neighbors keeps it "
        "together at any density. And because every bird reacts to its nearest few, a turn begun at one edge sweeps "
        "across the whole flock like a wave, in a fraction of a second. I'd add one caution. Six or seven is an "
        "average from one species in one city, so I wouldn't treat it as a law for all birds. Still, the principle "
        "holds. Order here doesn't come from the top. It emerges from the bottom.",
        [
            q("What is the talk mainly about?",
              "Why computer models of bird flight proved to be misleading",
              "How falcons choose their prey from a large flock of starlings",
              "How order arises in a flock without a leader",
              "How physicists film fast-moving animals in three dimensions",
              "C", "main_idea",
              "Илтгэгч «хэн удирддаг вэ» гэсэн асуултад хэн ч биш гэж хариулаад, шувуу бүр ойрын хэдэн хөршөө дагах "
              "энгийн дүрмээс сүргийн эмх цэгц доороос үүсдэгийг тайлбарласан. Шонхор, зураг авалт бол туслах жишээ."),
            q("Why does the professor mention the bird-watcher who thought that the birds were sharing thoughts?",
              "To show how hard the behavior once was to explain",
              "To credit the person who first counted a flock's members",
              "To make fun of amateur science",
              "To introduce the theory that the Rome study later confirmed",
              "A", "function",
              "Тэр ажиглагч сүргийн хөдөлгөөнд маш их гайхсандаа шувууд бодлоо дамжуулдаг гэж нухацтай санал болгосон. "
              "Энэ нь удирдагчгүй хөдөлгөөнийг тайлбарлах ямар хэцүү байсныг харуулах жишээ; Ромын судалгаа үүнийг "
              "батлаагүй.",
              "was so puzzled that he seriously proposed the birds were sharing thoughts"),
            q("What did the researchers in Rome discover?",
              "Each bird reacts to every other bird inside a fixed distance around it.",
              "Each bird attends to a set number of neighbors, whatever the spacing.",
              "Each flock follows a few experienced birds.",
              "Each bird obeys exactly three rules.",
              "B", "detail",
              "Бүгд шувуу тодорхой зайн доторх бүх шувуунд хариу үйлдэл үзүүлдэг гэж таамаглаж байсан ч тийм биш "
              "байжээ. Шувуу бүр ойр хол байхаас үл хамааран зургаа, долоон хөршөө л ажигладаг. A бол няцаагдсан "
              "таамаглал.",
              "Each starling keeps track of a fixed number of neighbors, six or seven, whether they're near or far "
              "apart."),
            q("What is the professor's attitude toward the figure of six or seven neighbors?",
              "She believes it is a universal rule of animal groups.",
              "She accepts it for these birds but is wary of applying it more broadly.",
              "She suspects that the cameras miscounted the birds.",
              "She considers it far too low to be true.",
              "B", "attitude",
              "Илтгэгч нэг анхааруулга нэмсэн: энэ тоо нэг хотод, нэг зүйлийн шувуунаас гарсан дундаж тул бүх шувууны "
              "хууль гэж үзэхгүй. Гэхдээ зарчим нь хүчинтэй гэсэн тул тоог үгүйсгээгүй.",
              "Six or seven is an average from one species in one city, so I wouldn't treat it as a law for all "
              "birds."),
        ],
    ),
]

TEST = {
    "number": 2,
    "summary": "Гейзер хэрхэн оргилдог, зураасан кодын түүх, зефирийн туршилт, тодол шувууны сүрэг",
    "router": ROUTER,
    "lower": LOWER,
    "upper": UPPER,
}
