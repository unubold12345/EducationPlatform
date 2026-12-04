"""TOEFL Listening Lab test 04."""

from parts import announcement, conversation, lcr, q, talk

ROUTER = [
    lcr("M-US", "When did you start learning the cello?",
        "My aunt lent me hers for the first few years.",
        "At the music school near the old bridge.",
        "When I was about nine.",
        "Twice a week.",
        "C", "«When» гэж виолончель хөгжим хэзээ сурч эхэлснийг асууж байна. Зөвхөн C цаг хугацаа хэлсэн: ес орчим "
             "настайдаа. B хаана, D хэр ойр ойрхон гэдгийг хэлсэн, A хөгжмөө хэнээс авсныг ярьсан."),
    lcr("F-AU", "Do you know if the post office sells envelopes?",
        "I sent it by express mail on Tuesday.",
        "Only the padded kind.",
        "It opens at half past eight, I think.",
        "The office is on the second floor.",
        "B", "Эмэгтэй шуудан дугтуй зардаг эсэхийг асууж байна. B «тийм» гэж хэлэхгүй ч зөвхөн зөөлөвчтэй төрлийг "
             "зардаг гэж хариулсан. A юм илгээсэн тухай, C нээх цаг, D байршлыг хэлсэн нь өөр асуултын хариу."),
    lcr("M-UK", "How come the bakery was shut this morning?",
        "It shuts at six in the evening.",
        "I came by bicycle this morning, along the river path.",
        "The owner's away at a wedding until Thursday, apparently.",
        "Two loaves and a dozen rolls.",
        "C", "«How come» гэдэг нь «яагаад» гэсэн үг; талхны газар өнөө өглөө яагаад хаалттай байсныг асууж байна. "
             "Зөвхөн C шалтгаан хэлсэн: эзэн нь хуриманд явсан. A хаах цаг, B «come»-ыг ирэх гэж авч хэрхэн ирснээ "
             "хэлсэн."),
    lcr("F-US", "I'm completely in the dark about what's on tomorrow's quiz.",
        "It's dark because the bulb in the hallway burned out again.",
        "I quit the team last year.",
        "Tomorrow is the twelfth.",
        "Chapters four and five. She said so on Monday.",
        "D", "«In the dark» гэдэг нь огт мэдэхгүй байна гэсэн хэлц; эмэгтэй маргаашийн шалгалтад юу орохыг мэдэхгүй "
             "байна. D дөрөв, тавдугаар бүлэг гэж хэрэгтэй мэдээллийг өгч байна. A хэлцийг харанхуй гэж шууд утгаар "
             "нь авсан, B «quiz»-тэй төстэй «quit» гэсэн үгтэй."),
    lcr("M-AU", "You've tried that Ethiopian place by the station, haven't you?",
        "Twice. Get the lentil stew if you go.",
        "The station is closed.",
        "I've been trying to reach the station manager all morning.",
        "It's a nice place to live.",
        "A", "Эрэгтэй буудлын дэргэдэх рестораныг чи үзсэн биз дээ гэж асууж байна. A «тийм» гэж хэлэлгүй, хоёр удаа "
             "очсон гээд юу захиалахыг зөвлөж байна. C «try»-ийг оролдох гэж, D «place»-ийг амьдрах газар гэж өөр "
             "утгаар авсан."),
    lcr("F-UK", "These boxes aren't going to carry themselves up three flights of stairs.",
        "I carry mine in a little case on my belt.",
        "The flight was delayed for three hours because of snow.",
        "All right, I'll take the heavy one.",
        "They're made of cardboard.",
        "C", "Эмэгтэй «хайрцагнууд өөрсдөө гурван давхар өгсөхгүй шүү дээ» гэж тусал гэдгээ шууд бус, ёжтой хэлж "
             "байна. C ойлгоод хүндийг нь авъя гэж байна. B-д «flight» нь нислэг гэсэн өөр утгатай, D зөвхөн "
             "хайрцгийн тухай."),
    lcr("M-US", "Looks like someone's parked right across our driveway again.",
        "That's the third time this week. I'll go and knock next door.",
        "I drove across the country once.",
        "It's a way to save money.",
        "The park is lovely at this time of year, isn't it?",
        "A", "Эрэгтэй хэн нэгэн дахиад л манай хашааны гарцыг хааж машинаа тавьсан байна гэж бухимдаж байна. A энэ "
             "долоо хоногт гурав дахь удаа гээд хөршийнх рүү очиж хэлнэ гэж хариу үйлдэл үзүүлж байна. D «park»-ыг "
             "цэцэрлэгт хүрээлэн гэж авсан."),
    lcr("F-AU", "I'm trying to cut down on coffee, so don't tempt me.",
        "I cut it down the middle with scissors.",
        "The coffee shop is down the hill.",
        "Tea, then?",
        "It tastes better with a little sugar.",
        "C", "«Cut down on» гэдэг нь багасгах гэсэн үг; эмэгтэй кофегоо багасгаж байгаа тул битгий санал болго гэж "
             "байна. C тэгвэл цай уух уу гэж өөр зүйл санал болгож байна. A «cut»-ыг хайчлах гэж шууд утгаар нь "
             "авсан, D харин ч кофе уухыг дэмжсэн."),
    lcr("M-UK", "Shouldn't the caretaker have unlocked the music rooms by now?",
        "I locked my bike to the fence behind the hall.",
        "The room holds about forty people.",
        "He's usually late on Mondays.",
        "I should have practiced more this week.",
        "C", "Эрэгтэй жижүүр одоо хөгжмийн өрөөнүүдийг онгойлгосон байх ёстой биш үү гэж гайхаж байна. C тэр даваа "
             "гарагт ихэвчлэн хоцордог гэж учрыг нь тайлбарлаж байна. A, D нь «lock», «should have» гэсэн үгийг "
             "давтсан ч асуултад хариулаагүй."),
    lcr("F-US", "I'd love to come to your reading, but I've got a shift at the clinic that night.",
        "I love reading on the night bus.",
        "The clinic is two streets from the square.",
        "I got it that night.",
        "That's a shame. I'll save you a signed copy, then.",
        "D", "Эмэгтэй номын уншлагад чинь очмоор байгаа ч тэр орой ажилтай гэж эелдгээр татгалзаж байна. D харамсаж, "
             "гарын үсэгтэй ном үлдээе гэж байна. A «reading»-ийг ном унших гэж, B зөвхөн «clinic» гэсэн үгийг "
             "давтсан."),
    lcr("M-AU", "Don't quote me on this, but I heard the bookshop's closing down in the spring.",
        "I can quote the first lines of that poem from memory.",
        "It closes at nine on weekdays and six on Sundays.",
        "Really? It's been there for decades.",
        "Spring is my favorite.",
        "C", "«Don't quote me on this» гэдэг нь бүрэн итгэлтэй биш ч гэсэн үг; эрэгтэй номын дэлгүүр хавар бүрмөсөн "
             "хаагдах гэнэ гэсэн сураг дамжуулж байна. C гайхаж, олон арван жил байсан газар шүү дээ гэж байна. B "
             "«closing down»-ыг өдөр тутмын хаах цаг гэж ойлгосон."),
    lcr("F-UK", "I don't mean to pry, but is everything all right between you and your lab partner?",
        "Everything is on the left.",
        "The lab is right between the library and the parking lot.",
        "I don't mean it.",
        "We had a disagreement, but it's sorted now.",
        "D", "«I don't mean to pry, but ...» гэдэг нь хувийн юм ухах гээгүй ч гэж эелдгээр асуух хэллэг; эмэгтэй "
             "хамтрагчтайгаа эвтэй байгаа эсэхийг асууж байна. D маргалдсан ч одоо зүгээр гэж хариулсан. B "
             "«between»-ийг байршил гэж шууд утгаар нь авсан."),
    conversation(
        "Listen to a conversation in a campus mail room.",
        {"Student": "M-AU", "Clerk": "F-US"},
        [
            ("Student", "Hi. I got a notice about a package, but I've been away on a field course since last "
                        "Wednesday."),
            ("Clerk", "Let me look. Reyes, box three eighteen? Here it is. It arrived on the ninth, and we only hold "
                      "packages for five days. It was due to go back to the sender this afternoon."),
            ("Student", "This afternoon? So I'm just in time."),
            ("Clerk", "You are. But I should warn you, one corner of the box is crushed, and it looks as if it got "
                      "wet."),
            ("Student", "Oh no. It's a pair of hiking boots, so maybe they're fine."),
            ("Clerk", "Maybe. Here's my advice. Open it here, at the counter, before you sign. If something's wrong, "
                      "I'll note it on the form. Once you sign and walk out, it's much harder to claim."),
            ("Student", "Good to know. Let's open it. And next time, can you hold things longer if I'm away?"),
            ("Clerk", "Up to three weeks, but you have to fill in a hold request before you leave, not after."),
        ],
        [
            q("Why does the clerk advise the student to open the package at the counter?",
              "The mail room needs the box back to return it to the sender.",
              "Damage can be recorded before he accepts the delivery.",
              "The boots may be the wrong size.",
              "He has not shown his notice yet.",
              "B", "detail",
              "Хайрцгийн нэг булан няцарсан, норсон бололтой. Гарын үсэг зурахаас өмнө лангуун дээр нээвэл ажилтан "
              "гэмтлийг маягтад тэмдэглэнэ; гарын үсэг зураад гарсны дараа нэхэмжлэхэд хамаагүй хэцүү болно.",
              "If something's wrong, I'll note it on the form."),
            q("What can be inferred about the next time the student goes away?",
              "His packages will be kept automatically for three weeks.",
              "His packages will be returned after five days whatever he does.",
              "He will need to arrange a longer hold in advance.",
              "He will ask a friend to collect them.",
              "C", "inference",
              "Илгээмжийг гурван долоо хоног хүртэл хадгалж болох ч хүсэлтийг явахаасаа өмнө бөглөх ёстой, дараа нь "
              "биш. Тэгэхээр автоматаар уртасгахгүй, оюутан өөрөө урьдчилж зохицуулах хэрэгтэй.",
              "Up to three weeks, but you have to fill in a hold request before you leave, not after."),
        ],
    ),
    conversation(
        "Listen to a conversation between two students.",
        {"Woman": "F-UK", "Man": "M-US"},
        [
            ("Woman", "Have you registered for chemistry yet? I can't decide between the eight a.m. section and the "
                      "one at six in the evening."),
            ("Man", "Me neither. The morning one is taught by Dr. Ibarra, and everyone says she explains things "
                    "brilliantly."),
            ("Woman", "But eight o'clock, three days a week? I'm barely awake before ten."),
            ("Man", "The evening section has its own problem, though. A graduate student teaches it, and its lab "
                    "is on Friday night."),
            ("Woman", "Friday night. Ugh. I work at the theater on Fridays."),
            ("Man", "Could you change your hours?"),
            ("Woman", "Not easily. Fridays are when they need everyone."),
            ("Man", "Then the evening one is out for you."),
            ("Woman", "I suppose it is. So it's alarm clocks and strong coffee. What about you?"),
            ("Man", "I was leaning toward the evening, to be honest. But if you're in the morning section, we could "
                    "study together. That settles it for me."),
            ("Woman", "Good. Then let's both register tonight, before it fills up."),
        ],
        [
            q("Why does the woman rule out the evening section?",
              "Its lab clashes with her job.",
              "It has already filled up with other students.",
              "It is taught by a graduate student instead of a professor.",
              "She studies badly late in the day.",
              "A", "detail",
              "Оройн ангийн лаборатори баасан гарагийн орой болдог, харин эмэгтэй баасан гарагт театрт ажилладаг бөгөөд "
              "цагаа солих амаргүй. Ахисан түвшний оюутан заадаг гэдгийг эрэгтэй дурдсан ч энэ нь эмэгтэйн шалтгаан "
              "биш.",
              "I work at the theater on Fridays."),
            q("Why does the man choose the morning section in the end?",
              "He has heard that the morning instructor grades more gently.",
              "He would rather be in the same class as someone he can study with.",
              "He is busy on Friday nights.",
              "He likes getting up early.",
              "B", "inference",
              "Эрэгтэй уг нь оройн анги руу хэлбийж байсан. Гэвч эмэгтэй өглөөний ангид орох болсон тул хамт хичээл "
              "давтаж болно гээд «үүгээр шийдэгдлээ» гэсэн. Багшийн дүн тавих талаар юу ч яриагүй.",
              "But if you're in the morning section, we could study together. That settles it for me."),
        ],
    ),
    conversation(
        "Listen to a conversation between a student and a professor.",
        {"Student": "F-AU", "Professor": "M-UK"},
        [
            ("Student", "Professor Lindahl, could I ask about the group project? Our report got eighty-five, but my "
                        "own mark is only seventy-eight."),
            ("Professor", "Thirty percent of each mark comes from the peer evaluations, and your teammates rated "
                          "your contribution lower than each other's."),
            ("Student", "But I wrote the entire methods section. That was a third of the report."),
            ("Professor", "I don't doubt it. The ratings weren't about the amount of writing, though. Two of them "
                          "mentioned the meetings."),
            ("Student", "I missed three because of my job. I told them I'd work on my part separately."),
            ("Professor", "And you delivered it. But a group mark also reflects the planning and the decisions. If "
                          "you weren't in the room, they made those without you."),
            ("Student", "So there's nothing to be done."),
            ("Professor", "Not about this mark. I won't overrule your teammates. But for the second project, tell "
                          "me about a clash in advance, and I'll put you in a group that meets when you're free."),
            ("Student", "That starts next week. I'll email you my work hours today."),
        ],
        [
            q("According to the professor, why was the student's mark lower than her teammates' marks?",
              "Her section of the report contained the most errors.",
              "She handed in the methods section after the deadline.",
              "Her partners judged that she took less part in the group's shared work.",
              "The professor disliked her writing.",
              "C", "detail",
              "Дүнгийн гучин хувь нь багийн гишүүдийн харилцан үнэлгээнээс бүрддэг бөгөөд тэд оюутны оролцоог доогуур "
              "үнэлсэн. Шалтгаан нь бичсэн хэмжээ биш, гурван уулзалтад ирээгүй, төлөвлөлт, шийдвэрт оролцоогүй явдал.",
              "your teammates rated your contribution lower than each other's"),
            q("What does the professor imply about the second project?",
              "He will allow her to work alone if she cannot attend the group's meetings.",
              "A scheduling conflict need not hurt her mark if she reports it early.",
              "He will stop using peer evaluations.",
              "It will count for less than the first.",
              "B", "inference",
              "Профессор энэ дүнг өөрчлөхгүй ч дараагийн төсөлд цаг давхцахаа урьдчилж хэлбэл түүний завтай үед "
              "уулздаг багт оруулна гэсэн. Тэгэхээр эртхэн мэдэгдвэл ажлын цаг нь дүнд нөлөөлөхгүй; ганцаараа "
              "ажиллуулна гэж хэлээгүй.",
              "tell me about a clash in advance, and I'll put you in a group that meets when you're free"),
        ],
    ),
    conversation(
        "Listen to a conversation at a plant nursery.",
        {"Customer": "M-AU", "Assistant": "F-UK"},
        [
            ("Customer", "Hi. I'd like a plant for my dorm room, but the window faces a brick wall, so it gets "
                         "almost no sun. I liked those little cactuses by the door."),
            ("Assistant", "They're easy, but they need hours of direct sun. In your room, a cactus would slowly "
                          "starve. I'd suggest this one, a snake plant. It tolerates deep shade."),
            ("Customer", "It's not very exciting."),
            ("Assistant", "No, but it'll still be alive in June. There's also this fern, which is prettier, but "
                          "ferns want damp air and water every couple of days."),
            ("Customer", "I'm away most weekends. I'd forget."),
            ("Assistant", "Then the snake plant. Water it every two or three weeks. In fact, the usual way people "
                          "kill it is by watering too often."),
            ("Customer", "A plant I can ignore. That's more my speed. How much?"),
            ("Assistant", "Fourteen dollars with the pot. The cactus was six."),
            ("Customer", "More than I planned, but fine. I'll take it."),
        ],
        [
            q("Why does the assistant advise against a cactus?",
              "It could not get the light it needs.",
              "It needs watering more often than a busy student can manage.",
              "It is the most expensive plant in the nursery.",
              "It grows too large.",
              "A", "detail",
              "Кактус арчлахад амар ч олон цаг шууд нарны гэрэл шаарддаг. Цонх нь тоосгон хана руу харсан өрөөнд кактус "
              "аажмаар «өлсөж» үхнэ гэж худалдагч хэлсэн. Ойр ойрхон услах шаардлагатай нь ойм (fern).",
              "They're easy, but they need hours of direct sun."),
            q("What does the customer mean when he says, \"That's more my speed\"?",
              "The plant suits his habits.",
              "He wants a plant that grows quickly.",
              "He is in a hurry to leave the shop.",
              "He would prefer something cheaper.",
              "A", "inference",
              "«More my speed» гэдэг нь надад илүү тохирно гэсэн хэлц. Амралтын өдрүүдэд эзгүй, услахаа мартдаг хүнд "
              "хоёр гурван долоо хоногт нэг услахад хангалттай, «үл тоож болох» ургамал яг таарч байна; хурдтай "
              "хамаагүй.",
              "A plant I can ignore. That's more my speed."),
        ],
    ),
    announcement(
        "Listen to an announcement at the start of a guided walk in a park.",
        "F-UK",
        "Good morning, and welcome to Cedar Ridge. I'm your ranger for today's walk to Heron Falls. Before we set "
        "off, a few things. The trail is six kilometers there and back, and we'll be out for about three hours. The "
        "first part is flat, but the last stretch climbs steeply over wet rock, so if you came in sandals, I'm "
        "afraid I can't take you past the bridge. You're welcome to wait there with my colleague. Please stay behind "
        "me at all times. This isn't about speed. There are nesting birds beside the trail this month, and I know "
        "where they are. And carry out everything you carry in, including fruit peel. If the weather turns, we come "
        "back, with no argument.",
        [
            q("What is the main purpose of the announcement?",
              "To describe the birds that nest at Heron Falls",
              "To prepare walkers for a hike",
              "To explain why the trail to the falls is closed",
              "To sell tickets for a guided walk",
              "B", "purpose",
              "Байгаль хамгаалагч явган аялал эхлэхээс өмнө замын урт, хугацаа, гутал, араас нь дагаж явах, хог авч "
              "гарах зэрэг мэдэх ёстой зүйлсийг хэлсэн. Шувуудыг зөвхөн нэг дүрмийн шалтгаан болгож дурдсан.",
              "Before we set off, a few things."),
            q("Why must walkers stay behind the ranger?",
              "So that the group reaches the falls within three hours",
              "So that nobody slips on the rock",
              "So that she can count them",
              "So that they keep clear of nests only she can find",
              "D", "detail",
              "Тэр энэ нь хурдны асуудал биш гээд, энэ сард замын дэргэд шувууд үүрээ засаж байгаа, хаана байгааг нь "
              "өөрөө мэддэг гэж тайлбарласан. Нойтон хад бол сандаалтай хүмүүсийг гүүрнээс цааш авч явахгүйн шалтгаан.",
              "There are nesting birds beside the trail this month, and I know where they are."),
        ],
    ),
    announcement(
        "Listen to an announcement in a business statistics class.",
        "M-AU",
        "I have a change to announce, and I suspect most of you will like it. There will be no final exam in this "
        "course. In its place, you'll complete a take-home project. I'll post a set of real sales figures from a "
        "small company on the first of December, and you'll have ten days to analyze them and write a report of no "
        "more than eight pages. Why the switch? Frankly, last year's exam mostly tested who could calculate fastest, "
        "and that's not what analysts do. You may discuss the methods with classmates, but every word and every "
        "chart in the report must be your own. And because you now have ten days and not two hours, I'll expect "
        "more, clear reasoning, tidy charts and no careless errors.",
        [
            q("What is the main purpose of the announcement?",
              "To announce that a project will take the place of the final exam",
              "To explain how last year's final exam was graded",
              "To remind students of the date of the final exam",
              "To assign groups for a company visit in December",
              "A", "purpose",
              "Профессор энэ хичээлд улирлын шалгалт авахгүй, оронд нь гэрээр хийх төсөл өгнө гэж зарлаад, төслийн "
              "хугацаа, хэмжээ, дүрмийг тайлбарласан. Өнгөрсөн жилийн шалгалтыг зөвхөн өөрчлөлтийн шалтгаан болгож "
              "дурдсан.",
              "There will be no final exam in this course. In its place, you'll complete a take-home project."),
            q("What does the professor imply about how the project will be graded?",
              "Standards will be higher than for a timed exam.",
              "Students who work together will share a single grade.",
              "Reports longer than eight pages will earn extra credit.",
              "Speed will matter most.",
              "A", "inference",
              "Оюутнуудад хоёр цаг биш, арван хоног байгаа тул профессор илүү ихийг, тухайлбал тодорхой үндэслэл, "
              "цэвэрхэн график, болгоомжгүй алдаагүй ажил хүлээнэ гэсэн. Хурд бол түүний шүүмжилсэн хуучин шалгалтын "
              "шинж.",
              "And because you now have ten days and not two hours, I'll expect more"),
        ],
    ),
    talk(
        "Biology", "How spiders make and use silk", "F-US",
        "Let's talk about one of the most impressive materials in nature, and it comes out of the back end of a "
        "spider. Silk starts as a liquid, a thick solution of proteins stored in glands in the spider's abdomen. "
        "Now, many people assume it hardens by drying in the air, like glue. It doesn't. It turns solid as the spider "
        "pulls it out through tiny nozzles called spinnerets. The pulling itself lines up the protein molecules and "
        "locks them together. And here's something you may not know. A spider doesn't make just one kind of silk. A "
        "typical garden spider makes several, each from its own gland, each for a different job. There's dragline "
        "silk, which forms the frame of the web and the safety line the spider trails behind it. Weight for weight, "
        "it's stronger than steel. Then there's the silk of the spiral, the part that catches insects. That one "
        "isn't especially strong. It's stretchy, so a flying insect is slowed down gently instead of bouncing off. "
        "There's a soft silk for wrapping eggs, and another for wrapping prey. Which brings me to a common mistake. "
        "People tend to think silk means webs. But about half of all spider species never build a web to catch "
        "food. Jumping spiders, for example, stalk their prey like cats. Yet every one of them still makes silk, for "
        "draglines, for egg sacs, for shelters. And some young spiders let out a long thread, catch the breeze, and "
        "travel for kilometers. So silk isn't really a trap. It's a toolkit. One last thing. Silk is expensive to "
        "make, so many web builders eat the old web and recycle the protein.",
        [
            q("What is the talk mainly about?",
              "The structure of a garden spider's web",
              "The reasons why jumping spiders hunt differently from web builders",
              "The strength of steel compared with silk",
              "The production of spider silk and the many purposes it serves",
              "D", "main_idea",
              "Илтгэгч торго шингэнээс хэрхэн хатуу утас болдог, нэг аалз хэд хэдэн төрлийн торго гаргадаг, түүнийг тор "
              "төдийгүй өндөг ороох, аюулгүйн утас, аялах зэрэгт ашигладгийг ярьсан: торго бол «багаж хэрэгслийн "
              "иж бүрдэл»."),
            q("According to the professor, what makes liquid silk become solid?",
              "Drying on contact with the open air",
              "Cooling as it leaves the abdomen",
              "Mixing with a kind of natural glue",
              "Being drawn out of the body",
              "D", "detail",
              "Олон хүн торгыг цавуу шиг агаарт хатаж хатуурдаг гэж боддог ч тийм биш. Аалз түүнийг жижиг цоргоор "
              "татаж гаргах үед татах хүч нь уургийн молекулуудыг эгнүүлж, хооронд нь бэхэлдэг.",
              "It turns solid as the spider pulls it out through tiny nozzles called spinnerets."),
            q("Why does the professor mention jumping spiders?",
              "To describe a spider whose silk is unusually strong and stretchy",
              "To explain how young spiders travel long distances by air",
              "To show that silk matters even to spiders without webs",
              "To name a spider with no silk",
              "C", "function",
              "Хүмүүс торго гэхээр тор гэж боддог нь түгээмэл алдаа. Үсэрдэг аалз тор нэхдэггүй, олзоо муур шиг "
              "мөшгөдөг ч аюулгүйн утас, өндөгний уут, хоргодох байранд торго хэрэглэсээр байдаг гэдгийг жишээ болгосон.",
              "Yet every one of them still makes silk, for draglines, for egg sacs, for shelters."),
            q("What can be inferred about the silk in the spiral part of a web?",
              "It is by far the strongest of all the silks a spider makes.",
              "It would catch fewer insects if it were as stiff as dragline silk.",
              "It is used to wrap the spider's eggs.",
              "It cannot be recycled.",
              "B", "inference",
              "Спираль хэсгийн торго онцгой бат бөх биш, харин сунадаг тул нисэж ирсэн шавжийг ойж гаргалгүй зөөлөн "
              "удаашруулдаг. Тэгэхээр хэрэв хөшүүн байсан бол шавж ойж гараад цөөн баригдах байсан гэж дүгнэж болно.",
              "It's stretchy, so a flying insect is slowed down gently instead of bouncing off."),
        ],
    ),
    talk(
        "Art history", "The paint tube and painting outdoors", "M-UK",
        "When you picture an Impressionist painter, you probably imagine someone standing in a field with an easel, "
        "catching the light before it changes. What made that possible? Talent, certainly. But also a small metal "
        "tube. Let me explain. Before the eighteen forties, oil paint didn't come ready to squeeze. Painters, or "
        "their assistants, ground the pigments and mixed them with oil in the studio. For storage, the usual "
        "container was a little bag made from a pig's bladder. You pricked it with a pin to get the paint out, and "
        "after that you couldn't seal it properly. The paint dried, and sometimes the bag burst. So you can see the "
        "problem with working outside. Now, I don't want to exaggerate. Painters did sketch outdoors before this. "
        "But those were mostly small studies. The finished picture was made back in the studio. Then, in eighteen "
        "forty-one, an American painter living in London, John Rand, patented a tube of soft tin that you could "
        "squeeze and close again. A screw cap came soon after. Paint now lasted for months, and it traveled. A "
        "painter could put a dozen colors in a box, take a train to the coast, and finish a whole canvas on the "
        "beach. There was a second effect, which people often overlook. Because tube paint kept so well, "
        "manufacturers could offer a wider range of colors, including the brilliant new pigments that chemistry was "
        "producing. Renoir is reported to have said that without paint in tubes, there would have been no "
        "Impressionism. That's an overstatement, I think. The railway mattered, and so did new ideas about light. "
        "But he had a point. Sometimes a change in art begins with a change in equipment.",
        [
            q("What is the talk mainly about?",
              "How Impressionist painters learned to capture light",
              "Why painters stopped grinding their own pigments",
              "How a new container changed painting",
              "How railways brought artists to the seaside",
              "C", "main_idea",
              "Илтгэгч шахдаг төмөр тюбик зохион бүтээгдсэнээр будаг удаан хадгалагдаж, авч явахад амар болж, зураачид "
              "бүтэн зургаа гадаа зурах боломжтой болсныг тайлбарласан. Төмөр зам бол зөвхөн нэмэлт хүчин зүйл."),
            q("What was the problem with storing paint in bladders?",
              "The bladders were too heavy for a painter to carry out to the countryside.",
              "Once opened, a bladder could not be closed well enough to keep the paint usable.",
              "The bladders changed the color of the paint.",
              "Bladders were costly.",
              "B", "detail",
              "Давсгийг зүүгээр хатгаж будгаа гаргадаг байсан бөгөөд дараа нь сайн битүүмжлэх боломжгүй, будаг хатдаг, "
              "заримдаа уут нь хагардаг байв. Жин, үнийн тухай илтгэгч юу ч хэлээгүй.",
              "You pricked it with a pin to get the paint out, and after that you couldn't seal it properly."),
            q("Why does the professor say, \"I don't want to exaggerate\"?",
              "To admit that the story of the pig's bladder may not be accurate",
              "To correct the date of the patent",
              "To criticize Renoir's paintings",
              "To acknowledge that outdoor work existed before the tube",
              "D", "function",
              "Тюбикээс өмнө гадаа ажиллах хэцүү байсан гэж хэлснийхээ дараа илтгэгч хэтрүүлэхгүйн тулд зураачид өмнө нь "
              "ч гадаа ноорог зурдаг байсныг хүлээн зөвшөөрсөн. Гэхдээ тэр нь жижиг ноорог, бэлэн зургийг урландаа "
              "хийдэг байв.",
              "Painters did sketch outdoors before this."),
            q("What is the professor's view of the remark attributed to Renoir?",
              "It goes too far but contains some truth.",
              "It was probably never said by Renoir at all.",
              "It explains Impressionism better than any other account.",
              "It is simply wrong.",
              "A", "attitude",
              "Илтгэгч Ренуарын үгийг «хэтрүүлэг» гэж үзсэн, учир нь төмөр зам, гэрлийн тухай шинэ санаа ч нөлөөлсөн. "
              "Гэхдээ «түүний үгэнд үнэн бий» гээд, урлагийн өөрчлөлт заримдаа хэрэгслийн өөрчлөлтөөс эхэлдэг гэж "
              "дүгнэсэн.",
              "That's an overstatement, I think."),
        ],
    ),
]

