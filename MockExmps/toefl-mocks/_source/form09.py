"""TOEFL iBT practice test 09. Structure copied from form01.py; content plan: AUTHORING.md, section 5, "Form 09"."""

from common import build, lcr, q

# ===============================================================================================================
# READING
# ===============================================================================================================
READING_ROUTER = [
    {
        "type": "complete_words",
        "subject": "Biology",
        "text": (
            "DNA is the molecule that stores the genetic instructions of living things. "
            "The mole[cule] looks li[ke] a twi[sted] ladder, a[nd] each st[ep] is ma[de] of two chemical bases. "
            "The sequence of ba[ses] acts a[s] a co[de], which ce[lls] read in order to build proteins. "
            "Before a cell divides, it copies its DNA so that each new cell receives a full set of instructions. "
            "Because this sequence differs slightly between people, DNA can be used to identify individuals."
        ),
    },
    {
        "type": "complete_words",
        "subject": "Earth science",
        "text": (
            "Weather and climate are related, but they are not the same thing. "
            "Weather is the cond[ition] of t[he] atmosphere i[n] one pl[ace] over a short time. "
            "Climate i[s] the ave[rage] weather o[f] a reg[ion], measured ov[er] thirty ye[ars] or more. "
            "A desert can have a rainy day, and one cold winter does not prove that a region's climate has "
            "changed. "
            "Scientists therefore study records covering many decades before drawing conclusions about climate."
        ),
    },
    {
        "type": "daily_life",
        "format": "notice",
        "heading": "Read a notice.",
        "text": """
OUT OF ORDER

This drink machine is not giving change and may keep your coins. Please do not use it until it has been repaired. A technician is expected next Tuesday.

Lost money? Fill in a refund slip at the front desk of Tennant Hall, open on weekdays from 9 a.m. to 4 p.m. Write the amount and the time you used the machine. Refunds are paid in cash on the spot.

Building Services
""".strip(),
        "questions": [
            q("A student loses coins in the machine at 5 p.m. on a Friday. When is the earliest that the student "
              "can get the money back?",
              "On Friday evening, in cash",
              "On Saturday, at the front desk",
              "On Tuesday morning",
              "On Monday, from 9 a.m.",
              "D", "inference",
              "Refunds are paid at the front desk of Tennant Hall, which is open 'on weekdays from 9 a.m. to "
              "4 p.m.' By 5 p.m. on Friday it has closed, so the next chance is Monday morning. Tuesday is when "
              "the technician is expected."),
            q("What must a person do to receive a refund?",
              "Wait until the technician has repaired the machine",
              "Tell the technician how much money the machine kept",
              "Write down the amount lost and the time the machine was used",
              "Leave a slip so that the money can be sent later",
              "C", "detail",
              "'Write the amount and the time you used the machine.' The slip goes to the front desk, not to the "
              "technician, and refunds are 'paid in cash on the spot'."),
        ],
    },
    {
        "type": "daily_life",
        "format": "email",
        "heading": "Read an email.",
        "text": """
To: Bilal Rahman
From: Marta Kowalczyk, Volunteer Coordinator
Subject: Your shift on Saturday, October 10

Dear Bilal,

Thank you for signing up to help at the Millbrook Food Bank. I am writing to confirm your shift this Saturday, October 10, from 9:00 a.m. to 12:30 p.m. You will be sorting donated cans and packing boxes with two other volunteers.

Please come to the side entrance on Tanner Street, not the main door, and arrive ten minutes early so that I can show you around before your first shift. Wear closed shoes; we will give you gloves and an apron. There is no parking at the building, but bus 14 stops right outside.

If you cannot come, please call me by Friday noon so that I can find a replacement.

Best regards,
Marta Kowalczyk
""".strip(),
        "questions": [
            q("By what time should Bilal reach the food bank on Saturday?",
              "12:20 p.m.",
              "9:00 a.m.",
              "9:10 a.m.",
              "8:50 a.m.",
              "D", "inference",
              "The shift starts at 9:00 a.m., and he is asked to 'arrive ten minutes early', which is 8:50."),
            q("What can be inferred about Bilal?",
              "He has not worked at this food bank before.",
              "He has to bring an apron from home.",
              "He must find his own replacement if he cancels.",
              "He will sort the donated cans on his own.",
              "A", "inference",
              "Ms. Kowalczyk thanks him 'for signing up' and wants him early 'so that I can show you around before your first shift'. He "
              "will work 'with two other volunteers', the food bank gives him 'gloves and an apron', and she is "
              "the one who will 'find a replacement'."),
            q("Which of the following is Bilal NOT asked to do?",
              "Go in by the door on Tanner Street",
              "Bring gloves to wear while he works",
              "Wear shoes that cover his feet",
              "Phone by Friday noon if he cannot come",
              "B", "negative",
              "'We will give you gloves and an apron.' The side entrance on Tanner Street, closed shoes and a "
              "call by Friday noon are all requested."),
        ],
    },
    {
        "type": "daily_life",
        "format": "text_messages",
        "heading": "Read a chain of text messages.",
        "text": """
Salma (10:12 a.m.): Guess what? I'm coming home this weekend, but don't tell Mom. I want to surprise her.
Idris (10:15 a.m.): She'll be so happy! When does your train get in?
Salma (10:16 a.m.): Saturday at 4:40. Can you pick me up? Tell her you're going out to buy bread or something.
Idris (10:19 a.m.): Ha, OK. But she's planning to visit Aunt Celia on Saturday afternoon. I'll ask her to go on Sunday instead.
Salma (10:20 a.m.): Perfect. Thanks!
""".strip(),
        "questions": [
            q("Why does Salma tell Idris to say that he is going out to buy bread?",
              "To remind him to shop before her train arrives",
              "To make sure there is food in the house for her",
              "To explain why he cannot visit Aunt Celia",
              "To give him an excuse for leaving the house",
              "D", "inference",
              "The visit is a surprise ('don't tell Mom'), so Idris needs a reason to go out when he drives to "
              "the station: 'Tell her you're going out to buy bread or something.'"),
            q("Why will Idris ask their mother to visit Aunt Celia on Sunday?",
              "So that their mother is at home when Salma arrives",
              "Because he needs her to meet the 4:40 train",
              "Because Aunt Celia is busy on Saturday afternoon",
              "So that Salma's train can arrive a day later",
              "A", "inference",
              "Salma arrives on Saturday at 4:40, and their mother is 'planning to visit Aunt Celia on Saturday "
              "afternoon', so she would be out when the surprise visitor comes. Idris himself meets the train."),
        ],
    },
    {
        "type": "daily_life",
        "format": "schedule",
        "heading": "Read a train schedule.",
        "text": """
COASTAL LINE: Saltmere Bay to Gannet Point
Weekday schedule (from September 2)

Leaves Saltmere Bay - Arrives Gannet Point
6:15 a.m. - 7:05 a.m.
7:45 a.m. (express) - 8:20 a.m.
10:30 a.m. - 11:20 a.m.
1:10 p.m. - 2:00 p.m.
5:40 p.m. (express) - 6:15 p.m.
9:00 p.m. - 9:50 p.m.

Notes:
- Express trains do not stop at Wren Lake or Dunmore.
- Bicycles may be carried on all trains except the two express services.
- Tickets bought on the train cost $2 more than tickets bought from a station machine.
- On Saturdays and Sundays, only the 10:30 a.m. and 5:40 p.m. trains run, and both stop at every station.
- Seats cannot be reserved on this line.
""".strip(),
        "questions": [
            q("A passenger wants to take a bicycle to Gannet Point on a Tuesday and arrive before 9:00 a.m. Which "
              "train should the passenger take?",
              "The 7:45 a.m. train",
              "The 6:15 a.m. train",
              "The 10:30 a.m. train",
              "The 1:10 p.m. train",
              "B", "inference",
              "The 7:45 is an express, and bicycles are not carried on the express services; the 10:30 arrives at "
              "11:20. Only the 6:15 takes bicycles and arrives before 9:00."),
            q("How is the 5:40 p.m. train on a Saturday different from the 5:40 p.m. train on a Wednesday?",
              "It is $2 cheaper at the machine.",
              "It lets passengers reserve a seat.",
              "It stops at Wren Lake and Dunmore.",
              "It is the only train of the day.",
              "C", "inference",
              "On weekdays the 5:40 is an express, and 'express trains do not stop at Wren Lake or Dunmore'. On "
              "Saturdays and Sundays both trains 'stop at every station'. Seats can never be reserved, and the "
              "10:30 a.m. train also runs."),
            q("Which passenger will pay an extra $2?",
              "One who pays for a ticket after getting on",
              "One who rides either of the express services",
              "One who takes a bicycle on the 6:15 a.m. train",
              "One who travels on a Saturday or a Sunday",
              "A", "detail",
              "'Tickets bought on the train cost $2 more than tickets bought from a station machine.' The notes "
              "give no extra charge for bicycles, express trains or weekends."),
        ],
    },
    {
        "type": "academic",
        "subject": "Social history",
        "title": "How the Weekend Was Invented",
        "paragraphs": [
            "A two-day break at the end of every week feels natural today, yet it is a fairly recent invention. "
            "In early industrial Britain, factories ran six days a week, and Sunday was the only day off. Many "
            "workers, especially skilled craftsmen who were paid for each item they made, simply stayed away on "
            "Monday as well. This unofficial holiday became so common that it earned a nickname: \"Saint "
            "Monday.\"",
            "Factory owners disliked the custom because they could never predict how many workers would appear. "
            "From the middle of the nineteenth century, some of them proposed a trade: if employees came "
            "reliably on Monday, they could leave early on Saturday afternoon. The half-day proved popular, and "
            "other businesses soon profited from it. Railway companies sold cheap tickets for Saturday trips to "
            "the seaside, and football matches were scheduled for Saturday afternoons.",
            "The full two-day weekend arrived later. In 1926, the carmaker Henry Ford gave his factory workers "
            "both Saturday and Sunday off without cutting their pay. His motive was partly commercial: people "
            "with free time, he reasoned, would spend more money, including on cars. During the economic crisis "
            "of the 1930s, shorter weeks were also seen as a way to share scarce work among more people, and by "
            "1940 the forty-hour week had become the legal standard in the United States.",
        ],
        "questions": [
            q("According to the passage, what did factory owners hope to gain by offering a free Saturday "
              "afternoon?",
              "A share of the money spent on Saturday outings",
              "Craftsmen willing to be paid for each item made",
              "Workers who would turn up every Monday",
              "A longer working day from Tuesday to Friday",
              "C", "factual",
              "Paragraph 2: owners 'could never predict how many workers would appear', so they proposed that "
              "'if employees came reliably on Monday, they could leave early on Saturday afternoon'."),
            q("What does the passage suggest about the skilled craftsmen who kept \"Saint Monday\"?",
              "Their employers had agreed to a shorter week.",
              "They were given Saturday afternoons off as well.",
              "They made up for the lost day by working on Sundays.",
              "Their income depended on output, not on attendance.",
              "D", "inference",
              "They 'were paid for each item they made', so a missed day meant fewer items, not a broken "
              "contract. The holiday was 'unofficial', Sunday was 'the only day off', and the free Saturday "
              "afternoon came later, in exchange for giving the custom up."),
            q("Why does the author mention railway tickets and football matches?",
              "To explain why workers had stayed away on Mondays",
              "To show how other businesses made money from the free afternoon",
              "To suggest that factory owners soon regretted the trade",
              "To argue that railway companies first proposed the idea",
              "B", "purpose",
              "The two examples directly follow the statement that 'other businesses soon profited from it'."),
            q('The word "scarce" in the passage is closest in meaning to',
              "in short supply", "low-paid", "skilled", "tiring",
              "A", "vocabulary",
              "Scarce means hard to get because there is little of it: in the crisis there was too little work, so it was shared out."),
            q("How does paragraph 3 relate to paragraph 2?",
              "It gives the workers' reaction to the offer made in paragraph 2.",
              "It questions whether the trade in paragraph 2 really took place.",
              "It describes a later step that completed the change begun there.",
              "It explains why the custom in paragraph 2 died out in Britain.",
              "C", "paragraph_relationship",
              "Paragraph 2 describes the Saturday half-day; paragraph 3 opens 'The full two-day weekend arrived "
              "later' and follows it to the forty-hour week."),
        ],
    },
]

