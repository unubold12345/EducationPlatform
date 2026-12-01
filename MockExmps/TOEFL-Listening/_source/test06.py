"""TOEFL Listening Lab test 06."""

from parts import announcement, conversation, lcr, q, talk

ROUTER = [
    lcr("F-US", "When does the climbing gym start its beginner sessions?",
        "It's behind the main gym, next to the tennis courts.",
        "Not until the first week of October, I believe.",
        "Yes, I climb there with my cousin most weekends.",
        "About twelve meters from floor to ceiling.",
        "B", "Авиралтын заал анхан шатны хичээлээ хэзээ эхлүүлэхийг асууж байна. Зөвхөн B цаг хугацаа хэлсэн; A нь "
             "байршил, D нь ханын өндөр буюу өөр асуултын хариу."),
    lcr("M-UK", "How did your audition for the jazz band go?",
        "It's in the basement of the music building.",
        "On Thursday afternoon at three.",
        "For the second trumpet part, I think.",
        "Hard to say. They barely looked up from their notes.",
        "D", "«How did ... go?» гэж шалгаруулалт ямар болсныг асууж байна. D нь «хэлэхэд хэцүү, тэд тэмдэглэлээсээ бараг "
             "толгой өргөөгүй» гэж сэтгэгдлээ хэлсэн. A, B, C нь хаана, хэзээ, ямар хэсэг гэсэн өөр асуултын хариу."),
    lcr("F-AU", "Excuse me, which counter do I go to for a parking sticker?",
        "The one at the far end, by the door.",
        "It sticks much better if the glass is dry.",
        "Forty dollars for the whole semester, I think.",
        "I usually park behind the stadium in winter.",
        "A", "Зогсоолын наалт авахын тулд аль цонхонд хандахыг асууж байна. A нь «хамгийн захын, хаалганы дэргэдэх» гэж "
             "зааж өгсөн. B нь «stick» гэдэг үгийг өөр утгаар давтсан, C нь үнэ хэлсэн урхи."),
    lcr("M-US", "You wouldn't have a stapler hidden in that desk of yours, would you?",
        "I've hidden the present under my desk at home.",
        "They always staple the receipt to the bag.",
        "It broke last week, I'm afraid.",
        "Yes, the desk is mine until Friday.",
        "C", "Үдэгч байгаа эсэхийг тойруулан асууж байна. C нь «өнгөрсөн долоо хоногт эвдэрчихсэн» гэж тус болохгүйгээ "
             "шууд бусаар хэлсэн. A («hidden»), B («staple») нь зөвхөн ижил үг давтсан урхи."),
    lcr("F-UK", "I might drop by the pottery sale on my way home tonight.",
        "Be careful not to drop it on the way.",
        "I dropped mine off at home this morning.",
        "The sail tore during last night's storm.",
        "Mind if I tag along with you?",
        "D", "Эмэгтэй гэртээ харих замдаа вааран эдлэлийн худалдаагаар дайрч магадгүй гэж байна. D нь «би хамт явж болох "
             "уу» гэсэн зохимжтой хариу. «drop by»-г «унагаах» гэж шууд ойлговол A, «sale»-г «sail» гэж сонсвол C-д "
             "хууртана."),
    lcr("M-AU", "Didn't the landlord promise to replace the washing machine by Friday?",
        "I do all my washing on Friday mornings.",
        "That's what he said, but I'm not holding my breath.",
        "The rent is due on the first.",
        "Yes, she replaced me at work on Friday.",
        "B", "Эрэгтэй «байрны эзэн баасан гараг гэхэд угаалгын машиныг солино гээгүй бил үү» гэж лавлаж байна. B нь «тэгж "
             "хэлсэн ч би нэг их найдахгүй байна» гэсэн шууд бус хариу. A, D нь «Friday», «replace»-ийг давтсан урхи."),
    lcr("F-US", "This reading list is a bit much for a two-week course, don't you think?",
        "Tell me about it. I've barely started the first book.",
        "I think it's about two weeks long.",
        "She read the whole list aloud in class.",
        "Not much, only about twenty dollars.",
        "A", "Ярьж буй хүн унших ном хэт их байна гэж гомдоллож, санал нийлэхийг хүлээж байна. «Tell me about it» нь "
             "«тэгэлгүй яах вэ» гэсэн зөвшөөрөл. B нь курсийн хугацаа, D нь үнийн тухай буруу хариу."),
    lcr("M-UK", "Any chance you could help me carry the telescope up to the roof after dinner?",
        "The roof was repaired only last spring, I'm told.",
        "There's a very good chance that she'll win the prize.",
        "I've got a seminar till eight, but I'm free after.",
        "Thanks, but I've already eaten.",
        "C", "Оройн хоолны дараа дуран авайг дээвэр рүү зөөлцөхийг гуйж байна. C нь «найм хүртэл семинартай, дараа нь "
             "завтай» гэж болзолтойгоор зөвшөөрсөн. A («roof»), B («chance») нь үг давтсан, D нь хоолны урилгад өгөх хариу."),
    lcr("F-AU", "I'm completely at sea with this new expense form.",
        "The sea was too rough for the ferry.",
        "I spent it all on the trip.",
        "Here, let me look. Which part is confusing you?",
        "The forms are kept in the top drawer.",
        "C", "«at sea» нь «юу хийхээ мэдэхгүй, төөрсөн» гэсэн хэлц. C нь «алив, харъя, аль хэсэг нь ойлгомжгүй байна» гэж "
             "тусалъя гэсэн. A нь хэлцийг далай гэж шууд ойлгосон, D нь маягт хаана байдгийг хэлсэн урхи."),
    lcr("M-US", "Is there any way I could send you the lab draft on Monday rather than today?",
        "As long as it's in my inbox by nine.",
        "The draft from that door is really freezing.",
        "I sent it to him last Monday.",
        "Monday's lab was fine, I suppose.",
        "A", "Лабораторийн ноорогоо өнөөдөр биш, даваа гарагт явуулж болох эсэхийг асууж байна. A нь «есөн цагаас өмнө "
             "ирсэн байвал болно» гэж болзолтой зөвшөөрсөн. B-д «draft» нь «сэнгэнэх салхи» гэсэн өөр утгатай."),
    lcr("F-UK", "It looks like the rehearsal room's been double-booked with the choir again.",
        "I'd like a double room for two nights, please.",
        "I haven't quite finished the book yet.",
        "It looks better with the lights on.",
        "Then let's see if the one upstairs is empty.",
        "D", "Бэлтгэлийн өрөөг найрал дуутай дахиад давхар захиалсан бололтой гэж байна. D нь «дээд давхрынх сул эсэхийг "
             "харъя» гэсэн шийдэл. A («double room»), B («book») нь ижил сонсогдох үгийн урхи."),
    lcr("M-AU", "Why don't you ask Priya? She did that internship last summer.",
        "Because the internship was not a paid one.",
        "I would, but she's away till Monday.",
        "She did it without any help at all.",
        "It lasts about three months, I think.",
        "B", "«Why don't you...?» нь шалтгаан асуусан биш, зөвлөгөө юм. B нь «асуух л байсан, гэхдээ тэр даваа гараг "
             "хүртэл эзгүй» гэж тайлбарласан. A нь «Because»-ээр эхэлсэн урхи."),
    conversation(
        "Listen to a conversation between a student and an athletics office employee.",
        {"Student": "F-US", "Employee": "M-UK"},
        [
            ("Student", "Hi. I'm with the ultimate frisbee club, and I'd like to reserve the north field on Wednesday evenings."),
            ("Employee", "Wednesdays. Hmm, the soccer team has the north field until seven on Wednesdays. I could give you seven to nine."),
            ("Student", "That's a bit late. It gets dark by then, doesn't it?"),
            ("Employee", "The lights stay on until ten, so that's not a problem. Or there's the south field, which is free from five, but there are no lights there."),
            ("Student", "Then by November we'd lose half our practice. No, let's stay with the north field at seven."),
            ("Employee", "All right. I'll need a signed form from your faculty adviser before I can confirm it."),
            ("Student", "Oh. I thought the club president could sign."),
            ("Employee", "That was last year. Now it has to be the adviser. And I can only hold the slot until Friday."),
            ("Student", "She's away at a conference until Thursday. I'd better email her the form today, then."),
        ],
        [
            q("Why does the student prefer the north field?",
              "It is available earlier in the evening than the south field.",
              "The soccer team no longer practices there on Wednesdays.",
              "It can still be used after sunset later in the year.",
              "It does not require a form signed by an adviser.",
              "C", "detail",
              "Өмнөд талбай таван цагаас сул ч гэрэлгүй тул оюутан «арваннэгдүгээр сар гэхэд бэлтгэлийн тал нь алга болно» "
              "гээд гэрэлтэй хойд талбайг сонгосон. A буруу: эрт сул байдаг нь өмнөд талбай.",
              "Then by November we'd lose half our practice. No, let's stay with the north field at seven."),
            q("What will the student probably do next?",
              "Send the form to the club's adviser",
              "Ask the club president to sign the form",
              "Come back to the office on Friday evening",
              "Look at the south field before deciding",
              "A", "prediction",
              "Маягтад зөвлөх багш гарын үсэг зурах ёстой бөгөөд тэр пүрэв гараг хүртэл эзгүй тул оюутан «өнөөдөр түүнд "
              "маягтаа имэйлээр явуулъя» гэж байна. Клубийн ерөнхийлөгч гарын үсэг зурдаг байсан нь өнгөрсөн жилийн журам.",
              "I'd better email her the form today, then."),
        ],
    ),
    conversation(
        "Listen to a conversation between two friends.",
        {"Man": "M-AU", "Woman": "F-UK"},
        [
            ("Man", "Nadia, are you using your car on Saturday? I bought a secondhand sofa, and I need to get it across town."),
            ("Woman", "Saturday morning I'm driving my sister to the airport. I'm back around noon. But Tomas, a sofa won't fit in my car. It's tiny."),
            ("Man", "It's a two-seater, and the legs come off. I measured. With the back seats down, there's about ten centimeters to spare."),
            ("Woman", "Hmm. And the seller's fine with the afternoon?"),
            ("Man", "She said any time before six. After that she's away for a week."),
            ("Woman", "OK. But I'd rather drive it myself. The clutch is a bit tricky, and I don't want you learning on a hill."),
            ("Man", "Fair enough. That's even better, actually. I'll need someone to hold the other end on the stairs."),
            ("Woman", "So that's why you called me. Fine, but you're buying dinner."),
            ("Man", "Deal. I'll bring blankets so we don't scratch your seats."),
        ],
        [
            q("Why does the woman want to drive the car herself?",
              "She needs it to take her sister to the airport at noon.",
              "She is sure that the sofa is too large to fit inside it.",
              "She has to return it before the seller leaves at six.",
              "She thinks the man would find it difficult to handle.",
              "D", "detail",
              "Эмэгтэй «клачийн дөрөө нь жаахан төвөгтэй, чамайг өгсүүр дээр сурч байхыг хүсэхгүй байна» гэж хэлсэн, өөрөөр "
              "хэлбэл эрэгтэй машиныг нь жолоодоход хэцүү гэж үзэж байна. Буйдан багтахгүй гэсэн нь түүний эхний эргэлзээ "
              "байсан бөгөөд эрэгтэй хэмжсэнээ хэлээд няцаасан.",
              "The clutch is a bit tricky, and I don't want you learning on a hill."),
            q("What does the woman mean when she says, \"So that's why you called me\"?",
              "She realizes the man has never learned to drive a car like hers.",
              "She suspects the man wanted her help with carrying all along.",
              "She is annoyed that the man bought the sofa without asking her.",
              "She understands now why the seller is in a hurry.",
              "B", "inference",
              "Эрэгтэй «шатаар буулгахад нөгөө үзүүрээс нь барих хүн хэрэгтэй» гэсний дараа эмэгтэй ингэж хэлсэн. Тэр "
              "зөвхөн машин биш, зөөлцөх хүн хэрэгтэй байсныг нь тааж, хошигнож байна.",
              "I'll need someone to hold the other end on the stairs."),
        ],
    ),
    conversation(
        "Listen to a conversation between a student and a professor.",
        {"Student": "M-US", "Professor": "F-AU"},
        [
            ("Student", "Professor Sandoval, do you have a minute? It's about my lab partner in the Tuesday section."),
            ("Professor", "Of course, Lucas. What's going on?"),
            ("Student", "Well, Kenji is nice enough, but he's missed two of the last four labs. I've ended up collecting all the data alone, and I'd like to switch partners."),
            ("Professor", "I see. Have you talked to him about it?"),
            ("Student", "Not really. I sent him a message after the first time, and he apologized. Then it happened again."),
            ("Professor", "Hmm. I don't usually move people after week five, because everyone's data sets are tied together by then. But there's another option. Maria's partner dropped the course, so she's working alone. I could make you a group of three."),
            ("Student", "So I'd still be with Kenji?"),
            ("Professor", "On paper, yes. But the work would no longer depend on one person turning up. And I'll have a word with him myself."),
            ("Student", "I suppose that could work. Can I think about it until Thursday?"),
            ("Professor", "Sure. Just tell me before the next lab."),
        ],
        [
            q("Why is the professor unwilling to simply give the student a new partner?",
              "Partners' results are already linked at this point in the term.",
              "The Tuesday lab section has no free places left this term.",
              "The student has not yet spoken to his partner in person.",
              "Changing partners would need the department's permission.",
              "A", "detail",
              "Профессор «тавдугаар долоо хоногоос хойш хүмүүсийг сольдоггүй, учир нь тэр үед бүгдийн өгөгдөл хоорондоо "
              "холбогдчихсон байдаг» гэж шалтгаанаа хэлсэн. Хамтрагчтайгаа ярьсан эсэхийг асуусан ч үүнийгээ татгалзах "
              "шалтгаан болгоогүй.",
              "I don't usually move people after week five, because everyone's data sets are tied together by then."),
            q("How does the student feel about the professor's suggestion?",
              "He is relieved that he will no longer have to work with Kenji.",
              "He is worried that Maria will not agree to join them.",
              "He is sure it is better than changing partners.",
              "He is open to it but not yet convinced.",
              "D", "attitude",
              "Оюутан «болох ч юм шиг байна. Пүрэв гараг хүртэл бодож болох уу?» гэсэн нь саналыг үгүйсгээгүй ч бүрэн "
              "итгээгүй байгааг харуулна. Гурвын бүлэгт Кэнжи хэвээр үлдэх тул A буруу.",
              "I suppose that could work. Can I think about it until Thursday?"),
        ],
    ),
    conversation(
        "Listen to a conversation at a camera shop.",
        {"Customer": "M-UK", "Clerk": "F-US"},
        [
            ("Customer", "Hello. I'm photographing my cousin's graduation next Saturday, and I need a longer lens. Do you rent them?"),
            ("Clerk", "We do. The zoom most people take for events is thirty dollars a day, or seventy for a weekend, Friday to Monday."),
            ("Customer", "And to buy it?"),
            ("Clerk", "New, it's six hundred and forty. We do have a used one for four hundred, with a six-month guarantee."),
            ("Customer", "Hmm. Four hundred is tempting. But honestly, I shoot landscapes. I can't remember the last time I needed a zoom."),
            ("Clerk", "Then I wouldn't buy. Rent it for the weekend, and if you fall in love with it, we take the rental fee off the price, as long as you decide within two weeks."),
            ("Customer", "Oh, that's good to know. Could I pick it up Thursday instead, to practice a bit?"),
            ("Clerk", "Thursday would count as an extra day, so a hundred in total."),
            ("Customer", "Never mind, then. Friday's fine. I'll practice Friday evening."),
        ],
        [
            q("Why does the man mention that he shoots landscapes?",
              "To ask whether the zoom lens is also suitable for outdoor scenes",
              "To explain why owning the lens might not be worthwhile for him",
              "To show that he has more experience than most customers",
              "To find out whether the shop rents wider lenses",
              "B", "function",
              "Эрэгтэй «дөрвөн зуу бол сонирхол татаж байна, гэхдээ би байгалийн зураг авдаг, томруулдаг линз хамгийн "
              "сүүлд хэзээ хэрэг болсныг ч санахгүй байна» гэсэн нь худалдаж авах нь түүнд ашиггүй байж магадгүйг "
              "тайлбарласан хэрэг. Худалдагч ч «тэгвэл авахгүй байсан нь дээр» гэж хариулсан.",
              "But honestly, I shoot landscapes. I can't remember the last time I needed a zoom."),
            q("What does the man decide to do?",
              "Buy the used lens that comes with a guarantee",
              "Rent the lens from Thursday so that he has time to practice",
              "Take the lens for the weekend at the usual rate",
              "Wait two weeks before deciding whether to rent or buy",
              "C", "detail",
              "Пүрэв гарагаас авбал нэмэлт өдөр тооцож зуун доллар болохыг сонсоод эрэгтэй «тэгвэл яах вэ, баасан гараг "
              "болно» гэсэн. Тэгэхээр амралтын өдрийн ердийн далан долларын түрээсээр авна; хоёр долоо хоног нь худалдаж "
              "авах эсэхээ шийдэх хугацаа.",
              "Never mind, then. Friday's fine. I'll practice Friday evening."),
        ],
    ),
    announcement(
        "Listen to an announcement at a conference hotel.",
        "F-UK",
        "Good morning, everyone, and welcome to day two of the Northern Cities Conference. A quick change before the "
        "first sessions begin. Because the projector in the Maple Room failed last night, the housing workshop, which "
        "was listed for Maple, will now meet in the Birch Room on the second floor. That means the transport panel "
        "moves out of Birch and into the Garden Hall. Times have not changed, and both still begin at nine thirty. "
        "The Maple Room itself stays open as a quiet space, but only until the technician arrives at about eleven. "
        "Printed programs still show the old rooms, so please trust the screens beside the elevators rather than your "
        "booklet. Thank you.",
        [
            q("What is the main purpose of the announcement?",
              "To apologize for a late start to the morning sessions",
              "To announce that a workshop has been canceled for repairs",
              "To introduce the speakers of the second day",
              "To tell attendees that two sessions have new locations",
              "D", "purpose",
              "Проектор эвдэрсэн тул орон сууцны семинар «Birch» өрөө рүү, тээврийн хэлэлцүүлэг «Garden Hall» руу шилжсэн. "
              "Цаг өөрчлөгдөөгүй, юу ч цуцлагдаагүй тул A, B буруу.",
              "the housing workshop, which was listed for Maple, will now meet in the Birch Room on the second floor"),
            q("What does the speaker imply about the printed programs?",
              "Their room information can no longer be relied on.",
              "They give the wrong starting times for two sessions.",
              "New copies are available beside the elevators.",
              "They do not mention the quiet space.",
              "A", "inference",
              "Зарлагч «хэвлэсэн хөтөлбөрт хуучин өрөөнүүд хэвээр байгаа тул товхимолдоо биш, цахилгаан шатны дэргэдэх "
              "дэлгэцэд итгээрэй» гэсэн. Цаг өөрчлөгдөөгүй тул B буруу; цахилгаан шатны дэргэд шинэ хувь биш, дэлгэц бий.",
              "Printed programs still show the old rooms, so please trust the screens beside the elevators rather than your booklet."),
        ],
    ),
    announcement(
        "Listen to an announcement in a classroom.",
        "M-US",
        "One thing about quizzes before we start. There will be six short quizzes this term, and I won't tell you "
        "when. Each one covers only the reading for that day, so if you've done the reading, you'll be fine. Now, I "
        "know people get sick and buses run late. So at the end of the term I drop your lowest score, and only the "
        "best five count. But that's also why there are no make-up quizzes, not even with a doctor's note. If you "
        "miss one, that's simply the one I drop. Miss two, and the second is a zero. The quizzes are given in the "
        "first ten minutes, so please be on time.",
        [
            q("What is the professor mainly explaining?",
              "Why the reading load will be lighter this term",
              "When each of the six quizzes will take place this term",
              "How unannounced quizzes will be given and counted",
              "How students can make up a quiz after an illness",
              "C", "main_idea",
              "Профессор зургаан шалгалтыг урьдчилан хэлэхгүй авах, хамгийн бага оноог хасах, нөхөн шалгалт байхгүй гэдгийг "
              "тайлбарлаж байна. Хэзээ авахыг хэлэхгүй гэсэн тул B буруу, нөхөж өгөх боломжгүй тул D буруу."),
            q("What can be inferred about a student who misses exactly one quiz?",
              "She will need to bring a doctor's note to the next class.",
              "Her quiz grade will come from the five she took.",
              "She will receive a zero that counts toward her grade.",
              "She can take it at the start of another class.",
              "B", "inference",
              "«Нэгийг өнжвөл би яг тэрийг л хасна» гэсэн тул нэг шалгалт өнжсөн оюутны дүнд үлдсэн тав нь л тооцогдоно. "
              "Тэг оноо авах нь хоёр дахь удаагаа өнжсөн тохиолдолд хамаарна.",
              "If you miss one, that's simply the one I drop."),
        ],
    ),
    talk(
        "Zoology", "How owls hunt in silence", "F-AU",
        "Picture a barn owl gliding over a field at night. It passes a few meters above your head, and you hear "
        "nothing at all. So here's today's question. How does a bird with a wingspan of nearly a meter fly in silence? "
        "Most birds are noisy fliers. Air rushing over a pigeon's wing breaks into rough swirls, and that makes the "
        "rushing sound you know. An owl's wing deals with this in three ways. First, the front edge of the wing "
        "feathers has a row of stiff little teeth, like a comb, which breaks the air into smaller, quieter streams. "
        "Second, the back edge ends in a soft, ragged fringe. And third, the surface of each feather is covered in "
        "something like velvet, which soaks up the sound of feathers rubbing together. Owls also have very large "
        "wings for their weight, so they can fly slowly and hardly need to flap. Now, why does silence matter? People "
        "usually say it's so the mouse can't hear the owl coming. That's part of it. But remember, many owls hunt "
        "mainly by ear. A barn owl can catch a mouse in complete darkness, guided by sound alone. If its own wings "
        "were noisy, it couldn't hear the tiny rustle it's listening for. And here's a nice piece of evidence. Owls "
        "that catch fish lack most of these features. Their flight is noisier, because a fish under water can't "
        "hear them anyway, and the owl isn't listening for it. Quiet feathers have a cost, too. They're so soft that "
        "they don't keep rain out very well.",
        [
            q("What is the talk mainly about?",
              "Why owls hear better than other birds that hunt at night",
              "How owls' wings allow quiet flight and why that helps them hunt",
              "How barn owls and fish-eating owls differ in what they eat",
              "Why most birds make noise when they fly",
              "B", "main_idea",
              "Илтгэгч шар шувууны далавчны гурван онцлог нислэгийг хэрхэн чимээгүй болгодгийг, чимээгүй байх нь ан хийхэд "
              "яагаад чухлыг тайлбарласан. Тагтааны далавчны шуугиан, загасч шар шувуу нь зөвхөн жишээ."),
            q("According to the professor, what does the velvet-like surface of an owl's feathers do?",
              "It breaks the air into smaller streams.",
              "It keeps the feathers dry in the rain.",
              "It allows the owl to fly more slowly.",
              "It quiets feathers sliding over each other.",
              "D", "detail",
              "Өдний хилэн мэт гадаргуу нь «өд хоорондоо үрэлцэх чимээг шингээдэг» гэж хэлсэн. Агаарыг жижиг урсгал болгон "
              "хуваадаг нь урд ирмэгийн сам шиг шүд, удаан нисгэдэг нь том далавч.",
              "the surface of each feather is covered in something like velvet, which soaks up the sound of feathers rubbing together"),
            q("Why does the professor mention owls that catch fish?",
              "To show that owls keep silent flight only where it helps them hunt",
              "To give an example of an owl with unusually large wings",
              "To explain why some owls are active during the day",
              "To suggest that noisy flight drives fish toward the surface",
              "A", "function",
              "Загас усан дор шувууг сонсохгүй, шувуу ч загасыг чагнадаггүй тул загасч шар шувуунд чимээгүй нислэгийн "
              "онцлогийн ихэнх нь байдаггүй. Үүнийг илтгэгч «сайхан нотолгоо» гээд чимээгүй нислэг анд хэрэгтэй үед л хадгалагддагийг "
              "батлахын тулд дурдсан.",
              "Owls that catch fish lack most of these features."),
            q("What does the professor imply about the usual explanation that prey cannot hear an owl coming?",
              "It has been disproved by studies of barn owls.",
              "It applies only to owls that hunt fish.",
              "It is correct but leaves out an important reason.",
              "It was suggested by people who had never watched owls.",
              "C", "inference",
              "Илтгэгч энэ тайлбарыг «That's part of it» буюу «энэ бол нэг хэсэг нь» гээд, шар шувуу өөрөө сонсголоороо ан "
              "хийдэг тул далавч нь чимээтэй бол олзоо сонсож чадахгүй гэсэн хоёр дахь шалтгааныг нэмсэн. Тэгэхээр буруу "
              "биш, харин дутуу тайлбар.",
              "That's part of it. But remember, many owls hunt mainly by ear."),
        ],
    ),
    talk(
        "History of mathematics", "The invention of zero", "M-UK",
        "Let me start with a strange question. Who invented nothing? I mean the number zero. It feels as if it must "
        "always have been there, but it hasn't. The Romans, for example, built roads and bridges without it. There's "
        "no zero in Roman numerals at all. Now, we need to separate two ideas. The first is zero as a placeholder, a "
        "mark that says this position is empty. That's what tells you the difference between twenty-five and two "
        "hundred and five. The Babylonians had such a mark more than two thousand years ago, and the Maya of Central "
        "America came up with one of their own. But a placeholder is only punctuation. Nobody added it or subtracted "
        "it. The second idea is zero as a number in its own right, and that step was taken in India. By the seventh "
        "century, Indian mathematicians had written down rules for it. A number minus itself is zero. A number plus "
        "zero stays the same. Dividing by zero, I should say, they never managed to sort out, and frankly it still "
        "causes trouble. From India the idea travelled to the Arabic-speaking world, and then, around the year twelve "
        "hundred, to Italy, through a book by the mathematician we call Fibonacci. Was Europe grateful? Not at first. "
        "Some city officials distrusted the new numerals, because a zero is easy to change into a six or a nine with "
        "one stroke of the pen. Merchants kept using them anyway, since the sums were so much quicker.",
        [
            q("What is the talk mainly about?",
              "How zero grew from an empty-place mark into a number",
              "Why Roman numerals were replaced by a faster system in Italy",
              "How Babylonian and Maya mathematicians influenced each other",
              "Why dividing by zero is still impossible",
              "A", "main_idea",
              "Илтгэгч тэгийг хоосон орон заах тэмдэг ба бие даасан тоо гэсэн хоёр санаагаар ялгаж, Энэтхэгээс Араб, Итали "
              "руу тархсаныг өгүүлсэн. Майя нар тэмдгээ «өөрсдөө» зохиосон гэсэн тул C буруу."),
            q("According to the professor, what happened in India?",
              "A mark for an empty position was used for the first time.",
              "Zero was borrowed from Babylonian traders.",
              "Zero began to be treated as something to calculate with.",
              "The problem of dividing by zero was finally solved.",
              "C", "detail",
              "«Тэг бие даасан тоо болох алхам Энэтхэгт хийгдсэн» бөгөөд тэнд тэгтэй нэмэх, хасах дүрмийг бичсэн. Хоосон "
              "орны тэмдэг түүнээс өмнө Вавилонд байсан тул A буруу; тэгд хуваахыг шийдэж чадаагүй гэсэн тул D буруу.",
              "The second idea is zero as a number in its own right, and that step was taken in India."),
            q("Why does the professor mention the numbers twenty-five and two hundred and five?",
              "To show that Roman numerals could not express large numbers",
              "To give an example of a sum that merchants found difficult",
              "To explain how a zero can be altered into another digit",
              "To illustrate what a placeholder does in a number",
              "D", "function",
              "Хоёр ба тавын хооронд хоосон орон байгааг заах тэмдэг л 25-ыг 205-аас ялгадаг. Илтгэгч энэ хоёр тоогоор орон "
              "заагч тэгийн үүргийг жишээлсэн; тэгийг 6 эсвэл 9 болгон засах тухай нь хожим, өөр сэдвээр гарсан.",
              "That's what tells you the difference between twenty-five and two hundred and five."),
            q("Why did some officials in Italy distrust the new numerals?",
              "Merchants refused to give up Roman numerals.",
              "Written amounts could be altered too easily.",
              "The book that introduced them was full of errors.",
              "Sums done with them took much longer to check.",
              "B", "detail",
              "Тэгийг үзэгний ганц зураасаар зургаа эсвэл ес болгон өөрчилж болох тул албан тушаалтнууд бичсэн дүнг "
              "хуурамчаар засахаас болгоомжилсон. Худалдаачид харин шинэ тоог хэрэглэсээр байсан, тооцоо нь ч хурдан "
              "байсан тул A, D буруу.",
              "a zero is easy to change into a six or a nine with one stroke of the pen"),
        ],
    ),
]

