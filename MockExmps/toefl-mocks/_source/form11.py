"""TOEFL iBT practice test 11. Same structure as form01.py; content plan: AUTHORING.md, section 7, "Form 11"."""

from common import build, lcr, q

# ===============================================================================================================
# READING
# ===============================================================================================================
READING_ROUTER = [
    {
        "type": "complete_words",
        "subject": "Physics",
        "text": (
            "Sound is a form of energy that travels as a wave. "
            "When a[n] object vibr[ates], it pus[hes] the a[ir] around i[t] back a[nd] forth. "
            "These ti[ny] movements pa[ss] from o[ne] particle t[o] the next, and the wave spreads outward. "
            "Sound needs a material such as air, water, or steel to carry it, so it cannot travel through empty "
            "space. "
            "In general, it moves faster through liquids and solids than through air."
        ),
    },
    {
        "type": "complete_words",
        "subject": "Economics",
        "text": (
            "Competition exists in a market when several companies try to sell similar products to the same "
            "customers. "
            "To att[ract] buyers, ea[ch] company mu[st] offer lo[wer] prices o[r] better qua[lity] than i[ts] "
            "rivals. "
            "This riv[alry] rewards effi[cient] firms a[nd] encourages new ideas. "
            "Where a single seller faces no competition, a situation called a monopoly, prices tend to be higher. "
            "For this reason, many governments have laws that stop large companies from unfairly blocking new "
            "rivals."
        ),
    },
    {
        "type": "daily_life",
        "format": "notice",
        "heading": "Read a notice.",
        "text": """
TANDEM CITY BIKES - STATION 14, TANNERY SQUARE

This station will be out of service from Monday, March 8, to Friday, March 12, while new docks are installed.

- Bikes cannot be rented or returned here on these days.
- The nearest working station is outside Pelham Road Library, a four-minute walk north.
- If this closure makes you return a bike late, we will remove the late fee. Send your ride number to help@tandembikes.example within seven days of the ride.
""".strip(),
        "questions": [
            q("A rider reaches Station 14 on Wednesday, March 10, wanting to end a ride. What does the notice "
              "expect the rider to do?",
              "Lock the bike beside the closed docks",
              "Email the ride number before leaving the bike",
              "Keep the bike until the station reopens",
              "Take the bike on to the library",
              "D", "inference",
              "On these days bikes 'cannot be rented or returned here', and 'the nearest working station is "
              "outside Pelham Road Library, a four-minute walk north'. The ride number is sent only to have a "
              "late fee removed."),
            q("What does the notice indicate about late fees?",
              "They can be canceled when the closure caused the delay.",
              "They will not be charged at all from March 8 to March 12.",
              "They are removed automatically a week after the ride.",
              "They apply only at stations that have the new docks.",
              "A", "inference",
              "'If this closure makes you return a bike late, we will remove the late fee.' The rider has to "
              "'send your ride number', so nothing is automatic, and other late returns are still charged."),
        ],
    },
    {
        "type": "daily_life",
        "format": "email",
        "heading": "Read an email.",
        "text": """
To: Kwabena Boateng
From: Calloway Language Institute
Subject: Your placement test for evening Spanish

Dear Mr. Boateng,

Welcome to our evening Spanish program. Before classes begin on Monday, September 13, every new student takes a placement test.

The test has two parts. The written part is online and takes about 40 minutes. Please complete it by Wednesday, September 8. The speaking part is a ten-minute conversation with a teacher at our school. Once your written part is finished, you can book a time for it on Thursday, September 9, or Friday, September 10.

Complete beginners do not need to take either part. Simply reply to this email, and we will place you in Level 1.

The test is free, and your result does not change the price of the course.

Kind regards,
Marisol Etxeberria
Student Services
""".strip(),
        "questions": [
            q("Why did the institute write to Mr. Boateng?",
              "To confirm the level in which he has been placed",
              "To explain what he must do before his course begins",
              "To remind him that the fee for his course is due",
              "To offer him a free ten-minute lesson with a teacher",
              "B", "purpose",
              "'Before classes begin on Monday, September 13, every new student takes a placement test', and "
              "the email explains its two parts and the dates. No level has been chosen yet, and the "
              "conversation is part of the test, not a lesson."),
            q("Mr. Boateng finishes the written part on the evening of September 8. What can he do next?",
              "Start attending Level 1 classes the following Monday",
              "Arrange a short conversation at the school",
              "Take the speaking part online that same evening",
              "Reply to the email to learn his level",
              "B", "inference",
              "'Once your written part is finished, you can book a time for' the speaking part, 'a ten-minute "
              "conversation with a teacher at our school'. Replying to the email is for complete beginners, "
              "who take no test."),
            q("What does the email say about students who have never studied Spanish?",
              "They take only the written part of the test.",
              "They have their conversation on September 10.",
              "They can skip the test by answering the email.",
              "They pay a lower price for the course.",
              "C", "detail",
              "'Complete beginners do not need to take either part. Simply reply to this email, and we will "
              "place you in Level 1.' The result 'does not change the price of the course'."),
        ],
    },
    {
        "type": "daily_life",
        "format": "social_post",
        "heading": "Read a post in a neighborhood group.",
        "text": """
Laleh Farahani - Greenway Heights Neighbors
Saturday, 9:12 a.m.

FREE MOVING BOXES! We finished unpacking last night and have about 30 boxes to give away. Most are medium, and six are tall wardrobe boxes. All were used once and are clean and dry.

They are stacked on our porch at 27 Sparrow Court. There's no need to knock or message me first. Just take what you need, but please don't leave any on the sidewalk. Whatever is still here on Monday evening goes to recycling.
""".strip(),
        "questions": [
            q("What can be inferred about Laleh?",
              "She is about to move out of Sparrow Court.",
              "She wants to hear from people before they come.",
              "She has recently moved into her home.",
              "She will take boxes to neighbors on Monday.",
              "C", "inference",
              "'We finished unpacking last night': the move is behind her, which is why she no longer needs the "
              "boxes. There is 'no need to knock or message me first', and on Monday the boxes go 'to "
              "recycling'."),
            q("What does Laleh ask people who come for boxes to do?",
              "Knock on the door when they arrive",
              "Take no more than six boxes each",
              "Bring the wardrobe boxes back by Monday",
              "Leave no boxes lying on the sidewalk",
              "D", "detail",
              "'Just take what you need, but please don't leave any on the sidewalk.' Six is the number of "
              "wardrobe boxes, not a limit, and there is 'no need to knock'."),
        ],
    },
    {
        "type": "daily_life",
        "format": "webpage",
        "heading": "Read a webpage.",
        "text": """
SORREL LANE COMMUNITY GARDEN
Rent a plot for the 2027 season (April 1 to October 31)

Plots and fees
- Small plot: $40
- Large plot: $70
- Raised bed, for gardeners who cannot kneel: $25

The fee covers water, the use of the tools in the shed, and one load of compost in April. Seeds and plants are not provided.

Rules
- Plant your plot by May 15. A plot that is still empty after that date goes to the next person on the waiting list, and the fee is not returned.
- Every gardener gives four hours a season to shared jobs.
- Chemical weed killers are not allowed.

Apply online by March 1. Gardeners from last season keep their plot if they apply by February 15. After that date, it may be offered to someone new.
""".strip(),
        "questions": [
            q("Which of the following does a gardener have to supply personally?",
              "Water for the plot",
              "Tools for digging",
              "Something to grow",
              "Compost in spring",
              "C", "detail",
              "'The fee covers water, the use of the tools in the shed, and one load of compost in April. "
              "Seeds and plants are not provided.'"),
            q("A gardener pays for a large plot but has planted nothing by the end of May. What will most "
              "likely happen?",
              "The gardener will be moved to a small plot.",
              "The gardener will get the $70 back.",
              "The plot will pass to someone who was waiting.",
              "The gardener will owe four extra hours of work.",
              "C", "inference",
              "'A plot that is still empty after that date goes to the next person on the waiting list, and "
              "the fee is not returned.' The four hours are owed by every gardener."),
            q("What can be inferred about a gardener from last season who applies on February 20?",
              "The application has come too late to be considered.",
              "The gardener may not get the same plot again.",
              "The gardener must pay more than a new applicant.",
              "The gardener goes to the end of the waiting list.",
              "B", "inference",
              "Returning gardeners 'keep their plot if they apply by February 15. After that date, it may be "
              "offered to someone new.' February 20 is still before the general deadline, 'Apply online by "
              "March 1', so the application itself is in time."),
        ],
    },
    {
        "type": "academic",
        "subject": "Chemistry",
        "title": "Why Onions Bring Tears",
        "paragraphs": [
            "Few kitchen tasks are as unpleasant as chopping an onion. Within seconds the eyes begin to sting "
            "and water, although a whole onion sitting on the counter gives no hint of what is coming. The "
            "explanation lies in a chemical defense that the plant evolved to discourage animals from eating "
            "its bulb, and that defense is triggered only when the onion is damaged.",
            "As it grows, an onion absorbs sulfur from the soil and stores it in compounds inside its cells. "
            "Certain enzymes are kept in a separate part of each cell. A knife breaks the cells open and lets "
            "the two mix, and within moments a chain of reactions produces a gas that drifts upward. When this "
            "gas reaches the eye, it irritates the nerve endings on the surface, and the tear glands respond by "
            "releasing fluid to rinse the eye clean.",
            "Knowing the chemistry suggests several remedies. Chilling an onion before cutting it slows the "
            "reactions and makes the gas less likely to rise into the air. A sharp knife crushes fewer cells "
            "than a dull one and therefore releases less of the irritant. Cooks who work beside a fan or an "
            "open window let moving air carry the gas away. None of these methods is perfect, but each one "
            "interrupts the process at a different point.",
        ],
        "questions": [
            q("What is the passage mainly about?",
              "How onions take up sulfur from the soil while they are growing",
              "Why the human eye produces tears when it is irritated",
              "What makes cut onions sting the eyes and how to limit it",
              "Which way of cutting an onion works better than the rest",
              "C", "main_idea",
              "Paragraph 1 raises the question, paragraph 2 explains the chemistry, and paragraph 3 begins "
              "'Knowing the chemistry suggests several remedies'. The sulfur and the tear glands are steps in "
              "the explanation, and no remedy is ranked above the others."),
            q("According to the passage, why does a whole onion not make people cry?",
              "Its gas is too cold to rise into the air.",
              "Its cells take up sulfur only once it is cut.",
              "Its outer skin keeps the gas from escaping.",
              "Its enzymes and sulfur compounds are held apart.",
              "D", "factual",
              "The sulfur compounds are stored 'inside its cells' as the onion grows, while 'certain enzymes "
              "are kept in a separate part of each cell'. Only when 'a knife breaks the cells open and lets "
              "the two mix' is the gas produced."),
            q('The word "triggered" in the passage is closest in meaning to',
              "used up", "set off", "held back", "worn down",
              "B", "vocabulary",
              "To trigger something is to make it start. The defense does nothing in a whole onion and is "
              "set off 'only when the onion is damaged'."),
            q("Why does the author mention a fan and an open window?",
              "To give an example of removing the gas before it reaches the eyes",
              "To show that onions are best prepared outside the kitchen",
              "To explain how cooks keep an onion cool while they work",
              "To argue that moving air is the most reliable of the remedies",
              "A", "purpose",
              "Cooks beside a fan or window 'let moving air carry the gas away'. The author adds that 'none of "
              "these methods is perfect', so no remedy is called the most reliable."),
            q("How does the third paragraph relate to the second?",
              "It draws practical advice from the process in paragraph 2.",
              "It questions whether the process in paragraph 2 really takes place.",
              "It describes a second cause of watering eyes.",
              "It explains why the reactions in paragraph 2 happen so quickly.",
              "A", "paragraph_relationship",
              "Paragraph 3 opens 'Knowing the chemistry suggests several remedies', and each remedy "
              "'interrupts the process' of paragraph 2 'at a different point'."),
        ],
    },
]

