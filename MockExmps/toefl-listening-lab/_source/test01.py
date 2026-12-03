"""TOEFL Listening Lab test 01."""

from parts import announcement, conversation, lcr, q, talk

ROUTER = [
    lcr("F-US", "How long is the ferry ride to the island?",
        "It leaves from the pier behind the market.",
        "Just under an hour.",
        "Twelve dollars for a return ticket.",
        "I went there with my cousins last spring.",
        "B", "«How long» гэж усан онгоцоор хэр удаан явдгийг асууж байна. Зөвхөн B хугацаа хэлсэн: цаг хүрэхгүй. "
             "A нь хаанаас хөдөлдөг, C нь үнэ, D нь хэзээ явсан гэдэг өөр асуултын хариу."),
    lcr("M-UK", "So, what was the pottery workshop like?",
        "It's in the studio behind the art museum.",
        "Messy, but I'd happily go again.",
        "I'd like the blue one, please.",
        "From ten until noon.",
        "B", "«What was ... like?» гэдэг нь ваар урлах хичээл ямар байсныг асууж байна. Зөвхөн B сэтгэгдлээ хэлсэн: "
             "бохир заваан ч дахин очмоор. A хаана, D хэдээс хэд хүртэл гэдгийг хэлсэн, C-д «like» нь авмаар байна "
             "гэсэн өөр утгатай."),
    lcr("F-AU", "Excuse me, where can I get my parking ticket stamped?",
        "At the front desk, by the exit.",
        "It costs about four dollars an hour.",
        "You'll need a stamp for that letter.",
        "I parked there on Monday.",
        "A", "Зогсоолын тасалбар дээрээ хаана тамга даруулахыг асууж байна. A газрыг нь зааж байна. B үнэ, D хэзээ "
             "гэдгийг хэлсэн, C-д «stamp» нь шуудангийн марк гэсэн өөр утгаар орсон."),
    lcr("M-US", "I'm snowed under with assignments this week, so the movie's out.",
        "That's fine. It's showing next week too.",
        "The assignment is out on the desk.",
        "I heard it might snow on Friday.",
        "Let's meet outside the theater at seven, then.",
        "A", "«Snowed under» гэдэг нь ажилд дарагдсан гэсэн хэлц, «the movie's out» нь кино үзэж чадахгүй гэсэн үг. "
             "A үүнийг ойлгоод дараа долоо хоногт үзье гэж байна. C хэлцийг шууд утгаар нь авсан, D бол эсрэгээр "
             "нь ойлгосон хариу."),
    lcr("F-UK", "You haven't seen my calculator lying around, have you?",
        "I'm lying down because I'm so tired.",
        "Isn't that it under your notebook?",
        "I calculate it'll take about an hour.",
        "I've seen that film three times already.",
        "B", "Эмэгтэй тооны машинаа хайж байгаа бөгөөд харсан эсэхийг асууж байна. B асуултаар хариулж, хаана "
             "байгааг нь зааж байна. A, C нь «lying», «calculate» гэсэн төстэй үгээр төөрөгдүүлнэ."),
    lcr("M-AU", "I don't suppose you've got a stapler I could borrow for a second.",
        "Mine's out of staples, I'm afraid.",
        "I borrowed it from the library for a week.",
        "I suppose it's quite old.",
        "There's a second one in June, I think.",
        "A", "«I don't suppose you've got ...» гэдэг нь үдэгч түр зээлүүлээч гэсэн эелдэг, шууд бус хүсэлт. "
             "A «үгүй» гэж хэлэлгүй, минийх үдээсгүй болсон гэж татгалзаж байна. D-д «second» нь хоёр дахь гэсэн "
             "өөр утгатай."),
    lcr("F-US", "Apparently the essay's due this Friday now, not next.",
        "It's due to the heavy traffic.",
        "He moved to a new office on Friday, actually.",
        "Then I'd better start writing tonight.",
        "I'd rather go next Friday instead.",
        "C", "Эссэг ирэх баасан гарагт биш, энэ баасан гарагт хураахаар болсон гэсэн мэдээ. Зөв хариу нь үүнд хариу "
             "үйлдэл үзүүлсэн C: өнөө оройноос бичиж эхэлье. A-д «due to» нь «-аас болж» гэсэн өөр утгатай."),
    lcr("M-UK", "Have you thought about getting a second opinion on that quote from the garage?",
        "It's a quote from a famous poem.",
        "I thought the garage was closed today.",
        "Second floor, next to the elevators.",
        "I did, and the other place wanted even more.",
        "D", "Энд «quote» нь засварын үнийн санал, «a second opinion» нь өөр газраас дахин асуух гэсэн үг; эрэгтэй "
             "тэгж үзэхийг зөвлөж байна. D асуусан ч нөгөө газар нь бүр үнэтэй байсан гэж хариулж байна. A «quote»-ыг "
             "ишлэл гэж, C «second»-ыг давхар гэж ойлгосон."),
    lcr("F-AU", "Wasn't the study group supposed to meet in the library today?",
        "I met them at a concert last year.",
        "I borrowed three books from there only last week.",
        "I suppose it's quite a large group this semester.",
        "Check your messages. They moved it to the lounge.",
        "D", "Эмэгтэй бүлэг номын санд уулзах ёстой байсан биз дээ гэж гайхаж байна. D «тийм/үгүй» гэлгүй, газар нь "
             "өөрчлөгдсөнийг хэлж байна. Бусад нь «library», «group», «meet» гэсэн үгийг давтсан ч асуултад "
             "хариулаагүй."),
    lcr("M-US", "Any chance you could look over my slides before the meeting at three?",
        "I looked everywhere for them this morning, even under the desk.",
        "There's a good chance of rain later.",
        "I'm in a seminar until then, but Luis might be free.",
        "They slide open if you push the handle.",
        "C", "«Look over» гэдэг нь хянаж үзэх гэсэн үг; эрэгтэй слайдаа үзээд өгөөч гэж гуйж байна. C шууд «үгүй» "
             "гэхгүй ч семинартай гэж татгалзаад, өөр хүнийг санал болгож байна. A-д «look for» нь хайх, B-д "
             "«chance» нь магадлал гэсэн өөр утгатай."),
    lcr("F-UK", "This new registration website is driving me up the wall.",
        "Which part are you stuck on?",
        "The wall was painted only last week.",
        "I'd rather drive than take the bus there.",
        "I registered my car back in June.",
        "A", "«Driving me up the wall» гэдэг нь уур хүргэж, залхааж байна гэсэн хэлц. A туслахын тулд яг хаана нь "
             "гацсаныг асууж байна. C, B нь «drive», «wall» гэсэн үгийг шууд утгаар нь авсан хариу."),
    lcr("M-AU", "Would you mind if I dropped the form off after lunch instead?",
        "I don't mind what we have for lunch.",
        "As long as it's here by two.",
        "It dropped off the desk, not the shelf.",
        "I filled it in yesterday instead of today.",
        "B", "Эрэгтэй маягтаа үдийн хоолны дараа авчирч болох уу гэж зөвшөөрөл асууж байна. B «болно» гэж шууд "
             "хэлэлгүй, хоёр цагаас өмнө ирвэл болно гэсэн нөхцөлтэйгөөр зөвшөөрч байна. A, C нь «mind», «drop "
             "off» гэсэн үгийг өөр утгаар давтсан."),
    conversation(
        "Listen to a conversation between a student and a technician at a computer help desk.",
        {"Student": "F-UK", "Technician": "M-US"},
        [
            ("Student", "Hi. I've got an online economics test tomorrow at nine, and the exam program crashes on my "
                        "laptop the moment I open it."),
            ("Technician", "That's the secure browser, right? How old is the system on your laptop?"),
            ("Student", "Um, whatever it came with three years ago. I've never updated it."),
            ("Technician", "There's your problem. The exam program needs a newer system. I could update it for you, "
                           "but that takes about four hours, and we shut at five."),
            ("Student", "It's already half past two. So that's cutting it fine."),
            ("Technician", "Too fine. Honestly, I'd rather lend you one of our laptops. They're already set up for "
                           "exams. You'd sign it out today and bring it back by noon on Friday."),
            ("Student", "Oh, that'd be a relief. Do I need to pay a deposit?"),
            ("Technician", "No, I just need your student card. Actually, wait. Our loan laptops only work on the "
                           "campus network, so you'd have to take the test somewhere on campus, not at home."),
            ("Student", "That's no problem. I'll book a study room in the library."),
        ],
        [
            q("Why does the exam program fail on the student's laptop?",
              "Its system software has not been kept current.",
              "The laptop cannot connect to the campus network.",
              "The secure browser was set up for a different exam.",
              "The laptop is too slow after three years.",
              "A", "detail",
              "Оюутан гурван жилийн өмнөх системээ огт шинэчлээгүй гэхэд техникч «асуудал чинь энэ байна», программд "
              "шинэ систем хэрэгтэй гэсэн. Кампусын сүлжээний тухай яриа зөвхөн зээлийн зөөврийн компьютерт "
              "хамаатай.",
              "The exam program needs a newer system."),
            q("What will the student probably do tomorrow morning?",
              "Return the loan laptop before the test begins at nine",
              "Wait at the help desk while her own laptop is updated",
              "Take the test at home on one of the desk's laptops",
              "Take the test on a borrowed computer in a campus building",
              "D", "prediction",
              "Шинэчлэхэд дөрвөн цаг орох тул техникч зээлийн компьютер санал болгосон; тэр нь зөвхөн кампусын сүлжээнд "
              "ажилладаг учраас оюутан номын сангийн өрөө захиална гэсэн. Гэртээ өгөх боломжгүй, харин буцааж өгөх "
              "хугацаа нь баасан гараг.",
              "so you'd have to take the test somewhere on campus, not at home"),
        ],
    ),
    conversation(
        "Listen to a conversation between two students.",
        {"Man": "M-UK", "Woman": "F-AU"},
        [
            ("Man", "Did you see the message? Kofi dropped the course, so it's just the two of us presenting on "
                    "Thursday."),
            ("Woman", "I did. And he was doing the whole middle section, the survey results."),
            ("Man", "Right. I suppose we could just split his slides down the middle."),
            ("Woman", "Hmm, I'm not sure. You already have the introduction and the background, and that's nearly ten "
                      "minutes. If you take half the results too, I'll hardly say a word."),
            ("Man", "Fair point. So you take all the results, and I keep what I have?"),
            ("Woman", "Well, then I'd have the results and the conclusion, which is too much the other way. How about "
                      "this. I take the results, and you take the conclusion off my hands."),
            ("Man", "I could do that. The conclusion's only two slides. But I haven't even looked at Kofi's charts."),
            ("Woman", "Neither have I. He did send the file, though. Let's go through it together tonight before we "
                      "change anything else."),
            ("Man", "Fine by me. Seven, in the library?"),
            ("Woman", "Seven works."),
        ],
        [
            q("How do the speakers finally decide to divide the presentation?",
              "Each of them will present half of the survey results.",
              "The woman will cover the results, and the man takes over the ending.",
              "The woman will keep the conclusion and add the results to it.",
              "The man will hand over the background and present the results.",
              "B", "detail",
              "Эхлээд слайдыг хоёр хуваах, дараа нь эмэгтэй бүх үр дүнг авах санал гарсан ч хоёулаа тохироогүй. Эцэст "
              "нь эмэгтэй үр дүнг авч, дүгнэлтээ эрэгтэйд шилжүүлэхээр болсон.",
              "I take the results, and you take the conclusion off my hands."),
            q("What does the woman imply when she says, \"I'll hardly say a word\"?",
              "She gets nervous whenever she has to speak to a whole class.",
              "The man's plan would leave her with too small a share.",
              "She has not yet prepared her part of the talk.",
              "The presentation is too long for only two speakers to give.",
              "B", "inference",
              "Эрэгтэй оршил, суурь мэдээллийг аль хэдийн авсан, дээр нь үр дүнгийн хагасыг авбал эмэгтэйд бараг юм "
              "үлдэхгүй. Тэгэхээр тэр хуваарилалт тэнцвэргүй гэж хэлж байгаа болохоос ярихаас айж байгаа юм биш.",
              "If you take half the results too, I'll hardly say a word."),
        ],
    ),
    conversation(
        "Listen to a conversation between a student and a professor.",
        {"Student": "M-US", "Professor": "F-UK"},
        [
            ("Student", "Professor Adeyemi, do you have a minute? It's about my essay on the cotton mills. You wrote, "
                        "descriptive, not analytical, at the top, and honestly I'm not sure what that means."),
            ("Professor", "Of course. Tell me, what does your essay do in the first three pages?"),
            ("Student", "It explains how the mills worked. The machines, the hours, who the workers were."),
            ("Professor", "And it does that accurately. You clearly did the reading. But the question asked why the "
                          "mills changed family life. You tell me what happened. You rarely tell me why it "
                          "mattered."),
            ("Student", "So I should cut the details?"),
            ("Professor", "No, keep them, but make them work for you. Take your paragraph on children's wages. Right "
                          "now it's a list of figures. Ask yourself, what do those figures show about who had power "
                          "at home?"),
            ("Student", "I see. So each fact needs a so what."),
            ("Professor", "That's it exactly. Rewrite just that one paragraph and bring it on Wednesday. If it's on "
                          "the right track, you can revise the rest for a new grade."),
        ],
        [
            q("What is the professor's main criticism of the essay?",
              "It spends too many pages on children's wages.",
              "It gets several facts about the mills wrong.",
              "It presents information without saying what the information means.",
              "It shows that he skipped part of the reading.",
              "C", "detail",
              "Профессор эссэг үнэн зөв, уншсан нь илт гэж магтсан ч «юу болсныг хэлдэг, яагаад чухал байсныг бараг "
              "хэлдэггүй» гэсэн. Тэгэхээр алдаа нь баримтад биш, тайлбар дутсанд байна; дэлгэрэнгүйг хасах ч "
              "шаардлагагүй гэсэн.",
              "You tell me what happened. You rarely tell me why it mattered."),
            q("What will the student probably do before Wednesday?",
              "Take the wage figures out of his essay",
              "Revise the entire essay to earn a new grade",
              "Read more about family life in mill towns",
              "Rework one paragraph",
              "D", "prediction",
              "Профессор зөвхөн нэг догол мөрийг дахин бичээд лхагва гарагт авчрахыг хүссэн. Бүх эссэг засах нь тэр "
              "догол мөр зөв чиглэлд орсны дараах алхам тул B эрт байна.",
              "Rewrite just that one paragraph and bring it on Wednesday."),
        ],
    ),
    conversation(
        "Listen to a conversation in a framing shop.",
        {"Customer": "F-US", "Assistant": "M-AU"},
        [
            ("Customer", "Hi. I'd like to get this concert poster framed. It's a present for my brother, and his "
                         "birthday's on Sunday."),
            ("Assistant", "Nice poster. Custom framing normally takes ten days, I'm afraid, because we order the "
                          "glass cut to size."),
            ("Customer", "Ten days? Oh. That won't work at all."),
            ("Assistant", "Well, hold on. Let me measure it. Sixteen by twenty. That's a standard size, so one of "
                          "our ready-made frames would fit. You could take it home today."),
            ("Customer", "How much are those?"),
            ("Assistant", "The black wooden one is forty-five dollars. There's a metal one for thirty, but to be "
                          "honest, it looks cheap next to a poster like this."),
            ("Customer", "Hmm. Forty-five is a bit more than I planned. Would the custom frame have been cheaper?"),
            ("Assistant", "Quite the opposite. You'd be looking at ninety or so."),
            ("Customer", "Then the wooden one sounds like a bargain. Can you put the poster in for me?"),
            ("Assistant", "Sure. Give me twenty minutes. There's a coffee place next door if you'd like to wait "
                          "there."),
        ],
        [
            q("Why is the customer able to take a framed poster home today?",
              "The shop keeps cut glass ready for urgent orders.",
              "The assistant agreed to finish a custom frame in twenty minutes.",
              "Her poster is the same size as a frame the shop already has.",
              "She chose the metal frame, which needs no glass.",
              "C", "detail",
              "Захиалгат жааз арав хоног болдог ч зурагт хуудас нь стандарт хэмжээтэй байсан тул бэлэн жаазанд таарна. "
              "Хорин минут бол бэлэн жаазанд хийж өгөх хугацаа, захиалгат жаазных биш.",
              "That's a standard size, so one of our ready-made frames would fit."),
            q("What can be inferred about the customer?",
              "She agrees that the cheaper frame suits the poster better.",
              "She will spend more than she first meant to.",
              "She will come back to collect the poster in ten days.",
              "She would have liked to order the ninety-dollar frame.",
              "B", "inference",
              "Тэр дөчин тав нь төлөвлөснөөс арай их гэж хэлсэн ч захиалгат жааз ерэн орчим доллар гэдгийг сонсоод модон "
              "жаазыг авахаар болсон. Тэгэхээр анх бодсоноосоо илүү мөнгө төлнө.",
              "Forty-five is a bit more than I planned."),
        ],
    ),
    announcement(
        "Listen to an announcement at an airport.",
        "F-UK",
        "Attention, passengers on Coastal Air flight four twelve to Port Hallam. This flight will now depart from gate "
        "twenty-three, not gate nine as shown on your boarding pass. Gate twenty-three is in the other wing of the "
        "terminal, about a ten-minute walk, so please make your way there now. Because of the change, boarding will "
        "begin at six fifteen, twenty minutes later than planned. We will board by group number. Groups one and two "
        "will board first, followed by groups three to five. If your pass shows no group number, please see the agent "
        "at the desk before boarding starts, not during it. Passengers who need extra time may board at any point. "
        "Thank you for your patience.",
        [
            q("What is the main purpose of the announcement?",
              "To apologize for a delay caused by bad weather",
              "To ask groups one and two to board the plane immediately",
              "To announce that the flight will now leave from gate nine",
              "To send passengers to another gate and explain how boarding will work",
              "D", "purpose",
              "Зарлагч нислэг есдүгээр биш, хорин гуравдугаар хаалганаас хөөрнө гээд, суух дарааллыг бүлгээр нь "
              "тайлбарласан. Есдүгээр хаалга бол хуучин нь; суулт зургаа арван таваас эхлэх тул B ч буруу.",
              "This flight will now depart from gate twenty-three, not gate nine as shown on your boarding pass."),
            q("What should passengers do if no group number is printed on their boarding pass?",
              "Board at the same time as groups three to five",
              "Speak to a member of staff ahead of boarding",
              "Wait until every numbered group has gone on board",
              "Board at whatever point they like",
              "B", "detail",
              "Бүлгийн дугааргүй зорчигчид суулт эхлэхээс өмнө ширээн дээрх ажилтантай уулзах ёстой. Хүссэн үедээ сууж "
              "болно гэдэг нь зөвхөн илүү хугацаа хэрэгтэй зорчигчдод хамаатай.",
              "please see the agent at the desk before boarding starts, not during it"),
        ],
    ),
    announcement(
        "Listen to an announcement in a classroom.",
        "M-US",
        "Before you go, a word about Thursday. We won't have a lecture. It's our peer-review session, so here's how it "
        "works. Bring two printed copies of your draft. Yes, printed, because you'll be writing comments in the "
        "margins. I'll put you in groups of three, and you'll spend twenty minutes on each paper. Now, the point is "
        "not to fix commas. I want you to find the writer's main argument and say where it loses you. One more thing. "
        "The draft doesn't have to be finished, but it does have to be at least three pages. If you come with less, "
        "you can still review others, but you won't receive the participation credit. I'll collect the commented "
        "copies at the end.",
        [
            q("What is the professor mainly doing?",
              "Reminding students that their final papers are due on Thursday",
              "Explaining how he will grade the finished papers",
              "Describing how an in-class feedback activity will run",
              "Announcing that Thursday's class has been canceled",
              "C", "purpose",
              "Профессор пүрэв гарагт лекцийн оронд оюутнууд бие биенийхээ ноорогт санал өгөх хичээл болно гээд, юу "
              "авчрах, хэрхэн ажиллахыг тайлбарласан. Хичээл цуцлагдаагүй, эцсийн ажил хураах тухай ч яриагүй.",
              "It's our peer-review session, so here's how it works."),
            q("What can be inferred about a student who brings a two-page draft on Thursday?",
              "The student will not be placed in a group.",
              "The student must hand in a longer draft by the end of class.",
              "The student may take part but will miss out on some credit.",
              "The student's draft will get ten minutes of review.",
              "C", "inference",
              "Ноорог дор хаяж гурван хуудас байх ёстой. Түүнээс бага авчирсан оюутан бусдын ажлыг үзэж болох ч "
              "оролцооны оноо авахгүй гэж профессор хэлсэн.",
              "If you come with less, you can still review others, but you won't receive the participation credit."),
        ],
    ),
    talk(
        "Animal behavior", "The waggle dance of honeybees", "F-AU",
        "Suppose you've just found a wonderful restaurant across town, and you want to tell your friends where it is. "
        "Easy. You'd give them an address. Now imagine doing that in complete darkness, without words. That's the "
        "problem a honeybee solves every day. When a forager finds a rich patch of flowers, she flies home and "
        "performs what we call the waggle dance. She runs in a straight line across the comb, shaking her body from "
        "side to side, then circles back and does it again. So what's the message? Two things. First, direction. The "
        "comb hangs vertically, and the bee treats straight up as the direction of the sun. If she runs straight up, "
        "the food lies toward the sun. If she runs, say, forty degrees to the right of vertical, the food is forty "
        "degrees to the right of the sun. Second, distance. The longer each waggle run lasts, the farther away the "
        "flowers are. Now, people often assume the other bees watch the dance. They can't. Remember, it's dark in "
        "there. They crowd around the dancer and follow her with their antennae, feeling the movements. And here's "
        "the part I find remarkable. The sun moves across the sky during the day, and a dancer who stays inside "
        "adjusts her angle to match, without going out to check. For years, some scientists doubted all this. They "
        "argued that the new foragers simply followed the smell of the flowers. But when researchers later tracked "
        "those bees with radar, the bees flew off in the direction the dance had indicated. Smell does help, but only "
        "at the end, to pin down the exact flowers.",
        [
            q("What is the talk mainly about?",
              "How honeybees tell one another where food is",
              "How honeybees decide which flowers are worth visiting",
              "Why honeybees build combs that hang vertically",
              "How scientists learned to follow bees by radar",
              "A", "main_idea",
              "Илтгэгч зөгий бүжгээрээ цэцгийн чиглэл, зайг бусад зөгийд хэрхэн дамжуулдгийг тайлбарласан. Радарын "
              "судалгаа бол үүнийг баталсан ганц жишээ, сэдэв нь биш."),
            q("According to the professor, what does the duration of a waggle run indicate?",
              "How much food the flowers hold",
              "Which way to fly relative to the sun",
              "How many foragers the hive should send",
              "How far off the food is",
              "D", "detail",
              "Гүйлт удаан үргэлжлэх тусам цэцэг хол байна гэсэн. Нарнаас хаашаа нисэхийг гүйлтийн үргэлжлэх хугацаа "
              "биш, босоо чиглэлээс хазайсан өнцөг заадаг.",
              "The longer each waggle run lasts, the farther away the flowers are."),
            q("Why does the professor remind the class that it is dark inside the hive?",
              "To explain why the other bees have to sense the dance by touch",
              "To explain why bees rely on the sun's position",
              "To show why foragers leave the hive only by day",
              "To suggest that the dance is often misunderstood by bees",
              "A", "function",
              "Хүмүүс бусад зөгий бүжгийг хардаг гэж боддог ч үүр дотор харанхуй тул харах боломжгүй. Тиймээс тэд "
              "бүжигчнийг тойрч, тэмтрүүлээрээ хөдөлгөөнийг мэдэрдэг гэдгийг илтгэгч онцолсон.",
              "They crowd around the dancer and follow her with their antennae, feeling the movements."),
            q("What does the professor imply about the smell of flowers?",
              "It tells new foragers how far they need to fly.",
              "It plays no part in the search for food.",
              "It is more reliable than the dance on dark, cloudy days.",
              "It guides bees only in the last stage of the search.",
              "D", "inference",
              "Радарын ажиглалтаар зөгий бүжгийн заасан чиглэлд нисдэг нь батлагдсан. Үнэр зөвхөн эцэст нь, яг аль "
              "цэцэг болохыг олоход тусалдаг гэсэн тул огт үүрэггүй гэсэн B бас буруу.",
              "Smell does help, but only at the end, to pin down the exact flowers."),
        ],
    ),
    talk(
        "History of technology", "Why the QWERTY keyboard survived", "M-UK",
        "Look down at your keyboard for a second. The top row of letters starts with Q, W, E, R, T, Y, which is why "
        "we call it the Qwerty layout. Now, why that order? You've probably heard that it was designed to slow typists "
        "down. That's a good story, but it isn't quite right. The layout comes from the eighteen seventies, from an "
        "American inventor named Christopher Sholes. On his early typewriters, each key swung a metal bar up to hit "
        "the paper. If two neighboring bars came up one right after the other, they collided and stuck. So, the "
        "usual explanation goes, Sholes moved frequently paired letters apart. The aim wasn't slower typing. It was "
        "fewer jams. I should add that historians still argue over the details. But here's the real puzzle. Those "
        "metal bars disappeared long ago, so why are we still typing on that layout? Well, in the eighteen eighties, "
        "typing schools began teaching people to type by touch, without looking, and they taught it on Qwerty "
        "machines. So offices bought the machines that typists already knew, and new typists learned the layout that "
        "offices already had. Each choice reinforced the other. In the nineteen thirties, an American professor "
        "introduced a rival layout that put the most common letters under the strongest fingers. He claimed it was "
        "much faster. Later tests were less convincing, frankly. But even if it were a little faster, imagine the "
        "cost of retraining every typist. Economists have a name for this, path dependence. An early choice, maybe "
        "not even the best one, gets locked in, simply because everyone has already built their habits around it.",
        [
            q("What is the talk mainly about?",
              "Why a keyboard layout outlasted the problem it was meant to solve",
              "How the first typewriters were built and sold",
              "Why a faster keyboard layout failed its tests",
              "How typing schools changed office work in the 1880s",
              "A", "main_idea",
              "Илтгэгч гол оньсого нь төмөр хөшүүрэг алга болсон ч энэ байрлал яагаад хэвээр үлдсэн бэ гэдэг гээд, "
              "хариуг нь зуршил, сургалтаар тайлбарласан. Бичгийн машины бүтэц, сургуулиуд бол зөвхөн тайлбарын хэсэг."),
            q("According to the explanation the professor gives, why did Sholes arrange the letters as he did?",
              "To force fast typists to work at a slower, more careful pace",
              "To stop parts of the machine from catching on each other",
              "To place the most common letters under the strongest fingers",
              "To let people type without looking down",
              "B", "detail",
              "Зэрэгцээ хөшүүргүүд дараалан өргөгдөхөд мөргөлдөж гацдаг байсан тул Шолс ойр ойрхон хамт ордог үсгүүдийг "
              "холдуулсан. Бичихийг удаашруулах гэсэн нь түгээмэл боловч буруу яриа гэж илтгэгч хэлсэн.",
              "The aim wasn't slower typing. It was fewer jams."),
            q("Why does the professor mention typing schools?",
              "To show where Sholes tried out his first machines",
              "To argue that typing by touch works only on one layout",
              "To show how training and buying habits tied offices to one layout",
              "To explain why early typewriters cost so much",
              "C", "function",
              "Сургуулиуд энэ байрлал дээр сургасан тул албан газрууд бичээчдийн мэддэг машиныг авч, шинэ бичээчид "
              "албан газарт байгаа байрлалыг сурсан. Энэ харилцан бие биеэ бататгасан тойргийг харуулах гэж "
              "сургуулиудыг дурдсан.",
              "So offices bought the machines that typists already knew, and new typists learned the layout that "
              "offices already had."),
            q("What is the professor's opinion of the rival layout from the 1930s?",
              "Its advantage was probably smaller than its inventor said.",
              "It was clearly better but was marketed badly by its inventor.",
              "It proved slower than the older layout.",
              "It failed because its keys jammed more often than the old ones.",
              "A", "attitude",
              "Зохион бүтээгч нь хамаагүй хурдан гэж мэдэгдсэн ч илтгэгч «хожмын туршилтууд тийм ч итгэл төрүүлээгүй» "
              "гэсэн. Гэхдээ удаан байсан гэж хэлээгүй, давуу тал нь эргэлзээтэй гэсэн санаа.",
              "He claimed it was much faster. Later tests were less convincing, frankly."),
        ],
    ),
]

