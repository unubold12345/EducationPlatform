"""TOEFL Listening Lab test 10."""

from parts import announcement, conversation, lcr, q, talk

ROUTER = [
    lcr("F-AU", "How late does the bike workshop stay open on Saturdays?",
        "It's in the basement, under the gym.",
        "Till four, usually.",
        "About ten dollars for a new chain, I think.",
        "Yes, I fixed mine there in spring.",
        "B", "«How late...?» гэж дугуйн засварын газар бямба гарагт хэдэн цаг хүртэл ажилладгийг асууж байна. Зөвхөн B цаг "
             "хэлсэн: «ихэвчлэн дөрөв хүртэл». A нь байршил, C нь үнэ гэсэн өөр асуултын хариу."),
    lcr("M-UK", "Who do I see about getting a locker in the music building?",
        "It's about two meters tall.",
        "The caretaker, in the little office by the stairs.",
        "I usually see them after choir practice.",
        "I can't see anything from the back row.",
        "B", "«Who do I see about...?» нь «... талаар хэнд хандах вэ» гэсэн асуулт. B нь «шатны дэргэдэх жижиг өрөөнд "
             "байдаг жижүүрт» гэж хүнийг нь хэлсэн. C, D нь «see»-г «харах, уулзах» утгаар давтсан урхи."),
    lcr("F-US", "Have you heard whether the hiking club trip is still on?",
        "As far as I know. Why, is rain expected?",
        "It's on the top shelf, behind the tent.",
        "Yes, I'm still here.",
        "I heard a strange noise on the trail last night.",
        "A", "«still on» нь «цуцлагдаагүй, болох хэвээр» гэсэн утгатай: явган аялал болох эсэхийг асууж байна. A нь «миний "
             "мэдэхээр тийм. Яасан, бороо орох гэж байна уу» гэж хариулсан. D нь «heard», B нь «on»-ыг шууд утгаар авсан "
             "урхи."),
    lcr("M-AU", "You don't happen to remember which bin the glass jars go in, do you?",
        "It's been a long day.",
        "It happened last week, when the jar slipped out of my hand.",
        "I can't remember her name either.",
        "The green one, I think. Check the label.",
        "D", "Шилэн савыг аль хогийн саванд хийдгийг санаж байна уу гэж тойруулан асууж байна. D нь «ногоон нь байх, "
             "шошгыг нь хараарай» гэж хариулсан. B нь «happen», C нь «remember» гэдэг үгийг давтсан ч өөр зүйл ярьсан "
             "урхи."),
    lcr("F-UK", "I was rather hoping you'd have a word with the neighbors about the drums.",
        "I hope they enjoy the drum lessons as much as I did.",
        "It's a five-letter word that begins with the letter D.",
        "I'll knock on their door this evening.",
        "No, he plays the flute.",
        "C", "«have a word with» нь «... -тай ярилцах» гэсэн хэлц: эмэгтэй хөршүүдэд бөмбөрийн чимээний талаар хэлээсэй гэж "
             "шууд бусаар гуйж байна. C нь «өнөө орой хаалгыг нь тогшъё» гэж зөвшөөрсөн. B нь «word»-ыг шууд утгаар авсан "
             "урхи."),
    lcr("M-US", "Is it just me, or has the cafeteria coffee gotten weaker since they changed suppliers?",
        "It's just me and Hannah at the cafeteria on Tuesdays, I'm afraid.",
        "I gave up and started bringing my own a month ago.",
        "They supply all the cups.",
        "He's much weaker since the flu.",
        "B", "«Is it just me, or...?» гэж эрэгтэй кофе шингэн болсон гэж бодож буйдаа санал нийлэхийг хүлээж байна. B нь "
             "«би бүр шантраад сарын өмнөөс өөрийнхөө кофег авчирдаг болсон» гэж шууд бусаар зөвшөөрсөн. A нь «just me»-г "
             "шууд утгаар авсан урхи."),
    lcr("F-AU", "Any idea how long this queue for the passport photos is going to take?",
        "The photos were taken a very long time ago.",
        "It takes four photos for ten dollars.",
        "Ages, by the look of it.",
        "I had no idea you needed a passport.",
        "C", "Паспортын зургийн дараалал хэр удахыг асууж байна. C нь «харваас маш удаан» гэж хариулсан; «ages» нь «маш "
             "удаан хугацаа» гэсэн үг. A нь «long», «taken»-ийг, D нь «idea»-г давтсан ч асуултад хариулаагүй."),
    lcr("M-UK", "I'd sooner not be the one to tell Ingrid her cake collapsed in the car.",
        "The sooner the cake is ready, the better.",
        "The car broke down on the way to her house.",
        "One for me, please.",
        "Then let's fix it with cream before she notices.",
        "D", "«I'd sooner not...» нь «... хийхгүй байсан нь дээр» гэсэн үг: бялуу нь машинд нурсныг Ингридэд хэлэхийг "
             "хүсэхгүй байна. D нь «тэгвэл түүнийг анзаарахаас өмнө цөцгийгөөр засчихъя» гэсэн шийдэл. A нь «sooner»-ийг "
             "өөр утгаар давтсан урхи."),
    lcr("F-US", "Weren't the quiz results meant to be up by lunchtime?",
        "I meant to eat lunch before the quiz, but I ran out of time.",
        "The site's been down all morning, apparently.",
        "Lunch is at noon.",
        "It went up by ten percent.",
        "B", "Эмэгтэй шалгалтын дүн үдээс өмнө гарах ёстой байгаагүй бил үү гэж гайхаж байна. B нь «сайт өглөөжин "
             "ажиллаагүй бололтой» гэж яагаад гараагүйг тайлбарласан. A нь «meant», D нь «up»-ыг өөр утгаар давтсан урхи."),
    lcr("M-AU", "I could do with a second opinion on these two cover designs.",
        "I could do it in a second, with my eyes shut.",
        "The left one is cleaner.",
        "The doctor gave me a second opinion on it.",
        "He covered both of them with a sheet.",
        "B", "«I could do with...» нь «надад ... хэрэгтэй байна» гэсэн үг: хоёр хавтасны загварын талаар санал асууж байна. "
             "B нь «зүүн талынх нь цэвэрхэн» гэж саналаа шууд хэлсэн. A нь «second»-ыг «секунд» гэж ойлгосон урхи."),
    lcr("F-UK", "It's not like Viktor to miss a deadline without so much as a message.",
        "I know. I hope nothing's happened to him.",
        "He sent the message to the wrong line.",
        "I don't like missing deadlines either.",
        "Yes, he looks a lot like Viktor.",
        "A", "«It's not like Viktor to...» нь «Виктор ингэдэг хүн биш» гэсэн үг: тэр мэдэгдэлгүйгээр хугацаа хэтрүүлсэнд "
             "эмэгтэй гайхаж, санаа зовж байна. A нь «тийм ээ, түүнд юм тохиолдоогүй байгаасай» гэж санаа зовнилыг нь "
             "хуваалцсан. C, D нь «like»-ийг «дуртай», «адилхан» гэж ойлгосон урхи."),
    lcr("M-US", "By all means borrow the projector, provided it's back in the cupboard before Thursday's meeting.",
        "You'll have it by Wednesday night.",
        "I'd like to borrow a cup of sugar by Thursday, if I may.",
        "The meeting was moved into the hallway cupboard.",
        "By bus, I mean.",
        "A", "Эрэгтэй проекторыг авч болно, гэхдээ пүрэв гарагийн хурлаас өмнө шүүгээнд буцааж тавих болзолтой гэж байна. A "
             "нь «лхагва гарагийн орой гэхэд буцаана» гэж болзлыг хүлээн авсан. B нь «borrow», «cupboard»-той төстэй "
             "«cup», D нь «by» гэдэг үгийн урхи."),
    conversation(
        "Listen to a conversation between a member and an employee at a recreation center.",
        {"Member": "M-US", "Employee": "F-UK"},
        [
            ("Member", "I canceled my gym membership online two weeks ago, but I was still charged thirty-five dollars on the first."),
            ("Employee", "Let me pull up your account. Yes, I see the cancellation, dated the twenty-eighth. The trouble is, our terms ask for ten days' notice before the next billing date."),
            ("Member", "Ten days? I don't remember seeing that anywhere."),
            ("Employee", "It's on the form, but, to be fair, it's in rather small print. So this month's fee was charged correctly, I'm afraid."),
            ("Member", "So I've paid for a month I'm not going to be here for. I'm moving on Saturday."),
            ("Employee", "If you're moving more than thirty kilometers away, there's an exception. We waive the notice period. Do you have anything that shows the new address?"),
            ("Member", "I have the rental contract on my phone."),
            ("Employee", "That'll do. Email it to the address on this card, and the manager will approve the refund."),
            ("Member", "And if she doesn't approve it?"),
            ("Employee", "With a contract, she always does. In the meantime, your card still works, so do come and swim."),
        ],
        [
            q("Why was the man charged for this month?",
              "His online cancellation was never recorded on his account.",
              "His card was charged twice.",
              "He chose a yearly membership.",
              "He canceled too near the billing date.",
              "D", "detail",
              "Цуцлалт хорин наймны өдөр бүртгэгдсэн ч журмаар дараагийн төлбөрийн өдрөөс арав хоногийн өмнө мэдэгдэх "
              "ёстой. Тэр хоёр гурван өдрийн өмнө л цуцалсан тул энэ сарын төлбөр «зөв авагдсан». Цуцлалт бүртгэлд байгаа "
              "тул A буруу.",
              "our terms ask for ten days' notice before the next billing date"),
            q("What can be inferred about the man's request for a refund?",
              "It will be refused because he missed the ten-day deadline.",
              "It can be approved only after he has moved out of the city.",
              "It was sent to the wrong office.",
              "It is likely to succeed once he sends proof.",
              "D", "inference",
              "Гучаас дээш километр хол нүүж байгаа хүнд мэдэгдэх хугацааг тооцдоггүй. Ажилтан түрээсийн гэрээг имэйлээр "
              "явуулахыг хүсээд, «гэрээ байвал менежер үргэлж зөвшөөрдөг» гэсэн тул баримтаа явуулмагц буцаан олголт "
              "батлагдах магадлал өндөр.",
              "With a contract, she always does."),
        ],
    ),
    conversation(
        "Listen to a conversation between two friends.",
        {"Woman": "F-AU", "Man": "M-UK"},
        [
            ("Woman", "Jonas, huge favor. My scholarship essay is due at midnight. Could you look it over tonight?"),
            ("Man", "Tonight? I've got my own lab report due tomorrow at nine."),
            ("Woman", "I know, I know. It's only eight hundred words. I mostly need someone to catch the grammar."),
            ("Man", "Hmm. When can you send it?"),
            ("Woman", "By seven. Well, realistically, eight. I'm still rewriting the ending."),
            ("Man", "Then here's my offer. If I get it by eight, I'll do the grammar and nothing else. No comments on structure, no suggestions. Twenty minutes, and it's back to you."),
            ("Woman", "That's all I need. Although, if the ending is truly awful, would you tell me?"),
            ("Man", "I'll put one star next to it. One star means run."),
            ("Woman", "Deal. And I'll check the references in your lab report next week, before you print it."),
            ("Man", "It's due tomorrow, remember? But you can buy me a coffee."),
            ("Woman", "Two coffees."),
        ],
        [
            q("What does the man agree to do?",
              "Read the essay closely and suggest how its ending could be improved",
              "Check the essay's language briefly, on condition that it reaches him in time",
              "Proofread it after his lab report is handed in",
              "Rewrite the last paragraph for her",
              "B", "detail",
              "Эрэгтэй «найман цаг гэхэд авбал зөвхөн дүрмийг нь л харна, өөр юу ч үгүй. Хорин минут» гэсэн болзол тавьсан. "
              "Бүтэц, саналын талаар юу ч бичихгүй гэсэн тул A буруу; төгсгөл муу бол ганц од л тавина.",
              "If I get it by eight, I'll do the grammar and nothing else."),
            q("What does the man imply when he says, \"It's due tomorrow, remember?\"",
              "Her offer comes too late to help.",
              "He wants the woman to send her essay earlier than eight.",
              "He is afraid that he will not finish his report on time.",
              "He has already had his references checked.",
              "A", "inference",
              "Эмэгтэй хариуд нь дараа долоо хоногт лабораторийн тайлангийн эх сурвалжийг шалгаж өгье гэсэн ч тайлан маргааш "
              "есөн цагт өгөгдөнө. Эрэгтэй үүнийг сануулж, санал нь оройтсон, тус болохгүйг ойлгуулаад оронд нь кофе авч "
              "өгөхийг хүссэн.",
              "It's due tomorrow, remember? But you can buy me a coffee."),
        ],
    ),
    conversation(
        "Listen to a conversation between a student and a professor.",
        {"Student": "F-US", "Professor": "M-AU"},
        [
            ("Student", "Professor Ferreira, good news. My poster was accepted for the regional ecology meeting in April."),
            ("Professor", "Congratulations, Amara. That's a competitive meeting."),
            ("Student", "Thank you. The problem is getting there. Registration is ninety dollars, and the flight is about three hundred."),
            ("Professor", "Have you applied for the department travel award?"),
            ("Student", "I looked. The deadline was last Friday, the day before my acceptance arrived."),
            ("Professor", "Ah. That one's gone, then. But the graduate school has a separate fund, and that one accepts applications all year. It covers up to two hundred and fifty."),
            ("Student", "That still leaves around a hundred and forty."),
            ("Professor", "I can cover registration from my grant, since the poster comes out of my project. So you'd be looking at about fifty yourself."),
            ("Student", "I can manage that. What does the graduate school need?"),
            ("Professor", "The acceptance email, a budget, and a short letter from me. I'll write it today, but you'll have to submit everything yourself, and they take about three weeks, so don't wait."),
        ],
        [
            q("Why can't the student apply for the department travel award?",
              "It pays for registration fees but not for the cost of flights.",
              "Applications closed before she knew she was going.",
              "Her professor has not approved it.",
              "It is reserved for students who give talks, not posters.",
              "B", "detail",
              "Оюутан «эцсийн хугацаа өнгөрсөн баасан гараг, миний хүлээн авсан мэдэгдэл ирэхийн өмнөх өдөр байсан» гэсэн. "
              "Тэгэхээр илтгэл нь тэнцсэнийг мэдэхээс өмнө өргөдөл авах хугацаа дууссан.",
              "The deadline was last Friday, the day before my acceptance arrived."),
            q("What will the student probably do soon?",
              "Ask the organizers of the meeting whether they can reduce her fee",
              "Send the graduate school her documents along with the professor's letter",
              "Book a cheaper flight for April",
              "Apply again to the department",
              "B", "prediction",
              "Төгсөлтийн дараах сургуулийн сан жилийн турш өргөдөл авдаг бөгөөд хүлээн авсан имэйл, төсөв, профессорын "
              "захидал шаарддаг. Профессор «бүгдийг өөрөө илгээх хэрэгтэй, гурван долоо хоног орчим болдог тул бүү "
              "хүлээ» гэсэн. Бүртгэлийн хураамжийг профессор грантаасаа төлнө.",
              "you'll have to submit everything yourself, and they take about three weeks, so don't wait"),
        ],
    ),
    conversation(
        "Listen to a conversation at a train ticket counter.",
        {"Customer": "F-AU", "Agent": "M-US"},
        [
            ("Customer", "Hello. I have a ticket to Ellery Bay for Sunday the twentieth, and I need to travel on Friday the eighteenth now. Can it be changed?"),
            ("Agent", "Let me see the ticket. This is a saver fare, so changes are allowed, but there's a ten-dollar fee, plus any difference in price."),
            ("Customer", "And is Friday more expensive?"),
            ("Agent", "The ten fifteen is, by twenty-two dollars. Friday mornings are busy. The two forty in the afternoon is the same price as your Sunday ticket."),
            ("Customer", "I have to be there for a dinner at seven. When does the two forty get in?"),
            ("Agent", "Six oh five."),
            ("Customer", "That doesn't leave much time, but it works. So just the ten dollars?"),
            ("Agent", "Just the ten. Oh, one thing. Your Sunday seat was in the quiet carriage, and that's full on Friday afternoon. I can give you a window seat in carriage four."),
            ("Customer", "That's fine. I'll have headphones."),
        ],
        [
            q("Why does the woman choose the afternoon train?",
              "It reaches Ellery Bay well before the morning train does.",
              "It still has seats in the quiet carriage.",
              "It avoids a higher fare.",
              "It leaves from a platform nearer the counter.",
              "C", "detail",
              "Өглөөний арав арван тавын галт тэрэг хорин хоёр доллараар үнэтэй бол үдээс хойших хоёр дөчийнх ням гарагийн "
              "тасалбартай ижил үнэтэй, оройн хоолондоо ч амжина. Иймээс тэр зөвхөн арван долларын хураамж төлнө. Чимээгүй "
              "вагон баасан гарагт дүүрсэн тул B буруу.",
              "The two forty in the afternoon is the same price as your Sunday ticket."),
            q("What does the woman imply about losing her seat in the quiet carriage?",
              "She is not bothered, since she can shut out noise herself.",
              "She would rather pay more for the morning train than give up the seat.",
              "She expects part of her fare back.",
              "She prefers aisle seats.",
              "A", "inference",
              "Чимээгүй вагон дүүрсэн, дөрөвдүгээр вагонд цонхны суудал өгнө гэхэд эмэгтэй «зүгээр ээ, би чихэвчтэй байна» "
              "гэсэн. Өөрөөр хэлбэл чимээг чихэвчээр хааж чадах тул энэ нь түүнд асуудал биш.",
              "That's fine. I'll have headphones."),
        ],
    ),
    announcement(
        "Listen to an announcement at a botanical garden.",
        "F-US",
        "Good afternoon, and thank you for visiting the Hillcrest Botanical Garden. Please note that the tropical "
        "greenhouse will close at three thirty today, an hour and a half earlier than usual, so that the heating "
        "system can be serviced before the cold weather arrives. The outdoor gardens and the gift shop remain open "
        "until five. If the orchids are what you came for, we suggest going there now. Tickets bought today will also "
        "admit you to the greenhouse tomorrow, at no charge, if you show them at the entrance. A reminder for "
        "visitors without cars. The last garden tram to the main gate leaves the lake stop at four forty-five, and it "
        "is a twenty-five-minute walk if you miss it.",
        [
            q("What is the main purpose of the announcement?",
              "To announce that the entire garden will be closed for repairs tomorrow",
              "To tell visitors that one part of the garden is shutting early today",
              "To advertise an orchid show",
              "To change the tram's route",
              "B", "purpose",
              "Халаалтын системд засвар үйлчилгээ хийх тул халуун орны хүлэмж өнөөдөр гурав гучид, ердийнхөөс цаг хагасын "
              "өмнө хаагдана гэдгийг мэдэгдэж байна. Гадна талын цэцэрлэг, бэлэг дурсгалын дэлгүүр тав хүртэл нээлттэй тул "
              "A буруу.",
              "the tropical greenhouse will close at three thirty today, an hour and a half earlier than usual"),
            q("What are visitors who miss the greenhouse today offered?",
              "A refund of the ticket price at the gift shop before five o'clock",
              "A tram ride to the lake",
              "Free entry to it the next day with the same ticket",
              "A guided orchid tour",
              "C", "detail",
              "«Өнөөдөр авсан тасалбарыг үүдэнд үзүүлбэл маргааш хүлэмжид үнэ төлбөргүй орно» гэж хэлсэн. Мөнгө буцаах "
              "тухай яриагүй; трамвай нь гол хаалга руу явах сүүлчийн унааны тухай сануулга.",
              "Tickets bought today will also admit you to the greenhouse tomorrow, at no charge"),
        ],
    ),
    announcement(
        "Listen to an announcement in a classroom.",
        "M-AU",
        "A few words about the midterm. Grades will go up on the course site on Thursday evening, and you'll get your "
        "papers back in Friday's class. Please go through my comments before you do anything else. If you think I've "
        "added up the points wrong, just show me after class, and I'll fix it on the spot. If you disagree with how "
        "an answer was graded, that's different. I need it in writing, within one week, with a short explanation of "
        "why your answer deserves more credit. Be aware that I then regrade the whole question, so the score can go "
        "down as well as up. And please don't email me on Thursday night. I won't discuss a grade until you've seen "
        "the paper.",
        [
            q("What is the professor mainly explaining?",
              "Why the midterm grades are lower than the grades last year",
              "Which topics caused students the most trouble",
              "When grades appear and how to query one",
              "How the final exam will differ from the midterm",
              "C", "main_idea",
              "Профессор дүн пүрэв гарагийн орой гарах, шалгалтын материалыг баасан гарагт буцааж өгөх, оноо буруу нэмсэн "
              "болон үнэлгээтэй санал нийлэхгүй тохиолдолд хэрхэн хандахыг тайлбарласан."),
            q("What does the professor imply about asking for an answer to be regraded?",
              "It carries a risk and should not be done lightly.",
              "It is pointless, because he never changes a grade once it is given.",
              "It takes about a week.",
              "It should be done by email on the evening that grades are posted.",
              "A", "inference",
              "Профессор тэр асуултыг бүхэлд нь дахин үнэлдэг тул «оноо өсөхөөс гадна буурч ч болно» гэж анхааруулсан. "
              "Тэгэхээр дахин үнэлүүлэх нь эрсдэлтэй, сайн бодож байж хүсэх хэрэгтэй. Нэг долоо хоног бол хүсэлт гаргах "
              "хугацаа.",
              "Be aware that I then regrade the whole question, so the score can go down as well as up."),
        ],
    ),
    talk(
        "Meteorology", "How lightning forms", "M-UK",
        "A flash of lightning lasts a fraction of a second, but it takes a thundercloud quite a while to build one. "
        "So what's going on up there? Inside a tall storm cloud, air is rushing upward at great speed. The cloud is "
        "full of ice, tiny light crystals and heavier, soft pellets of hail. As they collide, electric charge passes "
        "between them. We still don't understand every detail of that exchange, I should admit. But the result is "
        "clear. The light crystals tend to end up positive, and the rising air carries them to the top. The heavier "
        "pellets become negative and collect lower down. So the cloud turns into something like a giant battery, "
        "with the bottom negatively charged. That negative charge pushes away negative charge in the ground beneath, "
        "which leaves the surface positive. Now, air is normally a very poor conductor. But when the difference "
        "becomes large enough, the air breaks down. A faint channel reaches down from the cloud in a series of short "
        "jumps. As it nears the ground, similar channels rise to meet it from trees and towers. When two of them "
        "connect, a huge current surges through, and that's the bright flash you see. The channel is heated, in an "
        "instant, to a temperature several times hotter than the surface of the sun. The air around it expands "
        "violently, and that is thunder. One popular saying I'd like you to forget is that lightning never strikes "
        "the same place twice. It certainly does. A tall tower may be hit twenty times in a single year.",
        [
            q("What is the talk mainly about?",
              "Why the temperature of a lightning flash is higher than that of the sun's surface",
              "How to stay safe outdoors in a storm",
              "How charge builds up in a storm cloud and is released as lightning",
              "Why tall towers attract lightning",
              "C", "main_idea",
              "Илтгэгч аянгын үүлэн дотор мөсний хэсгүүд мөргөлдөж цэнэг хэрхэн хуваагддаг, дараа нь агаар нэвтрэгдэж "
              "гүйдэл хэрхэн гүйдгийг дарааллаар нь тайлбарласан. Температур, цамхагийн тухай нь зөвхөн төгсгөлийн "
              "дэлгэрэнгүй."),
            q("According to the professor, what happens to the heavier pellets of ice?",
              "They melt and fall to the ground as heavy rain.",
              "They are carried by rising air to the top of the cloud.",
              "They turn negative and stay low.",
              "They become positively charged as they collide.",
              "C", "detail",
              "«Хүнд мөндөр сөрөг цэнэгтэй болж, доор хэсэгт хуримтлагддаг» гэж хэлсэн. Эерэг цэнэгтэй болж, өгсөх агаараар "
              "үүлний орой руу гардаг нь хөнгөн талстууд.",
              "The heavier pellets become negative and collect lower down."),
            q("Why does the professor compare the cloud to a battery?",
              "To explain why lightning is so much hotter than an ordinary electric spark",
              "To suggest that energy from storms could one day be stored and used",
              "To show that clouds are poor conductors",
              "To help students picture charge separated into two regions",
              "D", "function",
              "Эерэг цэнэг дээр, сөрөг цэнэг доор хуримтлагдсаныг тайлбарласны дараа илтгэгч үүлийг «аварга зай шиг» "
              "гэсэн. Зай хоёр эсрэг туйлтай байдаг тул энэ зүйрлэл цэнэг хоёр хэсэгт хуваагдсаныг төсөөлөхөд тусална.",
              "So the cloud turns into something like a giant battery, with the bottom negatively charged."),
            q("What does the professor imply about the way charge passes between ice particles?",
              "Scientists can describe its outcome better than they can explain it.",
              "It was explained fully in the early days of weather science.",
              "It happens only at the very top of the cloud.",
              "It has nothing to do with lightning.",
              "A", "inference",
              "Илтгэгч «тэр солилцооны нарийн ширийн бүрийг бид одоо ч ойлгоогүй гэдгийг хүлээх ёстой. Гэхдээ үр дүн нь "
              "тодорхой» гэсэн. Өөрөөр хэлбэл юу болдгийг мэддэг ч яг яаж болдгийг бүрэн тайлбарлаж чадаагүй.",
              "We still don't understand every detail of that exchange, I should admit. But the result is clear."),
        ],
    ),
    talk(
        "History of science", "Marie Tharp and the ocean floor", "F-AU",
        "In the early nineteen fifties, most geologists pictured the deep ocean floor as a flat, muddy plain. We know "
        "it isn't, and a good part of the credit belongs to a woman who, for years, wasn't allowed on the ships that "
        "collected the data. Her name was Marie Tharp. Tharp worked at a research institute in New York. Ships "
        "crossed the Atlantic sending sound pulses down to the bottom and timing the echoes, and the numbers came "
        "back to her desk. Her job was to turn thousands of those depth readings into drawings. As she lined up six "
        "profiles across the Atlantic, she noticed something. Running down the middle of the underwater mountain "
        "range was a deep notch, in the same position on every one. To her, it looked like a valley where the sea "
        "floor was being pulled apart. Now, at that time the idea that continents move was not respectable science. "
        "Her research partner dismissed her interpretation and asked her to redo the work. She did, and the valley "
        "was still there. What changed his mind was a second map. A colleague was plotting the locations of undersea "
        "earthquakes, and when the two maps were laid on top of each other, the earthquakes ran straight along her "
        "valley. Their first map of the North Atlantic floor came out in nineteen fifty-seven, and a map of all the "
        "oceans followed twenty years later. Those maps helped persuade geologists that the plates of the earth's "
        "crust really do move. Recognition for Tharp herself came much later.",
        [
            q("What is the talk mainly about?",
              "How one scientist's maps changed the accepted picture of the sea floor",
              "How sound is used to measure the depth of the ocean",
              "Why women were kept off research ships in the nineteen fifties",
              "Where undersea earthquakes occur",
              "A", "main_idea",
              "Илтгэгч Мари Тарп гүний хэмжилтүүдээс далайн ёроолын зураг зохиож, нурууны дундах хөндийг олсон нь далайн "
              "ёроол тэгш тал гэсэн ойлголтыг өөрчилж, царцдасын хавтан хөдөлдөгт итгүүлэхэд тусалсныг ярьсан."),
            q("What did Tharp notice when she compared the profiles?",
              "The ocean floor was flatter than geologists had assumed.",
              "The depth readings from different ships did not agree.",
              "The echoes were too weak.",
              "A valley ran along the center of the ridge.",
              "D", "detail",
              "Зургаан зүсэлтийг зэрэгцүүлэхэд усан доорх нурууны дундуур, бүгдэд нь ижил байрлалд «гүн ховил» байсныг тэр "
              "анзаарсан; энэ нь түүнд далайн ёроол салж буй хөндий мэт санагдсан. Ёроол тэгш биш гэдгийг энэ нь харуулсан "
              "тул A буруу.",
              "Running down the middle of the underwater mountain range was a deep notch, in the same position on every one."),
            q("Why does the professor mention the map of undersea earthquakes?",
              "To show that her partner had made the discovery before she did",
              "To explain what convinced Tharp's partner that she was right",
              "To describe a danger to research ships",
              "To correct the date of her map",
              "B", "function",
              "Судалгааны хамтрагч нь эхлээд тайлбарыг нь хүлээн аваагүй. «Түүний бодлыг өөрчилсөн зүйл бол хоёр дахь "
              "зураг»: газар хөдлөлтийн цэгүүд яг түүний хөндийг дагаж байрласан. Иймээс илтгэгч үүнийг хамтрагчийг нь "
              "юу итгүүлснийг тайлбарлахын тулд дурдсан.",
              "What changed his mind was a second map."),
            q("What can be inferred about the first reaction of Tharp's partner to her idea?",
              "It reflected the scientific views of the day.",
              "It was shared by Tharp until she redrew the profiles.",
              "It led him to publish the map without her name.",
              "It was based on depth readings that he had collected himself at sea.",
              "A", "inference",
              "Тухайн үед тивүүд хөдөлдөг гэсэн санааг «хүндтэй шинжлэх ухаан гэж үздэггүй байсан» гэж илтгэгч хэлээд, "
              "дараа нь хамтрагч нь тайлбарыг нь няцаасныг ярьсан. Тэгэхээр түүний хариу үйлдэл тухайн үеийн шинжлэх "
              "ухааны нийтлэг үзлийг тусгасан.",
              "Now, at that time the idea that continents move was not respectable science."),
        ],
    ),
]

