"""TOEFL Listening Lab test 07."""

from parts import announcement, conversation, lcr, q, talk

ROUTER = [
    lcr("M-AU", "Where do I return these rented ice skates?",
        "At the booth by the exit.",
        "Yes, I skate here nearly every winter.",
        "They were twelve dollars for two hours.",
        "Until the rink closes at nine tonight.",
        "A", "Түрээсийн тэшүүрийг хаана буцааж өгөхийг асууж байна. Зөвхөн A газрыг хэлсэн: «гарцын дэргэдэх мухлагт». C "
             "нь үнэ, D нь хугацаа буюу өөр асуултын хариу."),
    lcr("F-US", "Who's bringing the tent for the camping trip?",
        "It's about two hours north.",
        "For three nights, near the lake, I think.",
        "Omar said he'd borrow his uncle's.",
        "I tripped on the way here.",
        "C", "Майхныг хэн авчрахыг асууж байна. C нь «Омар авга ахынхаа майхныг зээлнэ гэсэн» гэж хүнийг нь хэлсэн. B нь "
             "хэдэн хоног, A нь хэр хол гэдэгт хариулсан; D нь «trip» гэдэг үгийг «бүдрэх» утгаар давтсан урхи."),
    lcr("M-UK", "Have you tried the dumpling stall behind the bus depot yet?",
        "The bus leaves in ten minutes.",
        "I tried to call you from the depot.",
        "Twice this week already. The line moves quickly.",
        "It stalled halfway up the hill.",
        "C", "Автобусны паркийн ард байдаг банштай мухлагт очиж үзсэн эсэхийг асууж байна. C нь «энэ долоо хоногт хоёр "
             "удаа очсон» гэж хариулсан. B нь «tried», D нь «stall» гэдэг үгийг өөр утгаар давтсан урхи."),
    lcr("F-UK", "You're not going to leave those paint cans in the hallway all week, are you?",
        "They'll be gone by tonight, I promise.",
        "It can hold about four liters of paint.",
        "The hallway was painted pale green.",
        "I'm leaving for the coast on Friday morning.",
        "A", "Эмэгтэй будгийн савнуудыг коридорт долоо хоногийн турш орхих гэж байгаад дургүйцэж байна. A нь «өнөө орой "
             "гэхэд алга болно, амлаж байна» гэж тайвшруулсан. D нь «leave»-ийг «явах» утгаар, B, C нь «paint», "
             "«hallway»-г давтсан урхи."),
    lcr("M-US", "I could have sworn the bakery on Ferry Lane stayed open till eight.",
        "They bake everything on the top floor of the mill.",
        "I swear I'll pay you back by eight o'clock tonight.",
        "No, I only ate two of the small ones.",
        "It did, until they cut their hours last month.",
        "D", "«I could have sworn...» нь «лав тэгдэг байсан даа» гэсэн гайхсан үг: талх нарийн боовны газар хаалттай "
             "байжээ. D нь «тэгдэг байсан, өнгөрсөн сараас цагаа багасгасан» гэж тайлбарласан. B нь «swear», C нь "
             "«eight»-тэй ижил сонсогдох «ate» гэсэн урхи."),
    lcr("F-AU", "Would you be up for swapping seats so I can sit by the aisle?",
        "Be my guest. I'd rather have the window anyway.",
        "It's in aisle four, next to the rice.",
        "I've been up since five this morning.",
        "No, I sat my exam last week.",
        "A", "«Would you be up for...?» нь «... хийх үү» гэсэн хүсэлт: эмэгтэй суудлаа солихыг гуйж байна. A нь «Be my guest» буюу «тэгэлгүй яах вэ» гээд, «би "
             "угаасаа цонхны талд суух дуртай» гэж зөвшөөрсөн. C нь «up»-ийг «сэрүүн» гэж, B нь «aisle»-г дэлгүүрийн "
             "эгнээ гэж авсан урхи."),
    lcr("M-AU", "That documentary dragged on a bit toward the end, didn't it?",
        "They dragged it out of the lake in the end.",
        "Yes, I documented it all.",
        "It ends at the next stop.",
        "I must admit I nodded off twice.",
        "D", "«dragged on» нь «сунжирсан, уйтгартай болсон» гэсэн утгатай. D нь «үнэнийг хэлэхэд хоёр ч удаа зүүрмэглэчихсэн» "
             "гэж шууд бусаар санал нийлсэн. A нь «drag»-ийг «чирэх» гэж шууд ойлгосон урхи."),
    lcr("F-US", "Do you reckon we can squeeze one more chair around this table?",
        "I squeezed the lemons for the dressing earlier.",
        "Only if someone sits on the corner.",
        "It was the best table in the whole restaurant.",
        "The chairman will be here around ten, I reckon.",
        "B", "Энэ ширээнд дахиад нэг сандал багтаах уу гэж асууж байна. B нь «хэн нэг нь буланд суувал л» гэж болзолтой "
             "хариулсан. A нь «squeeze»-ийг «шүүс шахах» гэж, D нь «chair»-тай төстэй «chairman» гэсэн үгээр "
             "төөрөгдүүлсэн."),
    lcr("M-UK", "How come nobody told me the field trip had been pushed back a week?",
        "It was in the group chat on Monday night.",
        "We came by coach, the same as last year, I believe.",
        "It was a week in the mountains.",
        "I pushed it back against the wall.",
        "A", "«How come...?» нь «яагаад» гэсэн асуулт: аялал хойшилсныг надад яагаад хэн ч хэлээгүй юм бэ гэж байна. A нь "
             "«даваа гарагийн орой бүлгийн чатад бичсэн байсан» гэж шууд бусаар хариулсан. B нь «come»-ийг «ирэх» гэж "
             "ойлгосон урхи."),
    lcr("F-UK", "I'd steer clear of the ring road at this hour if I were you.",
        "I've never learned to steer a boat, I'm afraid.",
        "The ring was a present from my grandmother.",
        "Is the traffic that bad?",
        "It takes about an hour to clear the snow.",
        "C", "«steer clear of» нь «холуур яв, зайлсхий» гэсэн хэлц: энэ цагт тойрог замаар бүү яв гэж зөвлөж байна. C нь "
             "«түгжрэл тийм их байна уу» гэж шалтгааныг нь тодруулсан. A нь «steer», B нь «ring», D нь «clear», "
             "«hour»-ыг шууд утгаар авсан урхи."),
    lcr("M-US", "It wouldn't hurt to double-check the address before we print two hundred invitations.",
        "The printer is two hundred dollars cheaper online.",
        "It only hurts when I press on it, to be honest.",
        "Fair point. I'll call the venue right now.",
        "She invited us both for Sunday.",
        "C", "«It wouldn't hurt to...» нь «... хийхэд илүүдэхгүй» гэсэн эелдэг зөвлөгөө: урилга хэвлэхээс өмнө хаягаа "
             "дахин шалгая гэж байна. C нь зөвшөөрч, «одоо газар руу нь залгая» гэсэн. B нь «hurt»-ийг «өвдөх» гэж шууд "
             "ойлгосон урхи."),
    lcr("F-AU", "Aren't you supposed to be on your way to the dentist by now?",
        "It's on the way to the post office.",
        "He's supposed to be very good.",
        "By bus, usually, or on foot.",
        "They rang this morning and moved me to Thursday.",
        "D", "Эмэгтэй «чи одоо шүдний эмч рүү явж байх ёстой биш үү» гэж гайхаж байна. D нь «өглөө залгаад пүрэв гараг руу "
             "шилжүүлсэн» гэж яагаад яваагүйгээ тайлбарласан. A нь «on the way»-г, B нь «supposed»-ийг давтсан урхи."),
    conversation(
        "Listen to a conversation between a student and a testing center employee.",
        {"Student": "M-US", "Employee": "F-UK"},
        [
            ("Student", "Hi. I need to take the Spanish placement test before I can register for a class. Can I do it this week?"),
            ("Employee", "Let me see. We run it on Tuesdays and Fridays. Tomorrow's session is already full, I'm afraid. Friday at two still has places."),
            ("Student", "Friday at two I have a chemistry lab. Is there anything in the morning?"),
            ("Employee", "Not this week. But registration for language classes doesn't open until the eighteenth, so you could wait for next Tuesday, the twelfth. That's at ten."),
            ("Student", "Oh, I thought registration started this coming Monday."),
            ("Employee", "That's for general courses. Languages open a week later, exactly because of placement."),
            ("Student", "Then next Tuesday works. Do I need to bring anything?"),
            ("Employee", "Your student card. Without it, we can't let you sit the test."),
            ("Student", "Mine's being replaced. I only have a temporary paper one, with no photo."),
            ("Employee", "Hmm. Then bring your passport as well. We need a photo."),
            ("Student", "My passport's at my parents' place. Would a driver's license do?"),
            ("Employee", "That's fine."),
        ],
        [
            q("Why is the student able to wait until next week to take the test?",
              "The session on Friday afternoon has been moved to the morning.",
              "Language classes open for sign-up later than he thought.",
              "General registration was delayed a week.",
              "The chemistry lab that he has on Friday afternoon was canceled.",
              "B", "inference",
              "Оюутан бүртгэл ирэх даваа гарагт эхэлнэ гэж бодож байсан ч ажилтан «хэлний хичээлийн бүртгэл арван найм "
              "хүртэл нээгдэхгүй» гэж хэлсэн. Тиймээс ирэх мягмар гарагийн арван хоёрны өдрийн шалгалт амжина. Ерөнхий хичээлийн "
              "бүртгэл хойшлоогүй тул C буруу.",
              "But registration for language classes doesn't open until the eighteenth, so you could wait for next Tuesday, the twelfth."),
            q("What will the student probably bring to the test?",
              "His paper card together with his driver's license",
              "A new plastic student card",
              "His passport and a recent photograph",
              "A letter from the registration office",
              "A", "prediction",
              "Түр цаасан үнэмлэх нь зураггүй тул ажилтан зурагтай бичиг баримт нэмж авчрахыг хүссэн. Паспорт нь эцэг "
              "эхийнд нь байгаа тул оюутан жолооны үнэмлэх болох уу гэж асуухад «болно» гэсэн. Шинэ үнэмлэх нь хараахан "
              "гараагүй.",
              "My passport's at my parents' place. Would a driver's license do?"),
        ],
    ),
    conversation(
        "Listen to a conversation between two housemates.",
        {"Woman": "F-AU", "Man": "M-UK"},
        [
            ("Woman", "Dev, Karin moves out on Sunday, so the internet bill needs a new split."),
            ("Man", "It's sixty dollars, isn't it? So fifteen each becomes twenty. I can cope with that."),
            ("Woman", "Or we drop to the basic plan. That's forty-five, so we'd each still pay fifteen."),
            ("Man", "Hmm. Basic is half the speed, though. Lucia does video calls for work all day. She'd never agree."),
            ("Woman", "True. I hadn't thought of her calls. OK, we keep the fast plan. But Karin's name is on the contract. Someone has to take it over."),
            ("Man", "Not me. I'm leaving in June myself."),
            ("Woman", "Then I will. I'm here until next year. But I'd like you two to send me your share by the first of the month, because the payment comes out of my account on the third."),
            ("Man", "Fair enough. I'll set up an automatic transfer tonight. Last time I paid Karin late, she charged me a cookie tax."),
            ("Woman", "I'll think of something worse."),
        ],
        [
            q("Why do the speakers decide against the cheaper plan?",
              "Karin wants to keep the contract in her name.",
              "It would cost each person more than the current plan does now.",
              "The contract cannot be changed until June.",
              "A housemate depends on a fast connection for her job.",
              "D", "detail",
              "Энгийн багц хоёр дахин удаан бөгөөд эрэгтэй «Лусиа өдөржин ажлынхаа видео дуудлага хийдэг, тэр хэзээ ч "
              "зөвшөөрөхгүй» гэсэн. Хямд багцаар хүн бүр арван тав хэвээр төлөх байсан тул B буруу; зургадугаар сар бол "
              "эрэгтэйн нүүх хугацаа.",
              "Basic is half the speed, though. Lucia does video calls for work all day."),
            q("What does the woman imply when she says, \"I'll think of something worse\"?",
              "She will not put up with late payments.",
              "She believes that Karin treated the man unfairly.",
              "She regrets agreeing to put the contract in her own name.",
              "She plans to raise each person's share next month.",
              "A", "inference",
              "Эрэгтэй Каринд мөнгөө хоцорч өгөхөд «жигнэмэгийн татвар» төлж байснаа хошигноход эмэгтэй «би үүнээс ч "
              "дор юм бодож олно» гэсэн. Төлбөр гуравны өдөр дансаас нь гарах тул хувиа хугацаанд нь өгөхийг хошин "
              "маягаар сануулж байна.",
              "I'll think of something worse."),
        ],
    ),
    conversation(
        "Listen to a conversation between a student and a professor.",
        {"Student": "F-US", "Professor": "M-AU"},
        [
            ("Student", "Professor Nakamura, a quick question about sources. For my paper on the textile strike, I interviewed my great-aunt, who worked at the mill. Can I cite that?"),
            ("Professor", "An interview you did yourself? Certainly. It's a primary source. But here's my concern. She's remembering events from sixty years ago, and memory reshapes things."),
            ("Student", "So I shouldn't rely on it?"),
            ("Professor", "Not for dates and numbers. For those, go to the newspapers. Go to her for what the papers can't give you. What it felt like, what people said at home."),
            ("Student", "She did say something odd. She insists the strike lasted all winter, but the newspapers say three weeks."),
            ("Professor", "Now that's interesting. Don't hide that. Write about why it might have felt like a whole winter to her."),
            ("Student", "I was going to leave it out, since it made her look unreliable."),
            ("Professor", "It makes your paper better. And put the full transcript in an appendix."),
        ],
        [
            q("According to the professor, how should the student treat the interview?",
              "As the main evidence for when the events took place",
              "As an appendix only, without quoting it in the paper",
              "As a replacement for newspaper reports that are missing",
              "As a record of how people experienced the events, not of exact facts",
              "D", "detail",
              "Профессор огноо, тоо баримтыг сониноос авч, харин ярилцлагаас «сонин өгч чадахгүй зүйлийг: ямар санагдаж "
              "байсан, гэртээ хүмүүс юу ярьдаг байсныг» авахыг зөвлөсөн. Тэгэхээр ярилцлага бол яг баримтын биш, хүмүүсийн "
              "туулсан зүйлийн эх сурвалж.",
              "Go to her for what the papers can't give you. What it felt like, what people said at home."),
            q("What is the professor's attitude toward the disagreement between the great-aunt and the newspapers?",
              "He sees it as something worth examining in the paper.",
              "He thinks it shows that newspapers of the time were careless.",
              "He worries that it makes the whole interview unusable as a source.",
              "He doubts that the student heard her correctly.",
              "A", "attitude",
              "Профессор энэ зөрүүг «сонирхолтой юм, бүү нуу» гээд, яагаад түүнд бүтэн өвөл мэт санагдсаныг бичихийг "
              "зөвлөж, «энэ нь таны ажлыг улам сайжруулна» гэсэн. Тэгэхээр үүнийг сул тал биш, судлах үнэ цэнтэй зүйл гэж "
              "үзэж байна.",
              "Don't hide that. Write about why it might have felt like a whole winter to her."),
        ],
    ),
    conversation(
        "Listen to a conversation at a kitchen appliance store.",
        {"Customer": "F-UK", "Clerk": "M-US"},
        [
            ("Customer", "Hi. I bought this blender here about three weeks ago, and the motor already smells of burning. I'd like to return it, but I can't find the receipt."),
            ("Clerk", "I'm sorry about that. Without a receipt, I can usually only offer store credit. Did you pay by card?"),
            ("Customer", "Yes, with my debit card. It was a Saturday. The ninth, I think. No, wait, the second. It was the day of the street fair."),
            ("Clerk", "The second. Here it is. Fifty-four ninety-nine. So, since it's faulty and within thirty days, you can have a refund to the card, or a replacement."),
            ("Customer", "Is the replacement the same model? I'd rather not go through this twice."),
            ("Clerk", "We have the same one, or for ten dollars more there's one with a stronger motor and a two-year guarantee."),
            ("Customer", "Hmm. I only make smoothies. Just give me my money back, please, and I'll shop around."),
            ("Clerk", "No problem. It should reach your account in three to five days."),
        ],
        [
            q("How is the clerk able to confirm the purchase?",
              "By searching for the card payment",
              "By finding the customer's name on a store account",
              "By checking the guarantee card inside the box",
              "By matching the number printed on the blender's motor",
              "A", "detail",
              "Баримт байхгүй ч худалдагч картаар төлсөн эсэхийг асууж, үйлчлүүлэгч дебит картаар төлсөн өдрөө хэлэхэд "
              "тэр өдрийн төлбөрөөс худалдан авалтыг олсон. Баталгааны хуудас, дэлгүүрийн данс, моторын дугаарын тухай "
              "яриагүй.",
              "Did you pay by card?"),
            q("What can be inferred about the customer?",
              "She believes that the store sold her a blender that had been used.",
              "She may buy her next blender somewhere else.",
              "She thinks the stronger model is worth the price.",
              "She would have preferred store credit to a refund.",
              "B", "inference",
              "Үйлчлүүлэгч солиулахын оронд «мөнгийг минь буцааж өгөөд орхи, би өөр газруудаар үзье» гэсэн. «shop "
              "around» нь өөр дэлгүүрүүдийг харьцуулж үзнэ гэсэн үг тул дараагийн холигчоо өөр газраас авч магадгүй.",
              "Just give me my money back, please, and I'll shop around."),
        ],
    ),
    announcement(
        "Listen to an announcement in a subway station.",
        "F-US",
        "Attention, passengers at Harbor Square. The elevator between the street and the northbound platform is out "
        "of service until further notice. The southbound elevator is working normally. If you need a step-free route "
        "to northbound trains, please do not take a wheelchair or a stroller on the escalators. Take any southbound "
        "train one stop to Dock Street, where you can cross to the northbound platform on the same level, and ride "
        "back. Your ticket remains valid for this extra journey. Passengers arriving on northbound trains who cannot "
        "manage the stairs should stay on board to Museum Station and ask staff there for the free accessible "
        "minibus. We apologize for the inconvenience.",
        [
            q("What is the main purpose of the announcement?",
              "To warn passengers that the escalators are closed for checks",
              "To announce that northbound trains will not stop at Harbor Square",
              "To give a route that avoids a broken elevator",
              "To tell passengers that tickets to Dock Street are free this week",
              "C", "purpose",
              "Хойд чиглэлийн тавцангийн цахилгаан шат ажиллахгүй байгаа тул шатгүй явах тойрог замыг тайлбарлаж байна. "
              "Галт тэрэг хэвийн зогсож, урсдаг шат ажиллаж байгаа; зөвхөн нэмэлт аялалд тасалбар хүчинтэй гэсэн болохоос "
              "үнэгүй гээгүй.",
              "The elevator between the street and the northbound platform is out of service until further notice."),
            q("What should a passenger with a stroller do to reach the northbound platform?",
              "Use the escalator while a staff member holds the stroller",
              "Wait at street level for the minibus to Museum Station",
              "Travel one stop the other way and change platforms there",
              "Walk along the platform to the southbound elevator and cross the bridge",
              "C", "detail",
              "Зарлагч урд чиглэлийн галт тэргээр нэг буудал яваад, «Dock Street»-д нэг түвшинд байгаа хойд чиглэлийн "
              "тавцан руу шилжээд буцаж ирэхийг зөвлөсөн. Тэргэнцэртэй урсдаг шатаар явж болохгүй гэсэн тул A буруу; "
              "микроавтобус нь хойд чиглэлийн галт тэргээр ирж буй зорчигчдод зориулсан.",
              "Take any southbound train one stop to Dock Street, where you can cross to the northbound platform on the same level, and ride back."),
        ],
    ),
    announcement(
        "Listen to an announcement in a classroom.",
        "M-UK",
        "Right, the debate assignment. In two weeks we'll debate whether cities should charge drivers to enter the "
        "center. You will not choose your side. On the day, I'll toss a coin for each pair, so you have to prepare "
        "both positions. I do this on purpose. Arguing well for a view you dislike is the whole skill. Each speaker "
        "gets four minutes, then two minutes to answer the other side. I'm not grading who wins. I'm grading how "
        "fairly you describe your opponent's best argument before you attack it. One page of notes is allowed, but "
        "no slides. Pairs are on the course page from tonight.",
        [
            q("What is the main purpose of the announcement?",
              "To ask students to vote on a topic for a class debate",
              "To tell students which side each of them will defend",
              "To announce the winners of a debate held last week",
              "To explain how a debate will be organized and what will be assessed",
              "D", "purpose",
              "Профессор мэтгэлцээний сэдэв, талыг хэрхэн оноох, цаг, юуг үнэлэхээ тайлбарлаж байна. Талыг тухайн өдөр зоос "
              "шидэж шийдэх тул одоо хэлээгүй, иймээс B буруу.",
              "On the day, I'll toss a coin for each pair, so you have to prepare both positions."),
            q("Why does the professor decide the sides by tossing a coin?",
              "So that students practice defending views they reject",
              "So that no student can complain the grading was unfair",
              "So that neither side of the room has more speakers than the other",
              "So that pairs finish preparing sooner",
              "A", "detail",
              "Профессор «би үүнийг зориуд хийдэг. Өөрт таалагддаггүй үзэл бодлыг сайн хамгаалах нь л гол ур чадвар» гэсэн. "
              "Аль талд орохоо мэдэхгүй тул оюутнууд хоёр байр суурийг хоёуланг нь бэлтгэх болно.",
              "Arguing well for a view you dislike is the whole skill."),
        ],
    ),
    talk(
        "Earth science", "How soil forms", "F-AU",
        "Most of us walk on soil every day without giving it a thought. We call it dirt. So let me ask you. What is "
        "soil actually made of, and where does it come from? A common answer is that soil is simply rock that has "
        "been ground into powder. That's only half the story. Soil starts with rock, yes. Water gets into cracks, "
        "freezes, expands, and splits the stone. Rainwater, which is slightly acidic, slowly dissolves some minerals. "
        "We call all of this weathering. But crushed rock on its own is not soil. Nothing much will grow in it. What "
        "turns it into soil is life. The first arrivals are often lichens, which can cling to bare rock. When they "
        "die, their remains mix with the rock grains. Then come mosses, then small plants, and their roots pry the "
        "cracks wider. Worms and insects drag dead leaves down and mix everything together. That dark, rotted "
        "material is called humus, and it's what holds water and feeds the next plants. Here's the part that "
        "surprises people. This is extremely slow. In many places it takes several hundred years to build a layer of "
        "soil as thick as your thumb. A single heavy storm on a bare field can wash that away in an afternoon. And "
        "one more thing. If you scoop up a handful of good soil, about half of what you're holding isn't solid at "
        "all. It's tiny spaces filled with air and water, and roots need both.",
        [
            q("What is the talk mainly about?",
              "Why soil is being lost faster than it can be replaced on farms",
              "How broken rock and living things slowly produce soil",
              "How lichens manage to grow on bare rock",
              "How soil in cold regions differs from soil in warm ones",
              "B", "main_idea",
              "Илтгэгч чулуу өгөршиж бутрах, дараа нь хаг, хөвд, ургамал, өт хорхой түүнийг хөрс болгодог удаан үйл явцыг "
              "тайлбарласан. Хөрс алдагдах, хаг ургах нь зөвхөн нэг хэсэг нь."),
            q("According to the professor, what does humus do?",
              "It lets lichens cling to bare rock.",
              "It splits stones apart when it freezes.",
              "It dissolves the minerals in rock.",
              "It keeps moisture in the soil and nourishes new plants.",
              "D", "detail",
              "Ялзмаг бол «ус барьж, дараагийн ургамлыг тэжээдэг» харанхуй өнгийн ялзарсан материал гэж хэлсэн. Чулууг "
              "хагалдаг нь хөлдсөн ус, эрдсийг уусгадаг нь борооны ус.",
              "That dark, rotted material is called humus, and it's what holds water and feeds the next plants."),
            q("Why does the professor mention a heavy storm on a bare field?",
              "To explain how rainwater helps to break rock down into smaller grains",
              "To contrast how fast soil can be lost with how slowly it forms",
              "To show that plants are able to grow back quickly after soil is lost",
              "To describe how humus is carried down",
              "B", "function",
              "Эрхий хурууны зузаантай хөрс үүсэхэд хэдэн зуун жил шаардагддаг гэсний дараа илтгэгч ганц аадар бороо "
              "түүнийг «нэг үдээс хойш» урсгаж чадна гэсэн. Ингэж үүсэх удаан, алдагдах хурдан хоёрыг харьцуулсан.",
              "A single heavy storm on a bare field can wash that away in an afternoon."),
            q("What does the professor imply about the idea that soil is just powdered rock?",
              "It ignores the role of living things.",
              "It was accepted by scientists until quite recently.",
              "It explains why soil forms so slowly in most places.",
              "It is true only of soil in very dry places such as deserts.",
              "A", "inference",
              "Илтгэгч энэ хариултыг «түүхийн тал нь л» гээд, бутарсан чулуу дангаараа хөрс биш, «түүнийг хөрс болгодог "
              "зүйл бол амьдрал» гэсэн. Тэгэхээр уг ойлголт амьд организмын үүргийг орхигдуулсан.",
              "But crushed rock on its own is not soil."),
        ],
    ),
    talk(
        "History", "The Penny Post and the first stamp", "M-US",
        "Imagine getting a letter and having to pay before you could open it. In Britain before eighteen forty, that "
        "was normal. The person who received a letter paid for it, and the price depended on how far it had traveled "
        "and how many sheets it contained. A single letter could cost a worker a day's wages. So people found tricks. "
        "Some put a small coded mark on the outside. The receiver looked at the mark, understood the message, and "
        "handed the letter back unpaid. Then a teacher named Rowland Hill studied the Post Office's accounts and "
        "noticed something. Actually carrying a letter across the country cost almost nothing. The real expense was "
        "all the handling, working out each price and collecting the money at the door. His proposal was simple. "
        "Charge one penny for any ordinary letter, whatever the distance, and make the sender pay in advance. To show "
        "that payment had been made, you'd stick a little printed label on the letter. That label, of course, was "
        "the postage stamp. The first one, in eighteen forty, was black and carried a portrait of Queen Victoria. "
        "Did it work? In one sense, immediately. The number of letters more than doubled in the first year. But here "
        "I have to correct a popular story. The Post Office did not get rich overnight. Its profits fell sharply, and "
        "they took many years to recover. And the black stamp itself lasted only about a year, because the red ink "
        "used to cancel it was hard to see and easy to clean off.",
        [
            q("What is the talk mainly about?",
              "Why the first postage stamp showed a portrait of the queen",
              "Why the British Post Office kept losing money",
              "How people in Britain avoided paying for their letters",
              "How a reform made sending letters cheap and simple, and what resulted",
              "D", "main_idea",
              "Илтгэгч хүлээн авагч төлдөг үнэтэй хуучин тогтолцоо, Роуланд Хиллийн нэг пеннийн урьдчилсан төлбөрийн "
              "шинэчлэл, түүний үр дүнг ярьсан. Нууц тэмдэг, ашгийн уналт нь зөвхөн дэлгэрэнгүй хэсэг."),
            q("What did Rowland Hill notice in the Post Office's accounts?",
              "Most letters were never paid for by the people who received them.",
              "Workers could not afford to write to distant relatives.",
              "Transport made up only a tiny part of a letter's cost.",
              "Coded marks were costing the Post Office money.",
              "C", "detail",
              "Хилл захидлыг улс даяар зөөх нь «бараг юу ч үгүй» өртөгтэй, жинхэнэ зардал нь үнэ бодох, хаалган дээр мөнгө "
              "хураах зэрэг ажиллагаа гэдгийг анзаарсан. Иймээс зайнаас үл хамаарах нэг үнэ санал болгосон.",
              "Actually carrying a letter across the country cost almost nothing."),
            q("Why does the professor mention coded marks on the outside of letters?",
              "To describe an early form of stamp used before eighteen forty",
              "To explain how the Post Office calculated the price of each letter",
              "To show how people got around the high prices",
              "To suggest that most letters of the period held secret messages",
              "C", "function",
              "Захидал үнэтэй байсан тул хүмүүс «арга саам олсон»: гадна талын тэмдгийг хараад утгыг нь ойлгож, захидлыг "
              "төлбөргүй буцаадаг байв. Энэ нь өндөр үнээс хэрхэн зайлсхийж байсны жишээ.",
              "So people found tricks. Some put a small coded mark on the outside."),
            q("What does the professor imply about the popular story of the penny post?",
              "It wrongly gives Rowland Hill the credit for inventing the postage stamp itself.",
              "It overstates how soon the reform became profitable.",
              "It leaves out the role of Queen Victoria.",
              "It was invented by stamp collectors.",
              "B", "inference",
              "Илтгэгч «түгээмэл яриаг засах хэрэгтэй» гээд шуудан нэг шөнийн дотор баяжаагүй, ашиг нь огцом буурч, олон "
              "жилийн дараа л сэргэсэн гэсэн. Тэгэхээр түгээмэл яриа шинэчлэл хэр хурдан ашигтай болсныг хэтрүүлдэг.",
              "The Post Office did not get rich overnight. Its profits fell sharply, and they took many years to recover."),
        ],
    ),
]