LOWER = [
    lcr("M-US", "Do you mind if I share your table?",
        "I don't mind cooking tonight.",
        "It's a table for six people.",
        "Not at all. Let me move my bag.",
        "I shared it online yesterday.",
        "C", "Эрэгтэй ширээнд чинь хамт сууж болох уу гэж асууж байна. «Do you mind ...?» гэсэн асуултад «Not at "
             "all» гэвэл зөвшөөрч байгаа хэрэг; C цүнхээ холдуулъя гэж байна. Бусад нь «mind», «table», «share» "
             "гэсэн үгийг давтсан төдий."),
    lcr("F-UK", "How often do you call your parents?",
        "Every Sunday evening.",
        "For about twenty minutes.",
        "At a quarter past nine last night.",
        "They're both teachers.",
        "A", "«How often» гэдэг нь хэр ойр ойрхон залгадгийг асууж байна. Зөвхөн A давтамж хэлсэн: ням гараг бүрийн "
             "орой. B хэр удаан ярьдаг, C өнгөрсөн нэг удаагийн цаг, D эцэг эхийн ажлыг хэлсэн."),
    lcr("M-AU", "Do you feel like soup tonight?",
        "I had it for lunch. How about noodles?",
        "It was delicious last night.",
        "I felt it too, a minute ago.",
        "I feel much better now, thanks for asking.",
        "A", "«Feel like» гэдэг нь идмээр байна уу гэсэн үг. A өдөр идсэн гээд өөр хоол санал болгож байна. D, C нь "
             "«feel»-ийг биеийн байдал, мэдрэх гэсэн утгаар авсан."),
    lcr("F-US", "These new shoes are killing me.",
        "The police are on their way now.",
        "They're showing a crime film tonight.",
        "Let's sit down for a minute.",
        "They're about two years old.",
        "C", "«Are killing me» гэдэг нь гутал хөл маш их өвтгөж байна гэсэн үг. C түр сууя гэж тусархуу хариулж "
             "байна. A, B нь «killing»-ийг шууд утгаар нь ойлгосон, D бол шинэ гутлын тухай ярианд таарахгүй."),
    lcr("M-UK", "Who's picking up the cake for the party?",
        "Around four o'clock, I think.",
        "At the bakery on Mill Road.",
        "Chocolate, with strawberries on top.",
        "Sara said she'd get it on her way.",
        "D", "«Who» гэж хэн бялуу авахыг асууж байна. Зөвхөн D хүний нэр хэлсэн. B хаанаас, C ямар бялуу, A хэдэн "
             "цагт гэдэг асуултын хариу."),
    lcr("F-AU", "Should I pay by card or in cash?",
        "Yes, I'd love to.",
        "It was about fifteen dollars the last time I came.",
        "Card, please. We have no change today.",
        "I paid him back on Friday.",
        "C", "Хоёр сонголтын аль нэгийг сонгох асуулт тул «тийм» гэж хариулж болохгүй. C картаар гэж сонгоод, "
             "хариулт мөнгө байхгүй гэж шалтгаанаа хэлсэн. B үнэ, D өр буцааж төлсөн тухай өөр яриа."),
    lcr("M-US", "Thanks for lending me your notes.",
        "I left the money at home today.",
        "Any time. I hope you could read them.",
        "I noted it in my calendar already.",
        "Two copies, please, in color.",
        "B", "Эрэгтэй тэмдэглэл зээлүүлсэнд талархаж байна. B «зүгээр ээ» гээд гар бичмэлээ ойлгосон байх гэж "
             "найдаж байна. A мөнгө зээлэх тухай, C-д «note» нь тэмдэглэж авах гэсэн үйл үг."),
    conversation(
        "Listen to a conversation between two classmates.",
        {"Man": "M-AU", "Woman": "F-US"},
        [
            ("Man", "Bad news about Saturday. I just checked the weather. It's going to rain all day."),
            ("Woman", "Oh no. So no hike to Eagle Lake?"),
            ("Man", "Not this week. The path gets slippery, and we wouldn't see the lake in the fog anyway."),
            ("Woman", "What about Sunday?"),
            ("Man", "Sunday looks dry, but I promised to help my sister move."),
            ("Woman", "Hmm. Then let's go the Saturday after. I already bought snacks, but they'll keep."),
            ("Man", "Good. And this Saturday? We could go to the climbing gym. It's indoors, and beginners pay half "
                    "price before noon."),
            ("Woman", "I've never climbed before. But all right, I'll try it. Should we meet there at ten?"),
            ("Man", "Ten is perfect."),
        ],
        [
            q("Why can't the classmates hike on Sunday?",
              "Rain is expected that day as well.",
              "The man has to help a relative.",
              "The path will still be too slippery.",
              "The woman still has to buy more snacks.",
              "B", "detail",
              "Ням гарагт цаг агаар зүгээр ч эрэгтэй эгчийнхээ нүүхэд тусална гэж амласан. Бороо, хальтиргаатай зам "
              "бол бямба гарагийн шалтгаан.",
              "Sunday looks dry, but I promised to help my sister move."),
            q("What will the classmates do this Saturday?",
              "Try an indoor sport in the morning",
              "Help the man's sister move to a new home",
              "Shop for food for the hike",
              "Hike to the lake after the fog clears",
              "A", "detail",
              "Эрэгтэй энэ бямба гарагт дотор авиралтын заал руу явъя гэхэд эмэгтэй зөвшөөрч, аравт уулзахаар "
              "тохирсон. Нуур руу явах аялал дараагийн бямба гараг руу хойшилсон.",
              "We could go to the climbing gym."),
        ],
    ),
    announcement(
        "Listen to an announcement in a bakery.",
        "F-UK",
        "Good morning, shoppers, and welcome to Hartley's Bakery. Today is our free-sample day. Until one o'clock, you "
        "can try our new cheese bread and our new apple cake at the table by the door. Please take one piece of each, so "
        "there is enough for everyone. If you like what you taste, you're in luck. Both are half price today, but "
        "only today. Tomorrow they go back to the normal price. And don't forget to tell us which one you prefer. The "
        "winner will stay on our menu all year.",
        [
            q("What is the announcement mainly about?",
              "A table that customers can reserve",
              "A bakery that opens at one o'clock",
              "A chance to try two new foods",
              "A price rise that starts tomorrow",
              "C", "main_idea",
              "Зарлагч өнөөдөр үнэгүй амталгааны өдөр бөгөөд шинэ бяслагтай талх, алимны бялууг амталж болно гэж "
              "хэлсэн. Маргааш үнэ өсөх биш, ердийн үнэдээ буцна; нэг цаг бол амталгаа дуусах цаг."),
            q("What will happen to the product that customers like more?",
              "The bakery will keep selling it all year.",
              "It will be sold only at the table by the door.",
              "It will be given away free again tomorrow.",
              "It will stay at half price all year.",
              "A", "detail",
              "Үйлчлүүлэгчдэд илүү таалагдсан бүтээгдэхүүн бүтэн жил цэсэнд үлдэнэ. Хагас үнэ зөвхөн өнөөдөр "
              "үйлчилнэ.",
              "The winner will stay on our menu all year."),
        ],
    ),
    announcement(
        "Listen to an announcement in a classroom.",
        "M-AU",
        "All right, everyone, listen carefully before the bell. Your homework for the weekend is in two parts. First, "
        "finish the questions on page thirty. We started them today, so that won't take long. Second, write one "
        "paragraph about a place you visited last summer. Just one paragraph, not a whole page. Please write it by "
        "hand, because I want to check your spelling. Bring both parts on Monday. Oh, and one change. The vocabulary "
        "quiz is not on Monday anymore. It's on Wednesday, so you have more time to study.",
        [
            q("Why is the teacher speaking to the class?",
              "To hand back last week's vocabulary quiz",
              "To say that there is no homework this weekend",
              "To correct spelling mistakes in a paragraph",
              "To explain the work that students must do by Monday",
              "D", "purpose",
              "Багш амралтын өдрийн гэрийн даалгавар хоёр хэсэгтэй гээд, хоёуланг нь даваа гарагт авчрахыг хэлсэн. "
              "Үсгийн алдааг дараа нь шалгана, одоо засаж байгаа юм биш.",
              "Your homework for the weekend is in two parts."),
            q("What does the teacher say about the vocabulary quiz?",
              "It will be held on Monday.",
              "It will cover the questions on page thirty.",
              "It has to be written by hand.",
              "It will take place later than planned.",
              "D", "detail",
              "Шалгалт даваа гарагт биш, лхагва гарагт болно, тэгэхээр хойшилсон. Гараар бичих нь шалгалт биш, догол "
              "мөрийн даалгаварт хамаатай.",
              "The vocabulary quiz is not on Monday anymore. It's on Wednesday"),
        ],
    ),
    announcement(
        "Listen to an announcement on a city bus.",
        "F-US",
        "Good afternoon, passengers. This is your driver speaking. Today there is a street market on King Street, so "
        "the road is closed to traffic. This bus will turn left here and go along River Road. That means we will not "
        "stop at King Street or at the Old Theater. If you wanted one of those stops, please get off at the next "
        "stop, Bridge Square. From there it's a five-minute walk to the market. After Bridge Square, we return to our "
        "normal route. The market ends at six, and buses will go down King Street again after that.",
        [
            q("Why is the driver making the announcement?",
              "To say that the bus is running late",
              "To invite passengers to visit a market",
              "To tell passengers that the bus is taking a different road",
              "To explain that the bus ends at Bridge Square",
              "C", "purpose",
              "Гудамжны захаас болж Кинг гудамж хаалттай тул автобус Ривер замаар тойрч явна гэж жолооч мэдэгдсэн. "
              "Автобус Бриж талбайд зогсоод цааш ердийн чиглэлээрээ явна, тэнд дуусахгүй.",
              "This bus will turn left here and go along River Road."),
            q("What should a passenger who is going to the Old Theater do?",
              "Stay on the bus until six o'clock",
              "Leave the bus at Bridge Square",
              "Wait for the next bus on King Street",
              "Ask the driver to stop on King Street",
              "B", "detail",
              "Автобус Кинг гудамж, Хуучин театрын буудалд зогсохгүй тул тэнд буух хүмүүс дараагийн буудал болох Бриж "
              "талбайд буух ёстой.",
              "If you wanted one of those stops, please get off at the next stop, Bridge Square."),
        ],
    ),
]