READING_LOWER = [
    {
        "type": "complete_words",
        "subject": "History",
        "text": (
            "The Great Wall of China is one of the largest structures that people have ever built. "
            "It i[s] not o[ne] wall b[ut] many wa[lls] built b[y] different rul[ers] over ma[ny] centuries. "
            "Its ma[in] purpose w[as] to ke[ep] enemies from the north out of the country. "
            "Soldiers stood in tall towers along the wall and used smoke and fire to send messages. "
            "Today, millions of tourists walk on the wall every year."
        ),
    },
    {
        "type": "daily_life",
        "format": "text_messages",
        "heading": "Read a chain of text messages.",
        "text": """
Swiftline Delivery (10:02 a.m.): Hello! Your order (one desk lamp) is running late. New delivery time: today between 3:00 and 5:00 p.m.
Dong-hyun (10:05 a.m.): I'll be at work until 6:00. Can you bring it tomorrow morning?
Swiftline Delivery (10:06 a.m.): Sorry, we have no morning times tomorrow. We can leave it with a neighbor today or bring it tomorrow after 2:00 p.m.
Dong-hyun (10:08 a.m.): Please leave it with Mrs. Mwangi in apartment 5. She is always home.
Swiftline Delivery (10:09 a.m.): OK! We will text you when it arrives.
""".strip(),
        "questions": [
            q("Why can't Dong-hyun take the lamp himself this afternoon?",
              "The driver has no free time today.",
              "His neighbor is not at home.",
              "He will still be at work.",
              "The lamp has not been sent yet.",
              "C", "detail",
              "The new delivery time is 'between 3:00 and 5:00 p.m.', and he writes, 'I'll be at work until "
              "6:00.'"),
            q("Where will the lamp be left today?",
              "At a neighbor's apartment",
              "At Dong-hyun's office",
              "Outside his front door",
              "At the delivery company's store",
              "A", "detail",
              "'Please leave it with Mrs. Mwangi in apartment 5.'"),
        ],
    },
    {
        "type": "daily_life",
        "format": "flyer",
        "heading": "Read a flyer.",
        "text": """
COME AND SING WITH US!
Ashcombe Community Choir - Open Rehearsal

Tuesday, October 5, 7:00-8:30 p.m.
Hall B, Thornbury Community Center, 40 Weaver Road

Do you like singing? Come to our open rehearsal and try it for one evening. It is free, and nobody has to sing alone.

- You do not need to read music. We learn every song by listening.
- We sing pop songs, folk songs, and songs from movies.
- All adults are welcome, from beginners to experienced singers.
- Tea and cookies are served after the rehearsal.

If you enjoy the evening, you can join the choir. Membership costs $15 a month. We meet every Tuesday and give two concerts a year, in December and June.

Questions? Call Folasade at 555-0143.
""".strip(),
        "questions": [
            q("What is the flyer for?",
              "To sell tickets for a concert in December",
              "To invite people to try singing with a choir",
              "To find a music teacher for a choir",
              "To tell members about a new meeting place",
              "B", "purpose",
              "'Come to our open rehearsal and try it for one evening.'"),
            q("What is true about the open rehearsal?",
              "Visitors do not have to pay.",
              "Visitors must sing alone.",
              "Visitors should bring their own music.",
              "Visitors need singing experience.",
              "A", "detail",
              "'It is free, and nobody has to sing alone.' Beginners are welcome, and nobody needs to read "
              "music."),
            q("What can people do after the rehearsal on October 5?",
              "Listen to a short concert",
              "Have tea and cookies",
              "Pay $15 to Folasade",
              "Learn to read music",
              "B", "detail",
              "'Tea and cookies are served after the rehearsal.' The concerts are 'in December and June'."),
        ],
    },
]

