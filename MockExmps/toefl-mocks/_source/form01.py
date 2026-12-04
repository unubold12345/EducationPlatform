"""TOEFL iBT practice test 01 - the reference form. Every later form copies this structure (see AUTHORING.md)."""

from common import build, lcr, q

# ===============================================================================================================
# READING
# ===============================================================================================================
READING_ROUTER = [
    {
        "type": "complete_words",
        "subject": "Biology",
        "text": (
            "Pollination is the transfer of pollen from the male part of a flower to the female part. "
            "Many pla[nts] depend o[n] insects, bi[rds], or wi[nd] to ca[rry] pollen bet[ween] flowers. "
            "When a bee vis[its] a flo[wer] to col[lect] nectar, pol[len] sticks to its body. "
            "The bee then leaves some of this pollen on the next flower it visits. "
            "Without pollinators, many of the fruits and vegetables that people eat could not be produced."
        ),
    },
    {
        "type": "complete_words",
        "subject": "Economics",
        "text": (
            "In economics, opportunity cost is the value of the best alternative that is given up when a choice "
            "is made. "
            "Because ti[me] and mo[ney] are lim[ited], people can[not] have every[thing] they wa[nt]. "
            "A stu[dent] who spe[nds] an eve[ning] at wo[rk] gives up several hours of study. "
            "Economists use this idea to explain why individuals, companies, and governments must compare the "
            "benefits of different options before acting."
        ),
    },
    {
        "type": "daily_life",
        "format": "notice",
        "heading": "Read a notice.",
        "text": """
NOTICE: BIKE ROOM CLOSED FOR REPAIRS

The bicycle storage room in Harlow Hall will be closed from Monday, March 9, to Wednesday, March 11, while new racks are installed. Please remove your bicycle by Sunday evening. Any bikes left in the room will be moved to the outdoor racks behind the building, which have no roof. The room reopens on Thursday morning.

Housing Office
""".strip(),
        "questions": [
            q("What is the main purpose of the notice?",
              "To explain how to get a space on the new racks",
              "To announce that the racks behind the building are being replaced",
              "To ask residents to clear a room before work starts there",
              "To warn residents that bikes left outdoors will be removed",
              "C", "purpose",
              "The room 'will be closed' while new racks are installed, and residents are told: 'Please remove "
              "your bicycle by Sunday evening.' The new racks go in the room, not behind the building."),
            q("A resident does nothing after reading the notice. Where will that resident's bicycle most likely "
              "be on Tuesday, March 10?",
              "Locked inside the closed storage room",
              "Behind Harlow Hall, with no cover",
              "In the Housing Office, waiting for its owner",
              "On one of the new racks in the bike room",
              "B", "inference",
              "'Any bikes left in the room will be moved to the outdoor racks behind the building, which have no "
              "roof.' The room is closed through Wednesday, March 11, so on Tuesday the bike cannot be inside it."),
        ],
    },
    {
        "type": "daily_life",
        "format": "email",
        "heading": "Read an email.",
        "text": """
To: Daniel Okafor
From: Riverside Books
Subject: Your order #48213

Dear Mr. Okafor,

Thank you for your recent order. Two of the three books you requested, A History of Maps and Cooking for One, were shipped this morning and should arrive within four business days.

Unfortunately, The Night Garden is temporarily out of stock. We expect new copies on May 20. You can wait for the book at no extra shipping cost, replace it with another title, or cancel that part of your order for a full refund. Please reply to this message by May 12 to let us know which option you prefer. If we do not hear from you, we will send the book when it becomes available.

Sincerely,
Customer Service, Riverside Books
""".strip(),
        "questions": [
            q("Why did the bookstore write to Mr. Okafor?",
              "To confirm that his whole order left the warehouse this morning",
              "To tell him that one title has been removed from his order",
              "To find out what he wants done about a book it cannot send yet",
              "To explain a delivery charge that was added for a late book",
              "C", "purpose",
              "The Night Garden is 'temporarily out of stock', and the store asks him to 'let us know which "
              "option you prefer'. Nothing has been removed, and waiting is 'at no extra shipping cost'."),
            q("If Mr. Okafor never answers the email, what will most likely happen?",
              "The Night Garden will reach him some time after May 20.",
              "The price of one book will be returned to him on May 12.",
              "Another title will be mailed to him in place of the missing one.",
              "All three books will arrive together within four business days.",
              "A", "inference",
              "'If we do not hear from you, we will send the book when it becomes available', and new copies "
              "are expected on May 20."),
            q("Which of the following is NOT offered to Mr. Okafor?",
              "Getting the missing book later without paying more for delivery",
              "Swapping the missing book for a different one",
              "Being paid back in full for the missing book",
              "Having all three books sent to him in a single package",
              "D", "negative",
              "He may wait 'at no extra shipping cost', 'replace it with another title' or cancel 'for a full "
              "refund'. Two books 'were shipped this morning', so one package is not possible or offered."),
        ],
    },
    {
        "type": "daily_life",
        "format": "text_messages",
        "heading": "Read a chain of text messages.",
        "text": """
Maya (5:42 p.m.): Are you still at the supermarket? We're out of rice, and I need it for dinner tonight.
Leo (5:44 p.m.): I just paid, but I can go back in. Do you need anything else?
Maya (5:45 p.m.): No, that's all. Thanks! I'll start cutting the vegetables.
Leo (5:46 p.m.): OK. I'll be home in twenty minutes.
""".strip(),
        "questions": [
            q("Why does Maya send a message to Leo?",
              "To check what time he will be back for dinner",
              "To ask him to help her cut the vegetables",
              "To get him to pick up something she needs",
              "To find out what else they have run out of",
              "C", "purpose",
              "'We're out of rice, and I need it for dinner tonight.' It is Leo who asks whether anything else is "
              "needed."),
            q("What can be inferred about Leo?",
              "He had finished his shopping when Maya wrote.",
              "He expects Maya to wait for him before she starts cooking.",
              "He thinks they need more than rice for dinner.",
              "He will need twenty minutes to find the rice.",
              "A", "inference",
              "'I just paid, but I can go back in' shows he was done. Twenty minutes is the time until he is "
              "home, and he answers 'OK' when Maya says she will start on the vegetables."),
        ],
    },
    {
        "type": "daily_life",
        "format": "schedule",
        "heading": "Read a schedule.",
        "text": """
GREENFIELD COMMUNITY POOL
Summer Hours (June 1 to August 31)

Monday to Friday: 6:00 a.m. to 9:00 p.m.
Saturday and Sunday: 8:00 a.m. to 6:00 p.m.

Lap swimming only: weekdays, 6:00 to 8:00 a.m.
Children's lessons: Saturdays, 9:00 to 11:00 a.m. (register at the front desk)

Admission: adults $5, children under 12 $3, children under 3 free
Monthly pass: $40 (includes one free guest visit)

Please note:
- Children under 10 must be with an adult at all times.
- Lockers are free, but you must bring your own lock.
- Towels can be rented at the front desk for $2.
- The pool closes for 30 minutes whenever lightning is reported in the area.
""".strip(),
        "questions": [
            q("A woman visits the pool one Saturday with her 11-year-old son and her 2-year-old daughter. How "
              "much do the three of them pay for admission?",
              "$8", "$10", "$11", "$13",
              "A", "inference",
              "Adults pay $5, children under 12 pay $3 and children under 3 are free: $5 + $3 + $0 = $8."),
            q("For which visitor would the monthly pass cost less than paying for each visit?",
              "An adult who swims laps on four weekday mornings a month",
              "A two-year-old who comes with a parent every weekend",
              "A ten-year-old who comes twelve times a month",
              "An adult who uses the pool ten times a month",
              "D", "inference",
              "The pass is $40. Ten adult visits at $5 cost $50. Four adult visits cost $20, twelve visits by a "
              "child under 12 cost $36, and children under 3 are free."),
            q("Lightning is reported near the pool at 5:45 p.m. on a Sunday. What will most likely happen?",
              "Swimmers will be let back into the water at 6:15 p.m.",
              "No one will swim there again until the next morning.",
              "The pool will stay open half an hour later than usual.",
              "Only people swimming laps will be allowed to stay.",
              "B", "inference",
              "'The pool closes for 30 minutes whenever lightning is reported', and on Sundays it closes for the "
              "day at 6:00 p.m., before the 30 minutes are over."),
        ],
    },
    {
        "type": "academic",
        "subject": "Biology",
        "title": "City Noise and Birdsong",
        "paragraphs": [
            "In many cities, traffic and machinery produce a constant, low-pitched roar. For birds, which rely on "
            "song to attract mates and defend their territory, this noise is a serious obstacle. A song that "
            "cannot be heard is of little use to the singer.",
            "Researchers have found that several species adjust their behavior in response. Great tits living in "
            "noisy urban areas, for example, sing at a higher pitch than those in nearby forests, which allows "
            "their songs to rise above the rumble of engines. Other birds simply sing more loudly, and some, such "
            "as European robins, sing at night, when the streets are quieter. Because these changes can appear "
            "quickly, scientists believe that individual birds learn to modify their songs rather than "
            "inheriting new ones.",
            "Such flexibility has limits, however. Singing louder requires more energy, and singing at night can "
            "reduce the time available for rest. Moreover, females of some species seem to prefer the "
            "lower-pitched songs that city noise drowns out, so males that adapt may be heard but judged less "
            "attractive. Species that cannot adjust at all tend to disappear from the noisiest neighborhoods. As "
            "a result, urban noise may gradually reduce the variety of birds that live alongside people.",
        ],
        "questions": [
            q("According to the passage, why is the noise of a city a particular problem for birds?",
              "It keeps them awake at the hours when they would normally rest.",
              "It covers the sounds they use to find mates and hold territory.",
              "It is pitched higher than the songs that most species can produce.",
              "It drives the females of many species out of urban areas.",
              "B", "factual",
              "Paragraph 1: birds 'rely on song to attract mates and defend their territory', and 'a song that "
              "cannot be heard is of little use'. The noise itself is 'low-pitched'."),
            q('The word "modify" in the passage is closest in meaning to',
              "copy", "abandon", "strengthen", "alter",
              "D", "vocabulary",
              "To modify something is to change it in some way: the birds change the pitch, volume or timing of "
              "their songs."),
            q("What can be inferred about male birds that raise the pitch of their songs in a noisy city?",
              "They use up more energy than the males that simply sing louder.",
              "They are among the first to vanish from the noisiest districts.",
              "They hatch with songs that differ from those of their parents.",
              "They may be easier to hear and yet less often chosen by females.",
              "D", "inference",
              "Paragraph 3: females of some species prefer lower-pitched songs, 'so males that adapt may be heard "
              "but judged less attractive'. It is the species that 'cannot adjust' that disappear."),
            q("Why does the author mention European robins?",
              "To give an example of a bird that avoids noise by changing when it sings",
              "To show that some species cannot adjust to city noise at all",
              "To name a species whose females prefer songs at a lower pitch",
              "To contrast a bird that inherits its song with one that learns it",
              "A", "purpose",
              "Paragraph 2: 'some, such as European robins, sing at night, when the streets are quieter', one "
              "more of the adjustments the paragraph lists."),
            q("How does the third paragraph relate to the second paragraph?",
              "It reports later studies that disprove the findings in the second.",
              "It sets out the costs and limits of the changes in the second.",
              "It explains how the birds in the second acquire their new songs.",
              "It adds further species to the examples given in the second.",
              "B", "paragraph_relationship",
              "Paragraph 2 lists the adjustments; paragraph 3 begins 'Such flexibility has limits, however' and "
              "names what they cost: energy, rest and attractiveness."),
        ],
    },
]

