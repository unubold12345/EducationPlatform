"""TOEFL iBT practice test 10. Structure copied from form01.py; content plan: AUTHORING.md, section 7, "Form 10"."""

from common import build, lcr, q

# ===============================================================================================================
# READING
# ===============================================================================================================
READING_ROUTER = [
    {
        "type": "complete_words",
        "subject": "Biology",
        "text": (
            "Metamorphosis is the process by which some animals change their body form completely as they grow. "
            "A butterfly sta[rts] life a[s] a ti[ny] egg, wh[ich] soon bec[omes] a hun[gry] caterpillar. "
            "The caterpillar ea[ts] leaves f[or] several we[eks] and gr[ows] quickly. "
            "It then forms a hard case, called a chrysalis, around its body. "
            "Inside, its body is rebuilt, and an adult butterfly with wings finally comes out."
        ),
    },
    {
        "type": "complete_words",
        "subject": "Economics",
        "text": (
            "Interest is the price that a borrower pays for using someone else's money. "
            "When a ba[nk] lends mo[ney] to cust[omers], it exp[ects] to g[et] back mo[re] than it gave. "
            "This addit[ional] amount i[s] called inte[rest], and i[t] is usually a yearly percentage of the loan. "
            "Savers benefit from the same idea, because a bank pays them interest on the money they deposit."
        ),
    },
    {
        "type": "daily_life",
        "format": "notice",
        "heading": "Read a notice.",
        "text": """
POP-UP BIKE REPAIR STAND

Student mechanics from the Cycling Society will be outside Harwell Library this Thursday, 11 a.m. to 3 p.m.

Small jobs, such as oiling chains and adjusting brakes, are free. New parts are sold at the price we paid for them, and we take cards only.

No appointments: we help riders in the order they arrive. Any bike left with us must be collected by 3 p.m. If it rains, look for us in the bike shelter behind the gym.
""".strip(),
        "questions": [
            q("What can be inferred about a rider who brings only cash to the stand?",
              "The rider can still have a chain oiled.",
              "The rider can buy parts at a lower price.",
              "The rider will be helped after card users.",
              "The rider has to pay before 3 p.m.",
              "A", "inference",
              "Oiling a chain is one of the small jobs that 'are free', so no payment is needed. Cash matters "
              "only for new parts, because 'we take cards only'; riders are helped 'in the order they arrive', "
              "and 3 p.m. is when a bike 'must be collected'."),
            q("What will happen if it rains on Thursday?",
              "The stand will open on a later day.",
              "The stand will be set up in another place.",
              "The mechanics will do small jobs only.",
              "Riders will have to collect their bikes early.",
              "B", "detail",
              "'If it rains, look for us in the bike shelter behind the gym.' The stand moves; the notice does "
              "not change its day, its jobs or the 3 p.m. collection time."),
        ],
    },
    {
        "type": "daily_life",
        "format": "email",
        "heading": "Read an email.",
        "text": """
To: Yerlan Abenov
From: Swift Step Movers
Subject: Your move on Saturday, March 20

Dear Mr. Abenov,

Thank you for choosing Swift Step Movers. Two movers and a van will arrive at 14 Corliss Road between 8:00 and 9:00 a.m. on Saturday, March 20. The driver will call you when the van is thirty minutes away.

Your price of $240 covers three hours of work. If the job takes longer, each extra half hour costs $35. To save time, please have all boxes closed and labeled before we arrive. We wrap furniture in blankets at no charge, but we do not carry plants or pets.

You may change the date free of charge until Wednesday, March 17. After that, a $50 fee applies.

Best regards,
Ilse Brandvold
Customer Service
""".strip(),
        "questions": [
            q("What can be inferred about the cost of the move?",
              "It will stay at $240 however long the job takes.",
              "It may go up if the boxes are not ready in time.",
              "It includes a $50 fee for moving on a Saturday.",
              "It is lower when no furniture has to be wrapped.",
              "B", "inference",
              "The $240 'covers three hours of work', and 'each extra half hour costs $35'. Boxes should be "
              "'closed and labeled before we arrive' in order 'to save time', so unready boxes can lengthen the "
              "job and raise the bill. The $50 fee is for a late change of date, and wrapping is 'at no charge'."),
            q("Which of the following will the movers NOT do?",
              "Phone him before the van arrives",
              "Cover his furniture with blankets",
              "Come to Corliss Road in the morning",
              "Take his houseplants along in the van",
              "D", "negative",
              "'We do not carry plants or pets.' The driver 'will call you when the van is thirty minutes away', "
              "the movers 'wrap furniture in blankets', and they arrive 'between 8:00 and 9:00 a.m.'"),
            q("The move takes four hours in all. How much will Mr. Abenov pay?",
              "$275",
              "$290",
              "$310",
              "$345",
              "C", "inference",
              "$240 'covers three hours of work', and 'each extra half hour costs $35'. A fourth hour is two "
              "half hours: $240 + $35 + $35 = $310. $290 would add the $50 fee for changing the date."),
        ],
    },
    {
        "type": "daily_life",
        "format": "text_messages",
        "heading": "Read a chain of text messages.",
        "text": """
Tavita (9:02 p.m.): The bill at Luna Verde came to $96 for the four of us. I paid by card, so send me $24 each when you can.
Mirela (9:05 p.m.): Hang on. Jun only had soup and didn't order a drink. Is an equal split fair?
Jun (9:07 p.m.): It's fine, honestly. I ate half of Mirela's dessert!
Tavita (9:08 p.m.): Ha. OK, Jun, send me $18, and the rest of us will cover the difference.
Mirela (9:10 p.m.): Works for me. Sending mine now.
""".strip(),
        "questions": [
            q("Why does Mirela write, \"Is an equal split fair?\"",
              "She thinks that Tavita has added up the bill wrongly.",
              "She wants Jun to pay for the dessert that they shared.",
              "She believes that she ordered less than the others did.",
              "She thinks that Jun is being asked to pay more than is fair.",
              "D", "inference",
              "Just before the question she points out that 'Jun only had soup and didn't order a drink', so an "
              "equal share of $24 seems too high for him. She does not question the total, and the dessert is "
              "Jun's own joke."),
            q("How much will Mirela most likely send to Tavita?",
              "$18",
              "$20",
              "$24",
              "$26",
              "D", "inference",
              "Jun pays $18, which is $6 less than an equal share of $24, and 'the rest of us will cover the "
              "difference': the other three share the remaining $78, so each pays $26. Mirela agrees: 'Works for "
              "me.'"),
        ],
    },
    {
        "type": "daily_life",
        "format": "webpage",
        "heading": "Read a webpage.",
        "text": """
HOLLIS PARK POOL

Opening hours
Monday to Friday: 6:00 a.m. - 9:00 p.m.
Saturday and Sunday: 8:00 a.m. - 6:00 p.m.

Prices
Single swim: $6 (students and seniors: $4)
Ten-swim card: $50 for everyone
Locker: $1 coin, returned when you leave

Lane times
Lap swimming only: weekdays, 6:00 - 9:00 a.m. and 7:00 - 9:00 p.m.
Open swim, all ages: every day, 12:00 - 5:00 p.m.
Water exercise class: Tuesday and Thursday, 10:00 - 11:00 a.m. (included in the price of a swim)

Please note
- Two lanes stay open for lap swimmers during open swim.
- Swim caps are required in the lap lanes at all times.
- The pool is closed for cleaning on the first Monday of every month.
""".strip(),
        "questions": [
            q("A student with no swim card joins the water exercise class on a Thursday. How much does the "
              "student pay?",
              "$6",
              "$5",
              "$4",
              "$1",
              "C", "inference",
              "The class is 'included in the price of a swim', and a single swim costs '$4' for students. $6 is "
              "the full price, $5 is one swim on a ten-swim card, and the $1 locker coin is 'returned when you "
              "leave'."),
            q("What can be inferred about a person who swims laps at 1:00 p.m. on a Saturday?",
              "The person has to wear a swim cap.",
              "The person may use any lane in the pool.",
              "The person is swimming in lap-only hours.",
              "The person pays more than on a weekday.",
              "A", "inference",
              "One o'clock is open swim, when 'two lanes stay open for lap swimmers', and 'swim caps are required "
              "in the lap lanes at all times'. Lap-only hours are on weekdays, only two lanes are for laps, and "
              "the prices do not change on weekends."),
            q("Who would save money by buying a ten-swim card?",
              "A student who swims five times a week",
              "A senior who comes only to open swim",
              "A swimmer who now pays $6 for each swim",
              "A student who uses a locker on every visit",
              "C", "inference",
              "The card costs '$50 for everyone', which is $5 a swim: less than the full price of $6, but more "
              "than the $4 that students and seniors pay. The locker coin is 'returned when you leave', so it costs nothing."),
        ],
    },
    {
        "type": "academic",
        "subject": "Psychology",
        "title": "Why Familiar Things Grow on Us",
        "paragraphs": [
            "People tend to assume that they like a song, a face, or a brand because of its qualities. Yet "
            "simple repetition also plays a part. In the 1960s, the psychologist Robert Zajonc showed volunteers "
            "items that meant nothing to them, including invented words and Chinese characters that they could "
            "not read. Some items appeared once, others many times. Afterward, the volunteers rated the items "
            "they had seen most often most favorably, although the items themselves had not changed. Zajonc "
            "named this the mere-exposure effect.",
            "Why should familiarity produce liking? One explanation involves survival. An unknown object might "
            "be dangerous, so caution toward anything new is a sensible first reaction. When repeated encounters "
            "bring no harm, that caution fades and gives way to a sense of ease. Later experiments found the "
            "effect even when images were flashed too briefly to be consciously noticed, which suggests that it "
            "does not depend on deliberate thought.",
            "The effect has limits, however. It is strongest for things that arouse little feeling at first. If "
            "people dislike something from the start, seeing it again may only deepen the dislike. Too much "
            "repetition, moreover, eventually breeds boredom. Advertisers must therefore strike a balance: a "
            "product should appear often enough to seem familiar, but not so often that the audience grows tired "
            "of it.",
        ],
        "questions": [
            q("Why did Zajonc most likely choose items that meant nothing to the volunteers?",
              "To make the rating task hard enough to hold their interest",
              "To rule out earlier experience as a source of their preferences",
              "To find out how quickly adults can learn a foreign script",
              "To show that people distrust whatever they are unable to read",
              "B", "inference",
              "With 'items that meant nothing to them', nobody could prefer an item because of what it meant or "
              "of an earlier meeting with it. The only thing that differed was how often each was shown: 'Some "
              "items appeared once, others many times', while 'the items themselves had not changed'."),
            q("Why does the author mention images that were flashed too briefly to be noticed?",
              "To indicate that the liking arises without any reasoning",
              "To explain why unknown objects are first treated with caution",
              "To suggest that the earliest experiments were unreliable",
              "To show that brief exposure works better than long exposure",
              "A", "purpose",
              "The sentence ends 'which suggests that it does not depend on deliberate thought': people came to "
              "prefer images they did not even know they had seen."),
            q('The word "sensible" in the passage is closest in meaning to',
              "reasonable", "sensitive", "predictable", "temporary",
              "A", "vocabulary",
              "Sensible means showing good judgment. Because 'an unknown object might be dangerous', being careful "
              "with new things is a reasonable way to react."),
            q("According to the passage, what may happen when people repeatedly see something that they "
              "disliked at first?",
              "Their caution gives way to a feeling of ease.",
              "They grow bored and stop paying attention to it.",
              "They come to feel nothing at all about it.",
              "Their negative reaction becomes stronger.",
              "D", "factual",
              "'If people dislike something from the start, seeing it again may only deepen the dislike.' Ease "
              "follows repeated harmless meetings with something new, and boredom comes from 'too much "
              "repetition' of anything."),
            q("How does paragraph 3 relate to paragraphs 1 and 2?",
              "It gives a second explanation for the effect that they describe.",
              "It reports later experiments that contradict their findings.",
              "It shows how advertisers were the first to discover the effect.",
              "It names conditions in which the effect weakens or reverses.",
              "D", "paragraph_relationship",
              "Paragraph 3 opens 'The effect has limits, however' and gives them: a strong first feeling, an "
              "early dislike that repetition may 'deepen', and 'too much repetition'. Advertisers appear only as "
              "people who must respect those limits."),
        ],
    },
]