LOWER = [
    lcr("M-US", "Is anyone using this locker?",
        "No, he is using a pencil.",
        "The front door locks at nine.",
        "It's free. Mine is the next one.",
        "It is made of metal.",
        "C", "Энэ шүүгээг хүн ашиглаж байгаа эсэхийг асууж байна. C нь «сул байгаа, минийх хажуугийнх нь» гэж хариулсан. A "
             "нь «using», B нь «lock» гэдэг үгийг давтсан ч асуултад хариулаагүй."),
    lcr("F-UK", "Do you have change for a ten-dollar bill?",
        "Let me look. I might have two fives.",
        "The weather will change by ten.",
        "I paid the bill last week.",
        "It costs more than ten dollars.",
        "A", "Арван долларын дэвсгэрт задлах мөнгө байгаа эсэхийг асууж байна. A нь «харъя, хоёр тавт байж магадгүй» гэсэн "
             "зөв хариу. B-д «change» нь «өөрчлөгдөх», C-д «bill» нь «төлбөрийн нэхэмжлэл» гэсэн өөр утгатай."),
    lcr("M-AU", "I think I left my keys in your car.",
        "He left about an hour ago.",
        "It's a very fast car.",
        "Turn left at the next corner.",
        "Let's go and look. It's parked outside.",
        "D", "Эрэгтэй түлхүүрээ нөгөө хүнийхээ машинд орхисон байх гэж байна. D нь «очоод харъя, гадаа зогсож байгаа» гэсэн "
             "зохимжтой хариу. A, C нь «left» гэдэг үгийг «явсан», «зүүн» гэсэн өөр утгаар давтсан урхи."),
    lcr("F-US", "How do you get home after the late class?",
        "It starts at half past eight.",
        "My neighbor gives me a ride.",
        "I got an A in that class.",
        "Yes, it was very late.",
        "B", "«How do you get home?» нь гэртээ яаж харьдгийг асууж байна. B нь «хөрш маань машинаараа хүргэж өгдөг» гэсэн "
             "хариу. A нь хэдэн цагт гэдэгт, C нь «get»-ийг «дүн авах» утгаар хэрэглэсэн урхи."),
    lcr("M-UK", "Shall we share a taxi to the airport?",
        "Good idea. It'll be cheaper.",
        "She shared her notes with me.",
        "It's on the corner near the bank.",
        "No, the flight was late.",
        "A", "«Shall we...?» нь онгоцны буудал руу нэг таксигаар явъя гэсэн санал. A нь «сайхан санаа, хямд тусна» гэж "
             "зөвшөөрсөн. B нь «share» гэдэг үгийг давтсан, C нь газрын байршил хэлсэн урхи."),
    lcr("F-AU", "I can't find my gloves anywhere.",
        "They are blue ones with white dots.",
        "Yes, I found it very interesting.",
        "Didn't you leave them on the bus?",
        "I'd love to go there someday.",
        "C", "Бээлийгээ олохгүй байна гэсэн хүнд C нь «автобусанд орхиогүй биз?» гэж хаана байж болохыг сануулж байна. B "
             "нь «find» гэдэг үгийг «санагдах» утгаар давтсан урхи."),
    lcr("M-US", "Do you want another slice of cake?",
        "I like the green plates best.",
        "Just a small one, thanks.",
        "Yes, I want to meet her.",
        "It was more than an hour.",
        "B", "Бялуунаас дахиад нэг зүсэм авах эсэхийг асуусан санал. B нь «жижигхэнийг л, баярлалаа» гэж хүлээн авсан. A "
             "нь тавагны тухай, D нь хугацааны тухай, C нь зөвхөн «want» гэдэг үгийг давтсан буруу хариу."),
    conversation(
        "Listen to a conversation between two students at an activities fair.",
        {"Woman": "F-AU", "Man": "M-US"},
        [
            ("Woman", "Look at all these tables. Which clubs do you want to see?"),
            ("Man", "The chess club, for sure. And maybe the hiking club."),
            ("Woman", "Hiking sounds fun. But their sign says they meet on Saturday mornings. Don't you work then?"),
            ("Man", "Oh, you're right. I work every Saturday until noon. What about you?"),
            ("Woman", "I want to try the drama club. They need people to paint the stage, not only actors."),
            ("Man", "That's good, because you hate speaking in front of people."),
            ("Woman", "Exactly. Their table is next to the chess one. Let's go there first, and then get the free popcorn."),
            ("Man", "OK. The popcorn line is long anyway."),
        ],
        [
            q("Why can't the man join the hiking club?",
              "He does not enjoy long walks.",
              "He plays chess on Saturdays.",
              "The club has no places left.",
              "He has a job at that time.",
              "D", "detail",
              "Явган аяллын клуб бямба гарагийн өглөө цугладаг, харин эрэгтэй «бямба гараг бүр үд хүртэл ажилладаг» гэсэн. "
              "Шатар тоглодог өдрийн тухай юу ч хэлээгүй тул B буруу.",
              "I work every Saturday until noon."),
            q("Why is the woman interested in the drama club?",
              "She can help without going on stage.",
              "She wants to become an actor.",
              "Its table is next to the popcorn.",
              "She likes speaking to big groups.",
              "A", "detail",
              "Эмэгтэй «тэдэнд зөвхөн жүжигчин биш, тайз будах хүн хэрэгтэй» гэсэн, эрэгтэй ч түүнийг олны өмнө ярих "
              "дургүй гэж хэлсэн. Тэгэхээр тайзан дээр гарахгүйгээр оролцож болох нь түүнд таалагдсан.",
              "They need people to paint the stage, not only actors."),
        ],
    ),
    announcement(
        "Listen to an announcement at a farmers market.",
        "F-UK",
        "Attention, shoppers. Because of strong wind this afternoon, the market will close at two o'clock today, not "
        "at five. Some of the tents are not safe in this weather. Stalls on the east side will start packing up at "
        "one thirty, so please visit them first. The bread and cheese stalls inside the hall will stay open until "
        "two. If you ordered a flower box, you can pick it up at the main gate before you leave. We are sorry, and "
        "we hope to see you next Saturday.",
        [
            q("Why is the market closing early?",
              "The stalls have sold all of their food.",
              "The weather is making the tents unsafe.",
              "The hall is needed for another event.",
              "The market is moving to Saturday.",
              "B", "detail",
              "Зарлагч «хүчтэй салхины улмаас» зах хоёр цагт хаагдана, «зарим майхан ийм цаг агаарт аюултай» гэж хэлсэн. "
              "Бямба гараг бол дараагийн зах болох өдөр, нүүж байгаа юм биш.",
              "Some of the tents are not safe in this weather."),
            q("What should shoppers do first?",
              "Pick up their flower boxes at the gate",
              "Buy bread and cheese inside the hall",
              "Go to the stalls on the east side",
              "Help the sellers pack up their tents",
              "C", "detail",
              "Зүүн талын лангуунууд нэг цаг гучид хурааж эхлэх тул «эхлээд тэдэн дээр очоорой» гэсэн. Танхим доторх талх, "
              "бяслагны лангуу хоёр цаг хүртэл ажиллах тул яарах хэрэггүй.",
              "Stalls on the east side will start packing up at one thirty, so please visit them first."),
        ],
    ),
    announcement(
        "Listen to an announcement in an art class.",
        "M-AU",
        "Before you go, one thing for Thursday. We are going to paint with real oil colors, and they do not wash "
        "out. So please bring an old shirt to put on over your clothes. A big one is best, maybe one from your father "
        "or an older brother. Do not buy anything new. If you forget, I have a few aprons, but only six, and there "
        "are twenty of you. Also, tie back long hair. You can leave your shirt in the art room cupboard until the end "
        "of term.",
        [
            q("What does the teacher ask the students to do?",
              "Bring something old to protect their clothes",
              "Buy an apron before Thursday's class",
              "Wash their shirts after the lesson",
              "Leave their paints in the cupboard",
              "A", "detail",
              "Тосон будаг угаагддаггүй тул багш «хувцасныхаа гадуур өмсөх хуучин цамц авчраарай» гэсэн. Шинэ юм бүү ав "
              "гэсэн тул B буруу; шүүгээнд будаг биш, цамцаа үлдээж болно.",
              "So please bring an old shirt to put on over your clothes."),
            q("Why does the teacher mention that there are only six aprons?",
              "To ask the students to share them in pairs",
              "To explain why the class is so small",
              "To tell the students where they are kept",
              "To show that students should not count on them",
              "D", "function",
              "Хормогч зургаахан, сурагч хорь байгаа гэдгээр багш «мартвал бүгдэд хүрэлцэхгүй, тиймээс цамцаа заавал "
              "авчир» гэдгийг ойлгуулж байна. Хуваалцах тухай хэлээгүй.",
              "I have a few aprons, but only six, and there are twenty of you."),
        ],
    ),
    announcement(
        "Listen to an announcement in a parking garage.",
        "F-US",
        "Good morning, drivers. Level three of the garage is closed today while workers paint new lines. Please do "
        "not park there, even if you see an empty space. Levels one and two are open as usual, and the roof level is "
        "also open. If you left your car on level three last night, you can still drive it out, but please do so "
        "before ten o'clock. After ten, you will have to wait until six this evening. Drive slowly on the ramp, "
        "because workers are walking there.",
        [
            q("What is the announcement mainly about?",
              "New prices for parking on the roof",
              "A car that is blocking the ramp",
              "A level that cannot be used today",
              "Workers who need a place to park",
              "C", "main_idea",
              "Шинэ зураас будаж байгаа тул гуравдугаар давхар өнөөдөр хаалттай, тэнд зогсож болохгүй гэдгийг зарлаж "
              "байна. Нэг, хоёрдугаар давхар болон дээвэр нээлттэй; үнийн тухай огт яриагүй."),
            q("What does the speaker ask people with a car on level three to do?",
              "Move it to level one or two tonight",
              "Take it out before ten in the morning",
              "Wait beside it until the workers finish",
              "Leave it there until six in the evening",
              "B", "detail",
              "Өчигдөр орой гуравдугаар давхарт машинаа үлдээсэн хүмүүсийг «арван цагаас өмнө гаргаарай» гэж хүссэн. Арваас "
              "хойш бол оройн зургаа хүртэл хүлээх болно; энэ нь хүсэлт биш, амжихгүй бол гарах үр дагавар.",
              "you can still drive it out, but please do so before ten o'clock"),
        ],
    ),
]