LOWER = [
    lcr("F-UK", "Who waters the plants when you are away?",
        "About twice a week in summer.",
        "They grow best near the window.",
        "I was away for ten days.",
        "My sister comes by to do it.",
        "D", "«Who...?» гэж чамайг эзгүйд цэцгийг хэн усалдгийг асууж байна. D нь «эгч маань ирж усалдаг» гэж хүнийг нь "
             "хэлсэн. A нь хэр олон удаа, C нь хэдэн өдөр гэсэн өөр асуултын хариу."),
    lcr("M-US", "This soup needs a little more salt.",
        "I need to buy a new spoon.",
        "No, it's not for sale.",
        "Here you go. Try the pepper, too.",
        "She makes it every Sunday.",
        "C", "Шөлөнд давс дутуу байна гэсэн үгэнд C нь давсыг өгч, «май, перец ч бас хийгээд үз» гэсэн. B-д «sale» нь "
             "«salt»-тай төстэй сонсогддог урхи, A нь «need» гэдэг үгийг давтсан."),
    lcr("F-AU", "Excuse me, is there a pharmacy near here?",
        "Yes, just past the traffic lights.",
        "My family is waiting for me here.",
        "No, I feel much better now.",
        "Take one after every meal.",
        "A", "Ойролцоо эмийн сан байгаа эсэхийг асууж байна. A нь «байгаа, гэрлэн дохионы цаана» гэж зааж өгсөн. C, D нь эм, "
             "өвчний тухай боловч асуултад хариулаагүй; B нь «here» гэдэг үгийг давтсан."),
    lcr("M-UK", "What did you think of the school play?",
        "The singing was great.",
        "We play football after school on Mondays.",
        "I think it starts at seven tonight.",
        "I'm thinking about my homework.",
        "A", "Сургуулийн жүжиг ямар санагдсаныг асууж байна. A нь «дуулалт нь гайхалтай байсан» гэж сэтгэгдлээ хэлсэн. B-д "
             "«play» нь «тоглох» гэсэн өөр утгатай, C нь хэдэн цагт гэдэгт хариулсан урхи."),
    lcr("F-US", "Could you pass me that blue folder?",
        "I passed the test last week.",
        "Fold it in half first.",
        "It's a very nice color.",
        "Sure. This one here?",
        "D", "Цэнхэр хавтсыг дамжуулж өгөхийг гуйж байна. D нь зөвшөөрөөд «энэ үү» гэж тодруулсан. A-д "
             "«pass» нь «шалгалтад тэнцэх», B-д «fold» нь «нугалах» гэсэн төстэй үгийн урхи."),
    lcr("M-AU", "I missed the bus again this morning.",
        "I miss my old school, too.",
        "It costs two dollars each way.",
        "Oh no. Were you late for class?",
        "Good morning to you.",
        "C", "Эрэгтэй өнөө өглөө дахиад автобуснаасаа хоцорсон гэж байна. C нь өрөвдөж, «хичээлээсээ хоцорсон уу» гэж "
             "асуусан. A-д «miss» нь «санах» гэсэн өөр утгатай урхи."),
    lcr("F-UK", "Do you want to study together for the math test?",
        "I studied French for three years.",
        "OK. Is tonight good?",
        "The test was harder than last time.",
        "We got there together by train.",
        "B", "Математикийн шалгалтад хамт бэлдэх үү гэсэн санал. B нь зөвшөөрөөд «өнөө орой болох уу» гэж асуусан. A, C, D "
             "нь «study», «test», «together» гэдэг үгийг давтсан ч саналд хариулаагүй."),
    conversation(
        "Listen to a conversation between two students.",
        {"Man": "M-UK", "Woman": "F-US"},
        [
            ("Man", "So, the class picnic is on Sunday. What should I bring?"),
            ("Woman", "Well, Hana is making sandwiches, and I'm bringing fruit. We still need drinks and plates."),
            ("Man", "I can bring juice. My brother works at a juice shop, so I get it cheap."),
            ("Woman", "Great. But can you carry it all? You come by bike."),
            ("Man", "Hmm, good point. Six bottles are too heavy for my bike."),
            ("Woman", "Then I'll take the juice in my mom's car, and you bring the paper plates. They weigh nothing."),
            ("Man", "OK. I'll drop the bottles at your place on Saturday evening."),
            ("Woman", "Perfect. And don't forget cups."),
        ],
        [
            q("Why will the woman take the juice to the picnic?",
              "Her mother works at a juice shop in town.",
              "The man cannot carry it on his bike.",
              "The man does not have enough money for it.",
              "Hana asked her to bring it.",
              "B", "detail",
              "Эрэгтэй дугуйгаар ирдэг бөгөөд «зургаан шил миний дугуйд хэт хүнд» гэсэн тул эмэгтэй жүүсийг ээжийнхээ "
              "машинаар авч явахаар болсон. Жүүсний дэлгүүрт эрэгтэйн ах дүү ажилладаг, эмэгтэйн ээж биш.",
              "Six bottles are too heavy for my bike."),
            q("What will the man do on Saturday evening?",
              "Buy paper plates and cups at a shop near his home",
              "Make sandwiches with Hana",
              "Take the bottles to the woman's home",
              "Ride his bike to the park",
              "C", "detail",
              "Эрэгтэй «бямба гарагийн орой шилнүүдийг танайд хүргэж өгье» гэсэн. Цаасан таваг авчрах нь ням гарагийн "
              "зугаалгад хамаарна, хаанаас авах тухай яриагүй.",
              "I'll drop the bottles at your place on Saturday evening."),
        ],
    ),
    announcement(
        "Listen to an announcement at a school.",
        "F-AU",
        "Good morning, students. This Friday, school will finish at twelve thirty, not at three. The teachers have a "
        "training afternoon. Lunch will not be served, so please eat at home or bring a snack. School buses will "
        "leave at twelve forty-five from the usual place. If your parents cannot pick you up early, you may stay in "
        "the library until three, but you must give your name to the office by Wednesday. There are no after-school "
        "clubs that day.",
        [
            q("Why will school finish early on Friday?",
              "The buses cannot run in the afternoon.",
              "Teachers have training.",
              "The library is closing for the day.",
              "There is a problem in the lunchroom.",
              "B", "detail",
              "Зарлагч «багш нар үдээс хойш сургалттай» гэж шалтгааныг хэлсэн. Автобус арван хоёр дөчин тавд явна, номын "
              "сан гурав хүртэл нээлттэй тул A, C буруу.",
              "The teachers have a training afternoon."),
            q("What must students do if they want to stay at school until three?",
              "Bring a snack for the afternoon",
              "Ask a teacher on Friday morning",
              "Register with the office by Wednesday at the latest",
              "Join one of the after-school clubs",
              "C", "detail",
              "Эцэг эх нь эрт авч чадахгүй сурагчид номын санд гурав хүртэл үлдэж болох ч «лхагва гараг гэхэд нэрээ албан "
              "өрөөнд өгөх ёстой». Тэр өдөр дугуйлан байхгүй тул D буруу.",
              "you must give your name to the office by Wednesday"),
        ],
    ),
    announcement(
        "Listen to an announcement at a hostel.",
        "M-US",
        "Hello, guests. A short note about the laundry room on the ground floor. It is open every day from eight in "
        "the morning until nine at night. Each wash costs three dollars, and the machines take coins only. You can "
        "get coins at the front desk. Soap is free. It is in the white box on the shelf. Please do not leave clothes "
        "in the machines. After thirty minutes there, staff will put them in a basket by the door. The dryer is slow, so "
        "start early if you are leaving tomorrow.",
        [
            q("What is the announcement mainly about?",
              "Why the laundry room will be closed tomorrow morning",
              "When guests must leave",
              "Where guests can buy soap",
              "How guests can use the laundry room",
              "D", "main_idea",
              "Зарлагч угаалгын өрөөний цагийн хуваарь, үнэ, зоос, саван, хувцсаа үлдээхгүй байх зэрэг ашиглах журмыг "
              "хэлж байна. Өрөө хаагдахгүй, саван үнэгүй тул A, C буруу."),
            q("What will happen to clothes that are left in a machine?",
              "They will be taken to the front desk.",
              "Guests will have to pay three dollars more.",
              "Workers will take them out.",
              "They will be dried.",
              "C", "detail",
              "«Гучин минутын дараа ажилтнууд тэдгээрийг хаалганы дэргэдэх сагсанд хийнэ» гэсэн, өөрөөр хэлбэл машинаас "
              "гаргана. Урд ширээ бол зоос авдаг газар.",
              "After thirty minutes there, staff will put them in a basket by the door."),
        ],
    ),
    announcement(
        "Listen to an announcement at a bowling alley.",
        "F-UK",
        "Good evening, bowlers. Tonight is league night. From seven o'clock, lanes one to eight are for league teams "
        "only. If you are playing on one of those lanes now, please finish your game by ten to seven. Lanes nine to "
        "twelve stay open for everyone, but there may be a short wait. Shoe rental is half price after nine, when "
        "the league games end. The snack bar is open as usual. Thank you, and good luck to all our teams.",
        [
            q("What is the main message for players on lanes one to eight?",
              "They need to end their games before seven o'clock.",
              "They should join a league team.",
              "They have to wait for a lane.",
              "They can rent shoes at half price.",
              "A", "main_idea",
              "Долоон цагаас нэгээс наймдугаар зам зөвхөн лигийн багуудад зориулагдах тул одоо тэнд тоглож байгаа хүмүүс "
              "«долоон цагт арван минут дутуу байхад» тоглолтоо дуусгах ёстой. Хүлээх нь есөөс арван хоёрдугаар замд "
              "хамаарна."),
            q("When are shoes cheaper to rent?",
              "After the league finishes",
              "Only for players in the league teams",
              "Before the league games start at seven",
              "While people wait for lanes nine to twelve",
              "A", "detail",
              "«Гутлын түрээс есөн цагаас хойш, лигийн тоглолт дуусахад хагас үнэтэй» гэж хэлсэн. Тэгэхээр лиг дууссаны "
              "дараа хямдарна.",
              "Shoe rental is half price after nine, when the league games end."),
        ],
    ),
]

