"""TOEFL Listening Lab test 05."""

from parts import announcement, conversation, lcr, q, talk

ROUTER = [
    lcr("F-AU", "How long does it take you to cycle to campus?",
        "About five kilometers, I think.",
        "Ever since my first year at the university.",
        "Twenty minutes, or half an hour if the bridge is up.",
        "It's a blue one.",
        "C", "«How long does it take» гэж дугуйгаар хэр удаан явдгийг асууж байна. Зөвхөн C хугацаа хэлсэн: хорин "
             "минут, гүүр өргөгдсөн бол хагас цаг. A зай, B хэзээнээс гэдгийг хэлсэн нь өөр асуултын хариу."),
    lcr("M-UK", "Which of these two jackets do you think suits me better?",
        "The gray one, definitely.",
        "I bought mine in the sale last winter.",
        "It's suitable for cold weather only.",
        "Size medium.",
        "A", "Эрэгтэй хоёр хүрэмний аль нь илүү зохиж байгааг асууж байна. Зөвхөн A сонголт хийсэн: саарал нь. B "
             "өөрийнхөө хүрмийг хэзээ авснаа, D хэмжээг хэлсэн, C-д «suit»-тэй төстэй «suitable» гэсэн үг орсон."),
    lcr("F-US", "What's that noise coming from upstairs?",
        "It comes in three colors, as far as I know, and two sizes.",
        "On the fourth floor.",
        "Turn it up a little.",
        "The neighbors are putting in a new floor.",
        "D", "Эмэгтэй дээд давхраас гарч байгаа чимээ юу болохыг асууж байна. Зөвхөн D тайлбарласан: хөршүүд шинэ шал "
             "тавьж байна. A «comes» гэсэн үгийг өөр утгаар давтсан, B зөвхөн давхар хэлсэн."),
    lcr("M-AU", "This group project is turning into a real headache.",
        "Take two tablets with a glass of water.",
        "What's gone wrong now?",
        "Turn right at the end of the corridor.",
        "The project is due on the ninth.",
        "B", "«Turning into a real headache» гэдэг нь төсөл их төвөг удаж байна гэсэн хэлц. B санаа тавьж, одоо юу "
             "болоо вэ гэж асууж байна. A «headache»-ийг жинхэнэ толгойн өвчин гэж шууд утгаар нь авсан, C «turn» "
             "гэсэн үгийг зам заах утгаар хэрэглэсэн."),
    lcr("F-UK", "You didn't happen to record yesterday's lecture, did you?",
        "Only the first half, I'm afraid.",
        "The record for that race was broken in June.",
        "It happened right outside the lecture hall.",
        "He did, twice.",
        "A", "«You didn't happen to ..., did you?» гэдэг нь өчигдрийн лекцийг бичиж авсан бол өгөөч гэсэн эелдэг "
             "хүсэлт. A харамсалтай нь зөвхөн эхний хагасыг гэж хариулсан. B «record»-ыг дээд амжилт гэж, C "
             "«happen»-ыг болсон явдал гэж өөр утгаар авсан."),
    lcr("M-US", "If you're going past the print shop anyway, my poster should be ready by now.",
        "I went past it on the bus this morning.",
        "The shop prints T-shirts as well.",
        "Happy to. Is it under your name or the club's?",
        "It was ready on time.",
        "C", "Эрэгтэй шууд гуйхгүй ч хэвлэлийн газраар дайрах юм бол зурагт хуудсыг минь аваад ирээч гэсэн санааг "
             "илэрхийлж байна. C дуртайяа зөвшөөрч, хэний нэр дээр байгааг асууж байна. A зөвхөн «went past» гэсэн "
             "үгийг давтсан, хүсэлтэд хариулаагүй."),
    lcr("F-AU", "They've put the rent up again, and by eighty dollars this time.",
        "I put it up on the wall beside the mirror.",
        "Eighty is a good score for a first attempt.",
        "It's time to rent a bigger car.",
        "Again? That's outrageous.",
        "D", "«Put the rent up» гэдэг нь түрээсийн төлбөрийг нэмсэн гэсэн үг; эмэгтэй муу мэдээ дуулгаж байна. D "
             "«дахиад уу, энэ чинь арай хэтэрч байна» гэж хариу үйлдэл үзүүлж байна. A «put up»-ыг хананд өлгөх "
             "гэж, B «eighty»-г оноо гэж ойлгосон."),
    lcr("M-UK", "I'm not sure my old laptop will hold out until the end of term.",
        "Hold it out in front of you with both hands, like this.",
        "Back everything up, just in case it doesn't.",
        "The term ends in June.",
        "It holds about two liters.",
        "B", "«Hold out» гэдэг нь тэсэх, эвдрэлгүй ажиллах гэсэн үг; эрэгтэй хуучин компьютер нь улирал дуустал "
             "тэсэх эсэхэд эргэлзэж байна. B тэсэхгүй бол гээд бүх юмаа нөөцөлж хадгалахыг зөвлөж байна. A «hold "
             "out»-ыг гараа сунгаж барих гэж шууд утгаар нь авсан."),
    lcr("F-US", "Weren't we supposed to get our essays back today?",
        "I got back from the coast very late last night, actually.",
        "It's supposed to rain today.",
        "Two thousand words.",
        "She said she needs until Friday. There were ninety to mark.",
        "D", "Эмэгтэй эссэгээ өнөөдөр буцааж авах ёстой байсан биз дээ гэж гайхаж байна. D багш баасан гараг хүртэл "
             "хугацаа хэрэгтэй гэсэн, ерэн эссэ шалгах байсан гэж учрыг нь тайлбарлаж байна. A «get back»-ийг "
             "буцаж ирэх гэж авсан."),
    lcr("M-AU", "I was wondering whether you might have room for one more in your car on Saturday.",
        "We're already five, but Hana is driving too.",
        "The room on the second floor is free every Saturday morning.",
        "I wonder what it costs.",
        "One more, please.",
        "A", "«Have room for one more» гэдэг нь машинд нэг хүний суудал байна уу гэсэн үг; эрэгтэй эелдгээр хамт "
             "явах хүсэлт гаргаж байна. A шууд «үгүй» гэхгүй ч бид аль хэдийн тавуулаа гэж татгалзаад, Хана бас "
             "машинтай явна гэж өөр гарц зааж байна. B «room»-ыг өрөө гэж ойлгосон."),
    lcr("F-UK", "Honestly, that documentary went completely over my head.",
        "It flew right over the roof of the house.",
        "I got lost halfway through, too.",
        "I'd keep your head down if I were you.",
        "It's on again at eight tomorrow night.",
        "B", "«Went over my head» гэдэг нь миний ойлгох хэмжээнээс давсан, ойлгосонгүй гэсэн хэлц. B би ч бас "
             "дундаас нь ойлгохоо больсон гэж санал нийлж байна. A хэлцийг дээгүүр нисэх гэж шууд утгаар нь авсан, "
             "C «head» гэсэн үгтэй өөр хэлц."),
    lcr("M-US", "You wouldn't believe how long the line at the visa office was this morning.",
        "I believe the office moved to Station Road last year.",
        "The morning line runs every twelve minutes.",
        "Let me guess. Around the block?",
        "The visa office closes at four on Fridays.",
        "C", "Эрэгтэй өнөө өглөө визийн албаны дараалал итгэмээргүй урт байсан гэж гайхшралаа хуваалцаж байна. C "
             "«таая, байшинг тойрсон уу» гэж тохирох хариу үйлдэл үзүүлж байна. B «line»-ыг автобус, галт тэрэгний "
             "шугам гэж ойлгосон."),
    conversation(
        "Listen to a conversation at a university cashier's office.",
        {"Student": "F-UK", "Cashier": "M-US"},
        [
            ("Student", "Hello. There's a seventy-five dollar late fee on my account, but I paid my tuition on the "
                        "twenty-eighth, three days before the deadline."),
            ("Cashier", "Let's see. I do have a payment, but it's dated the second. That's after the deadline."),
            ("Student", "That can't be right. I paid by bank transfer, and I have the confirmation on my phone."),
            ("Cashier", "May I see? Hmm. Yes, your bank sent it on the twenty-eighth. But transfers can take three "
                        "working days, and our system only records the day the money arrives."),
            ("Student", "So I'm being charged because the bank was slow?"),
            ("Cashier", "Technically, yes. But the rule says a payment counts from the day it was sent, as long as "
                        "you can prove it. I can't remove the fee myself, but I can file a waiver request with your "
                        "confirmation attached."),
            ("Student", "How long does that take?"),
            ("Cashier", "About a week. In the meantime, don't pay the fee. If you do, getting a refund takes much "
                        "longer."),
            ("Student", "All right. I'll email you the confirmation now."),
        ],
        [
            q("Why was the late fee added to the student's account?",
              "She sent her payment three days after the deadline.",
              "Her transfer arrived after the deadline.",
              "The cashier's office recorded the wrong amount.",
              "Her bank canceled the transfer over a weekend.",
              "B", "detail",
              "Оюутан төлбөрөө хугацаанаас гурав хоногийн өмнө, хорин наймны өдөр шилжүүлсэн ч мөнгө хоёрны өдөр, "
              "хугацаа өнгөрсний дараа орж ирсэн. Систем зөвхөн мөнгө ирсэн өдрийг бүртгэдэг тул торгууль автоматаар "
              "бодогдсон.",
              "our system only records the day the money arrives"),
            q("What does the cashier imply about paying the fee now?",
              "It is the quickest way for her to get the waiver approved.",
              "It is required before a request is filed.",
              "It would cancel her confirmation.",
              "It would only make the matter slower to resolve.",
              "D", "inference",
              "Кассчин чөлөөлөх хүсэлт долоо хоног орчим болно, энэ хооронд торгуулиа битгий төл гэсэн. Төлчихвөл "
              "буцаан олголт авахад хамаагүй удна, өөрөөр хэлбэл төлөх нь асуудлыг улам сунжруулна.",
              "If you do, getting a refund takes much longer."),
        ],
    ),
    conversation(
        "Listen to a conversation between two students who share an apartment.",
        {"Woman": "F-US", "Man": "M-AU"},
        [
            ("Woman", "So, the shelter called. The gray cat we saw on Saturday is still available. What do you "
                      "think?"),
            ("Man", "I liked him. But I keep coming back to the practical side. Who looks after him over the "
                    "summer? You're away for two months."),
            ("Woman", "You'd be here, wouldn't you?"),
            ("Man", "Until the middle of July. Then I've got the field trip for three weeks."),
            ("Woman", "Hmm. My sister could take him for those weeks. She's offered before."),
            ("Man", "That would work. And the lease? I'm fairly sure it says no pets."),
            ("Woman", "It says no dogs. I checked last night. Cats are allowed with a deposit of two hundred "
                      "dollars."),
            ("Man", "Two hundred, on top of food and the vet. Split two ways, I suppose that's manageable."),
            ("Woman", "So is that a yes?"),
            ("Man", "It's a yes, on one condition. We write down who pays for what before he arrives. I've seen "
                    "friendships end over less."),
            ("Woman", "Fair. I'll draft something tonight, and we can call the shelter tomorrow."),
        ],
        [
            q("What does the man want to do before the cat arrives?",
              "Put their agreement about the costs in writing",
              "Ask the landlord to change the lease",
              "Find someone to feed the cat in July",
              "Pay the deposit to the shelter",
              "A", "detail",
              "Эрэгтэй нэг нөхцөлтэйгөөр зөвшөөрсөн: муурыг ирэхээс өмнө хэн юуг төлөхийг бичиж тохирох. Зуны асуудлыг "
              "эмэгтэйн эгч, гэрээний асуудлыг барьцаа шийдсэн тул тэдгээр нь түүний тавьсан нөхцөл биш.",
              "We write down who pays for what before he arrives."),
            q("What does the man imply when he says, \"I've seen friendships end over less\"?",
              "He has lost several friends because of the pets they kept.",
              "He does not fully trust her sister to look after the cat.",
              "Arguments about money could harm their friendship.",
              "He would rather live alone.",
              "C", "inference",
              "Энэ үгийг тэр хэн юуг төлөхийг урьдчилан бичье гэсний дараа шууд хэлсэн. Тэгэхээр зардлаас болсон "
              "жижиг маргаан ч нөхөрлөлийг эвдэж чадна, тиймээс эртнээс тодорхой болгоё гэсэн санаа.",
              "I've seen friendships end over less."),
        ],
    ),
    conversation(
        "Listen to a conversation between a student and a music professor.",
        {"Student": "M-UK", "Professor": "F-AU"},
        [
            ("Student", "Professor Delgado, I'm an engineering student, but I'd love to sit in on your film music "
                        "course. Is auditing possible?"),
            ("Professor", "In principle. Why not simply enroll?"),
            ("Student", "My schedule's full, and I can't take on another graded course. I just want to learn."),
            ("Professor", "I appreciate that. Here's my hesitation. Half the course is discussion, and it depends on "
                          "everyone having watched the film beforehand. In the past, auditors have come unprepared "
                          "and sat silently at the back."),
            ("Student", "I wouldn't do that. I'd watch every film."),
            ("Professor", "Then here's what I ask. You do the weekly viewing, you join the discussion, and you skip "
                          "only the written work. Miss the viewing twice, and I'll ask you to stop coming."),
            ("Student", "That sounds fair. Do I need to register?"),
            ("Professor", "There's a form, which I sign. But the room holds thirty, and enrolled students come "
                          "first. Come to the first class on Monday, and if there's a seat, I'll sign it there."),
        ],
        [
            q("Why is the professor hesitant about letting students audit the course?",
              "Auditors usually have no background in music and slow down the lessons.",
              "The department office discourages it.",
              "She would have to grade more papers.",
              "Earlier auditors came unprepared and added nothing to class.",
              "D", "detail",
              "Хичээлийн тал нь хэлэлцүүлэг бөгөөд бүгд киног урьдчилан үзсэн байхаас хамаарна. Өмнө нь сонсогч оюутнууд "
              "бэлтгэлгүй ирж, ард чимээгүй суудаг байсан гэж профессор эргэлзэж буй шалтгаанаа хэлсэн.",
              "In the past, auditors have come unprepared and sat silently at the back."),
            q("What can be inferred about the student's place in the course?",
              "It is not yet certain.",
              "It depends on his written work.",
              "It was confirmed during the meeting.",
              "It requires him to enroll for credit.",
              "A", "inference",
              "Өрөө гучин хүний багтаамжтай, бүртгүүлсэн оюутнууд түрүүлж суудал авна. Профессор даваа гарагийн эхний "
              "хичээлд ирээд суудал байвал маягтад гарын үсэг зурна гэсэн тул оюутны орох эсэх хараахан тодорхойгүй.",
              "Come to the first class on Monday, and if there's a seat, I'll sign it there."),
        ],
    ),
    conversation(
        "Listen to a conversation on the telephone between a customer and a restaurant employee.",
        {"Caller": "M-AU", "Host": "F-UK"},
        [
            ("Caller", "Hello. I'd like to book a table for fourteen on Saturday the twentieth, at around seven."),
            ("Host", "For parties over ten, we serve a set menu only. Three courses for thirty-eight dollars a "
                     "person."),
            ("Caller", "That's fine. Two of us are vegetarian, though."),
            ("Host", "No problem, there's a vegetarian main course. But seven is difficult. Another party has the large room from eight. I could give you five thirty, if you can be finished by a quarter to eight, or eight fifteen in our second room."),
            ("Caller", "Hmm. Some of the group have a long drive home, so I'd rather not start late. Let's say five "
                       "thirty."),
            ("Host", "Five thirty it is. We ask for a deposit of ten dollars a person. It comes off the bill on the "
                     "night."),
            ("Caller", "And if someone drops out?"),
            ("Host", "Tell us by Thursday, and we refund that person's deposit. After that, I'm afraid we keep it."),
            ("Caller", "Understood. I'll collect the money and call back with a card number."),
        ],
        [
            q("Why does the caller choose the five thirty booking?",
              "The large room is free only until a quarter to eight.",
              "The set menu is cheaper early in the evening.",
              "Some guests face a long trip afterward.",
              "Seven was fully booked.",
              "C", "detail",
              "Долоон цагт эхэлбэл наймаас өмнө амжихгүй тул найм арван тав эсвэл тав хагас гэсэн хоёр сонголт байсан. Захиалагч "
              "зарим нь гэртээ хол явах тул оройтож эхлэхийг хүсээгүй учраас эрт цагийг сонгосон.",
              "Some of the group have a long drive home, so I'd rather not start late."),
            q("What can be inferred about a guest who cancels on Friday?",
              "The whole booking will be canceled by the restaurant.",
              "The ten dollars paid for that guest will not be returned.",
              "The guest must still pay thirty-eight dollars.",
              "The guest's deposit comes back.",
              "B", "inference",
              "Пүрэв гараг гэхэд мэдэгдвэл тухайн хүний барьцааг буцаана, түүнээс хойш бол ресторан авч үлдэнэ. Баасан "
              "гараг пүрэв гарагийн дараа тул тэр хүний арван долларын барьцаа буцаж ирэхгүй.",
              "Tell us by Thursday, and we refund that person's deposit. After that, I'm afraid we keep it."),
        ],
    ),
    announcement(
        "Listen to an announcement at a sports stadium.",
        "M-UK",
        "Welcome to Harbor Stadium. For everyone's safety, please listen to the following. Bags larger than a sheet "
        "of paper are not permitted inside. If your bag is too big, you may leave it at the storage tent beside gate "
        "four for five dollars. Small clear bags are fine, and so are medical bags of any size, once they have been "
        "checked. Empty water bottles may be brought in and filled at the fountains. Please also note that there is "
        "no re-entry. Once your ticket has been scanned, leaving the stadium means you cannot come back in, even "
        "with the same ticket. The only exception is a medical reason, and in that case, speak to a steward before "
        "you leave, so that your ticket can be marked.",
        [
            q("What is the main purpose of the announcement?",
              "To explain what may be brought in and the rule on leaving",
              "To announce that the storage tent beside gate four is now full",
              "To advertise drinks sold at the stadium",
              "To tell fans where the fountains are",
              "A", "purpose",
              "Зарлагч ямар цүнх, сав оруулж болох, болохгүйг хэлээд, тасалбар уншуулсны дараа гарвал дахин орох "
              "боломжгүй гэсэн дүрмийг тайлбарласан. Хадгалах майхан дүүрсэн гэж хэлээгүй, тэнд том цүнхээ үлдээж "
              "болно.",
              "Please also note that there is no re-entry."),
            q("What should a spectator who feels ill and may need to go outside do?",
              "Go out, and then scan the same ticket again at any of the gates",
              "Leave the bag at the storage tent",
              "Buy a second ticket",
              "Tell a member of staff before going out, so that returning is possible",
              "D", "inference",
              "Дахин орохыг зөвхөн эрүүл мэндийн шалтгаантай үед зөвшөөрдөг бөгөөд гарахаасаа өмнө ажилтанд хэлж "
              "тасалбараа тэмдэглүүлэх ёстой. Тэмдэглүүлээгүй бол тэр тасалбараар дахин орж чадахгүй.",
              "speak to a steward before you leave, so that your ticket can be marked"),
        ],
    ),
    announcement(
        "Listen to an announcement in a literature class.",
        "F-AU",
        "Starting next week, we'll spend the first twenty minutes of each Thursday class in reading groups. I've put "
        "you into groups of five, and the lists are on the course page. Each week, one member leads the discussion, "
        "and the role rotates, so everyone leads twice before the semester ends. The leader's job isn't to summarize "
        "the reading. Everyone should have done that. The leader brings three questions that can't be answered with "
        "a yes or a no, and makes sure the quiet people get a turn. Leaders, email me your questions by Wednesday "
        "noon. I don't grade the questions themselves. But if they don't arrive, the group has nothing to work with, "
        "and that does affect the leader's participation mark.",
        [
            q("What is the main purpose of the announcement?",
              "To announce that Thursday classes will now be twenty minutes shorter",
              "To explain how weekly discussion groups will operate",
              "To assign a summary of the reading to every student in the class",
              "To cancel a quiz",
              "B", "purpose",
              "Профессор ирэх долоо хоногоос пүрэв гарагийн хичээлийн эхний хорин минутад уншлагын бүлгээр ажиллана "
              "гээд, бүлгийн бүрэлдэхүүн, ээлжлэн солигдох удирдагчийн үүргийг тайлбарласан. Хичээл богиносохгүй.",
              "we'll spend the first twenty minutes of each Thursday class in reading groups"),
            q("What happens if a leader does not send the questions on time?",
              "The group is given the professor's own questions.",
              "Another member takes over as leader.",
              "The leader's mark may suffer.",
              "The questions receive a low grade.",
              "C", "inference",
              "Профессор асуултуудыг өөрсдийг нь үнэлдэггүй. Гэвч асуулт ирээгүй бол бүлэг ажиллах юмгүй болох тул "
              "энэ нь удирдагчийн оролцооны оноонд нөлөөлнө гэж хэлсэн.",
              "But if they don't arrive, the group has nothing to work with, and that does affect the leader's "
              "participation mark."),
        ],
    ),
    talk(
        "Neuroscience", "What the brain does during REM sleep", "M-US",
        "For most of history, people assumed that when you fall asleep, the brain more or less switches off. Then, "
        "in the early nineteen fifties, a graduate student in Chicago, watching sleepers through the night, noticed "
        "something odd. At intervals, their eyes darted about beneath closed lids. And when he recorded their brain "
        "waves during those periods, the pattern looked surprisingly like that of someone awake. We now call this "
        "stage rapid eye movement sleep, or Rem sleep for short. So what's going on? Let me give you three facts. "
        "First, it comes in cycles. Roughly every ninety minutes you pass through a period of it, and the periods "
        "grow longer toward morning. That's why, if you cut your night short, you lose a large share of it. Second, "
        "this is when the most vivid, story-like dreams occur. Third, and here's the strange part, your body is very "
        "nearly paralyzed. The brain sends a signal that switches off the large muscles. Why? Well, think about what "
        "would happen otherwise. You'd act out your dreams. So what is this stage for? Here we have to be honest. We "
        "have good clues, not a final answer. One clue comes from babies. A newborn spends about half of its sleep "
        "in this stage, an adult closer to a fifth, which suggests it matters for a developing brain. Another comes "
        "from learning. In a number of experiments, people who were allowed this kind of sleep after practicing a "
        "new skill did better the following day than people who were woken each time it began. So a leading idea is "
        "that the sleeping brain is sorting and strengthening the day's memories. But notice, I said a leading idea.",
        [
            q("What is the talk mainly about?",
              "How a graduate student in Chicago first recorded sleepers' brain waves",
              "Why newborn babies need more hours of sleep than adults usually do",
              "What happens during one stage of sleep and what it may be for",
              "How to remember your dreams",
              "C", "main_idea",
              "Илтгэгч нүд хурдан хөдөлдөг нойрны үе шатны гурван онцлогийг (мөчлөг, тод зүүд, булчин саажих) "
              "тайлбарлаад, дараа нь энэ үе шат юунд хэрэгтэй байж болох талаарх сэжүүрүүдийг ярьсан."),
            q("According to the professor, why does a short night cost a person a large share of REM sleep?",
              "The periods of it lengthen as the night goes on, so most comes late.",
              "It occurs only once, in the final minutes before a person wakes.",
              "The body's muscles need time to relax first.",
              "Dreams delay its start.",
              "A", "detail",
              "Энэ үе шат ерэн минут тутам давтагддаг бөгөөд өглөө рүү дөхөх тусам үргэлжлэх хугацаа нь уртасдаг. "
              "Тиймээс шөнийн нойроо богиносговол хамгийн урт хэсгүүдийг нь алдана. Ганц удаа тохиолддог гэсэн B буруу.",
              "Roughly every ninety minutes you pass through a period of it, and the periods grow longer toward "
              "morning."),
            q("Why does the professor mention acting out dreams?",
              "To describe a common sleep problem in young children",
              "To show that dreams are more vivid than people think",
              "To explain why the eyes move during this stage",
              "To account for the body's stillness",
              "D", "function",
              "Тархи том булчингуудыг унтраах дохио илгээдэг нь хачирхалтай санагдана. Илтгэгч яагаад гэдгийг "
              "тайлбарлахын тулд тэгээгүй бол хүн зүүдээ бодитоор хөдөлж үзүүлэх байсан гэж хэлсэн.",
              "The brain sends a signal that switches off the large muscles."),
            q("What is the professor's attitude toward the idea that REM sleep strengthens memories?",
              "It has been firmly established by experiments on newborns.",
              "It is promising but should not be treated as proven.",
              "It is outdated.",
              "It contradicts the evidence.",
              "B", "attitude",
              "Илтгэгч «бидэнд сайн сэжүүр бий, эцсийн хариулт алга» гээд, дурсамжийг ангилж бэхжүүлдэг гэдгийг «тэргүүлэх "
              "санаа» гэж нэрлэж, энэ үгээ төгсгөлд дахин онцолсон. Өөрөөр хэлбэл итгэл төрүүлэх ч батлагдаагүй.",
              "So a leading idea is that the sleeping brain is sorting and strengthening the day's memories."),
        ],
    ),
    talk(
        "History", "The refrigerated railcar and what people eat", "F-UK",
        "What did people in New York eat in the winter of eighteen seventy? Not lettuce. Not fresh peaches. And if "
        "they ate beef, the animal had almost certainly arrived in the city alive. Cattle were raised on the western "
        "plains, loaded onto trains, and carried a thousand miles east to be slaughtered near the customer. Think "
        "how wasteful that is. The animals had to be fed and watered on the way. They lost weight, and some didn't "
        "survive. And you were paying freight on the whole animal, when not much more than half of it is meat. The "
        "obvious solution was to do the butchering in the west and ship only the meat. The obvious problem was that "
        "meat spoils. Several people tried cooling a railcar with ice. The trouble was that meat packed against ice "
        "turned an unappetizing color and went bad anyway. The design that worked came in the late eighteen "
        "seventies, from the Chicago meat dealer Gustavus Swift and his engineer. They put the ice in a compartment "
        "at the top of the car. Cold air sinks, so it flowed down over the meat, which never touched the ice. Now, "
        "you'd think the railroads would be delighted. They weren't. They'd invested heavily in cattle cars and "
        "feeding yards, and they refused to build the new ones. So Swift paid for his own cars and sent them by a "
        "northern route, through Canada. He also had to win over eastern customers, who distrusted meat killed a "
        "week earlier. He did that with price. The consequences went far beyond beef. The same cars soon carried "
        "fruit and vegetables across the continent. Within a generation, what Americans ate depended much less on "
        "the season, and much less on where they happened to live.",
        [
            q("What is the talk mainly about?",
              "Why cities in the east gave up raising cattle of their own for meat",
              "How railroads profited from cattle cars",
              "How ice was harvested for trains",
              "How a technical solution to shipping meat ended up changing the national diet",
              "D", "main_idea",
              "Илтгэгч амьд мал зөөх үрэлгэн байдлаас эхэлж, мөсөөр хөргөдөг вагоны зохион бүтээлт, түүнд тулгарсан "
              "эсэргүүцлийг ярьж, эцэст нь хүмүүсийн хоол улирал, нутаг орноос бага хамаардаг болсон гэж дүгнэсэн."),
            q("What made Swift's railcar succeed where earlier ones had failed?",
              "The cars traveled by a faster and much more direct northern route.",
              "The meat was chilled by air and kept away from the ice.",
              "The cars used no ice at all.",
              "The meat was salted first.",
              "B", "detail",
              "Өмнөх оролдлогуудад мах мөсөнд шахагдаж өнгө нь хувирч, муудаж байсан. Свифтийн вагонд мөсийг дээд "
              "тасалгаанд хийсэн бөгөөд хүйтэн агаар доош урсаж махыг хөргөсөн, мах мөсөнд огт хүрээгүй.",
              "Cold air sinks, so it flowed down over the meat, which never touched the ice."),
            q("What can be inferred about the railroads' attitude to shipping meat in the new cars?",
              "It threatened equipment they had already paid for.",
              "They doubted that cold air would sink inside a moving car.",
              "They feared that eastern customers would refuse to buy it.",
              "They had no ice.",
              "A", "inference",
              "Төмөр замын компаниуд мал тээвэрлэх вагон, малыг хооллох талбайд их хөрөнгө оруулсан байсан тул шинэ "
              "вагон барихаас татгалзсан. Мах тээвэрлэх нь тэдний аль хэдийн мөнгө төлсөн хөрөнгийг хэрэггүй болгох "
              "байв.",
              "They'd invested heavily in cattle cars and feeding yards, and they refused to build the new ones."),
            q("Why does the professor begin by asking what people in New York ate in winter?",
              "To show that New Yorkers ate little meat in those days",
              "To explain why cattle were raised near the city",
              "To set up a contrast with later diets",
              "To introduce the history of farming in New York",
              "C", "function",
              "Эхэнд 1870 оны өвөл хүмүүс шинэ ногоо, жимс идэж чаддаггүй байсныг сануулсан нь төгсгөлд хэлсэн "
              "өөрчлөлттэй харьцуулах суурь болсон: нэг үеийн дотор хоол улирал, газар нутгаас бага хамаардаг болсон.",
              "Within a generation, what Americans ate depended much less on the season, and much less on where "
              "they happened to live."),
        ],
    ),
]

