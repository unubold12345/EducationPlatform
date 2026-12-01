"""TOEFL iBT practice test 08. Same structure as form01.py; content plan: AUTHORING.md, section 5, "Form 08"."""

from common import build, lcr, q

# ===============================================================================================================
# READING
# ===============================================================================================================
READING_ROUTER = [
    {
        "type": "complete_words",
        "subject": "Astronomy",
        "text": (
            "The solar system is made up of the Sun and everything that travels around it. "
            "The Sun's gra[vity] holds ea[ch] planet i[n] a reg[ular] path cal[led] an orbit. "
            "The inner planets a[re] small a[nd] rocky, wh[ile] the ou[ter] ones con[sist] mainly of gas and ice. "
            "Moons, asteroids, and comets also belong to the system. "
            "The Sun is by far its largest member and holds more than 99 percent of the total mass."
        ),
    },
    {
        "type": "complete_words",
        "subject": "Marketing",
        "text": (
            "A brand is the name, design, and reputation that set one company's products apart from those of its "
            "competitors. "
            "A str[ong] brand he[lps] buyers iden[tify] a pro[duct] quickly a[nd] trust i[ts] quality. "
            "Because loyal cust[omers] often p[ay] more f[or] a fami[liar] name, companies work hard to build one. "
            "They advertise widely and register their names and logos as trademarks so that rivals cannot copy "
            "them."
        ),
    },
    {
        "type": "daily_life",
        "format": "notice",
        "heading": "Read a sign.",
        "text": """
WELCOME TO KESTREL POND PARK
Open every day from sunrise to sunset

- Dogs are welcome but must be kept on a leash.
- Bicycles may be ridden on the paved loop only, not on the forest trails.
- Cooking is allowed only at the grills in the picnic area near the north gate.
- Please carry your trash out with you. There are no trash cans beyond this point.

Questions or emergencies: call the ranger station at 555-0126.
""".strip(),
        "questions": [
            q("Which of these visitors is following the park's rules?",
              "A cyclist taking a shortcut along a forest trail",
              "A family cooking over a small fire beside the pond",
              "A runner whose dog runs free on the paved loop",
              "A group grilling their lunch in the picnic area",
              "D", "inference",
              "'Cooking is allowed only at the grills in the picnic area.' Bicycles are 'not' allowed 'on the "
              "forest trails', cooking is allowed nowhere else, and dogs 'must be kept on a leash'."),
            q("What can be inferred about the park?",
              "Its forest trails are closed to people with dogs.",
              "Its rangers empty the trash cans in the picnic area.",
              "Cyclists may use it only at certain hours of the day.",
              "Nobody is supposed to be inside it after dark.",
              "D", "inference",
              "The park is 'open every day from sunrise to sunset', so it is already closed when darkness falls. "
              "Leashed dogs are welcome everywhere, there are 'no trash cans beyond this point', and the rule "
              "for bicycles is about where they go, not when."),
        ],
    },
    {
        "type": "daily_life",
        "format": "email",
        "heading": "Read an email.",
        "text": """
To: GEOL 115 students
From: Dr. Astrid Halvorsen
Subject: Saturday's field trip to Quarry Lake

Dear class,

Our field trip to the rock formations at Quarry Lake is this Saturday. The bus leaves from the parking lot behind Tamarind Hall at 7:30 a.m. sharp and returns by 4:00 p.m. We cannot wait for anyone who is late.

Wear sturdy shoes, since the trail is steep and often wet, and bring your lunch and at least one liter of water. There are no shops near the site. The department will lend each of you a hand lens and a hard hat, so you only need to pack your field notebook and a pencil.

If you cannot come, tell me by Thursday at noon. Students who miss the trip must write a five-page report on the formations instead.

Dr. Halvorsen
""".strip(),
        "questions": [
            q("Why did Dr. Halvorsen write this email?",
              "To give students the practical details of an upcoming class trip",
              "To announce that a field trip has been moved to Saturday",
              "To explain how the report on the formations will be graded",
              "To remind students to return equipment they borrowed",
              "A", "purpose",
              "The email gives the departure time and place, what to wear and bring, and what to do if a "
              "student cannot come. Nothing has been moved, grading is not discussed, and the equipment has "
              "not been lent yet."),
            q("Which of the following will a student NOT have to bring from home on Saturday?",
              "Drinking water",
              "A field notebook",
              "A hand lens",
              "A pencil",
              "C", "negative",
              "'The department will lend each of you a hand lens and a hard hat, so you only need to pack your "
              "field notebook and a pencil.' Students are also told to bring 'at least one liter of water'."),
            q("What will most likely happen to a student who reaches the parking lot at 7:40 a.m. on Saturday?",
              "The student will be lent a hard hat and join the group late.",
              "The student will ride on the bus that returns at 4:00 p.m.",
              "The student will have to write about the formations.",
              "The student will have until Thursday noon to tell Dr. Halvorsen.",
              "C", "inference",
              "The bus leaves at 7:30 'sharp' and 'cannot wait for anyone who is late', and 'students who miss "
              "the trip must write a five-page report on the formations instead'. Thursday noon has already "
              "passed by Saturday."),
        ],
    },
    {
        "type": "daily_life",
        "format": "text_messages",
        "heading": "Read a chain of text messages.",
        "text": """
Ingrid (3:05 p.m.): Bad news. My flight from Denver is delayed. We're now landing at 6:40, not 5:15.
Tariq (3:07 p.m.): No problem. I'll just leave the office later. Do you have a checked bag?
Ingrid (3:08 p.m.): Only a carry-on, so I'll be out quickly.
Tariq (3:10 p.m.): Great. I'll wait in the car outside door 4. Parking in the garage costs a fortune.
Ingrid (3:11 p.m.): Perfect. I'll text you as soon as we land.
""".strip(),
        "questions": [
            q("How much later than planned will Ingrid's flight land?",
              "25 minutes",
              "40 minutes",
              "1 hour 15 minutes",
              "1 hour 25 minutes",
              "D", "detail",
              "'We're now landing at 6:40, not 5:15': from 5:15 to 6:40 is one hour and twenty-five minutes."),
            q("What can be inferred about Tariq?",
              "He had planned to stay at the office late today.",
              "He would rather not pay to park at the airport.",
              "He expects Ingrid to wait a while for her luggage.",
              "He will text Ingrid when he gets to door 4.",
              "B", "inference",
              "He will 'wait in the car outside door 4' because 'parking in the garage costs a fortune'. He "
              "now has to 'leave the office later' than he meant to, Ingrid has 'only a carry-on', and it is "
              "Ingrid who will text him."),
        ],
    },
    {
        "type": "daily_life",
        "format": "webpage",
        "heading": "Read a product page on a shopping website.",
        "text": """
PELICA TONE 2 WIRELESS HEADPHONES
$89.00 (regular price $119.00) - sale ends Sunday

- Up to 30 hours of listening on one charge
- Noise canceling that you can switch on or off
- Folding design with a soft travel pouch
- Colors: black, sand, forest green
- In the box: headphones, charging cable, pouch. A wall charger is sold separately.

Shipping: free on orders over $50. Delivery takes 3 to 5 business days.

Returns: If you are not satisfied, send the headphones back within 30 days of delivery for a refund. They must be in the original box with all accessories. Return shipping is free if the product is faulty. Otherwise, a $6 fee is taken from your refund.

Customer rating: 4.6 out of 5 (1,208 reviews)
""".strip(),
        "questions": [
            q("What can be inferred about a customer who wants to charge the headphones from a wall socket?",
              "The cable in the box is too short for that.",
              "The customer may have to buy one more item.",
              "Charging in this way takes up to 30 hours.",
              "The headphones cannot be charged in that way.",
              "B", "inference",
              "The box holds 'headphones, charging cable, pouch. A wall charger is sold separately.' Thirty "
              "hours is the listening time, and nothing is said about the length of the cable."),
            q("A customer who paid the sale price returns working headphones in the original box, with all "
              "accessories, two weeks after delivery. How much will be refunded?",
              "$119.00",
              "$89.00",
              "$95.00",
              "$83.00",
              "D", "inference",
              "The return is within 30 days, so there is a refund, but return shipping is free only 'if the "
              "product is faulty. Otherwise, a $6 fee is taken from your refund': $89 minus $6 is $83."),
            q("What is true about the price of $89.00?",
              "It will stop being offered after Sunday.",
              "It is too low to qualify for free shipping.",
              "It covers the headphones and a wall charger.",
              "It applies to only one of the three colors.",
              "A", "detail",
              "'Sale ends Sunday.' Shipping is 'free on orders over $50', the wall charger 'is sold "
              "separately', and the page does not limit the price to one color."),
        ],
    },
    {
        "type": "academic",
        "subject": "Sociology",
        "title": "Third Places",
        "paragraphs": [
            "Most people divide their days between two settings: home, sometimes called the first place, and "
            "work or school, the second place. In the late 1980s, the American sociologist Ray Oldenburg argued "
            "that healthy communities also need third places: cafés, barbershops, public libraries, parks, and "
            "similar spots where people gather informally, simply because they enjoy the company.",
            "Such places share several features. Nobody is obliged to be there, and nobody has to play host. "
            "Conversation is the main activity, and a visitor's job title or income counts for little; a student "
            "and a company director may share the same table. Prices are low, the doors stay open for long "
            "hours, and a group of regulars gives each place its character. Because visitors keep meeting people "
            "outside their own family and profession, third places spread news, build trust among neighbors, "
            "and help newcomers feel that they belong.",
            "Many observers worry that these settings are disappearing. In suburbs built around the car, there "
            "is often nowhere to walk to, and chain stores are usually designed to move customers through "
            "quickly rather than to let them linger. Online forums offer a partial substitute, since they allow "
            "strangers to talk freely. Critics point out, however, that a screen cannot fully replace the chance "
            "meetings that happen when people share a physical space.",
        ],
        "questions": [
            q("What is the passage mainly about?",
              "Why suburbs built around the car have so few public parks",
              "How online forums came to replace neighborhood cafés",
              "Why people prefer informal settings to home and work",
              "What third places give communities and why they may be fading",
              "D", "main_idea",
              "The passage defines third places (paragraph 1), describes their features and benefits (paragraph "
              "2) and explains why they may be disappearing (paragraph 3). Forums are only 'a partial "
              "substitute', and the passage never says that people prefer third places to home or work."),
            q("Why does the author mention a student and a company director?",
              "To show that third places attract people of every age",
              "To suggest that regulars often find useful contacts there",
              "To illustrate that status is set aside in such places",
              "To explain why such places have to keep prices low",
              "C", "purpose",
              "The example follows directly from the statement that 'a visitor's job title or income counts "
              "for little'."),
            q('The word "linger" in the passage is closest in meaning to',
              "remain", "browse", "gather", "relax",
              "A", "vocabulary",
              "To linger is to stay somewhere longer than necessary. The sentence sets it against moving "
              "customers 'through quickly', so the contrast is between leaving soon and remaining."),
            q("What does the author imply about online forums?",
              "They have drawn many regulars away from cafés and libraries.",
              "They supply some of what third places give, but not all.",
              "They let strangers meet by chance more often than cafés do.",
              "They work best for people living in car-based suburbs.",
              "B", "inference",
              "Forums are 'a partial substitute', and 'a screen cannot fully replace the chance meetings' of a "
              "shared physical space."),
            q("How does the third paragraph relate to the second?",
              "It explains why the settings praised in paragraph 2 may be vanishing.",
              "It gives further examples of the benefits listed in paragraph 2.",
              "It argues that the features listed in paragraph 2 are out of date.",
              "It shows how forums build the trust described in paragraph 2.",
              "A", "paragraph_relationship",
              "Paragraph 2 lists what third places do for a community; paragraph 3 opens with 'Many observers "
              "worry that these settings are disappearing' and gives the reasons (car-based suburbs, chain "
              "stores)."),
        ],
    },
]