READING_UPPER = [
    {
        "type": "complete_words",
        "subject": "Biology",
        "text": (
            "Natural selection is the process by which living things become better suited to their environment "
            "over many generations. "
            "Individuals wit[hin] a spe[cies] differ slig[htly] from o[ne] another, a[nd] some o[f] these "
            "diffe[rences] are inhe[rited]. "
            "Those wh[ose] traits he[lp] them survive tend to leave more offspring, so such traits gradually "
            "become more common in the population. "
            "Charles Darwin and Alfred Russel Wallace proposed this idea independently in the nineteenth century."
        ),
    },
    {
        "type": "academic",
        "subject": "Anthropology",
        "title": "The Limits of a Social Circle",
        "paragraphs": [
            "How many people can one person really know? In the 1990s the British anthropologist Robin Dunbar "
            "proposed an answer. Comparing species of monkeys and apes, he noticed that those with a larger "
            "neocortex, the outer layer of the brain, tended to live in larger groups. Extending the pattern to "
            "the human brain, he predicted that a person can maintain stable relationships with roughly 150 "
            "others.",
            "Dunbar went on to find figures close to this number in a striking range of settings, from the "
            "villages of early farmers to the basic units of modern armies. He attributed the ceiling to two "
            "constraints. Keeping track of who is allied with whom places heavy demands on memory, and "
            "friendships wither unless time is invested in them, yet the hours in a day are fixed. Within the "
            "150, he argued, lie smaller circles: a handful of intimates on whom we lean in a crisis, and "
            "progressively wider rings of friends whom we see less often.",
            "The idea has not gone unchallenged. Researchers who reanalyzed data on primate brains with newer "
            "statistical methods obtained estimates so imprecise that, in their view, no single figure can be "
            "defended. Dunbar's defenders reply that even social media, which lets users list thousands of "
            "\"friends,\" seems to leave the number of relationships they actively sustain largely unchanged.",
        ],
        "questions": [
            q("What is the main idea of the passage?",
              "Humans can keep up far more relationships than their brain size would predict.",
              "Social media has overturned an older theory about how many friends people keep.",
              "Armies and villages have long been organized around an anthropologist's findings.",
              "A proposed cap on human social ties has attracted both support and serious doubt.",
              "D", "main_idea",
              "Paragraph 1 gives Dunbar's prediction, paragraph 2 his supporting figures and reasons, and "
              "paragraph 3 begins 'The idea has not gone unchallenged'. Social media is said to leave the "
              "number 'largely unchanged', and villages and armies are evidence, not followers of the theory."),
            q("How did Dunbar first arrive at the figure of about 150?",
              "By applying to humans a trend he had seen in other primates",
              "By counting the members of farming villages and army units",
              "By testing how many alliances people could hold in memory",
              "By adding up the sizes of the circles in people's networks",
              "A", "factual",
              "'Extending the pattern to the human brain, he predicted' the figure; the pattern was that "
              "primates with a larger neocortex 'tended to live in larger groups'. Villages and armies came "
              "afterward: he 'went on to find figures close to this number' there."),
            q('The word "wither" in the passage is closest in meaning to',
              "deepen", "shift", "multiply", "fade",
              "D", "vocabulary",
              "To wither is to grow weak and die away, as a plant does without water. Friendships do so "
              "'unless time is invested in them'."),
            q("What can be inferred about the \"smaller circles\" that Dunbar described?",
              "The closer a circle is to the center, the fewer people it holds.",
              "The people in the widest ring are the ones we turn to in a crisis.",
              "Each of the circles is made up of roughly 150 relationships.",
              "The innermost circle is the one that demands the least of our time.",
              "A", "inference",
              "The circles run from 'a handful of intimates on whom we lean in a crisis' to 'progressively "
              "wider rings of friends whom we see less often', all of them 'within the 150'."),
            q("Why does the author mention social media at the end of the passage?",
              "To show that technology has lifted the limits Dunbar described",
              "To present evidence that supporters offer in answer to the critics",
              "To illustrate the newer statistical methods used by the critics",
              "To suggest that online friendships place lighter demands on our memory",
              "B", "purpose",
              "'Dunbar's defenders reply that even social media ... seems to leave the number of relationships "
              "they actively sustain largely unchanged': the limit holds even where thousands of contacts are "
              "possible."),
        ],
    },
]

