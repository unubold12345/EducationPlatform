"""TOEFL iBT practice test 12. Same structure as form01.py; content plan: AUTHORING.md, section 7, "Form 12"."""

from common import build, lcr, q

# ===============================================================================================================
# READING
# ===============================================================================================================
READING_ROUTER = [
    {
        "type": "complete_words",
        "subject": "Physics",
        "text": (
            "Gravity is the force that pulls all objects toward one another. "
            "The mo[re] mass a[n] object h[as], the stro[nger] its pu[ll] on ot[her] things. "
            "This expl[ains] why w[e] stay o[n] the gro[und] and why a ball thrown into the air falls back down. "
            "Gravity also becomes weaker as the distance between two objects grows. "
            "On a larger scale, the Sun's gravity holds the planets in their orbits."
        ),
    },
    {
        "type": "complete_words",
        "subject": "Economics",
        "text": (
            "A public good is something that everyone can use and that does not run out when more people use it. "
            "Street lig[hts] are a[n] example, bec[ause] one per[son] can u[se] them wit[hout] leaving le[ss] for "
            "others. "
            "Private comp[anies] rarely sup[ply] such go[ods] because they cannot easily charge the people who "
            "benefit. "
            "As a result, governments usually pay for public goods, such as lighthouses and flood defenses, with "
            "money from taxes."
        ),
    },
    {
        "type": "daily_life",
        "format": "notice",
        "heading": "Read a notice in the lobby of an apartment building.",
        "text": """
MERIDIAN COURT - NOTICE TO RESIDENTS
New package lockers

From Monday, February 1, couriers will put your packages in the gray lockers beside the mailboxes. They will no longer leave them at the front desk.

- When a package arrives, a six-digit code is sent to your phone.
- Type the code on the locker screen, and the door opens.
- Please collect packages within three days. After that, they are moved to the building office, which is open on weekdays from 9 a.m. to 5 p.m.
""".strip(),
        "questions": [
            q("A package is placed in a locker on a Tuesday, and its owner returns from a trip that Thursday. Where "
              "will the package most likely be?",
              "Still inside the locker",
              "In the building office",
              "Behind the front desk",
              "Back with the courier",
              "A", "inference",
              "'Please collect packages within three days. After that, they are moved to the building office'. "
              "Thursday is only two days after Tuesday, so the package has not been moved. Couriers 'will no "
              "longer leave them at the front desk'."),
            q("What does the notice indicate about the building office?",
              "It sends the six-digit codes to residents' phones.",
              "It stands beside the mailboxes in the lobby.",
              "It cannot be visited on weekends.",
              "It will stop taking in packages on February 1.",
              "C", "inference",
              "The office 'is open on weekdays from 9 a.m. to 5 p.m.', so it is shut on Saturdays and Sundays. The lockers, "
              "not the office, are 'beside the mailboxes', and the office still takes packages that were not "
              "collected in time."),
        ],
    },
    {
        "type": "daily_life",
        "format": "email",
        "heading": "Read an email.",
        "text": """
To: Liang Baptiste
From: Tessera Learning
Subject: Your certificate for Data Analysis Basics

Dear Liang,

You have completed five of the six units of Data Analysis Basics. To earn your certificate, you must finish Unit 6 and pass the final quiz by Sunday, March 14, when your access to the course ends.

The quiz has 20 questions, and the pass mark is 70 percent. You may take it up to three times, and only your best score counts.

If you need more time, you can add 30 days of access for $15. This extension must be bought before your access ends. After that, the only option is to enroll again at the full price, although the work you have already done will be saved.

Good luck!
The Tessera Learning Team
""".strip(),
        "questions": [
            q("What is true of Liang at the time of the email?",
              "He has taken the final quiz once and failed it.",
              "He has one more unit of the course left to finish.",
              "He has paid $15 for thirty more days of access.",
              "He has lost his access to the course materials.",
              "B", "inference",
              "'You have completed five of the six units', and he 'must finish Unit 6'. The extension is offered "
              "only 'If you need more time', so his access has not ended yet, and nothing says that he has "
              "taken the quiz."),
            q("A learner scores 60, 75, and 65 percent on three attempts at the final quiz. What is the result?",
              "The learner fails, because the last score is the one that counts.",
              "The learner fails, because the average is below the pass mark.",
              "The learner passes, because one score is above the pass mark.",
              "The learner passes, but only after paying for a fourth attempt.",
              "C", "inference",
              "'the pass mark is 70 percent. You may take it up to three times, and only your best score "
              "counts.' The best score, 75 percent, is above the pass mark."),
            q("What does the email say about learners whose access ends before they finish?",
              "They can still add 30 days of access for $15.",
              "They must pay for the whole course again.",
              "They have to work through all six units again.",
              "They get a certificate for five units.",
              "B", "detail",
              "The extension 'must be bought before your access ends. After that, the only option is to enroll "
              "again at the full price, although the work you have already done will be saved', so the units "
              "are not repeated."),
        ],
    },
    {
        "type": "daily_life",
        "format": "text_messages",
        "heading": "Read a chain of text messages.",
        "text": """
Zofia (4:12 p.m.): Potluck at my place on Saturday at 7! So far we have two salads and Darius's lamb stew. Nobody has offered a dessert yet.
Hoang (4:15 p.m.): I can make my lemon cake. Should I bring drinks too?
Zofia (4:16 p.m.): Just the cake! Tevita is bringing juice. But could you bring a few forks? I only have six, and there will be ten of us.
Hoang (4:18 p.m.): Sure. I'll bring eight to be safe.
""".strip(),
        "questions": [
            q("What can be inferred about the dinner on Saturday?",
              "Zofia expects eight guests besides herself.",
              "Zofia has four forks fewer than she needs.",
              "Hoang will bring fewer forks than are needed.",
              "Tevita has agreed to bring the dessert.",
              "B", "inference",
              "'I only have six, and there will be ten of us', so four forks are missing. Hoang will 'bring "
              "eight to be safe', which is more than enough. Ten people means nine guests besides Zofia, and "
              "Tevita 'is bringing juice'."),
            q("What will Hoang take to the dinner on Saturday?",
              "A lemon cake and some juice",
              "Two salads and a lemon cake",
              "Some juice and eight forks",
              "A lemon cake and some forks",
              "D", "detail",
              "He offers the cake, and to his question about drinks Zofia answers, 'Just the cake! Tevita is "
              "bringing juice. But could you bring a few forks?' He agrees: 'I'll bring eight to be safe.'"),
        ],
    },
    {
        "type": "daily_life",
        "format": "instructions",
        "heading": "Read an instruction leaflet.",
        "text": """
BREVIK BOOKCASE (5 SHELVES) - ASSEMBLY

In the box: two side panels, five shelves, one back panel, eight screws, twelve shelf pegs, one wall strap. You will also need a screwdriver.

1. Lay one side panel flat on the floor. Screw the top and bottom shelves to it.
2. Place the second side panel on top and screw it down. Tighten every screw by hand. An electric drill can split the wood.
3. Press the back panel into the grooves. Then stand the bookcase upright. This step needs two people.
4. Push the pegs into the holes at the heights you want, and rest the three middle shelves on them.
5. Before loading any books, fix the bookcase to a wall with the strap. Put your heaviest books at the bottom.
""".strip(),
        "questions": [
            q("Which of the following does NOT come in the box?",
              "The pegs for the shelves",
              "The strap for the wall",
              "The panel for the back",
              "The tool for the screws",
              "D", "negative",
              "The box holds 'one back panel, eight screws, twelve shelf pegs, one wall strap'. The leaflet adds, "
              "'You will also need a screwdriver', which is therefore not supplied."),
            q("What can be inferred about the three middle shelves?",
              "The owner decides how far apart they are.",
              "They are screwed to the two side panels.",
              "They have to go in before the back panel.",
              "They are meant to carry the heaviest books.",
              "A", "inference",
              "'Push the pegs into the holes at the heights you want, and rest the three middle shelves on "
              "them.' Only the top and bottom shelves are screwed on, the back panel goes in at step 3, and the "
              "heaviest books belong 'at the bottom'."),
            q("According to the leaflet, which job needs a second person?",
              "Screwing on the second side panel",
              "Fixing the bookcase to a wall",
              "Standing the bookcase upright",
              "Fitting the three middle shelves",
              "C", "detail",
              "Step 3 reads, 'Press the back panel into the grooves. Then stand the bookcase upright. This step "
              "needs two people.' The second side panel belongs to step 2, the middle shelves to step 4 and "
              "the wall strap to step 5."),
        ],
    },
    {
        "type": "academic",
        "subject": "Social history",
        "title": "Moving the Clock",
        "paragraphs": [
            "Twice a year, people in dozens of countries reset their clocks, one hour forward in spring and back "
            "again in autumn. The practice, known as daylight saving time, shifts an hour of daylight from "
            "morning to evening. A British builder named William Willett campaigned for it "
            "in the early 1900s, annoyed that people slept through bright summer mornings. Yet it was war that "
            "made it law. In 1916 Germany adopted the measure to conserve coal, and Britain followed within "
            "weeks.",
            "Supporters point to several benefits. Lighter evenings give people more time for sports and "
            "shopping after work, which pleases shop owners and the leisure industry. For decades the change was "
            "also said to save energy, since homes need less artificial light. "
            "Modern studies, however, suggest that these savings are small at best, partly because extra heating "
            "and air conditioning can cancel out what is saved on lighting.",
            "The drawbacks have become harder to ignore. Losing an hour of sleep in spring disturbs "
            "the body's internal clock, and researchers have reported a brief rise in road accidents in the days "
            "that follow. Farmers, often imagined to be the main supporters, have in fact tended to oppose the "
            "change, because cows do not follow the clock. Such objections help explain why several "
            "countries have abandoned the practice.",
        ],
        "questions": [
            q("What is the passage mainly about?",
              "How a clock-changing practice began and how it has been judged",
              "How a clock-changing practice spread from farms to the cities",
              "Why a clock-changing practice saves more energy than it once did",
              "How one man's campaign changed the clocks of two countries",
              "A", "main_idea",
              "Paragraph 1 tells how daylight saving time began, paragraph 2 opens 'Supporters point to several "
              "benefits', and paragraph 3 begins 'The drawbacks have become harder to ignore'. Willett only "
              "'campaigned for it', the energy savings 'are small at best', and farmers 'have in fact tended to "
              "oppose the change'."),
            q("According to the passage, what bothered William Willett?",
              "Factories were burning too much coal.",
              "Shops had to close while it was still light.",
              "Farm animals could not adjust to the clock.",
              "Daylight went unused while people slept.",
              "D", "factual",
              "Willett was 'annoyed that people slept through bright summer mornings'. Coal was Germany's "
              "reason in 1916, shop owners are only said to be pleased by lighter evenings, and the cows are "
              "the farmers' objection."),
            q('The word "measure" in the passage is closest in meaning to',
              "amount", "standard", "policy", "instrument",
              "C", "vocabulary",
              "Here a measure is an official step taken for a purpose: 'Germany adopted the measure to conserve "
              "coal'. The word points back to the practice of changing the clocks, not to a quantity or a tool."),
            q("What can be inferred about the energy saved by daylight saving time?",
              "It is probably greater now than it was in 1916.",
              "It comes largely from homes that use less heating.",
              "It may be offset by energy used for other purposes.",
              "It probably explains why the practice survives.",
              "C", "inference",
              "The savings 'are small at best, partly because extra heating and air conditioning can cancel out "
              "what is saved on lighting': less is spent on light, but more on something else."),
            q("Why does the author mention farmers?",
              "To show that support is lacking where readers might expect it",
              "To correct a common belief about who first proposed the idea",
              "To give an example of a group that gains from lighter evenings",
              "To explain why the change is harder on animals than on people",
              "A", "purpose",
              "Farmers are 'often imagined to be the main supporters' but 'have in fact tended to oppose the "
              "change'. The idea was promoted by Willett, a builder, and lighter evenings are said to please "
              "'shop owners and the leisure industry'."),
        ],
    },
]