LOWER = [
    lcr("F-US", "Which drawer are the spoons in?",
        "The top one, next to the fridge.",
        "I'd like soup, please.",
        "About six, I think.",
        "They're made of silver.",
        "A", "«Which drawer» гэж халбага аль шургуулганд байгааг асууж байна. Зөвхөн A шургуулгыг заасан: хөргөгчийн "
             "хажуугийн дээд талынх. C тоо, D юугаар хийснийг хэлсэн."),
    lcr("M-AU", "How was your trip to the mountains?",
        "By train, and then by bus for an hour.",
        "For five days in the middle of March.",
        "With my sister.",
        "Cold, but beautiful.",
        "D", "«How was ...?» гэж аялал ямар байсныг асууж байна. Зөвхөн D сэтгэгдлээ хэлсэн: хүйтэн ч үзэсгэлэнтэй. A "
             "юугаар явсан, B хэдэн өдөр, C хэнтэй явсан гэдэг өөр асуултын хариу."),
    lcr("F-UK", "Do you want me to carry one of those bags?",
        "That's kind. Take the lighter one.",
        "It's a brown leather bag.",
        "I bought them at the market on the corner yesterday.",
        "One is enough for me.",
        "A", "Эмэгтэй нэг цүнхийг чинь барьж өгөх үү гэж тусламж санал болгож байна. A баярлаад хөнгөнийг нь ав гэж "
             "зөвшөөрч байна. C хаанаас авсан, B ямар цүнх болохыг хэлсэн."),
    lcr("M-US", "What time do you finish work today?",
        "I finished the book last night.",
        "At the bank on Main Street.",
        "About six.",
        "It takes me forty minutes.",
        "C", "«What time» гэж өнөөдөр хэдэн цагт ажлаа тарахыг асууж байна. Зөвхөн C цаг хэлсэн. B хаана ажилладаг, D "
             "хэр удаан явдаг гэдгийг хэлсэн, A-д «finish» нь ном дуусгах тухай."),
    lcr("F-AU", "I'm thinking of getting a haircut.",
        "I think it's about four o'clock.",
        "I got it for my birthday, about a year ago.",
        "It was cut in half.",
        "Good idea. There's a new place near the station.",
        "D", "Эмэгтэй үсээ засуулах санаатай байгаагаа хэлж байна. D сайн санаа гээд шинэ газар зөвлөж байна. A, B, C "
             "нь «think», «get», «cut» гэсэн үгийг өөр утгаар давтсан."),
    lcr("M-UK", "Is it far to the stadium from here?",
        "The game starts at three in the afternoon.",
        "It holds about thirty thousand people.",
        "Ten minutes on foot.",
        "So far, so good.",
        "C", "Эрэгтэй цэнгэлдэх хүрээлэн эндээс хол уу гэж асууж байна. C явганаар арван минут гэж зайг хугацаагаар "
             "хэлсэн. A тоглолт эхлэх цаг, B багтаамж, D-д «so far» нь одоогоор гэсэн өөр хэллэг."),
    lcr("F-US", "Did you remember to feed the fish?",
        "Oh no. I'll do it right now.",
        "We had fish for dinner on Friday, with rice and lemon.",
        "I remember his name.",
        "Three small ones.",
        "A", "Эмэгтэй загас хооллохоо мартаагүй биз гэж асууж байна. A «өө, үгүй ээ» гээд одоо хийе гэж мартсанаа "
             "хүлээж байна. B загасаар хийсэн хоолны тухай, C зөвхөн «remember» гэсэн үгийг давтсан."),
    conversation(
        "Listen to a conversation between two students.",
        {"Woman": "F-UK", "Man": "M-AU"},
        [
            ("Woman", "We need one hour a week for our study group. When are you free?"),
            ("Man", "Let me check my timetable. Monday afternoon is good. I finish at two."),
            ("Woman", "Monday's no good for me. I have biology until four, and then I'm too tired."),
            ("Man", "What about Wednesday morning?"),
            ("Woman", "I'm free until eleven. You?"),
            ("Man", "I have math at nine, but only until ten. So ten to eleven could work."),
            ("Woman", "Ten o'clock on Wednesday. Yes. Where should we meet? The library?"),
            ("Man", "The library's quiet, but we can't talk there. Let's try the café in the science building. It's "
                    "almost empty in the morning."),
            ("Woman", "Good idea. I'll tell Mina and Paulo."),
        ],
        [
            q("Why can't the students meet on Monday afternoon?",
              "The library is too quiet then.",
              "The man finishes at two o'clock.",
              "The woman has a class.",
              "Their friends are busy that day.",
              "C", "detail",
              "Эрэгтэйд даваа гарагийн үдээс хойш тохиромжтой ч эмэгтэй дөрөв хүртэл биологийн хичээлтэй, дараа нь их "
              "ядардаг. Хоёр цагт тардаг нь саад биш, харин эрэгтэйн завтай болох цаг.",
              "I have biology until four, and then I'm too tired."),
            q("Why do the students choose the café and not the library?",
              "The café is closer to their math class.",
              "They need a place where they are allowed to speak.",
              "The library is closed on Wednesday mornings.",
              "The café is cheap.",
              "B", "detail",
              "Номын сан нам гүм ч тэнд ярьж болдоггүй, харин бүлгээрээ хичээл давтахад ярилцах хэрэгтэй. Тиймээс "
              "өглөө бараг хоосон байдаг кафег сонгосон.",
              "The library's quiet, but we can't talk there."),
        ],
    ),
    announcement(
        "Listen to an announcement on a train.",
        "F-AU",
        "Good afternoon, and welcome aboard. Please note that carriage five on this train is the quiet carriage. If "
        "you sit there, please do not make phone calls, and keep your phone on silent. You may listen to music, but "
        "only with headphones, and not loudly. Short, quiet conversations are fine. If you would like to talk freely "
        "or take a call, there are plenty of seats in carriages one to four. The café is in carriage three. We "
        "arrive in Port Elena at four ten. Thank you, and enjoy your journey.",
        [
            q("What is the main purpose of the announcement?",
              "To explain the rules of one carriage",
              "To announce that the café has just opened",
              "To ask people to move seats",
              "To tell passengers that the train will be late",
              "A", "purpose",
              "Зарлагч тавдугаар вагон нам гүм вагон гээд, тэнд утсаар ярихгүй, хөгжмийг зөвхөн чихэвчээр сонсох зэрэг "
              "дүрмийг тайлбарласан. Галт тэрэг хоцорно гэж хэлээгүй, зөвхөн хүрэх цагийг дурдсан.",
              "Please note that carriage five on this train is the quiet carriage."),
            q("What should passengers do if they want to make a phone call?",
              "Use headphones and speak in a low voice",
              "Sit in another part of the train",
              "Wait until Port Elena",
              "Go to carriage five",
              "B", "detail",
              "Чөлөөтэй ярих юм уу утсаар ярих хүмүүст нэгээс дөрөвдүгээр вагонд суудал хангалттай байгаа гэж хэлсэн. "
              "Тавдугаар вагон бол яг утсаар ярьж болохгүй газар.",
              "If you would like to talk freely or take a call, there are plenty of seats in carriages one to four."),
        ],
    ),
    announcement(
        "Listen to an announcement in a music class.",
        "M-US",
        "Before you pack up, listen, please. Next Thursday we start our music project, so everybody needs an "
        "instrument. If you have one at home, a guitar, a flute, anything, please bring it. If you don't, that is no "
        "problem. The school has twelve small drums and some keyboards, and you can borrow one for the lesson. But I "
        "need to know by Monday, so I can count them. Write your name on the list by the door, and write what you "
        "will bring or what you want to borrow. And please, put your name on your case.",
        [
            q("Why is the teacher making the announcement?",
              "To sell old school instruments",
              "To get ready for a project",
              "To invite students to a concert",
              "To teach students a new song",
              "B", "purpose",
              "Ирэх пүрэв гарагт хөгжмийн төсөл эхлэх тул хүн бүрд хөгжмийн зэмсэг хэрэгтэй. Багш хэн юу авчрах, юу "
              "зээлэхийг урьдчилан мэдэхийн тулд жагсаалтад бичихийг хүссэн.",
              "Next Thursday we start our music project, so everybody needs an instrument."),
            q("What should students do if they do not have an instrument at home?",
              "Buy a small drum before next Thursday",
              "Share a guitar with another student",
              "Stay at home",
              "Sign up to use one of the school's",
              "D", "detail",
              "Гэртээ зэмсэггүй бол зүгээр: сургууль бөмбөр, клавишт хөгжимтэй бөгөөд хичээлд зээлж болно. Гэхдээ "
              "даваа гараг гэхэд хаалганы дэргэдэх жагсаалтад юу зээлэхээ бичих ёстой.",
              "The school has twelve small drums and some keyboards, and you can borrow one for the lesson."),
        ],
    ),
    announcement(
        "Listen to an announcement at an ice rink.",
        "F-UK",
        "Attention, skaters. In five minutes, at three o'clock, we will clear the ice for fifteen minutes. Our "
        "machine needs to make the ice smooth again. When you hear the bell, please leave the ice by the nearest "
        "gate. Do not stay on the ice while the machine is working. It cannot stop quickly. This is a good time to "
        "get a hot drink upstairs. Skating starts again at three fifteen and goes on until five. Your ticket is "
        "still good after the break, so keep your wristband on.",
        [
            q("Why must skaters leave the ice at three o'clock?",
              "The rink is closing early today because of a hockey game.",
              "The surface needs to be renewed.",
              "A skating lesson is starting.",
              "The ice is melting.",
              "B", "detail",
              "Гурван цагт арван таван минутын завсарлага авч, машинаар мөсийг дахин толигор болгоно. Гулгалт гурав арван "
              "таваас үргэлжилж, тав хүртэл явна, тэгэхээр эрт хаагдахгүй.",
              "Our machine needs to make the ice smooth again."),
            q("What should skaters do with their wristbands?",
              "Keep wearing them",
              "Give them back at the gate",
              "Show them at the café upstairs",
              "Buy new ones at three fifteen",
              "A", "detail",
              "Тасалбар завсарлагын дараа ч хүчинтэй тул бугуйн тууз (wristband)-аа тайлалгүй зүүж байх ёстой. Шинээр "
              "авах шаардлагагүй.",
              "Your ticket is still good after the break, so keep your wristband on."),
        ],
    ),
]