UPPER = [
    lcr("F-UK", "Let's just say the reviewers didn't go out of their way to be kind about chapter two.",
        "They went out of their way to visit us in May.",
        "That bad? What did they pick on?",
        "It was kind of them to say so, wasn't it?",
        "Chapter two is about twenty pages, I'd say.",
        "B", "«Didn't go out of their way to be kind» гэдэг нь шүүмжлэгчид хоёрдугаар бүлгийг нэлээд хатуу шүүмжилсэн "
             "гэсэн зөөлрүүлсэн хэллэг. B үүнийг ойлгоод «тийм муу юу, юуг нь шүүмжилсэн бэ» гэж асууж байна. C бол "
             "магтсан гэж эсрэгээр ойлгосон, D зөвхөн хуудасны тоо хэлсэн."),
    lcr("M-US", "If I were you, I'd think twice before citing a blog post in a thesis chapter.",
        "Point taken. I'll look for a journal article instead.",
        "Twice, once in March and again in May.",
        "The post usually arrives before noon on most weekdays.",
        "If I were you, I'd apply for both of them at the same time.",
        "A", "«I'd think twice before ...» гэдэг нь блог иш татах нь тохиромжгүй гэсэн далд шүүмжлэл, зөвлөгөө. A "
             "үүнийг хүлээн авч, сэтгүүлийн өгүүлэл хайна гэж байна. B «twice»-ийг шууд тоо гэж, C «post»-ыг "
             "шуудан гэж ойлгосон."),
    lcr("F-AU", "It's not that I don't want to help with the move, it's just that my deadline is Monday.",
        "Don't worry about it. We've got enough hands already.",
        "I didn't realize you'd already moved in.",
        "Mondays are always dead in this office.",
        "It's just that the line keeps moving.",
        "A", "Эмэгтэй туслахыг хүсэхгүй байгаа юм биш, даваа гарагт ажлаа өгөх ёстой гэж эелдгээр татгалзаж байна. A "
             "үүнийг ойлгож, хүн хангалттай байгаа гэж тайвшруулж байна. B, C нь «move», «dead», «Monday» гэсэн "
             "үгээр төөрөгдүүлнэ."),
    conversation(
        "Listen to a conversation between a teaching assistant and a professor.",
        {"Assistant": "M-AU", "Professor": "F-US"},
        [
            ("Assistant", "Professor Navarro, could I ask about the late lab reports? Six came in after Friday's "
                          "deadline, and the syllabus says they lose ten points a day."),
            ("Professor", "It does. Is there a problem with that?"),
            ("Assistant", "Well, four of the six were only a few hours late. The upload site was down for part of "
                          "Friday evening, and I'd hate to punish people for that."),
            ("Professor", "I see. And did those four tell you about the trouble at the time, or only once their "
                          "grades were at risk?"),
            ("Assistant", "Afterward, mostly. One of them emailed me that evening."),
            ("Professor", "Hmm. You know, I admire how much you care about these students. I do wonder, though, "
                          "what the ones who finished on Thursday would make of it."),
            ("Assistant", "You think it's unfair to them."),
            ("Professor", "I think a rule that bends whenever someone asks isn't much of a rule. Still, a site "
                          "failure is a fact, not an excuse. Check the system log. Anyone who tried to upload while "
                          "the site was down gets full credit. The rest take the penalty."),
            ("Assistant", "That seems reasonable. I'll ask the tech office for the log today."),
        ],
        [
            q("What does the professor imply when she says, \"I do wonder, though, what the ones who finished on "
              "Thursday would make of it\"?",
              "The assistant ought to ask those students what they think.",
              "Those students may have had upload problems as well.",
              "Students who finished early have earned additional points.",
              "Excusing the late reports would be unjust to students who planned ahead.",
              "D", "inference",
              "Профессор туслахыг магтсаныхаа дараа пүрэв гарагт дуусгасан оюутнууд юу гэж бодох бол гэж зөөлөн "
              "эсэргүүцсэн. Туслах ч «тэдэнд шударга бус гэж бодож байна уу» гэж ойлгосон; тэр оюутнуудаас асуухыг "
              "санал болгоогүй.",
              "I do wonder, though, what the ones who finished on Thursday would make of it."),
            q("How will it be decided which late reports lose points?",
              "By applying the syllabus rule to all six",
              "By counting how many hours late each report came in",
              "By asking each student to send a written explanation",
              "By checking who tried to submit during the outage",
              "D", "detail",
              "Профессор системийн бүртгэлийг шалгаж, сайт ажиллахгүй байх үед оруулах гэж оролдсон хүн бүрд бүтэн "
              "оноо өгөхийг хэлсэн. Хэдэн цаг хоцорсон нь биш, оролдлого бүртгэгдсэн эсэх шийднэ.",
              "Anyone who tried to upload while the site was down gets full credit."),
        ],
    ),
    announcement(
        "Listen to an announcement in a university classroom.",
        "M-UK",
        "Hello, everyone. I'm from the Writing Center, and your instructor has kindly given me two minutes. Starting "
        "next Monday, we're replacing drop-in hours with booked appointments. Last term, students waited up to an "
        "hour at busy times and often left without being seen, so this should be an improvement. You book online, up "
        "to two weeks ahead, and each session lasts forty minutes. Here's the part people miss. If you can't come, "
        "cancel at least twelve hours beforehand. Miss two sessions without canceling, and your booking rights are "
        "suspended for thirty days. That isn't meant as punishment. Every empty slot is one another student could "
        "have had. One exception. During the final two weeks of term, we do keep one tutor free for walk-ins, though "
        "only for questions that take ten minutes or less.",
        [
            q("What is the main purpose of the announcement?",
              "To urge students to visit the center early in the term",
              "To announce that the center no longer accepts any walk-in visits",
              "To present a booking system and its penalty for missed sessions",
              "To apologize for the long waits students had last term",
              "C", "purpose",
              "Зарлагч ирэх даваа гарагаас урьдчилан цаг захиалдаг болно гээд, хоёр удаа цуцлалгүй ирээгүй бол гуч "
              "хоног захиалах эрхгүй болно гэж тайлбарласан. Улирлын сүүлийн хоёр долоо хоногт захиалгагүй очиж "
              "болох тул B буруу.",
              "Starting next Monday, we're replacing drop-in hours with booked appointments."),
            q("What can be inferred about a student who wants a whole draft reviewed in the last week of term?",
              "The student can see the walk-in tutor for forty minutes.",
              "The student will have to book a session.",
              "The student cannot get any help that late in the term.",
              "The student needs to book twelve hours in advance.",
              "B", "inference",
              "Улирлын төгсгөлд захиалгагүй үйлчлэх багш зөвхөн арван минутаас хэтрэхгүй асуултад хариулна. Бүтэн "
              "ноорог үзүүлэхэд дөчин минутын захиалгат уулзалт хэрэгтэй; арван хоёр цаг бол цуцлах хугацаа.",
              "though only for questions that take ten minutes or less"),
        ],
    ),
    talk(
        "Ecology", "Wolves and the Yellowstone food web", "F-US",
        "Let me tell you a story you may have seen in a video online. In the mid nineteen nineties, wolves were "
        "brought back to Yellowstone National Park after an absence of about seventy years. According to the story, "
        "the wolves cut the number of elk and, just as important, frightened the elk away from open valleys. Freed "
        "from constant grazing, young willow and aspen trees shot up along the streams. Beavers came back to build "
        "dams, songbirds returned, and, the story concludes, the rivers themselves changed course. Ecologists call "
        "this kind of chain reaction a trophic cascade, where a predator at the top reshapes everything below it. "
        "It's a beautiful story. The question is how much of it is true. Parts of it hold up. Elk numbers did fall "
        "sharply, and in some places the trees did recover. But notice what else was happening in those years. "
        "Hunters outside the park were taking elk. Grizzly bears and cougars were killing elk too. And there was a long "
        "drought. So separating the wolves' effect from everything else is hard. What about the idea that fear keeps "
        "elk away from the streams? When researchers fitted elk with tracking collars, they found that the animals "
        "kept visiting risky areas, mostly at hours when wolves were resting. And the willows? In long-term study "
        "plots, many remained short even where elk were fenced out, unless the water level in the ground was raised "
        "with artificial dams. It seems that after decades without beavers, some streams had cut down so deep that "
        "willow roots couldn't reach the water. So here's where I come down. Wolves matter, and few ecologists doubt "
        "that. But the claim that one species repaired a whole ecosystem? That goes well beyond the evidence.",
        [
            q("What is the main purpose of the talk?",
              "To describe how wolves were returned to a national park",
              "To argue that bringing wolves back harmed the elk herds",
              "To explain why streams need beavers",
              "To weigh a well-known account against the evidence",
              "D", "purpose",
              "Илтгэгч чоно бүх экосистемийг сэргээсэн гэсэн алдартай түүхийг ярьчхаад «үүний хэд нь үнэн бэ» гэж "
              "асууж, судалгааны баримттай харьцуулсан. Чоныг буцаан нутагшуулсан явц, минж бол зөвхөн нэг хэсэг нь.",
              "It's a beautiful story. The question is how much of it is true."),
            q("Why does the professor mention hunters, bears and a drought?",
              "To explain why wolves vanished from the park in the first place",
              "To list further changes that the wolves set off",
              "To show why the wolves' influence is hard to isolate",
              "To prove that wolves had no effect on elk numbers",
              "C", "function",
              "Тэр жилүүдэд анчид, баавгай, пума, ган зэрэг нь бас бугын тоонд нөлөөлж байсан тул чонын нөлөөг "
              "бусдаас нь ялгахад хэцүү гэдгийг харуулах гэж дурдсан. Чоно огт нөлөөгүй гэж хэлээгүй.",
              "So separating the wolves' effect from everything else is hard."),
            q("What did the long-term study plots show about willows?",
              "They often stayed small unless they were given better access to water.",
              "They grew tall only where wolves hunted most often.",
              "They were eaten mainly by returning beavers.",
              "They recovered wherever elk were fenced out.",
              "A", "detail",
              "Бугыг оруулахгүйгээр хашсан талбайд ч олон бургас намхан хэвээр байсан бөгөөд зөвхөн хиймэл далангаар "
              "хөрсний усны түвшинг дээшлүүлсэн газарт ургасан. Тэгэхээр хашаа дангаараа хангалтгүй байсан тул D буруу.",
              "many remained short even where elk were fenced out, unless the water level in the ground was raised "
              "with artificial dams"),
            q("What is the professor's attitude toward the popular story about the wolves?",
              "It is a myth with no factual basis at all.",
              "It is partly right but claims too much.",
              "It is accurate but badly told in the video.",
              "It will be confirmed once more data come in.",
              "B", "attitude",
              "Илтгэгч түүхийн зарим хэсэг үнэн, чоно чухал гэдгийг хүлээн зөвшөөрсөн ч нэг зүйл бүх экосистемийг "
              "зассан гэдэг нь баримтаас хол давсан гэж дүгнэсэн. Бүхэлд нь худал гэж үзээгүй.",
              "But the claim that one species repaired a whole ecosystem? That goes well beyond the evidence."),
        ],
    ),
    talk(
        "History", "How railways created standard time", "M-AU",
        "Here's something we take completely for granted. If it's noon here, it's noon in every town for hundreds of "
        "kilometers around. Two centuries ago, that would have sounded absurd. Each town kept its own time, set by "
        "the sun overhead. In Britain, clocks in Bristol ran about ten minutes behind clocks in London, simply "
        "because Bristol lies farther west. Did that cause trouble? Hardly any, as long as the fastest thing on the "
        "road was a horse. Then came the railways. A timetable is a promise that a train will be at a certain place "
        "at a certain moment. But whose moment? A passenger whose watch showed local time could arrive punctually and "
        "still find the train gone. So, from eighteen forty onward, British railway companies started running their "
        "trains on London time, and before long the electric telegraph let them send a time signal down the line "
        "every day. People called it railway time. Now, you might imagine that everyone welcomed this. Not at all. "
        "Some towns went on keeping local time for years, and a few public clocks were even fitted with two minute "
        "hands, one for each. To many people, there was something arrogant about a company telling a town when noon "
        "was. What's striking is the order of events. The law caught up only in eighteen eighty, when the time "
        "already kept by the railways became legal time across Great Britain. And a few years after that, an "
        "international conference chose the line through Greenwich, near London, as the reference line for the whole "
        "world. So standard time wasn't handed down by a government. It grew out of a commercial problem, and the law "
        "simply confirmed what the timetables had already decided.",
        [
            q("What is the talk mainly about?",
              "How the telegraph made rail travel much safer",
              "Why clocks in western towns ran behind London's",
              "How governments gradually forced towns to abandon their own local time",
              "How the needs of a transport business produced a shared clock time",
              "D", "main_idea",
              "Илтгэгч нэгдсэн цаг засгийн газраас биш, галт тэрэгний цагийн хуваарь гэсэн арилжааны асуудлаас үүссэн, "
              "хууль зөвхөн хожим баталгаажуулсан гэж дүгнэсэн. Тиймээс засгийн газар албадсан гэсэн C эсрэг санаа."),
            q("Why does the professor mention public clocks with two minute hands?",
              "To illustrate that towns were slow to give up their own time",
              "To show how inaccurate town clocks used to be",
              "To explain how station staff checked the timetables",
              "To describe a device that ended the confusion",
              "A", "function",
              "Бүгд төмөр замын цагийг баяртай хүлээж авсан гэж бодож болох ч тийм биш байсныг харуулах жишээ: зарим "
              "хот олон жил орон нутгийн цагаа хадгалж, зарим нийтийн цагт минутын хоёр зүү тавьж хоёр цагийг зэрэг үзүүлж байсан.",
              "Some towns went on keeping local time for years, and a few public clocks were even fitted with two "
              "minute hands, one for each."),
            q("What does the professor imply about the law passed in 1880?",
              "It was passed against the wishes of the railway companies.",
              "It was the first step toward introducing railway time.",
              "It made official a practice that was already common.",
              "It applied only to towns with a station.",
              "C", "inference",
              "Илтгэгч «хууль зөвхөн 1880 онд гүйцэж ирсэн» гээд, төмөр замын аль хэдийн хэрэглэж байсан цаг хуулийн "
              "цаг болсон гэсэн. Тэгэхээр хууль шинэ юм эхлүүлээгүй, байсан практикийг баталгаажуулсан.",
              "The law caught up only in eighteen eighty, when the time already kept by the railways became legal "
              "time across Great Britain."),
            q("According to the professor, why did local time cause few problems before the railways?",
              "Nothing moved fast enough for the differences to matter.",
              "Towns were too far apart for anyone to compare their clocks.",
              "Most ordinary people did not own a clock or a watch then.",
              "The differences were only a few seconds.",
              "A", "detail",
              "Зам дээрх хамгийн хурдан зүйл морь байсан цагт цагийн зөрүү бараг асуудал үүсгээгүй гэж илтгэгч хэлсэн. "
              "Зөрүү хэдхэн секунд биш, Бристол, Лондон хоёрын хооронд арав орчим минут байсан.",
              "Hardly any, as long as the fastest thing on the road was a horse."),
        ],
    ),
]

TEST = {
    "number": 1,
    "summary": "Зөгийн бүжиг, QWERTY гарын байрлал, Йеллоустоуны чоно, төмөр зам ба нэгдсэн цаг",
    "router": ROUTER,
    "lower": LOWER,
    "upper": UPPER,
}