LOWER = [
    lcr("M-UK", "Do you know where the art room is?",
        "I painted a picture of a boat yesterday.",
        "Upstairs, at the end of the hall.",
        "Mr. Lopez teaches it.",
        "At ten thirty.",
        "B", "Зургийн анги хаана байдгийг асууж байна. B нь «дээд давхарт, коридорын төгсгөлд» гэж байршлыг хэлсэн. C нь "
             "хэн заадаг, D нь хэдэн цагт гэсэн өөр асуултын хариу."),
    lcr("F-US", "These grapes are really sweet. Try one.",
        "She is a very sweet girl.",
        "I tried to call you last night.",
        "Mm, you're right.",
        "The shop closes at six.",
        "C", "Эмэгтэй усан үзэм их чихэрлэг байна, нэгийг амсаад үз гэж байна. C нь амсаад «мм, зөв байна» гэж санал нийлсэн. "
             "B нь «try», A нь «sweet» гэдэг үгийг өөр утгаар давтсан урхи."),
    lcr("M-AU", "Why were you late for practice?",
        "It ends at five.",
        "My bike had a flat tire on the way.",
        "Yes, it was very late at night.",
        "I practice every day.",
        "B", "«Why...?» гэж бэлтгэлээс яагаад хоцорсныг асууж байна. B нь «замд дугуйн хий гарчихсан» гэж шалтгааныг хэлсэн. "
             "D нь «practice», C нь «late» гэдэг үгийг давтсан ч шалтгаан хэлээгүй."),
    lcr("F-UK", "How many cousins do you have?",
        "Six. Four are girls.",
        "My cousin is taller than my brother.",
        "They live on a farm near the river.",
        "I am ten.",
        "A", "«How many...?» гэж хэдэн үеэлтэйг асууж байна. A нь «зургаа, дөрөв нь охин» гэж тоог хэлсэн. C нь хаана "
             "амьдардаг, D нь хэдэн настай гэсэн өөр асуултын хариу."),
    lcr("M-US", "It's so noisy in here. I can't hear you.",
        "I hear the bell every day.",
        "Let's go outside and talk there.",
        "Here is your pen.",
        "No, it's my nose.",
        "B", "Эрэгтэй энд их чимээтэй, чамайг сонсохгүй байна гэж байна. B нь «гадаа гараад ярья» гэсэн шийдэл. A нь «hear», "
             "C нь «here», D нь «noisy»-той төстэй «nose» гэсэн үгийн урхи."),
    lcr("F-AU", "Are these your keys on the table?",
        "The table is in the kitchen, by the door.",
        "Yes, please.",
        "I keep my books in a box under it.",
        "No, mine have a red ring.",
        "D", "Ширээн дээрх түлхүүр чинийх үү гэж асууж байна. D нь «үгүй, минийх улаан цагирагтай» гэж хариулсан. A нь "
             "«table», C нь «keys»-тэй төстэй «keep» гэдэг үгийн урхи; B нь санал болгосон зүйлд өгөх хариу."),
    lcr("M-UK", "What are you doing on Saturday afternoon?",
        "I did my homework before dinner.",
        "It was sunny all afternoon.",
        "Nothing much. Why?",
        "On Saturday, I think.",
        "C", "Бямба гарагийн үдээс хойш юу хийхийг асууж байна. C нь «онц юмгүй. Яасан?» гэсэн зохимжтой хариу. A, B нь "
             "өнгөрсөн цагт ярьсан, D нь хэзээ гэдэгт хариулсан урхи."),
    conversation(
        "Listen to a conversation between two students in a classroom.",
        {"Woman": "F-UK", "Man": "M-US"},
        [
            ("Woman", "It's freezing in here. I can't even hold my pen."),
            ("Man", "I know. The heater by the door is off. I pressed the button, but nothing happened."),
            ("Woman", "Should we tell the teacher?"),
            ("Man", "She isn't here yet. The lesson starts in ten minutes."),
            ("Woman", "Then let's go to the office and ask. Maybe they can send someone."),
            ("Man", "You go. I'll stay here and keep our seats. And I have a spare sweater in my locker if you want it."),
            ("Woman", "Yes, please. I only have this thin shirt."),
            ("Man", "OK. My locker is number twelve, and it isn't locked. It's on your way to the office."),
            ("Woman", "Thanks. I'll be back in five minutes."),
        ],
        [
            q("What is the problem in the classroom?",
              "The room's heating does not work.",
              "The door will not stay shut.",
              "The teacher is late for the lesson again today.",
              "The lockers are all full.",
              "A", "detail",
              "Анги маш хүйтэн, эрэгтэй «хаалганы дэргэдэх халаагуур унтарсан, товчийг нь дарсан ч юу ч болоогүй» гэсэн. "
              "Багш хоцроогүй, хичээл арван минутын дараа эхэлнэ.",
              "The heater by the door is off. I pressed the button, but nothing happened."),
            q("What will the woman do on her way to the office?",
              "Buy a hot drink",
              "Look for the teacher in another classroom",
              "Put her bag in the man's locker",
              "Pick up something warm to wear",
              "D", "detail",
              "Эрэгтэй шүүгээндээ илүү ноосон цамц байгааг хэлж, «арван хоёр дугаартай, түгжээгүй, албан өрөө рүү явах "
              "замд чинь бий» гэсэн. Эмэгтэй нимгэн цамцтай тул замдаа түүнийг авна.",
              "And I have a spare sweater in my locker if you want it."),
        ],
    ),
    announcement(
        "Listen to an announcement in a classroom.",
        "F-AU",
        "Class, please listen. I will not be here tomorrow, because I have to go to a meeting in another town. Mrs. "
        "Dalton will teach you. She usually teaches the older students, so please be kind and helpful. She has your "
        "worksheets for chapter five. Work on them quietly, and give them to her at the end of the lesson. She will "
        "not collect your science projects. Keep those until I come back on Thursday. If you have a question about "
        "the project, write it down and ask me then.",
        [
            q("What is the teacher telling the class?",
              "The science projects are due tomorrow morning.",
              "The class will visit another town this week.",
              "Chapter five will be on the next test.",
              "Someone else will teach them.",
              "D", "main_idea",
              "Багш маргааш өөр хотод хуралтай тул ирэхгүй, оронд нь хатагтай Далтон хичээл заана гэдгийг хэлж байна. "
              "Төслийг маргааш биш, багшийг пүрэв гарагт буцаж иртэл хадгална."),
            q("What should students do with their worksheets?",
              "Keep them until Thursday",
              "Finish them at home tonight",
              "Hand them to Mrs. Dalton after class",
              "Put them on the desk",
              "C", "detail",
              "Ажлын хуудсыг чимээгүй хийгээд «хичээлийн төгсгөлд түүнд өг» гэсэн. Пүрэв гараг хүртэл хадгалах нь ажлын "
              "хуудас биш, шинжлэх ухааны төсөл.",
              "Work on them quietly, and give them to her at the end of the lesson."),
        ],
    ),
    announcement(
        "Listen to an announcement in a stationery shop.",
        "M-US",
        "Hello, shoppers, and welcome to Paper Corner. Our back-to-school sale starts today. Every afternoon this "
        "week, from three to six, all notebooks and pens are twenty percent off. School bags are not in the sale, but "
        "if you buy a bag, you get a free pencil case. The discount is only in the afternoon, so morning shoppers "
        "pay the normal price. On Saturday, the sale runs all day, from nine to six. Please keep your receipt if you "
        "want to change anything later.",
        [
            q("When can shoppers get the discount on a weekday?",
              "At any time while the shop is open",
              "In the morning, before the sale items run out",
              "At nine",
              "From three in the afternoon",
              "D", "detail",
              "Ажлын өдрүүдэд хөнгөлөлт «үдээс хойш гурваас зургаа хүртэл» л үйлчилнэ, өглөө ирсэн хүн ердийн үнээр авна. "
              "Өдөржин хямдардаг нь зөвхөн бямба гараг.",
              "The discount is only in the afternoon, so morning shoppers pay the normal price."),
            q("What do people get when they buy a school bag?",
              "A free notebook",
              "Twenty percent off the price of the bag",
              "A pencil case at no cost",
              "Two pens",
              "C", "detail",
              "Сургуулийн цүнх хямдралд ороогүй ч «цүнх авбал үнэгүй харандааны сав авна» гэсэн. Хорин хувийн хөнгөлөлт "
              "нь зөвхөн дэвтэр, үзэгт хамаарна.",
              "if you buy a bag, you get a free pencil case"),
        ],
    ),
    announcement(
        "Listen to an announcement on a ferry.",
        "F-UK",
        "Good afternoon, passengers. We will arrive at the island in about forty minutes. Please note that the café "
        "on deck two will close in ten minutes, half an hour before we arrive, so that the staff can clean up. If you "
        "would like a hot drink or a sandwich, please buy it now. After the café closes, you can still get cold "
        "drinks and snacks from the machines near the stairs. Please take your cups and paper to the bins before you "
        "go down to your cars.",
        [
            q("What is the main reason for the announcement?",
              "The café will stop serving food and drink soon.",
              "The ferry will arrive later than planned.",
              "The machines near the stairs are empty.",
              "Cars must leave the ferry first.",
              "A", "purpose",
              "Хоёрдугаар тавцангийн кафе арван минутын дараа, очихоос хагас цагийн өмнө хаагдах тул халуун ундаа, хачиртай "
              "талх авах хүн одоо аваарай гэж зарлаж байна. Гатлага онгоц хоцроогүй.",
              "the café on deck two will close in ten minutes, half an hour before we arrive"),
            q("What can passengers buy after the café closes?",
              "Hot drinks from the staff on deck two",
              "Snacks from a machine",
              "Sandwiches at the bottom of the stairs",
              "Tickets for the next ferry",
              "B", "detail",
              "Кафе хаагдсаны дараа «шатны дэргэдэх автоматаас хүйтэн ундаа, хөнгөн зууш авч болно» гэсэн. Халуун ундаа, "
              "хачиртай талхыг зөвхөн одоо, кафе хаагдахаас өмнө авна.",
              "you can still get cold drinks and snacks from the machines near the stairs"),
        ],
    ),
]