READING_LOWER = [
    {
        "type": "complete_words",
        "subject": "Geography",
        "text": (
            "The Amazon River in South America carries more water than any other river in the world. "
            "It beg[ins] in t[he] mountains o[f] Peru a[nd] flows ea[st] across Brazil to the Atlantic Ocean. "
            "Many smaller riv[ers] meet i[t] along t[he] way, a[nd] it gr[ows] wider and wider. "
            "In the rainy season, some parts are so wide that a person on one bank cannot see the other side. "
            "River dolphins and thousands of kinds of fish live in its warm, brown water."
        ),
    },
    {
        "type": "daily_life",
        "format": "schedule",
        "heading": "Read a notice on the door of a café.",
        "text": """
THE TIN WHISTLE CAFÉ
New opening hours from Monday, October 4

Monday to Friday: 7:00 a.m. - 4:00 p.m.
Saturday: 8:00 a.m. - 2:00 p.m.
Sunday: closed

We now open one hour earlier on weekdays, so you can get your coffee before work. We are sorry, but we no longer open on Sundays.

The kitchen stops making hot food 30 minutes before closing time. Cakes and drinks are sold until we close.
""".strip(),
        "questions": [
            q("What is new about the café's weekday hours?",
              "It closes one hour later in the afternoon.",
              "It opens earlier in the morning.",
              "It sells hot food until 4:00 p.m.",
              "It is closed on Mondays.",
              "B", "detail",
              "'We now open one hour earlier on weekdays, so you can get your coffee before work.'"),
            q("What can a customer buy at 1:45 p.m. on a Saturday?",
              "Nothing, because the café has closed",
              "Anything on the menu",
              "A drink and a piece of cake",
              "A hot meal, but no drinks",
              "C", "inference",
              "On Saturday the café closes at 2:00 p.m., and 'The kitchen stops making hot food 30 minutes "
              "before closing time', that is, at 1:30. 'Cakes and drinks are sold until we close.'"),
        ],
    },
    {
        "type": "daily_life",
        "format": "email",
        "heading": "Read an email.",
        "text": """
To: Eastside Volleyball Club (adult team)
From: Coach Wanjiru
Subject: Practice change next week

Hi everyone,

Our practice schedule is different next week. The city needs the Fenwick Street gym for a basketball tournament, so we cannot train there on Tuesday.

Instead, we will practice on Wednesday, May 12, from 7:00 to 8:30 p.m. at Thornfield Sports Hall. It is next to the swimming pool on Lund Road. You can park there for free after 6:00 p.m.

Thursday practice stays the same: 7:00 p.m. at the Fenwick Street gym.

Please bring your own water bottle on Wednesday, because the hall has no drinking fountain. If you cannot come, send me a text message by Tuesday evening.

See you on the court!
Coach Wanjiru
""".strip(),
        "questions": [
            q("Why did the coach write this email?",
              "To move both practices to another gym",
              "To change the time of Thursday practice",
              "To invite players to a city tournament",
              "To move one practice to another day and place",
              "D", "purpose",
              "'we cannot train there on Tuesday. Instead, we will practice on Wednesday, May 12, from 7:00 to "
              "8:30 p.m. at Thornfield Sports Hall.' Thursday practice 'stays the same'."),
            q("Why can't the team use the Fenwick Street gym on Tuesday?",
              "It is needed for another event.",
              "Its floor is being repaired that week.",
              "The coach will be away that day.",
              "It closes at 6:00 p.m. on Tuesdays.",
              "A", "detail",
              "'The city needs the Fenwick Street gym for a basketball tournament.'"),
            q("What should players take with them on Wednesday?",
              "Money for the parking lot",
              "Something to drink",
              "A ball for the game",
              "A swimsuit and a towel",
              "B", "detail",
              "'Please bring your own water bottle on Wednesday, because the hall has no drinking fountain.' "
              "Parking is 'free after 6:00 p.m.'"),
        ],
    },
]

