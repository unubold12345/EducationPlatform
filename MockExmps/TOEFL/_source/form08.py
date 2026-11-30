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

Questions or emergencies: call the ranger station at 555-0142.
""".strip(),
        "questions": [
            q("According to the sign, which of the following is NOT allowed in the park?",
              "Walking a dog on a leash",
              "Cooking at a picnic-area grill",
              "Riding a bicycle on a forest trail",
              "Staying in the park until sunset",
              "C", "negative",
              "Bicycles may be ridden 'on the paved loop only, not on the forest trails'. Leashed dogs, cooking "
              "at the picnic-area grills and visits until sunset are all permitted."),
            q("What can be inferred about visitors who walk past the sign into the park?",
              "They will have to keep their trash until they leave.",
              "They will pay a fee at the ranger station.",
              "They will find trash cans beside the paved loop.",
              "They will not be allowed to bring food with them.",
              "A", "inference",
              "'Please carry your trash out with you. There are no trash cans beyond this point.'"),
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
              "To announce that a trip has been moved to Saturday",
              "To tell students what they need to know before a trip",
              "To explain how a five-page report will be graded",
              "To ask students to pay for their seats on the bus",
              "B", "purpose",
              "The email gives the departure time and place, what to wear and bring, and what to do if a "
              "student cannot come. Nothing has been moved, and no payment is mentioned."),
            q("What will students receive from the department?",
              "A field notebook and a pencil",
              "A packed lunch and some water",
              "A pair of sturdy shoes",
              "A hand lens and a hard hat",
              "D", "detail",
              "'The department will lend each of you a hand lens and a hard hat.' Students bring the notebook, "
              "pencil, lunch and water themselves."),
            q("What will most likely happen to a student who reaches the parking lot at 7:40 a.m. on Saturday?",
              "The student will have to write a report.",
              "The student will sit at the back of the bus.",
              "The student will be lent the last hard hat.",
              "The student will have to come back Thursday.",
              "A", "inference",
              "The bus leaves at 7:30 'sharp' and 'cannot wait for anyone who is late', and 'students who miss "
              "the trip must write a five-page report'."),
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
            q("Why does Ingrid send the first message?",
              "To say that she will arrive later than planned",
              "To ask Tariq to carry her bag at the airport",
              "To tell Tariq that her flight has been canceled",
              "To find out where Tariq is going to park his car",
              "A", "purpose",
              "Her flight is delayed, not canceled: 'We're now landing at 6:40, not 5:15.'"),
            q("What can be inferred about Tariq?",
              "He will leave work earlier than he had planned.",
              "He will help Ingrid collect a suitcase.",
              "He will meet Ingrid inside the terminal.",
              "He does not want to pay for airport parking.",
              "D", "inference",
              "He will 'wait in the car outside door 4' because 'parking in the garage costs a fortune'. He "
              "leaves the office later, and Ingrid has only a carry-on."),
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
            q("Which of the following is NOT stated about the headphones?",
              "They can be folded.",
              "They are sold in more than one color.",
              "They can be used while they are charging.",
              "Their noise canceling feature can be turned off.",
              "C", "negative",
              "The page mentions the folding design, three colors and noise canceling 'that you can switch on "
              "or off'. Nothing is said about using the headphones while they charge."),
            q("A customer returns working headphones in the original box, with all accessories, two weeks after "
              "delivery. What will happen?",
              "The full price will be returned to the customer.",
              "The customer will be refunded $6 less than what was paid.",
              "The return will be refused since nothing is broken.",
              "The customer will have to pay for a new box.",
              "B", "inference",
              "The return is within 30 days, so there is a refund, but return shipping is free only 'if the "
              "product is faulty. Otherwise, a $6 fee is taken from your refund.'"),
            q("What is true about the price of $89.00?",
              "It includes a wall charger.",
              "It applies only to the black headphones.",
              "It is the regular price of the headphones.",
              "It is available only until Sunday.",
              "D", "detail",
              "'Sale ends Sunday.' The wall charger is sold separately, and $89 is the sale price, not the "
              "regular price of $119."),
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
              "Why people increasingly prefer to spend their free time at home",
              "Informal gathering places and their role in community life",
              "How small cafés compete with large chain stores",
              "The effect of online forums on local businesses",
              "B", "main_idea",
              "The passage defines third places (paragraph 1), describes their features and benefits (paragraph "
              "2) and explains why they may be disappearing (paragraph 3)."),
            q("Why does the author mention a student and a company director?",
              "To show that third places are popular with people of all ages",
              "To suggest that third places are useful for finding a job",
              "To illustrate that rank matters little in a third place",
              "To explain why prices in third places must be kept low",
              "C", "purpose",
              "The example follows directly from the statement that 'a visitor's job title or income counts "
              "for little'."),
            q('The word "linger" in the passage is closest in meaning to',
              "stay", "pay", "choose", "return",
              "A", "vocabulary",
              "To linger is to stay somewhere longer than necessary; chain stores instead 'move customers "
              "through quickly'."),
            q("What does the author imply about online forums?",
              "They are the main reason that chain stores have spread so widely.",
              "They are more welcoming to newcomers than cafés are.",
              "They are used mostly by people who live in suburbs.",
              "They provide only some of the benefits of third places.",
              "D", "inference",
              "Forums are 'a partial substitute', and 'a screen cannot fully replace the chance meetings' of a "
              "shared physical space."),
            q("Which of the following is NOT mentioned as a feature of third places?",
              "Low prices",
              "Long opening hours",
              "Comfortable furniture",
              "A group of regular visitors",
              "C", "negative_factual",
              "Paragraph 2 mentions low prices, doors that 'stay open for long hours' and 'a group of "
              "regulars'. Furniture is not discussed."),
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
              "To ask staff to remove their food before a cleaning",
              "To tell staff that a new refrigerator is coming on Friday",
              "To invite staff to have lunch together in the break room",
              "To report that someone's lunch box has disappeared",
              "A", "purpose",
              "The refrigerator 'will be cleaned this Friday', so staff should 'take your food home before "
              "then'."),
            q("What should staff do starting next week?",
              "Clean the refrigerator every Friday afternoon",
              "Put their name and the date on their food",
              "Take their lunch boxes home every day",
              "Stop keeping drink bottles in the break room",
              "B", "detail",
              "'Starting next week, please write your name and the date on everything you put in the "
              "refrigerator.'"),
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

Welcome to Larkfield Apartments! We are happy that you are moving into Apartment 3B on Saturday, June 1.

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
              "The rent for the first month",
              "A copy of this letter",
              "Her own lock for the laundry room",
              "An ID that has her picture on it",
              "D", "detail",
              "'Please bring a photo ID.' Rent is due on the first of the month and can be paid online."),
            q("Which of the following is NOT mentioned in the letter?",
              "The hours of the laundry room",
              "The days when trash is picked up",
              "The place where residents can park",
              "The ways that rent can be paid",
              "C", "negative",
              "The letter gives the laundry hours, the trash days (Tuesdays and Fridays) and two ways to pay "
              "rent. Parking is not mentioned."),
            q("Why would Ms. Banerjee call 555-0176?",
              "To pay her rent by telephone",
              "To report that something is broken",
              "To reserve a time in the laundry room",
              "To ask for a different apartment",
              "B", "inference",
              "'If something in your apartment needs to be repaired, please call me at 555-0176.'"),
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
              "Antibiotics should be replaced by treatments that do not harm gut bacteria.",
              "Many bacteria in the body are helpful partners, but the balance can be upset.",
              "Scientists once misjudged bacteria because they had no means of counting them.",
              "The immune system depends entirely on vitamins made in the intestine.",
              "B", "main_idea",
              "Paragraph 1 says most microbes are harmless and many indispensable, paragraph 2 lists what they "
              "do for us, and paragraph 3 begins 'This partnership can be disturbed'."),
            q('The word "indispensable" in the passage is closest in meaning to',
              "essential", "unseen", "commonplace", "replaceable",
              "A", "vocabulary",
              "Something indispensable cannot be done without; the next paragraph lists tasks 'that human "
              "cells cannot' do."),
            q("According to the passage, which of the following is NOT something that gut bacteria do?",
              "Digest plant fibers that human enzymes cannot",
              "Produce certain vitamins",
              "Leave little room for harmful species",
              "Remove antibiotics from the body",
              "D", "negative_factual",
              "Paragraph 2 mentions breaking down fibers, manufacturing vitamins and leaving 'little room for "
              "harmful species'. Nothing says that the bacteria remove antibiotics."),
            q("What can be inferred about the author's view of antibiotics?",
              "They are more dangerous than the diseases they are meant to treat.",
              "They are valuable despite the harm they do to useful bacteria.",
              "They should be given only to young children.",
              "They increase the variety of bacteria in the gut.",
              "B", "inference",
              "'Antibiotics, although they save lives, do not discriminate between harmful bacteria and "
              "beneficial ones': the author grants the benefit and names the cost."),
            q("Why does the author state that such links \"do not prove that one causes the other\"?",
              "To argue that research on the microbiome has largely failed",
              "To suggest that low diversity may actually protect people",
              "To caution that a connection is not yet a proven cause",
              "To show that the effects of antibiotics disappear within a few months",
              "C", "purpose",
              "The final sentence makes the same point: whether an altered microbiome 'produces an illness or "
              "merely accompanies it remains ... an open question'."),
        ],
    },
]

# ===============================================================================================================
# LISTENING
# ===============================================================================================================
LISTENING_ROUTER = [
    lcr("M-US", "Have you picked up your lab coat from the supply room yet?",
        "It's supplied by a company in town.",
        "Yes, I'll pick you up at eight.",
        "I was planning to stop by after lunch.",
        "The coat rack is right by the door.",
        "C", "C means 'not yet' and says when the speaker will go. B misuses 'pick up'; A and D only echo "
             "'supply' and 'coat'."),
    lcr("F-UK", "Whereabouts is the careers office?",
        "Just past the main reception, on your left.",
        "It opens at nine on weekdays.",
        "She's been a careers adviser for years.",
        "About half an hour, as a rule.",
        "A", "'Whereabouts' asks for a location. B gives a time and D a length of time."),
    lcr("M-AU", "I'm afraid I spilled coffee on the notes you lent me.",
        "No thanks, I've just had one.",
        "They lent me twenty dollars last week.",
        "Yes, I'd love a cup of coffee.",
        "Don't worry. I've got another copy at home.",
        "D", "The speaker is apologizing for damaging the notes, and D accepts the apology. A and C treat the "
             "remark as an offer of coffee."),
    lcr("F-US", "How come the seminar room is locked?",
        "By pressing the green button outside.",
        "The cleaners are still in there, I think.",
        "It comes with two keys.",
        "At the end of the corridor.",
        "B", "'How come' means 'why', so a reason is needed. A answers 'how' and D answers 'where'."),
    lcr("M-UK", "Would you mind holding the door while I bring these boxes in?",
        "Not at all. Take your time.",
        "No, the door isn't mine, thanks.",
        "They were in the boxes all along.",
        "Yes, it's a lovely old door.",
        "A", "'Not at all' means 'I don't mind', so A agrees to the request. The other replies only repeat "
             "words from it."),
    lcr("F-AU", "When are the results of the group project coming out?",
        "They came out of the lab together.",
        "In the main hall, I believe.",
        "Not until the end of next week, apparently.",
        "There were four students in the group.",
        "C", "'When' needs a time. B gives a place and D a number."),
    lcr("M-US", "You look exhausted. Rough night?",
        "No, the surface is quite smooth.",
        "I was up until three finishing my essay.",
        "Good night. See you tomorrow.",
        "I'm looking for the exit, actually.",
        "B", "'Rough night?' asks whether the listener slept badly, and B explains why. A takes 'rough' "
             "literally."),
    lcr("F-UK", "Do you think Dr. Castellano would let me sit in on her lecture?",
        "The seats at the back are more comfortable.",
        "She let them leave a little early.",
        "Yes, I'm sitting next to the window.",
        "There's no harm in asking her.",
        "D", "'Sit in on' means to attend as a visitor. D gives an opinion: it is worth asking. A and C take "
             "'sit' literally."),
    lcr("M-AU", "The vending machine on this floor only takes coins.",
        "I might have some change in my bag.",
        "It takes about five minutes to get there.",
        "I took the early train this morning.",
        "She collects coins from other countries.",
        "A", "The remark implies a problem with paying, and A offers coins ('change'). B and C repeat 'take' "
             "with other meanings."),
    lcr("F-US", "Why don't you run your idea by the rest of the team first?",
        "Because I simply ran out of time yesterday.",
        "I usually run before breakfast.",
        "They finished first in the relay.",
        "Good point. I'll raise it at Monday's meeting.",
        "D", "'Why don't you...?' is a suggestion, and 'run it by' someone means to ask for their opinion. D "
             "accepts the suggestion; A answers as if a reason were wanted."),
    lcr("M-UK", "Is it all right if I hand in the form after the weekend?",
        "My hand is much better, thank you.",
        "The weekend was very relaxing.",
        "As long as we have it by Monday noon.",
        "Yes, I filled it in with a pen.",
        "C", "The speaker asks permission to submit something late; C gives it, with a condition."),
    lcr("F-AU", "I can't make heads or tails of this bus timetable.",
        "Let's toss a coin to decide, then.",
        "Here, let me have a look at it.",
        "The tail lights are broken again.",
        "I made it on time yesterday.",
        "B", "'Can't make heads or tails of' means 'cannot understand'. B offers help; A and C take the idiom "
             "literally."),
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
            q("What does the man have to provide in addition to the fee?",
              "A form signed by one of his professors",
              "A different ID that shows his photo",
              "A note from the lost and found",
              "The number printed on his old card",
              "B", "detail",
              "'A replacement costs fifteen dollars, and I'll need to see another photo ID.' He shows his "
              "driver's license."),
            q("What can be inferred about the man's old card?",
              "It was handed in at the sports center.",
              "It will keep working for ten more minutes.",
              "It can be exchanged for a refund of the fee.",
              "It will be useless even if he finds it.",
              "D", "inference",
              "'Your old card stops working right away. If you find it later, it won't open any doors.'"),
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
            q("Which cost is the man most worried about?",
              "Meals", "Fuel", "The campsite", "Car rental",
              "A", "detail",
              "'It's the food that worries me.' Fuel is thirty dollars each, and the campsite is 'next to "
              "nothing'."),
            q("What does the woman suggest they do?",
              "Stay at a cheaper campsite",
              "Eat out only on the last night",
              "Buy food in advance and cook it themselves",
              "Invite two more friends to share the fuel cost",
              "C", "detail",
              "'Let's take the camp stove and cook. We could do one big shop before we leave.'"),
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
            q("Why does the professor mention the woman's internship plans?",
              "To suggest that she has applied too late",
              "To warn her that she will be too busy for electives",
              "To recommend a research institute that he knows",
              "To show that one course fits her goals better",
              "D", "function",
              "Research institutes will 'expect you to present numbers clearly', and 'the visualization course "
              "teaches exactly that'."),
            q("What will the woman probably do?",
              "Enroll in both electives this spring",
              "Take the visualization course first",
              "Take the film course before her internship",
              "Give up the idea of studying film",
              "B", "prediction",
              "Film runs every term, so she can take it in the fall: 'Then I suppose the fun will have to "
              "wait.'"),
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
            q("Why does the woman turn down the Thursday delivery?",
              "It would cost twenty dollars more.",
              "The drivers do not climb stairs on weekdays.",
              "She has to be at work that morning.",
              "The bookcase will not be ready by then.",
              "C", "detail",
              "'I work on Thursday mornings.' The extra twenty dollars is for the weekend delivery that she "
              "chooses."),
            q("What will happen shortly before the furniture arrives?",
              "The woman will get a phone call.",
              "The woman will pay an assembly fee.",
              "The drivers will measure the stairs.",
              "The store will send her a new bill.",
              "A", "detail",
              "'They'll phone you half an hour before they arrive.'"),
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
              "To tell visitors that the library is about to close",
              "To ask visitors to return books to the second floor",
              "To advertise a discount on a new novel",
              "To let visitors know about an event starting soon",
              "D", "purpose",
              "'In fifteen minutes, at seven o'clock, the novelist Esther Quigley will read from her new "
              "book.'"),
            q("Why does the speaker suggest going upstairs now?",
              "The reading has already started upstairs.",
              "There may not be a seat for everyone.",
              "Tickets are being sold at the door.",
              "The stairs will be closed at seven.",
              "B", "inference",
              "'There are only sixty chairs, so we suggest going up now.' The reading is free and starts in "
              "fifteen minutes."),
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
            q("What is the professor mainly explaining?",
              "What to do in place of Tuesday's class",
              "Why the final quiz has been moved online this term",
              "How to sign up for a conference next week",
              "Why Thursday's class has been canceled",
              "A", "main_idea",
              "Tuesday's class will not meet: 'Instead, I've put an online module on the course site.'"),
            q("What does the professor say about the quiz?",
              "It can be repeated to improve a score.",
              "It must be finished before the video is watched.",
              "It will be used to record attendance.",
              "It is due before the usual class time on Tuesday.",
              "C", "detail",
              "'The quiz counts as your attendance for the day.' It can be taken only once and is due on "
              "Wednesday at midnight."),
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
              "How Chinese shipbuilders designed larger ships",
              "Why sea trade in the Mediterranean stopped in winter",
              "How a navigation tool changed when ships could sail",
              "How ancient sailors learned to read the stars",
              "C", "main_idea",
              "The professor describes navigation before the compass and then how the compass let sailors "
              "'hold a course under a gray sky', which made the sailing season longer."),
            q("According to the professor, what did captains usually do in winter before they had the compass?",
              "They kept their ships in the harbor.",
              "They sailed only during the night.",
              "They chose routes far from the coast.",
              "They switched to smaller, faster boats.",
              "A", "detail",
              "'Mostly, they stayed home. Ships sat in the harbor for months.'"),
            q("What was the compass first used for in China?",
              "Guiding trading ships along the coast",
              "Predicting storms and cloudy weather",
              "Finding the way on long journeys by road",
              "Work on land, like laying out buildings",
              "D", "detail",
              "'At first it was used on land, for things like laying out buildings, not for travel.'"),
            q("Why does the professor say that the compass \"didn't make ships any faster or any bigger\"?",
              "To argue that the compass was less important than people believe",
              "To stress that its real value was letting sailors trust their direction",
              "To explain why European ships were slower than Chinese ships",
              "To suggest that shipbuilding stopped improving after the compass arrived",
              "B", "function",
              "She continues: 'What it gave sailors was confidence. They could hold a course under a gray sky, "
              "out of sight of land.'"),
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
              "Shoppers prefer stores that carry a small number of products.",
              "Too many options can make it harder to choose.",
              "Experiments carried out in stores are often unreliable.",
              "People feel regret mainly when they buy food.",
              "B", "main_idea",
              "The professor concludes that 'past a certain point, adding options stops helping, and sometimes "
              "it gets in the way'."),
            q("What happened at the table with twenty-four kinds of jam?",
              "Fewer shoppers stopped there than at the small display.",
              "About a third of the shoppers bought a jar.",
              "Shoppers bought several jars at a time.",
              "Many shoppers stopped, but very few bought.",
              "D", "detail",
              "'The big display attracted more shoppers', but only 'about three percent' of them bought a "
              "jar."),
            q("Why does the professor mention later studies?",
              "To admit that the effect does not appear in every situation",
              "To show that the original experiment was carried out carelessly",
              "To prove that regret is the true cause of the effect",
              "To encourage students to repeat the experiment themselves",
              "A", "function",
              "'Later studies haven't always found this effect. It seems to appear mainly when the options are "
              "hard to tell apart and you don't already know what you like.'"),
            q("What would the professor most likely say about a store that doubles its already large selection?",
              "It will certainly lose most of its customers.",
              "It will attract fewer people to its displays.",
              "The extra variety may not increase its sales.",
              "Its customers will learn what they really like.",
              "C", "inference",
              "Big displays attract people, but 'past a certain point, adding options stops helping'. He does "
              "not say that choice is bad, so A is too strong."),
        ],
    },
]

LISTENING_LOWER = [
    lcr("F-AU", "What's in your sandwich today?",
        "At half past twelve.",
        "Cheese and tomato.",
        "In my school bag.",
        "Three dollars.",
        "B", "'What's in...?' asks what the sandwich is made of."),
    lcr("M-UK", "Can you show me how to use this photocopier?",
        "It's right next to the window.",
        "Ten copies, please.",
        "No, I didn't see the show.",
        "Sure. First, put your paper here.",
        "D", "The speaker asks for help, and D agrees and starts to explain."),
    lcr("F-US", "Whose umbrella is this?",
        "I think it's Bao's.",
        "It's raining outside.",
        "It's under the chair.",
        "Yes, it is.",
        "A", "'Whose' asks about the owner."),
    lcr("M-AU", "How many students are in your art class?",
        "In the room by the stairs.",
        "On Tuesday afternoons.",
        "About twelve, I think.",
        "Paints and brushes.",
        "C", "'How many' needs a number. A gives a place and B a time."),
    lcr("F-UK", "I passed my driving test this morning!",
        "Congratulations! That's great news.",
        "I'll drive you to school.",
        "Yes, please pass the salt.",
        "It starts at nine o'clock sharp.",
        "A", "The natural reply to good news is to congratulate the speaker."),
    lcr("M-US", "Do you want to walk or take the bus?",
        "Yes, I do.",
        "The bus stop is over there.",
        "He walks to school every day.",
        "Let's walk. It's a nice day.",
        "D", "A question with 'or' needs a choice, not 'yes'. D chooses walking and gives a reason."),
    lcr("F-AU", "Why are you wearing a coat inside?",
        "It's a brown coat.",
        "Because the heater isn't working.",
        "My mom bought it last winter.",
        "Yes, I am.",
        "B", "'Why' needs a reason."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between two classmates.",
        "voices": {"Man": "M-AU", "Woman": "F-US"},
        "script": [
            ("Man", "Hi, Camila. I wasn't in history class on Monday. Can I borrow your notes?"),
            ("Woman", "Sure. Were you sick?"),
            ("Man", "No, I had to go to the dentist. Did I miss a lot?"),
            ("Woman", "A little. We started a new chapter, and the teacher gave us homework."),
            ("Man", "Oh no. What is it?"),
            ("Woman", "We have to answer five questions on page forty. It's due on Friday."),
            ("Man", "OK. Can I take a photo of your notes now?"),
            ("Woman", "Sorry, my notebook is at home. I'll bring it tomorrow morning."),
            ("Man", "Great. Thanks a lot."),
        ],
        "questions": [
            q("Why did the man miss the class?",
              "He was sick.",
              "He was doing his homework.",
              "He was at the dentist.",
              "He was on a school trip.",
              "C", "detail",
              "'No, I had to go to the dentist.'"),
            q("What will the woman do tomorrow?",
              "Bring her notebook to school",
              "Hand in her homework",
              "Take a photo of the questions on page forty",
              "Go to see the dentist",
              "A", "prediction",
              "'My notebook is at home. I'll bring it tomorrow morning.' The homework is due on Friday."),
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
              "A change in the zoo's opening hours",
              "A talk about the fish that live in the ocean",
              "An animal feeding that people can watch",
              "D", "main_idea",
              "'It is almost feeding time for our penguins... You can watch from the big window.'"),
            q("What does the speaker ask visitors not to do?",
              "Take photos of the penguins",
              "Knock on the glass window",
              "Ask the zookeepers questions",
              "Bring ice cream to the pool",
              "B", "detail",
              "'Please do not knock on the glass, because loud noises scare the birds.'"),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement at a school.",
        "voice": "M-US",
        "script": (
            "Good afternoon, students. This is a message for everyone who takes bus number seven. Bus seven has "
            "a flat tire and will be about thirty minutes late today. Please do not wait outside in the rain. "
            "Go to the library and wait there. A teacher will come and tell you when the bus arrives. If you "
            "need to call your parents, you may use the phone in the school office. All other buses are leaving "
            "at the normal time."
        ),
        "questions": [
            q("Why is bus number seven late?",
              "The driver is sick.",
              "The road is closed because of rain.",
              "One of its tires is flat.",
              "It went to the wrong school.",
              "C", "detail",
              "'Bus seven has a flat tire and will be about thirty minutes late today.'"),
            q("Where should the students wait for the bus?",
              "In the school library",
              "Inside the school office",
              "At the bus stop outside",
              "In their own classrooms",
              "A", "detail",
              "'Go to the library and wait there.' The office is where they can use the phone."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement in a school cafeteria.",
        "voice": "F-AU",
        "script": (
            "Attention, please, everyone. There is a small change to today's lunch menu. We are sorry, but the "
            "chicken curry is not available, because our delivery did not arrive this morning. Instead, we are "
            "serving vegetable pasta with a green salad. The price is the same, four dollars. The soup of the "
            "day is still tomato, and there are fresh apples and bananas for dessert. Chicken curry will be "
            "back on the menu tomorrow. Thank you."
        ),
        "questions": [
            q("What is the speaker announcing?",
              "A higher price for lunch",
              "A change to today's lunch",
              "A new time for lunch",
              "A cooking lesson tomorrow",
              "B", "main_idea",
              "'There is a small change to today's lunch menu': pasta is served instead of chicken curry, at "
              "the same price."),
            q("Why is there no chicken curry today?",
              "The cook is away.",
              "Students did not like it.",
              "A delivery did not come.",
              "It was all sold yesterday.",
              "C", "detail",
              "It is not available 'because our delivery did not arrive this morning'."),
        ],
    },
]

LISTENING_UPPER = [
    lcr("M-UK", "From what I hear, the editor wasn't exactly over the moon about our article.",
        "Yes, I heard the whole concert this morning.",
        "The moon was really bright and full last night.",
        "No, she wants us to cut it by a third.",
        "The article is on the shared drive.",
        "C", "'Wasn't exactly over the moon' is understatement for 'disliked it'. C confirms this and adds the "
             "consequence. B takes the idiom literally."),
    lcr("F-US", "So much for finishing early. The server's down again.",
        "Typical. I suppose we'll be here till midnight.",
        "Yes, I finished early as well.",
        "The waiter will be with us in just a moment.",
        "That's far too much for me.",
        "A", "'So much for...' means that a hope has been ruined, and A shares the frustration. C takes "
             "'server' to mean a waiter; B misses the irony."),
    lcr("M-AU", "You couldn't put in a good word for me with Professor Thackeray, could you?",
        "I couldn't find the right word either.",
        "Yes, she writes extremely well.",
        "No, I put it back on her desk.",
        "I'd be glad to. I'm seeing her on Friday.",
        "D", "'Put in a good word for me' means 'recommend me'. D agrees to do so; A and C take 'word' and "
             "'put' literally."),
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
            q("What does the woman imply about the man's weekly reports?",
              "She would rather get them on Mondays.",
              "He has been handing them in late.",
              "They are too rough for the director.",
              "He should improve them on weekends.",
              "B", "inference",
              "'They do tend to reach me on Monday rather than Friday' is a polite way of saying that they are "
              "due on Friday and arrive late; she needs them before she briefs the director."),
            q("What does the woman mean when she says, \"Consider yourself asked\"?",
              "She will ask the director to invite him to meetings.",
              "She wants him to ask more questions about his reports.",
              "He needs permission before he speaks in a meeting.",
              "He should feel free to share his ideas from now on.",
              "D", "function",
              "He says he has 'been waiting to be asked' to speak. Her reply is that invitation, so he should "
              "now contribute in meetings."),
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
            q("What is the main purpose of the announcement?",
              "To prepare users for a planned interruption to email",
              "To report that some messages were lost over the weekend",
              "To introduce a new online learning platform",
              "To ask students to open new email accounts",
              "A", "purpose",
              "Email 'will be unavailable' on Saturday night, and the speaker explains what users should do "
              "beforehand."),
            q("According to the speaker, which items might be lost?",
              "Messages that arrive on Saturday night",
              "Files kept on the learning platform",
              "Unsent messages saved as drafts",
              "Receipts for submitted assignments",
              "C", "detail",
              "'Anything stored only in your drafts folder may not survive the move.' Incoming messages 'won't "
              "be lost', and the learning platform is not affected."),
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
              "How air conditioning has changed life in cities",
              "Why summer temperatures are rising around the world",
              "How Luke Howard recorded the weather in London",
              "Why cities are warmer than the areas around them",
              "D", "main_idea",
              "The professor defines the urban heat island effect ('cities tend to be warmer than the "
              "countryside around them') and then goes through its causes."),
            q("According to the professor, why is the temperature gap usually widest at night?",
              "Traffic is heaviest during the evening.",
              "Dark surfaces give back the day's heat.",
              "Plants stop cooling the air after sunset.",
              "Air conditioners are switched off at night.",
              "B", "detail",
              "Asphalt and dark roofs 'soak up sunlight all day, and then... give that heat back after sunset. "
              "That's why the gap... is usually widest at night'."),
            q("Why does the professor use the word \"ironically\" when he mentions air conditioners?",
              "Machines meant for cooling add heat to the city.",
              "Most people in the hottest cities cannot afford them.",
              "They work badly in tall buildings.",
              "They were first designed for cold climates.",
              "A", "function",
              "Air conditioners 'cool the inside of a building by dumping heat outside', so 'the hotter a city "
              "gets, the more it heats itself'."),
            q("What is the professor's opinion of planting trees and using reflective surfaces?",
              "They cost too much to be practical.",
              "They will solve the problem completely.",
              "They are useful, though limited.",
              "They are worthwhile only in small towns.",
              "C", "attitude",
              "Both 'help'. 'Neither is a miracle cure, but in a heat wave, even a degree or two matters.'"),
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
              "How fossils form and why so few living things become one",
              "Where scientists should search to find new fossils",
              "How fossils of sea animals differ from those of land animals",
              "How scientists work out the age of a fossil",
              "A", "main_idea",
              "The professor walks through the 'chain of unlikely things' a fossil needs and concludes that "
              "the fossil record is very incomplete."),
            q("According to the professor, why is quick burial important?",
              "It presses the bones into a flat shape.",
              "It keeps the body warm and dry.",
              "It adds minerals to the bones at once.",
              "It keeps out scavengers and oxygen.",
              "D", "detail",
              "Burial 'keeps scavengers away and cuts off oxygen, which slows decay'. Minerals arrive only "
              "'over a very long time'."),
            q("What can be inferred about animals without hard parts, such as jellyfish?",
              "They did not exist until fairly recent times.",
              "They decay more slowly than animals with hard shells.",
              "They are poorly represented among known fossils.",
              "They were usually buried faster than other animals.",
              "C", "inference",
              "'The soft parts usually vanish', and a jellyfish 'had far worse odds' of being found than "
              "creatures with hard parts."),
            q("What does the professor mean by comparing the fossil record to \"a guest list with most of the "
              "names missing\"?",
              "Scientists have lost many fossils that were collected in the past.",
              "Fossils show us only a small, uneven sample of past life.",
              "Most fossils have not yet been given scientific names.",
              "Only the best-known species have been studied carefully.",
              "B", "function",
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