READING_LOWER = [
    {
        "type": "complete_words",
        "subject": "Ecology",
        "text": (
            "Tropical rainforests are warm, wet forests found near the equator. "
            "It ra[ins] there alm[ost] every d[ay], so pla[nts] grow fa[st] all ye[ar]. "
            "The ta[ll] trees fo[rm] a ro[of] of lea[ves] that blocks most of the sunlight. "
            "Below this roof, the ground is dark and damp. "
            "Although rainforests cover only a small part of the Earth's land, they are home to more than half "
            "of its plant and animal species."
        ),
    },
    {
        "type": "daily_life",
        "format": "memo",
        "heading": "Read a memo.",
        "text": """
MEMO
To: All staff
From: Halima Eze, Office Manager
Subject: Break-room refrigerator

The refrigerator in the break room will be cleaned this Friday at 4:00 p.m. Please take your food home before then. Anything still inside at 4:00 will be thrown away, including lunch boxes and bottles. Starting next week, please write your name and the date on everything you put in the refrigerator. Thank you!
""".strip(),
        "questions": [
            q("Why did the office manager write the memo?",
              "To ask staff to take their food home before a cleaning",
              "To tell staff to stop bringing lunch boxes and bottles",
              "To explain who will clean the refrigerator next week",
              "To invite staff to help clean the break room",
              "A", "purpose",
              "The refrigerator 'will be cleaned this Friday', so staff should 'take your food home before "
              "then'."),
            q("What will happen to a lunch box that is still in the refrigerator at 4:00 on Friday?",
              "It will be thrown away.",
              "It will be taken to the office manager.",
              "It will be marked with a name and the date.",
              "It will be left on a table in the break room.",
              "A", "detail",
              "'Anything still inside at 4:00 will be thrown away, including lunch boxes and bottles.'"),
        ],
    },
    {
        "type": "daily_life",
        "format": "letter",
        "heading": "Read a letter.",
        "text": """
Larkfield Apartments
18 Juniper Street

May 20

Dear Ms. Banerjee,

Welcome to Larkfield Apartments! We are happy that you are moving into Apartment 3B on Monday, June 1.

You can pick up your keys at the office on the first floor between 9:00 a.m. and 5:00 p.m. Please bring a photo ID. Rent is due on the first day of each month. You can pay online or at the office.

Here are a few things to know:
- The laundry room is in the basement. It is open from 7:00 a.m. to 10:00 p.m.
- Trash is collected on Tuesdays and Fridays.
- Please keep noise low after 10:00 p.m.

If something in your apartment needs to be repaired, please call me at 555-0176.

Best wishes,
Oskar Varga
Building Manager
""".strip(),
        "questions": [
            q("What should Ms. Banerjee bring when she picks up her keys?",
              "A letter from Mr. Varga",
              "An ID that shows her photo",
              "A list of needed repairs",
              "A card for the laundry room",
              "B", "detail",
              "'Please bring a photo ID.'"),
            q("When is the laundry room closed?",
              "At 6:00 in the morning",
              "At 7:30 in the morning",
              "At noon on a Tuesday",
              "At 9:00 in the evening",
              "A", "detail",
              "The laundry room 'is open from 7:00 a.m. to 10:00 p.m.', so it is closed at 6:00 a.m."),
            q("Why would Ms. Banerjee call 555-0176?",
              "To pay her rent for the month",
              "To find out when trash is collected",
              "To report that something needs fixing",
              "To ask where the laundry room is",
              "C", "inference",
              "'If something in your apartment needs to be repaired, please call me at 555-0176.' Rent is paid "
              "'online or at the office', and the letter already gives the trash days and the place of the "
              "laundry room."),
        ],
    },
]