UPPER = [
    lcr("M-UK", "I'm not saying the budget figures are wrong, only that I'd want a second pair of eyes on them before Friday.",
        "I can ask Meera to go through them tomorrow, if that helps.",
        "The second pair costs half as much on Fridays.",
        "No, they said my eyes were perfectly fine.",
        "He cut quite a figure at the party on Friday.",
        "A", "Эрэгтэй тоонуудыг буруу гэж шууд хэлэхгүй ч «баасан гарагаас өмнө өөр хүн нягталж үзээсэй» гэж эелдгээр "
             "эргэлзэж байна. A нь «маргааш Мээрагаар шалгуулъя» гэсэн тохирох хариу. B, C нь «pair», «eyes»-ийг шууд "
             "утгаар авсан урхи."),
    lcr("F-US", "Between you and me, the new scheduling system has hardly been the time-saver we were promised.",
        "There's just enough room between you and me for one more chair.",
        "I promised to save some time for her.",
        "It was scheduled for two o'clock.",
        "You mean you're still fixing its mistakes by hand?",
        "D", "«Between you and me» нь «хоёулхнаа дундаа» гэсэн үг; эмэгтэй шинэ систем амласан шигээ цаг хэмнээгүй гэж "
             "зөөлөн шүүмжилж байна. D нь «алдааг нь гараар зассаар байгаа гэсэн үг үү» гэж утгыг нь барьж авсан. A нь "
             "хэлцийг шууд утгаар ойлгосон урхи."),
    lcr("M-AU", "I gather your article was sent back with rather a lot of comments. Not quite what you'd hoped for, I imagine.",
        "Let's say I have a busy month ahead.",
        "I gathered them all up and sent them back yesterday.",
        "I imagine it arrives in about a week or so.",
        "No, I commented on it quite a lot, I hope.",
        "A", "Эрэгтэй өгүүлэл олон засвартай буцаж ирснийг дам сонсоод, урам хугарсан байх гэж болгоомжтой асууж байна. A "
             "нь «завгүй сар хүлээж байна гэж бодъё» гэж их засвар хийхээ бууруулж хэлсэн. B нь «gather»-ийг «цуглуулах» "
             "гэж ойлгосон урхи."),
    conversation(
        "Listen to a conversation between an orchestra member and the conductor.",
        {"Player": "F-AU", "Conductor": "M-US"},
        [
            ("Player", "Mr. Castellan, could I have a word? I've been invited to a job interview on Thursday afternoon, in another city, and I can't get back in time for rehearsal."),
            ("Conductor", "Thursday. That's the last full rehearsal before the dress rehearsal."),
            ("Player", "I know. I wouldn't ask if it were any other week."),
            ("Conductor", "Well, I can hardly forbid you to go to an interview. But you do sit at the front of the second violins. People follow you."),
            ("Player", "I've marked every change in my part, and Jun has agreed to sit in my chair. I've already gone through the difficult passages with her."),
            ("Conductor", "You've clearly thought about it. I notice you arranged all that before asking me."),
            ("Player", "I, well, I wanted to bring you a solution, not just a problem."),
            ("Conductor", "Hmm. I appreciate that. Next time, though, I'd like to hear about the problem first. It's my rehearsal to rearrange."),
            ("Player", "Understood. I'm sorry."),
            ("Conductor", "There's still the dress rehearsal on Saturday morning at ten. I'll expect you there half an hour early, so we can run the slow movement together."),
            ("Player", "Of course. I'll be there at nine thirty."),
            ("Conductor", "Good. And good luck on Thursday. I mean that."),
        ],
        [
            q("What does the conductor imply when he says, \"I notice you arranged all that before asking me\"?",
              "He is impressed that she managed to organize a replacement so quickly.",
              "He suspects that Jun is not good enough to take her place.",
              "He feels she should have consulted him earlier.",
              "He doubts the interview is really on Thursday.",
              "C", "inference",
              "Удирдаач шууд зэмлээгүй ч дараа нь «дараагийн удаа асуудлыг эхлээд сонсмоор байна. Бэлтгэлийг өөрчлөх нь "
              "миний ажил» гэсэн. Тэгэхээр тэр орлох хүнээ өөрөө тохирчихоод сая хэлж байгаад нь дургүйцэж, эрт "
              "зөвлөлдөх ёстой байсан гэж үзэж байна.",
              "Next time, though, I'd like to hear about the problem first. It's my rehearsal to rearrange."),
            q("What does the conductor ask the woman to do?",
              "Postpone her interview until after the concert",
              "Arrive before the others on Saturday to go over part of the music",
              "Rehearse the difficult passages with Jun again",
              "Play in a different section at the concert",
              "B", "detail",
              "Удирдаач бямба гарагийн өглөөний ерөнхий бэлтгэлд «хагас цагийн өмнө» ирж, удаан хэсгийг хамт давтахыг "
              "хүссэн. Ярилцлагад явахыг хориглоогүй тул A буруу.",
              "I'll expect you there half an hour early, so we can run the slow movement together."),
        ],
    ),
    announcement(
        "Listen to an announcement from a graduate program office.",
        "F-UK",
        "This is a notice for all graduate students who expect to teach next year. Until now, teaching assistants "
        "were assigned by seniority, and the most senior students simply picked their courses first. From September, "
        "assignments will be made by the department, matching each course to the student whose research is nearest "
        "to it. You may still list three preferences, but they are no longer a guarantee. The second change concerns "
        "training. The one-day workshop in August is being replaced by a course of six weekly sessions during your "
        "first term of teaching. Attendance is required, and anyone who misses more than one session will not be "
        "given a section the following term. Students who have already taught for two years or more are exempt from "
        "the training, though not from the new assignment process. Preference forms are due on the first of May.",
        [
            q("What is the announcement mainly about?",
              "A shortage of teaching assistants expected in the coming academic year",
              "A new workshop for students with two years of experience",
              "A change in the date for handing in a form",
              "New ways of allocating and preparing teaching assistants",
              "D", "main_idea",
              "Зарлалд хоёр өөрчлөлт байна: туслах багш нар ахлах дарааллаараа хичээлээ сонгохоо больж, тэнхим "
              "судалгааны чиглэлээр нь хуваарилах болсон, мөн нэг өдрийн сургалтыг зургаан долоо хоногийн хичээлээр "
              "сольсон. Хомсдолын тухай яриагүй."),
            q("What can be inferred about a student who has taught for three years?",
              "Seniority will not decide what she teaches.",
              "She must attend six weekly sessions in her first term back.",
              "She is excused from the new way of assigning courses.",
              "She will be assigned the course that she lists first.",
              "A", "inference",
              "Хоёроос дээш жил заасан оюутнууд сургалтаас чөлөөлөгдөх ч «шинэ хуваарилалтын журмаас чөлөөлөгдөхгүй». "
              "Иймээс гурван жил заасан оюутан ч ахлах дарааллаараа хичээлээ сонгож чадахгүй; сонголт нь баталгаа биш тул D буруу.",
              "Students who have already taught for two years or more are exempt from the training, though not from the new assignment process."),
        ],
    ),
    talk(
        "Astronomy", "The Fermi paradox", "M-AU",
        "In nineteen fifty, the physicist Enrico Fermi was having lunch with colleagues, and the conversation turned "
        "to life on other worlds. Fermi is said to have asked a simple question. Where is everybody? Here's the "
        "reasoning behind it. Our galaxy contains hundreds of billions of stars, and it's more than ten billion years "
        "old. Even with slow spacecraft, a civilization that kept spreading from star to star could cross the whole "
        "galaxy in a few tens of millions of years. That sounds long, but compared with the age of the galaxy it's a "
        "moment. So if such civilizations arise at all, someone should have got here long ago. And yet we see no sign "
        "of them. That gap between expectation and observation is what we call the Fermi paradox. Now, how do people "
        "answer it? Broadly, in three ways. One, we really are alone, or nearly. Perhaps some step on the road to "
        "intelligent life is extremely unlikely. Two, civilizations appear but don't last, or simply never travel. "
        "Three, they exist, and we haven't noticed. I want to stay with that third one, because it's often brushed "
        "aside. One astronomer compared our searches so far to dipping a single glass into the ocean, finding no fish "
        "in it, and declaring the sea empty. In that light, some of my colleagues argue this isn't a paradox at all, "
        "just a lack of data. I have some sympathy with that, though not complete sympathy. The original argument "
        "doesn't depend on our searching. It says they should have come to us. So where does that leave us? Honestly, "
        "without an agreed answer. Each solution rests on a number nobody can yet measure, and you should be "
        "suspicious of anyone who sounds certain.",
        [
            q("What is the talk mainly about?",
              "Why seeing no alien civilizations is a puzzle, and how it is explained",
              "How recent searches for signals from other civilizations have been improved",
              "How long it would take a spacecraft to cross from one side of the galaxy to the other",
              "Why Fermi doubted that life exists elsewhere",
              "A", "main_idea",
              "Илтгэгч галактик асар олон одтой, маш хөгшин атал харь гарагийн соёл иргэншлийн ямар ч шинж тэмдэг "
              "харагдахгүй байгаа зөрчлийг, түүнд өгдөг гурван төрлийн хариултыг тайлбарласан. Галактикийг туулах хугацаа "
              "нь зөвхөн үндэслэлийн нэг хэсэг."),
            q("Why does the professor mention dipping a glass into the ocean?",
              "To explain why the liquid water on a planet is necessary for intelligent life",
              "To show how old the galaxy is",
              "To describe Fermi's own answer",
              "To suggest that our searches have covered far too little to prove anything",
              "D", "function",
              "Нэг одон орон судлаач бидний хайлтыг далайгаас ганц аяга ус утгаад, загас алга гээд далайг хоосон гэж "
              "зарлахтай зүйрлэсэн. Энэ нь «тэд байгаа ч бид анзаараагүй» гэсэн гурав дахь хариултыг дэмжиж, хайлт маань "
              "хэт бага хэмжээг хамарсныг харуулна.",
              "One astronomer compared our searches so far to dipping a single glass into the ocean, finding no fish in it, and declaring the sea empty."),
            q("What is the professor's opinion of the claim that there is no real paradox, only a lack of data?",
              "He rejects it because the searches have been thorough.",
              "He considers it the most likely of the three answers.",
              "He partly agrees but thinks it fails to address why no one has reached us.",
              "He believes it misrepresents what Fermi said.",
              "C", "attitude",
              "Илтгэгч «үүнтэй зарим талаар санал нийлдэг, гэхдээ бүрэн биш» гээд, анхны үндэслэл бидний хайлтаас "
              "хамаардаггүй, «тэд бидэн дээр ирсэн байх ёстой» гэж хэлдгийг сануулсан. Тэгэхээр хэсэгчлэн зөвшөөрч, "
              "дутагдлыг нь заасан.",
              "I have some sympathy with that, though not complete sympathy."),
            q("What does the professor imply about people who claim to have solved the paradox?",
              "They claim more than is known.",
              "They have usually measured the key numbers themselves.",
              "They tend to prefer the first of the three answers.",
              "They misunderstand how old the galaxy really is.",
              "A", "inference",
              "Шийдэл бүр «одоогоор хэний ч хэмжиж чадахгүй тоо» дээр тулгуурладаг тул илтгэгч итгэлтэй ярьдаг хүнд "
              "сэжигтэй хандахыг зөвлөсөн. Өөрөөр хэлбэл шийдсэн гэж буй хүмүүс мэдэгдэж байгаа зүйлээс хэтрүүлж ярьдаг.",
              "Each solution rests on a number nobody can yet measure, and you should be suspicious of anyone who sounds certain."),
        ],
    ),
    talk(
        "Business history", "Double-entry bookkeeping", "F-US",
        "Today's topic sounds dull, and I promise it isn't. Double-entry bookkeeping. The principle is this. Every "
        "transaction is written down twice, once in each of two accounts. Say I'm a cloth merchant in Venice in the "
        "fourteen hundreds, and I buy wool for a hundred coins. I record that my stock of wool has gone up by a "
        "hundred, and that my cash has gone down by a hundred. Two entries, equal and opposite. At the end of the "
        "month, the two sides of my books must add up to the same total. If they don't, I know there's a mistake or "
        "a theft somewhere. That's the first benefit, a built-in check. The second is that I can see, at any moment, "
        "what I own, what I owe, and whether a voyage made or lost money. Now, who invented it? You'll often find the "
        "credit given to an Italian friar who published a description in fourteen ninety-four. But he said himself "
        "that he was only setting out the method merchants in Venice had long been using. What he did was put it in "
        "print, so it could spread. Here's the bigger claim, though. About a century ago, an influential German "
        "historian argued that modern capitalism would have been impossible without double entry, because it turned "
        "a business into pure numbers that could be compared and planned. It's an attractive idea. But later "
        "historians went into the surviving account books, and what they found was more modest. Plenty of very "
        "successful firms got by for centuries on simple single-entry records. And many merchants who did keep "
        "double-entry books hardly ever used them to work out their profit. So I'd call it a useful tool that spread "
        "with trade, rather than the engine that drove it.",
        [
            q("What is the talk mainly about?",
              "How Venetian merchants calculated the profit from each voyage",
              "Why an Italian friar is wrongly credited with a famous invention",
              "How double entry works and how much it mattered",
              "How modern capitalism developed out of the Italian cloth trade",
              "C", "main_idea",
              "Илтгэгч эхлээд хос бичилтийн зарчим, ашиг тусыг тайлбарлаж, дараа нь түүнийг капитализмын үндэс гэсэн "
              "үзэл, хожмын түүхчдийн даруухан дүгнэлтийг харьцуулсан. Лам хуврагийн тухай хэсэг нь зөвхөн нэг жижиг "
              "залруулга."),
            q("According to the professor, what does it show if the two sides of the books do not match?",
              "That the merchant owes more than he owns at that moment",
              "That the merchant has lost money on a voyage during that month",
              "That a mistake has been made or something stolen",
              "That a sale was written down twice",
              "C", "detail",
              "Сарын эцэст хоёр тал ижил дүнтэй байх ёстой; тэнцэхгүй бол «хаа нэгтээ алдаа эсвэл хулгай байна» гэж "
              "мэднэ. Аялал ашигтай эсэх, өр ба хөрөнгийг харах нь хоёр дахь ашиг тус бөгөөд тэнцэлтэй холбоогүй.",
              "If they don't, I know there's a mistake or a theft somewhere."),
            q("Why does the professor mention what later historians found in surviving account books?",
              "To show that the friar's description was accurate",
              "To cast doubt on the claim that double entry was essential to capitalism",
              "To prove that single-entry records led to more mistakes",
              "To explain why few early account books survive",
              "B", "function",
              "Германы түүхч хос бичилтгүйгээр орчин үеийн капитализм боломжгүй байсан гэж үзсэн. Гэтэл хожмын түүхчид "
              "олон амжилттай пүүс энгийн бүртгэлээр явж ирснийг, худалдаачид дэвтрээ ашиг тооцоход бараг "
              "хэрэглэдэггүй байсныг олсон нь уг үзлийг эргэлзээтэй болгосон.",
              "Plenty of very successful firms got by for centuries on simple single-entry records."),
            q("What is the professor's view of the place of double-entry bookkeeping in economic history?",
              "It was the main cause of the growth of trade in Europe after fourteen hundred.",
              "It helped business but was not what made commerce grow.",
              "It was of no practical value to merchants.",
              "It delayed the rise of modern firms.",
              "B", "attitude",
              "Илтгэгч төгсгөлд нь үүнийг «худалдааг хөдөлгөсөн хөдөлгүүр гэхээсээ худалдаатай хамт тархсан хэрэгтэй "
              "багаж» гэж нэрлэсэн. Тэгэхээр ач тустай ч худалдааны өсөлтийн шалтгаан биш гэж үзэж байна.",
              "So I'd call it a useful tool that spread with trade, rather than the engine that drove it."),
        ],
    ),
]

TEST = {
    "number": 7,
    "summary": "Хөрс хэрхэн үүсдэг, нэг пеннийн шуудан ба анхны марк, Фермийн парадокс, хос бичилтийн бүртгэл",
    "router": ROUTER,
    "lower": LOWER,
    "upper": UPPER,
}