READING_LOWER = [
    {
        "type": "complete_words",
        "subject": "Earth science",
        "text": (
            "A tsunami is a series of very large ocean waves. "
            "Most tsunamis fo[rm] when a[n] earthquake mo[ves] the oc[ean] floor a[nd] lifts t[he] water above it. "
            "The wa[ves] then tra[vel] across op[en] sea a[s] fast as a jet plane. "
            "In deep water they are low and hard to see. "
            "Near the coast, however, they slow down and rise into walls of water that can flood the land."
        ),
    },
    {
        "type": "daily_life",
        "format": "advertisement",
        "heading": "Read an advertisement.",
        "text": """
COMB & CO. HAIR SALON
Now open at 27 Fenner Street, next to the post office

Haircut: $22
Wash and haircut: $28
Color: from $45

Students with a student card pay $5 less for any haircut on Mondays and Tuesdays.

Open Monday to Saturday, 9 a.m. to 7 p.m.
You do not need an appointment before noon. For the afternoon, please book by phone: 555-0141.
""".strip(),
        "questions": [
            q("When can students get a lower price?",
              "Every day before noon",
              "From Monday to Saturday",
              "On Mondays and Tuesdays",
              "On Saturdays after 7 p.m.",
              "C", "detail",
              "'Students with a student card pay $5 less for any haircut on Mondays and Tuesdays.' Monday to "
              "Saturday are the opening days, and 'before noon' is when no appointment is needed."),
            q("What should a customer do to get a haircut at 3 p.m.?",
              "Come in without an appointment",
              "Call the salon to book a time",
              "Show a student card at the desk",
              "Ask at the post office next door",
              "B", "detail",
              "'For the afternoon, please book by phone.' Coming in without an appointment is possible only "
              "'before noon'."),
        ],
    },
    {
        "type": "daily_life",
        "format": "instructions",
        "heading": "Read a set of instructions.",
        "text": """
HOW TO PAY FOR PARKING

1. Park your car and look at the number painted on the ground in your space.
2. Press the green button on this machine to start.
3. Type in your space number.
4. Choose how long you want to stay. The price is $2 for each hour. You can pay for up to four hours.
5. Pay with coins or a bank card. This machine does not take paper money, and it does not give change.
6. Take your ticket. You do not need to put it in your car, but keep it until you leave.

Parking is free every day after 6 p.m. and all day on Sundays.

Is this machine not working? Use the machine beside the east gate, or call 555-0172.
""".strip(),
        "questions": [
            q("What number must drivers type into the machine?",
              "The number on their ticket",
              "The number of their bank card",
              "The number of hours they will stay",
              "The number painted in their parking space",
              "D", "detail",
              "Step 3: 'Type in your space number.' The length of the stay is chosen in step 4, and the ticket "
              "comes out only at the end."),
            q("How much does a driver pay to park from 1 p.m. to 4 p.m. on a Saturday?",
              "$2",
              "$6",
              "$8",
              "Nothing",
              "B", "inference",
              "'The price is $2 for each hour', and from 1 p.m. to 4 p.m. is three hours: $6. Parking is free "
              "only 'after 6 p.m. and all day on Sundays'; $8 is the price of four hours."),
            q("What should drivers do with the ticket?",
              "Put it behind the car's front window",
              "Keep it until they drive away",
              "Feed it back into the machine",
              "Show it to a guard at the east gate",
              "B", "detail",
              "Step 6: 'You do not need to put it in your car, but keep it until you leave.' The east gate is "
              "only where a second machine stands."),
        ],
    },
]