READING_UPPER = [
    {
        "type": "complete_words",
        "subject": "Environmental studies",
        "text": (
            "Sustainable development means meeting the needs of people today without damaging the ability of "
            "future generations to meet their own needs. "
            "Its suppo[rters] often desc[ribe] connected ai[ms]: lasting econ[omic] growth, gre[ater] social "
            "fair[ness], and car[eful] protection o[f] nature. "
            "A fac[tory] that bri[ngs] jobs but poisons the local river serves the first aim at the expense "
            "of the third. "
            "The idea became widely known after a United Nations report used it in 1987."
        ),
    },
    {
        "type": "academic",
        "subject": "Urban design",
        "title": "Paths That Nobody Planned",
        "paragraphs": [
            "Walk across almost any park or campus and you will find them: narrow strips of bare earth cutting "
            "across a lawn, often within sight of a paved walkway. Urban designers call these "
            "tracks desire paths. Nobody builds them. They emerge when enough people reject the official route "
            "in favor of a shorter one, until the grass gives up.",
            "For a long time such paths were treated as a nuisance, the work of careless pedestrians who had to "
            "be corrected with fences, hedges, or signs. These barriers seldom succeed for long. Walkers simply "
            "go around them, and a new scar appears a few steps away. A growing number of planners therefore "
            "read the worn track differently: as a record of how a space is actually used, not how its designer "
            "assumed it would be.",
            "Some have turned this insight into a method. Several universities have opened new lawns without "
            "walkways, waited for students to wear their own routes into the grass, and only then laid "
            "paving along those lines. The approach has its limits, however. A route that suits the able-bodied "
            "majority may be too steep for a wheelchair, and the shortest line may cross ground that floods. A "
            "desire path shows where people want to go, not everything a good route must provide.",
        ],
        "questions": [
            q("Which statement best expresses the main idea of the passage?",
              "Fences and hedges, though disliked, usually cure a worn lawn.",
              "Planners have largely stopped laying out walkways in advance.",
              "Worn tracks say more about careless walkers than about design.",
              "Informal tracks give designers useful, if incomplete, guidance.",
              "D", "main_idea",
              "Planners now read the worn track 'as a record of how a space is actually used', and some pave "
              "along it, but 'The approach has its limits': a desire path shows 'where people want to go, not "
              "everything a good route must provide'. Barriers 'seldom succeed for long'."),
            q("What can be inferred about the fences, hedges, and signs mentioned in the passage?",
              "They are favored by a growing number of planners.",
              "They show how a space is really being used.",
              "They tend to move the damage instead of ending it.",
              "They work once walkers have learned to respect them.",
              "C", "inference",
              "'Walkers simply go around them, and a new scar appears a few steps away': the grass is still worn "
              "bare, only in another place. It is the worn track, not the barrier, that 'a growing number of "
              "planners' read as a record of use."),
            q('The word "nuisance" in the passage is closest in meaning to',
              "hazard", "offense", "annoyance", "curiosity",
              "C", "vocabulary",
              "A nuisance is something that annoys or causes trouble. The paths were blamed on 'careless "
              "pedestrians who had to be corrected', which shows irritation and not fear or wonder."),
            q("Why does the author describe universities that opened lawns without walkways?",
              "To illustrate how students were persuaded to keep to official routes",
              "To illustrate how observed behavior can decide where paving goes",
              "To show how planners test which barriers walkers will respect",
              "To give an example of a design that ignores how a space is used",
              "B", "purpose",
              "The example follows 'Some have turned this insight into a method': the universities 'waited for "
              "students to wear their own routes into the grass, and only then laid paving along those lines'."),
            q("According to the passage, why might a desire path be unsuitable as a paved route?",
              "Some people could not manage its slope.",
              "It shows what designers assumed, not what walkers do.",
              "It rarely leads where people actually want to go.",
              "The official walkway is usually the shorter one.",
              "A", "factual",
              "'A route that suits the able-bodied majority may be too steep for a wheelchair.' The official "
              "route is the longer one, the track records how a space 'is actually used', and a desire path "
              "'shows where people want to go'."),
        ],
    },
]