READING_LOWER = [
    {
        "type": "complete_words",
        "subject": "History",
        "text": (
            "The ancient Romans built a huge network of roads across their empire. "
            "The fi[rst] roads we[re] made f[or] soldiers, b[ut] traders a[nd] messengers so[on] used them too. "
            "Each ro[ad] was bu[ilt] in lay[ers], with sa[nd] and gravel below and flat stones on top. "
            "The middle of the road was slightly higher than the edges, so rainwater ran off into ditches. "
            "Some modern highways in Europe still follow the routes that Roman engineers chose."
        ),
    },
    {
        "type": "daily_life",
        "format": "advertisement",
        "heading": "Read an advertisement.",
        "text": """
NEED HELP WITH MATH?
Stepwise Tutors

Friendly university students teach children aged 8 to 16.
- One-hour lessons at your home or online
- $18 per lesson; the first lesson is free
- Lessons every day except Sunday

Call 555-0159 or visit our desk in the Oakfield Library on Saturdays, 10 a.m. to 2 p.m.
""".strip(),
        "questions": [
            q("What is true about the first lesson?",
              "It is given at the library.",
              "It must be taken online.",
              "It is on a Sunday.",
              "It costs nothing.",
              "D", "detail",
              "'The first lesson is free.' Lessons are at home or online, and never on Sunday; the library is "
              "only where the company has a desk."),
            q("When can people visit the Stepwise desk in the Oakfield Library?",
              "Every day except Sunday",
              "On weekdays after 10 a.m.",
              "For one hour each day",
              "On Saturdays from 10 to 2",
              "D", "detail",
              "'Visit our desk in the Oakfield Library on Saturdays, 10 a.m. to 2 p.m.' 'Every day except "
              "Sunday' is when lessons are given, and one hour is the length of a lesson."),
        ],
    },
    {
        "type": "daily_life",
        "format": "instructions",
        "heading": "Read a set of instructions.",
        "text": """
SETTING UP YOUR NOVALINK HOME WI-FI

1. Take the router out of the box. Put it in an open place, such as a shelf in the living room. Do not put it on the floor or inside a closet.
2. Connect the white cable to the wall socket and to the back of the router.
3. Plug in the power cable and press the ON button. Wait about five minutes. The light on the front will change from red to green.
4. On your phone or computer, choose the network called NOVALINK-HOME. Type the password printed on the card under the router.
5. For safety, change the password the first time you connect.

Is the light still red after ten minutes? Turn the router off, wait thirty seconds, and turn it on again. If this does not help, call 555-0184.
""".strip(),
        "questions": [
            q("Where should the router be placed?",
              "On the floor by the wall socket",
              "In a closet in the living room",
              "On a shelf in an open area",
              "In the box that it came in",
              "C", "detail",
              "Step 1: 'Put it in an open place, such as a shelf in the living room', not on the floor or inside "
              "a closet."),
            q("What does a green light most likely mean?",
              "The router is ready to use.",
              "The password has been changed.",
              "The router needs to be restarted.",
              "The power cable is not plugged in.",
              "A", "inference",
              "After the router is switched on, the light changes 'from red to green' and the next step is to "
              "connect to the network; a light that stays red is treated as a problem."),
            q("What should users do first if the light is still red after ten minutes?",
              "Call 555-0184 for help",
              "Type the password again",
              "Switch the router off and on again",
              "Wait another five minutes",
              "C", "detail",
              "'Turn the router off, wait thirty seconds, and turn it on again. If this does not help, call "
              "555-0184.'"),
        ],
    },
]

