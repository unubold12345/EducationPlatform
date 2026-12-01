"""TOEFL Listening Lab test 08."""

from parts import announcement, conversation, lcr, q, talk

ROUTER = [
    lcr("F-UK", "Which floor is the map collection on?",
        "It opens at nine on weekdays.",
        "Yes, I collected them last week.",
        "They're mostly maps of the coast.",
        "The fourth, right next to the reading room.",
        "D", "Газрын зургийн цуглуулга хэддүгээр давхарт байдгийг асууж байна. Зөвхөн D давхрыг хэлсэн: «дөрөвдүгээр давхарт, "
             "уншлагын танхимын хажууд». A нь цаг, C нь ямар зураг гэдэгт хариулсан урхи."),
    lcr("M-US", "How long does the ferry to the island take?",
        "It leaves from the pier behind the fish market.",
        "A little under an hour, usually.",
        "Eight dollars each way, or twelve return.",
        "I took it twice last year.",
        "B", "«How long...?» гэж арал руу гатлага онгоцоор хэр удаан явдгийг асууж байна. B нь «ихэвчлэн цаг хүрэхгүй» гэж "
             "хугацааг хэлсэн. A нь хаанаас хөдөлдөг, C нь үнэ гэсэн өөр асуултын хариу."),
    lcr("F-AU", "Did you get a chance to try the bread I left on your desk?",
        "Yes, there's a good chance of snow later this week.",
        "The desk by the window is free.",
        "I did. There's not a crumb of it left.",
        "It's my turn to try now.",
        "C", "Ширээн дээр орхисон талхыг амсаж үзсэн эсэхийг асууж байна. C нь «үзсэн, үйрмэг ч үлдээгүй» гэж их таалагдсанаа "
             "илэрхийлсэн. A нь «chance»-ийг «магадлал», D нь «try»-г өөр утгаар давтсан урхи."),
    lcr("M-UK", "You haven't by any chance come across a green water bottle in the lab, have you?",
        "Is that the one by the sink?",
        "I came across the bridge on my way to the lab.",
        "The water in the lab is safe to drink.",
        "There's a slim chance it'll turn green.",
        "A", "«come across» нь «санамсаргүй олж харах» гэсэн утгатай: эрэгтэй ногоон усны саваа хайж байна. A нь «угаалтуурын "
             "дэргэд байгаа тэр үү» гэж харснаа шууд бусаар хэлсэн. B нь «come across»-ыг «гатлах» гэж шууд ойлгосон урхи."),
    lcr("F-US", "I can't say I'm looking forward to another three-hour bus ride.",
        "I look forward to hearing from you again soon.",
        "At least we got window seats.",
        "It leaves from stop three at about eight.",
        "I can't say it in under three hours.",
        "B", "«I can't say I'm looking forward to...» нь «... огт хүсэхгүй байна» гэсэн зөөлөн гомдол. B нь «ядаж цонхны "
             "талын суудал таарсан шүү дээ» гэж тайтгаруулсан. A нь «look forward»-ыг, D нь «can't say»-г давтсан урхи."),
    lcr("M-AU", "Shouldn't someone let the caterers know that twelve of us don't eat meat?",
        "No, I haven't eaten there since the twelfth of May.",
        "The cat was let out twelve minutes ago.",
        "I'll meet you both at twelve.",
        "Rosa rang them yesterday to sort it out.",
        "D", "Эрэгтэй арван хоёр хүн мах иддэггүйг хоол бэлтгэгчдэд хэлэх хэрэгтэй биш үү гэж сануулж байна. D нь «Роза өчигдөр "
             "залгаад зохицуулчихсан» гэж аль хэдийн хийгдсэнийг хэлсэн. C-д «meet» нь «meat»-тэй адил сонсогддог урхи."),
    lcr("F-UK", "That's the third time this week the bike pump's gone missing from the shed.",
        "I've been missing the third lecture all week, I'm afraid.",
        "Thanks, but mine goes faster with thin tires.",
        "Maybe we should chain it to the wall.",
        "It shed its leaves in May.",
        "C", "Дугуйн шахуурга энэ долоо хоногт гурав дахь удаагаа алга болсон гэж гомдоллож байна. C нь «хананд гинжээр "
             "бэхэлбэл яасан юм бэ» гэсэн шийдэл санал болгосон. A нь «missing», D нь «shed» гэдэг үгийг өөр утгаар "
             "давтсан урхи."),
    lcr("M-US", "If you ask me, we're cutting it awfully fine by leaving at six.",
        "The film doesn't start until half past seven, though.",
        "I asked for mine to be cut very fine.",
        "I'd ask for the fine to be cut in half.",
        "It was a fine evening for a walk.",
        "A", "«cutting it fine» нь «цаг тулгаж байна» гэсэн хэлц: зургаад гарвал амжихгүй байх гэж санаа зовж байна. A нь "
             "«кино долоо хагасаас л эхэлнэ шүү дээ» гэж шууд бусаар санал зөрсөн. B, D нь «cut», «fine»-ыг шууд утгаар "
             "авсан урхи."),
    lcr("F-AU", "Word is the bookshop's giving away last year's calendars for nothing.",
        "I'd better get down there, then.",
        "I gave my word that I would be there by ten.",
        "The calendar says it's a holiday next Monday.",
        "It was a year ago today.",
        "A", "«Word is...» нь «... гэсэн яриа байна» гэсэн үг: номын дэлгүүр өнгөрсөн жилийн календарийг үнэгүй тарааж "
             "байгаа гэнэ. A нь «тэгвэл би очсон нь дээр» гэсэн зохимжтой хариу. B нь «word»-ыг «амлалт» гэж авсан урхи."),
    lcr("M-UK", "Remind me, was it you or Farid who offered to take the minutes?",
        "It only takes ten minutes to get there on foot.",
        "He reminded me twice.",
        "Me, I'm afraid. I've been regretting it ever since.",
        "Yes, he took it off the shelf.",
        "C", "«take the minutes» нь хурлын тэмдэглэл хөтлөх гэсэн үг; хэн хөтлөхөөр болсныг асууж байна. C нь «харамсалтай нь "
             "би, тэр цагаас хойш харамсаж л явна» гэж хариулсан. A нь «minutes»-ийг «минут» гэж ойлгосон урхи; хоёр "
             "хүний аль нь гэсэн асуултад «Yes» тохирохгүй."),
    lcr("F-US", "There's no point waiting for the rain to ease off, is there?",
        "I pointed at the one with the blue umbrella.",
        "Not really. Let's make a run for it.",
        "It's easy enough to wait for the bus there.",
        "The train leaves from the east platform.",
        "B", "Эмэгтэй бороо намдахыг хүлээгээд нэмэргүй биз дээ гэж санал нийлэхийг хүлээж байна. B нь «нээрээ тийм, гүйгээд "
             "гарцгаая» гэж зөвшөөрсөн. A нь «point», C нь «ease»-тэй төстэй «easy» гэсэн үгийн урхи."),
    lcr("M-AU", "You'd be doing me a huge favor if you could water my tomatoes while I'm away.",
        "It's my favorite kind of sauce for pasta, actually.",
        "The water was far too cold for me.",
        "I was away for most of July.",
        "Just show me where you keep the watering can.",
        "D", "Эрэгтэй эзгүй байх хугацаанд улаан лоолийг нь услахыг эелдгээр гуйж байна. D нь «услагуураа хаана байдгийг л "
             "зааж өг» гэж шууд бусаар зөвшөөрсөн. A нь «favor»-тэй төстэй «favorite», B нь «water» гэдэг үгийн урхи."),
    conversation(
        "Listen to a conversation between a student and an adviser at an international student office.",
        {"Student": "F-US", "Adviser": "M-AU"},
        [
            ("Student", "Hello. I've been offered a job at the campus language lab, and I was told I need permission from this office first."),
            ("Adviser", "That's right, for international students. How many hours are we talking about?"),
            ("Student", "Twelve a week during the term. They'd like fifteen, but I said twelve."),
            ("Adviser", "Either is fine. The limit is twenty hours a week while classes are in session."),
            ("Student", "And is it true that I have to wait a full year before working?"),
            ("Adviser", "No, that rule is for jobs off campus. On campus, you can start as soon as we've signed your form. I'll need a letter from the lab saying what the job is."),
            ("Student", "I have an email from the lab manager. Would that do?"),
            ("Adviser", "I'm afraid it has to be a signed letter. Once I have it, the approval takes two working days."),
            ("Student", "They want me to start on Monday, and today's Wednesday. I'll ask her for the letter this afternoon."),
            ("Adviser", "If it's here by tomorrow noon, Monday is still possible."),
        ],
        [
            q("What had the student misunderstood?",
              "How soon she may begin working",
              "How many hours a week she may work during the term",
              "Which office has to approve a job at the language lab",
              "Whether a job on campus needs any approval",
              "A", "detail",
              "Оюутан ажиллахын өмнө бүтэн жил хүлээх ёстой гэж сонссон байсан ч зөвлөх «тэр дүрэм кампусаас гадуурх ажилд "
              "хамаарна, кампус дотор маягтад гарын үсэг зурмагц эхэлж болно» гэсэн. Цагийн хязгаарыг тэр буруу ойлгоогүй, "
              "зөвхөн асуусан.",
              "No, that rule is for jobs off campus. On campus, you can start as soon as we've signed your form."),
            q("What will the student probably do this afternoon?",
              "Forward the lab manager's email to the adviser's office",
              "Tell the lab she can work fifteen hours",
              "Request a signed letter from the lab manager",
              "Come back to collect her approval",
              "C", "prediction",
              "Имэйл хангалтгүй, гарын үсэгтэй захидал хэрэгтэй гэсэн тул оюутан «өнөөдөр үдээс хойш түүнээс захидал "
              "гуйя» гэсэн. Зөвшөөрөл гарахад ажлын хоёр өдөр шаардагдах тул өнөөдөр авах боломжгүй.",
              "I'll ask her for the letter this afternoon."),
        ],
    ),
    conversation(
        "Listen to a conversation between two students.",
        {"Woman": "F-AU", "Man": "M-UK"},
        [
            ("Woman", "Right, the potluck's at six on Saturday, and the hall kitchen has exactly one oven. What are you making?"),
            ("Man", "My grandmother's baked rice. It needs forty minutes at a high heat."),
            ("Woman", "And my spinach pie needs fifty, but at a lower temperature. So they can't go in together."),
            ("Man", "Could yours go first? Pie is fine lukewarm, isn't it? Rice isn't."),
            ("Woman", "True. So pie in at four thirty, out at five twenty, then your rice until six."),
            ("Man", "Hold on. Yuki asked to warm her dumplings as well."),
            ("Woman", "She told me she's steaming them on the stove now, so the oven's ours."),
            ("Man", "Great. Although, if the rice comes out exactly at six, people will be standing around hungry."),
            ("Woman", "Then I'll start the pie at four fifteen, and everything moves up a quarter of an hour."),
            ("Man", "Perfect. I'll bring the foil. Last year someone's dish dried out completely."),
            ("Woman", "That was mine, thank you very much."),
        ],
        [
            q("Why will the woman's dish go into the oven first?",
              "It has to be cooked at a higher temperature than the rice.",
              "It is still good when it is no longer hot.",
              "It takes less time to bake than the man's dish does.",
              "Yuki needs the oven after her.",
              "B", "detail",
              "Эрэгтэй «бялуу бүлээн байсан ч зүгээр биз дээ, будаа бол тийм биш» гэхэд эмэгтэй зөвшөөрсөн. Бялуу бага "
              "температурт, тавин минут буюу будаанаас удаан болдог тул A, C буруу; Юки зуухан дээр жигнэх болсон.",
              "Could yours go first? Pie is fine lukewarm, isn't it? Rice isn't."),
            q("What does the woman mean when she says, \"That was mine, thank you very much\"?",
              "She is thanking the man for remembering her dish.",
              "She wants the man to return foil that he borrowed.",
              "She is reminding him that the oven was her idea.",
              "She is telling him, half joking, that the dried-out dish was her own.",
              "D", "inference",
              "Эрэгтэй «өнгөрсөн жил хэн нэгний хоол бүр хатчихсан» гэхэд эмэгтэй ингэж хариулсан. «thank you very much» "
              "энд талархал биш, тэр хоол өөрийнх нь байсныг хагас тоглоомоор, бага зэрэг гомдсон аятай хэлж байгаа хэрэг.",
              "Last year someone's dish dried out completely."),
        ],
    ),
    conversation(
        "Listen to a conversation between a student and a professor.",
        {"Student": "M-US", "Professor": "F-UK"},
        [
            ("Student", "Professor Halloran, may I ask about my participation grade? I got a six out of ten, and I haven't missed a single class."),
            ("Professor", "I know you haven't, Mateo. Attendance isn't the issue. In seven weeks, I think you've spoken twice."),
            ("Student", "I do the reading. I just need time to put a thought together, and by then the discussion has moved on."),
            ("Professor", "That's more common than you'd think. Here's an idea. Before each class, post one of your points on the discussion board. I count that as participation. And I'll sometimes open the class with your point and ask you to add a sentence."),
            ("Student", "So I'd know in advance that I'd be called on."),
            ("Professor", "Exactly. No surprises. Would that be bearable?"),
            ("Student", "More than bearable. Could the earlier weeks be regraded?"),
            ("Professor", "No, those stand. But the second half counts for more, so a six needn't stay a six."),
        ],
        [
            q("What is the reason for the student's low grade?",
              "He has missed several classes.",
              "He has not been doing the assigned reading before class.",
              "He has rarely contributed to class discussions.",
              "His comments were off the topic.",
              "C", "detail",
              "Профессор «ирц бол асуудал биш. Долоон долоо хоногт та хоёр л удаа ярьсан байх» гэсэн. Оюутан нэг ч хичээл "
              "таслаагүй, уншлагаа хийдэг тул A, B буруу.",
              "In seven weeks, I think you've spoken twice."),
            q("What does the professor imply by saying that \"a six needn't stay a six\"?",
              "She will regrade the early weeks if he posts enough comments online.",
              "His overall mark can still rise.",
              "She gave him the wrong grade by mistake and will correct it.",
              "A six is already a good grade for a quiet student.",
              "B", "inference",
              "Өмнөх долоо хоногуудын дүн хэвээр үлдэх ч «хоёрдугаар хагас илүү жинтэй» тул одооноос идэвхтэй оролцвол "
              "нийт оролцооны дүн өсөх боломжтой гэсэн үг. Дахин дүгнэхгүй гэж шууд хэлсэн тул A буруу.",
              "But the second half counts for more, so a six needn't stay a six."),
        ],
    ),
    conversation(
        "Listen to a conversation at a phone store.",
        {"Customer": "M-AU", "Clerk": "F-US"},
        [
            ("Customer", "Hi. I'm here for six weeks on a research visit, and I need a local number. What do you have without a contract?"),
            ("Clerk", "Two prepaid options. The basic one is twenty dollars for thirty days, with five gigabytes of data. The larger one is thirty-five, with twenty gigabytes."),
            ("Customer", "I mostly connect through the university network. Five would probably do. But thirty days doesn't cover six weeks."),
            ("Clerk", "There's a fifteen-dollar top-up that adds two weeks to either plan."),
            ("Customer", "Right. I'll take the basic one with the top-up. Can I add the top-up later, or does it have to be today?"),
            ("Clerk", "Any time before the thirty days end. After that the number is canceled."),
            ("Customer", "Then I'll pay for both now, so I can't forget."),
            ("Clerk", "Sensible. I'll set up the plan and the top-up together, then."),
        ],
        [
            q("Why does the man choose the basic plan rather than the larger one?",
              "It includes cheaper calls to his family abroad.",
              "It lasts two weeks longer than the larger plan.",
              "It can be canceled at any time.",
              "He has internet access elsewhere, so he needs little data.",
              "D", "detail",
              "Эрэгтэй «би ихэвчлэн их сургуулийн сүлжээгээр холбогддог, тав нь хүрэх байх» гэсэн, өөрөөр хэлбэл их дата "
              "хэрэггүй. Хоёр багц хоёулаа гучин хоног үйлчилдэг, нэмэлт нь алинд нь ч хоёр долоо хоног нэмдэг тул B буруу.",
              "I mostly connect through the university network. Five would probably do."),
            q("Why does the man decide to pay for the top-up immediately?",
              "He might otherwise lose his number.",
              "The top-up costs more if it is bought after thirty days.",
              "The clerk offers a lower price for buying both at once.",
              "He is leaving in two weeks.",
              "A", "inference",
              "Нэмэлтийг гучин хоног дуусахаас өмнө авах ёстой, «үүнээс хойш дугаар цуцлагдана» гэж худалдагч хэлсэн. "
              "Эрэгтэй мартахаас сэргийлж одоо төлсөн, эс бөгөөс дугаараа алдаж болзошгүй. Үнийн өсөлт, хөнгөлөлтийн тухай "
              "яриагүй.",
              "Any time before the thirty days end. After that the number is canceled."),
        ],
    ),
    announcement(
        "Listen to an announcement at a planetarium.",
        "M-UK",
        "Welcome to the Lakeside Planetarium. Tonight's show, Journey to the Outer Planets, begins at seven thirty and "
        "runs for forty-five minutes. Please note that once the lights go down, the doors stay shut. The dome has to "
        "be completely dark, and it takes your eyes several minutes to adjust, so even a moment of light from the "
        "corridor spoils the view for everyone. If you arrive late, you won't be admitted, but your ticket can be "
        "exchanged at the desk for the nine o'clock show, as long as seats remain. For the same reason, if you leave "
        "during the show, you can't come back in. Phones must be switched off, not just silenced, because their "
        "screens light up the dome.",
        [
            q("What is the main purpose of the announcement?",
              "To advertise a second show that has been added to tonight's program",
              "To explain why nobody may enter or re-enter once the show has started",
              "To describe what the audience will see tonight",
              "To ask people to hand in their phones",
              "B", "purpose",
              "Зарлагч гэрэл унтармагц хаалга хаалттай байх, хоцорсон хүнийг оруулахгүй, гарсан хүн буцаж орохгүй гэдгийг, "
              "шалтгаан нь бөмбөгөр танхим тас харанхуй байх ёстойг тайлбарласан. Утсыг хураахгүй, зөвхөн унтраахыг хүссэн.",
              "Please note that once the lights go down, the doors stay shut."),
            q("What can people who arrive after seven thirty do?",
              "Wait in the corridor until their eyes have adjusted to the dark",
              "Enter quietly through the door at the very back of the dome",
              "Swap their tickets for a later show if there is room",
              "Ask for their money back",
              "C", "detail",
              "Хоцорсон хүнийг оруулахгүй ч «суудал үлдсэн бол тасалбараа есөн цагийн үзүүлбэрээр сольж болно» гэсэн. "
              "Мөнгө буцаах тухай яриагүй, ямар ч хаалгаар орох боломжгүй.",
              "your ticket can be exchanged at the desk for the nine o'clock show, as long as seats remain"),
        ],
    ),
    announcement(
        "Listen to an announcement in a classroom.",
        "F-AU",
        "One requirement that's a little unusual. In the first three weeks, each of you has to come to my office "
        "hours once. It only needs to be five minutes, and you don't need a question. I do this because, every year, "
        "the students who most need help are the ones who never come, and by the time I learn their names it's week "
        "ten. If I've met you once, coming back is easier. My hours are Tuesdays and Thursdays from two to four. If "
        "you have a class at both times, email me and we'll find another slot. A video call counts only if you "
        "live off campus. The visit is worth two percent of your grade, simply for turning up.",
        [
            q("What is the professor mainly doing?",
              "Introducing a required short visit and explaining why",
              "Changing the days and times of her office hours for the rest of the term",
              "Offering extra help to weak students",
              "Explaining how grades are calculated",
              "A", "purpose",
              "Профессор эхний гурван долоо хоногт оюутан бүр нэг удаа өрөөнд нь ирэх ёстой гэсэн шаардлагыг танилцуулж, "
              "яагаад ингэдгээ тайлбарласан. Цагийн хуваариа өөрчлөөгүй, зөвхөн хэлж өгсөн.",
              "In the first three weeks, each of you has to come to my office hours once."),
            q("What does the professor imply about students who are struggling?",
              "They usually email her instead of coming to her office.",
              "They tend to have classes during her office hours.",
              "They ask questions that take too long to answer.",
              "They often avoid seeking help.",
              "D", "inference",
              "«Жил бүр тусламж хамгийн их хэрэгтэй оюутнууд нь хэзээ ч ирдэггүй хүмүүс байдаг» гэсэн нь хоцорч яваа "
              "оюутнууд тусламж хүсэхээс ихэвчлэн зайлсхийдэг гэсэн санаа. Иймээс тэр бүгдийг нэг удаа заавал ирүүлж байна.",
              "the students who most need help are the ones who never come"),
        ],
    ),
    talk(
        "Biology", "The monarch butterfly migration", "M-US",
        "Every autumn, something happens in North America that still amazes me. Millions of monarch butterflies leave "
        "the northern United States and southern Canada and fly south, some of them more than four thousand "
        "kilometers, to a few patches of mountain forest in central Mexico. They spend the winter there, hanging "
        "from the fir trees in huge clusters. Now, here's what makes this different from a bird migration. A bird "
        "that flies south has often made the trip before, or travels with birds that have. Not one of these "
        "butterflies has ever seen Mexico. Let me explain. Monarchs born in early summer survive only a few weeks. "
        "They mate, lay eggs on milkweed plants, and die. But the generation born at the end of summer is different. "
        "Those butterflies don't breed right away. They can survive for eight months or so, long enough to fly south, "
        "spend the winter, and start back north in spring. They get only part of the way. They lay eggs in the "
        "southern states and die, and it's their children and grandchildren who finish the journey. So the "
        "butterflies that arrive in Mexico each autumn are several generations removed from the ones that left it. "
        "How do they find the way? We know they steer by the sun, and that they correct for its movement across the "
        "sky using a kind of internal clock. Whether they also sense the earth's magnetic field is still being "
        "studied. What isn't in doubt is that the route is inherited, not learned. Nobody shows them.",
        [
            q("What is the talk mainly about?",
              "How monarchs survive the cold in the mountain forests of central Mexico",
              "Why monarch numbers have fallen in recent years",
              "How milkweed plants protect young monarchs from the animals that eat them",
              "How butterflies complete a journey none of them has made before",
              "D", "main_idea",
              "Илтгэгч хаан эрвээхэйн нүүдлийг хэд хэдэн үе дамжин гүйцэтгэдэг, Мексикт ирж буй эрвээхэйнүүд тэнд хэзээ ч "
              "очиж байгаагүй атлаа замаа олдгийг тайлбарласан. Тоо толгой цөөрсөн, сүүн өвс хамгаалдаг тухай яриагүй."),
            q("How is the generation born at the end of summer different from earlier ones?",
              "It feeds on fir trees instead of on milkweed plants during the journey.",
              "It delays breeding and survives far longer.",
              "It is born in Mexico.",
              "It flies only at night.",
              "B", "detail",
              "Зуны эхэнд төрсөн эрвээхэй хэдхэн долоо хоног амьдардаг бол зуны сүүлчийн үе «шууд үрждэггүй», найман сар "
              "орчим амьдарч чаддаг. Гацуур модонд тэд зөвхөн өвөлждөг, иддэг гэж хэлээгүй.",
              "Those butterflies don't breed right away. They can survive for eight months or so"),
            q("Why does the professor mention birds that fly south?",
              "To show that birds and butterflies follow the same routes to Mexico",
              "To explain how monarchs learned to steer by the position of the sun",
              "To stress that monarchs have no experienced guide",
              "To suggest that birds are the monarchs' main enemies on the way",
              "C", "function",
              "Шувуу бол урьд нь тэр замаар явсан эсвэл явж үзсэн шувуудтай хамт нисдэг. Илтгэгч үүнтэй харьцуулж, эдгээр "
              "эрвээхэйн нэг нь ч Мексикийг харж байгаагүй, замчлах туршлагатай хэн ч байхгүйг онцолсон.",
              "A bird that flies south has often made the trip before, or travels with birds that have."),
            q("What does the professor imply about the monarchs' possible magnetic sense?",
              "Scientists have not yet settled whether it plays a part in navigation.",
              "It has been shown to matter more to them than the position of the sun.",
              "It works only when the sky is cloudy.",
              "It is learned from the older generation.",
              "A", "inference",
              "Нарыг баримжаалдаг нь тодорхой гэсэн бол дэлхийн соронзон орныг мэдэрдэг эсэх нь «одоо ч судлагдаж байгаа» "
              "гэж хэлсэн. Тэгэхээр энэ асуулт хараахан шийдэгдээгүй.",
              "Whether they also sense the earth's magnetic field is still being studied."),
        ],
    ),
    talk(
        "Engineering", "How suspension bridges carry loads", "F-UK",
        "Let's talk about how a suspension bridge actually holds itself up. I'll start with a question. When a truck "
        "drives across, where does its weight go? Follow it with me. The truck presses down on the roadway, which we "
        "call the deck. The deck hangs from hundreds of vertical steel ropes. Those ropes pass the weight up to the "
        "two great main cables, the ones that sweep from tower to tower. The main cables are being pulled, stretched. "
        "Engineers say they're in tension. And they in turn pull down on the tops of the towers, so the towers are "
        "being squeezed, which we call compression. Finally, at each end of the bridge, the cables are fixed into "
        "enormous blocks of concrete, the anchorages, which stop the whole thing from sliding inward. So, pulled "
        "cables, squeezed towers. Why build this way? Because steel is extremely strong when you pull it, a thin "
        "cable can carry a huge load, and that lets you cross a very wide stretch of water without any supports in "
        "the middle. By the way, a main cable isn't one solid piece. It's thousands of wires, each only a few millimeters "
        "thick, bundled together. Now, the design has a weakness. A hanging deck is light and flexible, and "
        "that makes it sensitive to wind. In nineteen forty, a new bridge in the American state of Washington "
        "twisted itself apart in a wind that was strong but not unusual, only months after it opened. Nobody was "
        "hurt, but engineers learned the lesson. Since then, decks have been made stiffer, and their shapes are "
        "tested in wind tunnels first.",
        [
            q("What is the talk mainly about?",
              "Why a bridge in Washington collapsed in nineteen forty",
              "How steel cables are made from thousands of thin wires bundled together",
              "How a suspension bridge passes its load to the ground",
              "Why towers are built of concrete",
              "C", "main_idea",
              "Илтгэгч ачааны машины жин тавцангаас босоо татлага, гол кабель, цамхаг, бэхэлгээний блок руу хэрхэн "
              "дамждагийг дарааллаар нь тайлбарласан. Вашингтоны гүүр, утасны багц нь зөвхөн нэмэлт жишээ."),
            q("According to the professor, what do the anchorages do?",
              "They hold the cable ends in place.",
              "They support the middle of the deck from below.",
              "They squeeze the towers so that they stay upright.",
              "They protect the cables from strong winds.",
              "A", "detail",
              "Гүүрний хоёр үзүүрт кабелиуд асар том бетон блок буюу бэхэлгээнд бэхлэгдсэн байдаг бөгөөд тэдгээр нь бүх "
              "бүтцийг дотогш гулсахаас хамгаалдаг. Дунд хэсэгт ямар ч тулгуур байхгүй гэсэн тул B буруу.",
              "the cables are fixed into enormous blocks of concrete, the anchorages, which stop the whole thing from sliding inward"),
            q("Why can a suspension bridge cross a wide stretch of water without supports in the middle?",
              "Its towers are squeezed rather than stretched.",
              "Steel resists pulling so well that slender cables can bear the whole deck.",
              "Its deck is made much stiffer and heavier than an ordinary road.",
              "Its concrete blocks are extremely heavy.",
              "B", "detail",
              "«Ган татах хүчинд маш бат бөх тул нарийн кабель асар их ачаа даадаг», иймээс дунд нь тулгуургүйгээр өргөн "
              "усыг гаталж болдог гэж хэлсэн. Тавцан нь харин хөнгөн, уян хатан гэсэн тул C буруу.",
              "Because steel is extremely strong when you pull it, a thin cable can carry a huge load"),
            q("Why does the professor mention the bridge in Washington?",
              "To give an example of a bridge whose main cables were too thin",
              "To show that concrete anchorages can slide inward over time",
              "To criticize the tests done in wind tunnels",
              "To illustrate the risk of a light, flexible deck",
              "D", "function",
              "Илтгэгч «энэ загвар сул талтай»: дүүжин тавцан хөнгөн, уян тул салхинд мэдрэмтгий гээд, үүний жишээ болгож "
              "нээгдээд хэдхэн сарын дараа салхинд мушгиран нурсан гүүрийг дурдсан. Кабель нарийн байсан гэж хэлээгүй.",
              "A hanging deck is light and flexible, and that makes it sensitive to wind."),
        ],
    ),
]