READING_UPPER = [
    {
        "type": "complete_words",
        "subject": "Sociology",
        "text": (
            "Socialization is the lifelong process through which individuals learn the values and behavior that "
            "their society expects. "
            "Within fami[lies], children acq[uire] both lang[uage] and man[ners] by imit[ating] their parents. "
            "Later, sch[ools] and pe[ers] either stren[gthen] these les[sons] or chal[lenge] them. "
            "Through these influences, people come to accept most rules of their society as natural rather than "
            "imposed. "
            "Sociologists note that the process never fully ends, since adults must adapt to each new job or community."
        ),
    },
    {
        "type": "academic",
        "subject": "Science studies",
        "title": "Science by the Many",
        "paragraphs": [
            "Research is usually pictured as the work of trained specialists, yet some of its largest data sets "
            "have been assembled by amateurs. In citizen science, members of the public collect or analyze "
            "information for professional researchers. The practice is older than the label: since 1900, "
            "volunteers across North America have counted birds each winter in a survey that now spans more than "
            "a century. No team of salaried ornithologists could have watched so many places for so long.",
            "Digital tools have enlarged the role of volunteers. When astronomers were confronted with images of "
            "roughly a million galaxies, far too many for experts to sort by shape, they posted them online and "
            "invited the public to help. Within a year, well over a hundred thousand people had taken part, and "
            "one of them, a Dutch schoolteacher, spotted a strange glowing cloud that no professional had "
            "noticed.",
            "Such projects invite an obvious objection: can untrained observers be trusted? Organizers answer it "
            "chiefly through redundancy. Each galaxy image was classified by many people independently, so an "
            "individual's slip was outvoted. A subtler weakness is harder to remedy. Volunteers record what is "
            "near them and what interests them, so cities, weekends and attractive species are overrepresented, "
            "while remote regions remain thinly covered. Researchers must correct for these gaps statistically; "
            "sheer numbers do not remove them.",
        ],
        "questions": [
            q("Why does the author state that no team of salaried ornithologists could have watched so many "
              "places for so long?",
              "To suggest that professional scientists are too few and poorly paid",
              "To argue that amateurs identify birds more accurately than experts",
              "To show that volunteers make possible a scale that paid staff cannot",
              "To explain why the bird survey has been confined to North America",
              "C", "purpose",
              "The sentence follows the example of a winter bird count kept up 'since 1900' by 'volunteers across "
              "North America'. Its point is reach in space and time ('so many places for so long'), not accuracy "
              "or pay."),
            q("According to the passage, why did astronomers turn to the public?",
              "The images outnumbered what specialists could process.",
              "They hoped that amateurs would discover unknown objects.",
              "They lacked the money to store the images themselves.",
              "Experts could not agree on how to sort the galaxies.",
              "A", "factual",
              "The images of 'roughly a million galaxies' were 'far too many for experts to sort by shape'. The "
              "schoolteacher's discovery was a bonus that came afterward, not the reason for the invitation."),
            q('The word "redundancy" in the passage is closest in meaning to',
              "instruction", "supervision", "duplication", "simplification",
              "C", "vocabulary",
              "Redundancy here is doing the same job more than once on purpose. The next sentence explains it: "
              "'Each galaxy image was classified by many people independently, so an individual's slip was "
              "outvoted.'"),
            q("Which problem would the author consider LEAST likely to be solved by recruiting more volunteers?",
              "A volunteer who gives one galaxy the wrong label",
              "A survey that needs observers in thousands of places",
              "A collection of images too large for experts to sort",
              "A lack of data from places with few people",
              "D", "inference",
              "Volunteers 'record what is near them', so 'remote regions remain thinly covered', and 'sheer "
              "numbers do not remove' these gaps. A single mistake is 'outvoted' by other volunteers, and watching "
              "'so many places' and sorting huge image sets are exactly what more volunteers make possible."),
            q("Which statement best expresses the main idea of the passage?",
              "Volunteers now make most of the discoveries in astronomy and biology.",
              "Citizen science began with digital tools and has replaced fieldwork.",
              "Data gathered by untrained observers are too unreliable for research.",
              "Volunteers extend what science can do, but their data need some care.",
              "D", "main_idea",
              "Paragraphs 1 and 2 show what volunteers add (a century of bird counts, a million galaxies "
              "sorted); paragraph 3 turns to the objection 'can untrained observers be trusted?' and to gaps "
              "that researchers 'must correct for'."),
        ],
    },
]