READING_LOWER = [
    {
        "type": "complete_words",
        "subject": "Earth science",
        "text": (
            "The water cycle describes how water moves continuously between the oceans, the atmosphere, and the "
            "land. "
            "Energy from sunl[ight] causes wa[ter] in se[as] and la[kes] to evap[orate] and ri[se] into the air. "
            "The ris[ing] vapor co[ols] and fo[rms] clouds, wh[ich] return water as rain or snow. "
            "Rivers and underground streams then carry the water back to the sea, and the process begins again."
        ),
    },
    {
        "type": "daily_life",
        "format": "social_post",
        "heading": "Read a post on a community message board.",
        "text": """
Campus Community Board
Posted by Priya S., 2 hours ago

FOUND: a gray wool scarf on the bench outside the Science Library this morning. I gave it to the staff at the front desk inside the library, so you can pick it up there. Just tell them where you think you lost it. I hope it finds its owner soon!
""".strip(),
        "questions": [
            q("Why did Priya write the post?",
              "To tell the owner of a scarf where to collect it",
              "To ask if anyone has seen her gray wool scarf",
              "To thank the library staff for finding her scarf",
              "To report that a scarf is missing from the front desk",
              "A", "purpose",
              "She found a scarf and says: 'I gave it to the staff at the front desk inside the library, so you "
              "can pick it up there.'"),
            q("What does the owner have to do to get the scarf back?",
              "Tell the library staff where it was probably lost",
              "Send Priya a message describing it",
              "Look for it on the bench outside the library",
              "Wait for Priya at the front desk",
              "A", "detail",
              "'Just tell them where you think you lost it.' 'Them' is the staff at the front desk."),
        ],
    },
    {
        "type": "daily_life",
        "format": "flyer",
        "heading": "Read a flyer.",
        "text": """
VOLUNTEER DAY AT LAKESIDE PARK
Saturday, April 18, 9:00 a.m. to 1:00 p.m.

Help us get the park ready for spring! Volunteers will plant flowers near the main entrance, paint the picnic tables, and collect litter along the lake path.

What to know:
- Meet at the boathouse at 8:45 a.m. to sign in and choose a task.
- Gloves and tools are provided. Please wear old clothes and closed shoes.
- Bring a water bottle. A free lunch will be served at 1:00 p.m.
- Volunteers under 16 must come with a parent.

If it rains, the event will be held on Sunday, April 19, at the same time.
To sign up, email parks@lakesidetown.example by April 15.
""".strip(),
        "questions": [
            q("Which job will volunteers NOT do at the event?",
              "Putting flowers in the ground",
              "Cleaning the boathouse",
              "Painting the picnic tables",
              "Picking up trash by the lake",
              "B", "negative",
              "Volunteers 'plant flowers', 'paint the picnic tables' and 'collect litter along the lake path'. "
              "The boathouse is only where they meet."),
            q("Which of these do volunteers have to bring with them?",
              "Work gloves",
              "Their own lunch",
              "A bottle for water",
              "Tools for the garden",
              "C", "detail",
              "'Bring a water bottle.' 'Gloves and tools are provided', and 'a free lunch will be served'."),
            q("It rains all day on April 18. When should volunteers come to the boathouse to sign in?",
              "On Saturday at 9:00 a.m.",
              "On Saturday at 1:00 p.m.",
              "On Sunday at 8:45 a.m.",
              "On Sunday at 1:00 p.m.",
              "C", "inference",
              "'If it rains, the event will be held on Sunday, April 19, at the same time', and volunteers "
              "'meet at the boathouse at 8:45 a.m. to sign in'."),
        ],
    },
]