READING_UPPER = [
    {
        "type": "complete_words",
        "subject": "Behavioral economics",
        "text": (
            "In behavioral economics, a nudge is a small change in how choices are presented that steers people "
            "toward one option. "
            "A nudge wo[rks] without ban[ning] any alter[native] or chan[ging] financial incen[tives]. "
            "For example, when a com[pany] enrolls n[ew] employees i[n] a pen[sion] plan automa[tically], most "
            "of them stay in it. "
            "When workers must sign up themselves, far fewer join, even though the plan is identical. "
            "Critics warn, however, that nudges can influence people without their noticing."
        ),
    },
    {
        "type": "academic",
        "subject": "Neuroscience",
        "title": "Rewiring the Brain",
        "paragraphs": [
            "For most of the twentieth century, scientists assumed that the adult brain was essentially fixed. "
            "Children's brains developed rapidly, the thinking went, but once a person reached adulthood, the "
            "wiring was complete and could only decline. Research over the past few decades has overturned this "
            "view. The brain, it turns out, keeps reorganizing itself throughout life, a capacity known as "
            "neuroplasticity.",
            "A well-known study of London taxi drivers illustrates the idea. To earn a license, drivers there "
            "must memorize thousands of streets, a task that takes years. Brain scans showed that part of the "
            "hippocampus, a region involved in spatial memory, was larger in these drivers than in other "
            "adults, and the longer they had been driving, the greater the difference. Plasticity also explains "
            "why some patients recover abilities after a stroke: with intensive practice, healthy areas can "
            "take over tasks once handled by damaged ones.",
            "Yet rewiring is neither effortless nor always beneficial. Connections that are not used grow "
            "weaker, so skills fade without practice. The same mechanism can also strengthen unwanted patterns, "
            "as when the nervous system \"learns\" to keep signaling pain after an injury has healed. Nor does "
            "every claim made in the name of plasticity deserve trust: commercial \"brain-training\" games "
            "improve performance on the games themselves, but evidence that they sharpen thinking in general "
            "remains scant.",
        ],
        "questions": [
            q("Which statement best expresses the main idea of the passage?",
              "The adult brain goes on changing, though not always in helpful ways.",
              "Any adult who trains hard enough can rebuild a damaged brain.",
              "Scientists now doubt that childhood has much effect on the brain.",
              "Brain scans have shown that memory depends on a single region.",
              "A", "main_idea",
              "Paragraph 1 says the brain 'keeps reorganizing itself throughout life', paragraph 2 gives evidence, "
              "and paragraph 3 begins 'Yet rewiring is neither effortless nor always beneficial'."),
            q("Why does the author point out that the difference was greater in drivers who had driven longer?",
              "To show that older adults have larger brains than younger ones",
              "To suggest that the licensing test has become harder over time",
              "To explain why new drivers need years in order to qualify",
              "To indicate that the work itself, not an inborn trait, caused it",
              "D", "purpose",
              "If the region were simply larger in people who choose the job, years of driving would make no "
              "difference. 'The longer they had been driving, the greater the difference' ties the change to "
              "experience, which is what the study is said to 'illustrate'."),
            q('The word "scant" in the passage is closest in meaning to',
              "contested", "limited", "indirect", "unpublished",
              "B", "vocabulary",
              "Scant means very small in amount. The sentence contrasts a clear gain on the games themselves with "
              "how little evidence there is of any general benefit."),
            q("Why does the author mention pain that continues after an injury has healed?",
              "To show how healthy areas take over from damaged ones",
              "To show that the brain's capacity to learn can do harm",
              "To show that connections weaken when they are not used",
              "To show that adults are unable to unlearn a fixed habit",
              "B", "purpose",
              "It is the example for 'The same mechanism can also strengthen unwanted patterns', one of the two "
              "ways in which rewiring is not 'always beneficial'."),
            q("Which statement about commercial brain-training games would the author most likely accept?",
              "They prove that plasticity comes to an end in adulthood.",
              "They fail because players' scores never really improve.",
              "They help stroke patients as much as intensive practice.",
              "They raise game scores, but perhaps not thinking itself.",
              "D", "inference",
              "The games 'improve performance on the games themselves, but evidence that they sharpen thinking in "
              "general remains scant'."),
        ],
    },
]