# ===============================================================================================================
# LISTENING
# ===============================================================================================================
LISTENING_ROUTER = [
    lcr("F-US", "How long is the wait for a table?",
        "It's a table for four, please.",
        "About twenty minutes, I'd say.",
        "Yes, I waited tables last summer.",
        "It's about two meters long.",
        "B", "The speaker asks a restaurant host how long she will have to wait. Only the key gives a waiting time. "
             "'A table for four' answers 'How many?', 'two meters long' takes 'how long' as a question about size, "
             "and 'I waited tables' reuses two words of the prompt with another meaning."),
    lcr("M-UK", "Why don't we split the cost of the textbook and share it?",
        "Because the bookstore had sold out.",
        "I split it into three sections last night.",
        "You're right, it costs less than I expected.",
        "Good idea. It's too expensive for one person.",
        "D", "'Why don't we...?' is a suggestion, not a request for a reason. The key accepts it. 'Because...' "
             "answers a real 'why', 'I split it into three sections' reuses 'split', and 'it costs less than I "
             "expected' responds to a remark about the price that was not made."),
    lcr("F-AU", "Would you happen to know where the nearest cash machine is?",
        "I usually take out fifty dollars at a time.",
        "It closes at five, as far as I know.",
        "No, it happened near the bank yesterday.",
        "There's one just inside the student union.",
        "D", "A polite 'where' question needs a place. The key gives one. 'Fifty dollars at a time' answers 'How "
             "much?', 'It closes at five' answers 'When?', and 'it happened' only repeats a word of the prompt."),
    lcr("M-US", "I haven't seen you at the gym lately.",
        "It's right next to the swimming pool.",
        "I've been buried in lab work all month.",
        "Yes, I saw you there on Monday morning.",
        "No, I haven't seen the new gym yet.",
        "B", "The remark invites an explanation for an absence, and the key gives one. 'Next to the swimming "
             "pool' answers 'Where is it?', 'I saw you there' reverses who has not been seen, and 'I haven't seen "
             "the new gym' is about the building, not about the speaker."),
    lcr("F-UK", "Shall I take the window seat, or would you like it?",
        "You have it. I prefer the aisle.",
        "Could you close it? There's a draft.",
        "I've already taken the test, thanks.",
        "Two seats together, if you have them.",
        "A", "The speaker offers a choice between two seats, so the reply must say who sits where. The key does. "
             "'Could you close it?' is about a window, not a seat, 'taken the test' reuses 'take', and 'Two seats "
             "together' is said to a ticket seller."),
    lcr("M-AU", "That was quite a storm last night, wasn't it?",
        "Yes, the store stays open until nine.",
        "It's supposed to arrive around midnight.",
        "I know. The thunder kept me up for hours.",
        "No, I'd rather stay in if it rains.",
        "C", "The tag question invites agreement about a storm that is over. The key agrees and adds a detail. "
             "'It's supposed to arrive' treats the storm as still to come, 'I'd rather stay in' answers an "
             "invitation, and 'store' only sounds like 'storm'."),
    lcr("F-US", "When do you expect to hear back about the internship?",
        "I heard about it from my roommate.",
        "By the end of next week, with luck.",
        "It's with a design firm downtown.",
        "I sent in my application on Monday.",
        "B", "'When do you expect to hear back' needs a future time. The key gives one. 'From my roommate' "
             "answers 'How did you hear of it?', 'a design firm downtown' answers 'Where?', and 'on Monday' is "
             "when the application was sent, not when the answer will come."),
    lcr("M-UK", "I'm thinking of getting a bike instead of renewing my bus pass.",
        "The pass office is closed on weekends.",
        "Thanks, but I already have a bus pass.",
        "So how long have you been cycling to class?",
        "You'd save money in the long run.",
        "D", "The speaker is weighing a decision, and the key comments on it. 'Thanks, but...' turns down an offer "
             "that was not made, 'how long have you been cycling' assumes the bike has already been bought, and "
             "the office hours do not respond to the plan."),
    lcr("F-AU", "Could you remind me to call the plumber after lunch?",
        "He called twice while you were out.",
        "I had a sandwich at my desk, thanks.",
        "Sure. I'll set an alarm on my phone.",
        "Yes, you reminded me about it yesterday.",
        "C", "A request for a reminder is accepted in the key. 'He called twice' reports something else, 'I had a "
             "sandwich' answers a question about lunch, and 'you reminded me' reverses who is to remind whom."),
    lcr("M-US", "Don't you find these seminar readings a bit over the top?",
        "No, I found them on the bottom shelf.",
        "Yes, they were handed out on Monday.",
        "Honestly, eighty pages a week is too much.",
        "I haven't found a seminar that fits yet.",
        "C", "'Over the top' means excessive. The key agrees that the amount of reading is too great. 'On the bottom "
             "shelf' takes 'top' literally, 'handed out on Monday' answers 'Have you got the readings?', and the "
             "last reply is about choosing a seminar."),
    lcr("F-UK", "What happened to your phone screen?",
        "I dropped it on the stairs yesterday.",
        "It's the newest model, I believe.",
        "I'll be screening my calls all afternoon.",
        "About six inches from corner to corner.",
        "A", "The speaker has noticed damage and asks for its cause. Only the key explains it. 'The newest model' "
             "answers 'Which phone is it?', 'six inches' answers 'How big is it?', and 'screening my calls' "
             "reuses 'screen' with another meaning."),
    lcr("M-AU", "You wouldn't mind if I skipped the meeting and sent my notes instead, would you?",
        "Not at all, as long as they're detailed.",
        "Yes, I sent my notes to everyone this morning.",
        "No, I didn't mind the meeting running late.",
        "Thanks, I'd love a copy of the meeting notes.",
        "A", "The speaker asks permission to miss a meeting. 'Not at all' gives it, with a condition. 'I sent my "
             "notes' reverses who sends them, 'I didn't mind the meeting running late' is about a meeting that is "
             "over, and 'Thanks, I'd love a copy' treats the request as an offer."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between a student and a technician at a campus computer help desk.",
        "voices": {"Woman": "F-US", "Man": "M-UK"},
        "script": [
            ("Woman", "Hi. My laptop won't connect to the campus network. It worked fine at home this morning."),
            ("Man", "OK. Have you used it on campus before, or is it new?"),
            ("Woman", "It's new. I bought it over the break."),
            ("Man", "Ah, that's probably it. Every device has to be registered before the network lets it on. "
                    "Did you do that on the help desk website?"),
            ("Woman", "No, I didn't know I had to. Can you register it for me now?"),
            ("Man", "I can't, I'm afraid. You have to sign in with your own student password. But it only takes "
                    "two minutes. Use one of the computers over there."),
            ("Woman", "And then it'll connect right away?"),
            ("Man", "Give it about ten minutes. If it still doesn't work after that, bring it back, and I'll "
                    "look at the settings."),
        ],
        "questions": [
            q("Why does the man ask whether the woman has used the laptop on campus before?",
              "To learn whether she still remembers her password",
              "To check that she is a student at this university",
              "To find out how long the network has been failing",
              "To test his guess about the cause of the problem",
              "D", "function",
              "When she answers that the laptop is new, he says, 'Ah, that's probably it. Every device has to be "
              "registered before the network lets it on.' His question was a way of checking for a device the "
              "network does not yet know."),
            q("What will the woman probably do next?",
              "Leave her laptop with the man for ten minutes",
              "Take the laptop home and try the network there",
              "Sign in on one of the help desk's computers",
              "Ask the man to change the laptop's settings",
              "C", "prediction",
              "She has to register the laptop herself: 'You have to sign in with your own student password... Use "
              "one of the computers over there.' The settings come up only 'if it still doesn't work after "
              "that'."),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation between two friends.",
        "voices": {"Man": "M-AU", "Woman": "F-UK"},
        "script": [
            ("Man", "So, are we still on for the hike on Saturday? I was thinking of the Granite Ridge trail."),
            ("Woman", "Isn't that the really steep one? Last time, my knees hurt for days."),
            ("Man", "It's steep, but the view from the top is amazing."),
            ("Woman", "Hmm. What about the lake loop? It's longer, but it's flat almost the whole way."),
            ("Man", "Longer? How long are we talking?"),
            ("Woman", "About fourteen kilometers. If we set off by eight, we'd be back at the car by one."),
            ("Man", "All right, the lake it is. But the forecast says rain after lunch, so let's not start late."),
            ("Woman", "Fine by me. I'll bring sandwiches if you bring the map."),
            ("Man", "Deal."),
        ],
        "questions": [
            q("Why does the woman suggest the lake loop?",
              "It would be easier on her knees.",
              "It is shorter than the ridge trail.",
              "It has a better view than the ridge.",
              "It is less likely to get any rain.",
              "A", "inference",
              "The ridge trail is 'the really steep one', and 'last time, my knees hurt for days'. The lake loop "
              "is 'longer, but it's flat almost the whole way'. The view belongs to the ridge, and the rain is "
              "the man's concern."),
            q("What does the man imply when he says, \"let's not start late\"?",
              "They should finish before the weather changes.",
              "The woman kept him waiting on their last hike.",
              "The lake loop will take longer than she thinks.",
              "The trail is closed to walkers in the afternoon.",
              "A", "inference",
              "'The forecast says rain after lunch, so let's not start late.' Setting off by eight gets them back "
              "'by one', before the rain."),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation between a student and a professor.",
        "voices": {"Woman": "F-AU", "Man": "M-US"},
        "script": [
            ("Woman", "Professor Bellamy, do you have a minute? It's about my research paper. My topic is the "
                      "history of public transportation."),
            ("Man", "All of it? In ten pages?"),
            ("Woman", "Well, that's the problem. I've got forty sources already, and I don't know where to "
                      "begin."),
            ("Man", "Then pick one city and one period. What caught your interest while you were reading?"),
            ("Woman", "Honestly? The streetcars. Lots of cities tore out their tracks in the nineteen fifties, "
                      "and now some are building them again."),
            ("Man", "There's your paper. Ask why one city removed them, and what changed its mind."),
            ("Woman", "So I should drop the sections on subways and buses?"),
            ("Man", "Save them for another paper. A narrow question answered well beats a broad one answered "
                    "badly."),
        ],
        "questions": [
            q("What does the professor mean when he asks, \"In ten pages?\"",
              "He doubts that she has collected enough sources.",
              "He thinks her topic is too broad for ten pages.",
              "He wants her to ask for a longer paper.",
              "He has forgotten how long the paper should be.",
              "B", "function",
              "Her topic is the whole 'history of public transportation'. His two short questions set that against "
              "the length of the paper, and his advice follows: 'pick one city and one period'."),
            q("What will the woman's paper most likely examine?",
              "How subways and buses took the place of streetcars",
              "What forty sources say about transportation in cities",
              "Why one city gave up its streetcars and later reversed course",
              "How several cities rebuilt their tracks in the nineteen fifties",
              "C", "inference",
              "'There's your paper. Ask why one city removed them, and what changed its mind.' The subways and "
              "buses are to be saved 'for another paper', and the fifties are when tracks were torn out, not "
              "rebuilt."),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation in a florist's shop.",
        "voices": {"Man": "M-US", "Woman": "F-UK"},
        "script": [
            ("Man", "Hello. I'd like to order a bouquet for my sister. She graduates next Friday."),
            ("Woman", "Congratulations to her! Do you have something in mind?"),
            ("Man", "She loves sunflowers. Could you do a big bunch of those?"),
            ("Woman", "I could, but they're out of season, so they'd be pricey and rather small. For the same "
                      "money, I could mix yellow roses and daisies. It'd look just as bright."),
            ("Man", "Hmm. As long as it's yellow, she'll be happy. Let's do that."),
            ("Woman", "Lovely. Shall we deliver it, or will you pick it up?"),
            ("Man", "The ceremony's at ten, so I'll come by at nine."),
            ("Woman", "We don't open until nine thirty on Fridays. Why don't you collect it on Thursday evening? "
                      "It'll keep overnight in water."),
            ("Man", "That works. Thursday it is."),
        ],
        "questions": [
            q("Why does the woman recommend roses and daisies?",
              "They keep longer in water than sunflowers do.",
              "They are the flowers the man's sister likes best.",
              "They would cost the man less than sunflowers.",
              "They are a better buy than sunflowers at this time of year.",
              "D", "inference",
              "Sunflowers are 'out of season, so they'd be pricey and rather small', while 'for the same money' "
              "the mixed bouquet would 'look just as bright'. The price is the same, not lower, and it is "
              "sunflowers that the sister loves."),
            q("Why does the man agree to collect the bouquet on Thursday?",
              "The shop does not deliver on Fridays.",
              "The shop opens too late for him on Friday.",
              "The ceremony has been moved to Thursday.",
              "The flowers need a night in water to open.",
              "B", "inference",
              "He planned to come 'at nine' because 'the ceremony's at ten', but 'we don't open until nine thirty "
              "on Fridays', which leaves him too little time. Delivery was offered, and the water is only how the "
              "bouquet will 'keep overnight'."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement on a university campus.",
        "voice": "M-AU",
        "script": (
            "Good morning, everyone. This Thursday, the Recycling Office is holding a collection day for old "
            "electronics. Bring your broken phones, old laptops, and spare cables to the tent outside the student "
            "union between ten and four. We can't accept anything with a cracked or swollen battery, so please "
            "take those to the city recycling center instead. Before you hand over a phone or a laptop, remember "
            "to erase your personal files, because we won't do that for you. Everything we collect will be "
            "repaired and donated where possible, and the rest will be recycled."
        ),
        "questions": [
            q("What is the main purpose of the announcement?",
              "To explain how broken phones and laptops are repaired",
              "To ask people to hand in electronics they no longer use",
              "To announce a sale of repaired electronics on campus",
              "To warn students that old batteries can be dangerous",
              "B", "purpose",
              "The office 'is holding a collection day for old electronics' and tells people what to bring, where "
              "and when. Repairs and batteries are details, and nothing is being sold."),
            q("According to the speaker, what must owners do themselves?",
              "Find out whether a device can still be repaired",
              "Carry their old cables to the recycling center",
              "Take the battery out of each phone or laptop",
              "Remove their private data from a device",
              "D", "detail",
              "'Remember to erase your personal files, because we won't do that for you.' Only items with a "
              "damaged battery go to the city recycling center, and the office decides what is repaired."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement in a history class.",
        "voice": "F-UK",
        "script": (
            "Before we finish, a word about next Tuesday. We won't meet here. Instead, we're going to the "
            "university archive, on the lower level of the Marsden Library, to look at letters from the eighteen "
            "hundreds. Please be there by ten past two. We begin at a quarter past, and the archivist will lock the reading "
            "room door once we start. You can't bring pens, food, or drinks inside, only pencils and a laptop. Bags go in "
            "the lockers by the entrance. And do come with a question in mind about your own project, since "
            "you'll each have twenty minutes with the documents."
        ),
        "questions": [
            q("What is the professor mainly doing?",
              "Preparing students for a class to be held elsewhere",
              "Explaining how old letters are stored in an archive",
              "Asking students to choose a project about the archive",
              "Announcing that next Tuesday's class has been canceled",
              "A", "main_idea",
              "'We won't meet here. Instead, we're going to the university archive', followed by the time, the "
              "rules of the reading room and what to prepare. The class is moved, not canceled."),
            q("What can be inferred about a student who arrives at half past two?",
              "The student will probably be unable to join the class.",
              "The student will have less time with the documents.",
              "The student will have to leave a bag with the archivist.",
              "The student will be allowed to bring in only a pencil.",
              "A", "inference",
              "'We begin at a quarter past, and the archivist will lock the reading room door once we start.' By "
              "half past two the door is locked, so the question of time with the documents does not arise."),
        ],
    },
    {
        "type": "talk",
        "subject": "Biology",
        "voice": "M-US",
        "script": (
            "Let's start with a question that sounds easy. Why are flamingos pink? Here's a clue. They don't "
            "start out that way. A flamingo chick is covered in gray down, and it takes a couple of years to "
            "turn pink. So the color isn't simply built in. It comes from food. Flamingos feed on tiny algae, "
            "and on small shrimp that eat those algae, and both are full of pigments called carotenoids. That's "
            "the same family of pigments that makes carrots orange. The bird's body breaks these pigments down "
            "and stores them in its growing feathers, and in its skin and legs as well. Now, how do we know it's "
            "the diet? Well, zookeepers found out the hard way. In the early days, their flamingos slowly faded to a "
            "pale, washed-out white, because the food they were given had no carotenoids in it. Today, keepers "
            "add the pigments to the feed, and the birds stay bright. But here's what I really want you to "
            "notice. For a flamingo, color is information. A deep pink bird is showing that it's good at finding "
            "food, and studies suggest that brighter birds have an easier time attracting a mate. And raising a "
            "chick has a price. Parents feed their young a rich liquid that their own bodies produce, and their "
            "pigments go into it. By the end of the season, many parents have turned noticeably paler."
        ),
        "questions": [
            q("What is the talk mainly about?",
              "How zoos learned to keep flamingos alive and healthy",
              "Why flamingo chicks need different food from adults",
              "How carotenoids give color to many kinds of food",
              "Where flamingos' color comes from and what it shows",
              "D", "main_idea",
              "The professor asks 'Why are flamingos pink?', answers 'It comes from food', and then adds that "
              "'for a flamingo, color is information'. Zoos and chicks are evidence along the way."),
            q("Why does the professor mention that flamingo chicks are gray?",
              "To show that flamingos are not born with their color",
              "To explain how chicks stay hidden from other animals",
              "To describe how keepers tell young birds from old ones",
              "To suggest that chicks are unable to digest algae",
              "A", "function",
              "'They don't start out that way. A flamingo chick is covered in gray down... So the color isn't "
              "simply built in.' The gray chick is his clue that the color is acquired."),
            q("According to the professor, why did flamingos in early zoos lose their color?",
              "They were kept indoors, away from sunlight.",
              "They were too old to grow new feathers.",
              "They were too young to have turned pink yet.",
              "Their feed lacked what their wild diet supplies.",
              "D", "detail",
              "They 'faded to a pale, washed-out white, because the food they were given had no carotenoids in "
              "it', the pigments that wild birds get from algae and shrimp."),
            q("What does the professor imply about parent flamingos?",
              "They choose mates that are paler than they are.",
              "Feeding a chick drains some of their own color.",
              "They teach their chicks which algae to eat.",
              "They turn gray again when the chick has grown.",
              "B", "inference",
              "'Raising a chick has a price.' The liquid they feed their young takes 'their pigments', and 'by the "
              "end of the season, many parents have turned noticeably paler'. Paler is not gray, and brighter "
              "birds, not paler ones, attract mates more easily."),
        ],
    },
    {
        "type": "talk",
        "subject": "Physics",
        "voice": "F-AU",
        "script": (
            "OK, picture yourself on a long flight. The engines are roaring. You put on a pair of noise-canceling "
            "headphones, press a button, and the roar almost disappears. How? You might think the headphones "
            "simply block the sound, like earplugs. They do a little of that. But the clever part is that they "
            "add sound. Stay with me. Sound is a wave of pressure in the air, with high points and low points, a "
            "bit like ripples on a pond. Now, inside each ear cup there's a tiny microphone that listens to the "
            "noise around you. A chip then produces a second wave that's the exact mirror image of the first. "
            "Where the noise has a high point, the new wave has a low point. Play the two together, and they "
            "cancel each other out. Physicists call this destructive interference. So, does it work on "
            "everything? No. It works best on steady, low sounds, like an engine or an air conditioner, because "
            "the chip can predict what's coming next. So it's no accident that the first headsets like this were "
            "made for pilots. A sudden sound, say a dropped plate or someone calling your name, changes too fast, "
            "and a good part of it gets through. That's why the padding matters. The soft cushions take care of "
            "some of the sharp sounds that the electronics miss."
        ),
        "questions": [
            q("What is the talk mainly about?",
              "Why aircraft engines produce such a steady noise",
              "How earplugs and headphones differ in comfort",
              "How a microphone turns sound into electric signals",
              "How a device removes noise by making more sound",
              "D", "main_idea",
              "The professor asks how the headphones make the roar disappear and explains that 'the clever part "
              "is that they add sound': a mirror-image wave that cancels the noise."),
            q("Why does the professor say, \"Stay with me\"?",
              "She thinks that the class has stopped listening.",
              "She is about to repeat a point from last week.",
              "She wants to stress that earplugs work the same way.",
              "She knows that what she has just said sounds odd.",
              "D", "function",
              "She has just claimed that headphones which remove noise 'add sound'. That sounds like a "
              "contradiction, so she asks the class to follow her while she explains it."),
            q("Which sound would the electronics in these headphones probably reduce most effectively?",
              "The hum of a refrigerator",
              "A heavy door slamming shut",
              "A sudden burst of laughter",
              "A phone starting to ring",
              "A", "inference",
              "'It works best on steady, low sounds, like an engine or an air conditioner, because the chip can "
              "predict what's coming next.' A refrigerator's hum is steady and low; the other three are sudden, "
              "like 'a dropped plate or someone calling your name'."),
            q("What does the professor imply by calling it \"no accident\" that the first headsets like this "
              "were made for pilots?",
              "Pilots were the only people who could afford them.",
              "Pilots need to hear sudden warnings more clearly.",
              "Pilots work in the kind of noise it handles best.",
              "Pilots had complained that earplugs were uncomfortable.",
              "C", "inference",
              "The method 'works best on steady, low sounds, like an engine', and a pilot sits in engine noise "
              "for hours. Sudden sounds are what the electronics handle worst."),
        ],
    },
]

LISTENING_LOWER = [
    lcr("M-UK", "What time does your shift start tomorrow?",
        "It was very busy today.",
        "At the supermarket on King Street.",
        "At seven in the morning.",
        "For about eight hours.",
        "C", "'What time' needs a time of day. 'At the supermarket' gives a place, and 'for about eight hours' says "
             "how long the shift is."),
    lcr("F-US", "Could you close the window, please?",
        "Yes, the shop is close.",
        "No, I left my coat at home.",
        "I'd like a window seat, please.",
        "Sure, I'll do it now.",
        "D", "The speaker asks someone to close the window, and the key agrees to do it. 'The shop is close' uses "
             "'close' with a different meaning."),
    lcr("M-AU", "Have you been to this museum before?",
        "No, it's my first time.",
        "Yes, I am going tomorrow.",
        "It opens at six every day.",
        "I go there by bus.",
        "A", "'Have you been... before?' asks about past visits. The key answers it. 'I am going tomorrow' is about "
             "the future, and 'it opens at six' answers 'When?'"),
    lcr("F-UK", "Where can I find the manager?",
        "She is very friendly.",
        "In the office by the entrance.",
        "She started here in March.",
        "Yes, I can manage, thanks.",
        "B", "'Where' needs a place. 'She is very friendly' describes the manager, and 'I can manage' only sounds "
             "like 'manager'."),
    lcr("M-US", "I think I've lost my train ticket.",
        "The train leaves at ten.",
        "Oh no. Check your pockets.",
        "Yes, two tickets, please.",
        "I bought it at the station.",
        "B", "The speaker has a problem, and the key shows sympathy and suggests where to look. 'Two tickets, "
             "please' is said to a ticket seller."),
    lcr("F-AU", "Do you need a bag for these?",
        "No, thanks, I'm fine.",
        "Yes, these are my bags.",
        "I need them by Friday.",
        "They cost ten dollars.",
        "A", "A shop assistant offers a bag. The key refuses politely. 'These are my bags' "
             "answers 'Whose bags are these?'"),
    lcr("M-UK", "How often do you have to renew your library card?",
        "Once every two years.",
        "For three weeks.",
        "At the front desk.",
        "I renewed it in May.",
        "A", "'How often' needs a number of times. 'For three weeks' says how long, 'at the front desk' says where, "
             "and 'in May' says when it was done once."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between two coworkers.",
        "voices": {"Woman": "F-AU", "Man": "M-US"},
        "script": [
            ("Woman", "It's almost twelve. Are you hungry, Pavel?"),
            ("Man", "Very. Where do you want to eat? The pizza place?"),
            ("Woman", "We went there yesterday. And it's always so crowded at noon."),
            ("Man", "True. What about the new taco shop on the corner?"),
            ("Woman", "I'd like to try it, but it's raining, and I didn't bring an umbrella."),
            ("Man", "Then let's just eat in the staff kitchen. I have some rice at my desk."),
            ("Woman", "I don't have any food with me. Wait, the café downstairs sells soup. I can buy some and "
                      "bring it up."),
            ("Man", "Good. I'll warm up my rice and find us a table."),
        ],
        "questions": [
            q("Why don't the speakers go to the new taco shop?",
              "It is too crowded at noon.",
              "They ate there yesterday.",
              "It is raining.",
              "It is not open yet.",
              "C", "detail",
              "'I'd like to try it, but it's raining, and I didn't bring an umbrella.' The crowds and yesterday's "
              "lunch are her reasons against the pizza place."),
            q("What will the woman do next?",
              "Warm up some rice",
              "Look for a table in the kitchen",
              "Go home for her umbrella",
              "Buy soup in the café",
              "D", "prediction",
              "'The café downstairs sells soup. I can buy some and bring it up.' The rice and the table are the "
              "man's jobs."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement in an apartment building.",
        "voice": "M-UK",
        "script": (
            "Good afternoon, residents. This is the building manager. Tomorrow morning, we will test the fire "
            "alarms on every floor. The test starts at ten o'clock and takes about fifteen minutes. The alarm "
            "will be very loud, but please don't worry. You do not need to leave your apartment or call anyone. "
            "The elevators will work as usual. If the alarm in your apartment does not ring during the test, "
            "please tell me at the front office. Thank you."
        ),
        "questions": [
            q("What is the announcement mainly about?",
              "A fire on one of the floors",
              "A problem with the elevators",
              "A test of the fire alarms",
              "A new building manager",
              "C", "main_idea",
              "'Tomorrow morning, we will test the fire alarms on every floor.' There is no fire, and the "
              "elevators 'will work as usual'."),
            q("When should a resident go to the front office?",
              "If the alarm is too loud",
              "If their alarm stays silent",
              "If the test takes too long",
              "If an elevator stops working",
              "B", "detail",
              "'If the alarm in your apartment does not ring during the test, please tell me at the front "
              "office.'"),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement in a bakery.",
        "voice": "F-US",
        "script": (
            "Hello, customers, and thank you for visiting Golden Crust Bakery. We close in one hour, at seven "
            "o'clock. From now until closing time, all bread and cakes made today are thirty percent cheaper. "
            "Just look for the yellow stickers. Sandwiches and drinks are not part of this offer. We bake "
            "everything fresh each morning, so we never sell today's bread tomorrow. So take home something "
            "nice, and have a good evening."
        ),
        "questions": [
            q("Which things are cheaper now?",
              "Sandwiches and drinks",
              "Everything in the shop",
              "Bread made yesterday",
              "Bread and cakes made today",
              "D", "detail",
              "'All bread and cakes made today are thirty percent cheaper.' 'Sandwiches and drinks are not part "
              "of this offer.'"),
            q("Why does the bakery lower its prices in the evening?",
              "It does not sell day-old bread.",
              "It wants to sell more sandwiches.",
              "It has too many yellow stickers.",
              "It is closing for a week.",
              "A", "inference",
              "'We bake everything fresh each morning, so we never sell today's bread tomorrow.' Bread that is "
              "not sold tonight cannot be sold at all, so it is cheaper in the last hour."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement at a community center.",
        "voice": "M-AU",
        "script": (
            "Good evening, and welcome to Rowley Community Center. I have some news for anyone who likes making "
            "things. Next month, we are starting a pottery class for adults. It meets every Wednesday evening "
            "from six thirty to eight thirty, in the art room on the first floor. The class is for beginners, so "
            "you don't need any experience. The price is ninety dollars for six weeks. The clay and "
            "the tools are included. Please wear old clothes, because you will get dirty. To join, fill in the form "
            "on our website before the end of this month."
        ),
        "questions": [
            q("Who is the new class for?",
              "Children who like art",
              "People who have made pots before",
              "Artists who live near the center",
              "Adults who are new to pottery",
              "D", "detail",
              "It is 'a pottery class for adults', and 'the class is for beginners, so you don't need any "
              "experience'."),
            q("What is included in the price?",
              "Old clothes to work in",
              "Eight weeks of classes",
              "The clay and the tools",
              "A form for the website",
              "C", "detail",
              "'The price is ninety dollars for six weeks. The clay and the tools are included.' Students "
              "wear their own old clothes."),
        ],
    },
]

LISTENING_UPPER = [
    lcr("F-AU", "I take it the landlord hasn't budged on the rent increase.",
        "Great, so we'll pay the old rate for another year.",
        "Yes, I took it over to his office this morning.",
        "Not an inch. We may need to find a cheaper place.",
        "No, he moved out of the building back in March.",
        "C", "'Hasn't budged' means has refused to change his position, and 'I take it' means 'I assume'. The key "
             "confirms it and draws the consequence. 'Great...' takes the news to mean the rent will stay the "
             "same, 'I took it over' reads 'take it' literally, and 'he moved out' gives 'budge' its physical "
             "sense."),
    lcr("M-US", "Had I known the workshop was this basic, I'd have stayed at my desk.",
        "Then it's lucky you decided to skip it.",
        "Yes, the basics were exactly what I needed, too.",
        "Same here. I haven't learned a thing so far.",
        "I know. Standing at a desk all day wears me out.",
        "C", "The speaker did attend and regrets it, because the workshop is too simple. The key shares the "
             "complaint. 'Lucky you decided to skip it' assumes he stayed away, 'exactly what I needed, "
             "too' hears praise where there is none, and the last reply is about desks."),
    lcr("F-UK", "It wouldn't hurt to run the numbers again before we submit, would it?",
        "No, it stopped hurting after a day or two.",
        "The numbers ran from one to a hundred.",
        "Right, so there's no need to check them twice.",
        "Fair point. Better safe than sorry.",
        "D", "'It wouldn't hurt to...' is a mild suggestion to check the figures once more, and the key agrees. "
             "'It stopped hurting' takes 'hurt' literally, 'there's no need to check them twice' draws the "
             "opposite conclusion, and 'the numbers ran' reuses two words of the prompt."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between a student and a tutor at a writing center.",
        "voices": {"Man": "M-AU", "Woman": "F-US"},
        "script": [
            ("Man", "So, I mostly need you to check my commas. I think the argument itself is pretty solid."),
            ("Woman", "Happy to look at the commas. Before I do, can you tell me in one sentence what the paper "
                      "claims?"),
            ("Man", "Sure. Remote work is changing how cities are organized."),
            ("Woman", "Changing them how?"),
            ("Man", "Well, in lots of ways. Office districts, housing, transport. I cover all of that."),
            ("Woman", "You do, and the research is thorough. I counted nine examples. I just kept waiting for "
                      "the paragraph that tells me what they add up to."),
            ("Man", "Isn't that obvious from the examples?"),
            ("Woman", "It might be to you. A reader who hasn't spent a month with your sources may need it "
                      "spelled out."),
            ("Man", "So you're saying the thesis is too vague."),
            ("Woman", "I'm saying your conclusion makes a sharper claim than your introduction does. I'd start "
                      "there."),
        ],
        "questions": [
            q("What does the tutor imply when she says, \"I just kept waiting for the paragraph that tells me "
              "what they add up to\"?",
              "The paper is longer than the assignment allows.",
              "The paper piles up evidence without showing what it proves.",
              "The figures in his nine examples have been miscounted.",
              "The paper would be stronger with a few more examples.",
              "B", "inference",
              "She praises the research ('thorough', 'nine examples') and then says she 'kept waiting' for the "
              "paragraph that says what the examples 'add up to': the body never draws them together. 'Add up to' here means 'amount "
              "to', not arithmetic."),
            q("What does the tutor suggest that the man do?",
              "Remove the weakest of his nine examples from the paper",
              "Correct the punctuation before he does anything else",
              "Spend another month reading through his sources",
              "Rebuild his opening around the claim he ends with",
              "D", "inference",
              "'Your conclusion makes a sharper claim than your introduction does. I'd start there.' She advises "
              "him to begin revising from the clearer claim in his conclusion; the commas were his request, not "
              "her priority."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement from a university library.",
        "voice": "M-UK",
        "script": (
            "A notice for everyone who borrows books from other universities. On the first of March, the library "
            "will switch to a new interlibrary loan system, and the old one will be shut down the same day. "
            "Requests still open in the old system will not be carried over, so anything you haven't received by "
            "the end of February must be requested again. Your loan history won't transfer either. If you need a "
            "record of what you've borrowed, download it before the switch. One improvement: the new system lets "
            "you renew a loan yourself, provided the lending library hasn't asked for the book back."
        ),
        "questions": [
            q("A student placed a request in January and has still not received the book on the first of March. "
              "What can be inferred?",
              "The request will move to the new system by itself.",
              "The book will still arrive through the old system.",
              "The student will have to ask for the book again.",
              "The lending library has asked for the book back.",
              "C", "inference",
              "'Requests still open in the old system will not be carried over, so anything you haven't received "
              "by the end of February must be requested again.'"),
            q("Under what condition can borrowers extend a loan in the new system?",
              "They downloaded their loan history before the switch.",
              "They placed the request after the first of March.",
              "The library that owns the book has not recalled it.",
              "A librarian at their own university approves it.",
              "C", "detail",
              "'The new system lets you renew a loan yourself, provided the lending library hasn't asked for the "
              "book back.' Borrowers renew 'yourself', without a librarian."),
        ],
    },
    {
        "type": "talk",
        "subject": "Behavioral economics",
        "voice": "F-UK",
        "script": (
            "Let me offer you a bet. I toss a coin. Tails, you give me a hundred dollars. Heads, I pay you. How "
            "much would I have to offer before you'd agree to play? A hundred and ten? A hundred and fifty? When "
            "Daniel Kahneman and Amos Tversky put questions like this to people, the typical answer was around "
            "two hundred. Think about that. On paper, anything over a hundred is a good deal, and still most "
            "people walk away. Their conclusion was that a loss simply hurts more than an equal gain pleases, "
            "roughly twice as much. That's loss aversion. And once you see it, you see it everywhere. In one "
            "classic experiment, half the students in a room were handed a coffee mug and asked what they'd sell "
            "it for. The other half were asked what they'd pay for one. The owners wanted about twice what the "
            "buyers offered. Same mug, same room. Companies understand this perfectly well, by the way. Why do "
            "you think so many subscriptions begin with a free month? It isn't generosity. After thirty days, "
            "canceling no longer feels like declining an offer. It feels like losing something that's already "
            "yours. Now, I should add that some researchers think the effect has been oversold, especially when "
            "the stakes are small. I'd keep an open mind on that."
        ),
        "questions": [
            q("What is the talk mainly about?",
              "Why people are poor at working out the odds of a bet",
              "How companies decide what to charge for a subscription",
              "Why owning an object makes people use it more often",
              "Why people weigh a loss more heavily than a gain",
              "D", "main_idea",
              "The bet, the mugs and the free month all illustrate one idea: 'a loss simply hurts more than an "
              "equal gain pleases... That's loss aversion.'"),
            q("Why does the professor say, \"On paper, anything over a hundred is a good deal\"?",
              "To show that she herself would be happy to accept the bet",
              "To stress that the odds alone do not justify such caution",
              "To correct a mistake that was made in the original study",
              "To explain how the stake of a hundred dollars was chosen",
              "B", "function",
              "With an even chance, winning more than a hundred against losing a hundred is favorable, 'and still "
              "most people walk away' unless offered 'around two hundred'. The remark marks the gap between the "
              "arithmetic and what people do."),
            q("According to the professor, why does a free month help companies keep customers?",
              "Customers feel the service is theirs, so ending it seems a loss.",
              "Customers forget the date on which the free period comes to an end.",
              "Customers feel that they should repay the company for its generosity.",
              "Customers decide that the service is worth twice what it costs.",
              "A", "inference",
              "'After thirty days, canceling no longer feels like declining an offer. It feels like losing "
              "something that's already yours.' She rules out generosity ('It isn't generosity')."),
            q("What is the professor's attitude toward the claim that loss aversion has been exaggerated?",
              "She thinks the mug experiment has disproved it.",
              "She accepts it for cases in which large sums are at risk.",
              "She regards it as a question that is not yet settled.",
              "She rejects it as the view of only a few critics.",
              "C", "attitude",
              "'Some researchers think the effect has been oversold, especially when the stakes are small. I'd "
              "keep an open mind on that.' She neither accepts nor dismisses it, and the doubt concerns small "
              "stakes, not large ones."),
        ],
    },
    {
        "type": "talk",
        "subject": "Geography",
        "voice": "M-US",
        "script": (
            "Here's a puzzle from the map. In Washington State, on the western side of the Cascade Range, you "
            "get thick, dripping forests. Cross the mountains, barely two hours by car, and you're standing in "
            "dry, open country where farmers have to irrigate. Same latitude, same ocean nearby. So what's going "
            "on? The answer starts with the wind, which there blows mostly from the west, off the Pacific. That "
            "air is loaded with moisture. When it meets the mountains, it has nowhere to go but up. And as air "
            "rises, it expands and cools. Cool air can't hold as much water vapor, so the vapor condenses into "
            "clouds, and down comes the rain, nearly all of it on the western slopes. By the time the air "
            "crosses the top, it's been wrung out like a sponge. And then there's the second half of the story, "
            "which people tend to forget. The air sinks down the far side, and sinking air is compressed and "
            "warms up. Warm, dry air doesn't just fail to bring rain. It actively pulls moisture out of the "
            "ground. That dry zone is what we call a rain shadow. And you can turn this reasoning around. Show "
            "me a desert sitting right beside a mountain range, and I can usually tell you which way the wind "
            "blows there without looking it up."
        ),
        "questions": [
            q("What is the main purpose of the talk?",
              "To compare farming methods on the two sides of a mountain range",
              "To explain why mountains can leave one side wet and the other dry",
              "To describe how Pacific winds change direction during the year",
              "To show how thick forests increase the rainfall of a region",
              "B", "purpose",
              "The professor sets the 'puzzle' of wet forests and dry country on either side of the Cascades and "
              "explains it step by step, ending with the name 'rain shadow'."),
            q("Why does the professor say that the air has been \"wrung out like a sponge\"?",
              "To convey that it has lost most of its moisture by then",
              "To show that clouds soak up water from the forests below them",
              "To explain why the air becomes heavier as it climbs",
              "To suggest that the far side gets short, violent storms",
              "A", "function",
              "The rain falls 'nearly all of it on the western slopes', so 'by the time the air crosses the top' "
              "it has little water left, like a sponge that has been squeezed."),
            q("According to the professor, what do people tend to overlook?",
              "That air expands and cools as it is pushed upward",
              "That descending air warms and dries the land even more",
              "That the wind there blows mainly off the Pacific",
              "That farmers east of the mountains need irrigation",
              "B", "detail",
              "'The second half of the story, which people tend to forget': 'sinking air is compressed and warms "
              "up', and warm, dry air 'actively pulls moisture out of the ground'."),
            q("A desert lies just west of a mountain range that runs from north to south. Based on the talk, "
              "what is most likely true?",
              "The usual winds there blow from the east.",
              "The usual winds there blow from the west.",
              "The mountains are too low to form clouds.",
              "The western slopes get most of the snow.",
              "A", "inference",
              "'Show me a desert sitting right beside a mountain range, and I can usually tell you which way the "
              "wind blows.' The dry side is the side the air sinks down after crossing, so the wind comes from "
              "the opposite side: the east."),
        ],
    },
]

# ===============================================================================================================
# WRITING
# ===============================================================================================================
WRITING = {
    "build": [
        build("Did you get the email about the room change?",
              "No, I did not see it in my inbox.",
              ["I", "did not", "see it", "in", "my inbox"], "negation",
              prefix="No,"),
        build("The climbing gym downtown has a student discount.",
              "Do you need to show your card every time?",
              ["do", "you", "need to show", "your card", "every time"], "yes_no_question", extra="are"),
        build("Our seminar group is meeting again on Thursday.",
              "Which room did the tutor book for us?",
              ["which room", "did", "the tutor", "book", "for us"], "wh_question", extra="booked"),
        build("I can't reach the top shelf in the stockroom.",
              "You should ask someone to hold the ladder for you.",
              ["you should", "ask", "someone", "to hold", "the ladder", "for you"], "infinitive"),
        build("You seem to know this neighborhood really well.",
              "I have never lived in any other part of town.",
              ["I have", "never lived", "in", "any other", "part of town"], "perfect"),
        build("When is your new desk arriving?",
              "It was supposed to be delivered to my office two days ago.",
              ["it was", "supposed", "to be", "delivered", "to my office"], "passive",
              suffix="two days ago.", extra="deliver"),
        build("What time should we set off for the airport?",
              "The earlier we leave, the less traffic there will be.",
              ["we leave", "the less", "traffic", "there will be"], "comparison",
              prefix="The earlier"),
        build("I'm meeting the new lab manager at two.",
              "Could you ask her when the equipment will be fixed?",
              ["could you", "ask her", "when", "the equipment", "will be", "fixed"], "embedded_question"),
        build("Which of the two candidates did the committee hire?",
              "They chose the one whose research matched the department's needs.",
              ["they chose", "the one", "whose research", "matched", "the department's needs"],
              "relative_clause"),
        build("The landlord wants an answer about the lease by Monday.",
              "Would you renew it if he agreed to fix the heating?",
              ["renew it", "if", "he agreed", "to fix", "the heating"], "conditional",
              prefix="Would you"),
    ],
    "email": {
        "scenario": (
            "You and three classmates meet every week in a library study room to prepare for an exam. This week, "
            "when you try to reserve a room on the library website, the system refuses your student ID number, "
            "although your ID card works everywhere else on campus. Your group needs a room on Thursday evening. "
            "You decide to write to the room coordinator, Mr. Alvarez."
        ),
        "to": "Mr. Alvarez",
        "subject": "Problem reserving a study room",
        "bullets": [
            "Describe the problem you had with the reservation system.",
            "Explain why your group needs a room this week.",
            "Ask Mr. Alvarez what he can do to help.",
        ],
        "model": """
Dear Mr. Alvarez,

I am writing because I cannot reserve a study room on the library website. Each time I enter my student ID number, the system shows the message "ID not recognized." I have tried on two computers and on my phone since Monday, and the result is always the same. My card still opens the library gates and works in the dining hall, so I do not think the card itself is the problem.

My study group of four meets every week to prepare for our chemistry exam, which is next Tuesday. Thursday evening is the only time this week when all of us are free, so we really need a room then.

Could you please check why my ID is being refused? If it cannot be fixed quickly, would it be possible for you to book a room for us from 6:00 to 8:00 p.m. on Thursday?

Thank you very much for your help.

Sincerely,
Thandiwe Nkosi
""".strip(),
    },
    "discussion": {
        "course": "urban planning",
        "professor": {
            "name": "Dr. Halloran",
            "post": (
                "This week we are looking at how cities manage traffic in their centers. Several European cities "
                "have closed parts of their downtown areas to private cars, leaving the streets to pedestrians, "
                "cyclists, buses and delivery vehicles. Supporters point to cleaner air and livelier streets, "
                "while critics worry about access and about the effect on local businesses. I would like to know "
                "what you think. Should cities close their downtown streets to private cars? Why or why not?"
            ),
        },
        "students": [
            {
                "name": "Bongani",
                "post": (
                    "I think they should. In many old cities, the downtown streets were laid out long before "
                    "cars existed, and they are simply too narrow for today's traffic. When cars are removed, "
                    "there is room for wider sidewalks, trees and outdoor seating, and people stay longer "
                    "because the area is quieter and safer. A good bus or tram line can carry far more people "
                    "than a row of parked cars."
                ),
            },
            {
                "name": "Ilaria",
                "post": (
                    "I am not convinced. Not everyone can walk long distances or ride a bike. Older people, "
                    "parents with small children and workers carrying tools depend on their cars, and a ban "
                    "would push them toward shopping centers outside the city. Instead of closing streets "
                    "completely, cities could charge drivers a fee to enter the center at busy times."
                ),
            },
        ],
        "model": (
            "In my view, cities should close their busiest downtown streets to private cars, but they should do "
            "it step by step. I agree with Bongani that streets without traffic become more pleasant places, and "
            "shops often benefit when more people walk past their windows. However, Ilaria is right that some "
            "people depend on cars, so a total ban on the first day would be unfair. My suggestion is to begin "
            "with weekends. If a city closes a few streets every Saturday and Sunday, residents can experience "
            "the change before it becomes permanent, and the city can measure what happens to noise, air quality "
            "and sales. At the same time, it should run small electric shuttles for people who cannot walk far "
            "and allow deliveries early in the morning. If the trial works, the car-free area can grow. If it "
            "does not, little money has been wasted."
        ),
    },
}

# ===============================================================================================================
# SPEAKING
# ===============================================================================================================
SPEAKING = {
    "repeat": {
        "scenario": (
            "You are learning how to work at the circulation desk of a campus library. Listen to your supervisor "
            "and repeat what she says. Repeat only once."
        ),
        "picture": "A library circulation desk with a barcode scanner, a gray book cart and a shelf of reserved "
                   "books beside a window.",
        "voice": "F-UK",
        "sentences": [
            "Scan the barcode on the back cover.",
            "Returned books go on the gray cart behind you.",
            "Always check that the name on the card matches the account.",
            "Books that someone has reserved are kept on the shelf by the window.",
            "A late fee is charged for each day a book is overdue.",
            "If the system says a book is missing, write the title down and tell me before you close.",
            "Once the last visitor has gone, empty the return box outside and lock it for the night.",
        ],
    },
    "interview": {
        "topic": "smartphone use",
        "scenario": (
            "You have agreed to take part in a research study about smartphone use. You will have a short online "
            "interview with a researcher. The researcher will ask you some questions."
        ),
        "voice": "M-AU",
        "questions": [
            {
                "kind": "life",
                "q": (
                    "Thank you for joining me today. To begin, I'd like to know about your own habits. On a "
                    "typical day, what do you use your smartphone for most, and about how much time do you "
                    "spend on it?"
                ),
                "model": (
                    "I use my phone mostly for three things: messaging, maps and music. In the morning, I check "
                    "messages from my family, who live in another city, and then I listen to music on the bus. "
                    "During the day, I try to keep it in my bag, but I still look at it between classes. In the "
                    "evening, I watch short videos, and that is where most of my time goes. My phone tells me "
                    "that I spend about four hours a day on it, which surprised me when I first saw the number. "
                    "I would like to bring it down to three."
                ),
            },
            {
                "kind": "life",
                "q": (
                    "Some people keep their phone's notifications switched on all day, while others prefer to "
                    "turn most of them off. Which do you prefer, and why?"
                ),
                "model": (
                    "I prefer to turn most of them off. Last year, I had every notification switched on, and my "
                    "phone made a sound every few minutes. Each time, I picked it up, and then I needed several "
                    "minutes to get back into my work. Now I only allow calls and messages from my family and "
                    "close friends. Everything else, such as news, games and shopping apps, stays silent, and I "
                    "check those when I choose to. The result is that I finish my assignments faster and feel "
                    "calmer. I may miss a piece of news for an hour or two, but nothing bad has ever happened "
                    "because of that."
                ),
            },
            {
                "kind": "opinion",
                "q": (
                    "Now I'd like to hear your opinion. Some people say that smartphones have made it harder for "
                    "us to concentrate on one thing for a long time. Do you agree? Why or why not?"
                ),
                "model": (
                    "I partly agree. I notice it in myself: when I read a long article, I often want to check my "
                    "phone after ten minutes, and that did not happen when I was younger. Apps are designed to "
                    "give us something new every few seconds, so slow activities start to feel boring. However, "
                    "I do not think the damage is permanent. Concentration is like a muscle. When I started "
                    "leaving my phone in another room and reading for an hour every evening, it became easier "
                    "after about two weeks. So phones make it harder to concentrate, but only if we let them "
                    "decide how we spend our attention."
                ),
            },
            {
                "kind": "opinion",
                "q": (
                    "Here is my last question. In many jobs, managers can now reach workers on their phones in "
                    "the evening and at weekends. Should employers be allowed to contact employees outside "
                    "working hours? Why or why not?"
                ),
                "model": (
                    "No, I do not think they should, except in a real emergency. Workers are paid for a certain "
                    "number of hours, and the rest of the day belongs to them. If a manager can send messages "
                    "at ten at night, the employee never really stops working, and that leads to stress and "
                    "poor sleep. Of course, some jobs are different. A doctor or an engineer who is on call "
                    "must be reachable, but they know this in advance and are paid for it. For ordinary office "
                    "work, most questions can wait until the morning. I think a clear rule would actually help "
                    "companies, because rested employees make fewer mistakes."
                ),
            },
        ],
    },
}

FORM = {
    "number": 10,
    "theme": "Familiar things and citizen science; pink flamingos, noise-canceling headphones, loss aversion, "
             "rain shadows",
    "reading": {"router": READING_ROUTER, "lower": READING_LOWER, "upper": READING_UPPER},
    "listening": {"router": LISTENING_ROUTER, "lower": LISTENING_LOWER, "upper": LISTENING_UPPER},
    "writing": WRITING,
    "speaking": SPEAKING,
}
