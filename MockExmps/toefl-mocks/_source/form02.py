"""TOEFL iBT practice test 02. Structure copied from form01.py; content follows the Form 02 row of AUTHORING.md."""

from common import build, lcr, q

# ===============================================================================================================
# READING
# ===============================================================================================================
READING_ROUTER = [
    {
        "type": "complete_words",
        "subject": "Biology",
        "text": (
            "Photosynthesis is the process by which green plants make their own food. "
            "Their lea[ves] take i[n] carbon dio[xide] from t[he] air, a[nd] their ro[ots] absorb water from the "
            "soil. "
            "Inside ea[ch] leaf, li[ght] energy tu[rns] these mate[rials] into sugar. "
            "During this process, the plant also releases oxygen into the air. "
            "Because animals eat plants and breathe oxygen, almost all life on Earth depends on photosynthesis."
        ),
    },
    {
        "type": "complete_words",
        "subject": "Economics",
        "text": (
            "The law of supply and demand explains how prices are set in a market. "
            "When ma[ny] people wa[nt] an it[em] that i[s] hard t[o] find, i[ts] price rises. "
            "In cont[rast], when sup[ply] is gre[ater] than dem[and], sellers lower their prices to attract "
            "buyers. "
            "Over time, these changes push the price toward a level at which the amount offered matches the "
            "amount people wish to buy."
        ),
    },
    {
        "type": "daily_life",
        "format": "notice",
        "heading": "Read a sign.",
        "text": """
MERRITT HOUSE LAUNDRY ROOM
Open daily, 7:00 a.m. to 11:00 p.m.

- Washers: $1.50 per load. Dryers: $1.00 per load.
- The machines take the Merritt laundry card only, not coins. Add money to your card in the lobby.
- Clean the lint filter after using a dryer.
- Remove your clothes as soon as a machine stops. Items left for more than one hour may be moved to the shelf by the door.

Broken machine? Tell the front desk.
""".strip(),
        "questions": [
            q("How much does it cost to wash and then dry two loads of clothes?",
              "$5.00",
              "$2.50",
              "$3.00",
              "$4.00",
              "A", "inference",
              "'Washers: $1.50 per load. Dryers: $1.00 per load.' One load washed and dried is $2.50, so two "
              "loads are $5.00. $3.00 is two washes only, and $2.50 is one load."),
            q("A resident comes back two hours after a dryer stopped, and the clothes are no longer in it. "
              "Where should the resident look first?",
              "In the lobby, next to the card machine",
              "On the shelf near the laundry room door",
              "At the front desk, with the staff",
              "In a washer that has just finished",
              "B", "inference",
              "'Items left for more than one hour may be moved to the shelf by the door.' Two hours is more than "
              "one. The lobby is where money is added to a card, and the front desk is for reporting a broken "
              "machine."),
        ],
    },
    {
        "type": "daily_life",
        "format": "email",
        "heading": "Read an email.",
        "text": """
To: Residents of 48 Alder Street
From: Hana Kobayashi
Subject: Safety inspection on October 13

Dear tenants,

As your landlord, I must have every apartment inspected once a year. This year's inspection will take place on Tuesday, October 13, between 9:00 a.m. and 1:00 p.m. The inspector will begin on the first floor and reach the upper floors after 11:00. He will test the smoke detectors, check the window locks, and look at the heating system. Each visit takes about fifteen minutes.

You do not need to be at home, because I will come with the inspector and open the door with my key. Before the visit, please clear the space around your heater and keep any pets in a closed room.

If something else needs repair, such as a dripping faucet, write it on the attached form and leave it on your kitchen table. I will arrange those repairs separately.

Best regards,
Hana Kobayashi
""".strip(),
        "questions": [
            q("Why did Ms. Kobayashi write the email?",
              "To tell tenants on which day their repairs will be done",
              "To ask tenants to stay at home on the morning of October 13",
              "To tell tenants about a yearly check and how to prepare",
              "To warn tenants about a fault in the heating system",
              "C", "purpose",
              "'I must have every apartment inspected once a year. This year's inspection will take place on "
              "Tuesday, October 13'; the second paragraph says how to prepare. Repairs will be arranged "
              "'separately', tenants 'do not need to be at home', and the heating is only checked."),
            q("A tenant on the third floor would like to be present during the inspection. When should the "
              "tenant be at home on October 13?",
              "Between 11:00 a.m. and 1:00 p.m.",
              "Between 9:00 and 11:00 a.m.",
              "For fifteen minutes at 9:00 a.m.",
              "At any time after 1:00 p.m.",
              "A", "inference",
              "The inspection runs 'between 9:00 a.m. and 1:00 p.m.', and the inspector will 'reach the upper "
              "floors after 11:00'. The hours before 11:00 are for the first floor."),
            q("Which of the following are tenants NOT asked to do?",
              "Let the inspector into the apartment",
              "Shut their pets in a room",
              "Make room around the heater",
              "Note other problems on a form",
              "A", "negative",
              "The landlord will 'open the door with my key', so tenants need not let anyone in. The other "
              "three are requested: 'clear the space around your heater', 'keep any pets in a closed room', "
              "'write it on the attached form'."),
        ],
    },
    {
        "type": "daily_life",
        "format": "text_messages",
        "heading": "Read a chain of text messages.",
        "text": """
Tomás (12:10 p.m.): Ms. Reyes's last day at the lab is Friday. Should we get her something from all of us?
Ji-woo (12:13 p.m.): Good idea! She's always borrowing my pen. What about a nice one with her name on it?
Tomás (12:15 p.m.): Perfect. The one in the campus shop is $30, so that's $5 from each of us. Can you order it?
Ji-woo (12:16 p.m.): Sure. Adding the name takes two days, so I'll order and pay for it tonight, and it'll be ready on Thursday. I'll collect the money tomorrow.
""".strip(),
        "questions": [
            q("How many people are sharing the cost of the gift?",
              "Two",
              "Six",
              "Five",
              "Three",
              "B", "inference",
              "The pen costs $30 and 'that's $5 from each of us', so six people are paying. 'Two' is the number "
              "of days needed to add the name, and 'five' is each person's share in dollars."),
            q("What can be inferred about the gift?",
              "It is a pen that Ji-woo already owns.",
              "Ji-woo will pay for it before the others pay her.",
              "It will not be ready until Ms. Reyes has left.",
              "Tomás has already chosen and ordered it.",
              "B", "inference",
              "Ji-woo will 'order and pay for it tonight' but 'collect the money tomorrow', so she pays first. The pen is "
              "ordered from the campus shop, it is 'ready on Thursday' while Ms. Reyes's last day is Friday, and "
              "Tomás asks 'Can you order it?'"),
        ],
    },
    {
        "type": "daily_life",
        "format": "webpage",
        "heading": "Read a webpage.",
        "text": """
BRIARWOOD COMMUNITY CENTER
Weekend Workshops in November

Bread Baking Basics
Saturday, Nov. 7, 10:00 a.m. to 1:00 p.m. | $25 | All ingredients included

Healthy Houseplants
Saturday, Nov. 14, 2:00 to 4:00 p.m. | Free | Bring one plant from home

Watercolor Landscapes
Sunday, Nov. 15, 1:00 to 3:30 p.m. | $18 | Paper and paint provided

Knitting for Beginners
Sunday, Nov. 22, 11:00 a.m. to 1:00 p.m. | $12 | Bring your own needles; yarn is supplied

Registration
Sign up online or at the front desk at least three days before the workshop. Each workshop is limited to 12 people. Members of the center pay 20% less for all workshops. Your fee will be returned if you cancel two or more days in advance.
""".strip(),
        "questions": [
            q("What is the last day on which a person can sign up for Watercolor Landscapes?",
              "November 8",
              "November 13",
              "November 15",
              "November 12",
              "D", "inference",
              "The workshop is on 'Sunday, Nov. 15', and people must sign up 'at least three days before the "
              "workshop', so November 12 is the last possible day. November 13 would be only two days before."),
            q("How much would a member of the center pay for the bread workshop?",
              "$5",
              "$23",
              "$20",
              "$25",
              "C", "inference",
              "The workshop costs $25 and members 'pay 20% less', which is $5 off, so $20."),
            q("What do Healthy Houseplants and Knitting for Beginners have in common?",
              "People must bring something from home.",
              "They take place on the same weekend.",
              "They cost nothing for people to attend.",
              "They run for more than two hours.",
              "A", "detail",
              "'Bring one plant from home' and 'Bring your own needles'. They are on Nov. 14 and Nov. 22, only "
              "the plant workshop is free, and each lasts exactly two hours (2:00 to 4:00; 11:00 to 1:00)."),
        ],
    },
    {
        "type": "academic",
        "subject": "Urban studies",
        "title": "Gardens Above the Street",
        "paragraphs": [
            "A green roof is a rooftop that is partly or completely covered with living plants. Beneath the "
            "plants lie several layers: soil or a lighter growing material, a drainage layer, and a waterproof "
            "sheet that protects the building. Grass-covered roofs are centuries old, but the modern version was "
            "developed in Germany in the second half of the twentieth century and has since spread worldwide.",
            "The benefits are considerable. During a storm, the soil and plants hold much of the rain and "
            "release it slowly, which reduces the pressure on city drains and lowers the risk of flooded "
            "streets. In summer, a planted roof stays far cooler than a dark conventional one, so the rooms "
            "below need less air conditioning. Green roofs also offer food and shelter to insects and birds in "
            "neighborhoods with little open land.",
            "Nevertheless, green roofs are not suitable everywhere. Wet soil is heavy, and many older buildings "
            "would have to be strengthened before they could carry it. A green roof also costs more to install "
            "than an ordinary one, and its plants need occasional care. For these reasons, some cities offer tax "
            "reductions or direct payments to owners who install them, while others require them on large new "
            "buildings. Supporters argue that the long-term savings outweigh the initial expense.",
        ],
        "questions": [
            q("What is the passage mainly about?",
              "How German builders invented the grass-covered roof",
              "Why city streets flood more often than they once did",
              "Why planted roofs cost less than ordinary ones",
              "What green roofs offer and what limits their use",
              "D", "main_idea",
              "Paragraph 2 sets out the benefits; paragraph 3 begins 'Nevertheless, green roofs are not suitable "
              "everywhere' and gives the drawbacks. Grass roofs are 'centuries old', and a green roof 'costs "
              "more to install'."),
            q("According to the passage, why do green roofs lower the risk of flooded streets?",
              "They carry rainwater away through a drainage layer.",
              "They slow the rate at which rain reaches the drains.",
              "They stop rain from passing the waterproof sheet.",
              "They turn most of the rain into food for plants.",
              "B", "factual",
              "'The soil and plants hold much of the rain and release it slowly, which reduces the pressure on "
              "city drains.' The drainage layer and the waterproof sheet are only named as parts of the roof."),
            q('The word "considerable" in the passage is closest in meaning to',
              "debatable", "well known", "substantial", "immediate",
              "C", "vocabulary",
              "Considerable means large in amount or importance; the paragraph then lists three major "
              "benefits, none of which is presented as doubtful, familiar or quick."),
            q("How does the third paragraph relate to the second?",
              "It adds further examples of the benefits listed there.",
              "It sets practical obstacles against those benefits.",
              "It explains how those benefits were first measured.",
              "It shows that only new buildings enjoy those benefits.",
              "B", "paragraph_relationship",
              "It opens with 'Nevertheless, green roofs are not suitable everywhere' and then gives weight, cost "
              "and care. Older buildings can still carry a green roof once 'strengthened', so the benefits are "
              "not limited to new ones."),
            q("What can be inferred about the cities that pay owners to install green roofs?",
              "They have found that planted roofs need no care.",
              "They mostly have buildings too old to carry soil.",
              "They do not allow ordinary roofs on new buildings.",
              "They think cost would otherwise put owners off.",
              "D", "inference",
              "A green roof 'costs more to install than an ordinary one... For these reasons, some cities offer "
              "tax reductions or direct payments': the money answers the extra cost. Requiring green roofs is "
              "what 'others' do, and the plants 'need occasional care'."),
        ],
    },
]