LOWER = [
    lcr("M-AU", "Does the canteen sell hot soup on Mondays?",
        "Only in winter.",
        "I usually eat with my class.",
        "It was too hot to drink.",
        "Monday is my busiest day.",
        "A", "Гуанз даваа гарагт халуун шөл зардаг эсэхийг асууж байна. A нь «зөвхөн өвөл» гэж хариулсан. C нь «hot», D нь "
             "«Monday» гэдэг үгийг давтсан ч асуултад хариулаагүй."),
    lcr("F-US", "Your sister plays the drums, doesn't she?",
        "The drum is on the top shelf, I think.",
        "My brother is learning the guitar.",
        "Yes, in a band with her friends.",
        "We played cards all night.",
        "C", "Эгч чинь бөмбөр тоглодог биз дээ гэж лавлаж байна. C нь «тийм, найзуудтайгаа хамтлагт тоглодог» гэж "
             "баталсан. A нь «drum», D нь «play» гэдэг үгийг давтсан урхи."),
    lcr("M-UK", "I forgot to bring a pencil.",
        "I got it for my birthday last year.",
        "Take one of mine.",
        "I bring my lunch every day.",
        "It is red.",
        "B", "Харандаа авчрахаа мартсан хүнд B нь «минийхээс нэгийг ав» гэж тусалсан. A-д «got» нь «forgot»-той төстэй "
             "сонсогддог, C нь «bring» гэдэг үгийг давтсан урхи."),
    lcr("F-AU", "Why is the gym door locked?",
        "It's next to the pool.",
        "I go there on Fridays.",
        "Because I like sports.",
        "They're cleaning the floor.",
        "D", "«Why...?» гэж заалны хаалга яагаад түгжээтэй байгааг асууж байна. D нь «шалыг нь цэвэрлэж байгаа» "
             "гэж шалтгааныг хэлсэн. C нь «Because»-ээр эхэлсэн ч өөр зүйлийн шалтгаан."),
    lcr("M-US", "Can you take a photo of us?",
        "Yes, I took the bus here this morning.",
        "It's a photo of my dog.",
        "Of course. Stand closer.",
        "We are four.",
        "C", "Бидний зургийг авч өгөөч гэсэн хүсэлт. C нь «тэгэлгүй яах вэ, ойртоод зогс» гэж зөвшөөрсөн. A-д «took», "
             "«bus» нь «take», «us»-тай төстэй сонсогддог урхи."),
    lcr("F-UK", "It's my first day here, and I don't know anyone.",
        "Come and sit with us.",
        "I know the answer to number one.",
        "Yes, the first day of the week.",
        "Not today.",
        "A", "Эмэгтэй энд анхны өдрөө ирсэн, хэнийг ч танихгүй гэж байна. A нь «нааш ир, бидэнтэй суу» гэж урьсан. B нь "
             "«know», C нь «first day» гэдэг үгийг давтсан урхи."),
    lcr("M-AU", "How much homework did the teacher give us?",
        "She gave me a pen.",
        "At home, after dinner.",
        "It was very expensive.",
        "Just two pages of math, I think.",
        "D", "Багш хэр их гэрийн даалгавар өгснийг асууж байна. D нь «математикийн хоёр хуудас л байх» гэж хэмжээг хэлсэн. "
             "C нь «How much»-ийг үнэ гэж ойлгосон урхи."),
    conversation(
        "Listen to a conversation between two students at a bus stop.",
        {"Woman": "F-UK", "Man": "M-AU"},
        [
            ("Woman", "Oh no, it's raining hard. Should we wait for the campus bus?"),
            ("Man", "The sign says the next one comes in twenty minutes. Class starts in fifteen."),
            ("Woman", "So the bus is no good. But if we walk, we'll get wet. I didn't bring a coat."),
            ("Man", "I have a big umbrella. We can share it."),
            ("Woman", "Thanks. How long is the walk?"),
            ("Man", "Ten minutes if we go through the science building. We stay dry for half of the way."),
            ("Woman", "Good idea. But my shoes are new."),
            ("Man", "Then walk on the left side. The path is higher there, and there's less water."),
            ("Woman", "OK. Let's go before it gets worse."),
        ],
        [
            q("Why do the students decide not to take the bus?",
              "The bus stop is too far from their classroom.",
              "It would make them late.",
              "The bus does not run when it rains hard.",
              "The woman forgot to bring her bus card.",
              "B", "detail",
              "Дараагийн автобус хорин минутын дараа ирэх бол хичээл арван таван минутын дараа эхэлнэ. Тиймээс автобус "
              "хүлээвэл хоцорно. Эмэгтэй автобусны карт биш, хүрмээ авчраагүй.",
              "The sign says the next one comes in twenty minutes. Class starts in fifteen."),
            q("What does the man suggest to keep the woman's shoes dry?",
              "Taking her shoes off inside the science building",
              "Waiting until the rain stops",
              "Using the higher part of the path",
              "Standing under his umbrella at the bus stop",
              "C", "detail",
              "Эмэгтэй гутал нь шинэ гэхэд эрэгтэй «зүүн талаар яв, тэнд зам өндөр, ус бага» гэсэн. Шүхэр бол норохгүйн "
              "тулд хуваалцах зүйл, гуталтай холбоогүй.",
              "Then walk on the left side. The path is higher there, and there's less water."),
        ],
    ),
    announcement(
        "Listen to an announcement by a sports coach.",
        "M-UK",
        "Listen up, team. Your new uniforms are here. You can pick them up from my office tomorrow, between three and "
        "five. Each of you gets one shirt and one pair of shorts. Socks are not included, so please buy white ones "
        "yourself. Try the shirt on before you leave. If it is the wrong size, I can change it tomorrow, but not "
        "after that, because the extra ones go back to the shop on Thursday. And bring your signed form. No form, no "
        "uniform.",
        [
            q("What is the coach mainly talking about?",
              "Where to buy white socks",
              "A game on Thursday",
              "A new team form",
              "How to get the new uniforms",
              "D", "main_idea",
              "Дасгалжуулагч шинэ хувцсыг маргааш гурваас тавын хооронд өрөөнөөс нь авах, өмсөж үзэх, маягтаа авчрах зэргийг "
              "хэлж байна. Пүрэв гараг бол илүү гарсан хувцас дэлгүүрт буцах өдөр, тоглолт биш."),
            q("Why should players try on their shirts in the office?",
              "A wrong size can be changed only then.",
              "The coach wants to take a photo of the whole team.",
              "The shorts are all one size.",
              "The shop is closed.",
              "A", "detail",
              "Размер таарахгүй бол «маргааш сольж өгч чадна, харин түүнээс хойш үгүй», учир нь илүү хувцас пүрэв гарагт "
              "дэлгүүрт буцна. Тиймээс тэр дор нь өмсөж үзэх хэрэгтэй.",
              "If it is the wrong size, I can change it tomorrow, but not after that"),
        ],
    ),
    announcement(
        "Listen to an announcement on a campus radio station.",
        "F-US",
        "Good morning from Campus Radio. Here is some good news for coffee lovers. All this week, the café in the "
        "student center gives you a free coffee if you bring your own cup. The offer is for one coffee a day, before "
        "ten in the morning. Paper cups from home do not count. It must be a cup you can wash and fill again. Tea and "
        "hot chocolate are not part of the offer, but they are half price with your own cup. So wake up early, and "
        "save some trees.",
        [
            q("What do students need to do to get a free coffee?",
              "Listen to the radio station every morning this week",
              "Buy a tea or a hot chocolate first",
              "Bring a cup that can be reused",
              "Come after ten",
              "C", "detail",
              "Өөрийн аягатай ирвэл кофе үнэгүй, гэхдээ гэрээс авчирсан цаасан аяга тооцохгүй, «угаагаад дахин дүүргэж "
              "болдог аяга» байх ёстой. Санал нь арван цагаас өмнө хүчинтэй тул D буруу.",
              "It must be a cup you can wash and fill again."),
            q("What does the speaker say about tea?",
              "It is free for students before ten in the morning.",
              "It costs less with your own cup.",
              "It is sold only in paper cups this week.",
              "It is not served at the café anymore.",
              "B", "detail",
              "Цай, халуун шоколад үнэгүй саналд ороогүй ч «өөрийн аягатай бол хагас үнэтэй» гэсэн. Үнэгүй нь зөвхөн кофе.",
              "they are half price with your own cup"),
        ],
    ),
    announcement(
        "Listen to an announcement in a classroom.",
        "M-AU",
        "Good morning, class. Before you sit down, please look at the board. From today, we have a new seating plan. "
        "Find your name and go to that desk. I did not choose the seats because of your grades. I simply want you to "
        "work with new people. You will keep these seats for four weeks, and then we will change again. If you "
        "cannot see the board from your new seat, tell me after class, and I will move you forward. Please do not "
        "swap seats by yourselves.",
        [
            q("Why did the teacher make a new seating plan?",
              "So students work with different classmates",
              "So students with low grades sit near the front of the room",
              "So the room looks tidy",
              "So everyone can see",
              "A", "detail",
              "Багш «суудлыг дүнгээр чинь сонгоогүй. Би зүгээр л та нарыг шинэ хүмүүстэй ажиллаасай гэж хүсэж байна» "
              "гэсэн. Тэгэхээр зорилго нь өөр хүүхдүүдтэй хамтарч ажиллуулах.",
              "I simply want you to work with new people."),
            q("What should a student do if the board is hard to see?",
              "Swap seats with a friend",
              "Wait four weeks",
              "Move forward quietly",
              "Talk to the teacher afterward",
              "D", "detail",
              "Шинэ суудлаасаа самбар харагдахгүй бол «хичээлийн дараа надад хэл, би урагшлуулж суулгана» гэсэн. Өөрсдөө "
              "суудлаа солихыг хориглосон тул A, C буруу.",
              "tell me after class, and I will move you forward"),
        ],
    ),
]