READING_UPPER = [
    {
        "type": "complete_words",
        "subject": "Science studies",
        "text": (
            "The scientific method is the systematic process that researchers use to investigate questions about "
            "the natural world. "
            "It typi[cally] begins wi[th] an obser[vation] that le[ads] researchers t[o] propose a hypothesis. "
            "Next, th[ey] design a[n] experiment a[nd] collect da[ta] that eit[her] support or contradict the "
            "hypothesis. "
            "If repeated experiments by independent scientists give the same result, the hypothesis gains "
            "support; if not, it must be revised or abandoned. "
            "In this way, scientific knowledge always remains open to correction."
        ),
    },
    {
        "type": "academic",
        "subject": "Biology",
        "title": "The Microbes Within",
        "paragraphs": [
            "The human body is never truly alone. Trillions of bacteria inhabit the skin, the mouth, and above "
            "all the large intestine, forming a community that scientists call the microbiome. For much of the "
            "twentieth century, bacteria were regarded chiefly as agents of disease, to be eliminated wherever "
            "possible. That view has changed dramatically: most of the microbes we carry are harmless, and many "
            "are indispensable.",
            "Gut bacteria perform tasks that human cells cannot. They break down plant fibers that our own "
            "enzymes cannot digest, releasing compounds that nourish the cells lining the intestine. They "
            "manufacture certain vitamins, including vitamin K. Simply by occupying space and consuming "
            "nutrients, they also leave little room for harmful species to gain a foothold. In early childhood, "
            "moreover, contact with these residents appears to teach the immune system to distinguish dangerous "
            "invaders from harmless ones.",
            "This partnership can be disturbed. Antibiotics, although they save lives, do not discriminate "
            "between harmful bacteria and beneficial ones, and a course of treatment may reduce the diversity "
            "of the gut community for months. Researchers have linked low diversity to a range of conditions, "
            "yet they caution that such links do not prove that one causes the other. Whether an altered "
            "microbiome produces an illness or merely accompanies it remains, in many cases, an open question.",
        ],
        "questions": [
            q("What is the main idea of the passage?",
              "Antibiotics do more harm than good because they kill helpful bacteria.",
              "Scientists now doubt that bacteria play any real part in causing disease.",
              "A less varied gut community has been shown to bring on many illnesses.",
              "The body depends on its bacteria, although the alliance between them can be upset.",
              "D", "main_idea",
              "Paragraph 1 says most microbes are harmless and many indispensable, paragraph 2 lists what they "
              "do for us, and paragraph 3 begins 'This partnership can be disturbed'. Antibiotics 'save "
              "lives', and links to illness 'do not prove that one causes the other'."),
            q('The word "indispensable" in the passage is closest in meaning to',
              "abundant", "resilient", "dormant", "vital",
              "D", "vocabulary",
              "Something indispensable cannot be done without; the next paragraph lists tasks that 'human cells "
              "cannot' perform and that these bacteria carry out for us."),
            q("What does the author mean by saying that gut bacteria \"leave little room for harmful species to "
              "gain a foothold\"?",
              "Harmful species struggle to settle where space and food are already taken.",
              "Harmful species are destroyed by the vitamins that the residents produce.",
              "The intestine is too narrow for more than a few species to live there.",
              "The residents seek out harmful species and feed on them.",
              "A", "factual",
              "The effect comes 'simply by occupying space and consuming nutrients': newcomers find no place "
              "and nothing to live on. The bacteria do not attack them, and vitamins are a separate point."),
            q("What can be inferred about a person who has just finished a course of antibiotics?",
              "The person's gut bacteria will no longer be able to make vitamin K.",
              "The person's gut may hold fewer kinds of bacteria for some time.",
              "The person will probably develop a condition linked to low diversity.",
              "The person's immune system must learn again which microbes are safe.",
              "B", "inference",
              "'A course of treatment may reduce the diversity of the gut community for months.' Low diversity "
              "is only 'linked' to conditions, and the immune system's lesson belongs to 'early childhood'."),
            q("Why does the author add that researchers \"caution that such links do not prove that one causes "
              "the other\"?",
              "To suggest that the studies linking the two were badly designed",
              "To show that antibiotics are safer than the previous sentence implies",
              "To keep readers from concluding that low diversity makes people ill",
              "To argue that the variety of gut bacteria has no bearing on health",
              "C", "purpose",
              "The final sentence makes the same point: whether an altered microbiome 'produces an illness or "
              "merely accompanies it remains ... an open question'. The author neither attacks the studies "
              "nor denies that diversity matters."),
        ],
    },
]