UPPER = [
    lcr("F-UK", "I don't suppose the committee would consider extending the deadline, given how late the guidelines came out.",
        "I suppose it was sent out late on Friday.",
        "They extended the building two years ago.",
        "Yes, the deadline is considered quite important.",
        "I wouldn't bank on it, to be honest.",
        "D", "Эмэгтэй хороо хугацааг сунгах болов уу гэж болгоомжтой асууж байна. D нь «би үүнд найдахгүй байна» гэсэн "
             "эргэлзсэн, зөөлөн хариу. A, B, C нь «suppose», «extend», «deadline»-ийг давтсан ч асуултад "
             "хариулаагүй."),
    lcr("M-US", "Well, that presentation was certainly thorough, wasn't it? I think he covered every footnote.",
        "No, the footnotes go at the bottom of the page.",
        "I gave up counting his slides somewhere around ninety.",
        "Yes, he's covering for a colleague this week.",
        "Thoroughly, and then let it dry overnight.",
        "B", "«Thorough» гэж магтаж байгаа мэт боловч үнэндээ илтгэл хэт урт, нуршуу байсан гэсэн далд шүүмжлэл. B нь "
             "«ерэн орчим слайд хүрээд тоолохоо больсон» гэж ёжтойгоор санал нийлсэн. A, C нь «footnote», «cover»-ийг "
             "шууд утгаар авсан урхи."),
    lcr("F-AU", "Far be it from me to criticize, but the survey questions do seem to steer people toward one answer.",
        "You think we should word them more neutrally?",
        "It's not far, just past the steering committee's office.",
        "Most people answered within a week.",
        "I'm glad you like them. We spent weeks on those.",
        "A", "«Far be it from me to criticize, but...» гэж зөөлрүүлсэн ч асуултууд нэг хариулт руу хөтөлж байна гэсэн "
             "шүүмжлэл. A нь шүүмжийг ойлгож, «илүү төвийг сахисан үгээр бичих үү» гэж тодруулсан. D нь үүнийг магтаал "
             "гэж буруу ойлгосон."),
    conversation(
        "Listen to a conversation between a student and a career counselor.",
        {"Student": "M-AU", "Counselor": "F-US"},
        [
            ("Student", "Thanks for seeing me. It's this gap on my résumé. I left university for a year to help run my parents' restaurant supply business, and I've just been leaving it off."),
            ("Counselor", "Leaving it off? So an employer sees twelve months of nothing?"),
            ("Student", "Well, it wasn't a real job. Nobody hired me. My father simply needed someone after his manager quit."),
            ("Counselor", "Hmm. What did you actually do there?"),
            ("Student", "Ordering, mostly. Oh, and I moved their invoices from paper to an online system. Late payments dropped by about a third."),
            ("Counselor", "And you'd call that not a real job. Interesting."),
            ("Student", "I see what you're getting at. But won't it look as if I only got the position because of my surname?"),
            ("Counselor", "It might, if all you write is the title. So don't open with the title. Start with what changed because you were there. Numbers travel well."),
            ("Student", "So, something like, moved billing online and cut late payments by a third."),
            ("Counselor", "Exactly. And in the interview, say plainly that it was the family firm. People respect that far more than a mystery year."),
            ("Student", "I'd never thought of it as the stronger part of my résumé."),
            ("Counselor", "Most people in your position don't."),
        ],
        [
            q("What does the counselor imply when she says, \"And you'd call that not a real job. Interesting.\"?",
              "She doubts that the student's figures are accurate.",
              "She agrees that unpaid work for a family should be left out.",
              "She thinks the student is undervaluing what he achieved.",
              "She wants to hear more about his father's manager.",
              "C", "inference",
              "Оюутан нэхэмжлэлийг цахим систем рүү шилжүүлж, хоцорсон төлбөрийг гуравны нэгээр бууруулснаа хэлсний дараа "
              "зөвлөх ингэж хэлсэн. Тэр шууд шүүмжлэхгүйгээр «ийм үр дүнг чи жинхэнэ ажил биш гэж байна уу» гэж оюутан "
              "хийснээ дутуу үнэлж байгааг ойлгуулсан.",
              "And you'd call that not a real job. Interesting."),
            q("What does the counselor advise about the student's worry that the job came through his family?",
              "Show results first and be open about the link",
              "Give the firm's name in a way that hides the connection",
              "State the job title but avoid the subject in interviews",
              "Explain in a letter that nobody else was available then",
              "A", "detail",
              "Зөвлөх «албан тушаалаар бүү эхэл, чамайг байснаар юу өөрчлөгдсөнөөс эхэл» гээд, ярилцлагад гэр бүлийн "
              "компани байсныг илэн далангүй хэлэхийг зөвлөсөн. Нуух, тойрч гарах тухай B, C нь түүний «учир битүүлэг "
              "жилээс дээр» гэсэнтэй зөрчилдөнө.",
              "So don't open with the title. Start with what changed because you were there."),
        ],
    ),
    announcement(
        "Listen to an announcement from a university dining service.",
        "M-UK",
        "A reminder from Dining Services about a change that starts next term. Until now, your plan gave you a fixed "
        "number of meal swipes each week, and any swipe you didn't use was gone by Sunday night. From next term, "
        "every plan becomes a balance in dollars instead. Each time you eat, the price of what you actually take is "
        "subtracted, so a coffee and a roll no longer cost you a whole meal. Whatever is left at the end of a term "
        "carries over to the next one within the same academic year. It does not carry over the summer, however, and "
        "it can't be refunded. One caution. Dining hall prices are about ten percent lower than café prices, so "
        "students who mostly eat at the cafés may find the balance runs out before the term does. You can check "
        "yours at any register.",
        [
            q("What is the main point of the announcement?",
              "Meal plans will cost about ten percent more from next term.",
              "Meal plans will be counted in money, not in a set number of meals.",
              "Unused swipes will be refunded at the end of each week.",
              "Campus cafés will begin accepting meal plans.",
              "B", "main_idea",
              "Долоо хоног бүрийн тогтмол тооны хоолны эрхийн оронд хоолны багц доллараар тооцогдох үлдэгдэл болно гэдгийг "
              "зарлаж байна. Арван хувь гэдэг нь гуанз, кафены үнийн зөрүү болохоос багцын үнэ өссөн гэсэн үг биш."),
            q("What does the speaker suggest about students who usually eat at the cafés?",
              "They will get more for their money than before.",
              "They should ask for a refund before the summer.",
              "They will pay at a separate register.",
              "They may use up their plans before others do.",
              "D", "inference",
              "Кафены үнэ гуанзныхаас арав орчим хувиар өндөр тул «ихэвчлэн кафед хооллодог оюутнуудын үлдэгдэл улирал "
              "дуусахаас өмнө дуусаж магадгүй» гэж анхааруулсан. Үлдэгдлийг буцааж олгохгүй гэсэн тул B буруу.",
              "students who mostly eat at the cafés may find the balance runs out before the term does"),
        ],
    ),
    talk(
        "Sociolinguistics", "The observer's paradox in studying speech", "F-US",
        "Suppose you want to know how people really talk. Not in an interview, but at the kitchen table, when nobody "
        "is paying attention to their speech. The obvious method is to record them. And there's the catch. The moment "
        "people know a researcher is listening, they start speaking more carefully. So we want to observe how people "
        "talk when they aren't being observed. The linguist William Labov gave this problem its name, the observer's "
        "paradox. Now, Labov didn't just name it. He looked for ways around it. In one famous study, in New York "
        "department stores in the nineteen sixties, he asked sales assistants where to find something he already knew "
        "was on the fourth floor. They answered without thinking. Then he pretended he hadn't heard, and they "
        "repeated it, this time more carefully. So he got a casual version and a careful version, and nobody knew "
        "they were being studied. In longer interviews, he tried something else. He asked people to describe a time "
        "when they had been in real danger. His idea was that people caught up in a story stop watching their own "
        "speech. For years, that was treated as the way to reach natural speech. But is it? Later researchers raised "
        "a fair objection. A dramatic story told to a stranger is a performance too, with its own style. And more "
        "broadly, people always shape their speech for whoever is listening, a friend, a boss, a microphone. On this "
        "view, there's no single natural way of speaking hiding behind the others. That doesn't make Labov's methods "
        "useless, far from it. It means we should say exactly which situation we recorded, and not claim we captured "
        "the real thing. Oh, and one practical note. Recording people in secret is no longer acceptable, so today's "
        "researchers have to solve the paradox with consent.",
        [
            q("What is the talk mainly about?",
              "A problem in studying everyday speech, and how well it has been solved",
              "How the pronunciation of New Yorkers changed during the nineteen sixties",
              "Why recording conversations in secret gives the most reliable data",
              "The reasons people speak more carefully to strangers than to friends",
              "A", "main_idea",
              "Илтгэгч ажиглагчийн парадокс буюу хүмүүс ажиглагдаж байгаагаа мэдмэгцээ болгоомжтой ярьдаг бэрхшээлийг "
              "тайлбарлаж, Лабовын аргууд, тэдгээрт хожим гарсан шүүмжийг ярьсан. Нууцаар бичихийг одоо хүлээн "
              "зөвшөөрдөггүй гэсэн тул C буруу."),
            q("Why does the professor describe Labov pretending that he had not heard the sales assistants?",
              "To show that the assistants were unwilling to help him",
              "To explain why the study had to be repeated later",
              "To show how he drew more careful speech from the same people",
              "To suggest that the stores were too noisy for research",
              "C", "function",
              "Сонсоогүй дүр эсгэхэд худалдагчид хариултаа «энэ удаа илүү болгоомжтой» давтсан тул Лабов нэг хүнээс энгийн "
              "ба анхааралтай хоёр хувилбарыг авч чадсан. Энэ нь парадоксыг тойрох аргын жишээ.",
              "Then he pretended he hadn't heard, and they repeated it, this time more carefully."),
            q("What objection did later researchers raise to the storytelling technique?",
              "People often refuse to talk about such experiences.",
              "Such a story is a show put on for a listener.",
              "Stories make people forget the interviewer's question.",
              "Such stories are usually far too short to be analyzed.",
              "B", "detail",
              "Хожмын судлаачид «танихгүй хүнд ярьж буй сэтгэл хөдөлгөм түүх ч гэсэн өөрийн гэсэн хэв маягтай үзүүлбэр» "
              "гэж шүүмжилсэн. Өөрөөр хэлбэл энэ нь хамгийн байгалийн яриа гэсэн баталгаа биш.",
              "A dramatic story told to a stranger is a performance too, with its own style."),
            q("What is the professor's attitude toward Labov's methods?",
              "They have been replaced by more reliable ones.",
              "They were unethical even by the standards of their time.",
              "They solved the paradox for most practical purposes.",
              "They are still useful if their limits are admitted.",
              "D", "attitude",
              "Илтгэгч шүүмжийг дурдсаныхаа дараа «энэ нь Лабовын аргуудыг хэрэггүй болгохгүй, огт үгүй» гээд, харин ямар "
              "нөхцөлд бичсэнээ тодорхой хэлж, «жинхэнэ яриаг барьж авлаа» гэж бүү зарла гэсэн. Тэгэхээр үнэ цэнтэй ч "
              "дүгнэлтээ даруу хийх ёстой гэж үзэж байна.",
              "That doesn't make Labov's methods useless, far from it."),
        ],
    ),
    talk(
        "Psychology of perception", "Color constancy", "M-AU",
        "Let's begin with a banana. At noon, outside, it looks yellow. Carry it indoors under a warm lamp, and it "
        "still looks yellow. Take it into the shade, where the light is quite blue, same thing. Nothing odd there, "
        "you might say. A banana is yellow. But here's the puzzle. The light that actually reaches your eye from that "
        "banana is very different in each case. Under the lamp it's much more orange. In the shade it's closer to "
        "green. A camera with its automatic settings switched off would show you three different bananas. So why "
        "don't you see three? This is called color constancy. The visual system doesn't simply report the light "
        "coming from an object. It estimates the light falling on the whole scene and, in effect, subtracts it. Now, "
        "a tempting explanation is memory. You know bananas are yellow, so you see yellow. And memory does play a "
        "small part. In one experiment, people were asked to adjust a picture of a banana until it looked gray, and "
        "they went slightly too far, toward blue, as if a truly gray banana still looked a little yellow to them. "
        "But memory can't be the main story, because constancy works just as well for objects you've never seen "
        "before, even for plain patches of colored paper. What matters most is the surroundings. Show a single patch "
        "through a tube, with everything else hidden, and constancy collapses. I should add that the system isn't "
        "perfect. Under the orange street lamps used in some car parks, which give out almost one single color of "
        "light, you can barely tell a blue car from a green one. With only one color of light, there's simply nothing "
        "for the brain to compare.",
        [
            q("What is the talk mainly about?",
              "Why cameras record colors more accurately than the human eye does",
              "How memory of familiar objects decides which colors people see",
              "How vision keeps object colors steady as the light changes",
              "Why colors are harder to tell apart at night than by day",
              "C", "main_idea",
              "Гадил ямар ч гэрэлд шар харагддаг жишээгээр илтгэгч өнгөний тогтвортой байдлыг, өөрөөр хэлбэл харааны систем "
              "орчны гэрлийг тооцож хасдагийг тайлбарласан. Ой санамж бол «гол түүх биш» гэсэн тул B буруу."),
            q("Why does the professor mention the experiment in which people adjusted a picture of a banana?",
              "To prove that memory is the main cause of color constancy in humans",
              "To show that people disagree about what counts as gray",
              "To demonstrate that constancy fails for pictures",
              "To show that knowledge of an object has a real but small effect",
              "D", "function",
              "Туршилтыг «ой санамж бага зэрэг үүрэгтэй» гэсэн өгүүлбэрийн дараа жишээ болгон ярьсан: хүмүүс саарал "
              "гадилыг бага зэрэг шаргал гэж хардаг байв. Гэвч дараа нь «ой санамж гол түүх байж чадахгүй» гэсэн тул A "
              "буруу.",
              "And memory does play a small part."),
            q("What can be inferred about a colored patch seen through a tube?",
              "Its color would seem to change with the light.",
              "It would look gray whatever its real color was.",
              "It would be remembered better than a familiar object.",
              "It would seem brighter than a patch seen normally.",
              "A", "inference",
              "Хамгийн чухал нь орчин тойрон бөгөөд ганц хэсгийг хоолойгоор, бусад бүхнийг далдалж харуулбал «тогтвортой "
              "байдал нурдаг» гэсэн. Тэгэхээр гэрэл өөрчлөгдөхөд тэр хэсгийн өнгө өөр харагдана гэсэн үг.",
              "Show a single patch through a tube, with everything else hidden, and constancy collapses."),
            q("According to the professor, why are car colors hard to tell apart under certain street lamps?",
              "The lamps are too dim for the eye to see color.",
              "The light they give out covers too narrow a range.",
              "Drivers do not know the cars' true colors.",
              "The surroundings are hidden from view at night.",
              "B", "detail",
              "Тэдгээр улбар шар гэрэл «бараг ганцхан өнгийн гэрэл» цацруулдаг тул тархинд харьцуулах юм байдаггүй. "
              "Гэрэл бүдэг эсвэл орчин харагдахгүй гэж хэлээгүй тул A, D буруу.",
              "which give out almost one single color of light"),
        ],
    ),
]

TEST = {
    "number": 6,
    "summary": "Шар шувуу яагаад чимээгүй нисдэг, тэг тооны үүсэл, ажиглагчийн парадокс, өнгөний тогтвортой байдал",
    "router": ROUTER,
    "lower": LOWER,
    "upper": UPPER,
}