# ===============================================================================================================
# LISTENING
# ===============================================================================================================
LISTENING_ROUTER = [
    lcr("F-US", "Did you remember to lock the lab when you left?",
        "I think so, but I'd better run back and check.",
        "Yes, I'll be sure to lock it when I leave tonight.",
        "It's the small key with the blue tag.",
        "No, the lab opens at eight on weekdays.",
        "A", "The speaker asks whether something was done. The key admits doubt and offers to check. 'I'll "
             "be sure to lock it when I leave tonight' is about the future, 'the small key' answers 'Which "
             "key?', and the opening time answers a different question."),
    lcr("M-UK", "How do you like your new roommate?",
        "She's quiet, which suits me fine.",
        "I found her through the housing office.",
        "Yes, I'd like to meet her sometime.",
        "We moved in at the start of the month.",
        "A", "'How do you like...?' asks for an opinion of a person. Only the key gives one. The others say how "
             "the roommate was found, treat her as someone the speaker has not met, or say when they moved in."),
    lcr("F-AU", "Any idea why the fire alarm went off this morning?",
        "At about half past six, I think.",
        "It went off in the science building.",
        "Someone burned toast in the kitchen, I heard.",
        "The alarm clock on my shelf is broken.",
        "C", "'Any idea why...?' asks for a reason. Only the key gives one; the others say when or where it "
             "happened, or talk about an alarm clock."),
    lcr("M-US", "The choir rehearsal's been moved to Thursday, hasn't it?",
        "As far as I know, yes.",
        "It's held in the music room.",
        "Yes, it went better than last week.",
        "It was a very moving performance.",
        "A", "A tag question asks for confirmation. The key confirms, with a little caution. 'It went better than "
             "last week' describes a rehearsal that is over, 'the music room' answers 'Where?', and 'moving' only "
             "sounds like 'moved'."),
    lcr("F-UK", "What's the quickest way to the engineering building from here?",
        "It's open until nine on weekdays.",
        "It's the one with the glass front.",
        "Cut across the lawn behind the gym.",
        "I'm in my second year of engineering.",
        "C", "The speaker wants a route. Only the key gives directions; 'open until nine' answers 'When does it close?' "
             "and 'the one with the glass front' answers 'Which building is it?'"),
    lcr("M-AU", "I'm not sure I can finish this report by five.",
        "Would it help if I checked the figures?",
        "Good. Then we can all leave on time.",
        "Thanks for getting it to me before five.",
        "Five pages should be plenty.",
        "A", "The speaker is worried about a deadline. The key offers help. 'Good. Then we can all leave on time' "
             "treats the worry as good news, and 'Thanks for getting it to me' treats the report as finished."),
    lcr("F-US", "What's taking the bus so long today?",
        "It takes about forty minutes.",
        "I usually take the number six.",
        "It's been a long day for me, too.",
        "There's roadwork on the bridge, apparently.",
        "D", "The speaker wonders why the bus is late. The key gives a likely cause; 'about forty minutes' answers "
             "'How long is the ride?' and 'the number six' answers 'Which bus?'"),
    lcr("M-UK", "Is there anywhere around here I can get a key cut?",
        "It only takes a few minutes.",
        "I think mine cost about three dollars.",
        "Try the hardware store on Dale Street.",
        "The keys are on the kitchen table.",
        "C", "The speaker needs a shop that copies keys. The key names one; the others say how long it takes, "
             "what it costs, or where some keys are."),
    lcr("F-AU", "You might as well ask for an extension. What's the worst that could happen?",
        "The worst part was writing the conclusion.",
        "I suppose it can't hurt to try.",
        "Thanks, the extra week made all the difference.",
        "Sure, you can have until Monday.",
        "B", "The speaker encourages a request for more time. The key accepts the advice. 'The extra week made all "
             "the difference' is said after an extension, 'you can have until Monday' is what a professor would "
             "say, and 'the worst part' answers the question literally."),
    lcr("M-US", "How was the turnout for the film club last night?",
        "It turned out to be a comedy.",
        "A bit slow, but the ending was good.",
        "Great. We ran out of chairs.",
        "We meet every Tuesday at eight.",
        "C", "'Turnout' is the number of people who came. The key says that many did; 'a bit slow, but the ending "
             "was good' describes the film, and 'turned out' only sounds similar."),
    lcr("F-UK", "Are we meeting at your place or at the library?",
        "Yes, that works for me.",
        "The library, if that's OK.",
        "Around four, if that suits you.",
        "We met there last week, I think.",
        "B", "The speaker offers two places to meet, so the reply must pick one. The key does; "
             "'Yes' does not choose, and 'around four' answers 'When?'"),
    lcr("M-AU", "I could really do with a break from all this studying.",
        "Let's go for a walk and clear our heads.",
        "Yes, the break did me a lot of good.",
        "Me neither. I haven't opened a book in weeks.",
        "Don't worry, it isn't broken.",
        "A", "'I could really do with a break' means the speaker needs a rest. The key suggests one. 'The break did me a lot of good' "
             "is about a rest already taken, and 'Me neither' answers a negative remark, which this is not."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between a student and a parking office employee.",
        "voices": {"Woman": "F-UK", "Man": "M-US"},
        "script": [
            ("Woman", "Hi. I bought a semester parking permit online last week, but it still hasn't come in the "
                      "mail."),
            ("Man", "Let me look you up. What's your name?"),
            ("Woman", "Nasrin Siddiqui."),
            ("Man", "OK. It says the permit was mailed on the third. Oh, I see. It went to an address on Birch "
                    "Street."),
            ("Woman", "That's my old apartment. I moved in August."),
            ("Man", "Well, that explains it. I can print a replacement right now, but there's a five-dollar "
                    "fee."),
            ("Woman", "That's fine. And could you change my address so this doesn't happen again?"),
            ("Man", "I'm afraid you have to do that yourself, on the student portal. We can't edit it from "
                    "here."),
            ("Woman", "All right. I'll do it tonight."),
        ],
        "questions": [
            q("Why does the man say, \"Well, that explains it\"?",
              "He has found out why she was charged a fee.",
              "He realizes that she never completed the order.",
              "He understands why she moved in August.",
              "He now sees why the permit never reached her.",
              "D", "function",
              "The permit 'went to an address on Birch Street', which she calls 'my old apartment'. His remark "
              "follows directly: the mail went to a place where she no longer lives."),
            q("What will the woman have when she leaves the office?",
              "A refund of the five-dollar fee",
              "A promise that a permit will be mailed",
              "A new permit, but the old address on file",
              "A corrected address, but no permit",
              "C", "inference",
              "The man can 'print a replacement right now', but the address is something 'you have to do that "
              "yourself, on the student portal', and she will do that 'tonight'."),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation between two friends.",
        "voices": {"Man": "M-AU", "Woman": "F-US"},
        "script": [
            ("Man", "So, Mr. Abernethy retires at the end of June. Have you thought about a gift from our class?"),
            ("Woman", "I was thinking of a nice fountain pen. He was always writing with one."),
            ("Man", "True, but he probably owns a dozen. What about something he can't buy, like a book of "
                    "messages from his old students?"),
            ("Woman", "Oh, I love that. Everyone could write down a memory from his geography lessons."),
            ("Man", "Exactly. I can collect the messages by email."),
            ("Woman", "And I'll get the book printed. My cousin works at a print shop, so it won't cost much."),
            ("Man", "Great. We'd better start soon, though. People are slow to reply."),
            ("Woman", "I'll post in the class group tonight."),
        ],
        "questions": [
            q("Why does the man suggest a book of messages?",
              "It would cost the class less than a pen.",
              "The teacher could not get one for himself.",
              "The teacher asked for memories of his lessons.",
              "The woman's cousin already prints such books.",
              "B", "detail",
              "He wants 'something he can't buy'; the teacher 'probably owns a dozen' pens. The low cost and the "
              "cousin's print shop come up only after the idea is agreed."),
            q("What does the man imply when he says, \"People are slow to reply\"?",
              "The teacher may not answer their email.",
              "The print shop needs several weeks.",
              "The woman should have posted earlier.",
              "Collecting the messages could take a while.",
              "D", "inference",
              "He will 'collect the messages by email' and adds, 'We'd better start soon, though. People are "
              "slow to reply': former students will take time to send their memories."),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation between a student and a professor.",
        "voices": {"Man": "M-UK", "Woman": "F-AU"},
        "script": [
            ("Man", "Professor Szabo, thanks for seeing me. I got your note that my project proposal wasn't "
                    "approved."),
            ("Woman", "Yes, have a seat, Dev. The idea is good. The trouble is the scale. You want to survey five "
                      "hundred commuters in six weeks."),
            ("Man", "I thought a bigger sample would make the results stronger."),
            ("Woman", "It would, if you had a team. Alone, you'd spend the whole term collecting data and have "
                      "no time to analyze it."),
            ("Man", "So should I drop the survey?"),
            ("Woman", "No, shrink it. Pick one bus route and aim for sixty responses. Then add a few short "
                      "interviews to give the numbers some depth."),
            ("Man", "That sounds doable. When do you need the new version?"),
            ("Woman", "By Monday. One page is enough."),
        ],
        "questions": [
            q("What is the professor's opinion of the student's original plan?",
              "It needs a bigger sample to give strong results.",
              "It is good, but too big for one person.",
              "It depends too heavily on short interviews.",
              "It is on a topic that is not worth studying.",
              "B", "attitude",
              "'The idea is good. The trouble is the scale... Alone, you'd spend the whole term collecting data.' "
              "The bigger sample is the student's argument, and the interviews are her own suggestion."),
            q("What will the student's new proposal most likely describe?",
              "A survey of five hundred commuters carried out by a team",
              "A set of interviews that takes the place of the survey",
              "A survey of about sixty riders on one route, with interviews",
              "A study of six bus routes that lasts the whole term",
              "C", "inference",
              "'No, shrink it. Pick one bus route and aim for sixty responses. Then add a few short "
              "interviews.' He answers, 'That sounds doable.'"),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation in a tailor's shop.",
        "voices": {"Man": "M-AU", "Woman": "F-UK"},
        "script": [
            ("Man", "Good morning. I bought this suit for my sister's wedding, but the sleeves are too long."),
            ("Woman", "Let's have a look. Stand up straight for me. Hmm, yes. About two centimeters off each "
                      "sleeve, and I'd take in the waist a little as well."),
            ("Man", "Is the jacket too big? I thought it was just the sleeves."),
            ("Woman", "It hangs loose at the back. It's a small job, and it'll look much smarter."),
            ("Man", "All right, I trust you. The wedding's on the twentieth. Will it be ready in time?"),
            ("Woman", "Normally I need a week, but I can have it done by Friday. Come in and try it on then, in "
                      "case anything needs adjusting."),
            ("Man", "Perfect. Do I pay now?"),
            ("Woman", "Half now, and half when you collect it."),
        ],
        "questions": [
            q("Why does the woman say, \"It's a small job, and it'll look much smarter\"?",
              "To explain how she can finish the suit by Friday",
              "To persuade the man to accept an extra change",
              "To show that the sleeves are easy to shorten",
              "To apologize for the cost of the alterations",
              "B", "function",
              "The man came only about the sleeves and asks, 'Is the jacket too big?' Her remark is about taking "
              "in the waist, and he replies, 'All right, I trust you.'"),
            q("What can be inferred about the woman?",
              "She will charge more for the quick service.",
              "She is sure the suit will need no more changes.",
              "She is doing this job sooner than she usually would.",
              "She wants to be paid in full before she starts.",
              "C", "inference",
              "'Normally I need a week, but I can have it done by Friday.' She asks him to try it on 'in case "
              "anything needs adjusting', takes 'half now', and says nothing about an extra charge."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement in a campus theater.",
        "voice": "F-US",
        "script": (
            "Welcome to the Ellery Theater, and thank you for coming to tonight's student production. Before the "
            "lights go down, a few quick reminders. Please switch your phones off completely, because even a "
            "silent phone lights up and distracts the actors. Photography isn't allowed during the show, but "
            "the cast will be in the lobby afterward and would love to take pictures with you. Tonight's "
            "performance runs about ninety minutes, with one fifteen-minute intermission. If you leave your "
            "seat during the show, an usher will let you back in at a suitable moment. Thank you, and enjoy the "
            "play."
        ),
        "questions": [
            q("Why does the speaker mention that a silent phone lights up?",
              "To remind the audience that photos need no flash",
              "To explain why silencing a phone is not enough",
              "To warn that ushers will be watching for phones",
              "To show how the actors know when to begin",
              "B", "function",
              "'Please switch your phones off completely, because even a silent phone lights up and distracts the "
              "actors.'"),
            q("What should an audience member who wants a picture of the actors do?",
              "Take one without a flash during the play",
              "Ask an usher to choose a suitable moment",
              "Use a phone with the sound switched off",
              "Go to the lobby once the play has ended",
              "D", "inference",
              "'Photography isn't allowed during the show, but the cast will be in the lobby afterward and would "
              "love to take pictures with you.' The usher's 'suitable moment' is for returning to a seat."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement in a classroom.",
        "voice": "M-UK",
        "script": (
            "Right, I'll let you go in a moment, but first, a quick request. This afternoon you'll get an email "
            "with a link to our mid-semester feedback survey. It takes about five minutes, and it's anonymous, so I won't know who "
            "wrote what. Now, this isn't the official evaluation you fill in at the end of term. This one comes "
            "straight to me, and I use it to adjust the course while you're still taking it. Last year, for "
            "instance, students asked for more worked examples, so I added them. The survey closes on Sunday "
            "night, and on Monday I'll tell you what I plan to change."
        ),
        "questions": [
            q("What is the professor mainly doing?",
              "Reporting what last year's students thought of the course",
              "Asking students for comments he can use this semester",
              "Explaining how the official end-of-term evaluation works",
              "Announcing the changes he has decided to make on Monday",
              "B", "main_idea",
              "The mid-semester survey 'comes straight to me, and I use it to adjust the course while you're "
              "still taking it'. The changes will be decided only after the survey closes."),
            q("Why does the professor mention worked examples?",
              "To describe what the survey will ask about",
              "To explain why the survey is anonymous",
              "To remind students what Monday's class will cover",
              "To show that he acts on what students tell him",
              "D", "function",
              "'Last year, for instance, students asked for more worked examples, so I added them.' It is an "
              "example of feedback being used."),
        ],
    },
    {
        "type": "talk",
        "subject": "Botany",
        "voice": "F-AU",
        "script": (
            "Plants have a problem that animals don't. When something comes along to eat them, they can't run "
            "away. So, how does a plant protect itself? Well, the first line of defense is physical. Think of "
            "the thorns on a rose, or the tough, waxy surface of a holly leaf. Some leaves are even covered in "
            "tiny hairs that make it hard for small insects to walk on them. The second line is chemical. Many "
            "plants fill their leaves with substances that taste bitter or are actually poisonous. Caffeine is "
            "a good example. We enjoy it in coffee and tea, but the plant makes it to poison insects that chew "
            "on its leaves. Now, here's the part I find most impressive. Some plants call for help. When "
            "caterpillars start chewing on a corn plant, the damaged leaves release a scent into the air. That "
            "scent attracts a certain kind of wasp, and the wasps attack the caterpillars. In other words, the "
            "plant is sending out a signal that says, 'Your lunch is over here.' And all of this costs the "
            "plant energy, which is why many plants don't produce these chemicals all the time. They wait until "
            "they're actually attacked. So next time you walk past a quiet green field, remember, it's not as "
            "peaceful as it looks."
        ),
        "questions": [
            q("What is the talk mainly about?",
              "The reasons plants need more energy than animals do",
              "The different means plants have of resisting their eaters",
              "The useful chemicals that people obtain from plants",
              "The way wasps and caterpillars compete for corn plants",
              "B", "main_idea",
              "The professor asks 'how does a plant protect itself?' and then describes physical, chemical and "
              "indirect defenses."),
            q("Why does the professor mention coffee and tea?",
              "To prove that plant poisons have no effect on people",
              "To give a familiar example of a physical defense",
              "To show that something we enjoy is a plant poison",
              "To explain how some plants send out a call for help",
              "C", "function",
              "'Caffeine is a good example. We enjoy it in coffee and tea, but the plant makes it to poison "
              "insects that chew on its leaves.' It illustrates the chemical line of defense."),
            q("What can be inferred about a corn plant that no caterpillar has attacked?",
              "It is probably not giving off the scent that draws wasps.",
              "It has used up the energy that it needs for its defenses.",
              "It depends on thorns and a waxy surface for protection.",
              "It keeps a number of wasps close by at all times.",
              "A", "inference",
              "It is 'the damaged leaves' that release the scent, and because defense 'costs the plant energy', "
              "many plants 'wait until they're actually attacked'."),
            q("What does the professor mean when she says that a green field is \"not as peaceful as it looks\"?",
              "Farmers have to work hard to protect their crops.",
              "Wasps make fields like this unsafe for walkers.",
              "Plants in a field compete with one another for light.",
              "Plants and their attackers are in an unseen struggle.",
              "D", "function",
              "The remark closes a talk about thorns, poisons and scent signals: the quiet field is full of plants "
              "defending themselves against what eats them."),
        ],
    },
    {
        "type": "talk",
        "subject": "Marketing",
        "voice": "M-US",
        "script": (
            "Here's a price tag that every one of you has seen a thousand times. A shirt costs nineteen "
            "ninety-nine. Not twenty dollars. Why? It's only one cent. Well, marketers have a name for this: charm pricing. "
            "And there are two main reasons it works. The first is the way we read numbers. We read from left "
            "to right, and our brain starts judging the price as soon as it sees the first digit. So nineteen "
            "ninety-nine gets filed under 'nineteen-something,' not 'twenty.' Researchers call this the "
            "left-digit effect. And notice, it only works when the first digit changes. Dropping a price from "
            "three sixty to three fifty-nine does almost nothing. The second reason is what a nine signals. "
            "Over the years, shoppers have learned to connect prices ending in nine with sales and discounts. "
            "In one well-known experiment, a clothing catalog offered the same dress at thirty-four, "
            "thirty-nine, and forty-four dollars. Which sold best? The thirty-nine-dollar one. It even beat the "
            "cheaper price. Now, does that mean every store should use nines? Not quite. Have a look at the "
            "menu in an expensive restaurant, or the price tag on a luxury watch. You'll usually see round "
            "numbers there. A round price says quality, and a nine says discount. So the right ending depends "
            "on what you want your customers to think."
        ),
        "questions": [
            q("What is the main topic of the talk?",
              "How stores decide on the best dates for their sales",
              "Why round prices are slowly disappearing from stores",
              "Why prices just under a round number influence buyers",
              "How shoppers have learned to ignore the final digit",
              "C", "main_idea",
              "The professor asks why a shirt costs nineteen ninety-nine instead of twenty dollars and gives two "
              "reasons that 'charm pricing' works."),
            q("According to the professor's explanation, which price cut would affect shoppers most?",
              "From $3.60 to $3.59",
              "From $5.00 to $4.99",
              "From $4.45 to $4.44",
              "From $7.20 to $7.19",
              "B", "inference",
              "The left-digit effect 'only works when the first digit changes'. Only the cut from $5.00 to $4.99 "
              "changes the first digit; 'three sixty to three fifty-nine does almost nothing'."),
            q("Why does the professor describe the experiment with the dress?",
              "To show that a nine can beat a lower price",
              "To prove that the first digit matters most of all",
              "To show that catalogs sell more than stores do",
              "To explain why a round price signals quality",
              "A", "function",
              "It supports the second reason, 'what a nine signals': the thirty-nine-dollar dress sold best and "
              "'even beat the cheaper price'. All three prices begin with a three or a four, so the first digit "
              "is not the point."),
            q("What would the professor most likely say to the owner of a luxury watch store?",
              "End every price in a nine to raise sales.",
              "Keep round prices, since a nine suggests a bargain.",
              "Lower the first digit of each price by one.",
              "Test three prices, as the clothing catalog did.",
              "B", "inference",
              "'A round price says quality, and a nine says discount', which is why 'the price tag on a luxury "
              "watch' usually shows a round number."),
        ],
    },
]

LISTENING_LOWER = [
    lcr("M-UK", "What did you have for breakfast today?",
        "Just some toast and an egg.",
        "At a quarter to eight.",
        "In the kitchen, as usual.",
        "Yes, I had it early.",
        "A", "'What did you have' asks about food. 'At a quarter to eight' gives a time and 'in the kitchen' a "
             "place."),
    lcr("F-UK", "Can I try these shoes on, please?",
        "Yes, I tried very hard.",
        "They are forty dollars a pair.",
        "Of course. What size do you need?",
        "I bought them last week.",
        "C", "The speaker asks permission in a shop. The key agrees and offers help; 'I tried very hard' uses "
             "'try' with a different meaning, and the price was not asked for."),
    lcr("M-AU", "How long have you worked at the flower shop?",
        "It opens at nine every morning.",
        "Almost two years now.",
        "About ten minutes by bike.",
        "I'd like to work there one day.",
        "B", "'How long have you worked' needs a length of time in the job. 'About ten minutes by bike' answers "
             "'How long does it take to get there?'"),
    lcr("F-US", "Have you bought the stamps yet?",
        "Yes, I got ten.",
        "The post office is on Mill Road.",
        "I bought the tickets online.",
        "Yes, the letter arrived on Monday.",
        "A", "'Have you... yet?' asks whether something has been done. 'Yes, I got ten' says it has. 'The "
             "post office is on Mill Road' answers 'where', and the tickets and the letter are another "
             "matter."),
    lcr("M-US", "Where do you keep the scissors?",
        "They cost three dollars.",
        "Yes, you can keep them.",
        "In the top drawer of my desk.",
        "I cut the paper already.",
        "C", "'Where' needs a place. 'Yes, you can keep them' repeats 'keep' with a different meaning."),
    lcr("F-AU", "Your English is getting much better.",
        "Yes, I feel much better today.",
        "It's getting dark outside.",
        "My teacher is from England.",
        "Thanks. I practice every evening.",
        "D", "A polite reply to praise is thanks. 'I feel much better' uses 'better' to talk about health."),
    lcr("M-UK", "Do you want an apple or a pear?",
        "Yes, very much.",
        "They are in the basket.",
        "A pear, please.",
        "I had lunch at noon.",
        "C", "The speaker offers two kinds of fruit. The key picks one; 'yes' does not answer the question."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between two university students.",
        "voices": {"Woman": "F-AU", "Man": "M-US"},
        "script": [
            ("Woman", "Did you see the email? Dr. Banda's flight was delayed, so there's no economics lecture "
                      "this morning."),
            ("Man", "Really? So we're free until the seminar at twelve. What do you want to do?"),
            ("Woman", "I need a coffee. Let's go to the café in the student center."),
            ("Man", "It's closed this week. They're painting it."),
            ("Woman", "Oh, right. Then how about the library? We can work on our group presentation."),
            ("Man", "Good idea. But my laptop is at home."),
            ("Woman", "That's OK. We can share mine, or use one of the library computers."),
            ("Man", "Thanks. And we can get a coffee from the machine on the way."),
        ],
        "questions": [
            q("Why is there no lecture this morning?",
              "The professor is at a seminar.",
              "The professor's flight is late.",
              "The lecture room is being painted.",
              "The students have a presentation.",
              "B", "detail",
              "'Dr. Banda's flight was delayed, so there's no economics lecture this morning.' The seminar is at "
              "twelve, and it is the café that is being painted."),
            q("What will the students probably do next?",
              "Have coffee at the student center",
              "Work on a presentation in the library",
              "Go home to get a laptop",
              "Go to the seminar",
              "B", "prediction",
              "The café is closed, so they agree to go to the library and work on their group presentation. They "
              "will share her laptop or use a library computer."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement in a supermarket.",
        "voice": "F-UK",
        "script": (
            "Good morning, shoppers, and welcome to Fairway Market. Today only, all fresh bread from our bakery "
            "is half price. That's right, choose any loaf and pay just fifty percent. We also have a special "
            "offer on oranges. Buy two bags and get one more bag free. You can find the bakery at the back of "
            "the store, next to the milk and cheese. These offers end at six o'clock this evening, so don't "
            "wait. Thank you for shopping with us."
        ),
        "questions": [
            q("What is the announcement mainly about?",
              "A new bakery at the back of the store",
              "A change in the store's closing time",
              "Special offers on bread and fruit",
              "Free milk and cheese for shoppers",
              "C", "main_idea",
              "Bread is half price and there is an offer on oranges, 'today only'."),
            q("What do shoppers get if they buy two bags of oranges?",
              "A loaf of bread at half price",
              "Fifty percent off both bags",
              "A bottle of milk",
              "A third bag at no cost",
              "D", "detail",
              "'Buy two bags and get one more bag free.' Half price is the offer on bread."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement at a sports center.",
        "voice": "M-AU",
        "script": (
            "Good evening, everyone. Here is some news from Halden Sports Center. Our new swimming course for "
            "adult beginners starts next month. The lessons are on Tuesday and Thursday evenings, from seven to "
            "eight. Each group has only eight people, so please sign up early. You can put your name on the "
            "list at the front desk. You can't sign up by phone. The cost is sixty dollars for eight lessons. "
            "You don't need to know how to swim, but please bring a towel and a swimming cap. We hope to see "
            "you at the pool!"
        ),
        "questions": [
            q("Why should people sign up early?",
              "The price will go up.",
              "The course starts this week.",
              "Each group is small.",
              "Sign-up closes on Thursday.",
              "C", "detail",
              "'Each group has only eight people, so please sign up early.' The course starts next month."),
            q("How can people sign up for the course?",
              "By calling the sports center",
              "By paying sixty dollars at the pool",
              "By coming to the first lesson",
              "By adding their name to a list",
              "D", "detail",
              "'You can put your name on the list at the front desk. You can't sign up by phone.'"),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement at a language school for adults.",
        "voice": "F-US",
        "script": (
            "Hello, everyone. Before you sit down, please listen. Our English lesson today is not in this room, "
            "because the heater here is broken and it's too cold. We are moving to Room 15 on the second floor, "
            "next to the computer room. Please take your books and your coats with you. We will start ten "
            "minutes late, at nine ten, so you have time to walk there. Tomorrow we will be back in our usual "
            "room. OK, let's go."
        ),
        "questions": [
            q("Why is the class moving to another room today?",
              "The usual room is too cold.",
              "The class needs computers today.",
              "Room 15 has more seats.",
              "Another class is in the room.",
              "A", "detail",
              "'The heater here is broken and it's too cold.' The new room is only next to the computer room."),
            q("What time will the lesson start today?",
              "At nine o'clock",
              "At nine ten",
              "At nine fifteen",
              "At ten o'clock",
              "B", "detail",
              "'We will start ten minutes late, at nine ten.' Fifteen is the number of the room."),
        ],
    },
]

LISTENING_UPPER = [
    lcr("M-AU", "I wouldn't hold your breath waiting for the registrar to reply.",
        "Great, then I should hear from them today.",
        "I already replied to them this morning.",
        "I can only hold it for a minute.",
        "I know. Last time it took them a month.",
        "D", "'I wouldn't hold your breath' means do not expect a reply soon. The key agrees from experience. 'I should hear "
             "from them today' takes the remark to mean the opposite, 'I already replied' reverses who is "
             "waiting for whom, and 'hold it for a minute' takes the idiom literally."),
    lcr("F-US", "Of all the weeks to ask me for a favor, you had to pick this one.",
        "Sorry, I didn't realize you were swamped.",
        "Any week suits me, so you go ahead and choose.",
        "I'd be glad to help. What exactly do you need?",
        "I picked it up on Monday, actually.",
        "A", "The speaker means she is far too busy to help this week. The key apologizes. 'Any week suits me' "
             "treats the complaint as a question about dates, and 'I'd be glad to help' is what the person being "
             "asked would say, not the person asking."),
    lcr("M-UK", "If it weren't for the lab fees, I'd have signed up for that course in a heartbeat.",
        "Then I'm glad the fees didn't put you off.",
        "So how are you finding the course so far?",
        "They're steep. Have you tried for a grant?",
        "My heart races before every exam, too.",
        "C", "The speaker did not sign up, because of the cost. The key sympathizes and suggests a solution; the "
             "replies about the fees not putting him off and about how he finds the course both assume that he "
             "signed up."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between two students.",
        "voices": {"Man": "M-US", "Woman": "F-UK"},
        "script": [
            ("Man", "So you're really going to spend the spring in Lisbon? I can't help thinking it's a glorified "
                    "vacation."),
            ("Woman", "That's a bit harsh. I'll be taking four courses, and two of them are taught in "
                      "Portuguese."),
            ("Man", "Sure, but will any of it count toward your degree? My cousin went abroad and ended up "
                    "graduating a semester late."),
            ("Woman", "I checked. Three of the four transfer. And frankly, there's more to university than "
                      "ticking boxes."),
            ("Man", "Easy to say until you see the bill."),
            ("Woman", "The exchange fee's the same as our tuition. It's the flights that sting. Look, I'm not "
                      "saying it's for everyone, but you might surprise yourself."),
            ("Man", "Maybe. I'll believe it when I see your transcript."),
        ],
        "questions": [
            q("What does the woman imply when she says, \"there's more to university than ticking boxes\"?",
              "A course can be worth taking even if it earns no credit.",
              "She has not yet checked which courses will transfer.",
              "Her degree has fewer requirements than the man's does.",
              "Portuguese is one of the requirements for her degree.",
              "A", "inference",
              "She has just said that 'three of the four transfer', so one course will not count. 'Ticking boxes' "
              "is meeting degree requirements; she means that the semester has value beyond them."),
            q("What is the man's attitude at the end of the conversation?",
              "He has been won over by the comparison of costs.",
              "He is curious enough to apply for the program.",
              "He is annoyed that she dismissed his cousin's case.",
              "He still doubts that the semester will pay off.",
              "D", "attitude",
              "'Maybe. I'll believe it when I see your transcript' shows that he remains skeptical."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement from a university's graduate school.",
        "voice": "F-AU",
        "script": (
            "Attention, all master's and doctoral students who plan to graduate this spring. The Graduate "
            "School's final deadline for submitting a thesis is April twenty-fourth, and I should stress that no "
            "extensions will be granted. Before you can submit, however, your document must pass a format "
            "check, which covers margins, page numbering, and the reference list. That check takes up to five "
            "working days, and in our experience roughly half of all theses are sent back for corrections at "
            "least once. So, realistically, if you haven't uploaded your draft for checking by the tenth, "
            "you're cutting it very fine. The format guidelines are on the Graduate School website."
        ),
        "questions": [
            q("Why does the speaker mention that roughly half of all theses are sent back?",
              "To warn that many students do not graduate on time",
              "To explain why the school refuses all extensions",
              "To show why time is needed for a second check",
              "To suggest that the format rules are unusually strict",
              "C", "function",
              "A check 'takes up to five working days' and half of theses need corrections 'at least once', so "
              "the speaker concludes, 'So, realistically,' that a draft should be uploaded by the tenth."),
            q("What does the speaker mean by \"you're cutting it very fine\"?",
              "The check will be carried out less carefully.",
              "The checkers will refuse to look at a late draft.",
              "Too little time may be left for corrections.",
              "The thesis will have to be made shorter to pass.",
              "C", "function",
              "To cut it fine is to leave almost no margin. With a five-day check, a likely second round and a "
              "deadline with 'no extensions', uploading after the tenth risks missing April twenty-fourth."),
        ],
    },
    {
        "type": "talk",
        "subject": "Astronomy",
        "voice": "M-UK",
        "script": (
            "So here's the obvious problem. A black hole, by definition, gives off no light. Its gravity is so "
            "strong that nothing that falls in can get back out, not even light itself. So how on earth do you "
            "find something you can't see? The short answer is, you watch what it does to its surroundings. One "
            "approach is to track stars. At the center of our galaxy, astronomers spent years following a "
            "handful of stars that whip around an empty-looking point at tremendous speeds. From those orbits, "
            "they worked out that the invisible object must have the mass of about four million suns, packed "
            "into a tiny region. Nothing else we know of fits that description. A second clue is X-rays. When a "
            "black hole pulls gas off a neighboring star, that gas doesn't drop straight in. It spirals, and as "
            "it does, it heats up to millions of degrees and glows in X-rays. And then there's a much more "
            "recent method, which, frankly, still gives me goosebumps. In twenty fifteen, detectors picked up "
            "gravitational waves, tiny ripples in space itself, produced when two black holes collided more "
            "than a billion years ago. So notice the pattern here. In none of these cases are we observing the "
            "black hole directly. We're inferring it, the way you'd infer wind from the movement of the trees."
        ),
        "questions": [
            q("What is the talk mainly about?",
              "Why nothing is able to escape from a black hole",
              "How astronomers establish that an invisible object exists",
              "How two black holes came to collide long ago",
              "What X-rays reveal about the stars near our sun",
              "B", "main_idea",
              "The professor asks 'how on earth do you find something you can't see?' and describes three "
              "indirect methods."),
            q("Why does the professor say, \"Nothing else we know of fits that description\"?",
              "To admit that the mass may have been measured wrongly",
              "To show that such stars exist only in our galaxy",
              "To stress how fast the stars near the center move",
              "To justify calling the unseen object a black hole",
              "D", "function",
              "An object with 'the mass of about four million suns, packed into a tiny region' can be nothing but "
              "a black hole; the sentence completes the argument from the orbits."),
            q("What can be inferred about a black hole that has no stars or gas close to it?",
              "It would glow in X-rays of its own.",
              "Star tracking and X-rays could not reveal it.",
              "It would send out waves for detectors to find.",
              "It would have far less mass than our sun.",
              "B", "inference",
              "Both methods depend on 'what it does to its surroundings': stars that 'whip around' it, or gas "
              "pulled 'off a neighboring star' that 'glows in X-rays'. Gravitational waves came from two black "
              "holes colliding."),
            q("Why does the professor mention wind and trees?",
              "To describe how gas spirals in toward a black hole",
              "To show why ripples in space are so hard to detect",
              "To sum up how each method relies on indirect evidence",
              "To admit that the evidence for black holes is weak",
              "C", "function",
              "'In none of these cases are we observing the black hole directly. We're inferring it, the way "
              "you'd infer wind from the movement of the trees.'"),
        ],
    },
    {
        "type": "talk",
        "subject": "Philosophy",
        "voice": "F-US",
        "script": (
            "I want to start today with a ship. According to the ancient writer Plutarch, the people of Athens "
            "kept the ship of their hero Theseus for centuries as a kind of monument. Wood rots, of course, so "
            "whenever a plank decayed, they swapped in a new one. Now suppose that, in the end, not a single "
            "original plank is left. Is it still the ship of Theseus? Hands up if you say yes. Hmm, most of "
            "you. OK. Now let me spoil your confidence. In the seventeenth century, Thomas Hobbes added a "
            "twist. Suppose somebody had quietly collected every old plank as it was removed, and then put them "
            "all back together. Now there are two ships. Which one is the real one? If you think a thing is "
            "just its material, you have to pick the rebuilt pile of old wood. If you think what matters is a "
            "continuous history, an unbroken story, you'll stay with the ship that was repaired. And notice, "
            "this isn't really about boats. Many of the cells in your body have been replaced since you were a "
            "child, and yet you'd insist you're the same person. I'm not going to hand you a solution, by the "
            "way. Philosophers have been arguing over this one for two thousand years, and I'd be suspicious of "
            "anyone who tells you it's settled."
        ),
        "questions": [
            q("What is the main purpose of the talk?",
              "To use an old puzzle to ask what makes a thing stay the same",
              "To compare two ancient accounts of how a real ship was kept",
              "To teach how the Athenians preserved their wooden monuments",
              "To settle which of the two ships in the story is the real one",
              "A", "purpose",
              "The professor asks whether a ship whose planks have all been replaced is 'still the ship of "
              "Theseus', extends the question to people, and says she will not 'hand you a solution'."),
            q("Why does the professor say, \"Now let me spoil your confidence\"?",
              "She thinks the class has misunderstood Plutarch.",
              "She is about to give the accepted solution.",
              "She is about to complicate the answer most of them gave.",
              "She wants the students to vote a second time.",
              "C", "function",
              "Most students have just said yes, the repaired ship is still the same ship. She then brings in "
              "Hobbes's 'twist', a second ship built from the old planks."),
            q("According to the professor, a person who picks the repaired ship over the rebuilt one believes that",
              "an object is nothing more than the matter it is made of",
              "an object's uninterrupted past outweighs its material",
              "the ship with the older planks must be the real one",
              "nothing stays the same once any part of it changes",
              "B", "inference",
              "'If you think what matters is a continuous history, an unbroken story, you'll stay with the ship "
              "that was repaired.' Choosing by material leads to 'the rebuilt pile of old wood'."),
            q("What is the professor's attitude toward people who say that the puzzle has been solved?",
              "She is wary of their claim.",
              "She thinks Hobbes proved them right.",
              "She expects her students to join them.",
              "She finds them more convincing than Plutarch.",
              "A", "attitude",
              "'I'd be suspicious of anyone who tells you it's settled.'"),
        ],
    },
]

# ===============================================================================================================
# WRITING
# ===============================================================================================================
WRITING = {
    "build": [
        build("Why didn't you answer when I called last night?",
              "I did not hear my phone ring.",
              ["I", "did not", "hear", "my phone", "ring"], "negation"),
        build("The new student café finally opened this morning.",
              "Have you tried the coffee there yet?",
              ["have", "you", "tried", "the coffee", "there yet"], "yes_no_question"),
        build("I'm catching the 6:40 to the airport tomorrow.",
              "Which platform does the train leave from?",
              ["which platform", "does", "the train", "leave from"], "wh_question", extra="do"),
        build("Are you going to buy the new edition of the textbook?",
              "It costs almost twice as much as the used one.",
              ["it costs", "almost", "twice as much", "as", "the used one"], "comparison"),
        build("I have to return all these library books before five.",
              "Would you like me to take a few?",
              ["would", "you like", "me", "to take", "a few"], "infinitive"),
        build("Is the poster session still in the seminar room?",
              "It has already been moved to the main hall.",
              ["it has", "already been", "moved", "to", "the main hall"], "passive"),
        build("The hiking club is camping by the lake next weekend.",
              "Do you know whether we need to bring our own tents?",
              ["whether", "we", "need", "to bring", "our own tents"], "embedded_question",
              prefix="Do you know", extra="needs"),
        build("Did you enjoy the documentary on ocean currents?",
              "It was the best film that I have ever seen.",
              ["it was", "the best film", "that", "I have", "ever seen"], "perfect"),
        build("How do I apply to change my lab section?",
              "The form that you need has to be signed by your advisor.",
              ["that", "you need", "has to be", "signed", "by your advisor"], "relative_clause",
              prefix="The form", extra="have to be"),
        build("Do you think I can still join the photography workshop?",
              "You will not get a place unless somebody drops out.",
              ["you", "will not", "get", "a place", "unless", "somebody"], "conditional",
              suffix="drops out."),
    ],
    "email": {
        "scenario": (
            "You are a student who drives to campus. Yesterday you parked in Lot C, where your semester permit "
            "allows you to park, and the permit was clearly displayed inside your car. When you returned after "
            "class, you found a $40 ticket for parking without a permit. You believe the ticket was given by "
            "mistake. You decide to write to Mr. Deng at the Parking Office."
        ),
        "to": "Mr. Deng",
        "subject": "Parking ticket given by mistake",
        "bullets": [
            "Describe what happened when you parked on campus.",
            "Explain why you think the ticket is a mistake.",
            "Ask Mr. Deng to cancel the ticket.",
        ],
        "model": """
Dear Mr. Deng,

I am writing about a parking ticket that I received yesterday, March 12. I parked my car in Lot C at about 9:30 a.m. and went to my classes. When I came back at 2:00 p.m., I found ticket number 30417 under the wiper. It says that I parked without a permit.

I believe this is a mistake. I bought a semester permit for Lot C in January, and it was hanging from the mirror, where it always is. I have attached a photo of the permit, which I took as soon as I found the ticket, and a copy of my payment receipt.

Could you please check your records and cancel the ticket? If you need any other information, or if I should bring the permit to your office, please let me know.

Thank you for your time.

Sincerely,
Gabriela Montoya
""".strip(),
    },
    "discussion": {
        "course": "political science",
        "professor": {
            "name": "Dr. Estrada",
            "post": (
                "This week we are studying how citizens take part in elections. In most democracies, voting is "
                "a choice, and in some elections fewer than half of the people who are allowed to vote actually "
                "do so. A number of countries, including Australia and Belgium, take a different approach: "
                "citizens are required by law to vote, and those who do not may have to pay a small fine. What "
                "is your view? Should voting in national elections be compulsory? Why or why not?"
            ),
        },
        "students": [
            {
                "name": "Nikolai",
                "post": (
                    "I support compulsory voting. When everyone has to vote, the result reflects the whole "
                    "population, not just the people who are most interested in politics or who have time to "
                    "go. Leaders then have to pay attention to every group, including young people and those "
                    "with low incomes, who often stay home."
                ),
            },
            {
                "name": "Zainab",
                "post": (
                    "I disagree. In my opinion, the right to vote includes the right not to vote. If people are "
                    "forced to go, many will choose without knowing anything about the candidates, just to "
                    "avoid a fine. I think it is better to make voting easier, for example by letting people "
                    "vote by mail or on a weekend."
                ),
            },
        ],
        "model": (
            "I believe that voting should remain voluntary, although I understand Nikolai's point that a higher "
            "turnout makes a result more representative. As Zainab says, a vote that is cast only to avoid a "
            "fine is not a real opinion, and it may even make the result less meaningful. I would add another "
            "reason: a law is only useful if it can be enforced fairly. Checking millions of citizens and "
            "collecting small fines costs money, and the people who are fined are often those who had the most "
            "difficulty reaching a polling place. Instead of punishing people, governments should remove the "
            "obstacles that keep them away. Election day could be a public holiday, registration could be "
            "automatic, and schools could teach students how elections work. If voting is convenient and people "
            "understand why it matters, most of them will take part without being forced."
        ),
    },
}

# ===============================================================================================================
# SPEAKING
# ===============================================================================================================
SPEAKING = {
    "repeat": {
        "scenario": (
            "You are learning how to assist the teacher of a cooking class. Listen to the teacher and repeat "
            "what she says. Repeat only once."
        ),
        "picture": "A teaching kitchen with six cooking stations, aprons hanging by the door and an oven with "
                   "a timer.",
        "voice": "F-AU",
        "sentences": [
            "Today we are baking fresh bread rolls.",
            "Every student needs a clean apron.",
            "The sharp knives are kept in the drawer under the sink.",
            "Put a damp cloth under each cutting board so it doesn't slip.",
            "Measure the flour and sugar carefully before you mix them.",
            "When the timer rings, take the bread out of the oven and let it cool on the rack.",
            "Before the students go home, check that every stove is off and that the floor has been swept.",
        ],
    },
    "interview": {
        "topic": "volunteering and community",
        "scenario": (
            "You have agreed to take part in a research study about volunteering and community. You will have a "
            "short online interview with a researcher. The researcher will ask you some questions."
        ),
        "voice": "M-US",
        "questions": [
            {
                "kind": "event",
                "q": (
                    "Thanks for making time for this interview. First, I'd like to hear about your own "
                    "experience. Please tell me about a time when you helped someone in your community or took "
                    "part in a volunteer activity. What did you do, and how did you feel afterward?"
                ),
                "model": (
                    "Last spring, I took part in a clean-up day along the river near my home. A local group "
                    "organized it, and about thirty people came. We spent the morning picking up plastic "
                    "bottles and old bags, and my job was to sort what could be recycled. It was harder than I "
                    "expected, because it was hot and my back hurt after two hours. But afterward I felt proud. "
                    "When I walked along the river the next week, the path looked completely different, and I "
                    "knew I had helped a little. I also met two neighbors that I had never spoken to before, "
                    "and we still greet each other."
                ),
            },
            {
                "kind": "life",
                "q": (
                    "Some people like to volunteer as part of a large, organized group, while others prefer to "
                    "help in small, informal ways, such as assisting a neighbor. Which do you prefer, and why?"
                ),
                "model": (
                    "I prefer to help in small, informal ways. The main reason is my schedule. I study during "
                    "the day and work some evenings, so I cannot promise to be somewhere every Saturday "
                    "morning. But I can carry shopping for the older woman who lives next door, or help my "
                    "friend's younger brother with his math homework when I have a free hour. I also like that "
                    "I can see the result immediately and that I know the person I am helping. Large "
                    "organizations do important work, of course, and maybe I will join one when my hours are "
                    "more regular. For now, small things suit me better."
                ),
            },
            {
                "kind": "opinion",
                "q": (
                    "Let's turn to your opinion now. It is sometimes said that volunteering mainly benefits the "
                    "volunteer, for example because it looks good on a job application, rather than the "
                    "community. Do you agree? Why or why not?"
                ),
                "model": (
                    "I don't really agree. It is true that some people volunteer because they want something to "
                    "write on a job application, and we should not pretend otherwise. But the community still "
                    "benefits. If someone spends a Saturday serving meals, the people who eat those meals are "
                    "helped, whatever the reason was. In addition, people often start for selfish reasons and "
                    "continue for better ones. A friend of mine began tutoring children because her scholarship "
                    "required it, and two years later she is still doing it because she enjoys it. So in my "
                    "view, the motive matters much less than the work that actually gets done."
                ),
            },
            {
                "kind": "opinion",
                "q": (
                    "Here is my last question. In many towns, volunteers do jobs such as cleaning parks or "
                    "running the local library. Should work like this be left to volunteers, or should local "
                    "governments pay people to do it? Why?"
                ),
                "model": (
                    "I think it should be a mix of both. Basic services, like collecting trash and keeping "
                    "parks safe, are the government's job, and people already pay taxes for them. If a town "
                    "depends on volunteers for essential work, the richer neighborhoods, where people have more "
                    "free time, will end up cleaner than the poorer ones, and that is not fair. However, "
                    "volunteers can add something extra. For example, residents can plant flowers, paint a "
                    "wall, or organize a street party, and these activities also help neighbors get to know "
                    "each other. So the town should guarantee the basics and then support volunteers with tools "
                    "and small grants instead of replacing them."
                ),
            },
        ],
    },
}

FORM = {
    "number": 9,
    "theme": "The weekend and the rewiring brain; plant defenses, prices ending in 99, black holes, the ship of "
             "Theseus",
    "reading": {"router": READING_ROUTER, "lower": READING_LOWER, "upper": READING_UPPER},
    "listening": {"router": LISTENING_ROUTER, "lower": LISTENING_LOWER, "upper": LISTENING_UPPER},
    "writing": WRITING,
    "speaking": SPEAKING,
}