# ===============================================================================================================
# LISTENING
# ===============================================================================================================
LISTENING_ROUTER = [
    lcr("M-US", "Is the copy shop on the corner still open at this hour?",
        "Yes, I opened it first thing this morning.",
        "It's a couple of blocks past the bank.",
        "It should be. They close at nine.",
        "I've been waiting here for about an hour.",
        "C", "'It should be. They close at nine' answers the yes-or-no question and gives the reason. 'I opened "
             "it' uses 'open' with another meaning and the wrong person, 'a couple of blocks past the bank' "
             "answers 'where', and 'for about an hour' answers 'how long'."),
    lcr("F-US", "Which form do I fill in to claim my travel expenses?",
        "You can claim up to fifty dollars a day.",
        "The green one, on the shelf behind you.",
        "Hand it in before the end of the month.",
        "I traveled there by train last year.",
        "B", "'Which form' asks the listener to pick one out, and 'The green one' does so. The other replies "
             "say how much can be claimed, when a form is due and how the speaker once traveled."),
    lcr("M-AU", "I had no idea the lecture had been switched to the afternoon.",
        "Yes, I switched it off before I left.",
        "It usually lasts about ninety minutes.",
        "Great, then I'll see you there at nine.",
        "Neither did I, until I saw the sign.",
        "D", "'I had no idea' means 'I did not know'. 'Neither did I' says the listener did not know either. "
             "'I switched it off' uses 'switch' with another meaning, the length of the lecture was not the "
             "point, and nine o'clock ignores the news that the lecture is now in the afternoon."),
    lcr("F-UK", "Could you give me a lift to the airport on Sunday morning?",
        "Sure, the lift is just down the corridor.",
        "I would, but my car's being repaired.",
        "It's about forty minutes from here.",
        "No, I took a taxi there last Sunday.",
        "B", "'Give me a lift' asks to be driven somewhere. 'I would, but my car's being repaired' refuses "
             "politely with a reason. 'The lift is just down the corridor' takes 'lift' as an elevator, 'forty "
             "minutes' answers 'how far', and the taxi belongs to a trip that is already over."),
    lcr("M-UK", "How long is the warranty on this laptop?",
        "About fifteen inches across the screen.",
        "It runs for ten hours on one charge.",
        "Two years, if you register it online.",
        "I've had it since last spring.",
        "C", "The question is about the period that the warranty covers: 'Two years'. Fifteen inches takes "
             "'how long' as a size, ten hours is the battery life, and 'since last spring' says how long the "
             "speaker has owned a laptop."),
    lcr("F-AU", "Aren't you coming to the department picnic on Saturday?",
        "Yes, we went there last Saturday.",
        "It starts at noon, down by the lake.",
        "No, the department is on the third floor.",
        "I'd love to, but my cousin's visiting.",
        "D", "The question expects 'yes' and is surprised by a 'no'. 'I'd love to, but my cousin's visiting' "
             "declines and explains. 'We went there last Saturday' is about the past, and the time and place of "
             "the picnic were not asked for."),
    lcr("M-US", "What's holding up the line at the register?",
        "It can hold up to forty people.",
        "It's the register next to the exit.",
        "Someone's card keeps getting declined.",
        "About ten minutes, I'd guess.",
        "C", "'What's holding up the line?' asks what is causing the delay, and a card that 'keeps getting "
             "declined' is a cause. 'Hold up to forty people' uses 'hold' with another meaning, 'next to the "
             "exit' answers 'which register', and 'ten minutes' answers 'how long'."),
    lcr("F-UK", "What's the catch with this free delivery offer?",
        "They caught the mistake before it shipped.",
        "You have to spend at least forty dollars.",
        "It was delivered on Thursday, as promised.",
        "Yes, I'll offer to pay for the delivery.",
        "B", "'What's the catch?' asks about a hidden condition. 'You have to spend at least forty dollars' "
             "names one. 'Caught the mistake' only sounds like 'catch', and the other replies are about a "
             "delivery that has happened and about paying for one."),
    lcr("M-AU", "Do you happen to know if the registrar's office takes walk-ins?",
        "It's a ten-minute walk from here.",
        "Yes, I happened to see her there.",
        "They mailed my transcript last week.",
        "I believe you need an appointment.",
        "D", "A 'walk-in' is a visitor without an appointment, so 'I believe you need an appointment' means "
             "'no'. 'A ten-minute walk' takes 'walk' literally, the transcript is another matter that the "
             "office handles, and 'I happened to see her' is about a person."),
    lcr("F-US", "I heard you got the internship at the design studio. Well done!",
        "Thanks! I still can't quite believe it.",
        "Congratulations! When do you start?",
        "I'm sure you'll do really well there.",
        "It runs from June until late August.",
        "A", "The speaker is congratulating the listener, so thanks are the natural reply. 'Congratulations!' "
             "and 'you'll do really well' would be said to the person who got the internship, not by that "
             "person, and the dates answer a question that was not asked."),
    lcr("M-UK", "I'm heading to the cafeteria. Can I bring you anything?",
        "No, I brought it back yesterday.",
        "It's just across from the bookstore.",
        "A bottle of water would be great.",
        "Yes, you can bring a friend along.",
        "C", "The speaker offers to fetch something, and 'A bottle of water would be great' accepts the "
             "offer. 'I brought it back yesterday' is about returning something, 'across from the bookstore' "
             "answers 'where', and 'you can bring a friend' gives a permission nobody asked for."),
    lcr("F-AU", "It's a pity the rooftop café closes for the winter.",
        "I know. I'll miss the view.",
        "Yes, it's lovely that it stays open all year.",
        "It's on the top floor, next to the gym.",
        "No, thanks. I've just had a coffee.",
        "A", "'It's a pity' expresses regret, and 'I know. I'll miss the view' shares it. 'It stays open all "
             "year' contradicts the remark, the top floor answers 'where', and 'No, thanks' treats the remark as "
             "an invitation."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation at the front desk of a campus gym.",
        "voices": {"Man": "M-US", "Woman": "F-UK"},
        "script": [
            ("Man", "Hi. I'd like to sign up for the beginners' climbing class, the one on Wednesday evenings."),
            ("Woman", "Let me check. Hmm, Wednesday's full, I'm afraid. I can put you on the waiting list, or "
                      "there's space on Sunday mornings."),
            ("Man", "On Sunday mornings I work at a bakery. How long is the waiting list?"),
            ("Woman", "You'd be third. People do drop out in the first week, but I can't promise anything."),
            ("Man", "I'll take my chances. Do I need to buy climbing shoes?"),
            ("Woman", "No, shoes and a harness are included. You will have to finish the online safety course "
                      "before your first session, though."),
            ("Man", "And if I never get a place?"),
            ("Woman", "Then you aren't charged. We only bill you once you're in."),
        ],
        "questions": [
            q("Why does the man turn down the Sunday morning class?",
              "That class is already full.",
              "Its waiting list is too long.",
              "He is busy at work then.",
              "He has not done the safety course.",
              "C", "detail",
              "'On Sunday mornings I work at a bakery.' It is the Wednesday class that is full and has a "
              "waiting list."),
            q("What can be inferred about the man?",
              "He will pay now and be refunded if he gets no place.",
              "He must buy his own harness before the first session.",
              "He has decided to climb on Sunday mornings after all.",
              "He will get into the class only if others leave it.",
              "D", "inference",
              "Wednesday is 'full', he would be 'third' on the waiting list, and 'people do drop out in the "
              "first week': he says, 'I'll take my chances.' He is billed only 'once you're in', and 'shoes "
              "and a harness are included'."),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation between two friends who share an apartment.",
        "voices": {"Woman": "F-US", "Man": "M-AU"},
        "script": [
            ("Woman", "Right, the lease ends on the thirtieth. What are we going to do with all this "
                      "furniture?"),
            ("Man", "Sell it, I guess. I put the sofa online last night for eighty dollars, but nobody's asked "
                    "about it."),
            ("Woman", "Eighty? We paid sixty for it, secondhand, two years ago."),
            ("Man", "Fair point. I'll drop it to forty."),
            ("Woman", "And the bookshelves? Honestly, I'd rather just give them to Nilufar downstairs. She's "
                      "done us so many favors."),
            ("Man", "Fine by me. That leaves the desk."),
            ("Woman", "My brother wants it, but he can't pick it up until the weekend after we leave."),
            ("Man", "Then it can sit in my parents' garage until he's ready."),
        ],
        "questions": [
            q("Why does the woman mention what they paid for the sofa?",
              "To suggest that they keep it instead of selling it",
              "To remind the man that he owes her half of the price",
              "To point out that he is asking too much for it",
              "To show that used furniture holds its value well",
              "C", "function",
              "He is asking 'eighty dollars'; she answers, 'Eighty? We paid sixty for it, secondhand, two years "
              "ago.' He takes the point: 'I'll drop it to forty.'"),
            q("What will happen to the desk?",
              "It will be given to the neighbor downstairs.",
              "It will be stored until the woman's brother can take it.",
              "It will be offered online at a lower price.",
              "It will be picked up by her brother before they leave.",
              "B", "inference",
              "Her brother 'can't pick it up until the weekend after we leave', so 'it can sit in my parents' "
              "garage until he's ready'. The neighbor gets the bookshelves, and the lower price is for the "
              "sofa."),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation between a student and a professor.",
        "voices": {"Man": "M-UK", "Woman": "F-AU"},
        "script": [
            ("Man", "Professor Zielinski, thanks for staying behind. How did my practice run look from the back "
                    "of the room?"),
            ("Woman", "The content is solid, Felix. Your figures on bus passengers are the strongest part. But "
                      "I timed you. You took fourteen minutes, and the limit on Friday is ten."),
            ("Man", "Ouch. And I thought I was talking fast."),
            ("Woman", "You were, and talking faster isn't the answer. I'd cut the history section. Nobody in "
                      "that room needs it."),
            ("Man", "All of it? I spent days on that."),
            ("Woman", "I can tell. Keep one sentence, and put the rest in your handout."),
            ("Man", "All right. And the slides?"),
            ("Woman", "Fewer words, bigger charts. Let the numbers speak for themselves."),
        ],
        "questions": [
            q("What is the professor's main concern about the practice presentation?",
              "The figures on bus passengers are not convincing.",
              "The slides have too many charts on them.",
              "The student could not be heard from the back.",
              "It goes on longer than the rules permit.",
              "D", "inference",
              "'You took fourteen minutes, and the limit on Friday is ten.' She calls the figures 'the "
              "strongest part' and asks for 'bigger charts', not fewer."),
            q("What does the professor advise the student to do with the history section?",
              "Save it for the last minutes of the presentation",
              "Cut it to a line and put the details on paper",
              "Deliver it faster than the other sections",
              "Replace it with more figures on bus passengers",
              "B", "detail",
              "'Keep one sentence, and put the rest in your handout.' She has already said that 'talking faster "
              "isn't the answer'."),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation in a camera shop.",
        "voices": {"Woman": "F-UK", "Man": "M-AU"},
        "script": [
            ("Woman", "Hello. I'm going to photograph birds at the wetlands this weekend, and my own lens "
                      "doesn't reach far enough. Do you rent long lenses?"),
            ("Man", "We do. This one's thirty dollars a day, or fifty for the whole weekend, Friday afternoon "
                    "to Monday morning."),
            ("Woman", "The weekend rate, then. Is there a deposit?"),
            ("Man", "Two hundred dollars, held on your card. You get it back when the lens comes back in one "
                    "piece."),
            ("Woman", "And if it doesn't?"),
            ("Man", "For five dollars more, we cover any damage. Otherwise, repairs come out of the deposit."),
            ("Woman", "I'll take the cover. It's heavier than I expected, though."),
            ("Man", "Most people put it on a tripod. We rent those too, but any sturdy one will do."),
            ("Woman", "I have one at home, actually. Just the lens, then."),
        ],
        "questions": [
            q("Not counting the deposit, how much will the woman pay in total?",
              "Thirty dollars",
              "Fifty dollars",
              "Fifty-five dollars",
              "Two hundred dollars",
              "C", "inference",
              "The lens is 'fifty for the whole weekend', and she takes the damage cover 'for five dollars "
              "more': fifty-five dollars. Thirty dollars is the price of one day."),
            q("Why does the woman decide not to rent a tripod?",
              "The lens is light enough to hold by hand.",
              "The shop's tripods are not sturdy enough.",
              "She already owns one that will do the job.",
              "It would cost her five dollars more.",
              "C", "inference",
              "The man says 'any sturdy one will do', and she replies, 'I have one at home, actually. Just the "
              "lens, then.' The lens is 'heavier than I expected', and the five dollars are for the damage "
              "cover."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement in a university dining hall.",
        "voice": "F-US",
        "script": (
            "Attention, diners. Starting Monday, Quimby Dining Hall will stop using paper takeout boxes. "
            "Instead, your meal to go will come in a green reusable container. Here's how it works. The first "
            "time, scan your student card at the register, and a container is lent to you at no charge. When "
            "you've finished, rinse it and drop it into any green return machine on campus. You must return one "
            "container before you can borrow the next. A container that isn't back within seven days is billed "
            "to your account at six dollars. Thanks for helping us cut waste."
        ),
        "questions": [
            q("What is the main purpose of the announcement?",
              "To announce that takeout meals will cost six dollars",
              "To explain a new way of taking meals out of the hall",
              "To ask diners to stop taking meals out of the hall",
              "To tell diners where to recycle their paper boxes",
              "B", "purpose",
              "Paper boxes are being replaced: 'Instead, your meal to go will come in a green reusable "
              "container. Here's how it works.' Six dollars is charged only for a container that is not "
              "returned."),
            q("A student borrowed a container on Monday and still has it on Thursday. What can be inferred?",
              "Six dollars has been billed to the student's account.",
              "The student cannot borrow another container yet.",
              "The student must pay a fee when returning it.",
              "The student may borrow one more container, but not two.",
              "B", "inference",
              "'You must return one container before you can borrow the next.' The charge comes only after "
              "'seven days', and Thursday is three days after Monday."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement at the end of a writing class.",
        "voice": "M-AU",
        "script": (
            "Before we finish, a word about Thursday. We won't have a lecture. Instead, it's our peer-review "
            "day. Bring two printed copies of your essay draft. It doesn't have to be polished, but it does "
            "have to be complete, with an introduction, a body, and a conclusion. You'll swap drafts in groups "
            "of three and fill in a comment sheet for each partner. Now, I won't be grading the drafts "
            "themselves. What I will grade is the quality of your comments, so writing 'nice work' won't earn "
            "you anything. Be specific. And if you turn up without a draft, you can't take part, and you lose "
            "those points."
        ),
        "questions": [
            q("What is the professor mainly doing?",
              "Preparing students for an activity that replaces a lecture",
              "Returning the grades for a set of essay drafts",
              "Explaining how to write a strong conclusion",
              "Announcing that the final essay is due on Thursday",
              "A", "main_idea",
              "'We won't have a lecture. Instead, it's our peer-review day', and he explains what to bring and "
              "how the day will be graded. Only a draft is needed on Thursday, and it will not be graded."),
            q("According to the professor, what will earn a student credit on Thursday?",
              "Bringing a draft that has already been polished",
              "Giving partners detailed, concrete feedback",
              "Finishing the introduction and the body in class",
              "Reading three drafts instead of two",
              "B", "inference",
              "'I won't be grading the drafts themselves. What I will grade is the quality of your comments... "
              "Be specific.' The draft 'doesn't have to be polished', but it must already be complete."),
        ],
    },
    {
        "type": "talk",
        "subject": "Food science",
        "voice": "F-UK",
        "script": (
            "Here's something to think about over lunch. Archaeologists opening ancient Egyptian tombs have "
            "found pots of honey, thousands of years old, that still hadn't spoiled. So what's honey's secret? "
            "Well, there isn't one secret. There are three, and they work together. First, honey is mostly "
            "sugar and contains very little water, less than twenty percent. Bacteria and molds need water to "
            "grow. And it gets worse for them. Because honey is so concentrated, it actually pulls water out of "
            "any microbe that lands in it, and the microbe dries out. Second, honey is acidic, about as acidic "
            "as orange juice, and most bacteria can't cope with that. And third, the bees themselves help. When "
            "they process nectar, they add an enzyme from their own bodies, and that enzyme produces a little "
            "hydrogen peroxide, which is a mild disinfectant. Now, there is a condition. All of this only works "
            "if the jar stays sealed. Honey absorbs moisture from the air, and once it has taken in enough "
            "water, yeasts can start to grow and the honey ferments. Oh, and one more thing. If your honey "
            "turns cloudy and grainy, don't throw it out. That's just sugar forming crystals. It hasn't gone "
            "bad. Warm the jar gently, and it turns clear again."
        ),
        "questions": [
            q("What is the talk mainly about?",
              "The properties that keep honey from going bad",
              "The steps by which bees turn nectar into honey",
              "The foods that were stored in Egyptian tombs",
              "The reasons honey forms crystals over time",
              "A", "main_idea",
              "The professor asks 'what's honey's secret?' and answers with three properties: little water, "
              "acidity and an enzyme added by the bees. The tombs and the crystals are side points."),
            q("Why does the professor mention Egyptian tombs?",
              "To show where people first collected honey",
              "To explain how honey used to be kept sealed",
              "To warn students against eating very old honey",
              "To give a striking case of how long honey lasts",
              "D", "function",
              "The tombs held 'pots of honey, thousands of years old, that still hadn't spoiled', and this "
              "leads to the question 'So what's honey's secret?'"),
            q("According to the professor, why does it matter that honey is so concentrated?",
              "It gives bees the energy to make their enzyme.",
              "It makes honey about as acidic as orange juice.",
              "It draws the water out of microbes.",
              "It stops honey from taking in damp air.",
              "C", "detail",
              "'Because honey is so concentrated, it actually pulls water out of any microbe that lands in it, "
              "and the microbe dries out.' Acidity is a separate point, and honey does absorb 'moisture from "
              "the air'."),
            q("What can be inferred about a jar of honey that is left open in a damp room?",
              "It will turn cloudy but stay good for years.",
              "It will lose its acidity within a few days.",
              "It will become too dry for yeasts to live in.",
              "It may take in enough water to ferment.",
              "D", "inference",
              "'All of this only works if the jar stays sealed. Honey absorbs moisture from the air, and once "
              "it has taken in enough water, yeasts can start to grow and the honey ferments.'"),
        ],
    },
    {
        "type": "talk",
        "subject": "History of technology",
        "voice": "M-US",
        "script": (
            "Let's start with a question. If you'd rented an apartment in a big city around eighteen fifty, "
            "which floor would have been the cheapest? The top one. And you can guess why. Stairs. Nobody "
            "wanted to climb five flights with their groceries, so buildings rarely went higher than five or six "
            "stories, and the best rooms were near the ground. Now, lifting platforms did exist. Factories and "
            "warehouses used them to raise goods. But they hung from a rope, and if the rope broke, the "
            "platform fell. So people weren't keen to ride on them. That's the problem Elisha Otis solved. He "
            "didn't invent the elevator. What he invented was a brake, a device that locked the platform in "
            "place the moment the rope went slack. And he was a bit of a showman. At an exhibition in New York "
            "in eighteen fifty-four, he stood on a platform high above the crowd and had the rope cut. The "
            "platform dropped a few inches and stopped. A few years later, the first passenger elevator was "
            "carrying shoppers in a New York store. Now, the elevator alone didn't give us the skyscraper. "
            "Builders also needed the steel frame, which came along in the eighteen eighties. But notice what "
            "happened to those top floors. Once nobody had to climb, the view became the attraction, and the "
            "cheapest rooms in the building turned into the most expensive."
        ),
        "questions": [
            q("What is the talk mainly about?",
              "How the steel frame replaced older ways of building",
              "How one safety device helped make tall buildings practical",
              "Why factories were the first to use lifting platforms",
              "How Elisha Otis made his name as a showman",
              "B", "main_idea",
              "The professor explains why buildings stayed low, how Otis's brake made people willing to ride an "
              "elevator, and what that did to buildings. The steel frame is added as a second requirement."),
            q("Why does the professor say, \"He didn't invent the elevator\"?",
              "To suggest that Otis took credit for someone else's work",
              "To explain why few people remember Otis today",
              "To correct a date that he gave earlier in the talk",
              "To make clear that what Otis added was safety",
              "D", "function",
              "He continues, 'What he invented was a brake, a device that locked the platform in place the "
              "moment the rope went slack.' Lifting platforms 'did exist' already; the danger was the rope."),
            q("What did Otis show the crowd at the exhibition in New York?",
              "That his platform would hold even if its rope failed",
              "That his platform could lift a whole crowd of shoppers",
              "That a steel frame could support a tall tower",
              "That a rope could be made too strong to break",
              "A", "detail",
              "He 'stood on a platform high above the crowd and had the rope cut. The platform dropped a few "
              "inches and stopped.'"),
            q("What does the professor imply about top-floor apartments?",
              "They gained value once reaching them took no effort.",
              "They were once the most sought-after rooms in a building.",
              "They lost value after the steel frame was introduced.",
              "They were used mainly for storing goods at first.",
              "A", "inference",
              "Around eighteen fifty the top floor was 'the cheapest' because of the stairs. 'Once nobody had "
              "to climb, the view became the attraction, and the cheapest rooms in the building turned into the "
              "most expensive.'"),
        ],
    },
]

LISTENING_LOWER = [
    lcr("F-AU", "How far is the train station from here?",
        "About ten minutes on foot.",
        "It leaves at half past six.",
        "A ticket costs four dollars.",
        "I go there every Friday.",
        "A", "'How far' asks about distance. The other replies give a time, a price and a habit."),
    lcr("M-UK", "Can I pay by card here?",
        "It's twelve dollars.",
        "Sorry, we only take cash.",
        "I paid yesterday.",
        "The card is on the kitchen table.",
        "B", "The speaker asks whether cards are accepted, and 'Sorry, we only take cash' means 'no'."),
    lcr("F-US", "Which floor is the dentist's office on?",
        "At nine in the morning.",
        "The third. Take the elevator.",
        "He is very kind.",
        "For about an hour.",
        "B", "'Which floor' needs a floor: 'The third.' The other replies give a time, an opinion and a "
             "length of time."),
    lcr("M-AU", "Would you like a bag for your shopping?",
        "I bought some apples.",
        "It's a very big shop, isn't it?",
        "No, thanks. I have my own.",
        "Yes, I like shopping.",
        "C", "The speaker is offering a bag. 'No, thanks. I have my own' refuses the offer politely."),
    lcr("F-UK", "My phone is almost out of battery.",
        "It's a very nice new phone.",
        "I called you twice last night.",
        "Yes, I can hear it ringing.",
        "You can use my charger.",
        "D", "The speaker has a problem, and 'You can use my charger' offers help."),
    lcr("M-US", "When does your sister arrive from Nairobi?",
        "By plane, I believe.",
        "For about two weeks.",
        "On Friday evening.",
        "With her husband, I think.",
        "C", "'When' needs a time. 'By plane' answers 'how', 'For about two weeks' answers 'how long', and "
             "'With her husband' answers 'with whom'."),
    lcr("F-AU", "Is this the line for the ticket machine?",
        "Yes. The end is back there.",
        "A ticket is five dollars each way.",
        "No, the machine is new.",
        "I usually go by bus.",
        "A", "'Yes. The end is back there' answers the question and shows where to stand. The price of a "
             "ticket was not asked for."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between two neighbors.",
        "voices": {"Woman": "F-UK", "Man": "M-US"},
        "script": [
            ("Woman", "Hi, Henrik. Can I ask you for a favor? I'm going away next week."),
            ("Man", "Sure. Where are you going?"),
            ("Woman", "To my sister's house in the mountains. I'll be away for six days. Could you water my "
                      "plants?"),
            ("Man", "No problem. How often?"),
            ("Woman", "Just twice, on Tuesday and on Friday. The plants on the balcony need a lot of water. The "
                      "ones in the kitchen need only a little."),
            ("Man", "OK. And how do I get in?"),
            ("Woman", "I'll put my key in your mailbox on Sunday night."),
            ("Man", "Great. Have a nice trip!"),
            ("Woman", "Thanks. I'll bring you some cheese from the mountains."),
        ],
        "questions": [
            q("What does the woman ask the man to do?",
              "Drive her to her sister's house",
              "Keep her mailbox empty",
              "Buy plants for her balcony",
              "Water her plants while she is away",
              "D", "detail",
              "'I'll be away for six days. Could you water my plants?'"),
            q("How will the man get into the woman's apartment?",
              "Her sister will open the door for him.",
              "She will leave a key in his mailbox.",
              "She will give him the key on Tuesday.",
              "The balcony door will not be locked.",
              "B", "detail",
              "'I'll put my key in your mailbox on Sunday night.' Tuesday is the first day for watering."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement at an outdoor concert.",
        "voice": "M-AU",
        "script": (
            "Good evening, everyone, and thank you for coming. I'm sorry to say that tonight's concert will "
            "start half an hour late, at eight o'clock. The band's truck was stuck on the highway, and the "
            "musicians have only just arrived. While you wait, the food stands by the lake are open, and they "
            "are selling hot drinks. Please keep your ticket with you. If you leave the park, you will need to "
            "show it at the gate to come back in. Thank you for your patience."
        ),
        "questions": [
            q("Why will the concert start late?",
              "The band's truck was delayed.",
              "The weather turned too cold.",
              "The food stands opened late.",
              "Too few tickets were sold.",
              "A", "detail",
              "'The band's truck was stuck on the highway, and the musicians have only just arrived.'"),
            q("What must people do to come back into the park?",
              "Buy a new ticket at the gate",
              "Wait by the lake until eight",
              "Ask at one of the food stands",
              "Show their ticket at the gate",
              "D", "detail",
              "'Please keep your ticket with you. If you leave the park, you will need to show it at the gate to "
              "come back in.'"),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to a recorded message for guests at a hotel.",
        "voice": "F-US",
        "script": (
            "Good evening, and welcome to the Larch Tree Hotel. Here is some information about breakfast. "
            "Breakfast is served in the dining room next to the lobby. On weekdays, it is from seven o'clock "
            "to ten o'clock. On Saturdays and Sundays, it starts one hour later, at eight, and ends at eleven. "
            "Breakfast is included in the price of your room, so you do not need to pay. Just tell the waiter "
            "your room number. If you have an early flight, ask at the front desk tonight, and we will pack a "
            "breakfast bag for you. Have a pleasant stay."
        ),
        "questions": [
            q("When does breakfast start on Sundays?",
              "At seven o'clock",
              "At ten o'clock",
              "At eight o'clock",
              "At eleven o'clock",
              "C", "detail",
              "'On Saturdays and Sundays, it starts one hour later, at eight, and ends at eleven.' Seven "
              "o'clock is the time on weekdays."),
            q("What should guests with an early flight do?",
              "Pay for breakfast at the front desk",
              "Eat in the dining room at seven",
              "Tell the waiter their room number",
              "Ask tonight for a breakfast bag",
              "D", "detail",
              "'If you have an early flight, ask at the front desk tonight, and we will pack a breakfast bag "
              "for you.'"),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement in a hardware store.",
        "voice": "M-UK",
        "script": (
            "Hello, shoppers, and thank you for visiting Cobb and Finch Hardware. This Saturday at ten o'clock, "
            "we are holding a free workshop in the paint department. Our staff will show you how to paint a "
            "room, step by step. You will learn how to choose the right brush and how to keep paint off the "
            "floor. The workshop lasts one hour, and you do not need to bring anything. There are only twenty "
            "places, so please sign up today at the customer service desk. Everyone who comes will get ten "
            "percent off paint on that day."
        ),
        "questions": [
            q("What is the announcement about?",
              "A sale on brushes this weekend",
              "A free class on painting a room",
              "A new paint department",
              "A job for people who can paint",
              "B", "main_idea",
              "'We are holding a free workshop in the paint department. Our staff will show you how to paint a "
              "room, step by step.'"),
            q("What should people do if they want to come on Saturday?",
              "Bring a brush and paint from home",
              "Pay at the paint department first",
              "Come to the store one hour early",
              "Sign up at the service desk",
              "D", "detail",
              "'There are only twenty places, so please sign up today at the customer service desk.' The "
              "workshop is free, and 'you do not need to bring anything'."),
        ],
    },
]

LISTENING_UPPER = [
    lcr("M-UK", "I wouldn't say no to a second opinion on this draft.",
        "Fine, then I won't show it to anyone else.",
        "Send it over. I'll read it tonight.",
        "No, that was only my first opinion on it.",
        "I'm glad you turned them down, to be honest.",
        "B", "'I wouldn't say no to' is an indirect way of asking for something: the speaker would welcome "
             "another reader. 'Send it over' offers to be that reader. 'I won't show it to anyone else' and "
             "'I'm glad you turned them down' both hear a refusal in 'say no'."),
    lcr("F-US", "Between you and me, the new class schedule is a bit of a mess.",
        "Tell me about it. I've got three conflicts.",
        "Sure, I'll put it between the two desks.",
        "I agree. It's far clearer than the old one.",
        "Don't worry, I'll sweep it up in a minute.",
        "A", "'Between you and me' introduces a private opinion, and 'Tell me about it' means 'I agree "
             "completely'; three conflicts are the proof. 'Far clearer' agrees with the opposite view, 'sweep it "
             "up' takes 'mess' literally, and so does 'between the two desks' with 'between'."),
    lcr("M-AU", "They might at least have told us the venue had changed.",
        "They might, if we ask them politely.",
        "Right, they did warn us weeks ago.",
        "I told them the new venue would be better.",
        "I know. We only found out by chance.",
        "D", "'They might at least have told us' is a complaint: they should have told us and did not. 'I "
             "know. We only found out by chance' shares the complaint. 'They did warn us' contradicts it, and "
             "'They might, if we ask' takes 'might' as a future possibility."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between a student and the chair of his department.",
        "voices": {"Man": "M-UK", "Woman": "F-AU"},
        "script": [
            ("Man", "Professor Adeyemi, thanks for seeing me. I'd like to take Econometrics this spring, but "
                    "the system blocks me because I haven't done Statistics Two."),
            ("Woman", "That requirement is there for a reason, Lukas. Half the course assumes regression from "
                      "week one."),
            ("Man", "I know. I worked with regression all last summer, on a research internship. I used it "
                    "every day for ten weeks."),
            ("Woman", "Using a tool and understanding why it works aren't always the same thing."),
            ("Man", "That's fair. Would it help if I took last year's Statistics Two final?"),
            ("Woman", "Hmm. That's more than most students offer. All right. Dr. Petrov has a copy. Score "
                      "seventy or above, and I'll sign the waiver."),
            ("Man", "And if I fall short?"),
            ("Woman", "Then you'll have your answer, and so will I."),
        ],
        "questions": [
            q("What does the professor imply when she says, \"Using a tool and understanding why it works "
              "aren't always the same thing\"?",
              "His summer of practice may not prove that he knows the theory.",
              "He understands regression well but has not used it enough.",
              "The course will teach him tools he has not used before.",
              "His internship taught him more than the course would have.",
              "A", "inference",
              "He has just argued that he 'used it every day for ten weeks'. Her answer separates using "
              "regression from understanding it, which is what the missing course would have shown."),
            q("What does the professor mean by \"Then you'll have your answer, and so will I\"?",
              "A low score would show them both that he is not ready.",
              "Dr. Petrov will send his score to both of them.",
              "He may take the test a second time if he fails it.",
              "She will leave the decision to Dr. Petrov in that case.",
              "A", "function",
              "The test is to decide whether she signs the waiver: 'Score seventy or above, and I'll sign.' If "
              "he falls short, the result itself answers his request, for him as well as for her."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to a recorded announcement from a university office.",
        "voice": "F-US",
        "script": (
            "This is a notice from the Office of Undergraduate Research. Applications are now open for this "
            "year's small-grant competition. Awards of up to eight hundred dollars are available for projects "
            "carried out under a faculty supervisor. To be eligible, you must be enrolled full time and have "
            "completed at least two semesters here, so students in their first year will need to wait. The "
            "money may go toward materials, travel, or payments to people who take part in your study. It may "
            "not be used to pay yourself a wage. Proposals are limited to two pages, and your supervisor's "
            "signed statement must reach us by the same deadline, the first Friday in March."
        ),
        "questions": [
            q("What is the main purpose of the announcement?",
              "To report which projects won grants last year",
              "To set out who may apply and on what terms",
              "To recruit faculty members as project supervisors",
              "To announce that the proposal deadline has moved",
              "B", "purpose",
              "The speaker says that applications 'are now open' and then gives the conditions: who is "
              "eligible, what the money may pay for, and what must arrive by the deadline."),
            q("Which applicant's request would most likely be turned down?",
              "A third-year student who needs train fare to reach an archive",
              "A full-time student whose proposal fills exactly two pages",
              "A student who plans to pay the people she interviews",
              "A student who budgets an hourly wage for his own lab work",
              "D", "inference",
              "The money 'may not be used to pay yourself a wage'. It 'may go toward materials, travel, or "
              "payments to people who take part in your study', and two pages is within the limit."),
        ],
    },
    {
        "type": "talk",
        "subject": "Psychology",
        "voice": "M-AU",
        "script": (
            "You're telling a friend about a film, and suddenly the lead actor's name is gone. You know you "
            "know it. You can picture the face. You might even be sure it starts with a B. But the name itself "
            "won't come. Psychologists call this the tip-of-the-tongue state, and I'd like to persuade you that "
            "it's less a failure of memory than a window into how memory is organized. Back in the nineteen "
            "sixties, two researchers, Roger Brown and David McNeill, read people the definitions of rare "
            "words, words like 'sextant,' and caught some of them in exactly this state. And here's the "
            "interesting part. People who couldn't produce the word could often give its first letter, or say "
            "how many syllables it had, far more often than you'd expect from guessing. So think about what "
            "that implies. A word isn't stored as a single package. Its meaning is in one place and its sound "
            "is in another, and the two are linked. In a tip-of-the-tongue state, you've reached the meaning, "
            "but the link to the sound is too weak to carry you all the way. Why weak? Usually because you "
            "haven't used the word lately. That's why it happens with rare words and with the names of people "
            "we seldom mention. And yes, it becomes more frequent as we get older. But it isn't a sign that "
            "something's broken. If anything, it shows how much you still know about a word you can't say."
        ),
        "questions": [
            q("What is the main point of the talk?",
              "Memory for names declines faster than memory for other words.",
              "An early experiment on rare words has since been overturned.",
              "A familiar lapse shows that a word's meaning and sound are stored apart.",
              "Guessing a word's first letter is the surest way to bring it back.",
              "C", "main_idea",
              "The professor calls the state 'a window into how memory is organized' and concludes that 'a "
              "word isn't stored as a single package. Its meaning is in one place and its sound is in "
              "another'."),
            q("Why does the professor describe the study by Brown and McNeill?",
              "To show that rare words are harder to define than common ones",
              "To explain how the tip-of-the-tongue state got its name",
              "To argue that people guess correctly more often than they realize",
              "To show that part of a word can be reached without the rest",
              "D", "function",
              "In the study, people 'who couldn't produce the word could often give its first letter, or say "
              "how many syllables it had'. He then draws the conclusion: 'So think about what that implies.'"),
            q("Which word would be most likely to put a person in a tip-of-the-tongue state?",
              "A short word that a person says many times a day",
              "The name of a classmate not mentioned for years",
              "A technical term whose meaning the person never learned",
              "A word that the person has just heard read aloud",
              "B", "inference",
              "The link is weak 'because you haven't used the word lately. That's why it happens with rare "
              "words and with the names of people we seldom mention.' In this state 'you know you know' the "
              "word, which cannot be true of a term that was never learned."),
            q("What is the professor's attitude toward the tip-of-the-tongue state?",
              "He treats it as an early warning that memory is failing.",
              "He doubts that it can be studied under controlled conditions.",
              "He finds it revealing and sees no cause for alarm in it.",
              "He believes that regular practice would prevent it.",
              "C", "attitude",
              "He calls it 'a window into how memory is organized' and ends, 'it isn't a sign that something's "
              "broken. If anything, it shows how much you still know about a word you can't say.'"),
        ],
    },
    {
        "type": "talk",
        "subject": "Geology",
        "voice": "F-UK",
        "script": (
            "Last week I said that a sand dune is one of the few landforms you can actually watch travel. "
            "Today, let's see how it's done. Start with the wind. Wind can't lift sand grains very high. "
            "They're too heavy. Instead, it bounces them along in short hops, mostly below knee height. Now "
            "picture a dune from the side. The side facing the wind is a long, gentle ramp. The far side is "
            "short and steep. Grains hop up the ramp, pass the crest, and drop onto the sheltered side, where "
            "the air is calm. There they pile up. But loose, dry sand can only be piled so steeply, a little "
            "over thirty degrees. Beyond that, the pile gives way and a thin sheet of sand slides down. So the "
            "dune keeps losing sand from its back and gaining it at its front. Nothing pushes the dune as a "
            "whole. It advances one grain at a time. How fast? That depends on size. A small dune has less sand "
            "to shift, so it may cover tens of meters in a year, while a giant barely creeps. And this matters "
            "to people, because dunes can swallow roads and farmland. Fences hold them back for a while. The "
            "lasting fix, though, is plants, because stems and leaves calm the wind right at the surface, where "
            "the hopping starts."
        ),
        "questions": [
            q("What is the talk mainly about?",
              "Why deserts have stronger winds than other regions",
              "How people protect roads and farmland from sand",
              "The process by which wind makes a dune travel",
              "The reasons why dunes differ so much in size",
              "C", "main_idea",
              "The professor sets out to show how a dune can 'travel': grains hop up one side, pile up and "
              "slide down the other, so that 'it advances one grain at a time'. Protection is mentioned only "
              "at the end."),
            q("Why does sand slide down the sheltered side of a dune?",
              "The wind blows hardest on that side of the dune.",
              "Grains there are lighter than those on the ramp.",
              "Plants cannot hold the sand in place there.",
              "The heap grows too steep to hold.",
              "D", "detail",
              "'Loose, dry sand can only be piled so steeply, a little over thirty degrees. Beyond that, the "
              "pile gives way and a thin sheet of sand slides down.' On that side 'the air is calm'."),
            q("Why does the professor say, \"Nothing pushes the dune as a whole\"?",
              "To show that dunes move only during the strongest storms",
              "To explain why large dunes travel faster than small ones",
              "To stress that its motion is the sum of countless tiny transfers",
              "To admit that scientists are unsure what sets dunes in motion",
              "C", "function",
              "She adds at once, 'It advances one grain at a time': the dune 'keeps losing sand from its back "
              "and gaining it at its front'. Small dunes, not large ones, are the fast ones."),
            q("What can be inferred about planting vegetation on a dune?",
              "It protects a road for a shorter time than a fence does.",
              "It makes the sheltered side of the dune steeper.",
              "It keeps the wind from reaching the crest of the dune.",
              "It deals with the movement of sand where it begins.",
              "D", "inference",
              "Plants are 'the lasting fix ... because stems and leaves calm the wind right at the surface, "
              "where the hopping starts'. Fences work only 'for a while'."),
        ],
    },
]

# ===============================================================================================================
# WRITING
# ===============================================================================================================
WRITING = {
    "build": [
        build("Did you see the documentary about whales last night?",
              "I do not own a television.",
              ["I", "do not", "own", "a", "television"], "negation"),
        build("I buy my vegetables at the Saturday market.",
              "Do they sell fresh bread there as well?",
              ["do", "they", "sell", "fresh bread", "there as well"], "yes_no_question"),
        build("I've joined the university hiking club.",
              "How often does the club go on trips?",
              ["how often", "does", "the club", "go", "on trips"], "wh_question"),
        build("Is the traffic on the highway still terrible in the mornings?",
              "The highway is not as crowded as it used to be.",
              ["the highway", "is not", "as crowded", "as it", "used to be"], "comparison"),
        build("My laptop keeps shutting down for no reason.",
              "It might be worth taking it to the help desk.",
              ["it might", "be worth", "taking it", "to", "the help desk"], "modal"),
        build("Do you know your grade for the midterm?",
              "No, the grades have not been posted yet.",
              ["the grades", "have not", "been", "posted yet"], "passive", prefix="No,", extra="has not"),
        build("The pool was closed when I went this morning.",
              "Do you know when it is going to reopen?",
              ["when", "it is", "going to", "reopen"], "embedded_question", prefix="Do you know",
              extra="is it"),
        build("Who is that woman by the coffee machine?",
              "She is the researcher whose talk we attended last month.",
              ["she is", "the researcher", "whose talk", "we attended", "last month"], "relative_clause"),
        build("I spent an hour in line at the housing office.",
              "We would save so much time if the forms were online.",
              ["save", "so much time", "if", "the forms", "were", "online"], "conditional",
              prefix="We would"),
        build("The awards dinner is this Friday evening.",
              "Has anyone told you what time we are supposed to arrive?",
              ["told you", "what time", "we are", "supposed to", "arrive"], "embedded_question",
              prefix="Has anyone", extra="are we"),
    ],
    "email": {
        "scenario": (
            "You rented an apartment in a building called Birchwood Court for two years and moved out one month "
            "ago. Before you left, you cleaned the apartment, and the manager's assistant inspected it with you "
            "and found no damage. Your rental agreement says that the security deposit is returned within three "
            "weeks of moving out, but you have received neither the money nor any explanation. You decide to "
            "write to the property manager, Ms. Lindgren."
        ),
        "to": "Ms. Lindgren",
        "subject": "Return of my security deposit",
        "bullets": [
            "Describe the situation and say when you moved out.",
            "Explain why you believe the full deposit should be returned.",
            "Ask when and how the deposit will be paid.",
        ],
        "model": """
Dear Ms. Lindgren,

My name is Arjun Malhotra, and until last month I rented Apartment 12 at Birchwood Court. I moved out on April 30 and returned both sets of keys to your assistant the same day. My security deposit of $900 has still not been returned, although the rental agreement states that it will be paid back within three weeks.

I believe that I should receive the full amount. I cleaned the apartment thoroughly before leaving, and your assistant inspected every room with me and wrote on the checklist that there was no damage. I also paid my last month's rent on time. I can send you a copy of the signed checklist if that would help.

Could you please tell me when and how the deposit will be paid? If it helps, it can be transferred to the bank account that I used for my rent. If there is a reason for the delay, I would be grateful for an explanation.

Thank you for your help.

Sincerely,
Arjun Malhotra
""".strip(),
    },
    "discussion": {
        "course": "education",
        "professor": {
            "name": "Dr. Sandoval",
            "post": (
                "This week we are looking at how universities measure what students have learned. Traditionally, "
                "a course ends with a timed final exam. Some universities, however, now let students complete a "
                "project instead, such as a research report, a design, or a portfolio produced over several "
                "weeks. Supporters say that projects resemble the work graduates will actually do. Opponents "
                "reply that exams are fairer and harder to cheat on. What do you think? Should universities "
                "replace final exams with projects? Why or why not?"
            ),
        },
        "students": [
            {
                "name": "Hyun-woo",
                "post": (
                    "I support projects. For an exam, I memorize facts for a few days and forget them a week "
                    "later. When I built a small weather app for a programming course, I had to solve real "
                    "problems, and I still remember what I learned. A project shows what a student can do, not "
                    "just what he or she can recall under pressure."
                ),
            },
            {
                "name": "Camille",
                "post": (
                    "I would keep exams. With a project, the professor cannot be sure who did the work. A "
                    "student might get help from friends or from software, and in a group project one person "
                    "often does everything. In an exam hall, everyone answers the same questions under the same "
                    "conditions, so the grade is fair."
                ),
            },
        ],
        "model": (
            "In my view, universities should not replace every final exam, but projects should count for much "
            "more than they do now. I agree with Hyun-woo that a project teaches skills an exam cannot, such as "
            "planning over several weeks and correcting your own mistakes. However, Camille's worry about "
            "fairness is reasonable. A simple solution would be a short oral defense: after handing in the "
            "project, each student answers the professor's questions about it for ten minutes. Someone who did "
            "not do the work would be discovered quickly. I would also add that the right choice depends on the "
            "course. In a first-year course such as basic mathematics, students need to know certain methods by "
            "heart, and an exam checks this efficiently. In advanced courses, where students are expected to "
            "create something new, a project is the better measure. So I would combine the two rather than "
            "choose one."
        ),
    },
}

# ===============================================================================================================
# SPEAKING
# ===============================================================================================================
SPEAKING = {
    "repeat": {
        "scenario": (
            "You are learning how to work at a bicycle rental shop. Listen to your manager and repeat what she "
            "says. Repeat only once."
        ),
        "picture": "A bicycle rental shop with a row of bikes, helmets on a shelf, a repair stand and a "
                   "counter with a screen.",
        "voice": "F-AU",
        "sentences": [
            "Every rental includes a helmet.",
            "Please check the brakes before each ride.",
            "Adjust the seat so that it is level with the rider's hip.",
            "Customers must leave a photo ID at the counter.",
            "The electric bikes are charged overnight in the back room.",
            "If a bike comes back with a flat tire, hang a red tag on the handlebars right away.",
            "When customers return a bike late, charge them for the extra time that is shown on the screen.",
        ],
    },
    "interview": {
        "topic": "exercise and staying active",
        "scenario": (
            "You have agreed to take part in a research study about exercise and staying active. You will have "
            "a short online interview with a researcher. The researcher will ask you some questions."
        ),
        "voice": "M-UK",
        "questions": [
            {
                "kind": "life",
                "q": (
                    "Thank you for joining me today. I'd like to begin with your own routine. What kinds of "
                    "physical activity, if any, do you do in a typical week, and when do you usually find the "
                    "time for them?"
                ),
                "model": (
                    "In a typical week I exercise about four times. On Mondays and Thursdays I go running in "
                    "the park near my apartment before breakfast, because the early morning is the only time "
                    "when nobody needs me. Each run takes around thirty minutes. On Wednesday evenings I play "
                    "badminton with two coworkers at a community sports hall, which is more about fun than "
                    "fitness. Then, on the weekend, I usually take a long walk or ride my bike along the river. "
                    "I also try to walk instead of taking the bus whenever the distance is under two "
                    "kilometers. It isn't a strict plan, but it keeps me moving."
                ),
            },
            {
                "kind": "life",
                "q": (
                    "Thanks for that. Some people prefer to exercise alone, for example by running or swimming, "
                    "while others would rather join a team or a group class. Which do you prefer, and why?"
                ),
                "model": (
                    "I definitely prefer exercising with other people. The main reason is motivation. When I "
                    "plan to run by myself, it is very easy to find an excuse, such as bad weather or a long "
                    "day. But if my teammates are waiting for me at the court, I feel responsible, so I always "
                    "show up. Group exercise is also more enjoyable, because we talk and laugh between games, "
                    "and I don't notice how tired I am. Of course, exercising alone has advantages. You can "
                    "choose your own time and your own speed. Still, for me the social side matters most, so I "
                    "would choose a team or a class."
                ),
            },
            {
                "kind": "opinion",
                "q": (
                    "Now I'd like your opinion on technology. Some people say that fitness apps and smart "
                    "watches, which count steps and record workouts, really do make their users more active. "
                    "Do you agree or disagree, and why?"
                ),
                "model": (
                    "I mostly agree. A watch or an app turns a vague goal into a clear number, and a number is "
                    "hard to ignore. For example, my aunt started counting her steps last year, and when she "
                    "saw that she was walking only three thousand a day, she began to take the stairs and to "
                    "walk to the market. Small reminders and weekly reports also help people keep a new habit. "
                    "However, I think the effect is strongest at the beginning. After a few months, some people "
                    "get bored and stop looking at the data, and others worry too much about the numbers. So "
                    "the technology helps, but it cannot replace real motivation."
                ),
            },
            {
                "kind": "opinion",
                "q": (
                    "Here is my last question. Do you think employers and universities should give people time "
                    "during the working day to exercise, for example a longer lunch break? Why or why not?"
                ),
                "model": (
                    "Yes, I think they should, within reason. Many adults say they do not exercise because "
                    "they have no time: they leave home early and come back tired. If an employer offered an "
                    "extra thirty minutes at lunch, people could go for a walk or use a gym nearby. In my "
                    "opinion, the organization would benefit too, because people who move during the day "
                    "usually concentrate better in the afternoon. Of course, it should be a choice, not a rule, "
                    "and the work still has to be finished. A hospital or a factory may need a different "
                    "arrangement from an office. But in general, I believe the time would be well spent."
                ),
            },
        ],
    },
}

FORM = {
    "number": 11,
    "theme": "Onions and Dunbar's number; honey, the safety elevator, tip-of-the-tongue states, sand dunes",
    "reading": {"router": READING_ROUTER, "lower": READING_LOWER, "upper": READING_UPPER},
    "listening": {"router": LISTENING_ROUTER, "lower": LISTENING_LOWER, "upper": LISTENING_UPPER},
    "writing": WRITING,
    "speaking": SPEAKING,
}