READING_UPPER = [
    {
        "type": "complete_words",
        "subject": "Sociology",
        "text": (
            "Social norms are the unwritten rules that guide how people behave in a particular group or society. "
            "They te[ll] members wh[at] is consi[dered] polite, accep[table], or offe[nsive] in ever[yday] "
            "situations. "
            "Although most no[rms] are ne[ver] formally tau[ght], children grad[ually] learn them by watching "
            "adults. "
            "People who break a norm may not be punished by law, but they often face disapproval from those "
            "around them."
        ),
    },
    {
        "type": "academic",
        "subject": "Business",
        "title": "The Decoy Effect",
        "paragraphs": [
            "When shoppers choose between two products, their decision can be swayed by the addition of a third "
            "option that almost no one wants. Marketers call this the decoy effect. The decoy is not really "
            "meant to be sold; its purpose is to make one of the other options look better by comparison.",
            "A simple illustration involves drink sizes. Suppose a café sells a small coffee for $3 and a large "
            "one for $5. Many customers will choose the small. If the café adds a medium for $4.50, however, the "
            "large suddenly looks like a bargain, since it costs only slightly more than the medium. Sales of "
            "the large coffee typically rise, even though hardly anyone buys the medium. The customers' needs "
            "have not changed, yet their preferences have.",
            "Psychologists explain the effect by noting that people rarely judge value in absolute terms. "
            "Because it is hard to know what a cup of coffee is intrinsically worth, buyers look for easy "
            "comparisons, and the decoy supplies one. Critics argue that the practice manipulates consumers "
            "into spending more than they intended. Others reply that customers remain free to choose and that "
            "simply knowing about the technique is usually enough to resist it.",
        ],
        "questions": [
            q("Which statement best expresses the main idea of the passage?",
              "Shoppers judge worth more accurately when a product comes in three versions.",
              "Sellers earn most of their profit from the middle option in a range.",
              "A choice that few people take can still shift what the rest decide to buy.",
              "Customers spend less once they see how sellers arrange their prices.",
              "C", "main_idea",
              "The passage defines the decoy as an option 'almost no one wants' whose purpose is 'to make one of "
              "the other options look better by comparison', then illustrates and explains it."),
            q("In the café example, what does the passage suggest about the price of the medium coffee?",
              "It is meant to make customers who order the small buy the medium.",
              "It is set near the price of the large so that the large seems cheap.",
              "It reflects what that amount of coffee costs the café to make.",
              "It is the price that most customers end up paying.",
              "B", "inference",
              "With a medium at $4.50, the $5 large 'suddenly looks like a bargain, since it costs only slightly "
              "more than the medium'; the decoy 'is not really meant to be sold'."),
            q('The word "swayed" in the passage is closest in meaning to',
              "delayed", "influenced", "justified", "simplified",
              "B", "vocabulary",
              "To sway a decision is to influence it: the third option pushes shoppers toward one of the other "
              "two."),
            q("Why does the author state that the customers' needs \"have not changed, yet their preferences "
              "have\"?",
              "To show that customers now require a bigger drink than they did before",
              "To argue that the café misjudged how much coffee its customers wanted",
              "To stress that the menu altered what people chose, not what they required",
              "To explain why so few customers ever notice the medium size",
              "C", "purpose",
              "Nobody needs more coffee than before; the only thing that changed is the set of options, which is "
              "the point of the decoy effect."),
            q("With which statement would the psychologists mentioned in the passage most likely agree?",
              "Buyers know roughly what an item is worth before they see its price.",
              "Having several products to compare makes a purchase harder to decide.",
              "Shoppers who understand decoys are steered by them as often as anyone.",
              "A price seems high or low mainly in relation to the prices beside it.",
              "D", "inference",
              "'People rarely judge value in absolute terms... buyers look for easy comparisons, and the decoy "
              "supplies one.'"),
        ],
    },
]