UPPER = [
    lcr("F-AU", "I hate to be the one to bring it up, but the lab fridge is starting to resemble a science experiment of its own.",
        "I brought mine up from the basement this morning, as it happens.",
        "Point taken. I'll clear out my shelf tonight.",
        "The experiment went rather well.",
        "No, it resembles my old one.",
        "B", "Эмэгтэй лабораторийн хөргөгч «өөрөө шинжлэх ухааны туршилт шиг болж эхэллээ» гэж хошигнон, доторх хуучирсан "
             "хоолыг цэвэрлэх хэрэгтэйг далдуур сануулж байна. B нь шүүмжийг хүлээн авч, «өнөө орой тавиураа цэвэрлэе» "
             "гэсэн. A нь «bring up»-ыг шууд утгаар авсан урхи."),
    lcr("M-UK", "You might want to hold off on booking those flights until the grant decision is actually in writing.",
        "I held it for her while she was writing the booking down.",
        "The flight was held up for nearly two hours in the end.",
        "It was granted in March.",
        "You think they might still turn us down?",
        "D", "«You might want to hold off on...» нь «... хийхээ түр азнавал дээр» гэсэн болгоомжилсон зөвлөгөө: тэтгэлгийн "
             "шийдвэр албан бичгээр гараагүй байна. D нь далд санааг нь ойлгож, «татгалзаж магадгүй гэж бодож байна уу» "
             "гэж асуусан. A, B нь «hold»-ыг өөр утгаар давтсан урхи."),
    lcr("F-US", "For someone who claims to dislike public speaking, you certainly didn't look uncomfortable up there.",
        "I'd rather speak to someone in the public library.",
        "The chairs up there are not comfortable.",
        "Believe me, my knees were shaking behind that desk.",
        "No, I dislike the way it looks.",
        "C", "Эмэгтэй «олны өмнө ярих дургүй гэдэг хүний хувьд чи тайзан дээр огт тавгүй харагдсангүй» гэж тойруу замаар "
             "магтаж байна. C нь «итгээрэй, ширээний ард өвдөг минь чичирч байсан» гэж даруухнаар хариулсан. B нь "
             "«uncomfortable»-ыг сандлын тухай гэж ойлгосон урхи."),
    conversation(
        "Listen to a conversation between a student and a research librarian.",
        {"Student": "F-UK", "Librarian": "M-US"},
        [
            ("Student", "I've found a perfect source for my paper on city noise and sleep. It's a report with exactly the statistics I need."),
            ("Librarian", "Perfect is a word that makes me nervous. Who published it?"),
            ("Student", "Something called the Quiet Homes Institute. It looks very professional. There are charts, footnotes, everything."),
            ("Librarian", "Mm. Charts are cheap. Did you check who funds the institute?"),
            ("Student", "No, should I have?"),
            ("Librarian", "Well, I did a quick search while you were talking. Its main sponsor is a company that sells sound insulation for windows."),
            ("Student", "Oh. But that doesn't automatically make the numbers wrong, does it?"),
            ("Librarian", "Not at all. It's a reason to check them, not a reason to throw them away. Where do the footnotes go?"),
            ("Student", "Most of them point to the institute's own earlier reports."),
            ("Librarian", "A source that mostly cites itself is asking you to take its word for it."),
            ("Student", "So I can't cite it."),
            ("Librarian", "I didn't say that. Find the two or three studies it cites that are independent, and go to those. If they agree, cite them directly, and mention the report only as an example of how the industry presents the issue."),
            ("Student", "That's more work than I'd planned."),
            ("Librarian", "It usually is."),
        ],
        [
            q("What does the librarian imply when he says, \"Charts are cheap\"?",
              "A polished look proves nothing.",
              "The report cost little to produce and is therefore of low quality.",
              "The student should add some charts to her own paper.",
              "The library can print the charts for a small fee.",
              "A", "inference",
              "Оюутан тайланг диаграмм, зүүлттэй, «их мэргэжлийн харагдаж байна» гэхэд номын санч ингэж хариулаад хэн "
              "санхүүжүүлдгийг асуусан. Диаграмм хийх амархан тул гоё харагдах нь найдвартайн баталгаа биш гэсэн үг.",
              "Charts are cheap. Did you check who funds the institute?"),
            q("What does the librarian recommend that the student do with the report?",
              "Leave it out of her paper, because its sponsor profits from its conclusions",
              "Cite it as her main source but mention who funds it",
              "Follow it back to independent studies and rely on those instead",
              "Ask the institute for its raw data",
              "C", "detail",
              "Номын санч тайланг хаяхыг ч, гол эх сурвалж болгохыг ч зөвлөөгүй: иш татсан хараат бус хоёр гурван "
              "судалгааг олж, тэдгээрийг шууд иш тат, харин тайланг зөвхөн салбарынхан асуудлыг хэрхэн харуулдгийн жишээ "
              "болгон дурд гэсэн. «Иш татаж болохгүй гэж би хэлээгүй» гэсэн тул A буруу.",
              "Find the two or three studies it cites that are independent, and go to those."),
        ],
    ),
    announcement(
        "Listen to an announcement from a university accounts office.",
        "M-AU",
        "The following message is from the Student Accounts Office. Beginning this fall, students may pay tuition in "
        "four monthly installments, not in one sum at the start of the term. To join the plan, you must enroll "
        "online by the fifteenth of August and pay a one-time fee of forty dollars. Installments are then due on the "
        "first of each month, from September to December. No interest is charged. However, if a payment arrives more "
        "than five days late, a thirty-dollar charge is added, and after a second late payment the plan is canceled "
        "and the full balance becomes due at once. Students with an unpaid balance cannot register for spring "
        "courses. Scholarships are applied first, so your installments cover only what remains. Questions can be sent "
        "through the student portal.",
        [
            q("What is the main purpose of the announcement?",
              "To warn students that tuition must now be paid before the fifteenth of August",
              "To announce an increase in the fees charged for paying late",
              "To explain how scholarships are paid out",
              "To describe a new option for spreading tuition payments",
              "D", "purpose",
              "Энэ намраас сургалтын төлбөрийг нэг дор биш, сар бүрийн дөрвөн хэсэгт хувааж төлж болох шинэ боломжийг, "
              "түүний нөхцөлийг танилцуулж байна. Наймдугаар сарын арван тав бол төлбөрийн биш, бүртгүүлэх эцсийн хугацаа.",
              "students may pay tuition in four monthly installments, not in one sum at the start of the term"),
            q("What can be inferred about a student who pays late twice?",
              "She will be charged interest on what she still owes.",
              "She will lose the plan and have to settle the rest right away.",
              "She will lose her scholarship for the term.",
              "She will pay a forty-dollar fee again.",
              "B", "inference",
              "«Хоёр дахь удаагаа хоцорвол төлөвлөгөө цуцлагдаж, үлдэгдэл бүхэлдээ тэр даруй төлөгдөх ёстой болно» гэсэн. "
              "Хүү тооцохгүй гэж тодорхой хэлсэн тул A буруу.",
              "after a second late payment the plan is canceled and the full balance becomes due at once"),
        ],
    ),
    talk(
        "Business", "Planned obsolescence", "F-UK",
        "Here's a question to start with. Should a company make a product that lasts as long as possible? The "
        "engineer in you says yes. But think like a seller for a moment. If my light bulb lasts forty years, I sell "
        "you one bulb. This tension has a name, planned obsolescence, meaning the deliberate design of a product so "
        "that it needs replacing sooner than it otherwise would. The classic case is from the nineteen twenties. The "
        "world's major bulb manufacturers formed a cartel and agreed that their lamps would burn for about a thousand "
        "hours and no more, although longer-lasting bulbs were already on sale. Members whose bulbs lasted too long "
        "actually paid fines. That's physical obsolescence. There's a second kind, which is about style. Around the "
        "same time, car makers began changing the look of their models every year. Last year's car ran perfectly "
        "well. It simply looked old. Now, it's tempting to see a plot everywhere, and I want to push back on that a "
        "little. First, durability costs money. A phone built to last fifteen years would be heavier and dearer, and "
        "many buyers would honestly prefer the cheaper one. Second, some things are replaced because better ones "
        "arrive, and nobody planned that. And third, the bulb makers did have an engineering argument. A bulb that "
        "burns hotter gives more light for the electricity but fails sooner, so a thousand hours was a defensible "
        "compromise. Still, notice the fines. You don't fine people for a compromise they'd choose anyway. So my "
        "view is that the practice is real, but it can only survive where competitors agree not to compete, or where "
        "the customer can't easily judge how long a thing will last.",
        [
            q("What is the talk mainly about?",
              "How a group of bulb makers controlled prices in the nineteen twenties",
              "Why modern phones do not last as long as older ones",
              "What planned obsolescence is and when it can work",
              "How car makers persuaded people to buy a new model every year",
              "C", "main_idea",
              "Илтгэгч төлөвлөгөөт хуучрал гэж юу болохыг чийдэн, автомашины жишээгээр тайлбарлаж, эцэст нь энэ нь ямар "
              "нөхцөлд л оршин тогтнож чадахыг дүгнэсэн. Чийдэнгийн картель үнийг биш, шатах хугацааг хязгаарласан."),
            q("What does the professor say about the yearly changes to car models?",
              "They made older cars seem dated without making them work worse.",
              "They were introduced because the engines of earlier cars failed quickly.",
              "They were required by an agreement among the major car manufacturers.",
              "They made cars far cheaper.",
              "A", "detail",
              "«Өнгөрсөн жилийн машин төгс сайн явдаг байсан. Зүгээр л хуучин харагддаг байв» гэсэн. Энэ бол эвдрэлтэй "
              "биш, хэв маягтай холбоотой хоёр дахь төрлийн хуучрал. Тохиролцоо нь чийдэн үйлдвэрлэгчдийнх.",
              "Last year's car ran perfectly well. It simply looked old."),
            q("Why does the professor mention that members of the cartel paid fines?",
              "To show that the cartel was eventually punished by the authorities for its actions",
              "To explain why bulbs became dearer",
              "To prove that hotter bulbs fail sooner",
              "To argue that the limit was enforced, not simply sensible engineering",
              "D", "function",
              "Мянган цаг нь инженерийн хувьд хамгаалж болох тохиролцоо байсан ч илтгэгч «торгуулийг анзаар. Өөрсдөө "
              "сонгох байсан шийдлийн төлөө хүнийг торгодоггүй» гэсэн. Торгуулийг картель гишүүддээ ногдуулсан, эрх "
              "баригчид биш.",
              "You don't fine people for a compromise they'd choose anyway."),
            q("What is the professor's opinion about planned obsolescence?",
              "It is largely a myth invented by people who dislike large companies.",
              "It does happen, but only where rivals collude or buyers cannot judge durability.",
              "It is found in nearly every modern product.",
              "It benefits buyers by lowering prices.",
              "B", "attitude",
              "Илтгэгч «миний бодлоор энэ үзэгдэл бодитой, гэхдээ өрсөлдөгчид өрсөлдөхгүй байхаар тохирсон, эсвэл "
              "худалдан авагч эд хэр удаан эдлэгдэхийг дүгнэж чадахгүй газарт л оршин тогтноно» гэсэн. Хаа сайгүй хуйвалдаан "
              "харахыг ч, огт байхгүй гэхийг ч тэр дэмжээгүй.",
              "the practice is real, but it can only survive where competitors agree not to compete"),
        ],
    ),
    talk(
        "Astronomy", "Measuring star distances by parallax", "M-US",
        "Hold your thumb out at arm's length. Close one eye, then switch eyes. Your thumb seems to jump against the "
        "wall behind it. That jump is called parallax, and it's how we first measured the distance to a star. Here's "
        "the idea. Your two eyes are a few centimeters apart, and that's enough to shift a nearby thumb. For a star, "
        "we need a much longer baseline, so we use the earth's orbit. We photograph a star in January, and again in "
        "July, when the earth is on the opposite side of the sun. A nearby star shifts slightly against the far more "
        "distant ones. Measure the angle, and since we know the size of the orbit, simple geometry gives the "
        "distance. Simple in principle, that is. The angles are absurdly small. For even the nearest star, the shift "
        "is about the width of a small coin seen from four kilometers away. Now, a bit of history, because it's "
        "instructive. Ancient Greek astronomers knew that if the earth moved, the stars ought to show this shift. "
        "They looked, saw none, and many concluded the earth stands still. Their logic was perfectly sound. What "
        "misled them was a hidden assumption, that the stars were fairly near. In fact they're so remote that the "
        "shift was far beyond any instrument of the time, and it wasn't finally measured until eighteen thirty-eight. "
        "So the absence of evidence told them something true, only not what they thought. One limitation. Beyond a "
        "certain distance the angle becomes too small even for us. Space telescopes have pushed that limit out "
        "enormously, but for other galaxies we rely on different methods, and those methods were themselves "
        "calibrated using parallax.",
        [
            q("What is the talk mainly about?",
              "How a star's apparent shift reveals its distance, and what limits the method",
              "Why ancient astronomers believed that the earth stood still in space",
              "How space telescopes photograph other galaxies",
              "Why human eyes are a few centimeters apart",
              "A", "main_idea",
              "Илтгэгч эрхий хурууны жишээгээр параллаксыг тайлбарлаж, одны харагдах шилжилтээр зайг хэрхэн тооцдог, өнцөг "
              "хэт бага болоход арга хэрхэн хязгаарлагддагийг ярьсан. Грекчүүдийн түүх нь зөвхөн сургамжтай жишээ."),
            q("Why are a star's positions compared six months apart?",
              "So that the star has had time to move a measurable distance on its own",
              "So that the viewing points are far apart",
              "So that the star can be photographed against the summer sky",
              "So that the sun does not block the view of the star",
              "B", "detail",
              "Одны хувьд «илүү урт суурь шугам хэрэгтэй, тиймээс дэлхийн тойрог замыг ашигладаг»: нэгдүгээр, долдугаар "
              "сард дэлхий нарны эсрэг хоёр талд байдаг. Шилжилт нь од өөрөө хөдөлснөөс биш, ажиглах цэг өөрчлөгдсөнөөс "
              "үүсдэг тул A буруу.",
              "For a star, we need a much longer baseline, so we use the earth's orbit."),
            q("What does the professor imply about the Greek astronomers who concluded that the earth stands still?",
              "They lacked the mathematical skill to calculate the angle that they had observed.",
              "They ignored the evidence in front of them.",
              "They reasoned correctly from a mistaken belief about distance.",
              "They never tried to test their ideas.",
              "C", "inference",
              "Илтгэгч «тэдний логик төгс зөв байсан. Тэднийг төөрөгдүүлсэн зүйл бол одод нэлээд ойрхон гэсэн далд "
              "таамаглал» гэсэн. Тэд шилжилтийг хайж үзсэн ч олоогүй тул B, D буруу; өнцгийг огт ажиглаагүй тул A буруу.",
              "Their logic was perfectly sound. What misled them was a hidden assumption, that the stars were fairly near."),
            q("Why does the professor mention that other methods were calibrated using parallax?",
              "To explain why parallax cannot be applied to stars inside our own galaxy",
              "To suggest that those other methods are more accurate than parallax is",
              "To criticize the cost of space telescopes",
              "To show that farther measurements still depend on parallax",
              "D", "function",
              "Параллакс тодорхой зайнаас цааш хэрэглэгдэхгүй ч бусад галактикийн зайг хэмжих аргуудыг параллаксаар "
              "тохируулсан гэж хэлсэн. Ингэснээр хязгаартай хэдий ч энэ арга холын хэмжилтийн суурь хэвээр байгааг "
              "харуулсан.",
              "those methods were themselves calibrated using parallax"),
        ],
    ),
]

TEST = {
    "number": 8,
    "summary": "Хаан эрвээхэйн нүүдэл, дүүжин гүүр ачааг хэрхэн даадаг, төлөвлөгөөт хуучрал, оддын зайг параллаксаар хэмжих",
    "router": ROUTER,
    "lower": LOWER,
    "upper": UPPER,
}