UPPER = [
    lcr("F-US", "I wouldn't dream of telling you how to run your seminar, but an hour and a half without a break does test people's attention.",
        "The test lasts an hour and a half.",
        "I had the strangest dream about running in the seminar room last night.",
        "You think I should pause halfway through?",
        "No, it broke last week.",
        "C", "«I wouldn't dream of telling you..., but» гэж эелдгээр эхлээд эмэгтэй завсарлагагүй цаг хагас хэт урт гэж "
             "далдуур шүүмжилж байна. C нь санааг нь ойлгож, «дундуур нь завсарлах хэрэгтэй гэж үү» гэж тодруулсан. B нь "
             "«dream», A нь «test»-ийг шууд утгаар авсан урхи."),
    lcr("M-AU", "Short of rewriting the whole introduction, I can't see how we'd get this under the word limit.",
        "What if we moved the background section into an appendix?",
        "I can't see the whole screen from here.",
        "It's far too short to count as an introduction.",
        "Under the desk, I think.",
        "A", "«Short of...» нь «... хийхээс өөр аргагүйгээр» гэсэн утгатай: эрэгтэй оршлыг бүхэлд нь дахин бичихгүйгээр "
             "үгийн хязгаарт багтаах арга харахгүй байна. A нь «суурь хэсгийг хавсралт руу шилжүүлбэл яасан юм бэ» гэж өөр "
             "гарц санал болгосон. C нь «short»-ыг «богино» гэж ойлгосон урхи."),
    lcr("F-UK", "If the review panel had bothered to read past the abstract, they might have noticed we'd already answered that objection.",
        "I've already read past that page of the novel, thanks.",
        "The panel on the left wall needs another coat of paint.",
        "I object to answering the phone during dinner.",
        "Frustrating, isn't it? Shall we appeal?",
        "D", "Эмэгтэй шүүмжлэгчид хураангуйгаас цааш уншсан бол тэр эсэргүүцэлд аль хэдийн хариулсныг анзаарах байсан гэж "
             "бухимдаж байна. D нь бухимдлыг нь хуваалцаж, «гомдол гаргах уу» гэж санал болгосон. B нь «panel»-ийг ханын "
             "хавтан гэж ойлгосон урхи."),
    conversation(
        "Listen to a conversation between two teammates in a startup competition.",
        {"Woman": "F-AU", "Man": "M-UK"},
        [
            ("Woman", "I've been thinking about the feedback from the practice round. I think we should drop the campus delivery idea and pitch the textbook exchange."),
            ("Man", "A week before the deadline? Selin, we've got a working prototype, a budget, three months of survey data."),
            ("Woman", "For an idea two judges called crowded. There are already four apps doing delivery."),
            ("Man", "They said the market was crowded. They didn't say our plan was weak. Those aren't the same thing."),
            ("Woman", "Perhaps not. But the exchange idea is fresh. Nobody else will be pitching it."),
            ("Man", "Nobody else will have tested it, either, including us. I'd rather walk in with something ordinary that works than something exciting on paper."),
            ("Woman", "So you'd change nothing at all."),
            ("Man", "I didn't say that. What if we keep delivery, and make textbooks the first thing we deliver? Students order secondhand books from each other, and we carry them across campus."),
            ("Woman", "Hmm. That's narrower than what I had in mind."),
            ("Man", "Narrow is how you stand out in a crowded market. And we keep the prototype."),
            ("Woman", "I'm not thrilled. But I can't argue with the data we'd be throwing away. Fine. Let's rework the slides tonight."),
        ],
        [
            q("What does the man mean when he says, \"Those aren't the same thing\"?",
              "The textbook exchange and campus delivery would need entirely different budgets.",
              "The judges criticized the field they are entering, not their plan.",
              "The two judges who commented did not agree with each other about the idea.",
              "The practice round was unlike the final.",
              "B", "inference",
              "Эрэгтэй «тэд зах зээл шахцалдсан гэж хэлсэн. Манай төлөвлөгөөг сул гэж хэлээгүй» гээд энэ хоёрыг ялгасан. "
              "Өөрөөр хэлбэл шүүгчид тэдний орж буй салбарыг шүүмжилсэн болохоос төлөвлөгөөг нь биш, иймээс санаагаа "
              "бүрмөсөн хаях шалтгаан байхгүй гэж үзэж байна.",
              "They said the market was crowded. They didn't say our plan was weak."),
            q("How does the woman feel about the compromise at the end of the conversation?",
              "She accepts it without enthusiasm.",
              "She is delighted that her idea has been adopted in full.",
              "She still intends to pitch the exchange idea alone.",
              "She doubts the prototype can be finished in a week.",
              "A", "attitude",
              "Эмэгтэй «би баярлаад байгаа юм алга. Гэхдээ хаях гэж байгаа өгөгдлийн талаар маргаж чадахгүй нь. За яах "
              "вэ» гэсэн. Тэр зөвшилцлийг хүлээн авсан ч урам зориггүй байна; түүний санаа бүрэн биш, зөвхөн нарийссан "
              "хэлбэрээр орсон.",
              "I'm not thrilled. But I can't argue with the data we'd be throwing away."),
        ],
    ),
    announcement(
        "Listen to an announcement from a university study center.",
        "M-US",
        "The Academic Study Center is hiring peer tutors for next semester, and I'd like to explain who can apply, "
        "because the rules have changed. You need to have completed the course you want to tutor with a final grade "
        "of ninety percent or higher, and you need a recommendation from the instructor who taught it. An overall "
        "average is no longer considered. A strong grade in that one course is what counts. Second-year students are "
        "welcome. First-years are not, whatever their grades. New tutors are paid sixteen dollars an hour, rising to "
        "eighteen after forty hours of tutoring. Before your first session, you must finish a training course of six "
        "hours. That training is paid, but only once you have completed your first ten hours with students. "
        "Applications close on the last Friday of this month.",
        [
            q("What is the main purpose of the announcement?",
              "To announce that the Study Center will open for longer hours next semester",
              "To thank this semester's tutors",
              "To report a rise in tutors' pay",
              "To set out who may become a tutor and on what terms",
              "D", "purpose",
              "Зарлагч дараагийн улиралд туслагч багшаар ажиллах оюутан авах гэж байгааг хэлээд, хэн өргөдөл гаргаж болох шинэ шаардлага, цалин, "
              "сургалтын нөхцөлийг тайлбарласан. Цалин нэмэгдсэн гэж хэлээгүй, зөвхөн дөчин цагийн дараа өсдөг гэсэн.",
              "I'd like to explain who can apply, because the rules have changed"),
            q("What can be inferred about a new tutor who quits after five hours of tutoring?",
              "She would have to give back what she earned for those hours.",
              "She would be paid at eighteen dollars an hour.",
              "She could not apply again.",
              "She would receive nothing for the hours she spent being trained.",
              "D", "inference",
              "Зургаан цагийн сургалт цалинтай ч «оюутнуудтай эхний арван цагаа дуусгасны дараа л» төлнө. Таван цагийн "
              "дараа гарсан хүн арван цагт хүрээгүй тул сургалтын цагийн мөнгийг авахгүй. Арван найман доллар нь дөчин "
              "цагийн дараах хөлс.",
              "That training is paid, but only once you have completed your first ten hours with students."),
        ],
    ),
    talk(
        "Environmental economics", "The Jevons paradox", "F-UK",
        "Suppose engineers double the fuel efficiency of every car overnight. Fuel consumption falls by half, yes? "
        "That's the intuitive answer, and it's the one I want to unsettle today. In eighteen sixty-five, the English "
        "economist William Stanley Jevons was worried about coal. Steam engines had become far more efficient since "
        "the early models. Each engine needed much less coal for the same work. And yet Britain was burning more "
        "coal than ever. His explanation was that efficiency had made steam power cheap, and cheap power found a "
        "thousand new jobs to do, in mills, in mines, on railways. Saving coal per engine had multiplied the engines. "
        "We now call this the Jevons paradox, and the general mechanism is the rebound effect. When running "
        "something becomes cheaper, people do more of it. Give me a car that costs half as much to run, and I may "
        "move farther from work. Lighting is the textbook case. Over two centuries, light has become thousands of "
        "times cheaper, and we haven't pocketed the savings. We light streets, shop windows and empty offices all "
        "night. Now, here is where I'd urge caution, because the paradox is often overstated. For the efficiency "
        "gain to be wiped out completely, the rebound has to exceed a hundred percent, and that's unusual. Studies "
        "of home heating and driving in rich countries tend to find that a modest share of the saving is taken back, "
        "not all of it. So efficiency does save energy, usually. It just saves less than the engineering predicts. "
        "The cases nearest to what Jevons described are those where demand was nowhere near satisfied to begin with, "
        "as with coal in his day. The practical lesson, I think, is that efficiency works best when it's combined "
        "with something that keeps the price from falling.",
        [
            q("What is the talk mainly about?",
              "Why efficiency gains may save less of a resource than expected",
              "How the price of lighting has fallen over the past two hundred years",
              "Why Britain was running out of coal in the middle of the nineteenth century",
              "How steam engines were improved",
              "A", "main_idea",
              "Илтгэгч үр ашиг сайжрахад хэрэглээ хямдарч, хүмүүс илүү их хэрэглэдэг эргэх нөлөөг Жевонсын нүүрсний "
              "жишээгээр тайлбарлаж, энэ нь хэмнэлтийг ихэвчлэн бүрэн биш, хэсэгчлэн багасгадгийг ярьсан."),
            q("According to the professor, how did Jevons explain rising coal use?",
              "Miners were extracting coal more quickly than before.",
              "Cheaper steam power was put to so many new purposes that total use grew.",
              "Coal was being exported in growing amounts.",
              "The newer engines burned more coal than the earliest models had.",
              "B", "detail",
              "Жевонсын тайлбараар үр ашиг уурын хүчийг хямд болгож, хямд хүч үйлдвэр, уурхай, төмөр замд «мянган шинэ "
              "ажил» олсон; хөдөлгүүр бүрийн нүүрсийг хэмнэсэн нь хөдөлгүүрийн тоог үржүүлсэн. Шинэ хөдөлгүүр бага нүүрс "
              "зарцуулдаг байсан тул D буруу.",
              "efficiency had made steam power cheap, and cheap power found a thousand new jobs to do, in mills, in mines, on railways"),
            q("Why does the professor mention lighting streets and empty offices all night?",
              "To explain why electricity has become more expensive",
              "To criticize city governments for wasting public money",
              "To show cheaper use leading to more use",
              "To argue that modern lamps are inefficient",
              "C", "function",
              "Гэрэл хоёр зуун жилд хэдэн мянга дахин хямдарсан ч «бид хэмнэлтийг халаасалж аваагүй», харин гудамж, "
              "хоосон оффисыг шөнөжин гэрэлтүүлдэг болсон. Энэ бол хямдрахын хэрээр хэрэглээ өсдөг эргэх нөлөөний "
              "сонгодог жишээ.",
              "Over two centuries, light has become thousands of times cheaper, and we haven't pocketed the savings."),
            q("What is the professor's view of the claim that efficiency improvements backfire?",
              "It is true in special cases but exaggerated as a general rule.",
              "It has no support in the evidence.",
              "It is correct in nearly every case that economists have studied carefully.",
              "It applies to cars but not to heating.",
              "A", "attitude",
              "Илтгэгч «энэ парадоксыг ихэвчлэн хэтрүүлдэг» гээд, хэмнэлт бүрэн арилахын тулд эргэх нөлөө зуун хувиас "
              "хэтрэх ёстой, энэ нь ховор гэсэн. Жевонсын тодорхойлсонтой хамгийн ойр тохиолдол нь эрэлт огт хангагдаагүй "
              "байсан үе. Тэгэхээр онцгой нөхцөлд үнэн ч ерөнхий дүрэм биш.",
              "For the efficiency gain to be wiped out completely, the rebound has to exceed a hundred percent, and that's unusual."),
        ],
    ),
    talk(
        "Biology", "Why zebras have stripes", "M-US",
        "Why does a zebra have stripes? You'd think that after a hundred and fifty years of asking, biologists would "
        "agree. They don't, quite, and the way the argument has gone is a nice lesson in testing ideas. Let's take "
        "the oldest answer first, camouflage. The stripes are supposed to blend into tall grass or to confuse a "
        "charging lion. The trouble is the lion's eyesight. When researchers worked out what a lion can actually "
        "resolve, it turned out that beyond a fairly short distance the stripes blur into plain gray. And lions "
        "catch zebras perfectly well. A second idea is cooling. Black stripes heat up more than white ones, so "
        "perhaps tiny air currents form between them and carry heat away. Here the evidence is mixed. Some "
        "measurements on living zebras fit the idea, but experiments with striped and plain water barrels left in "
        "the sun found no difference in temperature. The third idea sounds the least likely, and it has the best "
        "support. Stripes may keep biting flies away. One research team compared the horse family across Africa and "
        "Asia and found that striping is strongest exactly where such flies are most active, a link they didn't find "
        "for lions or for heat. Then came a neat experiment. Horses on a farm were dressed in coats, some striped, "
        "some plain. Flies approached both equally often. But at the striped coats they failed to slow down, and "
        "they bumped into the cloth or flew past, so far fewer landed. So is the case closed? I wouldn't say so. "
        "Nobody has shown exactly what the stripes do to a fly's vision. And a trait can serve more than one "
        "purpose. But notice which idea survived. Not the most obvious one, but the one that kept passing tests.",
        [
            q("What is the main purpose of the talk?",
              "To prove that zebra stripes developed chiefly as protection from lions",
              "To weigh rival explanations of zebra stripes",
              "To describe how horses were once bred to have stripes",
              "To explain how the eyesight of lions differs from that of flies",
              "B", "purpose",
              "Илтгэгч зебрийн судлын гурван тайлбарыг: өнгөлөн далдлалт, хөргөлт, хатгадаг ялааг холдуулах гэснийг "
              "нотолгоотой нь харьцуулж, аль нь шалгалтыг давж гарсныг ярьсан. Арслангаас хамгаалах тайлбарыг тэр харин "
              "сулруулсан.",
              "the way the argument has gone is a nice lesson in testing ideas"),
            q("What weakens the camouflage explanation, according to the professor?",
              "Lions cannot make out the stripes except from nearby.",
              "Zebras spend most of their time in short grass, where stripes stand out clearly.",
              "Lions hunt mainly by smell.",
              "Stripes fade with age.",
              "A", "detail",
              "Арслангийн хараа юуг ялгаж чаддагийг тооцоход «нэлээд богино зайнаас цааш судал нь нийлж энгийн саарал "
              "болдог» нь тогтоогдсон, тэгээд ч арслан зебрийг сайн барьдаг. Тэгэхээр судал арслангаас далдлах, "
              "төөрөгдүүлэх үүрэгтэй байх магадлал бага.",
              "beyond a fairly short distance the stripes blur into plain gray"),
            q("What can be inferred from the experiment with horses wearing coats?",
              "Flies are unable to see striped surfaces from a distance.",
              "Horses are bitten less often than zebras are.",
              "Stripes disturb a fly's landing but do not stop it from approaching.",
              "Plain coats keep horses cooler.",
              "C", "inference",
              "Ялаа судалтай, энгийн хоёр нөмрөг рүү «адилхан олон удаа» ойртсон ч судалтай дээр хурдаа сааруулж чадалгүй "
              "мөргөх эсвэл хажуугаар өнгөрч, цөөхөн нь л буусан. Тэгэхээр судал ялааг татахад нь биш, буухад нь саад "
              "болдог.",
              "Flies approached both equally often. But at the striped coats they failed to slow down"),
            q("What is the professor's attitude toward the biting-fly explanation?",
              "He regards it as untestable.",
              "He considers the question settled now that the experiment has been done.",
              "He thinks it is less convincing than the idea that stripes cool the animal.",
              "He finds it the best supported but not fully proven.",
              "D", "attitude",
              "Илтгэгч энэ санааг «хамгийн сайн нотлогдсон» гэсэн ч «хэрэг хаагдсан уу? Би тэгж хэлэхгүй» гээд, судал "
              "ялааны хараанд яг юу хийдгийг хэн ч харуулаагүй, нэг шинж олон үүрэгтэй байж болно гэсэн. Тэгэхээр хамгийн "
              "үндэслэлтэй ч бүрэн батлагдаагүй гэж үзэж байна.",
              "So is the case closed? I wouldn't say so."),
        ],
    ),
]

TEST = {
    "number": 10,
    "summary": "Аянга хэрхэн үүсдэг, Мари Тарп ба далайн ёроолын анхны газрын зураг, Жевонсын парадокс, зебр яагаад судалтай вэ",
    "router": ROUTER,
    "lower": LOWER,
    "upper": UPPER,
}