READING_LOWER = [
    {
        "type": "complete_words",
        "subject": "Geology",
        "text": (
            "A volcano is an opening in the surface of the Earth. "
            "Deep be[low] the gro[und], it i[s] so h[ot] that ro[ck] melts in[to] a thick liquid called magma. "
            "Because ma[gma] is lig[hter] than t[he] rock aro[und] it, it slowly rises toward the surface. "
            "When it breaks through, the volcano erupts, and the liquid rock, now called lava, flows over the "
            "land. "
            "Over thousands of years, layers of cooled lava can build a tall mountain."
        ),
    },
    {
        "type": "daily_life",
        "format": "advertisement",
        "heading": "Read an advertisement.",
        "text": """
MOVING SALE: USED FURNITURE

I am moving to another country at the end of May, so everything must go!

- Wooden desk with two drawers: $40
- Desk chair: $15 (free if you buy the desk)
- Bookcase with five shelves: $25
- Small blue sofa: $60

All items are in good condition. You must come and pick them up yourself by May 28. Cash only.
Text Dmitri at 555-0117 to choose a time.
""".strip(),
        "questions": [
            q("Why is Dmitri selling his furniture?",
              "His furniture is in poor condition.",
              "He wants cash to buy a new desk.",
              "He is going to live abroad.",
              "He is moving to a smaller home.",
              "C", "purpose",
              "'I am moving to another country at the end of May, so everything must go!' The items are 'in "
              "good condition'."),
            q("How much does a person pay for the desk and the desk chair together?",
              "$55",
              "$25",
              "$15",
              "$40",
              "D", "detail",
              "The desk is $40 and the chair is 'free if you buy the desk', so the two cost $40. $55 adds the "
              "chair's usual price."),
        ],
    },
    {
        "type": "daily_life",
        "format": "instructions",
        "heading": "Read a set of instructions.",
        "text": """
HOW TO USE THE SELF-CHECKOUT MACHINE

1. Touch the screen and choose your language.
2. Hold your library card under the red light until you hear a beep.
3. Place your books flat on the gray table, one on top of another. You can borrow up to five items at one time.
4. Look at the list on the screen. If a title is missing, take the books off the table and try again.
5. Touch "Finish." You can get your receipt on paper or by email. It shows the day when your books are due.

Please note:
- DVDs and magazines cannot be borrowed at this machine. Take them to the front desk.
- If you owe more than $10 in fines, the machine will not accept your card. Please speak to a librarian.
""".strip(),
        "questions": [
            q("What should you do if a book is missing from the list on the screen?",
              "Touch \"Finish\" and ask for a receipt",
              "Hold your card under the red light again",
              "Carry the books to the front desk",
              "Remove the books and place them again",
              "D", "detail",
              "Step 4: 'If a title is missing, take the books off the table and try again.'"),
            q("What can a person NOT do at this machine?",
              "Get a receipt by email",
              "Borrow a magazine",
              "Borrow five books at once",
              "Choose a language",
              "B", "negative",
              "'DVDs and magazines cannot be borrowed at this machine.' The other three are in steps 5, 3 and 1."),
            q("Who needs to talk to a librarian?",
              "Someone who wants a paper receipt",
              "Someone who is borrowing five books",
              "Someone who owes $15 in fines",
              "Someone who needs another language",
              "C", "inference",
              "The machine will not accept the card of anyone who owes 'more than $10 in fines', and $15 is more "
              "than $10. The machine itself offers paper receipts, five items and a choice of language."),
        ],
    },
]