LOWER = [
    lcr("M-UK", "Is the soup ready yet?",
        "I'm ready to go when you are.",
        "Five more minutes.",
        "Tomato, with a little cream.",
        "In the big pot on the left.",
        "B", "Эрэгтэй шөл бэлэн болсон уу гэж асууж байна. B «үгүй» гэж хэлэхгүй ч дахиад таван минут гэж хараахан "
             "болоогүйг ойлгуулсан. A-д «ready» нь явахад бэлэн гэсэн өөр утгатай, C ямар шөл гэдгийг хэлсэн."),
    lcr("F-US", "Where did you put my keys?",
        "I locked the door before we went out this morning.",
        "About an hour ago.",
        "They're very heavy.",
        "On the hook by the front door.",
        "D", "«Where» гэж түлхүүрийг хаана тавьсныг асууж байна. Зөвхөн D газрыг хэлсэн: үүдний хаалганы дэргэдэх "
             "өлгүүрт. B хэзээ гэдгийг хэлсэн, A хаалга түгжсэн тухай өөр яриа."),
    lcr("M-AU", "Would you like to come fishing on Sunday?",
        "I'd love to, but I have to study.",
        "We caught three, and they were quite big ones.",
        "It's about two hours from here by car.",
        "Sunday the tenth.",
        "A", "Эрэгтэй ням гарагт загасчлахаар явах уу гэж урьж байна. A явмаар байгаа ч хичээлээ давтах ёстой гэж "
             "эелдгээр татгалзсан. B аль хэдийн загасчилсан тухай, C хэр хол гэдгийг хэлсэн."),
    lcr("F-UK", "That was a long meeting.",
        "Yes, at ten o'clock.",
        "About two meters.",
        "It was. I thought it would never end.",
        "In room six, on the second floor.",
        "C", "Эмэгтэй хурал удаан үргэлжилсэн гэж сэтгэгдлээ хэлж байна. C санал нийлж, хэзээ ч дуусахгүй юм шиг "
             "санагдсан гэж байна. B «long»-ыг уртын хэмжээ гэж авсан, A цаг, D өрөө хэлсэн."),
    lcr("M-US", "Can I get you something to drink?",
        "I got it from the shop on the corner.",
        "No, it's mine.",
        "At six.",
        "Just water, thanks.",
        "D", "Эрэгтэй уух юм авчрах уу гэж санал болгож байна. D зүгээр л ус гэж хүссэнээ хэлсэн. A-д «get» нь "
             "худалдаж авах тухай, B хэнийх болохыг хэлсэн нь асуултад таарахгүй."),
    lcr("F-AU", "Who left the lights on in the kitchen?",
        "It was me, sorry.",
        "The light switch is by the door.",
        "At about eleven last night.",
        "I left my lunch in the kitchen.",
        "A", "«Who» гэж гал тогооны гэрлийг хэн асаалттай орхисныг асууж байна. A би байсан, уучлаарай гэж хариулсан. B "
             "унтраалга хаана байгааг, C хэзээ гэдгийг хэлсэн, D-д «left» нь юм мартсан тухай."),
    lcr("M-UK", "My bike has a flat tire.",
        "I feel tired after cycling up that hill.",
        "There's a pump in the hall.",
        "The flat is on the third floor.",
        "It's red.",
        "B", "Эрэгтэй дугуйны хий гарчихсан гэж асуудлаа хэлж байна. B коридорт шахуурга байгаа гэж тус болох "
             "мэдээлэл өгч байна. A «tire»-тай төстэй «tired» гэсэн үгтэй, C-д «flat» нь орон сууц гэсэн өөр утгатай."),
    conversation(
        "Listen to a conversation between two students.",
        {"Man": "M-US", "Woman": "F-AU"},
        [
            ("Man", "Look, someone left a wallet under this desk."),
            ("Woman", "Oh. Is there a name inside?"),
            ("Man", "Let me see. There's a student card. Victor Kim. And some cash, about forty dollars."),
            ("Woman", "We should take it to the office on the first floor. They keep lost things there."),
            ("Man", "Good idea. But the office closes at four, and it's ten past four now."),
            ("Woman", "Hmm. Then what about Professor Lane? She's still in the next room. She can keep it until "
                      "tomorrow."),
            ("Man", "I'd feel better if the owner knew today. His card has a student email address. I'll write to "
                    "him and say the professor has it."),
            ("Woman", "Perfect. You write the email, and I'll take the wallet to her now."),
        ],
        [
            q("Why don't the students take the wallet to the office?",
              "The office is too far away.",
              "The wallet has no name in it.",
              "The office has already closed for the day.",
              "The office does not keep money.",
              "C", "detail",
              "Алдсан эд зүйлийг нэг давхрын албанд хадгалдаг ч тэр нь дөрвөн цагт хаадаг, одоо дөрөв арав болж байна. "
              "Түрийвчинд оюутны үнэмлэх байсан тул нэргүй гэсэн B буруу.",
              "But the office closes at four, and it's ten past four now."),
            q("How will the owner learn where his wallet is?",
              "The man will send him a message.",
              "The professor will announce it in class tomorrow.",
              "The woman will call him.",
              "The office will email him.",
              "A", "detail",
              "Эрэгтэй эзэн нь өнөөдөр мэдээсэй гэж хүссэн тул үнэмлэх дээрх имэйл хаягаар түрийвч профессорт байгаа "
              "гэж бичнэ гэсэн. Эмэгтэй харин түрийвчийг профессорт аваачиж өгнө.",
              "I'll write to him and say the professor has it."),
        ],
    ),
    announcement(
        "Listen to an announcement in a school gym.",
        "M-AU",
        "Listen up, please. The science fair is tomorrow, so today we set up the tables in the gym. Each team gets "
        "one table. Find the card with your team's name on it. Put your poster at the back of the table, and your "
        "model in front of it. If your project needs electricity, tell me now, because only the tables by the wall "
        "are near a plug. Please don't bring liquids today. Bring them tomorrow morning, so nothing gets spilled "
        "overnight. Doors open to parents at ten, so be here by nine.",
        [
            q("Why is the teacher speaking to the students?",
              "To announce the winners of the science fair",
              "To explain how the projects will be judged",
              "To ask parents to come early",
              "To tell teams how to prepare their tables",
              "D", "purpose",
              "Шинжлэх ухааны үзэсгэлэн маргааш болох тул өнөөдөр спорт зааланд ширээгээ засна. Багш зурагт хуудас, "
              "загвараа хаана тавих, цахилгаан, шингэн зүйлийн талаар заавар өгсөн.",
              "The science fair is tomorrow, so today we set up the tables in the gym."),
            q("What should a team do if its project needs electricity?",
              "Bring a long cable tomorrow morning",
              "Tell the teacher today",
              "Put the model at the back of the table",
              "Choose any table in the gym",
              "B", "detail",
              "Зөвхөн хана дагуух ширээнүүд залгуурт ойр тул цахилгаан хэрэгтэй баг одоо багшид хэлэх ёстой. Тэгэхээр "
              "дуртай ширээгээ сонгож болохгүй.",
              "If your project needs electricity, tell me now"),
        ],
    ),
    announcement(
        "Listen to an announcement in a bookstore.",
        "F-UK",
        "Good afternoon, book lovers. The writer Clara Voss will sign books at the table on the second floor from two "
        "o'clock. The line starts at the stairs. Please do not wait near the front door, because other customers "
        "need to get in. You can bring one book from home, but if you want more books signed, you must buy them here "
        "today. She will write your name in the book, so have it ready on a piece of paper. The signing ends at four "
        "o'clock, so please join the line before three thirty.",
        [
            q("What is the main purpose of the announcement?",
              "To introduce a new book by Clara Voss",
              "To announce a sale on the second floor",
              "To explain how a book signing will be organized",
              "To tell customers the shop is closing",
              "C", "purpose",
              "Зарлагч зохиолч хоёр давхарт хоёр цагаас номд гарын үсэг зурна гээд, дараалал хаанаас эхлэх, хэдэн ном "
              "авчирч болох, хэзээ дуусахыг тайлбарласан. Шинэ ном, хямдралын тухай яриагүй.",
              "The line starts at the stairs."),
            q("What must people do if they want two books signed?",
              "Bring both of them from home in a bag",
              "Stand in the line twice, once for each book",
              "Come back at four",
              "Buy at least one of them in the shop",
              "D", "detail",
              "Гэрээсээ зөвхөн нэг ном авчирч болно, илүү ном дээр гарын үсэг зуруулах бол тэдгээрийг өнөөдөр эндээс "
              "худалдаж авах ёстой. Тэгэхээр хоёр номын дор хаяж нэгийг нь дэлгүүрээс авна.",
              "You can bring one book from home, but if you want more books signed, you must buy them here today."),
        ],
    ),
    announcement(
        "Listen to an announcement at the start of a campus tour.",
        "M-US",
        "Hi, everyone, and welcome. My name is Leo, and I'm your guide today. The tour takes about one hour. We "
        "start here at the main gate and walk to the library first. After that, we visit the science building and a "
        "student room in North Hall. We finish at the dining hall, where you can have lunch with your free ticket. "
        "Please stay together, because the campus is big. And ask me anything. I'm a second-year student, so I "
        "remember being new. One thing. We can't go inside the sports center today, because there is a game.",
        [
            q("Why is the guide speaking to the group?",
              "To describe the plan for a visit",
              "To invite visitors to watch a game at the sports center",
              "To sell lunch tickets",
              "To welcome new teachers",
              "A", "purpose",
              "Хөтөч аялал нэг цаг орчим үргэлжилнэ гээд, хаанаас эхэлж, юу юу үзэж, хаана дуусахыг дарааллаар нь "
              "хэлсэн. Спортын төвд тоглолттой тул харин ч орж чадахгүй гэсэн.",
              "We start here at the main gate and walk to the library first."),
            q("Where will the tour end?",
              "At the main gate, where it began",
              "In a student room in North Hall",
              "At the place where visitors can eat",
              "Inside the sports center",
              "C", "detail",
              "Аялал хоолны танхимд дуусна, тэнд зочид үнэгүй тасалбараараа үдийн хоол идэж болно. Гол хаалга бол "
              "эхлэх цэг, Норт Холл бол дундын зогсоол.",
              "We finish at the dining hall, where you can have lunch with your free ticket."),
        ],
    ),
]