UPPER = [
    lcr("M-US", "I can't help noticing that the cleaning schedule seems to work rather better for some of us than for "
                "others.",
        "The kitchen works better with the new oven, I find.",
        "I noticed it on the shelf above the sink.",
        "Point taken. I'll do tonight's.",
        "Some of us prefer the other brand.",
        "C", "«I can't help noticing ...» гэж эрэгтэй цэвэрлэгээний хуваарь зарим хүнд л ашигтай байна, өөрөөр хэлбэл "
             "чи бага хийж байна гэж далдуур шүүмжилж байна. C «ойлголоо» гээд өнөө оройнхыг өөрөө хийе гэж байна. A, "
             "D нь «works better», «some of us» гэсэн үгсийг давтсан төдий."),
    lcr("F-UK", "I wouldn't dream of telling you how to run your seminar, but an hour of slides without a break is "
                "asking a lot.",
        "You think I should add a pause halfway? That's fair.",
        "I dreamed I was running a seminar in an empty lecture theater.",
        "It runs for about an hour.",
        "The slides are in the park.",
        "A", "«I wouldn't dream of telling you ..., but» гэдэг нь заах гээгүй ч гэсэн эелдэг оршил бөгөөд араас нь "
             "шүүмжлэл ирнэ: нэг цаг завсарлагагүй слайд үзүүлэх нь хэтэрхий их. A үүнийг ойлгож, дундуур нь "
             "завсарлага нэмэх үү гэж хүлээн авч байна. B «dream»-ийг зүүд гэж шууд утгаар нь авсан."),
    lcr("M-AU", "Call me old-fashioned, but I'd have expected an apology before now, wouldn't you?",
        "I would. A short note was the least he could do.",
        "Old-fashioned clothes are coming back, as far as I can tell.",
        "Not before nine.",
        "I'll call you on the old number, then, at about half past four.",
        "A", "«Call me old-fashioned, but ...» гэж эрэгтэй өдийд уучлалт гуйсан байх ёстой байсан гэж гомдоллож, санал "
             "нийлэх үү гэж асууж байна. A нийлж, богино зурвас бичих нь хамгийн бага хийх ёстой зүйл байсан гэж "
             "байна. D «call»-ыг утсаар залгах гэж ойлгосон."),
    conversation(
        "Listen to a conversation between two graduate students.",
        {"Man": "M-UK", "Woman": "F-US"},
        [
            ("Man", "Before we send the draft to our adviser, Dr. Lambert, we should settle the author order. I assumed I'd go "
                    "first, since the idea for the study was mine."),
            ("Woman", "It was your idea, no question. But I ran every one of the experiments, and I wrote most of "
                      "the text."),
            ("Man", "You did a great deal, and I've said so. But the first author is usually whoever shaped the "
                    "project."),
            ("Woman", "Is it? I'd always understood it to mean whoever did the bulk of the work. And frankly, I'm "
                      "the one who goes on the job market next year."),
            ("Man", "So this is about your career."),
            ("Woman", "Partly, and I won't pretend otherwise. Isn't it partly about yours?"),
            ("Man", "Fair enough. Hmm. What about listing us as equal contributors? Some journals allow a footnote "
                    "saying so."),
            ("Woman", "They do, but one name still comes first, and that's the one people cite."),
            ("Man", "Then I don't see how we settle it between ourselves."),
            ("Woman", "Neither do I. Let's each write down what we did, plainly, and let Dr. Lambert decide. I'll "
                      "accept her call if you will."),
            ("Man", "Agreed. I'll have mine written by tomorrow."),
        ],
        [
            q("What does the woman imply when she asks, \"Isn't it partly about yours?\"",
              "The man ought to start looking for an academic job next year as well.",
              "The man's position is driven by self-interest just as much as hers is.",
              "The man has contributed nothing.",
              "The man cares little about careers.",
              "B", "inference",
              "Эрэгтэй «тэгэхээр энэ чиний карьерын тухай юм байна» гэж зэмлэсэн өнгөөр хэлэхэд эмэгтэй хэсэгчлэн тийм "
              "гэж хүлээгээд, чинийх ч бас тийм биш гэж үү гэж эргүүлж асуусан. Өөрөөр хэлбэл эрэгтэй ч өөрийн "
              "ашиг сонирхлоор маргаж байгаа; эрэгтэй ч «зөв шүү» гэж хүлээн зөвшөөрсөн.",
              "Partly, and I won't pretend otherwise. Isn't it partly about yours?"),
            q("How do the speakers decide to resolve their disagreement?",
              "By adding a footnote that says they contributed equally to the paper",
              "By letting the journal's editor choose the order of names",
              "By drawing lots",
              "By giving their adviser an account of each one's work",
              "D", "detail",
              "Тэнцүү хувь нэмэртэй гэсэн зүүлт тайлбарыг эмэгтэй хангалтгүй гэж үзсэн, учир нь нэг нэр заавал түрүүлж "
              "бичигдэнэ. Эцэст нь хоёулаа хийсэн зүйлээ тодорхой бичээд, доктор Ламбертаар шийдүүлэхээр тохирсон.",
              "Let's each write down what we did, plainly, and let Dr. Lambert decide."),
        ],
    ),
    announcement(
        "Listen to an announcement at a meeting for students who live on campus.",
        "F-AU",
        "Thank you all for coming. I'm from the Housing Office, and I want to explain how rooms will be assigned for "
        "next year, because the process has changed. Every returning student will receive a priority number by email "
        "on March the third. The numbers are random within each year group, but final-year students draw from the "
        "lowest range, so they choose first. On selection day, you log in at the time shown beside your number and "
        "pick from the rooms still available. If you want to share with a friend, link your applications "
        "beforehand. Then the pair chooses at the time of the better number. Here's what catches people out. If you "
        "miss your time, you don't lose your place entirely, but you do drop to the back of your year group. And a "
        "number can't be traded or handed to anyone else.",
        [
            q("What is the main purpose of the announcement?",
              "To describe the procedure by which students will choose rooms",
              "To announce that final-year students must leave campus housing",
              "To explain why room prices are rising",
              "To ask students to share rooms",
              "A", "purpose",
              "Зарлагч ирэх жилийн өрөө хуваарилах журам өөрчлөгдсөн гээд, дарааллын дугаар, сонголтын өдөр, найзтайгаа "
              "хамт сонгох, цагаа алдвал юу болохыг тайлбарласан. Төгсөх курсийнхэн эхэлж сонгоно, байрнаас гарахгүй.",
              "I want to explain how rooms will be assigned for next year, because the process has changed."),
            q("What can be inferred about two friends who link their applications?",
              "The friend with the worse number gains from the other's earlier slot.",
              "They are moved to the back of their year group.",
              "They each choose a room at the time shown beside their own number.",
              "They may trade numbers.",
              "A", "inference",
              "Хүсэлтээ холбосон хоёр хүн сайн дугаартай нэгнийхээ цагт хамт сонгоно. Тэгэхээр муу дугаартай нь "
              "найзынхаа эрт цагийн ачаар өөрийн ээлжээс өмнө сонгох боломжтой болно. Дугаар солилцохыг хориглосон.",
              "Then the pair chooses at the time of the better number."),
        ],
    ),
    talk(
        "Psychology", "The Dunning-Kruger effect and its critics", "M-US",
        "I'm going to start with a claim you've certainly met online. Stupid people are too stupid to know they're "
        "stupid. It's usually given a scientific label, the Dunning-Kruger effect. So let's look at what the research "
        "actually showed, and then at why some statisticians think even that may be an illusion. In nineteen "
        "ninety-nine, two psychologists, David Dunning and Justin Kruger, gave students tests of logic, grammar and "
        "humor. Afterward, each student estimated how well they'd done compared with the others. The students in the "
        "bottom quarter scored, on average, around the twelfth percentile. But they guessed they were above average, "
        "around the sixtieth. The best students, by contrast, slightly underrated themselves. The authors' "
        "explanation was neat. The skills you need to do well are the same skills you need to recognize that you're "
        "doing badly. Now, notice two things. First, the weakest students did not think they were the best. They "
        "placed themselves below where the top students placed themselves. They were overconfident, not triumphant. "
        "So the internet version is already wrong. Second, and this is the deeper criticism, think about "
        "measurement. Any test score contains some luck. And nearly everybody, at every level, tends to rate "
        "themselves as a bit above average. Put those two facts together, and what happens? People at the bottom "
        "have nowhere to err but upward, and people at the top have nowhere to err but downward. Some researchers "
        "have fed purely random numbers into the same kind of analysis and produced the famous pattern. Does that "
        "kill the effect? Dunning says no, and he points to later experiments that don't depend on that analysis. My "
        "own view is that the jury is still out. What I'm sure of is that the popular version tells you less about "
        "incompetent people than about how much we enjoy feeling superior to them.",
        [
            q("What is the talk mainly about?",
              "Why people with little skill are usually the most confident of all",
              "How two psychologists designed tests of logic, grammar and humor",
              "What a famous study found and why it is disputed",
              "Why statisticians distrust experiments in psychology",
              "C", "main_idea",
              "Илтгэгч эхлээд Даннинг, Крюгер нарын судалгаа үнэндээ юу харуулсныг, дараа нь зарим статистикч яагаад "
              "тэр үр дүнг хэмжилтийн хуурмаг гэж үздэгийг ярина гэж хэлсэн. A бол түүний няцаасан интернэт хувилбар."),
            q("What did the lowest-scoring students in the 1999 study believe about their own performance?",
              "That it was the best of anyone's in the whole group",
              "That it was close to the twelfth percentile, as it really was",
              "That it was hopeless",
              "That it was somewhat better than the average",
              "D", "detail",
              "Доод дөрөвний нэгд орсон оюутнууд дунджаар арван хоёрдугаар хувийн түвшинд байсан ч өөрсдийгөө дунджаас "
              "дээгүүр, жар орчимд гэж таамагласан. Гэхдээ өөрсдийгөө хамгийн шилдэг гэж бодоогүй гэдгийг илтгэгч "
              "онцолсон.",
              "But they guessed they were above average, around the sixtieth."),
            q("Why does the professor mention that random numbers were put through the same kind of analysis?",
              "To demonstrate how the original students' test scores had been calculated",
              "To show that the pattern might arise from the method and not from psychology",
              "To prove that Dunning invented his data",
              "To explain what a percentile is",
              "B", "function",
              "Санамсаргүй тоонуудыг ижил шинжилгээнд оруулахад алдартай хэв маяг мөн л гарсан. Энэ нь уг үр дүн хүний "
              "сэтгэл зүйгээс биш, хэмжилт, шинжилгээний аргаас үүдсэн байж болохыг харуулах гүнзгий шүүмжлэлийн "
              "баримт.",
              "Some researchers have fed purely random numbers into the same kind of analysis and produced the "
              "famous pattern."),
            q("What is the professor's position on whether the effect is real?",
              "He thinks it is a pure illusion.",
              "He is convinced that later experiments have rescued the effect.",
              "He regards the question as still unsettled.",
              "He finds the debate pointless.",
              "C", "attitude",
              "Даннинг шүүмжлэлийг хүлээн зөвшөөрдөггүй, хожмын туршилтуудыг иш татдаг гэж хэлээд, илтгэгч өөрийн "
              "бодлоор «шүүх хурал хараахан шийдээгүй», өөрөөр хэлбэл асуулт нээлттэй хэвээр гэж дүгнэсэн.",
              "My own view is that the jury is still out."),
        ],
    ),
    talk(
        "History of science", "Wegener and continental drift", "F-UK",
        "There's a comfortable story we tell about Alfred Wegener. A lone genius sees the truth, foolish experts "
        "laugh at him, and decades later he's proved right. Today I'd like to complicate that story a little. "
        "Wegener was a German meteorologist. In nineteen twelve he proposed that the continents had once been joined "
        "in a single landmass and had since drifted apart. His evidence was impressive. The coastlines of Africa and "
        "South America fit together like pieces of a puzzle. Fossils of the same small reptile turn up on both sides "
        "of the Atlantic. Rock formations match across the ocean. And there are traces of ancient glaciers in places "
        "that are now tropical. So why did most geologists reject him, for nearly half a century? It's tempting to "
        "say they were stubborn, or that they resented an outsider. There was some of that. But their main objection "
        "was a serious one. Wegener couldn't explain how a continent moves. He suggested that the continents plowed "
        "through the ocean floor, pushed by forces connected with the Earth's rotation. Physicists did the "
        "calculation, and those forces were far too weak, by a huge margin. And the critics had their own "
        "explanation for the fossils. Land bridges, they said, had once connected the continents and later sunk. "
        "What changed everything was new data, not new arguments. In the nineteen fifties and sixties, surveys of "
        "the ocean floor revealed long undersea mountain ranges where fresh rock wells up and spreads sideways. The "
        "continents don't plow through the sea floor. They ride on moving plates, sea floor and all. So was Wegener "
        "right? About the fact of movement, yes. About the mechanism, no. And his critics were wrong for a "
        "respectable reason. I'd suggest that's how science often works. A correct idea can deserve doubt until "
        "someone shows how it could possibly be true.",
        [
            q("What is the main purpose of the talk?",
              "To argue that Wegener's evidence was weaker than is usually claimed today",
              "To explain in detail how plates move across the surface of the Earth",
              "To celebrate a lone genius",
              "To give a fairer account of why a correct theory was long resisted",
              "D", "purpose",
              "Илтгэгч «ганц суут хүнийг тэнэг мэргэжилтнүүд шоолсон» гэсэн тав тухтай түүхийг төвөгтэй болгоё гээд, "
              "геологичид яагаад үндэслэлтэйгээр эргэлзсэнийг тайлбарласан. Вегенерийн нотолгоог тэр «гайхалтай» гэж "
              "үнэлсэн тул A буруу.",
              "Today I'd like to complicate that story a little."),
            q("According to the professor, what was the main scientific objection to Wegener's proposal?",
              "Its author was trained in a different science.",
              "The coastlines did not really fit together.",
              "It lacked a workable mechanism.",
              "The matching fossils had been misidentified.",
              "C", "detail",
              "Гол эсэргүүцэл нь ноцтой байсан: Вегенер тив хэрхэн хөдөлдгийг тайлбарлаж чадаагүй, түүний санал болгосон "
              "хүч физикчдийн тооцоогоор хэт сул байв. Гадны хүн гэж дургүйцсэн нь бага зэрэг байсан ч гол шалтгаан "
              "биш.",
              "But their main objection was a serious one. Wegener couldn't explain how a continent moves."),
            q("Why does the professor mention land bridges?",
              "To explain why the Atlantic is shallow",
              "To describe the way in which the continents were actually joined in the distant past",
              "To explain how reptiles crossed oceans",
              "To show that Wegener's opponents could account for some of his evidence",
              "D", "function",
              "Шүүмжлэгчид далайн хоёр талд ижил олдвор байгааг өөрөөр тайлбарладаг байсан: тивүүдийг нэгэн цагт "
              "холбож байгаад живсэн хуурай газрын гүүр. Энэ нь тэд Вегенерийн нотолгоонд өөрийн гэсэн хариулттай "
              "байсныг харуулна.",
              "And the critics had their own explanation for the fossils."),
            q("What is the professor's attitude toward the geologists who rejected Wegener?",
              "They were foolish and motivated mainly by jealousy of an outsider.",
              "They were mistaken, but their skepticism was reasonable given what was known.",
              "They secretly agreed with him.",
              "They were right about everything except the fossils.",
              "B", "attitude",
              "Илтгэгч шүүмжлэгчид «хүндэтгэх шалтгаанаар» буруудсан гэж хэлсэн: тив хөдөлдөг нь үнэн байсан ч механизм "
              "нь буруу байсан тул эргэлзэх нь зүй ёсны байв. Зөв санаа ч яаж үнэн байж болохыг харуултал эргэлзээ "
              "төрүүлж болно.",
              "And his critics were wrong for a respectable reason."),
        ],
    ),
]

TEST = {
    "number": 4,
    "summary": "Аалзны торго, тюбиктэй будаг ба гадаа зурах урлаг, Даннинг-Крюгерийн нөлөө, тивүүдийн шилжилт",
    "router": ROUTER,
    "lower": LOWER,
    "upper": UPPER,
}