READING_UPPER = [
    {
        "type": "complete_words",
        "subject": "Psychology",
        "text": (
            "Confirmation bias is the tendency to favor information that supports what a person already "
            "believes. "
            "People not[ice] and reme[mber] evidence th[at] agrees wi[th] their opin[ions] while igno[ring] facts "
            "that challenge them. "
            "For inst[ance], a man[ager] who exp[ects] a wor[ker] to fail may see only that person's mistakes. "
            "Because the bias usually operates unconsciously, researchers are trained to look deliberately for "
            "evidence that could prove their own ideas wrong."
        ),
    },
    {
        "type": "academic",
        "subject": "Anthropology",
        "title": "Did Cooking Make Us Human?",
        "paragraphs": [
            "The human brain is an expensive organ. Although it makes up only about two percent of body weight, "
            "it consumes roughly a fifth of the energy the body uses at rest. How our ancestors managed to feed "
            "such a demanding organ is a long-standing puzzle. One influential answer, proposed by the "
            "primatologist Richard Wrangham, is that they learned to cook.",
            "Heat softens food and begins to break it down before it is eaten. As a result, the body obtains "
            "more energy from a cooked meal than from the same meal raw and spends less effort chewing and "
            "digesting it. Wild chimpanzees spend several hours a day simply chewing. According to Wrangham, "
            "cooking freed early humans from this burden, and the surplus energy allowed the brain to expand. He "
            "links the change to Homo erectus, a species that appeared nearly two million years ago with smaller "
            "teeth and a larger brain than its predecessors.",
            "Skeptics point to a gap in the record. Clear traces of controlled fire, such as hearths, are much "
            "younger than the first Homo erectus fossils. Some researchers therefore credit other changes, "
            "including eating more meat or pounding food with stone tools, for the early growth of the brain. "
            "The debate remains open, yet few doubt that cooking, whenever it began, reshaped the human body.",
        ],
        "questions": [
            q("What is the passage mainly about?",
              "Why chimpanzees never developed brains as large as ours",
              "How ancient hearths settled a debate about early fire",
              "A contested account of how a growing brain was fueled",
              "How meat, rather than cooking, enlarged the human brain",
              "C", "main_idea",
              "The passage asks how our ancestors fed 'such a demanding organ', presents Wrangham's answer "
              "('they learned to cook') and then the skeptics' objection: 'The debate remains open.' Meat is only "
              "one of the 'other changes' some researchers prefer."),
            q("In Wrangham's view, how did cooking make a larger brain possible?",
              "It cut the hours that had to be spent finding food.",
              "It let teeth shrink, which left more room for the brain.",
              "It lowered the energy that the brain consumes at rest.",
              "It raised the net energy gained from the same food.",
              "D", "inference",
              "'The body obtains more energy from a cooked meal than from the same meal raw and spends less "
              "effort chewing and digesting it', and that 'surplus energy allowed the brain to expand'. The hours "
              "saved were spent chewing, not searching; smaller teeth are named only as a feature of Homo "
              "erectus."),
            q('The word "surplus" in the passage is closest in meaning to',
              "stored", "essential", "combined", "excess",
              "D", "vocabulary",
              "Surplus energy is energy left over beyond what is needed, here the energy no longer spent on "
              "chewing and digesting; that is, excess energy."),
            q("Why does the author mention wild chimpanzees?",
              "To show that a large brain can be fed on a raw diet",
              "To name the species from which Homo erectus arose",
              "To indicate what a raw diet costs a primate",
              "To give an example of an animal that refuses cooked food",
              "C", "purpose",
              "'Wild chimpanzees spend several hours a day simply chewing'; cooking 'freed early humans from "
              "this burden'. The chimpanzees show the price of eating everything raw."),
            q('What does the "gap in the record" suggest about Wrangham\'s proposal?',
              "The early start it proposes for cooking lacks firm support.",
              "It has been disproved, since Homo erectus ate food raw.",
              "It places the first hearths before the brain began to grow.",
              "Most researchers now deny that cooking shaped the body.",
              "A", "inference",
              "'Clear traces of controlled fire... are much younger than the first Homo erectus fossils', so "
              "nothing yet shows fire at the time the theory requires. But 'the debate remains open' and 'few "
              "doubt that cooking... reshaped the human body'."),
        ],
    },
]