UPPER = [
    lcr("F-UK", "I'd have thought a deadline that's been on the calendar since September would hardly come as a "
                "surprise.",
        "You're right. I've no excuse.",
        "September is usually the busiest month for the whole department.",
        "The calendar is on the wall beside the photocopier.",
        "What a surprise!",
        "A", "«I'd have thought ... would hardly come as a surprise» гэдэг нь есдүгээр сараас мэдэгдэж байсан "
             "хугацааг мартсанд тавьсан далд зэмлэл. A бурууг хүлээж, надад шалтаг алга гэж байна. B, C нь "
             "«September», «calendar» гэсэн үгийг давтсан төдий, D зэмлэлийг огт ойлгоогүй хариу."),
    lcr("M-US", "I don't want to sound ungrateful, but I'm not sure a third round of comments will make this chapter "
                "any better.",
        "The third round usually starts just after the interval ends.",
        "I'm very grateful for the lift.",
        "Understood. Shall we call it finished and move on to the next?",
        "It sounds better on the radio.",
        "C", "«I don't want to sound ungrateful, but ...» гэж эрэгтэй талархалгүй сонсогдохыг хүсэхгүй ч гурав дахь "
             "удаагийн засвар хэрэггүй гэж эелдгээр татгалзаж байна. C ойлголоо гээд бүлгийг дууссанд тооцож "
             "дараагийнх руу оръё гэж байна. A «round»-ыг тэмцээний үе гэж ойлгосон."),
    lcr("F-AU", "Correct me if I'm wrong, but weren't the travel costs meant to come out of the conference budget, not "
                "ours?",
        "The conference came out in the spring, and ours came a little later.",
        "I corrected it twice.",
        "Travel is cheaper by coach.",
        "They were. I'll take it up with finance this afternoon.",
        "D", "«Correct me if I'm wrong, but ...» гэж эмэгтэй аяллын зардлыг манай биш, хурлын төсвөөс гаргах ёстой "
             "байсан гэж эелдгээр гомдол гаргаж байна. D тийм байсан гэж хүлээн зөвшөөрч, санхүүгийн албатай ярина "
             "гэж байна. A «come out»-ыг хэвлэгдэн гарах гэж ойлгосон."),
    conversation(
        "Listen to a conversation between a student worker and his supervisor at a library.",
        {"Student": "M-AU", "Supervisor": "F-US"},
        [
            ("Student", "Ms. Petrakis, do you have a moment? It's about my hours in December."),
            ("Supervisor", "Go ahead, Idris."),
            ("Student", "I'm on the desk fifteen hours a week, and with four exams, I just can't manage that during "
                        "the two weeks of finals. I was hoping to drop to six."),
            ("Supervisor", "I see. You realize finals are exactly when we're busiest. Everyone wants those two "
                           "weeks off."),
            ("Student", "I know, and I'm not asking for them off. I'd still do Sunday evenings, which nobody else "
                        "wants."),
            ("Supervisor", "That's true, nobody does. Hmm. I'll be frank. Last year two students cut their hours in "
                           "December and then simply didn't come back in January. I held their places for nothing."),
            ("Student", "I wouldn't do that. I need this job next term."),
            ("Supervisor", "I believe you. So here's what I can offer. Six hours a week for those two weeks, "
                           "including both Sundays. In return, you put in writing that you'll take your full "
                           "fifteen from the first week of January, and you find one classmate who can fill in for "
                           "a few of your other hours."),
            ("Student", "I think I know someone. I'll ask her tonight and bring you the note tomorrow."),
        ],
        [
            q("Why does the supervisor mention two students from last year?",
              "To suggest that he would be happier leaving the job, as they were",
              "To explain why she is cautious about granting his request",
              "To show that reduced hours are routine",
              "To blame him for their behavior",
              "B", "function",
              "Өнгөрсөн жил хоёр оюутан арван хоёрдугаар сард цагаа багасгаад нэгдүгээр сард эргэж ирээгүй, удирдагч "
              "тэдний байрыг дэмий хадгалсан. Үүгээр тэр яагаад шууд зөвшөөрөхгүй, бичгээр амлалт шаардаж байгаагаа "
              "тайлбарласан.",
              "Last year two students cut their hours in December and then simply didn't come back in January."),
            q("What is one condition of the supervisor's offer?",
              "The student must work every Sunday evening until the end of January.",
              "The student must give up his place at the desk to a classmate next term.",
              "The student must take all four exams before the two weeks begin.",
              "The student must promise in writing to resume full hours.",
              "D", "detail",
              "Удирдагч хоёр долоо хоногт зургаан цаг ажиллахыг зөвшөөрөхдөө нэгдүгээр сарын эхний долоо хоногоос бүтэн "
              "арван таван цагаа авна гэдгээ бичгээр амлахыг шаардсан. Ангийн найз нь зөвхөн энэ хооронд зарим цагийг "
              "нь орлоно, байрыг нь авахгүй.",
              "you put in writing that you'll take your full fifteen from the first week of January"),
        ],
    ),
    announcement(
        "Listen to an announcement at a meeting for second-year students.",
        "M-UK",
        "Good morning. I'm from the Registrar's Office, with news that concerns everyone in this room. From this "
        "semester, you may choose to take one course per term on a pass or fail basis, up to four courses over your "
        "whole degree. A pass earns the credits but does not count in your grade average. The idea is to let you "
        "explore a subject outside your field without fear. Now, the limits. Courses required for your major are "
        "excluded, and so are courses you are repeating. You must make the choice by the end of the sixth week, and "
        "once made, it cannot be reversed. Think about that carefully. If you later earn an excellent grade, your "
        "transcript will still show only a pass. And some graduate schools and scholarship boards look less kindly "
        "on a transcript with several of them.",
        [
            q("What is the main purpose of the announcement?",
              "To warn students that their grade averages have been falling lately",
              "To explain how to apply to graduate school",
              "To introduce a grading option and the restrictions that come with it",
              "To announce a registration deadline",
              "C", "purpose",
              "Зарлагч энэ улирлаас нэг хичээлийг «тэнцсэн эсвэл тэнцээгүй» гэсэн үнэлгээгээр судалж болно гээд, "
              "хязгаарлалт, сонгох эцсийн хугацаа, анхаарах зүйлийг тайлбарласан. Хугацаа бол зөвхөн нэг нөхцөл нь.",
              "you may choose to take one course per term on a pass or fail basis"),
            q("What does the speaker imply that students should consider before choosing the option?",
              "Whether the choice might count against them later",
              "Whether their professor will agree to mark their work",
              "Whether the course is required for another student's major",
              "Whether they can pay for it",
              "A", "inference",
              "Сонголтыг буцааж болохгүй, сайн дүн авсан ч дүнгийн хуудсанд зөвхөн «тэнцсэн» гэж бичигдэнэ, мөн зарим "
              "магистрын сургууль, тэтгэлгийн хороо ийм олон тэмдэглэгээг таатай хүлээж авдаггүй. Тиймээс хожим сөрөг "
              "нөлөөлж болохыг бодолцох ёстой.",
              "And some graduate schools and scholarship boards look less kindly on a transcript with several of "
              "them."),
        ],
    ),
    talk(
        "Linguistics", "The Great Vowel Shift and English spelling", "F-AU",
        "Why is English spelling such a mess? Why do we write the word name with an A, pronounce it one way, and "
        "then pronounce the A in father quite differently? Part of the answer lies in something called the Great "
        "Vowel Shift. Between roughly fourteen hundred and seventeen hundred, the long vowels of English changed "
        "their pronunciation, one after another, like people moving up a row of seats. Let me give you a feel for "
        "it. Before the shift, the word bite sounded roughly like our word beet. The word meet, as in meet a "
        "friend, sounded closer to mate. And mouse sounded like moose. In each case, the tongue moved higher in the "
        "mouth, and the two vowels that were already at the top had nowhere to go, so they broke into gliding "
        "sounds. Now, here's the unlucky coincidence. Printing arrived in England in the fourteen seventies, right "
        "in the middle of all this. Printers needed consistent spellings, and they tended to fix the ones they knew, "
        "which reflected the older pronunciation. Speech kept moving. Spelling largely stood still. So in a sense, "
        "when you write English, you're writing the sounds of five or six hundred years ago. Two cautions, though. "
        "First, don't blame the shift for everything. The silent K in knee, for instance, has nothing to do with "
        "it. That's a separate sound that was simply dropped later. Second, if you ask why the shift happened, "
        "you'll get several answers. Some scholars point to people from different regions mixing in London. Others "
        "think speakers were imitating, or avoiding, the accents of particular social groups. I'll be "
        "straightforward with you. Nobody has settled it. And the change wasn't even uniform. In parts of northern "
        "England and Scotland, some of the old vowels survive in local speech to this day.",
        [
            q("What is the talk mainly about?",
              "How printers in London chose which regional accent they would follow",
              "How a change in pronunciation helps explain English spelling",
              "Why northern English differs from Scots",
              "How silent letters came to be dropped",
              "B", "main_idea",
              "Илтгэгч англи хэлний зөв бичих дүрэм яагаад замбараагүй вэ гэсэн асуултаар эхэлж, урт эгшгүүдийн дуудлага "
              "өөрчлөгдсөн атал бичлэг нь хуучнаараа үлдсэнийг хариултын нэг хэсэг гэж тайлбарласан."),
            q("According to the professor, why does English spelling often reflect older pronunciations?",
              "Printers deliberately chose spellings that looked more learned.",
              "Scholars restored the spellings of the fourteenth century.",
              "Writers copied Scottish usage.",
              "Spellings were fixed while speech went on changing.",
              "D", "detail",
              "Хэвлэл Англид эгшгийн шилжилтийн яг дундуур нэвтэрсэн. Хэвлэгчид өөрсдийн мэддэг, хуучин дуудлагыг "
              "тусгасан бичлэгийг тогтоосон бөгөөд яриа өөрчлөгдсөөр байхад бичлэг бараг хөдлөөгүй.",
              "Speech kept moving. Spelling largely stood still."),
            q("Why does the professor mention the letter K in the word \"knee\"?",
              "To show the shift has limits as an explanation",
              "To give an example of a vowel that moved higher in the mouth",
              "To illustrate a spelling that the early printers invented",
              "To show how Scottish speech keeps older consonants",
              "A", "function",
              "Илтгэгч бүх зүйлд эгшгийн шилжилтийг бүү буруутга гэж анхааруулаад, «knee» гэдэг үгийн дуудагддаггүй K "
              "нь үүнтэй огт холбоогүй, хожим зүгээр л орхигдсон тусдаа авиа гэж жишээ татсан.",
              "First, don't blame the shift for everything."),
            q("What is the professor's attitude toward explanations of why the shift occurred?",
              "She is fully confident that migration to London was the single cause.",
              "She thinks the question is not worth asking.",
              "She finds several of them plausible but regards the question as unresolved.",
              "She believes that printing caused it.",
              "C", "attitude",
              "Илтгэгч Лондонд өөр өөр нутгийн хүмүүс холилдсон, нийгмийн бүлгийн аялгыг дуурайсан эсвэл зайлсхийсэн "
              "гэх мэт хэд хэдэн тайлбарыг дурдаад, «хэн ч үүнийг эцэслэн шийдээгүй» гэж шулуухан хэлсэн.",
              "Nobody has settled it."),
        ],
    ),
    talk(
        "Economics", "Moral hazard", "M-US",
        "Suppose I rent you a car and tell you that whatever happens to it, scratches, dents, anything, you won't pay "
        "a cent. Will you drive it exactly as carefully as your own? Be honest. Economists have a name for the "
        "difference. Moral hazard. It's the tendency to take more risk when someone else will bear the cost. The "
        "term comes from the insurance business, and the classic cases are there. Insure a bicycle against theft, "
        "and the owner may get a little lazier about locking it. Notice what makes this possible. The insurer can't "
        "watch you. If the company could see every time you left the bike unlocked, it could simply charge you for "
        "it. Because it can't, it looks for ways to keep you a little bit exposed. That's what a deductible is. You "
        "pay the first few hundred dollars of any loss, so you still have a reason to be careful. The idea goes well "
        "beyond insurance. If a government is expected to rescue large banks, bankers may gamble more freely. Now, "
        "two warnings. First, the word moral misleads people. Economists aren't accusing anyone of wickedness. The "
        "behavior is an ordinary response to incentives. Second, and I think this matters more, the effect is often "
        "smaller than the theory suggests. People with car insurance still don't want to crash, because an accident "
        "costs you time, pain and worry that no policy repays. And take health coverage. In a large American "
        "experiment in the nineteen seventies, people who had to pay part of each bill did seek less care. But they "
        "cut back on treatment that doctors judged valuable about as much as on treatment that wasn't. So was the "
        "extra care, under full coverage, really waste? Not all of it, clearly. I'd treat moral hazard as a real "
        "force, but one to be measured case by case, not assumed.",
        [
            q("What is the talk mainly about?",
              "What moral hazard is, and its limits",
              "Why insurance companies refuse to cover bicycles",
              "How governments decide which banks to rescue",
              "Why deductibles have risen in recent decades",
              "A", "main_idea",
              "Илтгэгч эхлээд ёс суртахууны эрсдэл гэж юу болохыг даатгал, банкны жишээгээр тайлбарлаад, дараа нь энэ "
              "нөлөө онолын таамагласнаас ихэвчлэн бага байдаг гэсэн хоёр анхааруулга хэлсэн."),
            q("Why does the professor point out that an insurer cannot watch its customers?",
              "To argue that insurance companies ought to monitor customers",
              "To explain why insurers must leave customers with some of the risk",
              "To show that most customers are dishonest",
              "To explain why bicycles get stolen",
              "B", "function",
              "Даатгагч үйлчлүүлэгч бүрийн болгоомжгүй үйлдлийг харж чадвал түүнд нь төлбөр ногдуулах байсан. Харж "
              "чадахгүй тул үйлчлүүлэгчийг бага зэрэг эрсдэлтэй үлдээх арга хайдаг; хохирлын эхний хэсгийг өөрөө "
              "төлөх нөхцөл нь үүний жишээ.",
              "Because it can't, it looks for ways to keep you a little bit exposed."),
            q("What does the professor imply about the health insurance experiment?",
              "It proved that full coverage has no effect on how much care is used.",
              "It showed that patients can tell which treatments are valuable.",
              "It casts doubt on the view that extra care is simply waste.",
              "It was badly designed.",
              "C", "inference",
              "Төлбөрийн нэг хэсгийг өөрөө төлдөг хүмүүс эмчилгээг бага авсан ч хэрэгтэй, хэрэггүй эмчилгээг бараг "
              "адилхан танасан. Тэгэхээр бүрэн даатгалтай үеийн нэмэлт эмчилгээ бүгд үрэлгэн байгаагүй гэж илтгэгч "
              "дүгнэсэн. Өвчтөн ялгаж чаддаг гэсэн B эсрэг санаа.",
              "But they cut back on treatment that doctors judged valuable about as much as on treatment that "
              "wasn't."),
            q("What is the professor's overall view of moral hazard?",
              "It is the most powerful idea in economics and applies everywhere equally.",
              "It is a myth invented by insurers.",
              "It mainly reflects dishonesty.",
              "It exists, but its size has to be established in each situation.",
              "D", "attitude",
              "Илтгэгч ёс суртахууны эрсдэлийг бодит хүч гэж үздэг ч түүнийг урьдчилан таамаглах биш, тохиолдол бүрд "
              "хэмжих ёстой гэж төгсгөлд хэлсэн. Мөн энэ нь шударга бус зан биш, урамшууллын энгийн хариу үйлдэл гэсэн.",
              "I'd treat moral hazard as a real force, but one to be measured case by case, not assumed."),
        ],
    ),
]

TEST = {
    "number": 5,
    "summary": "REM нойрны үеийн тархи, хөргүүртэй вагон ба хоол хүнс, эгшгийн их шилжилт, ёс суртахууны эрсдэл",
    "router": ROUTER,
    "lower": LOWER,
    "upper": UPPER,
}