# ===============================================================================================================
# LISTENING
# ===============================================================================================================
LISTENING_ROUTER = [
    lcr("F-US", "Do you know when the campus bookstore closes today?",
        "It opened at eight this morning.",
        "Six, I think, but check the sign on the door.",
        "Yes, I was there just before it closed.",
        "The library stays open until midnight.",
        "B", "The speaker wants today's closing time. The other replies give an opening time, talk about a past "
             "visit or give the hours of a different building."),
    lcr("M-UK", "How did your presentation go this morning?",
        "It's going to be on renewable energy.",
        "I'm sure you'll do fine tomorrow.",
        "Better than I'd feared, to be honest.",
        "It went on from nine until half past.",
        "C", "'How did it go?' asks for an evaluation of something finished. The others describe a future talk, "
             "encourage the wrong person or say how long it lasted."),
    lcr("F-AU", "Would you mind if I opened the window?",
        "I don't mind closing it for you.",
        "Yes, I opened it an hour ago.",
        "Go ahead. It's stuffy in here.",
        "Never mind, I'll ask someone else.",
        "C", "'Go ahead' gives the permission that was asked for. 'Never mind, I'll ask someone else' is what "
             "the person asking might say, and closing is the opposite action."),
    lcr("M-US", "I can't find my student ID anywhere.",
        "You can show it at the front desk.",
        "Thanks, I'd looked everywhere for it.",
        "I didn't have any idea either.",
        "When did you last have it?",
        "D", "A helpful reply to someone who has lost something is a question that helps trace it. 'You can show "
             "it' assumes the card is there; 'Thanks' belongs to the person who lost it."),
    lcr("F-UK", "Why don't we take a short break?",
        "We took one because the room was hot.",
        "It was shorter than the last one.",
        "Sure. My eyes need a rest anyway.",
        "It broke when I dropped it.",
        "C", "'Why don't we...?' is a suggestion, and 'Sure' accepts it. The replies in the past tense answer "
             "questions that were not asked."),
    lcr("M-AU", "Whose turn is it to book the study room?",
        "We booked it for two hours last time.",
        "The one on the second floor is quieter.",
        "I returned the book this morning.",
        "Not mine. I did it last week.",
        "D", "'Whose turn' asks who should do it. Only 'Not mine. I did it last week' says anything about whose "
             "turn it is; the others give a length of time, compare rooms, or are about a book."),
    lcr("F-US", "The elevator is out of order again.",
        "I ordered it again last night.",
        "Good, I hate climbing all those stairs.",
        "Stairs it is, then. Only four floors.",
        "Yes, they finally repaired it this morning.",
        "C", "'Out of order' means broken, so the natural reaction is to take the stairs. 'Good' and 'they "
             "finally repaired it' treat the elevator as working."),
    lcr("M-UK", "Did you manage to get tickets for the concert?",
        "You can leave mine at the desk.",
        "It was the best one I've been to.",
        "The manager let us in at eight.",
        "Only two, and they're at the back.",
        "D", "The speaker asks whether the listener got tickets. 'Only two' answers yes with a detail. 'Leave "
             "mine' would be said by the person asking, and the concert has not happened yet."),
    lcr("F-AU", "How long have you been waiting for the bus?",
        "Since about ten past eight.",
        "It's a long ride, almost an hour.",
        "I'll wait until the next one comes.",
        "About two kilometers from here.",
        "A", "'How long have you been waiting?' asks about time up to now. The others give the length of the "
             "ride, a future plan and a distance."),
    lcr("M-US", "Shouldn't we let Professor Lee know we'll be late?",
        "Yes, she let me know about the delay.",
        "It's too late to hand it in now.",
        "I emailed her as soon as the train stopped.",
        "No, we weren't late last week.",
        "C", "The speaker suggests telling the professor; 'I emailed her' says it has been done. The first reply "
             "turns the message around (she told me), and the last is about another week."),
    lcr("F-UK", "This printer jams every time I use it.",
        "The one upstairs is more reliable.",
        "Thanks, I'll use it after you finish.",
        "I'd love some jam on my toast.",
        "That's why I use it for everything.",
        "A", "The speaker complains about a machine, and the reply points to a better one. 'That's why I use it for "
             "everything' gives a fault as a reason to choose the faulty printer."),
    lcr("M-AU", "Do you want to get lunch before the lecture or after?",
        "Yes, that sounds good to me.",
        "I had lunch after the lecture yesterday.",
        "After. I need to finish these notes.",
        "The lecture is before the lab on Fridays.",
        "C", "An either/or question needs a choice, not 'yes'. 'After' chooses and gives a reason; the reply "
             "about yesterday is in the wrong tense."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between a student and a library employee.",
        "voices": {"Woman": "F-UK", "Man": "M-US"},
        "script": [
            ("Woman", "Hi. I got an email saying the book I requested is ready, but I can't find it on the hold "
                      "shelf."),
            ("Man", "Let me check. What's your name?"),
            ("Woman", "Elena Petrova."),
            ("Man", "Hmm, the system says it arrived yesterday. Oh, I see. It was sent to the Science Library by "
                    "mistake."),
            ("Woman", "That's on the other side of campus, and I have class in ten minutes."),
            ("Man", "You don't need to go yourself. I can ask them to send it over. It should be here by "
                    "tomorrow afternoon."),
            ("Woman", "That would be great. Will I get another email?"),
            ("Man", "Yes, as soon as it arrives."),
        ],
        "questions": [
            q("Why does the woman speak to the man?",
              "She wants a book brought over from the Science Library.",
              "She has not received an email about her request.",
              "She has to borrow a book for a class that is about to start.",
              "A book she was told to collect is not in its place.",
              "D", "purpose",
              "'I got an email saying the book I requested is ready, but I can't find it on the hold shelf.' She "
              "learns about the Science Library only later."),
            q("What does the woman imply when she says she has class in ten minutes?",
              "She would like the man to keep the book until her class is over.",
              "She has no time to cross the campus for the book now.",
              "She expected the book to be ready before her class began.",
              "She plans to stop at the Science Library on her way to class.",
              "B", "inference",
              "She says it right after 'That's on the other side of campus', and the man answers, 'You don't "
              "need to go yourself.'"),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation between two friends.",
        "voices": {"Man": "M-AU", "Woman": "F-US"},
        "script": [
            ("Man", "Are we still going hiking on Saturday?"),
            ("Woman", "I was just looking at the forecast. They're saying heavy rain all morning."),
            ("Man", "Oh no. I've been looking forward to this all week."),
            ("Woman", "Me too. But the trail gets really muddy, and it's no fun when you can't see the view."),
            ("Man", "True. What about Sunday instead?"),
            ("Woman", "I have to work until three on Sunday."),
            ("Man", "Well, we could do something indoors on Saturday. There's that new photography exhibit "
                    "downtown."),
            ("Woman", "Oh, I've heard good things about it. Let's do that and save the hike for next weekend."),
        ],
        "questions": [
            q("Why is Sunday not a good day for the hike?",
              "Heavy rain is forecast for that morning.",
              "The trail will still be muddy by then.",
              "The woman is busy at work until mid-afternoon.",
              "The man would rather go the following weekend.",
              "C", "detail",
              "'I have to work until three on Sunday.' The rain is forecast for Saturday morning."),
            q("What do the speakers finally agree to do?",
              "Hike on Saturday afternoon, once the rain has stopped",
              "See the exhibit on Sunday, after the woman finishes work",
              "Hike on Sunday morning and see the exhibit afterward",
              "See an exhibit this Saturday and hike a week later",
              "D", "inference",
              "The man suggests the exhibit 'on Saturday', and the woman answers, 'Let's do that and save the "
              "hike for next weekend.'"),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation between a student and a professor.",
        "voices": {"Woman": "F-AU", "Man": "M-UK"},
        "script": [
            ("Woman", "Come in, Marcus. You wanted to talk about your paper topic?"),
            ("Man", "Yes. I'd like to write about the history of transportation in this city."),
            ("Woman", "That's an interesting area, but it's quite broad for a ten-page paper. You'd have to cover "
                      "a hundred and fifty years."),
            ("Man", "I was worried about that. Should I pick one type of transportation, like the streetcars?"),
            ("Woman", "That would work much better. You know, the library has a collection of old streetcar maps "
                      "that hardly anyone uses."),
            ("Man", "Really? So I could compare the routes from different decades."),
            ("Woman", "Exactly. Bring me a one-paragraph plan by Friday, and we'll go from there."),
        ],
        "questions": [
            q("What is the professor's concern about the student's first idea?",
              "It covers too long a period for a paper of that size.",
              "It deals with only one kind of transportation.",
              "It has too few sources in the library.",
              "It needs more than a one-paragraph plan.",
              "A", "detail",
              "'It's quite broad for a ten-page paper. You'd have to cover a hundred and fifty years.' One kind "
              "of transportation is the solution, not the problem."),
            q("Why does the professor mention the library's old streetcar maps?",
              "To show how much the city's routes have changed",
              "To point out a source that suits the narrower topic",
              "To explain why the first topic covered so many years",
              "To suggest that he write about the library instead",
              "B", "function",
              "She mentions them just after agreeing that streetcars 'would work much better', and the student "
              "at once sees how to use them: 'I could compare the routes from different decades.'"),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation at a phone repair shop.",
        "voices": {"Man": "M-US", "Woman": "F-UK"},
        "script": [
            ("Man", "Hi. Since yesterday, the screen on my phone doesn't respond when I touch it. I haven't dropped it or anything."),
            ("Woman", "Let me take a look. Hmm, the glass isn't cracked, so it's probably the layer underneath. "
                      "We'd have to replace the whole screen."),
            ("Man", "How much would that cost?"),
            ("Woman", "For this model, a hundred and twenty dollars. It takes about two hours."),
            ("Man", "Oh. That's more than I expected. I only paid two hundred for the phone."),
            ("Woman", "I understand. Is it still under warranty? If you bought it less than a year ago, the "
                      "manufacturer might cover the repair."),
            ("Man", "I got it in March, so that's only eight months."),
            ("Woman", "Then I'd call them before you pay us anything."),
        ],
        "questions": [
            q("Why does the woman bring up the manufacturer?",
              "Her shop cannot get a screen for the man's model.",
              "The maker charges less for a new screen than her shop does.",
              "The man might not have to pay for the repair at all.",
              "The man's phone is too old to be worth repairing.",
              "C", "function",
              "'If you bought it less than a year ago, the manufacturer might cover the repair.' To cover a "
              "repair is to pay for it; the phone is only eight months old."),
            q("What will the man most likely do next?",
              "Leave his phone at the shop for two hours",
              "Get in touch with the company that made his phone",
              "Pay a hundred and twenty dollars for a screen",
              "Buy another phone for about two hundred dollars",
              "B", "prediction",
              "He confirms the phone is eight months old, and the woman says, 'Then I'd call them before you pay "
              "us anything.'"),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement in a classroom.",
        "voice": "M-UK",
        "script": (
            "Before we finish, I have one quick announcement about next week's midterm. Because of the "
            "construction work in this building, the exam will not be held in our usual classroom. Instead, "
            "we'll meet in Room 204 of the Chemistry Building at the regular class time. Please arrive a few "
            "minutes early, since the room can be hard to find. You may bring a calculator, but phones must be "
            "turned off and put away. I'll post a map on the course website tonight."
        ),
        "questions": [
            q("What is the main purpose of the announcement?",
              "To tell students that an exam has been moved to a later time",
              "To tell students that an exam will be held in another room",
              "To explain why construction work will delay the midterm",
              "To list the things students must bring to the midterm",
              "B", "purpose",
              "'The exam will not be held in our usual classroom. Instead, we'll meet in Room 204 of the "
              "Chemistry Building at the regular class time.'"),
            q("Which student would NOT be following the professor's instructions?",
              "One who brings a calculator and uses it in the exam",
              "One who reaches Room 204 a few minutes before class time",
              "One who leaves a phone switched on beside the exam paper",
              "One who looks at the course website for a map tonight",
              "C", "inference",
              "'You may bring a calculator, but phones must be turned off and put away.' The other three students "
              "do what the professor says or allows."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement in a library.",
        "voice": "F-AU",
        "script": (
            "Good afternoon, and welcome to the Central Library. Please note that the third floor will close at "
            "five p.m. today so that new carpet can be installed. If you are using a study room on that floor, "
            "please take all of your belongings with you, as the area will be locked overnight. Computers and "
            "printers are still available on the first and second floors until our regular closing time of ten "
            "o'clock. The third floor will reopen tomorrow at noon. We apologize for the inconvenience."
        ),
        "questions": [
            q("What is the announcement mainly about?",
              "The whole library closing at five so that carpet can be laid",
              "Computers and printers being moved down from the third floor",
              "New study rooms that will open on the third floor tomorrow",
              "One part of the library shutting earlier than normal",
              "D", "main_idea",
              "'The third floor will close at five p.m. today'; the other floors stay open 'until our regular "
              "closing time of ten o'clock'."),
            q("A student needs to print a paper at eight o'clock this evening. What should the student do?",
              "Wait until the third floor opens again at noon",
              "Use a printer on one of the two lower floors",
              "Finish printing before the library closes at five",
              "Ask the staff to unlock a third-floor study room",
              "B", "inference",
              "'Computers and printers are still available on the first and second floors until our regular "
              "closing time of ten o'clock.'"),
        ],
    },
    {
        "type": "talk",
        "subject": "Marine biology",
        "voice": "F-US",
        "script": (
            "Today I want to introduce the idea of a keystone species. That's an animal that has a much larger "
            "effect on its environment than you'd expect from its numbers. A classic example is the sea otter, "
            "which lives along the Pacific coast of North America. Sea otters eat a lot of sea urchins. Now, "
            "urchins are small, spiny animals that feed on kelp, a giant seaweed that grows in underwater "
            "forests. And these kelp forests are home to hundreds of kinds of fish and other animals. So what "
            "happens when the otters disappear? Well, we actually know, because in the eighteen hundreds, "
            "hunters killed most of them for their fur. Without otters, the number of urchins exploded. The "
            "urchins ate the kelp right down to the sea floor, and they left behind what scientists call urchin "
            "barrens, which are basically underwater deserts. The fish that depended on the kelp went away, too. "
            "Later, when otters were protected and returned to some areas, the kelp forests grew back, and so "
            "did the fish. In places where otters never returned, the barrens are still there. So the otter "
            "doesn't just live in the kelp forest. In a sense, it keeps the forest alive. Take it away, and the "
            "whole system changes."
        ),
        "questions": [
            q("What is the talk mainly about?",
              "Why sea urchins matter more than any other animal in a kelp forest",
              "How kelp forests grow back after they have been damaged",
              "Why so many otters were hunted in the eighteen hundreds",
              "How a single kind of animal can hold an ecosystem together",
              "D", "main_idea",
              "The otter is the professor's example of a keystone species, 'an animal that has a much larger "
              "effect on its environment than you'd expect from its numbers'."),
            q("Why did the number of sea urchins rise so sharply in the eighteen hundreds?",
              "The animals that fed on them had mostly been killed.",
              "The kelp forests spread and gave them more food.",
              "The fish that competed with them had left the area.",
              "Hunters stopped collecting them along the coast.",
              "A", "detail",
              "'Sea otters eat a lot of sea urchins', and hunters 'killed most of them for their fur. Without "
              "otters, the number of urchins exploded.'"),
            q("Why does the professor mention places where otters never returned?",
              "To show that urchins die out where there are no otters",
              "To explain why otters are protected by law today",
              "To suggest that some barrens are older than the hunting",
              "To show that the kelp comes back only where otters do",
              "D", "function",
              "Kelp 'grew back' where otters returned; 'in places where otters never returned, the barrens are "
              "still there'. The contrast supports the claim that otters make the difference."),
            q("What does the professor mean when she says the otter \"keeps the forest alive\"?",
              "By eating urchins, it stops the kelp from being destroyed.",
              "By hunting there, it feeds the fish that shelter in the kelp.",
              "It cannot survive for long outside a kelp forest.",
              "It eats enough kelp to stop the forest from growing too thick.",
              "A", "inference",
              "Urchins 'feed on kelp' and otters eat urchins; without otters the urchins 'ate the kelp right down "
              "to the sea floor'."),
        ],
    },
    {
        "type": "talk",
        "subject": "History",
        "voice": "M-AU",
        "script": (
            "Here's a question. When it's noon in one city, what time is it in a city three hundred kilometers "
            "to the west? Today, that's easy to answer. But in the early eighteen hundreds, it wasn't. Back "
            "then, every town set its clocks by the sun. Noon was simply the moment when the sun was highest in "
            "the sky. That meant noon in one town came a few minutes earlier or later than noon in the next "
            "town. And for most of history, nobody cared, because nobody could travel fast enough to notice. "
            "Then came the railroads. Suddenly, people could pass through several towns in a single hour, and "
            "every station kept its own local time. Imagine trying to read a train schedule! In the United "
            "States, railroad companies had to deal with dozens of different local times, and mistakes led to "
            "missed connections and even accidents. So, in eighteen eighty-three, the railroad companies agreed "
            "to divide the country into a small number of time zones. Inside each zone, every clock would show "
            "the same time. Some people complained that the railroads were changing the natural time, but the "
            "system was so practical that cities quickly adopted it. The following year, an international "
            "conference began extending the idea to the rest of the world."
        ),
        "questions": [
            q("What is the main topic of the talk?",
              "How railroads made travel between towns much faster",
              "Why clocks in the eighteen hundreds were so inaccurate",
              "Why a shared system of time replaced local time",
              "How an international conference set the world's clocks",
              "C", "main_idea",
              "The talk moves from local sun time to the trouble it caused the railroads and the time zones that "
              "solved it."),
            q("What can be inferred about someone who traveled between towns before the railroads?",
              "The person had to reset a watch at every stop along the way.",
              "The person moved too slowly to notice that the towns' clocks differed.",
              "The person relied on one clock time that was used in every town.",
              "The person had no means of telling when it was noon.",
              "B", "inference",
              "'For most of history, nobody cared, because nobody could travel fast enough to notice.' Each "
              "town had its own time, set by the sun."),
            q("Why does the professor say, \"Imagine trying to read a train schedule!\"?",
              "To stress how confusing all the local times were for travelers",
              "To point out that early schedules were full of printing errors",
              "To explain why trains at that time rarely left when they should",
              "To suggest that few people needed schedules before railroads",
              "A", "function",
              "He says it right after 'every station kept its own local time', and goes on to 'dozens of "
              "different local times' and 'missed connections'."),
            q("What does the professor say about how time zones were received?",
              "Cities held out until a world conference required them.",
              "A few people objected, but cities took them up without delay.",
              "The railroads dropped them after complaints about natural time.",
              "Everyone welcomed them apart from the railroad companies.",
              "B", "attitude",
              "'Some people complained that the railroads were changing the natural time, but the system was so "
              "practical that cities quickly adopted it.'"),
        ],
    },
]

LISTENING_LOWER = [
    lcr("F-UK", "What time does the library open on Sundays?",
        "It closes at five on Sundays.",
        "Not until ten, I think.",
        "It's open on the second floor.",
        "I borrowed two books on Sunday.",
        "B", "'What time does it open?' needs an opening time. The first reply gives a closing time."),
    lcr("M-US", "Is this seat taken?",
        "I took the bus this morning.",
        "No, go ahead and sit down.",
        "Yes, you can take it home.",
        "It's a very comfortable chair.",
        "B", "The speaker wants to sit down, and the reply says the seat is free."),
    lcr("F-AU", "Thanks for helping me carry those boxes.",
        "Any time. They weren't that heavy.",
        "Yes, please carry them upstairs.",
        "Thank you, I'd love some help.",
        "I can't help you until tomorrow.",
        "A", "'Any time' is a polite reply to thanks. The help has already been given, so the replies that ask "
             "for help or refuse it do not fit."),
    lcr("M-UK", "Where can I buy a bus pass?",
        "It costs thirty dollars a month.",
        "The bus passes here every hour.",
        "At the ticket office in the station.",
        "I bought mine last September.",
        "C", "'Where' needs a place. The others give a price, a frequency and a time."),
    lcr("F-US", "Would you like some more tea?",
        "Just half a cup, thanks.",
        "I like the green one best.",
        "No, I haven't made any yet.",
        "It was four dollars a cup.",
        "A", "An offer is accepted or refused. 'No, I haven't made any yet' would be said by the person "
             "offering, not by the guest."),
    lcr("M-AU", "How do you usually get to class?",
        "It usually starts at nine.",
        "I get good grades in that class.",
        "It's in the science building.",
        "By bike, unless it's raining.",
        "D", "'How do you get to...?' asks about transport, not about the time, the place or grades."),
    lcr("F-UK", "I'm sorry I'm late.",
        "I'm sorry, I can't come later.",
        "Yes, I'll see you later this afternoon.",
        "That's OK. We've only just started.",
        "He was late again this morning.",
        "C", "The natural reply to an apology is to accept it."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between two students.",
        "voices": {"Woman": "F-US", "Man": "M-AU"},
        "script": [
            ("Woman", "Excuse me, is this where the chess club meets?"),
            ("Man", "It is, but the meeting doesn't start until six. You're a little early."),
            ("Woman", "Oh, good. I'm new, and I wasn't sure I had the right room."),
            ("Man", "Welcome! Have you played much before?"),
            ("Woman", "Only with my grandfather. I'm not very good."),
            ("Man", "Don't worry. We have players at every level, and on Thursdays we give free lessons for "
                    "beginners."),
            ("Woman", "That sounds perfect. Do I need to bring anything?"),
            ("Man", "No, we have plenty of boards. Just bring yourself."),
        ],
        "questions": [
            q("Why was the woman unsure when she arrived?",
              "She did not know if she had found the right room.",
              "She was afraid she had come too late.",
              "She had never played chess before.",
              "She thought she had to bring a board.",
              "A", "detail",
              "'I'm new, and I wasn't sure I had the right room.' She is early, and she has played with her "
              "grandfather."),
            q("What does the man say happens on Thursdays?",
              "Only the best players come to the club.",
              "Members bring their own chessboards.",
              "The club meets in a different room.",
              "New players are taught for free.",
              "D", "detail",
              "'On Thursdays we give free lessons for beginners.'"),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement in a student residence.",
        "voice": "M-US",
        "script": (
            "Hello, residents of Parker Hall. This is a reminder that we will have a fire drill tomorrow morning "
            "at ten o'clock. When you hear the alarm, please leave your room right away and use the stairs, not "
            "the elevators. Everyone should meet in the parking lot behind the building. The drill will take "
            "about fifteen minutes. Please do not go back inside until a staff member tells you it is safe. "
            "Thank you for your cooperation."
        ),
        "questions": [
            q("What is the announcement mainly about?",
              "Repairs to the elevators in Parker Hall",
              "New rules for using the parking lot",
              "A staff meeting tomorrow morning",
              "What to do during a drill tomorrow",
              "D", "main_idea",
              "'We will have a fire drill tomorrow morning at ten o'clock', followed by what residents should do."),
            q("When can residents go back into the building?",
              "As soon as the alarm stops ringing",
              "When a staff member says they can",
              "Fifteen minutes after ten o'clock",
              "When the elevators are working again",
              "B", "detail",
              "'Please do not go back inside until a staff member tells you it is safe.' Fifteen minutes is only "
              "about how long the drill takes."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement from a student club.",
        "voice": "F-AU",
        "script": (
            "Hi, everyone. This is a quick reminder from the International Students Club. Our movie night is "
            "this Friday at seven in the student center. This month, we're showing a comedy from Brazil with "
            "English subtitles. Tickets are free, but seats are limited, so please pick up your ticket at the "
            "club office before Thursday. We'll also have snacks from different countries, and if you'd like to "
            "bring a dish to share, you're very welcome to. See you there!"
        ),
        "questions": [
            q("What does the speaker say about the movie?",
              "It will be shown without subtitles.",
              "It starts at seven on Thursday.",
              "It is a funny film from Brazil.",
              "It is free only for club members.",
              "C", "detail",
              "'We're showing a comedy from Brazil with English subtitles.' The movie is on Friday."),
            q("How can students get a ticket for the event?",
              "By paying at the student center on Friday",
              "By going to the club office before Thursday",
              "By bringing a dish from their country",
              "By arriving before seven on Friday",
              "B", "detail",
              "'Tickets are free, but seats are limited, so please pick up your ticket at the club office "
              "before Thursday.'"),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement by an orientation leader at a university.",
        "voice": "M-UK",
        "script": (
            "Good morning, everyone, and welcome to orientation week. I'm Tomas, one of your orientation "
            "leaders. On Wednesday, we're taking new students on a day trip to the old harbor town of Westbay. "
            "The bus leaves from the main gate at nine, so please be there by ten to nine. The trip is free, but "
            "there are only forty seats. To get one, write your name on the list at the welcome desk before five "
            "today. We'll be walking a lot, so wear comfortable shoes. Lunch isn't included, but there are cheap "
            "cafés by the harbor. We'll be back on campus around four."
        ),
        "questions": [
            q("What must students do to get a place on the trip?",
              "Put their name on a list today",
              "Pay for a seat before five o'clock",
              "Send the orientation leader an email",
              "Wait at the main gate at four",
              "A", "detail",
              "'To get one, write your name on the list at the welcome desk before five today.' The trip is "
              "free."),
            q("What does the speaker say about lunch?",
              "Students can buy it at the harbor.",
              "It is part of the free trip.",
              "It will be eaten on the bus.",
              "The cafés at the harbor cost a lot.",
              "A", "detail",
              "'Lunch isn't included, but there are cheap cafés by the harbor.'"),
        ],
    },
]

LISTENING_UPPER = [
    lcr("M-UK", "You wouldn't happen to have the notes from Tuesday's seminar, would you?",
        "I skipped that one myself, I'm afraid.",
        "Yes, I wouldn't mind borrowing them.",
        "No, it happened on Wednesday this week.",
        "He never seems to take notes in seminars.",
        "A", "A polite, indirect request for notes. 'I skipped that one myself' explains indirectly that the "
             "listener cannot help. 'I wouldn't mind borrowing them' is the asker's line, not the answer."),
    lcr("F-US", "I've been thinking of dropping statistics this term.",
        "I dropped mine on the stairs this morning.",
        "Wouldn't that push your graduation back?",
        "Then you should definitely sign up for it.",
        "I'm glad you decided to stay in the class.",
        "B", "'Dropping' a course means leaving it. The key raises a consequence of leaving. Signing up and "
             "staying are the opposite of what she is considering, and the first reply takes 'drop' literally."),
    lcr("M-AU", "Is the scholarship deadline really this Friday?",
        "It really was a hard form to fill in.",
        "The interviews were held last Friday.",
        "So the website says, at five sharp.",
        "Yes, she won that scholarship last year.",
        "C", "The speaker wants the date confirmed, and the key confirms it by naming the source. The others "
             "talk about the form, about interviews and about another person."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between two students.",
        "voices": {"Man": "M-US", "Woman": "F-UK"},
        "script": [
            ("Man", "So, have you decided about the internship in Chicago?"),
            ("Woman", "Honestly, I'm still on the fence. The work sounds amazing, but it's unpaid, and rent there "
                      "isn't cheap."),
            ("Man", "Couldn't you stay with your cousin? Doesn't she live there?"),
            ("Woman", "She does, but she's moving in July, right in the middle of the program."),
            ("Man", "Hmm. What about the research assistant job Professor Adams mentioned?"),
            ("Woman", "It pays, and I could live at home. But it's mostly entering data. I doubt I'd learn much."),
            ("Man", "Well, a line on your résumé is one thing. Actually enjoying your summer is another."),
            ("Woman", "That's exactly what keeps me up at night. I'll give myself until Friday to decide."),
        ],
        "questions": [
            q("Why does the woman point out that her cousin is moving in July?",
              "To show that she would have company in Chicago all summer",
              "To suggest that the internship ought to begin later",
              "To give her reason for wanting to live at home",
              "To explain why the man's idea would not solve her problem",
              "D", "function",
              "The man asks, 'Couldn't you stay with your cousin?' She answers that the cousin is moving 'right "
              "in the middle of the program', so the free room would not last."),
            q("What does the man imply when he says, \"A line on your résumé is one thing. Actually enjoying "
              "your summer is another\"?",
              "She should take whichever job covers her rent.",
              "She should not judge the jobs only by how they look on paper.",
              "She will enjoy the summer whichever job she takes.",
              "She would learn more by entering data for the professor.",
              "B", "inference",
              "He contrasts what a job adds to a résumé with what the summer would actually be like, and she "
              "agrees: 'That's exactly what keeps me up at night.'"),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement in a university department.",
        "voice": "F-US",
        "script": (
            "May I have your attention, please? As some of you have heard, the visiting lecture by Dr. Amara "
            "Nwosu, originally scheduled for this evening, has been postponed because her flight was canceled. "
            "She has kindly agreed to speak next Wednesday at the same time instead. If you registered for "
            "tonight, your place is automatically reserved, so there is no need to sign up again. However, the "
            "event has been moved to the larger auditorium in Baker Hall, since interest turned out to be far "
            "greater than we anticipated. If you can no longer attend, please let the department office know so "
            "that your seat can be offered to someone on the waiting list."
        ),
        "questions": [
            q("What is the main purpose of the announcement?",
              "To invite people to register for a talk added next Wednesday",
              "To apologize for canceling a talk that proved too popular",
              "To give the new arrangements for a talk that was put off",
              "To ask people on a waiting list to confirm their seats",
              "C", "purpose",
              "The lecture 'has been postponed'; the speaker gives the new day, says places are kept and names "
              "the new room. Nobody has to register again."),
            q("What does the speaker imply about places at the lecture?",
              "Even in the bigger room, some who want one may not get one.",
              "Everyone who signed up must claim theirs again by Wednesday.",
              "They are now only for the people on the waiting list.",
              "There are now more of them than people who wish to come.",
              "A", "inference",
              "The event moves to 'the larger auditorium', yet a seat that is given up 'can be offered to "
              "someone on the waiting list', so demand still exceeds the seats."),
        ],
    },
    {
        "type": "talk",
        "subject": "Psychology",
        "voice": "M-UK",
        "script": (
            "Let's say you have five hours to prepare for an exam. You could study for five hours the night "
            "before, or you could study one hour a day for five days. Same amount of time. Which is better? "
            "Well, more than a century of research gives a clear answer: spreading it out wins, and it isn't "
            "close. Psychologists call this the spacing effect. It was first described in the eighteen eighties "
            "by Hermann Ebbinghaus, who tested himself on lists of meaningless syllables, and it's been "
            "confirmed in hundreds of studies since. Why does it work? One explanation is that forgetting is "
            "actually useful. When you come back to material after a gap, you've forgotten some of it, so your "
            "brain has to work to rebuild the memory. That effort is what strengthens it. When you reread your "
            "notes five times in one night, by contrast, everything feels familiar, but that feeling is "
            "misleading. You're recognizing the material, not recalling it. And here's the irony. When students "
            "are asked which method works better, most choose cramming. It feels more productive, because the "
            "information is right there, fresh in your mind. Unfortunately, a week later, most of it is gone. "
            "So if you remember one thing from today, ideally after a short delay, it's this: study less at a "
            "time, but more often."
        ),
        "questions": [
            q("What is the professor's main point?",
              "Students should add an hour of study on each day before an exam.",
              "A fixed amount of study does more good when it is divided over days.",
              "Forgetting what you studied is a sign that the method has failed.",
              "A century of research has not settled how memory really works.",
              "B", "main_idea",
              "With the 'same amount of time', 'spreading it out wins, and it isn't close'; he ends with 'study "
              "less at a time, but more often'."),
            q("A student complains that spaced study is frustrating because so much has been forgotten by each "
              "new session. What would the professor most likely say?",
              "The effort of getting it back is what makes the method work.",
              "Rereading the notes until they feel familiar will solve that.",
              "That is a sign that each session ought to be longer.",
              "Forgetting shows that the earlier sessions were wasted.",
              "A", "inference",
              "'When you come back to material after a gap, you've forgotten some of it, so your brain has to "
              "work to rebuild the memory. That effort is what strengthens it.'"),
            q("Why does the professor describe rereading notes five times in one night?",
              "To recommend a way of making material feel familiar",
              "To show how a sense of knowing can hide weak recall",
              "To explain how Ebbinghaus tested his own memory",
              "To prove that repetition matters more than timing",
              "B", "function",
              "'Everything feels familiar, but that feeling is misleading. You're recognizing the material, not "
              "recalling it.'"),
            q("Why does the professor add the words \"ideally after a short delay\"?",
              "To excuse himself for ending the lecture a little late",
              "To remind the students when the exam will take place",
              "To correct what he said earlier about cramming",
              "To apply the lesson of his talk to his own advice",
              "D", "function",
              "The talk has shown that recalling something after a gap strengthens memory; he playfully asks the "
              "class to remember his conclusion in exactly that way. Nothing suggests that he is running late."),
        ],
    },
    {
        "type": "talk",
        "subject": "Art history",
        "voice": "F-AU",
        "script": (
            "When you picture an ancient Greek statue, you probably imagine smooth white marble. That image is "
            "so familiar that, for centuries, people assumed the Greeks wanted their statues white. They "
            "didn't. Most ancient statues were originally painted, often in bright blues, reds, and yellows, "
            "with detailed patterns on the clothing and even colored eyes and lips. So where did the color go? "
            "Well, paint is fragile. After two thousand years of sun, rain, and burial in the ground, most of "
            "it simply wore away. And here's an uncomfortable detail. When traces of paint did survive, some "
            "collectors in the eighteenth and nineteenth centuries actually cleaned them off, because by then "
            "pure white marble had come to represent classical beauty. In other words, the ancient look we "
            "admire is partly a modern creation. How do we know what the originals looked like? Researchers "
            "shine ultraviolet light on the stone, which makes invisible traces of pigment glow. They also "
            "analyze tiny particles to identify the exact minerals that were used. From that evidence, they've "
            "built full-color reconstructions. Now, many visitors find these reconstructions, frankly, ugly. "
            "Too bright, almost like cartoons. But ask yourself whether that reaction tells us about the "
            "Greeks' taste or about our own. That's a question I'd like you to think about for next week."
        ),
        "questions": [
            q("What is the talk mainly about?",
              "Methods that Greek sculptors used to paint marble",
              "Why collectors valued Greek statues above later ones",
              "How ultraviolet light harms the pigments on old stone",
              "A mistaken idea of what ancient statues looked like",
              "D", "main_idea",
              "'For centuries, people assumed the Greeks wanted their statues white. They didn't. Most ancient "
              "statues were originally painted.'"),
            q("Why does the professor describe one detail as \"uncomfortable\"?",
              "The colors that the Greeks chose look childish to her.",
              "Researchers cannot agree on which minerals were used.",
              "People who prized the statues wiped away part of their history.",
              "Sun and rain removed paint that could have been saved.",
              "C", "function",
              "The detail is that collectors 'actually cleaned them off', the traces of paint that "
              "survived: admirers of the statues removed evidence of how they really looked."),
            q("What does the professor mean when she calls the ancient look \"partly a modern creation\"?",
              "Researchers have repainted many statues in bright colors.",
              "Most of the statues admired today were carved in recent centuries.",
              "Weather alone turned the painted statues white.",
              "Later collectors helped to make the statues as white as they are.",
              "D", "inference",
              "'Some collectors in the eighteenth and nineteenth centuries actually cleaned them off, "
              "because by then pure white marble had come to represent classical beauty.'"),
            q("What is the professor's attitude toward visitors who find the reconstructions ugly?",
              "She agrees that the colors are too bright to be correct.",
              "She believes they have ignored the researchers' evidence.",
              "She suspects their reaction says more about modern taste.",
              "She expects them to change their minds within a week.",
              "C", "attitude",
              "'Ask yourself whether that reaction tells us about the Greeks' taste or about our own.' She does "
              "not doubt the evidence behind the reconstructions."),
        ],
    },
]

# ===============================================================================================================
# WRITING
# ===============================================================================================================
WRITING = {
    "build": [
        build("Are you ready for the quiz this afternoon?",
              "No, I have not read the last chapter.",
              ["I", "have not", "read", "the last", "chapter"], "negation", prefix="No,"),
        build("The library was so crowded this afternoon.",
              "Were you able to find a place to sit?",
              ["were", "you", "able to", "find", "a place", "to sit"], "yes_no_question"),
        build("My sister is visiting me this weekend.",
              "How long is she going to stay with you?",
              ["how long", "is", "she", "going to", "stay", "with you"], "wh_question"),
        build("I'm thinking about joining the photography club.",
              "My roommate said that the meetings are a lot of fun.",
              ["my roommate", "said that", "the meetings", "are", "a lot of fun"], "statement"),
        build("The cafeteria is closed for repairs this week.",
              "Do you know where we can eat instead?",
              ["do", "you know", "where", "we", "can eat", "instead"], "embedded_question"),
        build("Your presentation was really interesting.",
              "Thank you, but I wish I had practiced it more.",
              ["I wish", "I", "had practiced", "it", "more"], "perfect", prefix="Thank you, but"),
        build("I can't open the file you sent me.",
              "Could you tell me which program you are using?",
              ["could", "you", "tell me", "which program", "you are", "using"], "embedded_question",
              extra="are you"),
        build("Is the professor going to post our grades today?",
              "She did not say when they would be available.",
              ["she", "did not", "say", "when", "they would", "be available"], "embedded_question",
              extra="would they"),
        build("I need to borrow a laptop for my exam tomorrow.",
              "The one that the department lends to students is very slow.",
              ["that", "the department", "lends", "to students", "is", "very slow"], "relative_clause",
              prefix="The one", extra="are"),
        build("I missed the registration deadline for the workshop.",
              "If I were you, I would email the organizer and explain what happened.",
              ["I would", "email", "the organizer", "and explain", "what happened"], "conditional",
              prefix="If I were you,"),
    ],
    "email": {
        "scenario": (
            "You live in a university residence hall. The heater in your room stopped working three days ago, "
            "and the weather is getting colder. You reported the problem using the online maintenance form two "
            "days ago, but no one has come to repair it. You decide to contact the housing manager, Mr. Alvarez."
        ),
        "to": "Mr. Alvarez",
        "subject": "Broken heater in my room",
        "bullets": [
            "Describe the problem in your room.",
            "Explain what you have already done about it.",
            "Ask when the heater will be repaired.",
        ],
        "model": """
Dear Mr. Alvarez,

I am writing about a problem in my room, 312 in Carter Hall. The heater stopped working three days ago, and since then the room has been very cold, especially at night. It has become difficult to study or sleep there.

I reported the problem through the online maintenance form on Tuesday and received a confirmation message. However, no one has come to look at the heater, and I have not heard anything since then.

Could you please tell me when someone will be able to repair it? Because the weather is getting colder, I would be grateful if it could be fixed this week. If that is not possible, could I borrow a small electric heater in the meantime?

Thank you for your help.

Sincerely,
Min-jun Park
""".strip(),
    },
    "discussion": {
        "course": "urban planning",
        "professor": {
            "name": "Dr. Osei",
            "post": (
                "Over the next two weeks, we will look at how cities manage transportation. Some places have "
                "made buses and trams free to ride: the city of Tallinn in Estonia for its registered residents, "
                "and the whole country of Luxembourg for everyone. Supporters say this reduces traffic and helps "
                "people with low "
                "incomes, while opponents worry about the cost. What do you think? Should cities make public "
                "transportation free for everyone? Why or why not?"
            ),
        },
        "students": [
            {
                "name": "Claire",
                "post": (
                    "I think free public transportation is a great idea. When people don't have to pay, more of "
                    "them leave their cars at home, so there is less traffic and cleaner air. It also helps "
                    "students and workers who spend a large part of their income just getting to school or to "
                    "their jobs."
                ),
            },
            {
                "name": "Andrew",
                "post": (
                    "I'm not sure that making transportation free solves the real problem. In my city, people "
                    "avoid buses because they are slow and don't come often enough, not because of the price. I "
                    "would rather see the money spent on more routes and more frequent service, even if riders "
                    "still pay a small fare."
                ),
            },
        ],
        "model": (
            "In my opinion, cities should not make public transportation free for everyone, although I agree "
            "with Claire that cost matters for some riders. As Andrew points out, price is rarely the main "
            "reason people avoid buses. When a system loses its ticket income, it depends completely on tax "
            "money, and in difficult years the service may be cut, which hurts the very people it was meant to "
            "help. A fairer solution would be to keep normal fares but offer free passes to students, older "
            "people, and residents with low incomes. In this way, the people who truly need help receive it, "
            "while the city still has enough funds to add routes and run buses more often. A reliable system "
            "will attract far more drivers than a free one that is slow and crowded."
        ),
    },
}

# ===============================================================================================================
# SPEAKING
# ===============================================================================================================
SPEAKING = {
    "repeat": {
        "scenario": (
            "You are learning how to welcome new students to the university library. Listen to your supervisor "
            "and repeat what she says. Repeat only once."
        ),
        "picture": "A library entrance hall with a front desk, study rooms upstairs and printers beside the door.",
        "voice": "F-US",
        "sentences": [
            "The library is open every day.",
            "Please show your student card at the front desk.",
            "Quiet study rooms are located on the second floor.",
            "You can borrow up to ten books for three weeks at a time.",
            "Printers and scanners are available next to the main entrance.",
            "If you can't find a book, the staff at the help desk will gladly search the catalog for you.",
            "Before you leave, remember to return any laptops that you borrowed during your visit.",
        ],
    },
    "interview": {
        "topic": "reading habits",
        "scenario": (
            "You have agreed to take part in a research study about reading habits. You will have a short online "
            "interview with a researcher. The researcher will ask you some questions."
        ),
        "voice": "M-UK",
        "questions": [
            {
                "kind": "event",
                "q": (
                    "Thank you for joining me today. To begin, please think about the last thing you read for "
                    "pleasure, such as a book, a magazine, or an article online. What was it, and what did you "
                    "like about it?"
                ),
                "model": (
                    "The last thing I read for pleasure was a novel that my sister gave me for my birthday. It "
                    "is a detective story set in a small town by the sea, and I finished it in about three days "
                    "because I could not stop reading. What I liked most was the main character, an older police "
                    "officer who notices small details that everyone else misses. The ending also surprised me, "
                    "because the person who committed the crime was someone I never suspected. After I finished "
                    "it, I immediately looked for another book by the same author."
                ),
            },
            {
                "kind": "life",
                "q": (
                    "People read in different ways. Some prefer printed books, while others would rather read "
                    "on a phone or a tablet. Which do you usually prefer, and why?"
                ),
                "model": (
                    "I usually prefer printed books, especially when I am reading for a long time. First, my "
                    "eyes get tired when I look at a screen for more than an hour, and I already use a computer "
                    "all day for my studies. Second, with a paper book I am not interrupted by messages or "
                    "notifications, so I can concentrate better. However, I have to admit that reading on my "
                    "phone is convenient when I am traveling, because I can carry many books without any extra "
                    "weight. So I use both, but paper is still my first choice."
                ),
            },
            {
                "kind": "opinion",
                "q": (
                    "Now I'd like to hear your opinion. Some people believe that young people today read less "
                    "than earlier generations did. Do you agree? Why or why not?"
                ),
                "model": (
                    "I only partly agree with that idea. It is probably true that young people read fewer "
                    "novels and newspapers than their parents did, because there are so many other kinds of "
                    "entertainment now, such as videos and games. On the other hand, I think young people "
                    "actually read a great deal every day. They read messages, articles, and posts online for "
                    "hours. The real change is that the texts are much shorter, so people have less practice "
                    "concentrating on one long piece of writing. In my view, the problem is not the amount of "
                    "reading but the type of reading."
                ),
            },
            {
                "kind": "opinion",
                "q": (
                    "Here is my last question. Do you think schools should require students to read a certain "
                    "number of books every year? Why or why not?"
                ),
                "model": (
                    "No, I don't think schools should set a fixed number of books for every student. When "
                    "reading becomes a rule, many students treat it like a task to finish, and they may choose "
                    "the shortest books just to reach the number. That does not make anyone love reading. I "
                    "believe it is more effective to give students time to read during the school day and to "
                    "let them choose books that match their interests. Teachers can still encourage them by "
                    "recommending good titles and discussing them in class. If students enjoy what they read, "
                    "they will naturally read more."
                ),
            },
        ],
    },
}

FORM = {
    "number": 1,
    "theme": "Birdsong and decoys; sea otters, time zones, spaced study, painted statues",
    "reading": {"router": READING_ROUTER, "lower": READING_LOWER, "upper": READING_UPPER},
    "listening": {"router": LISTENING_ROUTER, "lower": LISTENING_LOWER, "upper": LISTENING_UPPER},
    "writing": WRITING,
    "speaking": SPEAKING,
}