# ===============================================================================================================
# LISTENING
# ===============================================================================================================
LISTENING_ROUTER = [
    lcr("M-US", "Whose handwriting is this on the whiteboard?",
        "It looks like the lab assistant's.",
        "I wrote to her about it last week.",
        "It's the board next to the door.",
        "With a blue marker, I think.",
        "A", "'Whose' asks for a person, and 'It looks like the lab assistant's' names one. 'I wrote to her' "
             "only repeats the idea of writing, 'the board next to the door' says which board is meant, and "
             "'With a blue marker' says what was used to write."),
    lcr("F-UK", "Has the technician had a look at the dishwasher yet?",
        "Yes, I looked for it in the kitchen.",
        "He can't come until Thursday.",
        "It takes about an hour per load.",
        "No, I haven't washed them yet.",
        "B", "'He can't come until Thursday' means that he has not come so far and says when the technician will come. 'I looked "
             "for it' is about the speaker, not the technician, 'an hour per load' describes the machine, and "
             "'I haven't washed them' is about dishes."),
    lcr("M-AU", "Feel free to use my desk while I'm away next week.",
        "Thanks. I might just do that.",
        "No, I wasn't away last week.",
        "It was free, so I took two of them.",
        "Yes, you can use mine next week.",
        "A", "The speaker is making an offer, and 'Thanks. I might just do that' accepts it. 'I wasn't away last "
             "week' answers a question about the past, 'It was free' takes 'free' as costing nothing, and 'you "
             "can use mine' turns the offer round."),
    lcr("F-US", "Why did they move the seminar to the basement?",
        "About a month ago, I believe.",
        "Take the stairs at the end of the hall.",
        "Yes, I found it very moving.",
        "The upstairs room was double-booked.",
        "D", "'Why' needs a reason: 'The upstairs room was double-booked.' 'About a month ago' gives a time, "
             "the stairs tell someone the way, and 'very moving' uses 'move' with another meaning."),
    lcr("M-UK", "I keep getting an error message when I try to pay online.",
        "It's about thirty dollars a month.",
        "I got the message from her yesterday.",
        "Yes, you can pay by card or in cash.",
        "Try a different browser.",
        "D", "The speaker has a problem, and 'Try a different browser' suggests a way around it. "
             "The price was not asked for, 'the message from her' is a different kind of message, and 'by card "
             "or in cash' answers a question about ways of paying."),
    lcr("F-AU", "How long is the exhibition on for?",
        "It's about two hundred meters long.",
        "Until the end of the month, I believe.",
        "It opened early this morning.",
        "It's on the second floor.",
        "B", "'How long is the exhibition on for?' asks when it will end: 'Until the end of the month'."
             " 'two hundred meters long' is a distance, 'It opened early this morning' is about the "
             "start, and 'on the second floor' is a place."),
    lcr("M-US", "Should I book the table for seven or half past?",
        "Yes, a table for seven, please.",
        "The later one suits me better.",
        "I booked it the day before yesterday.",
        "It was half the usual price.",
        "B", "The speaker offers two times, and 'The later one suits me better' chooses half past seven. 'Yes' "
             "cannot answer a choice, and 'a table for seven' takes the number as people. 'I booked it' is in "
             "the past, and 'half the usual price' only repeats 'half'."),
    lcr("F-UK", "Apparently the bakery on the corner has changed owners.",
        "That would explain the new menu.",
        "Yes, I'd love to own a bakery.",
        "Turn left at the corner, then.",
        "No, I changed them yesterday.",
        "A", "The speaker passes on some news, and 'That would explain the new menu' connects it with "
             "something the listener has noticed. 'I'd love to own a bakery' is about the listener's wishes, "
             "'Turn left at the corner' gives directions, and 'I changed them' is about something else."),
    lcr("M-AU", "What do I owe you for the taxi?",
        "It took us about twenty minutes.",
        "We took one from the station.",
        "Forget it. You paid last time.",
        "Yes, I own one myself.",
        "C", "'What do I owe you?' asks how much to pay back. 'Forget it. You paid last time' says that nothing "
             "is owed. 'twenty minutes' is the length of the ride, 'from the station' is where it began, and "
             "'own' only sounds like 'owe'."),
    lcr("F-US", "Weren't you going to hand in your notice at the restaurant?",
        "I was, but then they gave me a raise.",
        "Yes, I noticed it on my way in.",
        "It's the restaurant across from the bank.",
        "I handed the essay in on Friday.",
        "A", "To 'hand in your notice' is to tell an employer that you are leaving. 'I was, but then they gave "
             "me a raise' explains why the listener stayed. 'I noticed it' uses 'notice' with another meaning, "
             "'across from the bank' only says where a restaurant is, and the essay is a different thing "
             "handed in."),
    lcr("M-UK", "Do you think it's worth paying extra for the express train?",
        "It leaves from platform nine.",
        "Hardly. It only saves ten minutes.",
        "I paid extra for my luggage.",
        "Yes, the express was late again.",
        "B", "The speaker asks for an opinion. 'Hardly. It only saves ten minutes' gives one, with a reason. "
             "The platform was not asked for, 'I paid extra for my luggage' is about another charge, and 'was "
             "late again' reports a past journey."),
    lcr("F-AU", "I could have sworn I left my keys on this shelf.",
        "No, you really shouldn't swear.",
        "Have you looked in your coat pockets yet?",
        "Yes, please leave them there for me.",
        "You could have left earlier than that.",
        "B", "'I could have sworn' means that the speaker was sure: the keys are not where the speaker expected. 'Have you "
             "looked in your coat pockets yet?' suggests another place to look. 'you really shouldn't swear' takes "
             "the idiom literally, and the other replies use 'leave' for a request and for a departure."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation in a campus mail room.",
        "voices": {"Woman": "F-AU", "Man": "M-US"},
        "script": [
            ("Woman", "Hi. The tracking page says my package was delivered here on Monday, but I never got a "
                      "pickup email."),
            ("Man", "Let me look. What's the name?"),
            ("Woman", "Soraya Yildiz."),
            ("Man", "Hmm. Nothing under Soraya. Could the sender have written something else?"),
            ("Woman", "Oh. It's from my grandmother. She only ever calls me by my middle name, Delphine."),
            ("Man", "Delphine Yildiz. Yes, here it is. The system couldn't match that to a student record, so no "
                    "email went out."),
            ("Woman", "That explains it. Can I take it now?"),
            ("Man", "Once I've seen your student card. And you might ask her to put the name that's on your "
                    "card next time."),
            ("Woman", "I'll call her tonight."),
        ],
        "questions": [
            q("Why did the woman not receive a pickup email?",
              "The package reached the mail room only this morning.",
              "Her student record had an out-of-date email address.",
              "Her student card shows only her middle name.",
              "The package carried a name the system did not know.",
              "D", "inference",
              "The package was addressed to 'Delphine Yildiz', her middle name, and 'The system couldn't match "
              "that to a student record, so no email went out'. It had been 'delivered here on Monday'."),
            q("What will the woman probably do this evening?",
              "Bring her student card to the mail room",
              "Tell her grandmother how to address her mail",
              "Ask for the name on her student record to be changed",
              "Look at the tracking page for a second package",
              "B", "prediction",
              "The man suggests, 'you might ask her to put the name that's on your card next time', and the "
              "woman answers, 'I'll call her tonight.' She shows her card now, before she takes the package."),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation between two friends.",
        "voices": {"Man": "M-UK", "Woman": "F-US"},
        "script": [
            ("Man", "So, the concert in Calder Bay is on Saturday. Train or bus?"),
            ("Woman", "Well, the train takes an hour, and the bus takes two. But the bus is half the price."),
            ("Man", "I'm not bothered about the price. What worries me is getting home. The show ends around "
                    "eleven."),
            ("Woman", "Hmm. The last train back leaves at ten forty. We'd have to walk out before the end."),
            ("Man", "No way. What about the bus?"),
            ("Woman", "There's one at midnight."),
            ("Man", "Then here's an idea. Train there, so we have time for dinner first, and the bus back."),
            ("Woman", "Fine. But I'm sleeping the whole way home."),
            ("Man", "Deal. I'll book both tonight."),
        ],
        "questions": [
            q("Why do the speakers decide not to come home by train?",
              "The train costs twice as much as the bus.",
              "The train station is a long way from the concert.",
              "The last train leaves before the show is over.",
              "The train would give them no time for dinner.",
              "C", "inference",
              "'The show ends around eleven', but 'The last train back leaves at ten forty. We'd have to walk "
              "out before the end.' The train does cost more, but the man says, 'I'm not bothered about the "
              "price.'"),
            q("What will the man do tonight?",
              "Reserve seats on a train and on a bus",
              "Reserve a table for dinner",
              "Find out when the last bus leaves",
              "Buy two tickets for the concert",
              "A", "prediction",
              "The plan is 'Train there ... and the bus back', and he says, 'I'll book both tonight.' The "
              "woman has already told him that there is a bus 'at midnight'."),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation between a student and a professor.",
        "voices": {"Woman": "F-UK", "Man": "M-AU"},
        "script": [
            ("Woman", "Professor Okonjo, I saw the notice about the river survey trip in June. Is it only open "
                      "to third-year students?"),
            ("Man", "Not strictly, Leilani. They get priority, but there are usually a couple of places left "
                    "over. Have you taken Field Methods?"),
            ("Woman", "I'm taking it now. It finishes in May."),
            ("Man", "That's fine, as long as you pass. What I really need is people who'll stay the full three "
                    "weeks. Last year two students left early, and the rest of us couldn't finish the "
                    "measurements."),
            ("Woman", "I can stay the whole time. Does it cost anything?"),
            ("Man", "The department pays for travel and food. You'd bring your own boots and a sleeping bag."),
            ("Woman", "Great. How do I apply?"),
            ("Man", "Send me a one-page statement by Friday. Tell me why the survey interests you."),
        ],
        "questions": [
            q("What matters most to the professor when he chooses students for the trip?",
              "That they are in their third year",
              "That they can pay for travel and food",
              "That they will stay to the end",
              "That they own boots and a sleeping bag",
              "C", "inference",
              "'What I really need is people who'll stay the full three weeks. Last year two students left "
              "early, and the rest of us couldn't finish the measurements.' The trip is 'Not strictly' for "
              "third-year students, and 'The department pays for travel and food.'"),
            q("What can be inferred about the student?",
              "She may get a place if third-year students leave one.",
              "She has already passed the course that the trip requires.",
              "She will have to leave the trip a week before it ends.",
              "She must pay the department for her equipment.",
              "A", "inference",
              "Third-year students 'get priority, but there are usually a couple of places left over'. She is "
              "still taking Field Methods, which 'finishes in May', and she says, 'I can stay the whole time.'"),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation in a plant nursery.",
        "voices": {"Man": "M-US", "Woman": "F-AU"},
        "script": [
            ("Man", "Excuse me. I'm looking for a plant for my apartment, but it has only one small window, "
                    "and it faces north."),
            ("Woman", "Then skip the flowering ones. They'd want far more sun. How about this snake plant? It "
                      "copes with very little light."),
            ("Man", "It looks tough. How often do I water it?"),
            ("Woman", "Every two or three weeks. Honestly, most people kill these by watering too much, not "
                      "too little."),
            ("Man", "That suits me. I travel a lot for work. Is it safe around cats?"),
            ("Woman", "Ah. Not really. It can upset a cat's stomach if the cat chews the leaves. With a cat, "
                      "I'd go for this parlor palm instead. It's happy in shade too, though it wants water "
                      "every week."),
            ("Man", "Hmm. My neighbor could do that while I'm away. I'll take the palm."),
        ],
        "questions": [
            q("What is one drawback of the plant that the man decides to buy?",
              "It needs a sunny window.",
              "It may make a cat ill.",
              "It has to be watered more often.",
              "It will not grow in the shade.",
              "C", "inference",
              "He takes the parlor palm, which 'wants water every week', while the snake plant is watered "
              "'Every two or three weeks'. The palm is 'happy in shade too', and it is the snake plant that "
              "'can upset a cat's stomach'."),
            q("What does the woman say about snake plants?",
              "They have to be watered once a week or more.",
              "They produce flowers only in strong sunlight.",
              "They are safe for a cat to chew on.",
              "They are often given too much water.",
              "D", "detail",
              "'most people kill these by watering too much, not too little.' The plant is watered 'Every two "
              "or three weeks', and it 'can upset a cat's stomach'."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to a travel notice on a local radio station.",
        "voice": "F-UK",
        "script": (
            "This is a travel notice from Radio Wexcombe. The city marathon takes place this Sunday. From six "
            "in the morning until two in the afternoon, River Road and the whole of the old town will be closed "
            "to traffic. The two bridges will reopen earlier, at about eleven, once the last runners have "
            "crossed. Buses will run, but routes four and nine won't stop in the old town. If you're driving to "
            "the airport on Sunday morning, use the ring road and allow an extra half hour. Trams are not "
            "affected."
        ),
        "questions": [
            q("What is the main purpose of the notice?",
              "To tell listeners where they can watch a race",
              "To announce a new timetable for city buses",
              "To warn drivers about repairs to two bridges",
              "To explain how a race will affect travel",
              "D", "purpose",
              "Because of the marathon, roads 'will be closed to traffic', two bus routes 'won't stop in the old "
              "town', and drivers should 'allow an extra half hour'. The bridges are closed for the runners, "
              "not for repairs."),
            q("A listener plans to drive over one of the bridges at noon on Sunday. What can be inferred?",
              "The bridge should be open again by then.",
              "The bridge will stay closed until two o'clock.",
              "Only buses will be allowed across at that hour.",
              "The driver will have to use the ring road instead.",
              "A", "inference",
              "'The two bridges will reopen earlier, at about eleven, once the last runners have crossed.' Two "
              "o'clock is the time for River Road and the old town, and the ring road is advised for the "
              "airport."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement at the end of a class.",
        "voice": "M-US",
        "script": (
            "One announcement before you go. For the rest of this month, my office hours are moving online. My "
            "building's being renovated, and frankly, you wouldn't hear me over the drilling. The times stay "
            "the same, Tuesdays and Thursdays from two to four, and the link is on the course page. One thing "
            "is different, though. You can't just drop in. Book a fifteen-minute slot in advance, so that "
            "nobody's left waiting in an empty video room. If none of the slots suits you, email me, and we'll "
            "find another time. Next month, with luck, I'll be back in my office."
        ),
        "questions": [
            q("What is the professor mainly explaining?",
              "Why his office hours have been cut to two days a week",
              "Where his office will be once the building work is done",
              "Why he prefers video calls to meetings in person",
              "How his office hours will run during building work",
              "D", "main_idea",
              "'For the rest of this month, my office hours are moving online', and he explains the times, the "
              "link and the booking. 'The times stay the same', and he hopes to be 'back in my office' next "
              "month."),
            q("What is different about the professor's office hours this month?",
              "They are held on other days of the week.",
              "They last only fifteen minutes in all.",
              "They are open only to students who email him.",
              "They cannot be attended without a booking.",
              "D", "detail",
              "'One thing is different, though. You can't just drop in. Book a fifteen-minute slot in advance.' "
              "'The times stay the same', and email is only for students whom no slot suits."),
        ],
    },
    {
        "type": "talk",
        "subject": "Astronomy",
        "voice": "F-AU",
        "script": (
            "Quick question. How long is a year? Three hundred sixty-five days, right? Well, not quite. The "
            "Earth actually needs about three hundred sixty-five and a quarter days to travel once around the "
            "Sun. So what do we do with that extra quarter? If we ignored it, the calendar would slip by one "
            "day every four years. That doesn't sound like much. But leave it for about seven hundred years, "
            "and the calendar would say June while the weather outside said December. The Romans, under Julius "
            "Caesar, came up with the fix we all know. Every fourth year gets one extra day. Problem solved? "
            "Almost. You see, the extra bit isn't exactly a quarter of a day. It's about eleven minutes less. "
            "Eleven minutes! But those minutes add up, and by the fifteen hundreds, the calendar was about ten "
            "days out. So in fifteen eighty-two, a new calendar, the one we use today, did two things. It "
            "skipped ten days to catch up, and it added a rule. A century year, like nineteen hundred, is a "
            "leap year only if you can divide it by four hundred. So nineteen hundred wasn't one. Two thousand "
            "was. And twenty-one hundred? I'll let you work that out."
        ),
        "questions": [
            q("What is the talk mainly about?",
              "How the Romans fixed the calendar once and for all",
              "Why the calendar needs extra days and how the rule was refined",
              "Why the calendar loses ten days every few hundred years",
              "How a new calendar made the leap year unnecessary",
              "B", "main_idea",
              "The professor explains the 'extra quarter' of a day, the Roman fix, 'Every fourth year gets one "
              "extra day', and the later rule for century years. The Roman fix was not final: 'Problem solved? "
              "Almost.'"),
            q("What does the professor say about the Roman solution?",
              "It put slightly too much time into the calendar.",
              "It left the calendar a quarter day short each year.",
              "It skipped ten days to bring the seasons back.",
              "It treated century years as a special case.",
              "A", "inference",
              "The Roman fix was 'Every fourth year gets one extra day', but 'the extra bit isn't exactly a "
              "quarter of a day. It's about eleven minutes less', so a whole day every four years is a little "
              "too much. Skipping ten days and the rule for century years came with the new calendar."),
            q("Why does the professor say, \"Eleven minutes!\"?",
              "To correct a figure that she gave a moment earlier",
              "To show how exactly the Romans had measured the year",
              "To suggest that the later reform was hardly necessary",
              "To stress how small the difference seems at first",
              "D", "function",
              "She repeats the small figure with surprise and goes straight on, 'But those minutes add up, and "
              "by the fifteen hundreds, the calendar was about ten days out.'"),
            q("What can be inferred about the year 1582 in the new calendar?",
              "It had ten fewer days than a normal year.",
              "It had one extra day, like every fourth year.",
              "It was the first year to be divided by four hundred.",
              "It began ten days later than the year before.",
              "A", "inference",
              "In fifteen eighty-two the new calendar 'skipped ten days to catch up', so ten dates were left "
              "out of that year."),
        ],
    },
    {
        "type": "talk",
        "subject": "Food history",
        "voice": "M-UK",
        "script": (
            "Imagine feeding a ship's crew two hundred years ago. No refrigerators. On a long voyage, sailors "
            "lived on salted meat and dry biscuits, month after month. So in the seventeen nineties, the French "
            "government offered a large cash prize to anyone who could find a better way to keep food. The man "
            "who won it wasn't a scientist. Nicolas Appert was a cook and candy maker in Paris. He experimented "
            "for about fourteen years, and his method was simple. He packed food into glass bottles, sealed "
            "them tightly with cork and wax, and then heated the bottles in boiling water. And it worked. Soup, "
            "vegetables, even milk stayed good for months. Here's what I find remarkable, though. Appert had no "
            "idea why it worked. Nobody did. It was another fifty years before Louis Pasteur showed that "
            "microbes spoil food and that heat kills them. Now, glass breaks, which isn't ideal on a ship. So "
            "around eighteen ten, an Englishman named Peter Durand patented a container made of iron coated "
            "with tin. The tin can. And here's a detail I love. Those early cans were so thick that the "
            "instructions told you to open them with a hammer and chisel. The can opener didn't appear until "
            "almost fifty years later."
        ),
        "questions": [
            q("What is the talk mainly about?",
              "How sealed containers came to be used for keeping food",
              "How science explained why food spoils and then prevented it",
              "How a French cook came to invent the tin can",
              "How the needs of sailors led to the first refrigerators",
              "A", "main_idea",
              "The professor tells the story from the French prize to Appert's sealed bottles and Durand's tin "
              "can. The method came first and the explanation 'another fifty years' later, and the can was "
              "patented by 'an Englishman named Peter Durand'."),
            q("What does the professor say about Nicolas Appert?",
              "He was a scientist employed by the French government.",
              "He was the first to pack food in metal containers.",
              "He reached his method only after many years of trials.",
              "He based his method on Pasteur's work on microbes.",
              "C", "detail",
              "'He experimented for about fourteen years'. He 'wasn't a scientist', he used 'glass bottles', "
              "and Pasteur's explanation came 'another fifty years' later."),
            q("Why does the professor mention Louis Pasteur?",
              "To name the scientist who awarded the prize",
              "To show how long the method went unexplained",
              "To credit him with the idea of heating sealed food",
              "To explain why glass was given up for metal",
              "B", "function",
              "'Appert had no idea why it worked. Nobody did. It was another fifty years before Louis Pasteur "
              "showed that microbes spoil food and that heat kills them.'"),
            q("What does the professor imply about the first tin cans?",
              "They kept food fresh for a much shorter time than glass bottles did.",
              "They came into use before there was an easy way to open them.",
              "They were too expensive for a ship's crew to carry.",
              "They were lighter and thinner than glass bottles.",
              "B", "inference",
              "The early cans had to be opened 'with a hammer and chisel', and 'The can opener didn't appear "
              "until almost fifty years later'. They were 'so thick', not thin."),
        ],
    },
]

LISTENING_LOWER = [
    lcr("F-US", "How many stops is it to the airport?",
        "It costs four dollars.",
        "At half past nine.",
        "Yes, it stops here.",
        "Five more, I think.",
        "D", "'How many stops' needs a number: 'Five more, I think.' The other replies give a price and a time, "
             "or say that something stops in this place."),
    lcr("M-AU", "Could you take a photo of us, please?",
        "It's a very nice photo.",
        "Sure. Move closer together.",
        "I took it last summer.",
        "No, I am not in it.",
        "B", "The speaker asks for help. 'Sure. Move closer together' agrees and gets ready to take the "
             "photo. 'I took it last summer' is about an old photo."),
    lcr("F-UK", "Who gave you those flowers?",
        "They are red and yellow.",
        "I gave him a book.",
        "On the kitchen table.",
        "My sister did.",
        "D", "'Who' needs a person: 'My sister did.' The other replies give the colors, a different present "
             "and a place."),
    lcr("M-US", "The soup is too hot to eat.",
        "Wait a few minutes, then.",
        "Yes, I ate it all.",
        "It's a hot day today.",
        "I'd like the soup, please.",
        "A", "The speaker has a small problem, and 'Wait a few minutes, then' is useful advice: the soup will "
             "cool. 'It's a hot day today' is about the weather."),
    lcr("F-AU", "Why is the bank closed today?",
        "At five o'clock.",
        "Next to the post office.",
        "It's a public holiday.",
        "Yes, it is open now.",
        "C", "'Why' needs a reason: 'It's a public holiday.' 'At five o'clock' gives a time, and 'Next to the "
             "post office' gives a place."),
    lcr("M-UK", "Would you like to sit inside or outside?",
        "Yes, I would like that.",
        "A table for two, please.",
        "Outside. It's a lovely day.",
        "I sat there yesterday.",
        "C", "The speaker offers a choice, and 'Outside. It's a lovely day' chooses one place. 'Yes' cannot "
             "answer a question with 'or'."),
    lcr("F-US", "Does this jacket come in a bigger size?",
        "Yes. I'll get one for you.",
        "It costs fifty dollars.",
        "No, it's my jacket.",
        "It's very big today.",
        "A", "'Yes. I'll get one for you' answers the question and offers to bring a bigger jacket. The price "
             "was not asked for."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between two friends at a train station.",
        "voices": {"Woman": "F-AU", "Man": "M-UK"},
        "script": [
            ("Woman", "Oh no. That was our train, wasn't it?"),
            ("Man", "Yes. We missed it by one minute."),
            ("Woman", "When is the next one?"),
            ("Man", "Let me look at the board. It leaves at ten fifteen. That's forty minutes from now."),
            ("Woman", "Forty minutes! Will we be late for your cousin's birthday lunch?"),
            ("Man", "No. Lunch starts at one, and the trip takes only an hour."),
            ("Woman", "Good. Then let's get a coffee while we wait. There's a café next to platform two."),
            ("Man", "Good idea. But first I'll send my cousin a message, so she knows which train we are on."),
        ],
        "questions": [
            q("Why do the speakers have to wait at the station?",
              "Their train is forty minutes late.",
              "They came to the station too early.",
              "They are meeting the man's cousin there.",
              "They did not catch their train.",
              "D", "detail",
              "'That was our train, wasn't it?' 'Yes. We missed it by one minute.' The next one leaves 'forty "
              "minutes from now'."),
            q("What will the man do first?",
              "Buy two cups of coffee",
              "Look at the board again",
              "Write to his cousin",
              "Go to platform two",
              "C", "detail",
              "'But first I'll send my cousin a message, so she knows which train we are on.' The coffee comes "
              "after that."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement in a cinema.",
        "voice": "M-US",
        "script": (
            "Good evening, and welcome to the Starlight Cinema. Tonight's film will start in five minutes. It "
            "is two hours long, and there is no break. Please turn off your phones now, and do not take photos "
            "or videos during the film. You may bring drinks and popcorn from our snack bar to your seat, but "
            "hot food must stay in the lobby. The exits are at the front, on both sides of the screen. If you "
            "need help, please speak to a member of staff in a red shirt. Enjoy the film!"
        ),
        "questions": [
            q("What does the speaker say about tonight's film?",
              "It starts in two minutes.",
              "It is one hour long.",
              "It has no break.",
              "It is shown in the lobby.",
              "C", "detail",
              "'It is two hours long, and there is no break.' The film 'will start in five minutes'."),
            q("What can people take to their seats?",
              "Hot food from the lobby",
              "Drinks from the snack bar",
              "Cameras for taking photos",
              "Only their phones",
              "B", "detail",
              "'You may bring drinks and popcorn from our snack bar to your seat, but hot food must stay in the "
              "lobby.'"),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement in a gym.",
        "voice": "F-UK",
        "script": (
            "Attention, members. From the first of next month, we are changing our towel service. Until now, "
            "towels have been free for everyone. From next month, a gym towel will cost one dollar each visit. "
            "You pay at the front desk when you come in. Of course, you can bring your own towel from home and "
            "pay nothing. Please remember that you must use a towel on all the exercise machines. After your "
            "visit, put used gym towels in the blue bins by the door, not in the lockers. Thank you."
        ),
        "questions": [
            q("What is changing at the gym?",
              "Members must bring two towels from home.",
              "Members will pay to use a gym towel.",
              "The front desk is moving to the door.",
              "Towels are no longer needed on the machines.",
              "B", "main_idea",
              "'Until now, towels have been free for everyone. From next month, a gym towel will cost one "
              "dollar each visit.' A towel is still needed 'on all the exercise machines'."),
            q("Where should members put a gym towel after they have used it?",
              "In one of the lockers",
              "At the front desk",
              "On an exercise machine",
              "In a bin near the door",
              "D", "detail",
              "'After your visit, put used gym towels in the blue bins by the door, not in the lockers.'"),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to a recorded message from a campus bookstore.",
        "voice": "M-AU",
        "script": (
            "Hello, students, and welcome back. This is a message from the campus bookstore. During the first "
            "week of the semester, from Monday to Friday, we will stay open until nine in the evening instead "
            "of six. We know that many of you want to buy your course books after class. On Saturday, we are "
            "open from ten until four, as usual. To save time, you can order your books on our website and pick "
            "them up at the desk near the entrance. Please bring your student card when you collect an order."
        ),
        "questions": [
            q("Why will the bookstore stay open longer in the first week?",
              "Many students shop for books after class.",
              "The website cannot take orders that week.",
              "The store will be closed on Saturday.",
              "New students need help to find the store.",
              "A", "detail",
              "'we will stay open until nine in the evening instead of six. We know that many of you want to "
              "buy your course books after class.'"),
            q("What must students have with them when they pick up an order?",
              "Their student card",
              "A printed receipt",
              "A list of their courses",
              "The exact money",
              "A", "detail",
              "'Please bring your student card when you collect an order.'"),
        ],
    },
]

LISTENING_UPPER = [
    lcr("F-UK", "I'd have thought the dean would jump at the chance to host the conference.",
        "Yes, he jumped the line at registration.",
        "Good. I knew he would say yes at once.",
        "The chance of rain that weekend is fairly low.",
        "So would I. Apparently the cost put him off.",
        "D", "'I'd have thought the dean would jump at the chance' shows surprise that he did not accept "
             "eagerly. 'So would I' shares the surprise, and the cost explains his refusal. 'I knew he would "
             "say yes' misses the point that he did not, and the other replies take 'jump' and 'chance' "
             "literally."),
    lcr("M-US", "It's not like Petra to miss a deadline.",
        "No, I don't much like deadlines either.",
        "True, she's forever handing things in late.",
        "I know. Something must have come up.",
        "Yes, I missed her at the meeting as well.",
        "C", "'It's not like Petra' means that this is unusual for her. 'I know. Something must have come up' "
             "agrees and guesses at a reason. 'forever handing things in late' says the opposite, 'I don't much "
             "like deadlines' takes 'like' as a verb, and 'I missed her' uses 'miss' with another meaning."),
    lcr("F-AU", "You couldn't have picked a worse moment to ask for time off.",
        "I know. I hadn't heard we were short-staffed.",
        "Thanks. I thought the timing was ideal as well.",
        "I'll pick it up on my way back from lunch.",
        "It's the worst time off I have ever had.",
        "A", "The speaker means that the request came at a very bad time. 'I know. I hadn't heard we were "
             "short-staffed' accepts the criticism and excuses it. 'Thanks' treats the remark as praise, 'pick "
             "it up' takes 'pick' literally, and the last reply is about a holiday that is already over."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between the student editor of a campus newspaper and its faculty "
                   "adviser.",
        "voices": {"Man": "M-AU", "Woman": "F-US"},
        "script": [
            ("Man", "Dr. Abernathy, did you get a chance to read Bogdan's feature on the campus food pantry?"),
            ("Woman", "I did. All twenty-four hundred words of it."),
            ("Man", "It's long, I know. But he interviewed eleven people, and I didn't want to waste any of "
                    "that reporting."),
            ("Woman", "Reporting isn't wasted just because it doesn't appear in print. Tell me, where does the "
                      "reader first meet the student who relies on the pantry?"),
            ("Man", "Um, around the middle, I think. After the history of the program."),
            ("Woman", "And how many readers do you suppose get that far?"),
            ("Man", "Fewer than I'd like. So, open with her, and trim the history?"),
            ("Woman", "You're the editor. But I'd be surprised if the piece lost anything at half the length."),
            ("Man", "Half. Right. I'll talk to Bogdan this afternoon."),
        ],
        "questions": [
            q("What can be inferred about the feature on the food pantry?",
              "It leaves out most of the people who were interviewed.",
              "It has already been cut to half its first length.",
              "It begins with background, not with a person's story.",
              "It was written by the student editor himself.",
              "C", "inference",
              "The student who relies on the pantry appears only 'around the middle', 'After the history of the "
              "program', so the history comes first. 'half the length' is still only the adviser's suggestion, "
              "and the editor 'didn't want to waste any of that reporting'."),
            q("Why does the adviser ask where the reader first meets the student?",
              "To check whether the editor knows the feature well enough",
              "To lead the editor to see that its best material comes too late",
              "To remind him that the student asked not to be named",
              "To question whether the reporter spoke to the right people",
              "B", "function",
              "The student appears only 'around the middle', and the adviser follows with 'And how many readers "
              "do you suppose get that far?' The editor draws the conclusion himself: 'So, open with her, and "
              "trim the history?'"),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to a recorded message from a university housing office.",
        "voice": "M-UK",
        "script": (
            "This is a message from the Housing Office about room selection for next year. Every returning "
            "student who paid the deposit by the first of March has been given a lottery number. The numbers "
            "are random, but they're drawn within each year group, so final-year students choose "
            "first. Your number decides the hour at which the online system opens for you. It doesn't hold a "
            "room. If you'd like to live with friends, form a group before selection starts. A group enters at "
            "the time of its best number, which is why one lucky draw can help three other people. Miss your "
            "slot, and you may still choose afterwards from whatever is left."
        ),
        "questions": [
            q("What is the speaker mainly doing?",
              "Reminding students that a housing deposit is due",
              "Announcing which students have won a room",
              "Describing how the order of choosing rooms is set",
              "Warning students that the lottery date has changed",
              "C", "purpose",
              "The message is 'about room selection for next year': who gets a number, how the numbers are "
              "drawn, and that a number 'decides the hour at which the online system opens for you'. The "
              "deposit date has passed, and a number 'doesn't hold a room'."),
            q("A student has drawn a poor number but wants an early choice of rooms. What does the message "
              "suggest she could do?",
              "Pay the deposit again before the first of March",
              "Ask the Housing Office to hold a room for her",
              "Log in to the system before her hour arrives",
              "Team up with a student whose number is better",
              "D", "inference",
              "'A group enters at the time of its best number, which is why one lucky draw can help three other "
              "people.' The system opens only at the hour that the number decides."),
        ],
    },
    {
        "type": "talk",
        "subject": "Psychology",
        "voice": "F-US",
        "script": (
            "Think back to the last thing you really, really wanted. A new phone, maybe, or a place at this "
            "university. Remember how thrilled you were when you got it? Now, be honest. How long did that "
            "feeling last? Psychologists have a name for what happened next: the hedonic treadmill. The term "
            "goes back to the nineteen seventies, and the picture is a person running on a treadmill. You work "
            "hard, your legs keep moving, but you stay in the same spot. The idea is that each of us has a kind "
            "of baseline level of happiness. Good news lifts us above it, bad news pushes us below it, but "
            "before long we adapt and drift back. In one famous study, people who had won large lottery prizes "
            "turned out to be not much happier than people who hadn't. What's more, the winners enjoyed small "
            "everyday pleasures, like chatting with a friend, less than the others did. Now, that sounds rather gloomy, "
            "doesn't it? Why bother improving anything? Well, two points. First, adaptation works in both "
            "directions. It's also the reason we get over disappointments faster than we expect to. And second, "
            "later research shows that the return isn't always complete. Losing a job, for example, can lower a "
            "person's baseline for years. So the treadmill is a real tendency, but it isn't a law."
        ),
        "questions": [
            q("What is the main point of the talk?",
              "People mostly return to a set level of happiness, but not in every case.",
              "Sudden wealth tends to leave people a little less happy than before.",
              "Happiness depends less on big events than on small daily pleasures.",
              "People adapt quickly to good fortune, but hardly at all to bad news.",
              "A", "main_idea",
              "'Good news lifts us above it, bad news pushes us below it, but before long we adapt and drift "
              "back', yet 'the return isn't always complete'. She concludes that 'the treadmill is a real "
              "tendency, but it isn't a law'. Adaptation 'works in both directions'."),
            q("Why does the professor mention getting over disappointments?",
              "To explain why the lottery winners felt let down",
              "To argue that bad news affects us more than good news",
              "To give an example of a change that never wears off",
              "To show that the same process also works in our favor",
              "D", "function",
              "'First, adaptation works in both directions. It's also the reason we get over disappointments "
              "faster than we expect to.' This is her first answer to the remark that the idea 'sounds rather "
              "gloomy'."),
            q("What does the professor imply about the lottery winners?",
              "Their good luck seems to have dulled everyday pleasures.",
              "Their happiness rose and stayed high for many years.",
              "They soon went back to the jobs they had before.",
              "They got over disappointments faster than other people.",
              "A", "inference",
              "The winners were 'not much happier than people who hadn't' won, and 'the winners enjoyed small "
              "everyday pleasures, like chatting with a friend, less than the others did': the big win seems "
              "to have made ordinary pleasures count for less."),
            q("According to the professor, what has later research shown?",
              "Lottery winners end up happier than was first reported.",
              "A major setback can leave a lasting dent in happiness.",
              "People adapt to losses faster than they adapt to gains.",
              "The baseline is much the same for nearly everyone.",
              "B", "detail",
              "'later research shows that the return isn't always complete. Losing a job, for example, can "
              "lower a person's baseline for years.'"),
        ],
    },
    {
        "type": "talk",
        "subject": "Engineering",
        "voice": "M-AU",
        "script": (
            "Here's a common misunderstanding. People imagine that the phone in their pocket sends a signal up "
            "to a satellite, and the satellite works out where they are. It's the other way around. Your "
            "receiver sends nothing at all. It only listens. Each navigation satellite carries an extremely "
            "accurate atomic clock, and it keeps broadcasting a message that says, in effect, here is where I "
            "am, and here is the exact time I sent this. Your receiver notes when the message arrives. The "
            "signal travels at the speed of light, so the delay tells the receiver how far away that satellite "
            "is. Now, one distance isn't a position. It only puts you somewhere on a huge imaginary sphere "
            "around the satellite. With a second and a third satellite, the spheres meet at just one point "
            "that makes sense. So why does your receiver insist on four? Because of its own clock. The clock in "
            "a phone is cheap, and here timing is everything. Be wrong by a millionth of a second, and your "
            "position is off by about three hundred meters. The fourth signal gives the receiver enough "
            "information to work out its own clock's error and remove it. In other words, an ordinary phone "
            "borrows the precision of clocks that are orbiting far overhead."
        ),
        "questions": [
            q("What is the talk mainly about?",
              "How a satellite uses a phone's signal to work out where the phone is",
              "Why the clock in a phone is accurate enough for navigation",
              "How four satellites keep their atomic clocks in step",
              "How a receiver locates itself from timed satellite signals",
              "D", "main_idea",
              "The professor explains that the receiver 'only listens', turns each signal's delay into a "
              "distance, and combines several satellites to fix its position. A satellite does not use the "
              "phone's signal: 'Your receiver sends nothing at all.'"),
            q("What misunderstanding does the professor correct at the start of the talk?",
              "That a phone needs signals from at least four satellites",
              "That a satellite's signal travels at the speed of light",
              "That a satellite computes a user's position from the phone's signal",
              "That a satellite never stops broadcasting its message",
              "C", "detail",
              "'People imagine that the phone in their pocket sends a signal up to a satellite, and the "
              "satellite works out where they are. It's the other way around.'"),
            q("What can be inferred about a receiver that hears only three satellites?",
              "It cannot tell how far away any of the satellites is.",
              "It has no means of correcting its own timing error.",
              "It has to send a signal of its own to find a fourth.",
              "It can place itself only on a single sphere.",
              "B", "inference",
              "Three satellites already give 'just one point that makes sense', but 'The fourth signal gives "
              "the receiver enough information to work out its own clock's error and remove it'. Without it, "
              "the cheap clock's error stays in the result."),
            q("Why does the professor mention a millionth of a second?",
              "To show how much damage a tiny timing error does",
              "To tell the class how long a signal takes to arrive",
              "To describe how often each satellite sends a message",
              "To compare the price of a phone with that of a satellite",
              "A", "function",
              "'here timing is everything. Be wrong by a millionth of a second, and your position is off by "
              "about three hundred meters.' The figure shows why the phone's cheap clock is a problem."),
        ],
    },
]

# ===============================================================================================================
# WRITING
# ===============================================================================================================
WRITING = {
    "build": [
        build("Is your sister still looking for a roommate?",
              "She does not need one anymore.",
              ["she", "does not", "need", "one", "anymore"], "negation"),
        build("The new art supply store opens tomorrow.",
              "Will they give students a discount?",
              ["will they", "give", "students", "a discount"], "yes_no_question"),
        build("I've started taking guitar lessons in the evenings.",
              "Who is teaching you how to play?",
              ["who", "is", "teaching", "you", "how to play"], "wh_question"),
        build("Why are you carrying two umbrellas?",
              "I brought an extra one in case you forgot yours.",
              ["one", "in case", "you", "forgot", "yours"], "statement", prefix="I brought an extra"),
        build("My train leaves in fifteen minutes.",
              "You should have left the house earlier.",
              ["you", "should", "have", "left", "the house earlier"], "modal", extra="has"),
        build("I can't find the sign-up sheet for the trip.",
              "It was taken down by the club secretary.",
              ["it", "was", "taken down", "by the", "club secretary"], "passive", extra="were"),
        build("I need to renew my passport before the summer.",
              "Do you know how long it usually takes to get one?",
              ["how long", "it", "usually takes", "to get one"], "embedded_question", prefix="Do you know",
              extra="does it"),
        build("What is that book you're always carrying around?",
              "It is a novel that my grandmother gave me years ago.",
              ["it is", "a novel", "that", "my grandmother", "gave me years ago"], "relative_clause"),
        build("I'm thinking of moving off campus next year.",
              "Is renting an apartment really cheaper than living in a dorm?",
              ["is renting", "an apartment", "really", "cheaper", "than"], "comparison",
              suffix="living in a dorm?"),
        build("I left my wallet on the bus this morning.",
              "Have you asked whether anyone has handed it in?",
              ["whether", "anyone", "has", "handed", "it in"], "embedded_question", prefix="Have you asked",
              extra="have"),
    ],
    "email": {
        "scenario": (
            "Last week you attended a workshop on applying for internships, organized by your university's "
            "career center. The speaker, Ms. Quintanilla, works as a recruiter for an engineering company, and "
            "at the end she invited students to contact her with questions. You are preparing your résumé for "
            "summer internship applications, and you are not sure that it presents your experience well. You "
            "decide to write to Ms. Quintanilla."
        ),
        "to": "Ms. Quintanilla",
        "subject": "A question after your internship workshop",
        "bullets": [
            "Say what you found useful in her workshop.",
            "Explain what you would like her advice about.",
            "Ask whether she could meet with you for a short time.",
        ],
        "model": """
Dear Ms. Quintanilla,

My name is Daniyar Seitkali, and I am a second-year mechanical engineering student. I attended your workshop on internship applications last Thursday. Your advice to describe results instead of duties was especially useful to me, and your examples of strong and weak cover letters made the difference very clear.

I am now preparing my résumé for summer internships, and I would be grateful for your advice. My only work experience is two years in my uncle's bicycle repair shop, and I am not sure how to present it so that an engineering company will take it seriously. I also do not know whether my class projects belong on the first page.

Would you have fifteen minutes to meet with me in the next two weeks, either on campus or online? I am free every afternoon after three o'clock, and I can send you my résumé in advance.

Thank you very much for your time.

Sincerely,
Daniyar Seitkali
""".strip(),
    },
    "discussion": {
        "course": "economics",
        "professor": {
            "name": "Dr. Ferreira",
            "post": (
                "This week we are studying how people pay for things. In many countries, cards and phone "
                "payments have replaced coins and banknotes for most purchases, and some shops, cafés, and even "
                "city services such as buses and parking machines no longer take cash at all. Supporters say "
                "that going cashless is faster, cheaper, and safer for businesses. Critics answer that it shuts "
                "out people who depend on cash. What is your view? Should shops and cities stop accepting cash? "
                "Why or why not?"
            ),
        },
        "students": [
            {
                "name": "Anneke",
                "post": (
                    "I think they should. Handling cash costs a business time and money: someone has to count "
                    "it, store it safely, and carry it to the bank. Digital payments are faster at the "
                    "register, and every sale is recorded automatically, which makes cheating on taxes harder. "
                    "Most people already carry a card or a phone anyway."
                ),
            },
            {
                "name": "Tobias",
                "post": (
                    "I disagree. Not everyone has a bank account or a smartphone. Many older people, and people "
                    "with very low incomes, pay for everything in cash. If a bus or a pharmacy refuses coins, "
                    "those people are simply shut out. Cash also keeps working when the power or the network "
                    "goes down, and a card reader does not."
                ),
            },
        ],
        "model": (
            "I believe that shops and cities should keep accepting cash, at least for essential services. "
            "Anneke is right that digital payments are quick and cheap for businesses, and I use my phone to "
            "pay almost everywhere. However, Tobias's point seems stronger to me: a payment system should not "
            "prevent anyone from buying food or riding a bus. I would add a reason that neither of them "
            "mentioned, which is privacy. Every card payment leaves a record of where we were and what we "
            "bought, and companies can collect this information and sell it. Cash is the only way to pay "
            "without being tracked. There is also the question of self-control: several of my friends say that "
            "they spend less when they can see the banknotes leaving their wallet. A sensible compromise would "
            "be to let small shops choose, while requiring public services and stores that sell necessities to "
            "accept both."
        ),
    },
}

# ===============================================================================================================
# SPEAKING
# ===============================================================================================================
SPEAKING = {
    "repeat": {
        "scenario": (
            "You are training to work at a movie theater. Listen to your manager and repeat what he says. "
            "Repeat only once."
        ),
        "picture": "The lobby of a movie theater with a ticket scanner at the entrance, a snack bar with a "
                   "popcorn machine and a staircase leading to the screens.",
        "voice": "M-US",
        "sentences": [
            "Tickets are scanned at the main entrance.",
            "The popcorn machine is cleaned every night.",
            "Please greet each guest as soon as they walk up to the counter.",
            "Screens one to four are upstairs, just past the snack bar on the right.",
            "Remind guests to switch their phones to silent before the film.",
            "If the film has already started, walk the guests to their seats with a small flashlight.",
            "When the last showing ends, check every row for coats and bags that people have left behind.",
        ],
    },
    "interview": {
        "topic": "managing money and saving",
        "scenario": (
            "You have agreed to take part in a research study about managing money and saving. You will have a "
            "short online interview with a researcher. The researcher will ask you some questions."
        ),
        "voice": "F-UK",
        "questions": [
            {
                "kind": "life",
                "q": (
                    "Thank you for joining me today. I'd like to start with your own habits. How do you keep "
                    "track of the money you spend in a typical month, and has your way of doing this changed "
                    "over time?"
                ),
                "model": (
                    "Until about two years ago, I didn't keep track of my spending at all. I just looked at my "
                    "bank balance at the end of the month and hoped for the best. That changed when I moved "
                    "into my own apartment and ran short of money before payday. Now I use a simple app on my "
                    "phone. Every evening I spend two minutes entering what I bought that day, and the app "
                    "sorts everything into groups such as food, transportation, and entertainment. At the end of "
                    "the month I compare the totals with my plan. It sounds boring, but it showed me, for "
                    "example, that I was spending far too much on takeout coffee."
                ),
            },
            {
                "kind": "life",
                "q": (
                    "Thank you. Some people put a fixed amount into savings as soon as they are paid, while "
                    "others simply save whatever is left at the end of the month. Which approach is closer to "
                    "yours, and why?"
                ),
                "model": (
                    "My approach is definitely the first one. On the day my salary arrives, a fixed amount "
                    "moves automatically from my main account into a savings account, and I try to forget that "
                    "it exists. I do it this way because I know myself. If I waited until the end of the month, "
                    "there would be nothing left, because there is always something tempting to buy. When the "
                    "money has already gone, I simply adjust my spending to what remains. Of course, this only "
                    "works if the amount is realistic. I started with a small sum and raised it a little each "
                    "time my pay went up, so I have never really missed the money."
                ),
            },
            {
                "kind": "opinion",
                "q": (
                    "Now I'd like to hear your opinion. Some people say that young adults today find it harder "
                    "to save money than their parents did at the same age. Do you agree or disagree, and why?"
                ),
                "model": (
                    "I mostly agree. In my country, rents in the big cities have risen much faster than "
                    "salaries, so a young person may spend half of their income just on a room. My parents "
                    "bought their first apartment in their late twenties, which would be almost impossible for "
                    "me. Young adults also face more temptation, because advertising follows us everywhere on "
                    "our phones and we can buy anything with one tap. On the other hand, I don't think the "
                    "situation is hopeless. We have tools that our parents never had, such as apps that track "
                    "spending and online accounts that pay better interest. So saving is harder today, but "
                    "people who plan carefully can still manage it."
                ),
            },
            {
                "kind": "opinion",
                "q": (
                    "Here is my last question. In some countries, employers automatically place a small part "
                    "of each worker's pay into a savings plan unless the worker says no. Do you think employers "
                    "should do this? Why or why not?"
                ),
                "model": (
                    "Yes, I think employers should do this, as long as workers can easily say no. Most people "
                    "agree that saving is a good idea, but many never start, simply because opening an account "
                    "and filling in forms takes effort. If saving is the default, that effort disappears, and "
                    "people who would have done nothing end up with real savings after a few years. It also "
                    "helps workers who know little about finance. However, two conditions are important. The "
                    "amount should be small, so that people on low pay can still cover their bills, and leaving "
                    "the plan should take one click, not ten forms. With those limits, I see it as a useful "
                    "push and not as pressure."
                ),
            },
        ],
    },
}

FORM = {
    "number": 12,
    "theme": "Daylight saving time and desire paths; leap years, canned food, the hedonic treadmill, satellite "
             "navigation",
    "reading": {"router": READING_ROUTER, "lower": READING_LOWER, "upper": READING_UPPER},
    "listening": {"router": LISTENING_ROUTER, "lower": LISTENING_LOWER, "upper": LISTENING_UPPER},
    "writing": WRITING,
    "speaking": SPEAKING,
}