# ===============================================================================================================
# LISTENING
# ===============================================================================================================
LISTENING_ROUTER = [
    lcr("M-US", "Where did you get that jacket?",
        "At the market by the station.",
        "I got it about two weeks ago.",
        "It's much warmer than my old one.",
        "I'll get my jacket and meet you there.",
        "A", "'Where' needs a place. 'About two weeks ago' answers 'when', 'much warmer' answers what the jacket "
             "is like, and the last reply only repeats 'get' and 'jacket'."),
    lcr("F-UK", "Could you turn the music down a little?",
        "Sure, I'll turn it up right away.",
        "Sorry, I didn't realize it was so loud.",
        "It's the third song on their new album.",
        "Thanks, I can hear it much better now.",
        "B", "A request to lower the volume is answered with an apology that accepts it. 'Turn it up' does the "
             "opposite, 'the third song' answers a question about which song, and 'Thanks' belongs to the person "
             "who made the request."),
    lcr("M-AU", "How was the food at that new noodle place?",
        "It's on Clark Street, next to the bank.",
        "Yes, we'd love to try it sometime.",
        "A bit salty, but the portions were huge.",
        "It opened about a month ago, I think.",
        "C", "'How was the food?' asks for an opinion from someone who has eaten there. 'On Clark Street' "
             "answers 'where', 'a month ago' answers 'when', and 'Yes, we'd love to try it' answers an "
             "invitation."),
    lcr("F-US", "Have you finished the reading for tomorrow's seminar?",
        "Yes, she finished it over the weekend.",
        "The seminar finishes at four, as usual.",
        "I still have two chapters to go.",
        "It's about forty pages, I believe.",
        "C", "'Two chapters to go' means 'not yet' without saying 'no'. 'She finished it' is about another "
             "person, 'finishes at four' is about when the seminar ends, and 'forty pages' answers 'how long'."),
    lcr("M-UK", "My laptop battery barely lasts an hour these days.",
        "Good, so it's still working well.",
        "Maybe it's time to get a new one.",
        "It took an hour to charge mine, too.",
        "I'll be at the lab in about an hour.",
        "B", "The speaker is complaining about a weak battery, so a suggestion fits. 'Good' treats the complaint "
             "as good news, 'to charge mine, too' is about charging time, which was not mentioned, and the last "
             "reply only repeats 'an hour'."),
    lcr("F-AU", "Who's leading the discussion group this week?",
        "We're discussing chapter nine, I think.",
        "It's her first time leading a group.",
        "Amira volunteered, as far as I know.",
        "They meet in the library at three.",
        "C", "'Who' needs a person. 'Chapter nine' answers 'what', 'in the library at three' answers 'where' "
             "and 'when', and 'her first time' talks about a leader nobody has named yet."),
    lcr("M-US", "Would you rather meet on Tuesday or Thursday?",
        "Thursday works better for me.",
        "Yes, that would be great.",
        "We met on a Tuesday, I think.",
        "I'd rather not meet in the library.",
        "A", "The speaker offers two days, so the reply must pick one; 'Yes' picks neither. 'We met on a "
             "Tuesday' is about the past, and 'not meet in the library' is about the place."),
    lcr("F-UK", "Do you mind if I borrow your charger for a minute?",
        "Go ahead. It's in my bag.",
        "Yes, please. Mine is almost dead.",
        "Thanks. I'll bring it right back.",
        "I charged mine for an hour last night.",
        "A", "'Go ahead' gives permission and says where the charger is. 'Yes, please' accepts an offer, and "
             "'Thanks. I'll bring it right back' is what the borrower would say next; 'I charged mine' only "
             "repeats a word."),
    lcr("M-AU", "This line for coffee is taking forever.",
        "A large one with milk, please.",
        "Yes, it moved really fast today.",
        "I drew the line at three cups.",
        "Let's try the stand outside.",
        "D", "The speaker is complaining about the wait, so the natural reply proposes another place. 'A large "
             "one' is an order to the server, 'Yes, it moved really fast' agrees with the opposite of what was "
             "said, and 'drew the line' uses another meaning of 'line'."),
    lcr("F-US", "Aren't you supposed to be in chemistry lab right now?",
        "Yes, the lab is on the ground floor.",
        "I suppose chemistry is harder than physics.",
        "It was canceled this morning.",
        "No, you aren't late for it at all.",
        "C", "The speaker is surprised to see the other person; 'It was canceled' explains why he or she is not "
             "in the lab. 'On the ground floor' answers 'where', 'you aren't late' is about the wrong person, "
             "and 'I suppose' only sounds like 'supposed'."),
    lcr("M-UK", "What did Professor Hale say about your proposal?",
        "It's about pollution in local rivers.",
        "I proposed it to him last Tuesday.",
        "He said it to the whole class today.",
        "He wants me to narrow it down.",
        "D", "The question asks for the professor's comment. 'Pollution in local rivers' is the topic of the "
             "proposal, 'last Tuesday' answers 'when', and 'to the whole class' answers 'to whom'."),
    lcr("F-AU", "Let me know if you need a hand moving those boxes.",
        "Sure, I can help you after lunch.",
        "My hands are quite cold, actually.",
        "Thanks, but I think I can manage.",
        "You're welcome. They weren't heavy.",
        "C", "'Need a hand' is an offer of help, politely turned down by 'I can manage'. 'I can help you' "
             "offers help back to the person who offered, 'You're welcome' answers thanks, and 'My hands are "
             "quite cold' takes 'hand' literally."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between a student and an employee at the registrar's office.",
        "voices": {"Woman": "F-AU", "Man": "M-UK"},
        "script": [
            ("Woman", "Hi. I'd like to add Statistics 210, but the website says the add period ended on Friday."),
            ("Man", "That's right. After the deadline, you need a late-add form signed by the instructor."),
            ("Woman", "Oh. So I'm not too late?"),
            ("Man", "Not if there's still space in the class."),
            ("Woman", "There is. Actually, I've been sitting in on the lectures since the first week."),
            ("Man", "That'll help. Take this form to your instructor. If she signs it, bring it back here by "
                    "Wednesday."),
            ("Woman", "Is there a fee?"),
            ("Man", "Twenty-five dollars, but you only pay when you hand in the form."),
            ("Woman", "OK. Her office hours start at two, so I'll go straight there."),
        ],
        "questions": [
            q("Why does the woman mention that she has been sitting in on the lectures?",
              "To show that she has kept up with the course",
              "To ask if she may attend without registering",
              "To explain why she missed the add deadline",
              "To show that the instructor has already agreed",
              "A", "function",
              "She adds 'Actually, I've been sitting in on the lectures since the first week', and the man "
              "answers 'That'll help': it supports her late request. The instructor has not signed anything "
              "yet."),
            q("What will the woman most likely do on her next visit to the registrar's office?",
              "Pick up a late-add form to fill in",
              "Hand in the signed form and pay a fee",
              "Ask whether the class still has space",
              "Show her notes from the lectures",
              "B", "inference",
              "'If she signs it, bring it back here by Wednesday', and the twenty-five dollars is due 'when you "
              "hand in the form'. She already has the form and has already said there is space."),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation between two roommates.",
        "voices": {"Man": "M-US", "Woman": "F-UK"},
        "script": [
            ("Man", "Nadia, can we talk about the apartment? The kitchen's getting pretty messy."),
            ("Woman", "I know. And I feel like I'm the only one who ever takes out the trash."),
            ("Man", "Fair enough. And I always end up doing the dishes. Why don't we split things up properly?"),
            ("Woman", "OK. I don't mind the dishes, honestly. It's the bathroom I can't stand."),
            ("Man", "Then I'll take the bathroom and the trash, and you do the dishes and the floors."),
            ("Woman", "Deal. Should we write it down so we don't forget?"),
            ("Man", "Good idea. I'll put a list on the fridge tonight."),
        ],
        "questions": [
            q("What does the man mean when he says, \"Fair enough\"?",
              "He accepts that her complaint is reasonable.",
              "He thinks the chores are already shared equally.",
              "He agrees to take out the trash that evening.",
              "He believes she should wash the dishes.",
              "A", "function",
              "It answers 'I feel like I'm the only one who ever takes out the trash.' He accepts the "
              "point, adds his own complaint about the dishes and proposes to 'split things up properly', "
              "so the chores were not yet shared fairly."),
            q("Why does the man take the bathroom as one of his jobs?",
              "He made most of the mess in it.",
              "The woman dislikes cleaning it.",
              "The woman already takes out the trash.",
              "It was on the list on the fridge.",
              "B", "inference",
              "The woman says 'It's the bathroom I can't stand', and he answers 'Then I'll take the "
              "bathroom and the trash'. The list has not been written yet."),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation between a student and a professor.",
        "voices": {"Man": "M-AU", "Woman": "F-US"},
        "script": [
            ("Man", "Come in, Leila. I've read the draft of your lab report."),
            ("Woman", "Thanks, Professor Vasquez. Was it all right?"),
            ("Man", "Well, your method section is excellent. Anyone could repeat the experiment from it."),
            ("Woman", "Oh, good. I spent ages on that part."),
            ("Man", "It shows. The results are where I got lost, though. You've put all the numbers into long "
                    "paragraphs."),
            ("Woman", "Should I use a table instead?"),
            ("Man", "A table, and maybe a graph of the temperature changes. Then the pattern jumps out."),
            ("Woman", "OK. And the conclusion?"),
            ("Man", "It's only two sentences. Tell me whether the results matched your prediction, and why."),
            ("Woman", "Got it. I'll send you a new version by Monday."),
        ],
        "questions": [
            q('What does the professor mean when he says, "Then the pattern jumps out"?',
              "The trend in her data will be easy to see.",
              "Her numbers will no longer fit her method.",
              "Her prediction will turn out to be wrong.",
              "The table will take less space than text.",
              "A", "function",
              "He 'got lost' in numbers written as 'long paragraphs'; with a table and a graph the reader sees "
              "the pattern at once."),
            q("What can be inferred about the conclusion of the student's draft?",
              "It repeats the numbers from the results.",
              "It is the part she spent the most time on.",
              "It shows that her prediction was wrong.",
              "It does not yet discuss her prediction.",
              "D", "inference",
              "'It's only two sentences. Tell me whether the results matched your prediction, and why': that is "
              "what is missing. The part she 'spent ages on' is the method section."),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation at a bicycle repair shop.",
        "voices": {"Woman": "F-AU", "Man": "M-US"},
        "script": [
            ("Woman", "Morning. What can I do for you?"),
            ("Man", "My back tire keeps going flat. I pumped it up last night, and it was empty again this "
                    "morning."),
            ("Woman", "Sounds like a slow leak. Let me see. Yep, there's a tiny piece of glass stuck in the "
                      "tire."),
            ("Man", "Can you patch it?"),
            ("Woman", "I could, but this tube already has two patches on it. I'd put in a new one. It's eight "
                      "dollars, plus five for the work."),
            ("Man", "That's fine. How long will it take?"),
            ("Woman", "About fifteen minutes. But honestly, the tire itself is pretty worn. You'll want to "
                      "replace it before winter."),
            ("Man", "I'll think about that next month. Just the tube today, please."),
        ],
        "questions": [
            q("Why does the woman advise against patching the tube?",
              "A patch would take longer than fifteen minutes.",
              "The glass has damaged the tire in two places.",
              "A new tube costs less than another patch.",
              "The tube has already been repaired twice.",
              "D", "detail",
              "'I could, but this tube already has two patches on it. I'd put in a new one.'"),
            q("How much will the man pay at the shop today?",
              "Five dollars",
              "Eight dollars",
              "Thirteen dollars",
              "Fifteen dollars",
              "C", "inference",
              "The tube is 'eight dollars, plus five for the work', and he wants 'Just the tube today', not a "
              "new tire: thirteen dollars."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement on a campus shuttle bus.",
        "voice": "F-UK",
        "script": (
            "Attention, passengers. Starting this Monday, the Blue Line shuttle will follow a different route "
            "because Hillcrest Road is being repaired. The shuttle will not stop at the Arts Center. Instead, it "
            "will stop on Mill Street, in front of the bookstore, about a three-minute walk away. All other "
            "stops stay the same, and buses will still come every fifteen minutes. The road work should last "
            "about six weeks. You can get a new route map from your driver or on the transportation website."
        ),
        "questions": [
            q("What is the main purpose of the announcement?",
              "To apologize for buses that have been running late",
              "To explain a temporary change to one route",
              "To announce that a stop is closing for good",
              "To warn riders that buses will come less often",
              "B", "purpose",
              "'The Blue Line shuttle will follow a different route because Hillcrest Road is being repaired', "
              "and 'the road work should last about six weeks'. Buses 'will still come every fifteen minutes'."),
            q("What should a passenger who is going to the Arts Center do while the road work lasts?",
              "Wait for the shuttle on Hillcrest Road",
              "Get off on Mill Street and walk",
              "Take a different shuttle line",
              "Ask the driver for a new pass",
              "B", "inference",
              "The shuttle 'will not stop at the Arts Center. Instead, it will stop on Mill Street... about a "
              "three-minute walk away.' Hillcrest Road is the road being repaired."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement in a classroom.",
        "voice": "M-UK",
        "script": (
            "One more thing before you go. Next Thursday, we'll have a guest in class. Dr. Farah Aziz, who "
            "designs bridges for a living, will talk to us about how engineers test new materials. She took this "
            "very course twelve years ago, so she knows exactly what you're going through. Please read the short "
            "article I posted online, and come with at least one question for her. Oh, and we'll meet in the "
            "auditorium downstairs, not here, because the other section is joining us."
        ),
        "questions": [
            q("Why does the professor mention that Dr. Aziz once took the same course?",
              "To explain why she needs no introduction",
              "To show how much the course has changed",
              "To suggest she will understand the students",
              "To prove that engineers test new materials",
              "C", "function",
              "'She took this very course twelve years ago, so she knows exactly what you're going through.'"),
            q("What are the students expected to do before next Thursday?",
              "Post a question for the guest online",
              "Read an article and prepare a question",
              "Join the other section of the course",
              "Test a new material for the guest",
              "B", "detail",
              "'Please read the short article I posted online, and come with at least one question for her.' It "
              "is the article, not the question, that is online."),
        ],
    },
    {
        "type": "talk",
        "subject": "Astronomy",
        "voice": "F-US",
        "script": (
            "Raise your hand if you learned in school that there are nine planets. OK, quite a few of you. So "
            "what happened to number nine? Well, Pluto didn't change. Our definition did. Pluto was discovered "
            "in nineteen thirty, and for decades it was simply the ninth planet. But it was always a strange "
            "one. It's tiny, smaller than our own Moon, and its orbit is tilted compared with the others. Then, "
            "in the nineteen nineties, astronomers started finding more and more icy objects out beyond Neptune, "
            "in a region called the Kuiper Belt. And in two thousand five, they found one, later named Eris, "
            "that's about the same size as Pluto. So here was the problem. If Pluto's a planet, then Eris is "
            "too, and maybe dozens of others. Where do you stop? So in two thousand six, the International "
            "Astronomical Union voted on an official definition. A planet has to orbit the Sun, it has to be big "
            "enough for its gravity to pull it into a round shape, and it has to have cleared other objects out "
            "of its path. Pluto passes the first two tests. But it shares its neighborhood with all those icy "
            "bodies, so it fails the third. That's why it's now called a dwarf planet. Not everybody was happy "
            "about that, by the way, and some astronomers still argue the definition should change."
        ),
        "questions": [
            q("What is the talk mainly about?",
              "How the Kuiper Belt was first discovered",
              "Why Pluto is no longer counted as a planet",
              "How gravity pulls a planet into a round shape",
              "Why astronomers disagree about the size of Eris",
              "B", "main_idea",
              "The professor asks 'what happened to number nine?' and explains the new definition that made "
              "Pluto a dwarf planet."),
            q("What does the professor mean when she says, \"Pluto didn't change. Our definition did\"?",
              "Pluto's orbit shifted, so the rules were rewritten.",
              "Pluto was always known to be a dwarf planet.",
              "Astronomers first measured Pluto incorrectly.",
              "Pluto's new label comes from a decision people made.",
              "D", "inference",
              "Nothing happened to Pluto itself; in two thousand six the International Astronomical Union "
              "'voted on an official definition', and under it Pluto is 'now called a dwarf planet'. For "
              "decades it 'was simply the ninth planet'."),
            q("Why does the professor mention Eris?",
              "To show that Pluto is the largest body past Neptune",
              "To show why astronomers needed a firm definition",
              "To explain why the orbit of Pluto is tilted",
              "To give an example of a body that passes all three tests",
              "B", "function",
              "'If Pluto's a planet, then Eris is too, and maybe dozens of others. Where do you stop?' The "
              "vote on a definition followed. Eris is only 'about the same size as Pluto', and nothing is "
              "said about which tests it passes."),
            q("Which description of Pluto fits the definition the professor explains?",
              "It is round but has not cleared its path.",
              "It orbits the Sun but is not round.",
              "It has cleared its path but is too small.",
              "It is round but does not orbit the Sun.",
              "A", "detail",
              "A planet must orbit the Sun, be round and have 'cleared other objects out of its path'. 'Pluto "
              "passes the first two tests' but 'shares its neighborhood with all those icy bodies, so it fails "
              "the third'."),
        ],
    },
    {
        "type": "talk",
        "subject": "Business history",
        "voice": "M-AU",
        "script": (
            "Let's start with a number. Before nineteen thirteen, it took workers at Henry Ford's factory more "
            "than twelve hours to assemble the chassis of one Model T, that's the frame with the engine and "
            "wheels. About a year later, it took an hour and a half. "
            "What changed? Not the car. What changed was how the work moved. Before, the car stayed in one "
            "place, and teams of workers walked around it, fetching parts. Ford's engineers turned that around. "
            "They put the car on a moving line and had it travel past the workers. Each person stood in one spot "
            "and did one small job, over and over, maybe tightening the same two bolts all day. The results were "
            "dramatic. Because cars were faster to build, they were cheaper to build, and the price of a Model T "
            "fell year after year, until ordinary families could afford one. But there was a cost. The work was "
            "so dull and so tiring that workers kept quitting, and Ford had to keep hiring and training new "
            "ones. His answer, in nineteen fourteen, was the five-dollar day, roughly double the usual pay. It "
            "worked. People stayed. And, as it happened, with wages like that, his own workers could now buy the "
            "cars they were building."
        ),
        "questions": [
            q("What is the talk mainly about?",
              "Why Ford paid his workers less than other factories",
              "How the engine of the Model T was redesigned",
              "How a new way of organizing work changed car making",
              "Why ordinary families stopped buying the Model T",
              "C", "main_idea",
              "'What changed? Not the car. What changed was how the work moved': the talk describes the moving "
              "line and its results."),
            q("Why does the professor begin the talk with two assembly times?",
              "To show that the first cars were badly made",
              "To explain why Ford needed more workers",
              "To show how great the effect of the change was",
              "To compare Ford's factory with its rivals",
              "C", "function",
              "'More than twelve hours' fell to 'an hour and a half' about a year later; then he asks 'What "
              "changed?' The numbers set up the size of the improvement he goes on to explain."),
            q("What can be inferred about the work on the moving line?",
              "It was simple to do but hard to put up with.",
              "It made workers walk a long way for parts.",
              "It let each worker build a whole car alone.",
              "It was easy enough that nobody needed training.",
              "A", "inference",
              "Each person 'did one small job, over and over', yet the work was 'so dull and so tiring that "
              "workers kept quitting'. Walking around and fetching parts was the old system, and Ford 'had to "
              "keep hiring and training new ones'."),
            q("What does the professor imply about the five-dollar day?",
              "Its main aim was to help workers buy cars.",
              "It pushed up the price of the Model T.",
              "It fixed one problem and had an unplanned benefit.",
              "It came before the moving assembly line.",
              "C", "inference",
              "It was Ford's 'answer' to workers quitting ('It worked. People stayed.'), and, 'as it happened', "
              "his workers could now buy the cars: a side effect, not the aim."),
        ],
    },
]

LISTENING_LOWER = [
    lcr("F-AU", "How much is a sandwich here?",
        "Yes, with cheese.",
        "Four dollars fifty.",
        "They make them every morning.",
        "I had one for lunch today.",
        "B", "'How much' asks for a price. 'Yes, with cheese' answers a yes-or-no question, and the other replies say when the "
             "sandwiches are made and what the speaker ate."),
    lcr("M-UK", "Can you help me carry this bag?",
        "Sure. Where do you want it?",
        "It's a black bag with two handles.",
        "Thanks, that's very kind of you.",
        "No, I didn't bring one.",
        "A", "The speaker asks for help; 'Sure' agrees and asks where to put the bag. 'Thanks' is what the "
             "person asking would say afterwards."),
    lcr("F-US", "When is your birthday?",
        "It's on May second.",
        "I'm twenty-three this year.",
        "At a restaurant near my office.",
        "We had cake and coffee.",
        "A", "'When' needs a date. 'Twenty-three' gives an age and 'at a restaurant' a place."),
    lcr("M-AU", "Do you have any brothers or sisters?",
        "Yes, he's my older brother.",
        "Just one sister.",
        "My brother does, yes.",
        "No, she doesn't have any.",
        "B", "'Just one sister' answers the question about the listener's own family. 'He's my older brother' "
             "says who somebody is, and the other two replies are about a different person."),
    lcr("F-UK", "Let's have pizza tonight.",
        "It was delicious, thanks.",
        "He's having pizza, too.",
        "No, I didn't order any.",
        "Great. I'm really hungry.",
        "D", "A suggestion is accepted with 'Great'. 'It was delicious' and 'I didn't order any' are about the "
             "past, and 'He's having pizza' is about another person."),
    lcr("M-US", "Which bus goes to the city center?",
        "Two tickets to the center, please.",
        "It takes about twenty minutes.",
        "The number nine does.",
        "Every half hour.",
        "C", "'Which bus' needs the name or number of a bus. 'Twenty minutes' answers 'how long' and 'every "
             "half hour' answers 'how often'."),
    lcr("F-AU", "How was your weekend?",
        "On Saturday and Sunday.",
        "I'm going to the lake.",
        "Very relaxing, thanks.",
        "It starts on Friday night.",
        "C", "'How was...?' asks for an opinion about something in the past. 'I'm going to the lake' is about "
             "the future."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between two classmates.",
        "voices": {"Man": "M-UK", "Woman": "F-US"},
        "script": [
            ("Man", "Hi, Sofia. Do you want to study for the history test together?"),
            ("Woman", "Yes, good idea. But the library is closed on Sunday."),
            ("Man", "We can go to the Corner Cup Café. It's quiet in the afternoon."),
            ("Woman", "OK. What time?"),
            ("Man", "Is two o'clock good for you?"),
            ("Woman", "I have lunch with my aunt at one. Can we meet at three?"),
            ("Man", "Three is fine. I'll bring my notes from class."),
            ("Woman", "Great. And I'll bring the textbook. See you on Sunday."),
        ],
        "questions": [
            q("Why can't the woman meet at two o'clock?",
              "She is having lunch with a relative.",
              "The café is closed until three.",
              "The library opens late on Sunday.",
              "She has a history test at that time.",
              "A", "detail",
              "'I have lunch with my aunt at one. Can we meet at three?'"),
            q("What will the man bring on Sunday?",
              "His notes from class",
              "A book from the library",
              "Lunch for the two of them",
              "The history textbook",
              "A", "detail",
              "'I'll bring my notes from class.' The woman will bring the textbook."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement at a gym.",
        "voice": "M-AU",
        "script": (
            "Good morning, members. Here is a short message. The swimming pool will be closed tomorrow, "
            "Wednesday, for cleaning. It will open again on Thursday morning at six o'clock. Tomorrow's swimming "
            "class for beginners will not take place. Instead, the teacher will give an extra class next Monday "
            "at five. The exercise rooms and the changing rooms are open as usual. Thank you, and enjoy your "
            "workout."
        ),
        "questions": [
            q("Why will the pool be closed tomorrow?",
              "A beginners' class is using it.",
              "The swimming teacher is away.",
              "It is going to be cleaned.",
              "The changing rooms are closed.",
              "C", "detail",
              "'The swimming pool will be closed tomorrow, Wednesday, for cleaning.' The changing rooms 'are "
              "open as usual'."),
            q("When is the extra class for beginners?",
              "Tomorrow morning at six",
              "On Thursday at six",
              "On Wednesday at five",
              "Next Monday at five",
              "D", "detail",
              "'The teacher will give an extra class next Monday at five.' Thursday at six is when the pool "
              "opens again."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement from a student club.",
        "voice": "F-UK",
        "script": (
            "Hello, everyone. Do you want to practice a new language and make new friends? Then come to the "
            "first meeting of the Language Exchange Club. We meet this Wednesday at four thirty in Room 12 of "
            "the Student Center. At each meeting, you help a partner with your language for half an hour. Then "
            "your partner helps you with theirs. You don't need to sign up, and it's free. Just bring a notebook "
            "and a pen. Come and say hello!"
        ),
        "questions": [
            q("What is the announcement mainly about?",
              "A language class with a new teacher",
              "A room that students can reserve",
              "A club where students practice languages",
              "A course that students must sign up for",
              "C", "main_idea",
              "It invites students to 'the first meeting of the Language Exchange Club', where partners help "
              "each other. 'You don't need to sign up.'"),
            q("What should students bring to the meeting?",
              "Money for the fee",
              "A sign-up form",
              "A language textbook",
              "A notebook and a pen",
              "D", "detail",
              "'Just bring a notebook and a pen.' There is no sign-up and no fee."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement at a campus bookstore.",
        "voice": "M-US",
        "script": (
            "Attention, students. This is a reminder from the textbook rental desk. All rented books must come "
            "back by this Friday at five o'clock. Please bring them to the return desk at the back of the store, "
            "not to the front registers. Have your student card ready, because we scan it first. If you return "
            "a book late, there is a fee of ten dollars a day. If you would like to keep a book, you can buy it "
            "at the desk for half price. Thank you."
        ),
        "questions": [
            q("What is the announcement mainly about?",
              "Buying new books at half price",
              "Paying at the front registers",
              "Returning rented textbooks",
              "Getting a new student card",
              "C", "main_idea",
              "'This is a reminder from the textbook rental desk. All rented books must come back by this "
              "Friday at five o'clock.'"),
            q("What happens if a student brings a book back after Friday?",
              "The student has to buy the book.",
              "The student pays ten dollars a day.",
              "The student's card stops working.",
              "The desk will not accept the book.",
              "B", "detail",
              "'If you return a book late, there is a fee of ten dollars a day.' Buying the book is a choice, "
              "not a penalty."),
        ],
    },
]

LISTENING_UPPER = [
    lcr("F-US", "Any chance you could cover my shift on Saturday?",
        "Thanks, that would really help me out.",
        "You did, and I was really grateful.",
        "I would, but I'm away all weekend.",
        "I've already shifted all the furniture.",
        "C", "To 'cover a shift' is to work in someone's place. 'I would, but...' refuses politely with a "
             "reason. 'Thanks, that would really help' belongs to the person asking, 'You did' answers a "
             "question about the past, and 'shifted the furniture' takes 'shift' literally."),
    lcr("M-AU", "That midterm was a piece of cake, wasn't it?",
        "It will be, as long as we review.",
        "Speak for yourself. I ran out of time.",
        "No thanks, I've only just had lunch.",
        "Yes, I thought it was awful, too.",
        "B", "'A piece of cake' means very easy. 'Speak for yourself' disagrees: the exam was hard for the "
             "second speaker. 'It will be' treats a finished exam as a future one, 'Yes... awful, too' agrees "
             "with something the speaker did not say, and 'No thanks' takes the cake literally."),
    lcr("F-UK", "Apparently, they're thinking of cutting the funding for the writing center.",
        "That would be a real loss for students.",
        "Really? When did they decide to expand it?",
        "I had mine cut just yesterday.",
        "Then I'll think it over and let you know.",
        "A", "The speaker reports worrying news, and 'a real loss' reacts to what the cut would mean. "
             "'Expand it' is the opposite of what was said, 'I'll think it over' answers a request for a "
             "decision, and 'I had mine cut' takes 'cutting' literally."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between a student and an academic advisor.",
        "voices": {"Woman": "F-AU", "Man": "M-US"},
        "script": [
            ("Woman", "So, Kenji, your email said you're having second thoughts about engineering."),
            ("Man", "That's putting it mildly. I've been dragging myself to every lecture since September."),
            ("Woman", "And yet your grades are solid. What's drawing you to linguistics?"),
            ("Man", "I took the intro course as an elective, and for the first time I was actually reading "
                    "ahead."),
            ("Woman", "That counts for something. Still, switching in your third year isn't trivial. You'd need "
                      "at least two extra semesters."),
            ("Man", "I figured as much. My parents won't be thrilled about the tuition."),
            ("Woman", "Then before you burn any bridges, why not declare a minor this term? If you're still "
                      "hooked by spring, we'll file the paperwork."),
            ("Man", "A trial run. I can live with that."),
        ],
        "questions": [
            q('What does the man mean when he says, "That\'s putting it mildly"?',
              "His doubts are more serious than she suggests.",
              "He would rather not discuss the matter yet.",
              "She has misunderstood what his email said.",
              "His problem is smaller than it may sound.",
              "A", "function",
              "The advisor says he is 'having second thoughts'; he answers that this understates it and adds "
              "'I've been dragging myself to every lecture since September.'"),
            q("Why does the advisor propose a minor in linguistics?",
              "It would spare him the two extra semesters.",
              "It lets him test his interest before he commits.",
              "It would bring up his grades in engineering.",
              "It has to be declared before a major can change.",
              "B", "inference",
              "'Before you burn any bridges, why not declare a minor this term? If you're still hooked by "
              "spring, we'll file the paperwork.' He calls it 'a trial run'. The extra semesters and tuition "
              "would still follow a later switch."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement from a university careers office.",
        "voice": "M-UK",
        "script": (
            "A quick update for anyone planning to attend the Spring Career Fair. Owing to a clash with "
            "final-year exams, the fair has been pushed back from March third to March seventeenth. The venue, "
            "Rowan Sports Hall, is unchanged. What has changed is how you sign up. Rather than simply turning "
            "up, you'll need to reserve a one-hour entry slot through the careers portal and upload a résumé "
            "when you do. Slots open this Friday at noon, and judging by last year, the morning ones won't last "
            "long. Employers will see your résumé in advance, so make sure it's the version you'd want them to "
            "read."
        ),
        "questions": [
            q("What does the speaker imply students should do with their résumés?",
              "Bring printed copies to the sports hall",
              "Send them to the employers directly",
              "Upload them once the fair is over",
              "Polish them before reserving a slot",
              "D", "inference",
              "Students 'upload a résumé' when they reserve, and 'employers will see your résumé in advance, so "
              "make sure it's the version you'd want them to read': it must be ready before booking."),
            q("Why does the speaker refer to last year's fair?",
              "To explain why the date had to change",
              "To show that the hall is too small",
              "To remind students of the old sign-up rules",
              "To urge students to reserve early",
              "D", "function",
              "'Slots open this Friday at noon, and judging by last year, the morning ones won't last long': "
              "a hint to book quickly. The date changed because of 'a clash with final-year exams'."),
        ],
    },
    {
        "type": "talk",
        "subject": "Environmental science",
        "voice": "F-UK",
        "script": (
            "I'd like to clear up a misconception before we go any further. When people see photos of a "
            "bleached reef, all that ghostly white, they tend to assume they're looking at dead coral. They're "
            "not. Not yet, anyway. Here's what's going on. A coral is an animal, and living inside its tissue "
            "are microscopic algae. It's a partnership. The coral provides shelter, and the algae, through "
            "photosynthesis, supply most of the coral's food. They're also what gives a reef its color. Now, "
            "when the water stays unusually warm for several weeks, even by just a degree or two, that "
            "partnership breaks down. The algae start producing substances that are toxic to their host, and "
            "the coral responds by, well, evicting them. What's left is transparent tissue over a white "
            "skeleton. Hence, bleaching. So a bleached coral is alive, but it's essentially starving. If the "
            "water cools in time, the algae come back and the coral recovers. If it doesn't, the coral dies. "
            "And this is where I struggle to sound optimistic. A reef can bounce back from one bad summer, but "
            "that takes a decade or so. What we're seeing now are heat waves arriving every few years, which "
            "simply doesn't leave enough time. So when you read that a reef has recovered, I'd encourage you to "
            "ask: recovered for how long?"
        ),
        "questions": [
            q("What is the main purpose of the talk?",
              "To argue that bleached reefs are beyond saving",
              "To describe how algae attack healthy coral",
              "To correct a common belief about bleached coral",
              "To explain why reefs lose their color every summer",
              "C", "purpose",
              "'I'd like to clear up a misconception': people 'assume they're looking at dead coral. They're "
              "not.' The rest explains what bleaching really is. A reef 'can bounce back from one bad summer', "
              "so it is not beyond saving."),
            q("Why does the professor say this: \"Not yet, anyway\"?",
              "To admit that her first claim was wrong",
              "To show that the photos are out of date",
              "To suggest that bleaching does no harm",
              "To hint that the coral may still die",
              "D", "function",
              "Bleached coral is alive but 'essentially starving'; if the water does not cool, 'the coral "
              "dies'. 'Not yet' points ahead to that risk."),
            q("Why is a bleached coral in danger of dying?",
              "Its skeleton breaks down in the warm water.",
              "The toxic substances stay in its tissue.",
              "It no longer has anywhere to shelter.",
              "It has driven out its main source of food.",
              "D", "inference",
              "The algae 'supply most of the coral's food'; the coral responds to the toxins by 'evicting "
              "them', so 'a bleached coral is alive, but it's essentially starving'. Shelter is what the "
              "coral gives the algae."),
            q("What would the professor most likely say about a reef that is reported to have recovered?",
              "It shows that the heat waves are becoming milder.",
              "Its recovery may be undone by the next heat wave.",
              "It was probably never bleached in the first place.",
              "It should be fully regrown within a year or two.",
              "B", "attitude",
              "Recovery 'takes a decade or so', but heat waves now arrive 'every few years, which simply doesn't "
              "leave enough time'; hence her question 'recovered for how long?'"),
        ],
    },
    {
        "type": "talk",
        "subject": "Linguistics",
        "voice": "M-AU",
        "script": (
            "Here's something that ought to puzzle us more than it does. Nobody sits a two-year-old down and "
            "explains the past tense. And yet, by four or so, virtually every child is using it. So how do they "
            "pull that off? The obvious guess is imitation. Children just copy what they hear. But listen to "
            "the mistakes they make. A child will say 'I goed to the park' or 'two foots.' Now, no adult says "
            "'goed.' The child can't be copying. What she's done is work out a rule, put a 'd' sound on the end "
            "for the past, and apply it a little too enthusiastically. There's a lovely experiment from the "
            "nineteen fifties that makes the same point. The researcher, Jean Berko, showed young children a "
            "drawing of an imaginary creature and said, 'This is a wug.' Then she showed them two. 'Now there "
            "are two...' And the children said 'wugs.' They'd never heard that word in their lives, so they "
            "couldn't have memorized its plural. And interestingly, when parents do correct their children, it "
            "tends to be about facts, not grammar. Call a dog a cat, and you'll be corrected. Say something "
            "true in broken grammar, and you'll get a smile. So children aren't parrots. They're more like "
            "little scientists, testing guesses about a system no one has explained to them."
        ),
        "questions": [
            q("What is the main point of the talk?",
              "Children pick up grammar by copying adults.",
              "Parents seldom notice their children's errors.",
              "The past tense is learned later than plurals.",
              "Children build grammar rules on their own.",
              "D", "main_idea",
              "'The child can't be copying. What she's done is work out a rule'; 'children aren't parrots. "
              "They're more like little scientists.'"),
            q('Why does the professor mention the word "goed"?',
              "To show children use forms they have never heard",
              "To show adults sometimes make the same mistakes",
              "To explain why parents correct children's grammar",
              "To give an example of a word from an experiment",
              "A", "function",
              "'No adult says goed. The child can't be copying.' The invented word in the experiment is 'wug'."),
            q("Why was an invented word used in the experiment the professor describes?",
              "To find out whether children enjoy new words",
              "To test how well children remember drawings",
              "To make sure no child had heard its plural before",
              "To check whether parents had taught the rule",
              "C", "inference",
              "'They'd never heard that word in their lives, so they couldn't have memorized its plural': "
              "saying 'wugs' could only come from a rule."),
            q("What does the professor imply about the corrections parents make?",
              "They are how children learn most of their grammar.",
              "They make children afraid of saying things wrong.",
              "They cannot explain how children master grammar.",
              "They deal with grammar more often than with facts.",
              "C", "inference",
              "Corrections tend 'to be about facts, not grammar': 'Say something true in broken grammar, and "
              "you'll get a smile.' So correction cannot be the source of children's grammar."),
        ],
    },
]

# ===============================================================================================================
# WRITING
# ===============================================================================================================
WRITING = {
    "build": [
        build("Is the projector in Room 5 working again?",
              "I do not think anyone has repaired it.",
              ["I", "do not", "think", "anyone", "has", "repaired it"], "negation"),
        build("I'm going to the post office after class.",
              "Could you mail this letter for me?",
              ["could", "you", "mail", "this letter", "for me"], "modal"),
        build("I finally bought a ticket for the spring concert.",
              "How much did you pay for it?",
              ["how much", "did", "you", "pay", "for it"], "wh_question"),
        build("Should we take the bus or walk to the stadium?",
              "Walking is faster than waiting for the bus.",
              ["is", "faster than", "waiting", "for", "the bus"], "comparison", prefix="Walking"),
        build("I need to print my poster in color before class.",
              "Do you know whether the computer lab has a color printer?",
              ["do", "you know", "whether", "the computer lab", "has", "a color printer"], "embedded_question",
              extra="have"),
        build("Why is the main entrance closed?",
              "The front steps are being repaired this week.",
              ["the front steps", "are", "being", "repaired"], "passive", suffix="this week.", extra="is"),
        build("I've decided to study in Canada next year.",
              "Have you told your parents about your plans?",
              ["have you", "told", "your parents", "about", "your plans"], "perfect"),
        build("I need some advice about applying for the scholarship.",
              "Ask the professor who helped me with my application.",
              ["ask", "the professor", "who", "helped me", "with", "my application"], "relative_clause",
              extra="which"),
        build("Is the housing form due this week?",
              "I'm not sure when the form has to be submitted.",
              ["when", "the form", "has to", "be", "submitted"], "embedded_question",
              prefix="I'm not sure", extra="does"),
        build("I stayed up all night finishing the slides by myself.",
              "If you had called me, I would have helped you finish them.",
              ["I", "would have", "helped", "you finish", "them"], "conditional",
              prefix="If you had called me,"),
    ],
    "email": {
        "scenario": (
            "You are taking a marketing course, and your group of four is scheduled to give its final "
            "presentation next Monday. One member of your group, who prepared the section on survey results, has "
            "just learned that she will be away at a national swimming competition that day. The rest of the "
            "group does not want to present without her. You decide to write to your instructor, Professor "
            "Lindqvist."
        ),
        "to": "Professor Lindqvist",
        "subject": "Group 3 presentation on Monday",
        "bullets": [
            "Describe the problem your group has with the presentation date.",
            "Suggest one or two possible solutions.",
            "Ask how the change might affect your group's grade.",
        ],
        "model": """
Dear Professor Lindqvist,

I am writing on behalf of Group 3 in your marketing class. We are scheduled to give our final presentation next Monday, but one of our members, Aiko Tanaka, has been selected for a national swimming competition and will be out of town that day. Aiko prepared the section on our survey results, so it would be difficult for the rest of us to present it well without her.

We would like to suggest two possible solutions. We could exchange dates with one of the groups presenting on Wednesday, if one of them agrees. Alternatively, Aiko could record her part in advance, and we would play the video during our presentation on Monday.

Could you please tell us which of these you would accept? We would also like to ask whether presenting on a different day, or with a recorded section, would affect our grade.

Thank you for your understanding.

Sincerely,
Rahul Mehta
""".strip(),
    },
    "discussion": {
        "course": "education policy",
        "professor": {
            "name": "Dr. Moreau",
            "post": (
                "This week, we are examining how universities design their degree programs. At many "
                "universities, students must complete general education courses in fields unrelated to their "
                "major, so an engineering student may have to study literature and a history student may have "
                "to take a science class. Some educators see this as essential to a complete education, whereas "
                "others consider it a waste of students' time and money. What is your view? Should universities "
                "require every student to take courses outside their major? Why or why not?"
            ),
        },
        "students": [
            {
                "name": "Lucas",
                "post": (
                    "I support the requirement. Most of us chose our majors at eighteen, before we had tried "
                    "many subjects. A required course in another field can reveal an interest we never knew we "
                    "had. My cousin started in accounting, took a required geology class, and ended up changing "
                    "her major. Without that rule, she would never have found the career she loves."
                ),
            },
            {
                "name": "Yuna",
                "post": (
                    "I see it differently. University is already expensive, and every required course outside "
                    "my major costs money and delays the classes I actually need for my career. If I want to "
                    "learn about art or history, I can read books or watch free lectures online. Universities "
                    "should let adults decide how to spend their own time and tuition."
                ),
            },
        ],
        "model": (
            "In my view, universities should keep a requirement for courses outside the major, but it should be "
            "small and flexible. I understand Yuna's concern about cost; nobody wants to pay for classes that "
            "feel irrelevant. However, I think she overlooks how much working life changes. Many graduates end "
            "up in jobs that did not exist when they started their degrees, and they need skills from several "
            "fields to adapt. A programmer who has studied psychology, for example, can design software that "
            "people actually enjoy using. Lucas mentions discovering new interests, and I would add that mixed "
            "classes also teach students to work with people who think differently from them. To limit the "
            "cost, universities could require only three or four such courses and let students choose freely "
            "among them. That way, the requirement broadens students' education without holding them back."
        ),
    },
}

# ===============================================================================================================
# SPEAKING
# ===============================================================================================================
SPEAKING = {
    "repeat": {
        "scenario": (
            "You are learning how to serve customers at a campus café. Listen to your manager and repeat what "
            "he says. Repeat only once."
        ),
        "picture": "A campus café counter with an espresso machine, a pastry case and a small refrigerator.",
        "voice": "M-AU",
        "sentences": [
            "Greet every customer with a smile.",
            "The cups and lids are under the counter.",
            "Always ask whether the drink is for here or to go.",
            "Write the customer's name on the side of the cup.",
            "Milk and cream are kept in the small refrigerator on the left.",
            "If a customer asks for a drink we don't have, suggest something similar from the menu.",
            "When the line gets long, call a coworker from the back so that nobody waits more than five minutes.",
        ],
    },
    "interview": {
        "topic": "sleep habits",
        "scenario": (
            "You have agreed to take part in a research study about sleep habits. You will have a short online "
            "interview with a researcher. The researcher will ask you some questions."
        ),
        "voice": "F-US",
        "questions": [
            {
                "kind": "life",
                "q": (
                    "Thank you for joining me today. To start, I'd like to hear about a typical night. What "
                    "time do you usually go to bed and get up, and what do you do in the last hour before you "
                    "sleep?"
                ),
                "model": (
                    "On a normal weekday, I go to bed at around half past eleven and get up at seven, so I "
                    "sleep for about seven and a half hours. In the last hour before bed, I try to follow the "
                    "same routine. First, I prepare my bag and my clothes for the next morning so that I don't "
                    "have to rush. Then I take a warm shower and read a few pages of a novel. I have to admit "
                    "that I often look at my phone as well, even though I know it keeps me awake longer. On "
                    "weekends, I go to bed much later and sleep until nine or ten."
                ),
            },
            {
                "kind": "life",
                "q": (
                    "Some people do their best work early in the morning, while others feel more awake late at "
                    "night. Which kind of person are you, and how does that affect the way you plan your day?"
                ),
                "model": (
                    "I am definitely a morning person. My mind is clearest between about seven and eleven, so "
                    "I plan my day around those hours. I do the tasks that need the most concentration, such as "
                    "writing essays or solving math problems, before lunch. In the afternoon, I feel slower, so "
                    "I use that time for easier things like answering messages, shopping, or going to the gym. "
                    "By ten at night, I can hardly keep my eyes open, and anything I study then, I forget by "
                    "the next day. My friends who are night owls think this is strange, but getting up early "
                    "suits me."
                ),
            },
            {
                "kind": "opinion",
                "q": (
                    "Now I'd like to hear your opinion. Some people say that students today do not get enough "
                    "sleep because of smartphones and social media. Do you agree? Why or why not?"
                ),
                "model": (
                    "I mostly agree. Many students I know take their phones to bed and plan to check one "
                    "message, but then they keep watching videos for an hour. The content never ends, so it is "
                    "hard to stop. Messages also arrive late at night, and people feel they must reply at once. "
                    "However, I don't think phones are the only cause. Students also lose sleep because of "
                    "homework, part-time jobs, and early classes. Even without a phone, a student who finishes "
                    "work at eleven and has a class at eight will be tired. So phones make the problem worse, "
                    "but they did not create it."
                ),
            },
            {
                "kind": "opinion",
                "q": (
                    "Here is my last question. Some schools have moved the start of the school day to a later "
                    "hour so that teenagers can sleep longer. Do you think more schools should do this? Why or "
                    "why not?"
                ),
                "model": (
                    "Yes, I think more schools should start later, at least for teenagers. When I was in high "
                    "school, my first class began at half past seven, and most of us were half asleep. We did "
                    "not learn much in that first hour, so the time was wasted. If classes began an hour later, "
                    "students would be more awake, and I believe their grades and their mood would improve. Of "
                    "course, there are practical problems. Parents who start work early may have difficulty "
                    "taking their children to school, and sports practice would finish later in the evening. "
                    "Still, I think these problems can be solved, and well-rested students are worth the effort."
                ),
            },
        ],
    },
}

FORM = {
    "number": 2,
    "theme": "Green roofs and cooking; Pluto, the assembly line, coral bleaching, first words",
    "reading": {"router": READING_ROUTER, "lower": READING_LOWER, "upper": READING_UPPER},
    "listening": {"router": LISTENING_ROUTER, "lower": LISTENING_LOWER, "upper": LISTENING_UPPER},
    "writing": WRITING,
    "speaking": SPEAKING,
}