# ===============================================================================================================
# LISTENING
# ===============================================================================================================
LISTENING_ROUTER = [
    lcr("M-US", "Have you picked up your lab coat from the supply room yet?",
        "Yes, I'll pick you up outside the lab at eight.",
        "The supply room is downstairs, next to the lab.",
        "I was planning to stop by there after lunch.",
        "She already has one that fits her.",
        "C", "'I was planning to stop by there after lunch' means 'not yet' and says when the speaker will go. "
             "'I'll pick you up' uses 'pick up' with another meaning, the reply about where the supply room is "
             "answers a question that was not asked, and 'She already has one' is about someone else."),
    lcr("F-UK", "Whereabouts is the careers office?",
        "It opens at nine on weekdays, I think.",
        "They helped me rewrite my résumé last term.",
        "She's worked in the careers office for years.",
        "Just past the main reception, on your left.",
        "D", "'Whereabouts' asks for a location. The other replies give an opening time, an experience of the "
             "office and a fact about a person who works there."),
    lcr("M-AU", "I'm afraid I spilled coffee on the notes you lent me.",
        "No thanks, I've just had a cup.",
        "Don't worry. I've got another copy.",
        "That's kind, but I took notes of my own.",
        "Sure, you can keep them until Friday.",
        "B", "The speaker is apologizing for damaging the notes, and 'Don't worry' accepts the apology. 'No "
             "thanks' treats the remark as an offer of coffee, 'That's kind' as an offer of notes, and 'Sure, "
             "you can keep them' as a request to borrow them longer."),
    lcr("F-US", "How come the seminar room is locked?",
        "By turning the key twice to the left.",
        "The cleaners are still in there, I think.",
        "It's the second door past the elevators.",
        "Yes, I locked my bike outside the building.",
        "B", "'How come' means 'why', so a reason is needed. 'By turning the key' answers 'how', 'the second "
             "door' answers 'where', and the bike is a different thing that was locked."),
    lcr("M-UK", "Would you mind holding the door while I bring these boxes in?",
        "Not at all. Take your time with them.",
        "Thanks, but I can manage them on my own.",
        "No, I don't mind if you close it.",
        "They were in the boxes all along.",
        "A", "'Not at all' means 'I don't mind', so it agrees to the request. 'Thanks, but I can manage' "
             "answers an offer of help, not a request for it, and 'I don't mind if you close it' answers a "
             "request for permission to shut the door."),
    lcr("F-AU", "When are the results of the group project coming out?",
        "On the bulletin board outside the main hall.",
        "Not until the end of next week, apparently.",
        "We got a far better grade than we expected.",
        "We handed it in a couple of days late.",
        "B", "'When' needs a time in the future. The bulletin board answers 'where', a grade cannot be known "
             "before the results come out, and 'a couple of days late' is about when the project was handed "
             "in."),
    lcr("M-US", "You look exhausted. Rough night?",
        "You're right, you should go to bed earlier.",
        "Good night. See you in the morning.",
        "No, the surface is actually quite smooth.",
        "I was up until three finishing my essay.",
        "D", "'Rough night?' asks whether the listener slept badly, and 'I was up until three' explains why. "
             "'You should go to bed earlier' gives advice to the wrong person, 'Good night' treats the remark "
             "as a goodbye, and 'the surface is actually quite smooth' takes 'rough' literally."),
    lcr("F-UK", "Do you think Dr. Castellano would let me sit in on her lecture?",
        "Yes, she let me hand it in a day late.",
        "Of course. I'd be happy to let you sit in.",
        "There's no harm in asking her.",
        "The seats near the front always fill up first.",
        "C", "'Sit in on' means to attend as a visitor. 'There's no harm in asking her' gives an opinion: it "
             "is worth asking. 'I'd be happy to let you' would be Dr. Castellano's own answer, 'she let me "
             "hand it in' is about a different favor, and the seats take 'sit' literally."),
    lcr("M-AU", "The vending machine on this floor only takes coins.",
        "I know. That's why I always pay by card there.",
        "I might have some change in my bag.",
        "Yes, it gives change in coins.",
        "It takes about five minutes to get there.",
        "B", "The remark points to a problem with paying, and 'I might have some change' offers coins. "
             "Paying by card is impossible at a machine that 'only takes coins', giving change is not what "
             "was said, and 'It takes about five minutes' uses 'take' with another meaning."),
    lcr("F-US", "Why don't you run your idea by the rest of the team first?",
        "Because I ran out of time yesterday afternoon.",
        "Sure, I'll tell you what I think of it.",
        "Good point. I'll raise it on Monday.",
        "I usually go for a run before breakfast.",
        "C", "'Why don't you...?' is a suggestion, and to 'run an idea by' people is to ask for their opinion. "
             "'Good point' accepts the suggestion. 'Because I ran out of time' gives a "
             "reason about yesterday, which a suggestion does not ask for, and 'I'll tell you what I think' would fit only if the speaker had offered her own idea."),
    lcr("M-UK", "Is it all right if I hand in the form after the weekend?",
        "Yes, I handed mine in last Friday.",
        "Sure, you can pick one up at the front desk.",
        "The weekend was very relaxing, thanks.",
        "As long as we have it by noon on Monday.",
        "D", "The speaker asks permission to submit something late; 'As long as we have it by noon on Monday' "
             "gives it, with a condition. 'I handed mine in' is about the wrong person, and 'you can pick one "
             "up' answers a request for a blank form."),
    lcr("F-AU", "I can't make heads or tails of this bus timetable.",
        "Let's toss a coin to decide, then.",
        "Here, let me have a look at it.",
        "Yes, it's very easy to follow, isn't it?",
        "Then take the one that leaves after it.",
        "B", "'Can't make heads or tails of' means 'cannot understand'. 'Let me have a look' offers help. "
             "'Toss a coin' takes the idiom literally, 'easy to follow' agrees with the opposite of what was "
             "said, and 'take the one that leaves after it' would answer someone who had missed a bus."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between a student and a university employee.",
        "voices": {"Man": "M-AU", "Woman": "F-US"},
        "script": [
            ("Man", "Hi. I think I lost my student card over the weekend. Can I get a new one here?"),
            ("Woman", "You can. First, though, have you tried the lost and found at the sports center? Cards "
                      "often turn up there."),
            ("Man", "I went this morning. No luck."),
            ("Woman", "All right. A replacement costs fifteen dollars, and I'll need to see another photo ID."),
            ("Man", "Here's my driver's license. How long will it take?"),
            ("Woman", "About ten minutes to print. Just so you know, your old card stops working right away. If "
                      "you find it later, it won't open any doors."),
            ("Man", "Oh. My meal plan is on that card. Is the money gone?"),
            ("Woman", "No, the balance moves to the new card automatically."),
        ],
        "questions": [
            q("Why does the woman mention the lost and found at the sports center?",
              "To tell the man where replacement cards are printed",
              "To explain where his old card was handed in",
              "To point out where he must show his photo ID",
              "To suggest he may not need a new card after all",
              "D", "function",
              "She asks 'have you tried the lost and found...? Cards often turn up there' before she names the "
              "fee: if the card were there, he would not have to buy a replacement."),
            q("What will happen if the man finds his old card next week?",
              "It will be of no use to him.",
              "It will open doors but not pay for meals.",
              "He can hand it in and get his fifteen dollars back.",
              "His meal plan balance will move back onto it.",
              "A", "inference",
              "'Your old card stops working right away. If you find it later, it won't open any doors', and "
              "the meal plan balance 'moves to the new card'."),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation between two friends.",
        "voices": {"Woman": "F-AU", "Man": "M-UK"},
        "script": [
            ("Woman", "OK, so the drive to the coast and back is about eight hundred kilometers. What's that in "
                      "fuel?"),
            ("Man", "Roughly a hundred and twenty dollars, I reckon. Split four ways, that's thirty each."),
            ("Woman", "Not bad. And the campsite?"),
            ("Man", "Twenty a night for the whole car, so that's next to nothing. It's the food that worries me. "
                    "Last time we ate out every night, and we spent far too much."),
            ("Woman", "Then let's take the camp stove and cook. We could do one big shop before we leave."),
            ("Man", "Fine by me, as long as I'm not the one washing up."),
            ("Woman", "Deal. You drive, I'll cook, and the other two can do the dishes."),
        ],
        "questions": [
            q("How much will each of the four friends pay for fuel?",
              "A hundred and twenty dollars",
              "Twenty dollars",
              "Forty dollars",
              "Thirty dollars",
              "D", "detail",
              "'Roughly a hundred and twenty dollars, I reckon. Split four ways, that's thirty each.' "
              "Twenty dollars is the campsite's price for one night."),
            q("What does the woman suggest in order to deal with the man's main worry?",
              "Buying food before they go and cooking it themselves",
              "Choosing a campsite that charges per car",
              "Eating out on the last night only",
              "Splitting the cost of the fuel four ways",
              "A", "inference",
              "His worry is 'the food': 'Last time we ate out every night, and we spent far too much.' Her "
              "answer is 'let's take the camp stove and cook. We could do one big shop before we leave.'"),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation between a student and a professor.",
        "voices": {"Woman": "F-UK", "Man": "M-US"},
        "script": [
            ("Woman", "Professor Iyer, do you have a minute? I can't decide between two electives for the "
                      "spring."),
            ("Man", "Of course. Which two?"),
            ("Woman", "Data Visualization and Introduction to Film Studies. Film sounds like more fun, to be "
                      "honest."),
            ("Man", "It's a wonderful course. But didn't you tell me you were hoping for an internship at a "
                    "research institute?"),
            ("Woman", "I did. I've already applied to two."),
            ("Man", "Well, they'll expect you to present numbers clearly. The visualization course teaches "
                    "exactly that, and it's only offered in the spring."),
            ("Woman", "And film runs every term?"),
            ("Man", "Every term. You could take it in the fall."),
            ("Woman", "Then I suppose the fun will have to wait."),
        ],
        "questions": [
            q("Why does the professor ask about the woman's internship plans?",
              "To find out whether she has applied to enough institutes",
              "To steer her toward the course that best serves her goals",
              "To warn her that an internship leaves no time for electives",
              "To suggest that Film Studies would impress an institute",
              "B", "function",
              "Research institutes will 'expect you to present numbers clearly', and 'the visualization course "
              "teaches exactly that'."),
            q("What does the woman mean when she says, \"Then I suppose the fun will have to wait\"?",
              "She will leave Film Studies for a later term.",
              "She will put off her internship until the fall.",
              "She expects Data Visualization to be offered again.",
              "She has decided to take neither elective this spring.",
              "A", "function",
              "She called film 'more fun'. Film 'runs every term' and she 'could take it in the fall', while "
              "visualization is 'only offered in the spring', so she will take visualization now."),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation in a furniture store.",
        "voices": {"Man": "M-UK", "Woman": "F-US"},
        "script": [
            ("Man", "So that's the oak desk and the tall bookcase. Would you like them delivered, or will you "
                    "take them today?"),
            ("Woman", "Delivered, please. They'd never fit in my car. How soon can you do it?"),
            ("Man", "Our next free slot is Thursday, between eight and noon."),
            ("Woman", "Hmm. I work on Thursday mornings. Do you have anything on the weekend?"),
            ("Man", "Saturday afternoon, but weekend delivery is twenty dollars extra."),
            ("Woman", "That's fine. Oh, and my apartment's on the fourth floor, and there's no elevator."),
            ("Man", "Not a problem. The drivers carry everything up, and they'll put the bookcase together too. "
                    "They'll phone you half an hour before they arrive."),
            ("Woman", "Perfect. Saturday it is."),
        ],
        "questions": [
            q("Why does the woman agree to pay twenty dollars more?",
              "Her apartment is on the fourth floor, with no elevator.",
              "She wants the drivers to put the bookcase together.",
              "The earliest delivery slot clashes with her working hours.",
              "The desk and the bookcase will not fit in her car.",
              "C", "inference",
              "The next free slot is Thursday morning, but 'I work on Thursday mornings', so she takes "
              "Saturday although 'weekend delivery is twenty dollars extra'. The stairs and the assembly cost "
              "nothing more, and the car is why she wants delivery at all."),
            q("What can be inferred about the delivery?",
              "It will reach the woman between eight and noon.",
              "The drivers will leave the furniture at the entrance.",
              "The store will phone her the day before it comes.",
              "She will not need to assemble the bookcase.",
              "D", "inference",
              "'The drivers carry everything up, and they'll put the bookcase together too.' It comes on "
              "Saturday afternoon, and the call comes 'half an hour before they arrive'."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement in a public library.",
        "voice": "F-UK",
        "script": (
            "Good evening, everyone, and thank you for visiting Fairhaven Public Library. In fifteen minutes, at "
            "seven o'clock, the novelist Esther Quigley will read from her new book, Letters from the Orchard, "
            "in the reading room on the second floor. The reading is free, but there are only sixty chairs, so "
            "we suggest going up now. Afterward, Ms. Quigley will answer questions and sign copies of the book, "
            "which you can buy at the table by the stairs. Please note that the event will be recorded, so we "
            "ask you to silence your phones."
        ),
        "questions": [
            q("What is the main purpose of the announcement?",
              "To let visitors know that the library closes at seven",
              "To ask visitors to buy a book before they go upstairs",
              "To encourage visitors to go to an event that starts soon",
              "To warn visitors that they are being recorded in the library",
              "C", "purpose",
              "'In fifteen minutes, at seven o'clock, the novelist Esther Quigley will read from her new "
              "book... we suggest going up now.' Seven is when the reading starts, and buying the book is "
              "optional."),
            q("What can be inferred about people who want a signed copy of the book?",
              "They will have to wait until the reading is over.",
              "They must reserve one of the sixty chairs.",
              "They can pick one up free at the table by the stairs.",
              "They will have to pay to get into the reading.",
              "A", "inference",
              "'Afterward, Ms. Quigley will answer questions and sign copies of the book, which you can buy at "
              "the table by the stairs.' The reading itself is free."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement at the end of a class.",
        "voice": "M-US",
        "script": (
            "One last thing before you go. I'll be away at a conference next Tuesday, so we won't meet in this "
            "room. Instead, I've put an online module on the course site. It has a forty-minute video lecture "
            "and a short quiz. The quiz counts as your attendance for the day, so make sure you finish it by "
            "Wednesday at midnight. You can watch the video whenever you like, and as often as you like, but "
            "you can take the quiz only once. We'll be back here as usual on Thursday."
        ),
        "questions": [
            q("What is the professor mainly doing?",
              "Inviting students to a conference next Tuesday",
              "Describing how Thursday's quiz will be graded",
              "Reminding students of a deadline they have missed",
              "Explaining what replaces a class he cannot teach",
              "D", "main_idea",
              "He will be away on Tuesday: 'Instead, I've put an online module on the course site.' Thursday's "
              "class meets 'as usual', and the deadline is still ahead."),
            q("A student watches the video twice on Tuesday and takes the quiz on Thursday morning. What can be "
              "inferred?",
              "The student broke the rule about watching the video.",
              "The student may retake the quiz to raise the score.",
              "The student did the quiz after the deadline.",
              "The student completed the module as required.",
              "C", "inference",
              "The quiz must be finished 'by Wednesday at midnight', so Thursday morning is too late. The "
              "video may be watched 'as often as you like', and the quiz can be taken 'only once'."),
        ],
    },
    {
        "type": "talk",
        "subject": "History of technology",
        "voice": "F-AU",
        "script": (
            "Imagine you're the captain of a ship in the Mediterranean about a thousand years ago. How do you "
            "know which way you're heading? Well, by day you watch the coast and the sun, and at night you use "
            "the stars. That works fine until the sky clouds over. So what did captains do in winter, when it "
            "could be cloudy for weeks? Mostly, they stayed home. Ships sat in the harbor for months. Now, the "
            "magnetic compass changed that. It came from China, where people had known for centuries that a "
            "magnetic stone, left free to turn, always settles in the same direction. At first it was used on "
            "land, for things like laying out buildings, not for travel. But by the early eleven hundreds, "
            "Chinese sailors were using it at sea, and by the end of that century it shows up in European "
            "writings too. And here's what I want you to notice. The compass didn't make ships any faster or "
            "any bigger. What it gave sailors was confidence. They could hold a course under a gray sky, out of "
            "sight of land. So the sailing season grew longer, merchants could fit more voyages into a year, "
            "and trade expanded. Later, of course, the same little needle helped sailors cross whole oceans. "
            "But that's next week's story."
        ),
        "questions": [
            q("What is the talk mainly about?",
              "How an instrument freed sailors from relying on clear skies",
              "Why Chinese sailors reached Europe in the eleven hundreds",
              "How captains steered by the coast, the sun and the stars",
              "Why Mediterranean trade used to stop for the winter",
              "A", "main_idea",
              "The professor describes navigation before the compass and then how the compass let sailors "
              "'hold a course under a gray sky', which made the sailing season longer. Steering by the stars "
              "and the winter break are only the background."),
            q("Why does the professor describe what captains used to do in winter?",
              "To show the problem that the compass went on to solve",
              "To explain why ships of the time were built so small",
              "To suggest that sailors of the time lacked courage",
              "To compare Mediterranean captains with Chinese ones",
              "A", "function",
              "In cloudy winters captains 'stayed home. Ships sat in the harbor for months. Now, the magnetic "
              "compass changed that.'"),
            q("What can be inferred about the compass in Europe?",
              "It was invented there separately from the one in China.",
              "It is recorded there later than its first use at sea in China.",
              "It was first used there for laying out new buildings.",
              "It let European ships sail faster than Chinese ones.",
              "B", "inference",
              "'By the early eleven hundreds, Chinese sailors were using it at sea, and by the end of that "
              "century it shows up in European writings too.' Laying out buildings was its first use in China, "
              "and the compass 'didn't make ships any faster'."),
            q("According to the professor, how did the compass lead to more trade?",
              "Ships grew large enough to carry far more goods.",
              "Ships could sail in cloudy months, so a year held more trips.",
              "Ships could reach China directly across the open ocean.",
              "Merchants no longer had to hire experienced captains.",
              "B", "detail",
              "Sailors 'could hold a course under a gray sky... So the sailing season grew longer, merchants "
              "could fit more voyages into a year, and trade expanded.' The compass did not make ships 'any "
              "bigger'."),
        ],
    },
    {
        "type": "talk",
        "subject": "Psychology",
        "voice": "M-UK",
        "script": (
            "OK, quick question. Would you rather pick a dessert from a menu of five or a menu of fifty? Most "
            "of us would say fifty. More choice is better, right? Well, let me tell you about a famous study "
            "published in the year two thousand. Two psychologists, Sheena Iyengar and Mark Lepper, set up a "
            "tasting table in a grocery store. Sometimes the table had twenty-four kinds of jam. Sometimes it "
            "had only six. Now, the big display attracted more shoppers. People love to look. But when it came "
            "to actually buying, about thirty percent of the people who saw six jams bought a jar. With "
            "twenty-four jams? About three percent. So what's going on? One idea is that comparing takes "
            "effort, and when there's too much to compare, we give up and walk away. Another is regret. With "
            "twenty-three jams you didn't pick, it's easy to imagine that one of them was better. Now, I should "
            "be honest with you. Later studies haven't always found this effect. It seems to appear mainly when "
            "the options are hard to tell apart and you don't already know what you like. So I wouldn't say "
            "choice is bad. I'd say that past a certain point, adding options stops helping, and sometimes it "
            "gets in the way."
        ),
        "questions": [
            q("What is the main point of the talk?",
              "Shoppers buy more when a display is large and varied.",
              "A well-known experiment on choice has been proved wrong.",
              "People come to regret most of what they buy in stores.",
              "Beyond a certain number, extra options can make choosing harder.",
              "D", "main_idea",
              "The professor concludes that 'past a certain point, adding options stops helping, and sometimes "
              "it gets in the way'. Later studies limit the effect; they do not overturn it."),
            q("What does the professor imply about the display of twenty-four jams?",
              "It was visited by fewer shoppers than the small display.",
              "It led about a third of its visitors to buy a jar.",
              "It was better at drawing a crowd than at selling jam.",
              "It was taken away because it confused the shoppers.",
              "C", "inference",
              "'The big display attracted more shoppers', but only 'about three percent' of them bought a "
              "jar, against 'about thirty percent' at the table of six."),
            q("Why does the professor say, \"Now, I should be honest with you\"?",
              "To admit that he described the experiment wrongly",
              "To bring in evidence that limits the claim he has made",
              "To confess that he finds shopping difficult himself",
              "To warn that the next point will be on the exam",
              "B", "function",
              "He goes on: 'Later studies haven't always found this effect. It seems to appear mainly when the "
              "options are hard to tell apart and you don't already know what you like.'"),
            q("In which situation would the professor expect a large selection to cause the most difficulty?",
              "A regular customer looking for a favorite brand",
              "A shopper comparing six clearly different items",
              "An expert choosing among many familiar products",
              "A first-time buyer facing many very similar products",
              "D", "inference",
              "The effect appears 'mainly when the options are hard to tell apart and you don't already know "
              "what you like': many similar products and a buyer with no experience."),
        ],
    },
]

LISTENING_LOWER = [
    lcr("F-AU", "What's in your sandwich today?",
        "At half past twelve.",
        "Cheese and tomato.",
        "From the café downstairs.",
        "Three dollars and fifty cents.",
        "B", "'What's in...?' asks what the sandwich is made of. The other replies give a time, a place and a "
             "price."),
    lcr("M-UK", "Can you show me how to use this photocopier?",
        "It's next to the window.",
        "Sure. First, put your paper here.",
        "Ten copies, please.",
        "No, I didn't see the show.",
        "B", "The speaker asks for help, and 'Sure. First, put your paper here' agrees and starts to explain."),
    lcr("F-US", "Whose umbrella is this?",
        "It's raining outside.",
        "It's under the chair.",
        "Yes, it is.",
        "I think it's Bao's.",
        "D", "'Whose' asks about the owner."),
    lcr("M-AU", "How many students are in your art class?",
        "In the room by the stairs.",
        "On Tuesday afternoons.",
        "About twelve, I think.",
        "Paints and brushes.",
        "C", "'How many' needs a number. 'In the room by the stairs' gives a place and 'On Tuesday afternoons' "
             "a time."),
    lcr("F-UK", "I passed my driving test this morning!",
        "It starts at nine o'clock.",
        "Yes, I can drive you there.",
        "Congratulations! That's great news.",
        "Yes, please pass the salt.",
        "C", "The natural reply to good news is to congratulate the speaker."),
    lcr("M-US", "Do you want to walk or take the bus?",
        "Yes, I do.",
        "The bus stop is over there.",
        "He walks to work every day.",
        "Let's walk. It's a nice day.",
        "D", "A question with 'or' needs a choice, not 'yes'. 'Let's walk' chooses walking and gives a reason."),
    lcr("F-AU", "Why are you wearing a coat inside?",
        "It's a brown coat.",
        "Because the heater isn't working.",
        "I bought it last winter.",
        "Yes, I am.",
        "B", "'Why' needs a reason."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between two coworkers.",
        "voices": {"Man": "M-AU", "Woman": "F-US"},
        "script": [
            ("Man", "Hi, Noor. I wasn't at the training session on Monday. Did I miss a lot?"),
            ("Woman", "A little. Where were you?"),
            ("Man", "I had to visit a customer in another city. What was the training about?"),
            ("Woman", "The new system for booking meeting rooms. We all start using it next week."),
            ("Man", "Oh no. Is it difficult?"),
            ("Woman", "Not really. There's a short guide. I can send it to you."),
            ("Man", "Thanks. Could you also show me how it works?"),
            ("Woman", "Sure, but not today. I'm busy until five. How about tomorrow at ten?"),
            ("Man", "Perfect. I'll come to your desk."),
        ],
        "questions": [
            q("Why did the man miss the training session?",
              "He was visiting a customer.",
              "He was busy until five o'clock.",
              "He was booking a meeting room.",
              "He was at another training session.",
              "A", "detail",
              "'I had to visit a customer in another city.' It is the woman who is 'busy until five' today."),
            q("What will happen tomorrow at ten?",
              "The man will visit a customer.",
              "Everyone will start using the new system.",
              "The woman will go to a training session.",
              "The woman will show the man the system.",
              "D", "prediction",
              "He asks, 'Could you also show me how it works?' and she answers, 'How about tomorrow at ten?' "
              "Everyone starts using the system 'next week'."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement at a zoo.",
        "voice": "F-UK",
        "script": (
            "Hello, visitors! It is almost feeding time for our penguins. At two o'clock, the keepers will give "
            "them their lunch of fresh fish. You can watch from the big window next to the ice cream shop. The "
            "feeding takes about twenty minutes. Please do not knock on the glass, because loud noises scare "
            "the birds. After the feeding, a keeper will answer your questions. See you at the penguin pool!"
        ),
        "questions": [
            q("What is the announcement about?",
              "The opening of a new ice cream shop",
              "An animal feeding that people can watch",
              "A change in the zoo's opening hours",
              "A talk about fish that live in the ocean",
              "B", "main_idea",
              "'It is almost feeding time for our penguins... You can watch from the big window.'"),
            q("What does the speaker ask visitors not to do?",
              "Knock on the window",
              "Ask the keepers questions",
              "Stand near the ice cream shop",
              "Watch the penguins while they eat",
              "A", "detail",
              "'Please do not knock on the glass, because loud noises scare the birds.' Visitors are invited "
              "to watch and to ask questions afterward."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement at a company.",
        "voice": "M-US",
        "script": (
            "Good afternoon, everyone. This is a message for staff who take the five-thirty shuttle bus to the "
            "train station. The bus is stuck in traffic and will be about twenty minutes late today. Please do "
            "not wait outside in the cold. You can wait in the lobby, and the guard will tell you when the bus "
            "arrives. If you need to catch an early train, there is a city bus stop across the street. The "
            "six-thirty shuttle will leave at the normal time."
        ),
        "questions": [
            q("Why is the shuttle bus late?",
              "The driver is sick today.",
              "The weather is too cold.",
              "It left the train station late.",
              "It is stuck in heavy traffic.",
              "D", "detail",
              "'The bus is stuck in traffic and will be about twenty minutes late today.'"),
            q("Where should staff wait for the shuttle?",
              "In the lobby",
              "Outside the main door",
              "At the city bus stop",
              "At the train station",
              "A", "detail",
              "'Please do not wait outside in the cold. You can wait in the lobby.' The city bus stop is for "
              "people who cannot wait for the shuttle."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement in the staff canteen of a hospital.",
        "voice": "F-AU",
        "script": (
            "Attention, please, everyone. There is a change to today's lunch menu in the staff canteen. We are "
            "sorry, but there is no grilled fish today, because our oven is being repaired. Instead, we are "
            "serving rice with vegetables and a fried egg. The price is the same, five dollars. Soup and "
            "sandwiches are available as usual, and the coffee bar is open until four o'clock. Grilled fish "
            "will be back on the menu on Thursday. Thank you."
        ),
        "questions": [
            q("What is the speaker announcing?",
              "A higher price for lunch",
              "A new time for lunch",
              "The closing of the coffee bar",
              "A change to today's lunch",
              "D", "main_idea",
              "'There is a change to today's lunch menu': rice with vegetables is served instead of grilled "
              "fish, at the same price."),
            q("Why is there no grilled fish today?",
              "The fish was not delivered.",
              "The cook is away until Thursday.",
              "The oven is not working today.",
              "Too few people ordered it.",
              "C", "detail",
              "There is no grilled fish 'because our oven is being repaired'."),
        ],
    },
]

LISTENING_UPPER = [
    lcr("M-UK", "From what I hear, the editor wasn't exactly over the moon about our article.",
        "Great. I knew she'd love what we wrote.",
        "Yes, I hear she writes about astronomy.",
        "Right. She wants us to cut it by a third.",
        "She's been the editor for about a year now.",
        "C", "'Wasn't exactly over the moon' is understatement for 'disliked it'. 'Right. She wants us to cut it "
             "by a third' confirms this and adds the consequence. 'Great. I knew she'd love what we wrote' hears praise "
             "where there was none, and astronomy takes 'the moon' literally."),
    lcr("F-US", "So much for finishing early. The server's down again.",
        "Well done. I didn't expect you to finish so soon.",
        "That's far too much to pay for a server.",
        "Yes, it's been running perfectly all week.",
        "Typical. I suppose we'll be here till midnight.",
        "D", "'So much for...' means that a hope has been ruined, and 'Typical' shares the frustration. 'Well "
             "done' misses the irony and treats the work as finished, and 'running perfectly' contradicts "
             "'down again'."),
    lcr("M-AU", "You couldn't put in a good word for me with Professor Thackeray, could you?",
        "I'd be glad to. I'm seeing her on Friday.",
        "No, she didn't say a word about you.",
        "Thanks. Her recommendation should really help me.",
        "I couldn't think of the right word either.",
        "A", "'Put in a good word for me' means 'recommend me'. 'I'd be glad to' agrees to do so. 'Thanks' "
             "would be said by the person receiving the favor, and the other two replies take 'word' "
             "literally."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between an intern and his supervisor.",
        "voices": {"Woman": "F-UK", "Man": "M-US"},
        "script": [
            ("Woman", "Thanks for coming in, Rafael. You're halfway through your internship, so I wanted to "
                      "check in. First, your client summaries are excellent. Clear, accurate, no fuss."),
            ("Man", "Thank you. I really enjoy writing those."),
            ("Woman", "It shows. Now, the weekly reports. They do tend to reach me on Monday rather than "
                      "Friday."),
            ("Man", "Ah. I like to polish them over the weekend."),
            ("Woman", "I appreciate the care. But a rough report on Friday is worth more to me than a perfect "
                      "one on Monday. I brief the director first thing."),
            ("Man", "Understood. You'll have them by Friday from now on."),
            ("Woman", "Lovely. And in team meetings, I'd love to hear more from you. You clearly have ideas. "
                      "I've read them in your summaries."),
            ("Man", "I suppose I've been waiting to be asked."),
            ("Woman", "Consider yourself asked."),
        ],
        "questions": [
            q("What is the woman's attitude toward the man's habit of polishing his reports?",
              "She is annoyed that the reports still contain errors.",
              "She values the effort but wants the reports sooner.",
              "She thinks it explains why his summaries are so clear.",
              "She would like him to do it on Thursdays instead.",
              "B", "attitude",
              "'I appreciate the care. But a rough report on Friday is worth more to me than a perfect one on "
              "Monday.' She never mentions errors, and her praise for the summaries is a separate point."),
            q("What does the woman mean when she says, \"Consider yourself asked\"?",
              "She has asked the director to let him attend meetings.",
              "She is inviting him to speak up in meetings.",
              "She expects him to ask before he shares an idea.",
              "She wants his ideas in writing, as in his summaries.",
              "B", "function",
              "He says he has 'been waiting to be asked' to speak. Her reply is that invitation: 'in team "
              "meetings, I'd love to hear more from you'."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to a recorded announcement from a university office.",
        "voice": "M-AU",
        "script": (
            "This is a message from the Information Technology office. University email will be unavailable "
            "from ten o'clock this Saturday night until roughly six on Sunday morning while we move all "
            "accounts to a new server. Messages sent to you during that window won't be lost. They'll be held "
            "and delivered once service resumes. However, anything stored only in your drafts folder may not "
            "survive the move, so please send those items or save them elsewhere beforehand. If you're "
            "expecting something time-sensitive, such as a job offer or a submission receipt, we strongly "
            "advise giving the sender an alternative address. The online learning platform is not affected."
        ),
        "questions": [
            q("What is the speaker's main purpose?",
              "To help users get ready for a planned break in email service",
              "To apologize for messages that went missing over the last weekend",
              "To explain how to sign in to a new email account",
              "To announce that the learning platform is changing servers",
              "A", "purpose",
              "Email 'will be unavailable' on Saturday night, and the speaker explains what users should do "
              "'beforehand'. Nothing has been lost yet, and the learning platform 'is not affected'."),
            q("Which of these people most needs to act before Saturday night?",
              "Someone whose classmates will email her that night",
              "Someone who hands in coursework on the learning platform",
              "Someone who only reads email on weekday mornings",
              "Someone with a half-written message not yet sent",
              "D", "inference",
              "'Anything stored only in your drafts folder may not survive the move, so please send those items "
              "or save them elsewhere beforehand.' Incoming messages 'won't be lost', the outage ends on "
              "Sunday morning, and the learning platform is not affected."),
        ],
    },
    {
        "type": "talk",
        "subject": "Environmental science",
        "voice": "M-US",
        "script": (
            "If you've ever walked out of a city park on a summer evening and felt the air get warmer within a "
            "block or two, you've met today's topic in person. It's called the urban heat island effect: cities "
            "tend to be warmer than the countryside around them. It's hardly a new discovery, by the way. An "
            "amateur weather-watcher named Luke Howard measured it in London some two hundred years ago. So why "
            "does it happen? Partly it's the materials. Asphalt and dark roofs soak up sunlight all day, and "
            "then, crucially, they give that heat back after sunset. That's why the gap between city and "
            "countryside is usually widest at night, not at noon, which surprises people. Then there's what's "
            "missing. Plants cool the air as water evaporates from their leaves, so when you swap fields for "
            "pavement, you lose that free air conditioning. And tall buildings on narrow streets trap warmth "
            "that would otherwise escape to the sky. Finally, there's the heat we produce ourselves, from "
            "engines and, ironically, from air conditioners, which cool the inside of a building by dumping "
            "heat outside. So the hotter a city gets, the more it heats itself. What can planners do? Planting "
            "trees and using paler, more reflective surfaces both help. Neither is a miracle cure, but in a "
            "heat wave, even a degree or two matters."
        ),
        "questions": [
            q("What is the talk mainly about?",
              "How air conditioners have changed the design of cities",
              "What makes cities hotter than the land around them",
              "Why heat waves have become more common in recent years",
              "How an amateur first measured the weather in London",
              "B", "main_idea",
              "The professor defines the urban heat island effect ('cities tend to be warmer than the "
              "countryside around them') and then goes through its causes."),
            q("Why does the professor mention Luke Howard?",
              "To credit the person who named the effect",
              "To argue that amateurs measure weather better than experts",
              "To show how long the effect has been known",
              "To explain why London is warmer than other cities",
              "C", "function",
              "'It's hardly a new discovery, by the way. An amateur weather-watcher named Luke Howard measured "
              "it in London some two hundred years ago.' He is not said to have named it."),
            q("What does the professor imply that many people wrongly assume?",
              "That dark roofs cool down as soon as the sun sets",
              "That cities differ most from the countryside at midday",
              "That plants make the air around them warmer",
              "That tall buildings let heat escape to the sky",
              "B", "inference",
              "'The gap between city and countryside is usually widest at night, not at noon, which surprises "
              "people': they expect the opposite."),
            q("What would the professor most likely say about a plan to give a city's buildings paler roofs?",
              "It is worth doing, although its effect will be modest.",
              "It would put an end to the heat island effect.",
              "It would only help if air conditioners were banned as well.",
              "It would make the city warmer after sunset.",
              "A", "attitude",
              "Trees and 'paler, more reflective surfaces both help. Neither is a miracle cure, but in a heat "
              "wave, even a degree or two matters.'"),
        ],
    },
    {
        "type": "talk",
        "subject": "Paleontology",
        "voice": "F-UK",
        "script": (
            "Let me start with a slightly depressing fact. Almost nothing that has ever lived became a fossil. "
            "When an animal dies, it's normally eaten, or it rots, or the weather breaks down its bones. For a "
            "fossil to form, a whole chain of unlikely things has to go right. First, the body needs to be "
            "buried quickly, say, by mud at the bottom of a lake or by sand in a riverbed. That keeps "
            "scavengers away and cuts off oxygen, which slows decay. Even then, the soft parts usually vanish. "
            "It's the hard parts, bones, teeth, and shells, that last. Next, over a very long time, water "
            "moving through the sediment carries dissolved minerals into the tiny spaces inside a bone. Bit by "
            "bit, the minerals fill those spaces and may replace the original material, until what's left is, "
            "in effect, a copy in stone. And we're not done. That stone has to survive millions of years "
            "underground, and then erosion has to bring it back to the surface just when somebody happens to "
            "walk by. Now, think about what that means for the evidence. Which creatures are we most likely to "
            "find? Those with hard parts that lived in or near water. A jellyfish, or a bird in a mountain "
            "forest, had far worse odds. So the fossil record isn't a photograph of past life. It's more like a "
            "guest list with most of the names missing."
        ),
        "questions": [
            q("What is the talk mainly about?",
              "Where scientists should dig to find new fossils",
              "How minerals turn an animal's soft parts into stone",
              "Why fossils are rare and what that means for the evidence",
              "How scientists work out the age of a fossil",
              "C", "main_idea",
              "The professor walks through the 'chain of unlikely things' a fossil needs and then asks 'what "
              "that means for the evidence': the fossil record is very incomplete."),
            q("Why does the professor say, \"And we're not done\"?",
              "To remind students that the topic continues next week",
              "To show that scientists still argue about how minerals form",
              "To introduce a second way in which soft parts are preserved",
              "To signal that a fossil must get past still more obstacles",
              "D", "function",
              "She has described burial and mineral replacement; she adds that the stone 'has to survive "
              "millions of years underground, and then erosion has to bring it back to the surface'."),
            q("Which animal would the professor consider most likely to be found as a fossil?",
              "A soft-bodied animal that drifted far out in the open sea",
              "A small bird that nested in a mountain forest",
              "A shelled animal that lived on a muddy lake bottom",
              "A large animal that died on a dry, windy plain",
              "C", "inference",
              "We are most likely to find 'those with hard parts that lived in or near water', buried quickly "
              "'by mud at the bottom of a lake'. On dry land 'the weather breaks down' the bones."),
            q("What does the professor mean by comparing the fossil record to \"a guest list with most of the "
              "names missing\"?",
              "Known fossils are a small, unrepresentative sample of past life.",
              "Most fossils have been dug up but not yet named.",
              "Many fossils collected in the past have since been lost.",
              "Fossils tell us who lived but not what they looked like.",
              "A", "function",
              "The record 'isn't a photograph of past life': most organisms left no fossil, and those that did "
              "were mainly ones with hard parts that lived in or near water."),
        ],
    },
]

# ===============================================================================================================
# WRITING
# ===============================================================================================================
WRITING = {
    "build": [
        build("Can I borrow your calculator for the quiz?",
              "Sorry, I do not have one with me.",
              ["I", "do not", "have", "one", "with me"], "negation", prefix="Sorry,"),
        build("The new climbing wall at the gym is finally open.",
              "Do we need to book a time in advance?",
              ["do", "we", "need to", "book", "a time", "in advance"], "yes_no_question"),
        build("I finally booked my flight home for the winter break.",
              "Which airport are you flying out of?",
              ["which", "airport", "are", "you", "flying"], "wh_question", suffix="out of?"),
        build("How is your new part-time job going?",
              "It is much easier than my last one.",
              ["it is", "much", "easier", "than", "my last", "one"], "comparison"),
        build("Why can't we use the computer lab this afternoon?",
              "New software is being installed on all the machines.",
              ["is being", "installed on", "all", "the machines"], "passive", prefix="New software"),
        build("I need to pick up my transcript before Friday.",
              "Can you tell me how long the office stays open?",
              ["can you", "tell me", "how long", "the office", "stays", "open"], "embedded_question",
              extra="does"),
        build("My advisor wants me to apply for the exchange program.",
              "Have you decided whether you will apply this year?",
              ["have", "you", "decided", "whether", "you will", "apply this year"], "perfect"),
        build("Who should I ask about the lab schedule?",
              "Talk to the assistant who manages the equipment bookings.",
              ["talk to", "the assistant", "who", "manages", "the equipment", "bookings"], "relative_clause",
              extra="manage"),
        build("The bus to the airport takes more than an hour.",
              "We would get there faster if we took the train.",
              ["get there faster", "if", "we", "took", "the train"], "conditional", prefix="We would"),
        build("You look annoyed. What happened?",
              "Nobody told me that the meeting had been moved to another room.",
              ["nobody", "told me", "that", "the meeting", "had been", "moved", "to another", "room"],
              "passive", extra="have been"),
    ],
    "email": {
        "scenario": (
            "You are a second-year psychology student. In a lecture last week, Professor Marlowe mentioned that "
            "her research lab is studying how people learn new words and that it sometimes takes student "
            "volunteers. You have never worked in a lab, but you did well in her statistics course last year, "
            "and you are free two afternoons a week. You decide to write to Professor Marlowe to ask about "
            "volunteering as an assistant in her lab."
        ),
        "to": "Professor Marlowe",
        "subject": "Volunteering in your research lab",
        "bullets": [
            "Explain why you are interested in the lab's research.",
            "Describe the skills or experience you could bring.",
            "Ask what you should do to be considered.",
        ],
        "model": """
Dear Professor Marlowe,

My name is Wen Zhou, and I am a second-year student in your Tuesday lecture. Last week you mentioned that your lab studies how people learn new words and that it sometimes accepts student volunteers. I would very much like to help.

I am interested in this research because I learned English as a teenager, and I have often wondered why some words stayed in my memory while others disappeared. I would love to see how such questions are tested.

Although I have not worked in a lab before, I earned an A in your statistics course last year and am comfortable with spreadsheets. I am also careful and reliable, and I am free on Monday and Thursday afternoons.

Could you tell me what I should do to be considered? I would be glad to send my transcript or to visit you during your office hours.

Thank you for your time.

Sincerely,
Wen Zhou
""".strip(),
    },
    "discussion": {
        "course": "labor economics",
        "professor": {
            "name": "Dr. Moreno",
            "post": (
                "This week we are examining how young people enter the job market. In many industries, students "
                "work as interns for several months without pay. Supporters say that unpaid internships give "
                "beginners experience and contacts that they could not get otherwise. Critics answer that only "
                "students with family money can afford to work for free, so these positions make inequality "
                "worse. What is your view? Should unpaid internships be allowed, or should employers be "
                "required to pay every intern? Why?"
            ),
        },
        "students": [
            {
                "name": "Paloma",
                "post": (
                    "I think unpaid internships should be allowed. A small organization, such as a local museum "
                    "or a charity, often has no budget for extra staff. If the law forced it to pay, it would "
                    "simply stop taking interns, and students would lose a chance to learn. Some experience "
                    "without pay is better than no experience at all."
                ),
            },
            {
                "name": "Gideon",
                "post": (
                    "I disagree. Unpaid positions are open only to people who can afford them. My cousin turned "
                    "down an unpaid internship in another city because she could not cover the rent there. The "
                    "student who took it was not more talented, just richer. That is not a fair way to start a "
                    "career."
                ),
            },
        ],
        "model": (
            "In my opinion, unpaid internships should not be allowed, except for very short ones of a week or "
            "two. I agree with Gideon that they shut out talented students who cannot afford to work for free. "
            "Paloma is right that small organizations have little money, but I do not think free labor is the "
            "answer. Instead, universities or local governments could offer small grants so that museums and "
            "charities can pay their interns at least the minimum wage. I would also add a point that has not "
            "been mentioned: pay changes how interns are treated. When a company spends money on an intern, it "
            "has a reason to train that person properly and to give him or her meaningful tasks rather than a "
            "pile of photocopying. For these reasons, I believe paid internships are fairer for students and, "
            "in the end, more useful for employers as well."
        ),
    },
}

# ===============================================================================================================
# SPEAKING
# ===============================================================================================================
SPEAKING = {
    "repeat": {
        "scenario": (
            "You are learning how to work safely in a teaching laboratory. Listen to the lab instructor and "
            "repeat what he says. Repeat only once."
        ),
        "picture": "A teaching laboratory with long benches, a row of sinks, safety goggles on hooks and "
                   "shelves beside the door.",
        "voice": "M-AU",
        "sentences": [
            "Always wear your safety goggles in the lab.",
            "Please tie back long hair before you begin.",
            "Never eat or drink anything at the lab benches.",
            "Please keep your bags and coats on the shelves beside the door.",
            "Wash your hands with soap and water at the end of each session.",
            "If you break any glass, tell me right away and do not pick it up with your hands.",
            "When the class is over, make sure that every gas tap is closed and that your bench is clean and "
            "dry.",
        ],
    },
    "interview": {
        "topic": "learning new skills and hobbies",
        "scenario": (
            "You have agreed to take part in a research study about learning new skills and hobbies. You will "
            "have a short online interview with a researcher. The researcher will ask you some questions."
        ),
        "voice": "F-US",
        "questions": [
            {
                "kind": "event",
                "q": (
                    "Thank you for taking part today. Let's start with your own experience. Think about a skill "
                    "or hobby that you started learning recently, or one that you learned in the past. What was "
                    "it, and how did you go about learning it?"
                ),
                "model": (
                    "A skill I started learning last year is cooking. When I moved into a shared apartment for "
                    "university, I realized that I could only make instant noodles and fried eggs. So I asked "
                    "my mother to send me three simple family recipes, and I practiced one of them every "
                    "weekend. At first the results were terrible. I burned the rice twice, and my roommates "
                    "laughed at me. But I also watched short videos online to see the techniques, and little by "
                    "little my food improved. Now I can cook about ten dishes, and I sometimes make dinner for "
                    "the whole apartment. It has saved me a lot of money, too."
                ),
            },
            {
                "kind": "life",
                "q": (
                    "Thanks for sharing that. Some people like to learn a new skill by taking a class with a "
                    "teacher, while others prefer to teach themselves with videos or books. Which way suits "
                    "you better, and why?"
                ),
                "model": (
                    "For most things, teaching myself suits me better. The main reason is flexibility. With "
                    "online videos, I can study late at night or early in the morning, and I can repeat a "
                    "difficult part as many times as I need without feeling embarrassed. It is also much "
                    "cheaper than paying for a course. However, I think it depends on the skill. When I tried "
                    "to learn the guitar alone, I developed bad habits with my left hand, and nobody was there "
                    "to correct me. So for physical skills like music or sports, I would choose a teacher, at "
                    "least at the beginning. For everything else, I prefer to learn on my own."
                ),
            },
            {
                "kind": "opinion",
                "q": (
                    "Now I'd like to ask for your opinion. Some people say that it is much harder to learn a "
                    "new skill as an adult than as a child. Do you agree or disagree? Why?"
                ),
                "model": (
                    "I partly disagree. It is true that children seem to pick up some things, such as the "
                    "pronunciation of a foreign language, more easily than adults. They also have more free "
                    "time and are not afraid of making mistakes. But adults have advantages of their own. They "
                    "know how they learn best, they can plan their practice, and they usually choose a skill "
                    "because they really want it, not because their parents decided for them. My father started "
                    "swimming lessons at fifty, and after one year he could swim a kilometer. So I think the "
                    "real obstacle for adults is not ability. It is a lack of time and the fear of looking "
                    "foolish."
                ),
            },
            {
                "kind": "opinion",
                "q": (
                    "Here is my final question. Do you think employers should give their workers paid time to "
                    "learn new skills, even skills that are not directly connected to their jobs? Why or why "
                    "not?"
                ),
                "model": (
                    "Yes, I think employers should do this, at least for a few hours each month. First, a skill "
                    "that looks unrelated today may become useful tomorrow. For example, an accountant who "
                    "studies photography might later help with the company's website. Second, learning "
                    "something new keeps people curious and reduces boredom, and workers who feel that their "
                    "company invests in them are less likely to leave. Of course, there must be limits. A small "
                    "business cannot let its employees study all week, and the worker should explain what he or "
                    "she wants to learn. But within reasonable limits, I believe paid learning time benefits "
                    "both the worker and the employer."
                ),
            },
        ],
    },
}

FORM = {
    "number": 8,
    "theme": "Third places and gut bacteria; the compass, too many choices, heat islands, fossils",
    "reading": {"router": READING_ROUTER, "lower": READING_LOWER, "upper": READING_UPPER},
    "listening": {"router": LISTENING_ROUTER, "lower": LISTENING_LOWER, "upper": LISTENING_UPPER},
    "writing": WRITING,
    "speaking": SPEAKING,
}
