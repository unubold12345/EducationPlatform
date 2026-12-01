"""TOEFL iBT practice test 06. Structure copied from form01.py; content plan: AUTHORING.md, section 5, "Form 06"."""

from common import build, lcr, q

# ===============================================================================================================
# READING
# ===============================================================================================================
READING_ROUTER = [
    {
        "type": "complete_words",
        "subject": "Oceanography",
        "text": (
            "Tides are the regular rise and fall of the sea along a coast. "
            "The Moon's gra[vity] pulls oc[ean] water tow[ard] it, a[nd] the wa[ter] rises in[to] a bulge. "
            "A sec[ond] bulge fo[rms] on t[he] opposite si[de] of Earth. "
            "As Earth turns, most coasts pass through both bulges, so they have two high tides and two low tides "
            "each day. "
            "The Sun also plays a part, and tides are strongest when the Sun, Earth, and Moon form a line."
        ),
    },
    {
        "type": "complete_words",
        "subject": "Business",
        "text": (
            "Advertising is any paid message that a company uses to tell the public about its products or "
            "services. "
            "Companies pl[ace] advertisements o[n] television, i[n] newspapers, a[nd] on webs[ites] to re[ach] as "
            "ma[ny] people a[s] possible. "
            "A succe[ssful] advertisement cat[ches] attention and persuades consumers to choose one brand over "
            "another. "
            "Because advertising costs money, businesses study their customers carefully before deciding where "
            "and when a message should appear."
        ),
    },
    {
        "type": "daily_life",
        "format": "notice",
        "heading": "Read a sign.",
        "text": """
ELEVATOR MAINTENANCE

The passenger elevator in Juniper Court will be out of service on Thursday, October 15, from 8:00 a.m. to 2:00 p.m. for its yearly safety inspection. During these hours, please use the stairs at either end of the hallway. Residents who cannot manage the stairs may call the front desk, and a staff member will take them up or down in the service elevator. Furniture deliveries must be booked for another day.

Building Management
""".strip(),
        "questions": [
            q("What is the purpose of the sign?",
              "To ask residents to report any problems with the elevator",
              "To announce that the stairs will be closed for an inspection",
              "To tell residents when an elevator will be unavailable",
              "To explain how to book the service elevator for a delivery",
              "C", "purpose",
              "The sign says the passenger elevator 'will be out of service' on one day from 8:00 a.m. to "
              "2:00 p.m. The stairs stay open, and deliveries 'must be booked for another day'."),
            q("A resident who uses a wheelchair has to leave her fourth-floor apartment at 10:00 a.m. on "
              "Thursday. According to the sign, what should she do?",
              "Take the stairs at the end of the hallway",
              "Book the service elevator for another day",
              "Wait for the inspection to finish at 2:00 p.m.",
              "Phone the front desk and ask for help",
              "D", "inference",
              "10:00 a.m. is inside the inspection hours. 'Residents who cannot manage the stairs may call "
              "the front desk, and a staff member will take them up or down in the service elevator.' "
              "Booking another day is for furniture deliveries only."),
        ],
    },
    {
        "type": "daily_life",
        "format": "email",
        "heading": "Read an email.",
        "text": """
To: Bashir Karimi
From: Ingrid Solberg, Marlow Garden Center
Subject: Interview for weekend sales assistant

Dear Mr. Karimi,

Thank you for applying for the position of weekend sales assistant. We were impressed by your experience at a flower shop and would like to invite you to an interview on Wednesday, May 6, at 3:30 p.m. Please arrive ten minutes early to complete a short form. The interview will take place in the office behind the greenhouse and should last about thirty minutes.

Please bring a photo ID and the names of two people who can describe your work. You do not need to print your application again.

If this time does not suit you, please call me at 555-0136 by Monday, and we will find another one. Visitors can park for free in the lot on Quarry Road.

Best regards,
Ingrid Solberg
Hiring Manager
""".strip(),
        "questions": [
            q("Why did Ms. Solberg write to Mr. Karimi?",
              "To tell him that he has been chosen for a position",
              "To ask him to send his application a second time",
              "To arrange a meeting about a job he applied for",
              "To let him know that his interview has been moved",
              "C", "purpose",
              "She thanks him for applying and would 'like to invite you to an interview'. No job has been "
              "offered yet, and he does 'not need to print your application again'."),
            q("By what time should Mr. Karimi be at the garden center on May 6?",
              "3:20 p.m.",
              "3:30 p.m.",
              "3:40 p.m.",
              "4:00 p.m.",
              "A", "detail",
              "The interview is 'at 3:30 p.m.', and he is asked to 'arrive ten minutes early to complete a "
              "short form': 3:20 p.m. Four o'clock is about when the thirty-minute interview ends."),
            q("What can be inferred from the email?",
              "The interview will be held inside the greenhouse.",
              "Mr. Karimi has to call by Monday to keep his interview.",
              "Visitors have to pay to park on Quarry Road.",
              "Ms. Solberg already has Mr. Karimi's application.",
              "D", "inference",
              "'You do not need to print your application again', so she has it. The interview is in 'the "
              "office behind the greenhouse', he calls only 'if this time does not suit you', and parking is "
              "'free'."),
        ],
    },
    {
        "type": "daily_life",
        "format": "text_messages",
        "heading": "Read a chain of text messages.",
        "text": """
Noor (8:05 a.m.): Hi Stefan! Do you still have your graphing calculator? Mine stopped working last night, and my statistics exam is at 1:00 today.
Stefan (8:09 a.m.): I do, and I don't need it today. I'll be in the chemistry lab until noon, though.
Noor (8:10 a.m.): No problem. I can come by the lab at 11:30. Does it need new batteries?
Stefan (8:12 a.m.): I changed them last week. Just bring it back by Thursday evening. I have a quiz on Friday.
""".strip(),
        "questions": [
            q("What does Stefan mean when he writes, \"I'll be in the chemistry lab until noon, though\"?",
              "He needs his calculator for the lab work this morning.",
              "Noor will have to come to him to get the calculator.",
              "He would rather lend the calculator after Noor's exam.",
              "Noor should wait and borrow the calculator on Thursday.",
              "B", "inference",
              "He has just agreed to lend it ('I don't need it today'), so 'though' adds a difficulty: he "
              "cannot bring it to her. Noor understands: 'I can come by the lab at 11:30.'"),
            q("What can be inferred about Stefan?",
              "He is taking the same statistics exam as Noor.",
              "He expects to use his calculator on Friday.",
              "He will leave the chemistry lab at 11:30.",
              "He thinks the calculator needs new batteries.",
              "B", "inference",
              "'Just bring it back by Thursday evening. I have a quiz on Friday.' He does not need it today, "
              "he is in the lab 'until noon', and he changed the batteries 'last week'."),
        ],
    },
    {
        "type": "daily_life",
        "format": "instructions",
        "heading": "Read an instruction card.",
        "text": """
SUNHEARTH 5-CUP RICE COOKER
Quick Start Card

1. Measure the rice with the cup provided. Rinse it under cold water until the water runs clear.
2. Put the rice in the inner pot. Add water up to the line that matches the number of cups (line 2 for two cups).
3. Dry the outside of the pot, place it in the cooker, and close the lid until it clicks.
4. Press COOK. The orange light turns on.
5. When the rice is ready, the cooker switches to KEEP WARM and the green light turns on. Wait ten minutes before opening the lid.

Important:
- Never use metal spoons. They scratch the pot.
- Do not leave rice on KEEP WARM for more than twelve hours.
- Unplug the cooker before cleaning it.
""".strip(),
        "questions": [
            q("A user wants to cook three cups of rice. According to the card, how much water should go into "
              "the pot?",
              "Three cups, measured with the cup provided",
              "Enough for the water in the pot to run clear",
              "Two cups of water for every cup of rice",
              "Enough to reach line 3 inside the pot",
              "D", "inference",
              "Step 2: 'Add water up to the line that matches the number of cups (line 2 for two cups)', so "
              "line 3 for three cups. The cup provided measures the rice, and clear water (step 1) is about "
              "rinsing."),
            q("What is the last thing a user does before pressing COOK?",
              "Closes the lid until it clicks",
              "Rinses the rice in cold water",
              "Waits for the orange light",
              "Switches to KEEP WARM",
              "A", "detail",
              "Step 3 ends 'close the lid until it clicks', and step 4 is 'Press COOK'. Rinsing is step 1, "
              "and the orange light comes on only after COOK is pressed."),
            q("Which of the following is NOT an instruction on the card?",
              "Rinsing the rice before it is cooked",
              "Opening the lid as soon as the rice is ready",
              "Keeping metal spoons away from the pot",
              "Disconnecting the cooker before cleaning it",
              "B", "negative",
              "Step 5 says the opposite: 'Wait ten minutes before opening the lid.' Rinsing (step 1), 'Never "
              "use metal spoons' and 'Unplug the cooker before cleaning it' are all on the card."),
        ],
    },
    {
        "type": "academic",
        "subject": "Linguistics",
        "title": "Two Languages in One Mind",
        "paragraphs": [
            "For a long time, many people assumed that bilingual speakers kept their two languages in separate "
            "mental boxes and simply opened one at a time. Recent research has shown that this picture is wrong. "
            "When bilinguals hear or read a word in one language, related words in their other language become "
            "active as well, even if that language is not being used.",
            "This means that a bilingual brain is constantly managing competition. To speak in one language, it "
            "must select the right words and hold back those from the other. Some researchers believe that this "
            "daily practice strengthens general mental skills, such as focusing attention and switching between "
            "tasks. In several experiments, bilingual children and adults performed slightly better than "
            "monolinguals on tasks that required ignoring distracting information.",
            "The evidence is not conclusive, however. Other studies, including some with very large groups of "
            "participants, have found no such advantage, and the debate continues. Managing two languages also "
            "has small costs. Bilinguals usually know fewer words in each language than people who speak only "
            "that language, and they more often feel that a word is \"on the tip of the tongue.\" Most "
            "researchers agree that these costs are minor compared with the benefit of being able to communicate "
            "in two languages.",
        ],
        "questions": [
            q("According to the passage, what happens when bilinguals read a word in one of their languages?",
              "They silently translate it into their other language.",
              "Their other language stays inactive until it is used.",
              "Connected words in their other language are activated too.",
              "They recognize it more slowly than monolingual readers do.",
              "C", "factual",
              "Paragraph 1: 'related words in their other language become active as well, even if that "
              "language is not being used'. The 'separate mental boxes' picture 'is wrong'."),
            q("The word \"conclusive\" in the passage is closest in meaning to",
              "definitive",
              "consistent",
              "available",
              "favorable",
              "A", "vocabulary",
              "Conclusive evidence settles a question. The evidence here does not settle it, because 'the "
              "debate continues'."),
            q("How does the third paragraph relate to the second paragraph?",
              "It questions a claim made there and adds some drawbacks.",
              "It reports further experiments that confirm the same advantage.",
              "It explains why the brain must hold back one language.",
              "It returns to the older view that languages are kept apart.",
              "A", "paragraph_relationship",
              "Paragraph 2 reports a possible advantage in mental skills. Paragraph 3 begins 'The evidence "
              "is not conclusive, however', cites studies that 'found no such advantage', and adds 'small "
              "costs'."),
            q("What can be inferred about the studies with very large groups of participants?",
              "They found that the costs of bilingualism outweigh its benefits.",
              "They weaken the claim that bilingualism sharpens mental skills.",
              "They showed that bilinguals know more words than monolinguals.",
              "They confirmed that the two languages are stored separately.",
              "B", "inference",
              "These studies 'found no such advantage', which is why the evidence for stronger mental skills "
              "is 'not conclusive'. The costs are called 'minor', and bilinguals 'know fewer words in each "
              "language'."),
            q("Why does the author mention the feeling that a word is \"on the tip of the tongue\"?",
              "To describe a task used in experiments on attention",
              "To give an example of a small cost of using two languages",
              "To suggest that bilinguals slowly lose their first language",
              "To argue that a second language is not worth the effort",
              "B", "purpose",
              "The sentence follows 'Managing two languages also has small costs' and gives two examples of "
              "those costs. The author ends by calling the costs 'minor compared with the benefit'."),
        ],
    },
]

READING_LOWER = [
    {
        "type": "complete_words",
        "subject": "Biology",
        "text": (
            "Bird migration is the regular journey that many birds make each year between a summer home and a "
            "winter home. "
            "Before win[ter] comes, th[ey] fly t[o] warmer ar[eas] where fo[od] is ea[sy] to fi[nd]. "
            "In spr[ing], they ret[urn] home t[o] build nests and raise their young. "
            "Some birds travel thousands of kilometers and use the Sun, the stars, and Earth's magnetic field to "
            "find their way."
        ),
    },
    {
        "type": "daily_life",
        "format": "receipt",
        "heading": "Read a receipt.",
        "text": """
BLUEBELL DRY CLEANERS
27 Larkspur Lane

Receipt No. 3381
Customer: P. Moreno
Date in: Monday, June 8

1 winter coat ........ $14.00
2 shirts ........ $6.00
1 dress ........ $9.00
Total paid: $29.00

Ready for pickup: Thursday, June 11, after 4:00 p.m.

Please bring this receipt when you collect your clothes. Items not collected within 30 days will be given to charity.
""".strip(),
        "questions": [
            q("When can the customer collect the clothes?",
              "On Monday, June 8",
              "Before 4:00 p.m. on Thursday",
              "After 4:00 p.m. on Thursday",
              "At 4:00 p.m. on Monday",
              "C", "detail",
              "'Ready for pickup: Thursday, June 11, after 4:00 p.m.' Monday, June 8, is the day the clothes "
              "were brought in."),
            q("What happens to clothes that are left at the shop for more than 30 days?",
              "The customer pays $29.00 again.",
              "They are given to charity.",
              "They are sent to Larkspur Lane.",
              "They are cleaned a second time.",
              "B", "detail",
              "'Items not collected within 30 days will be given to charity.' The $29.00 is the total "
              "already paid, and Larkspur Lane is the shop's own address."),
        ],
    },
    {
        "type": "daily_life",
        "format": "webpage",
        "heading": "Read a web page.",
        "text": """
STONEBRIDGE COMMUNITY CENTER
Evening Language Classes - Fall Term

Learn a new language with friendly teachers! Classes meet once a week for ten weeks, starting the week of September 14.

Spanish for Beginners: Mondays, 6:00-7:30 p.m.
French for Beginners: Tuesdays, 6:00-7:30 p.m.
Japanese for Beginners: Wednesdays, 7:00-8:30 p.m.
Spanish Conversation (Level 2): Thursdays, 6:00-7:30 p.m.

Cost: $80 for each ten-week class. The price includes the textbook. Students and people over 65 pay $60.

Each class has room for 12 people. Sign up online or at the front desk by September 7. Not sure about your level? Come to our free open evening on September 2 at 6:00 p.m. and talk to the teachers.
""".strip(),
        "questions": [
            q("Which class finishes latest in the evening?",
              "Spanish for Beginners",
              "French for Beginners",
              "Japanese for Beginners",
              "Spanish Conversation",
              "C", "detail",
              "Japanese runs from 7:00 to 8:30 p.m.; the other three classes end at 7:30 p.m."),
            q("How much does a university student pay for one class?",
              "$12",
              "$65",
              "$80",
              "$60",
              "D", "detail",
              "'Students and people over 65 pay $60.' The full price is $80; 65 is an age and 12 is the "
              "class size."),
            q("Why would someone go to the open evening on September 2?",
              "To find out which class fits their level",
              "To pay for a class before the deadline",
              "To pick up the textbook for a class",
              "To take the first lesson of the term",
              "A", "inference",
              "'Not sure about your level? Come to our free open evening ... and talk to the teachers.' The "
              "deadline for signing up is September 7, and classes start the week of September 14."),
        ],
    },
]

READING_UPPER = [
    {
        "type": "complete_words",
        "subject": "Anthropology",
        "text": (
            "Cultural diffusion is the process by which ideas, customs, and technologies spread from one society "
            "to another. "
            "It of[ten] occurs thr[ough] trade, migr[ation], and conq[uest], which br[ing] different gro[ups] "
            "into con[tact]. "
            "The nume[rals] we u[se] today, f[or] example, were developed in India and reached Europe through "
            "the Arab world. "
            "Societies rarely copy what they borrow exactly; instead, they adapt new ideas to fit their own "
            "needs and traditions."
        ),
    },
    {
        "type": "academic",
        "subject": "Engineering",
        "title": "Learning from Nature's Designs",
        "paragraphs": [
            "Engineers facing a stubborn problem sometimes look for an answer in the natural world. This "
            "approach is known as biomimicry. Over millions of years, evolution has in effect tested countless "
            "designs and discarded most of them, so those that persist tend to do a great deal with very "
            "little. Rather than starting from nothing, a designer can study how a plant or animal has already "
            "solved a comparable problem.",
            "The best-known example is Velcro. In the 1940s, the Swiss engineer George de Mestral noticed that "
            "seeds clung to his dog's fur. Under a microscope, he saw that each seed was covered with tiny "
            "hooks, and he copied the idea in a new fastener. Decades later, engineers in Japan faced a "
            "different nuisance: a high-speed train that produced a loud boom whenever it left a tunnel. They "
            "reshaped its nose to resemble the beak of a kingfisher, a bird that dives into water with barely "
            "a splash. The redesigned train was not only quieter but also consumed less electricity.",
            "Biomimicry is not a shortcut, however. Nature builds with materials that factories cannot easily "
            "reproduce; spider silk is remarkably strong for its weight, yet producing it in large quantities "
            "has proved elusive. Moreover, living things are shaped by the need to survive and reproduce, not "
            "to serve human purposes, so a natural design usually has to be adapted rather than copied.",
        ],
        "questions": [
            q("What is the passage mainly about?",
              "The promise and the limits of borrowing designs from nature",
              "The reasons natural materials outperform factory-made ones",
              "The way two inventions were copied from the features of animals",
              "The process by which evolution discards inefficient designs",
              "A", "main_idea",
              "Paragraphs 1 and 2 present biomimicry and two successes; paragraph 3 begins 'Biomimicry is "
              "not a shortcut, however' and gives its limits. Evolution's testing is only the reason given "
              "in paragraph 1."),
            q("According to the first paragraph, why are nature's designs worth an engineer's attention?",
              "They can be put to use without being changed.",
              "They were developed with human uses in mind.",
              "They rely on materials that are cheap to produce.",
              "Wasteful designs have mostly been weeded out over time.",
              "D", "factual",
              "'Evolution has in effect tested countless designs and discarded most of them, so those that "
              "persist tend to do a great deal with very little.' Nothing in the paragraph says that the "
              "designs can be used unchanged, were made for human use, or are cheap to produce."),
            q("The word \"elusive\" in the passage is closest in meaning to",
              "hard to achieve",
              "costly to fund",
              "slow to improve",
              "risky to attempt",
              "A", "vocabulary",
              "Something elusive is difficult to reach or achieve: factories 'cannot easily reproduce' the "
              "material, so making it in quantity has not yet been managed. Cost, speed and risk are not "
              "mentioned."),
            q("What can be inferred about the redesigned train?",
              "Its new nose was designed mainly to save electricity.",
              "It was the first product to be copied from a living thing.",
              "Fixing its noise problem also brought a second benefit.",
              "It no longer makes any sound when it leaves a tunnel.",
              "C", "inference",
              "The 'nuisance' the engineers faced was the 'loud boom'; the new train 'was not only quieter "
              "but also consumed less electricity'. It is 'quieter', not silent, and Velcro came 'decades' "
              "earlier."),
            q("Why does the author point out that living things are shaped by \"the need to survive and "
              "reproduce\"?",
              "To show why evolution produces such efficient designs",
              "To explain why a natural design seldom suits a human task as it is",
              "To suggest that engineers should protect the species they study",
              "To argue that spider silk will never be made in a factory",
              "B", "purpose",
              "The clause leads to its consequence: 'so a natural design usually has to be adapted rather "
              "than copied'. Efficiency is explained in paragraph 1, by evolution's testing."),
        ],
    },
]

# ===============================================================================================================
# LISTENING
# ===============================================================================================================
LISTENING_ROUTER = [
    lcr("F-UK", "Where should I leave these lab reports?",
        "Just put them on the desk by the door.",
        "I left the lab at about four o'clock.",
        "Yes, I've finished writing all of mine.",
        "They're due by the end of the week.",
        "A", "'Where' needs a place. 'They're due by the end of the week' answers when, and 'Yes, I've "
             "finished' answers a yes/no question; 'I left the lab' only repeats 'leave' and 'lab'."),
    lcr("M-US", "Could you keep an eye on my bag while I get a coffee?",
        "Sure, I'm not going anywhere.",
        "Thanks, a small one with milk, please.",
        "No, I didn't see who took your bag.",
        "My eyes are fine, thanks.",
        "A", "'Keep an eye on' means watch. The key agrees to the request. 'A small one with milk' "
             "answers an offer of coffee that was not made, 'I didn't see who took your bag' is about a bag "
             "already gone, and 'My eyes are fine' takes 'eye' literally."),
    lcr("F-AU", "I can't believe it's already the end of term.",
        "It ends on the twelfth of December.",
        "No, I don't believe him either.",
        "I know. Time has flown by.",
        "Then sign up before it starts.",
        "C", "The speaker is surprised at how fast time has passed, and the key agrees. Giving the date "
             "answers 'When does it end?', 'sign up before it starts' is about a term that has not begun, "
             "and 'believe him' only repeats a word."),
    lcr("M-UK", "Do you want me to print a copy for you as well?",
        "Sure, I'll print one for you right away.",
        "The printer is on the second floor.",
        "Yes, I feel very well today.",
        "That'd be great, if it's no trouble.",
        "D", "An offer is accepted politely in the key. 'I'll print one for you' is what the person "
             "offering would say, 'on the second floor' answers where, and 'I feel very well' misuses "
             "'well'."),
    lcr("F-US", "How about asking the tutor to explain it again?",
        "It's about the French Revolution.",
        "Sure, I can explain it to her again.",
        "I doubt she has time before Friday.",
        "Because she was away last week.",
        "C", "'How about ...?' is a suggestion. The key responds to it indirectly, with a reason it may "
             "not work. 'I can explain it to her' swaps who explains to whom, 'Because ...' answers why, and "
             "'It's about' answers a question about the topic."),
    lcr("M-AU", "How much longer do you need the microscope?",
        "I need it for my biology project.",
        "About thirty centimeters, I think.",
        "I've had it since nine this morning.",
        "Give me five more minutes.",
        "D", "'How much longer' asks about the time still needed. 'For my biology project' says why, "
             "'since nine' says how long so far, and 'thirty centimeters' is a length."),
    lcr("F-UK", "Didn't you say the seminar was canceled?",
        "Yes, I'd like to say a few words.",
        "No, I haven't signed up for it yet.",
        "Yes, I'll cancel it if you want.",
        "That was last week's, not today's.",
        "D", "The key corrects the misunderstanding: a different seminar was canceled. 'I haven't signed "
             "up' answers a question about joining, 'I'll cancel it' is about a future action of the wrong "
             "person, and 'say a few words' only repeats 'say'."),
    lcr("M-US", "The Wi-Fi in this building keeps cutting out.",
        "I cut the picture out of a magazine.",
        "Try sitting nearer the window.",
        "The password is on the bulletin board.",
        "Yes, it's been much faster lately.",
        "B", "A complaint about a weak connection is answered with a practical tip. The password answers "
             "'How do I log in?', 'much faster lately' agrees with the opposite of what was said, and 'cut "
             "the picture out' takes 'cutting out' literally."),
    lcr("F-AU", "Are you taking the morning section or the afternoon one?",
        "Yes, I'm taking it this semester.",
        "I took the afternoon one last year.",
        "Whichever one still has space.",
        "It's the section on essay writing.",
        "C", "An either/or question cannot be answered with 'yes'. The key answers it indirectly: the "
             "choice depends on which has room. 'Last year' is the wrong time, and 'on essay writing' "
             "answers 'Which section is it?'"),
    lcr("M-UK", "You haven't heard back from the housing office, have you?",
        "Yes, I heard the office was quite noisy.",
        "Not a word. I'll call them tomorrow.",
        "They're open until five on weekdays.",
        "It's the one behind the gym, I think.",
        "B", "'Not a word' means there has been no reply at all. The opening hours and 'behind the gym' "
             "answer when and where, not whether a reply has come; 'heard the office was quite noisy' uses 'heard' "
             "with another meaning."),
    lcr("F-US", "Who do I talk to about joining the debate team?",
        "Every Thursday at four, in Room 9.",
        "We talked about it for hours last night.",
        "I joined at the start of my first year.",
        "Try the captain. She's in my class.",
        "D", "'Who' needs a person. 'Every Thursday at four' answers when and where, and 'I joined ...' "
             "answers 'When did you join?'"),
    lcr("M-AU", "I'm afraid I've bitten off more than I can chew with this project.",
        "You should eat more slowly.",
        "Yes, it does sound like a small project.",
        "I'm glad it turned out to be so easy.",
        "Could you share the work with someone?",
        "D", "'To bite off more than you can chew' is to take on too much. The key offers a way to "
             "reduce the load. 'A small project' and 'so easy' take the remark to mean the opposite, and "
             "'eat more slowly' takes the idiom literally."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation in a campus bookstore.",
        "voices": {"Woman": "F-AU", "Man": "M-US"},
        "script": [
            ("Woman", "Hi. I'd like to sell back these two textbooks from last semester."),
            ("Man", "Sure. Let me scan them. OK, the biology one is still on next year's reading list, so I can "
                    "give you forty dollars for it."),
            ("Woman", "That's better than I expected. And the economics book?"),
            ("Man", "I'm afraid there's a new edition coming out, so we're not buying that one anymore."),
            ("Woman", "Oh. So it's worth nothing?"),
            ("Man", "Not to us. But you could put a notice on the student board upstairs. Some professors still "
                    "let students use the old edition."),
            ("Woman", "Good idea. I'll take the forty dollars and try that."),
        ],
        "questions": [
            q("Why does the man mention next year's reading list?",
              "To show that a new edition is about to come out",
              "To explain why the store will pay for the biology book",
              "To suggest which professors accept the old edition",
              "To recommend a book that the woman ought to buy",
              "B", "function",
              "'The biology one is still on next year's reading list, so I can give you forty dollars for "
              "it.' The new edition and the professors concern the economics book."),
            q("What will the woman probably do with the economics book?",
              "Leave it at the store for forty dollars",
              "Keep it until the new edition arrives",
              "Show it to one of her professors",
              "Offer it to other students herself",
              "D", "prediction",
              "The man suggests 'a notice on the student board', and she answers, 'Good idea. I'll take the "
              "forty dollars and try that.' The forty dollars is for the biology book."),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation between two friends.",
        "voices": {"Man": "M-UK", "Woman": "F-US"},
        "script": [
            ("Man", "So, Pilar's birthday is next Saturday. Are we still doing the surprise party?"),
            ("Woman", "Definitely. I've booked the back room at the pizza place for seven."),
            ("Man", "Great. How do we get her there without her guessing?"),
            ("Woman", "I told her that the two of us are going to see a film, and that we'd eat first."),
            ("Man", "Clever. What about the cake?"),
            ("Woman", "That's the problem. The bakery I wanted is closed that day."),
            ("Man", "My cousin makes amazing chocolate cakes. I could ask her tonight."),
            ("Woman", "Would you? Then all that's left is telling everyone to arrive by six thirty."),
        ],
        "questions": [
            q("What does Pilar expect to do next Saturday?",
              "Go to a party in the back room of a pizza place",
              "Meet a group of friends at six thirty",
              "Have a meal with the woman and then see a film",
              "Pick up a chocolate cake from the man's cousin",
              "C", "inference",
              "'I told her that the two of us are going to see a film, and that we'd eat first.' The party "
              "is a surprise, so Pilar knows nothing about the room, the guests or the cake."),
            q("Why does the woman want everyone to arrive by six thirty?",
              "The back room is booked only until seven.",
              "The guests should be there before Pilar is.",
              "The film she chose begins at seven.",
              "The cake has to be collected on the way.",
              "B", "inference",
              "For a surprise party the guests must already be in the room when Pilar arrives, and the room "
              "is booked 'for seven', so six thirty gives them time to be there first. Nothing is said about "
              "when the booking ends, the film is only the story told to Pilar, and the man will ask his "
              "cousin about the cake that night."),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation between a student and a librarian.",
        "voices": {"Man": "M-AU", "Woman": "F-UK"},
        "script": [
            ("Man", "Excuse me. I found a journal article online last night, but the website asked me to pay "
                    "thirty dollars to read it."),
            ("Woman", "Were you at home when you tried?"),
            ("Man", "Yes, on my own laptop."),
            ("Woman", "That explains it. Off campus, the publisher doesn't know you're one of our students. You "
                      "need to start from the library's website and sign in with your student number first."),
            ("Man", "And then it's free?"),
            ("Woman", "If we subscribe to that journal, yes. If we don't, fill in a request form, and we'll get "
                      "you a copy from another library in a few days."),
            ("Man", "Great. I'll try signing in tonight."),
        ],
        "questions": [
            q("Why was the man asked to pay for the article?",
              "He had already read too many free articles.",
              "The publisher could not tell he was a student.",
              "The request form had not been filled in yet.",
              "His student number was no longer valid.",
              "B", "detail",
              "'Off campus, the publisher doesn't know you're one of our students.' No limit on free "
              "articles is mentioned, and the request form is for later, if the library does not subscribe."),
            q("What can be inferred about the article the man wants?",
              "The librarian is not sure the library subscribes to it.",
              "It will cost him thirty dollars even on campus.",
              "It can be read only on the library's own computers.",
              "Another library has already sent a copy of it.",
              "A", "inference",
              "She answers 'And then it's free?' with two cases: 'If we subscribe to that journal, yes. If "
              "we don't, fill in a request form', so she does not know which one applies."),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation in an outdoor clothing shop.",
        "voices": {"Woman": "F-US", "Man": "M-UK"},
        "script": [
            ("Woman", "Can I help you find something?"),
            ("Man", "Yes, I need a rain jacket. I'm going hiking in the mountains next month."),
            ("Woman", "OK. This blue one is our lightest. It folds up small, so it's easy to carry."),
            ("Man", "Would it keep me dry all day?"),
            ("Woman", "In a light shower, yes. In heavy rain, I'd choose this green one. It's fully waterproof, "
                      "but it's heavier and costs thirty dollars more."),
            ("Man", "Hmm. The weather up there changes quickly. I'd rather carry a bit more than get soaked."),
            ("Woman", "Good thinking. Would you like to try a medium?"),
            ("Man", "Yes, please."),
        ],
        "questions": [
            q("What does the woman suggest about the blue jacket?",
              "It is not the best choice for a day of heavy rain.",
              "It costs thirty dollars more than the green one.",
              "It is too heavy to carry on a mountain hike.",
              "It is sold in one size only, a medium.",
              "A", "inference",
              "Asked whether it would keep him dry all day, she says, 'In a light shower, yes. In heavy "
              "rain, I'd choose this green one.' The green jacket is the heavier one that costs more."),
            q("What does the man imply when he says, \"I'd rather carry a bit more than get soaked\"?",
              "He would like to take both jackets with him.",
              "The blue jacket costs more than he wants to pay.",
              "He expects only light showers in the mountains.",
              "The green jacket's extra weight is worth it.",
              "D", "inference",
              "The green jacket is heavier ('carry a bit more') but fully waterproof (he will not 'get "
              "soaked'), so he accepts the weight. He has just said the weather 'changes quickly'."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement at a university.",
        "voice": "F-AU",
        "script": (
            "Good morning, everyone. Just a reminder that the student union is holding its blood-donation drive "
            "this Wednesday, from ten until four, in the main hall of the sports center. The whole visit takes "
            "about forty-five minutes, although giving blood itself takes only ten. You'll need to bring your "
            "student card, and please book a time on the union's website so that nobody has to wait in line. "
            "Afterward, there'll be free juice and sandwiches for everyone who takes part. Thanks, and we hope "
            "to see you there."
        ),
        "questions": [
            q("What is the main purpose of the announcement?",
              "To thank the students who gave blood on Wednesday",
              "To report a change in the sports center's hours",
              "To encourage students to take part in an event",
              "To ask for volunteers to hand out sandwiches",
              "C", "purpose",
              "It is 'a reminder' about Wednesday's blood-donation drive and ends 'we hope to see you "
              "there'. The drive has not happened yet, and the sandwiches are for those who take part."),
            q("A student books a time at ten o'clock. About when will the student's visit be over?",
              "At 10:45",
              "At 10:10",
              "At 10:30",
              "At 4:00",
              "A", "inference",
              "'The whole visit takes about forty-five minutes, although giving blood itself takes only "
              "ten.' Ten past ten would be the donation alone; four o'clock is when the drive ends."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement in a classroom.",
        "voice": "M-US",
        "script": (
            "Before you go, a word about Thursday's quiz. Several of you have told me that there are too many "
            "formulas to memorize in chapter six, and, well, I agree. So I've decided to make the quiz "
            "open-book. You may use your textbook and your own handwritten notes, but no phones or laptops. "
            "Don't relax too much, though. An open-book quiz means I can ask harder questions, and you'll have "
            "only twenty minutes, so you won't have time to look everything up. Know where things are in the "
            "chapter before you come."
        ),
        "questions": [
            q("Why has the professor changed the quiz?",
              "Students asked for more than twenty minutes.",
              "He accepts that chapter six has too much to memorize.",
              "Too many students were using phones and laptops.",
              "He would like to ask easier questions this time.",
              "B", "detail",
              "'Several of you have told me that there are too many formulas to memorize in chapter six, "
              "and, well, I agree. So I've decided to make the quiz open-book.'"),
            q("What does the professor imply about the open-book quiz?",
              "It will be easier than a closed-book quiz.",
              "Students still need to study the chapter first.",
              "Students may pass their notes to one another.",
              "It will last longer than the usual twenty minutes.",
              "B", "inference",
              "'Don't relax too much ... you won't have time to look everything up. Know where things are in "
              "the chapter before you come.' He also says he 'can ask harder questions'."),
        ],
    },
    {
        "type": "talk",
        "subject": "History",
        "voice": "F-UK",
        "script": (
            "Today's story starts with a vegetable. I want to argue that the potato, yes, the ordinary potato, "
            "changed the history of Europe. Potatoes come from the Andes mountains of South America, where "
            "people had grown them for thousands of years. Spanish ships carried them to Europe in the fifteen "
            "hundreds. And at first? Almost nobody wanted them. They looked strange, they grew underground, and "
            "they belong to the same plant family as some poisonous species, so people didn't trust them. For a "
            "long time, in many places, potatoes were mostly fed to animals. So what changed people's minds? "
            "Hunger, mainly. A field of potatoes can feed far more people than the same field planted with "
            "wheat. Potatoes also grow in poor soil and in cool, wet weather, which describes a lot of northern "
            "Europe. And here's a detail I like. In wartime, soldiers could easily carry off the grain stored "
            "in a farmer's barn, but potatoes left in the ground were much harder to take. By the seventeen "
            "hundreds, rulers such as Frederick the Great of Prussia were actually ordering farmers to plant "
            "them. The result was a better-fed population that grew quickly, and many historians think that "
            "this growth supplied the workers for Europe's new factories and cities. Not bad for a vegetable "
            "nobody wanted."
        ),
        "questions": [
            q("What is the talk mainly about?",
              "How a crop people once rejected changed European society",
              "How potato farming first developed in the Andes",
              "Why wheat grew badly in the north of Europe",
              "How rulers kept their armies fed in wartime",
              "A", "main_idea",
              "The professor wants 'to argue that the potato ... changed the history of Europe' and ends "
              "with its effect on population, factories and cities: 'Not bad for a vegetable nobody wanted.'"),
            q("According to the professor, what mainly led Europeans to accept the potato?",
              "Rulers proved that the plant was not poisonous.",
              "Spanish ships began to bring it in large amounts.",
              "Animals that were fed on it stayed healthy.",
              "People needed a crop that fed more of them.",
              "D", "detail",
              "'So what changed people's minds? Hunger, mainly. A field of potatoes can feed far more people "
              "than the same field planted with wheat.'"),
            q("Why does the professor mention soldiers?",
              "To explain how potatoes first spread across northern Europe",
              "To show why farmers stored their grain in barns",
              "To describe who was fed first when food ran short",
              "To give an advantage of a crop that stays in the ground",
              "D", "function",
              "Soldiers could carry off stored grain, 'but potatoes left in the ground were much harder to "
              "take'."),
            q("What does the professor mean when she says, \"Not bad for a vegetable nobody wanted\"?",
              "The potato achieved far more than its start suggested.",
              "Potatoes are still unpopular in parts of Europe.",
              "Historians have overstated the potato's importance.",
              "The potato turned out to be less useful than wheat.",
              "A", "inference",
              "She has just linked the potato to a growing population and 'Europe's new factories and "
              "cities', after saying that at first 'almost nobody wanted them'. The remark sums up that "
              "contrast with approval."),
        ],
    },
    {
        "type": "talk",
        "subject": "Chemistry",
        "voice": "M-AU",
        "script": (
            "Let's start with something you've all seen: ice cubes floating in a glass of water. It looks "
            "completely ordinary, right? But it's actually strange. With almost every other substance, the "
            "solid form is denser than the liquid, so the solid sinks. Drop a piece of solid wax into melted "
            "wax, and down it goes. So why is water different? It comes down to the shape of the water molecule "
            "and the way these molecules attract one another. In liquid water, the molecules are constantly "
            "moving, sliding past each other, and they can crowd fairly close together. But when water freezes, "
            "each molecule locks onto its neighbors in a fixed, open pattern, a bit like people holding hands "
            "at arm's length. That pattern has a lot of empty space in it. So the same amount of water takes up "
            "about nine percent more room as ice, which makes ice less dense than the water around it. Now, why "
            "should you care? Well, think about a lake in winter. Because ice floats, the lake freezes from the "
            "top down, and that layer of ice works like a blanket. The water underneath stays liquid, and fish "
            "survive until spring. If ice sank, lakes could freeze solid from the bottom up. Life in cold "
            "regions would look very different."
        ),
        "questions": [
            q("What is the main topic of the talk?",
              "Why water is less dense as a solid than as a liquid",
              "Why solid wax sinks more quickly than ice does",
              "How lakes in cold regions freeze solid in winter",
              "How fish keep warm under a layer of ice",
              "A", "main_idea",
              "The professor asks why ice floats and explains it by the open pattern of molecules in ice, "
              "then shows why it matters. Lakes do not freeze solid: that is what would happen 'if ice "
              "sank'."),
            q("Why does the professor mention wax?",
              "To give an example of a solid that floats on its liquid",
              "To explain what makes molecules attract one another",
              "To show how a typical substance behaves as a solid",
              "To compare the melting points of two materials",
              "C", "function",
              "Wax illustrates the normal case: 'the solid form is denser than the liquid, so the solid "
              "sinks'. Solid wax sinks ('down it goes'), the opposite of floating."),
            q("Why does the professor compare the molecules in ice to people holding hands at arm's length?",
              "To show that they keep sliding past one another",
              "To show that they crowd together as water cools",
              "To show that their links break when water freezes",
              "To show that they are joined but held apart",
              "D", "function",
              "'Each molecule locks onto its neighbors in a fixed, open pattern ... That pattern has a lot "
              "of empty space in it.' Sliding and crowding describe liquid water."),
            q("What does the professor imply would happen if ice were denser than liquid water?",
              "Fish in cold lakes might not survive the winter.",
              "Lakes would begin to freeze from the top down.",
              "Ice would take up more room than liquid water.",
              "A layer of ice would keep the water below liquid.",
              "A", "inference",
              "Fish survive because floating ice keeps the water below liquid. 'If ice sank, lakes could "
              "freeze solid from the bottom up.' The other three describe what happens now, because ice "
              "floats."),
        ],
    },
]

LISTENING_LOWER = [
    lcr("M-UK", "Has the new printer arrived at the office yet?",
        "I printed it early this morning.",
        "Yes, I arrive at nine.",
        "Not yet. It comes on Monday.",
        "It's a very small office.",
        "C", "The question asks whether something has come. 'Not yet' answers it and adds when it will. "
             "'I arrive at nine' is about the person replying, not the printer."),
    lcr("F-US", "Could you open the door for me, please?",
        "No, it's closed on Sundays.",
        "Of course. Here you go.",
        "I opened it yesterday morning.",
        "Yes, it's a big door.",
        "B", "A polite request is answered by agreeing to help. 'I opened it yesterday' is about the "
             "past."),
    lcr("M-AU", "Is it OK if my sister stays with us this weekend?",
        "She stayed for a week.",
        "Sure. She can use the sofa.",
        "No, I was at home on Sunday.",
        "Yes, my sister is a nurse.",
        "B", "One roommate asks the other for permission. 'Sure' gives it. 'She stayed for a week' is "
             "about the past, and 'my sister is a nurse' is about the wrong person."),
    lcr("F-UK", "Shall we share a taxi to the station after work?",
        "The station is near the river.",
        "Yes, I took a taxi yesterday.",
        "He drives a taxi at night.",
        "Sorry, I'm cycling home today.",
        "D", "The key turns the suggestion down politely and gives a reason. 'I took a taxi yesterday' is "
             "about the past, and 'near the river' answers where."),
    lcr("M-US", "It's raining. Did you bring an umbrella?",
        "No, I left it at home.",
        "Yes, I'll bring it tomorrow.",
        "It rained last week, too.",
        "I like sunny days best.",
        "A", "The question is about now. The key answers it; 'I'll bring it tomorrow' talks about "
             "tomorrow."),
    lcr("F-AU", "When does the film start?",
        "At the cinema.",
        "For two hours.",
        "At half past seven.",
        "With my roommate.",
        "C", "'When' needs a time. 'At the cinema' answers where and 'For two hours' how long."),
    lcr("M-UK", "This soup is delicious. Did you make it?",
        "Yes, I'd like some soup.",
        "No, I'm not hungry yet.",
        "Thanks. My dad taught me.",
        "It's on the kitchen table.",
        "C", "The key accepts the compliment and shows that the person replying did make the soup."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between two students.",
        "voices": {"Man": "M-US", "Woman": "F-AU"},
        "script": [
            ("Man", "Excuse me. Do you know where the lab building is? I have chemistry at ten."),
            ("Woman", "Sure. It's not far. Go straight down this path and turn left at the fountain."),
            ("Man", "Left at the fountain. OK."),
            ("Woman", "Then you'll see a tall white building with a blue door. That's it."),
            ("Man", "Thanks. Is it a long walk?"),
            ("Woman", "No, only about five minutes. I'm going to the library next to it. We can walk together."),
            ("Man", "Great. I'm new here, and I always get lost."),
            ("Woman", "Don't worry. The campus is small. You'll learn it fast."),
        ],
        "questions": [
            q("Where should the man turn left?",
              "At the library",
              "At the fountain",
              "At the blue door",
              "At the white building",
              "B", "detail",
              "'Go straight down this path and turn left at the fountain.'"),
            q("What will the speakers do next?",
              "Walk in the same direction together",
              "Look at a map of the campus",
              "Study chemistry in the library",
              "Wait for the man's chemistry teacher",
              "A", "prediction",
              "The woman is going to the library next to the lab building: 'We can walk together.'"),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement on a tour bus.",
        "voice": "F-UK",
        "script": (
            "OK, everyone, we are going to stop here in the village of Pendlow for lunch. It is twelve fifteen "
            "now. The bus will leave again at one thirty, so you have an hour and fifteen minutes. There is a small "
            "restaurant across the street and a bakery next to the post office. Please take your money and your "
            "phone with you, but you can leave your bags and coats on the bus. I will lock the doors. Please be "
            "back on time, because we have a long drive to the lake this afternoon."
        ),
        "questions": [
            q("What time will the bus leave the village?",
              "At twelve fifteen",
              "At one thirty",
              "At one fifteen",
              "At twelve thirty",
              "B", "detail",
              "'The bus will leave again at one thirty.' Twelve fifteen is the time now."),
            q("What should the passengers take with them?",
              "Their bags and their coats",
              "Their money and their phone",
              "The key to the bus doors",
              "Their lunch from the bus",
              "B", "detail",
              "'Please take your money and your phone with you, but you can leave your bags and coats on the "
              "bus.'"),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement in a café.",
        "voice": "M-AU",
        "script": (
            "Good morning, and welcome to the Blue Kettle Café. Today's special is tomato soup with a cheese "
            "sandwich for only six dollars. If you buy the special, you also get a small coffee or tea for "
            "free. We made the soup fresh this morning, and we only have twenty bowls, so please order early. "
            "The special is on sale from eleven until two. And don't forget: on Fridays, every piece of cake is "
            "half price after three o'clock. Thank you, and enjoy your day."
        ),
        "questions": [
            q("What is the announcement mainly about?",
              "A new café that opens on Friday",
              "A change in the café's opening hours",
              "A lunch offer that is available today",
              "A free piece of cake with the soup",
              "C", "main_idea",
              "Most of the announcement describes 'today's special': soup and a sandwich for six dollars. "
              "The free extra is 'a small coffee or tea', not cake."),
            q("Why should customers order the special early?",
              "There are only twenty bowls of soup.",
              "It costs more after eleven o'clock.",
              "The café closes at two o'clock.",
              "The cake is half price before three.",
              "A", "detail",
              "'We only have twenty bowls, so please order early.'"),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement at the end of an evening art class.",
        "voice": "F-US",
        "script": (
            "Before we finish tonight, a quick word about Saturday. Our evening drawing class is visiting "
            "the city botanical garden. We will meet at the main gate at ten o'clock, not here at the "
            "college. A ticket usually costs eight dollars, but our group pays only six, so please bring "
            "cash. Bring your sketchbook and two pencils, too, because we are going to draw the plants in "
            "the glass house. We will finish at about one o'clock. If you can't come, please send me an "
            "email by Friday."
        ),
        "questions": [
            q("What is the speaker mainly talking about?",
              "A new drawing class that starts on Friday",
              "A change in the price of the evening class",
              "A garden that now closes at one o'clock",
              "A class visit to a garden on Saturday",
              "D", "main_idea",
              "'A quick word about Saturday. Our evening drawing class is visiting the city botanical "
              "garden.' The rest is where to meet, what it costs and what to bring."),
            q("How much will each person in the class pay to go in?",
              "Two dollars",
              "Eight dollars",
              "Ten dollars",
              "Six dollars",
              "D", "detail",
              "'A ticket usually costs eight dollars, but our group pays only six.' Ten o'clock is the "
              "meeting time."),
        ],
    },
]

LISTENING_UPPER = [
    lcr("F-AU", "Is there any wiggle room on the deadline for the essay?",
        "No, the room is fully booked that day.",
        "It should be about two thousand words.",
        "Thanks, a few more days would really help.",
        "Only if I see a draft by Monday.",
        "D", "'Wiggle room' means flexibility. The key grants a little, on a condition. 'Thanks, a few "
             "more days would really help' is what the person asking might say after an extension is offered, 'two "
             "thousand words' answers a question about length, and 'the room is fully booked' takes 'room' "
             "literally."),
    lcr("M-UK", "Frankly, I think the committee has missed the point entirely.",
        "Really? Their report seemed sensible to me.",
        "Yes, they understood exactly what we needed.",
        "I'll miss them when they leave.",
        "They meet on the first Monday of each month.",
        "A", "The speaker criticizes the committee; the key politely disagrees. 'Yes, they understood "
             "exactly' agrees and then says the opposite, the meeting day answers a question nobody asked, "
             "and 'I'll miss them' reuses 'miss' with another meaning."),
    lcr("F-US", "I'm in two minds about applying for the exchange program.",
        "What's holding you back?",
        "Congratulations! When do you leave?",
        "Yes, great minds think alike.",
        "I'm glad you're so sure about it.",
        "A", "'In two minds' means undecided, so the natural reply asks what the doubt is. "
             "'Congratulations' and 'so sure about it' treat the decision as made, and 'great minds think "
             "alike' only plays on 'minds'."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between a student and her thesis supervisor.",
        "voices": {"Woman": "F-AU", "Man": "M-UK"},
        "script": [
            ("Woman", "Professor Aldous, do you have a minute? I've been having second thoughts about my thesis "
                      "topic."),
            ("Man", "Oh? You're four months in, Kirra. What's brought this on?"),
            ("Woman", "I came across some letters in the city archive, written by dock workers in the nineteen "
                      "twenties. Nobody's studied them. I'd love to build my thesis around them instead of the "
                      "newspaper coverage."),
            ("Man", "It sounds tempting, I'll grant you. But new material has a way of looking better from a "
                    "distance. Have you actually read them all?"),
            ("Woman", "About a third."),
            ("Man", "Then here's my suggestion. Finish reading them, and write me two pages on what they'd let "
                    "you argue that the newspapers don't. If you can't fill two pages, you have your answer."),
            ("Woman", "That's fair. I'll have it to you by the end of the month."),
        ],
        "questions": [
            q("What is the professor's attitude toward the student's new idea?",
              "He is keen for her to switch while the material is still unstudied.",
              "He sees its appeal but wants it tested before she commits to it.",
              "He believes that four months is too late for any change of topic.",
              "He prefers the newspapers because they are easier to get hold of.",
              "B", "attitude",
              "'It sounds tempting, I'll grant you. But new material has a way of looking better from a "
              "distance.' He then asks for two pages before deciding; he mentions the four months but does "
              "not refuse."),
            q("What does the professor mean when he says, \"If you can't fill two pages, you have your "
              "answer\"?",
              "He will make the decision for her once he has read the two pages.",
              "Two pages is all that a third of the letters could support.",
              "Failing to write them would show that the letters add too little.",
              "The newspaper coverage would then need only two pages of the thesis.",
              "C", "function",
              "The two pages must show what the letters would 'let you argue that the newspapers don't'. If "
              "she cannot write them, the letters do not justify changing the topic."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement in a university residence hall.",
        "voice": "F-UK",
        "script": (
            "Attention, residents of Wexford Hall. If you're returning in the autumn, you may store belongings "
            "in the basement over the summer, subject to a few conditions. Each resident is limited to four "
            "boxes and one large item, such as a bicycle or a suitcase. Everything must be labeled with your "
            "name and next year's room number, and nothing perishable or breakable will be accepted. Storage "
            "opens on the second of June, and the final drop-off is noon on the sixth. Anything left in rooms "
            "after that will be removed, and you'll be billed for its disposal. The hall can't accept "
            "responsibility for loss or damage, so take valuables home with you."
        ),
        "questions": [
            q("Which resident could use the basement storage in the way the announcement describes?",
              "One graduating in June who has two labeled boxes",
              "One returning in autumn with four boxes and two suitcases",
              "One returning in autumn with three boxes and a bicycle",
              "One returning in autumn who comes at 2 p.m. on the sixth",
              "C", "inference",
              "Storage is for those 'returning in the autumn', the limit is 'four boxes and one large item, "
              "such as a bicycle or a suitcase', and 'the final drop-off is noon on the sixth'. Two "
              "suitcases are two large items."),
            q("What does the speaker imply about belongings kept in the basement?",
              "Residents store them at their own risk.",
              "The hall insures them over the summer.",
              "Fragile things are fine if packed well.",
              "Residents are billed for each box stored.",
              "A", "inference",
              "'The hall can't accept responsibility for loss or damage, so take valuables home with you.' "
              "Nothing 'breakable will be accepted', and the only bill mentioned is for disposing of things "
              "left in rooms."),
        ],
    },
    {
        "type": "talk",
        "subject": "Economics",
        "voice": "M-US",
        "script": (
            "Suppose I gave you the only telephone in the world. What would it be worth to you? Nothing, "
            "obviously. There'd be nobody to call. Give a second person a phone, and yours suddenly has some "
            "value. Add a million people, and it becomes something you can hardly live without. Economists call "
            "this a network effect: a product becomes more valuable to each user as the number of users grows. "
            "Notice how odd that is. With most goods, it makes no difference to me how many other people own "
            "one. My umbrella keeps me just as dry whether or not you have an umbrella too. Now, network "
            "effects have a couple of consequences worth remembering. First, getting started is brutally hard. "
            "Nobody wants to join an empty network, which is why new platforms so often give their service away "
            "for free at the beginning. They're buying a crowd. Second, once a network gets big enough, it "
            "tends to pull ahead and stay ahead. A competitor might offer something technically superior and "
            "still fail, because what people are really paying for isn't the technology. It's access to "
            "everyone else. So when you hear that a market has ended up with one giant firm, don't assume the "
            "best product won. Sometimes it's simply the one that got big first."
        ),
        "questions": [
            q("What is the talk mainly about?",
              "How the telephone found its first customers",
              "Why technically superior products cost more",
              "Why some products gain value as more people use them",
              "How new platforms earn money from free services",
              "C", "main_idea",
              "The professor defines a network effect, 'a product becomes more valuable to each user as the "
              "number of users grows', and gives two consequences."),
            q("Why does the professor mention an umbrella?",
              "To give an example of a product that people rarely share",
              "To explain why some goods lose value as they spread",
              "To illustrate a product that was given away at first",
              "To set an ordinary good against one with a network effect",
              "D", "function",
              "'With most goods, it makes no difference to me how many other people own one.' The umbrella "
              "is that ordinary case, unlike the telephone."),
            q("What does the professor mean when he says that new platforms are \"buying a crowd\"?",
              "They pay other companies for lists of customers.",
              "They take over smaller rivals in order to grow.",
              "They give up early income in order to attract users.",
              "They charge each user for access to everyone else.",
              "C", "inference",
              "'Nobody wants to join an empty network, which is why new platforms so often give their "
              "service away for free at the beginning.' The price they pay for the crowd is the income they "
              "do not collect."),
            q("What would the professor most likely say about a new messaging service that works better than "
              "the market leader?",
              "It will win as soon as users compare the technology.",
              "It may still fail because so few people are on it.",
              "It should stop offering its service for free.",
              "It shows that the best product usually wins.",
              "B", "inference",
              "'A competitor might offer something technically superior and still fail, because what people "
              "are really paying for isn't the technology. It's access to everyone else.'"),
        ],
    },
    {
        "type": "talk",
        "subject": "Literature",
        "voice": "F-US",
        "script": (
            "The Iliad runs to more than fifteen thousand lines, and it took shape before the Greeks were "
            "widely using writing. So how on earth did anyone remember it? For a long time, the assumption was "
            "that poets simply had extraordinary memories and recited the poem word for word. Then, in the "
            "nineteen thirties, a young American scholar named Milman Parry tried something different. Instead "
            "of only studying old texts, he traveled to the Balkans, where singers still performed long heroic "
            "poems without being able to read, and he recorded them. What he found was that the singers weren't "
            "reciting from memory at all. They were composing as they sang. How? They'd absorbed a huge stock "
            "of ready-made phrases, each one shaped to fit the rhythm of a line. Think of Homer's 'swift-footed "
            "Achilles' or 'rosy-fingered dawn.' Readers today may find those repetitions tedious, but for the "
            "poet, they were building blocks. Whole scenes, like a feast, followed familiar patterns too. And "
            "here's the part I find most striking. The singers insisted that they sang a story exactly the same "
            "way every time. The recordings showed otherwise: no two performances matched. For them, 'the same' "
            "meant the same story, not the same words. So perhaps we should think of an epic less as a fixed "
            "text and more as a tradition of performances."
        ),
        "questions": [
            q("What is the talk mainly about?",
              "Why the Iliad was eventually written down",
              "How long poems were composed in performance, without writing",
              "How Parry showed that poets had extraordinary memories",
              "Why modern readers find Homer's poems repetitive",
              "B", "main_idea",
              "The professor asks how anyone remembered so long a poem and answers that singers 'weren't "
              "reciting from memory at all. They were composing as they sang', using ready-made phrases."),
            q("Why does the professor describe what people assumed before Parry's work?",
              "To set up a view that his recordings overturned",
              "To show that earlier scholars had recorded singers too",
              "To explain how the poem was learned word for word",
              "To praise the memories of the ancient poets",
              "A", "function",
              "'The assumption was that poets simply had extraordinary memories and recited the poem word "
              "for word. Then ... Parry tried something different', and found that the singers 'weren't "
              "reciting from memory at all'."),
            q("What does the professor suggest about phrases such as \"rosy-fingered dawn\"?",
              "They were added later by those who wrote the poem down.",
              "They may bore a reader, but they were tools for the singer.",
              "They prove that singers repeated a memorized text.",
              "They were too long to fit the rhythm of a line.",
              "B", "inference",
              "'Readers today may find those repetitions tedious, but for the poet, they were building "
              "blocks.' Each phrase was 'shaped to fit the rhythm of a line'."),
            q("What can be inferred about the singers Parry recorded?",
              "They knowingly misled him about their performances.",
              "They had learned their poems from written copies.",
              "They gave the story a new plot at each performance.",
              "They judged sameness by the story, not the wording.",
              "D", "inference",
              "They said they sang a story 'exactly the same way', yet no two performances matched: 'For "
              "them, \"the same\" meant the same story, not the same words.' They were sincere, and they "
              "could not read."),
        ],
    },
]

# ===============================================================================================================
# WRITING
# ===============================================================================================================
WRITING = {
    "build": [
        build("Did you go to the review session last night?",
              "No, I did not know about it.",
              ["I", "did not", "know", "about", "it"], "negation", prefix="No,"),
        build("There's a free jazz concert in the park this Sunday.",
              "Are you planning to go with your sister?",
              ["are you", "planning", "to go", "with", "your sister"], "yes_no_question"),
        build("My cousin just started working at the science museum.",
              "What kind of work does she do there?",
              ["what kind", "of work", "does", "she", "do", "there"], "wh_question"),
        build("Do you like your new apartment?",
              "It is much quieter than my old one.",
              ["it is", "much quieter", "than", "my old", "one"], "comparison"),
        build("Why did you come to the lecture hall so early?",
              "I wanted to get a seat near the front.",
              ["I wanted", "to get", "a seat", "near", "the front"], "infinitive"),
        build("Who decided which photo won the contest?",
              "The winner was chosen by a group of local artists.",
              ["was chosen", "by", "a group", "of", "local artists"], "passive", prefix="The winner"),
        build("I applied for the lab assistant job two weeks ago.",
              "Have you heard anything from them yet?",
              ["have", "you", "heard", "anything", "from them yet"], "perfect", extra="has"),
        build("The airport bus leaves from a different stop now.",
              "Could you show me where the new stop is on this map?",
              ["could you", "show me", "where", "the new stop is"], "embedded_question",
              suffix="on this map", extra="is the new stop"),
        build("Look at the woman standing next to the dean.",
              "Is that the professor who gave the talk on city planning?",
              ["is that", "the professor", "who", "gave", "the talk", "on city planning"], "relative_clause",
              extra="whom"),
        build("I can't decide whether to take the extra math course.",
              "I would take it if my schedule were not so full.",
              ["take it", "if", "my schedule", "were not", "so full"], "conditional", prefix="I would"),
    ],
    "email": {
        "scenario": (
            "You are a student at a university. The final exam schedule was posted this morning, and you "
            "noticed that two of your exams, Introduction to Statistics and World History, are both scheduled "
            "for Thursday, December 17, at 9:00 a.m. You cannot be in two rooms at once. Your statistics "
            "instructor, Professor Whitfield, has told the class to contact her about any scheduling problems. "
            "You decide to write to her."
        ),
        "to": "Professor Whitfield",
        "subject": "Two final exams at the same time",
        "bullets": [
            "Explain the problem with your exam schedule.",
            "Suggest a way to solve the problem.",
            "Ask what you need to do next.",
        ],
        "model": """
Dear Professor Whitfield,

I am a student in your Introduction to Statistics class, and I am writing because I have a problem with the final exam schedule that was posted this morning. Your exam is on Thursday, December 17, at 9:00 a.m., and my World History exam is at exactly the same time in a different building.

Since I cannot attend both, I would like to suggest taking the statistics exam at another time. I am free on Thursday afternoon and all day Friday, and I would be happy to take it with another section or in your office, whichever is easier for you.

Could you please let me know what I need to do next? If there is a form to complete or an office I should contact, I will do so right away. I can also send you a copy of my schedule.

Thank you very much for your help.

Sincerely,
Camila Duarte
""".strip(),
    },
    "discussion": {
        "course": "sociology",
        "professor": {
            "name": "Dr. Navarro",
            "post": (
                "This week we are examining how technology shapes relationships. Billions of people now use "
                "social media to share news, photos, and opinions with friends and strangers. Some researchers "
                "argue that these platforms strengthen our ties by keeping us in touch across long distances. "
                "Others claim that time spent online replaces deeper, face-to-face contact and leaves people "
                "lonelier. What is your view? Has social media made people more connected or more isolated, "
                "and why?"
            ),
        },
        "students": [
            {
                "name": "Thabo",
                "post": (
                    "I believe social media has made us more connected. My family lives in three different "
                    "countries, and before these apps existed we spoke only a few times a year. Now we share "
                    "photos and messages every day in a group chat. I know what my cousins are doing, and I "
                    "feel much closer to them than my parents did to their relatives."
                ),
            },
            {
                "name": "Elif",
                "post": (
                    "In my opinion, people are more isolated now. We may have hundreds of online friends, but "
                    "most of those relationships are shallow. I often see groups of friends sitting together in "
                    "a café while each person looks at a phone. Liking someone's photo takes one second, and it "
                    "is not the same as really listening to them."
                ),
            },
        ],
        "model": (
            "I think social media can do both, but in my experience it has made people more connected overall. "
            "Thabo's example of a family spread across several countries is convincing, and I would add another "
            "kind of connection that he did not mention: people with unusual interests or problems can now find "
            "others like them. A teenager in a small town who loves astronomy, or someone learning a rare "
            "language, used to have no one to talk to. Today such people can join online communities and feel "
            "that they belong somewhere. I understand Elif's point that many online friendships are shallow, "
            "and it is true that phones sometimes interrupt real conversations. However, that is a problem of "
            "how we use the technology, not of the technology itself. If people set limits, for example by "
            "putting their phones away during meals, they can enjoy both kinds of contact."
        ),
    },
}

# ===============================================================================================================
# SPEAKING
# ===============================================================================================================
SPEAKING = {
    "repeat": {
        "scenario": (
            "You are learning how to volunteer at an animal shelter. Listen to your supervisor and repeat what "
            "he says. Repeat only once."
        ),
        "picture": "The entrance of an animal shelter with a sign-in desk, a row of dog kennels and a shelf of "
                   "food bowls and leashes.",
        "voice": "M-AU",
        "sentences": [
            "Please sign in when you arrive each morning.",
            "The dogs are fed at eight and at four.",
            "Always wash your hands before you touch the animals' food bowls.",
            "Every cat has a card on its door with its name and its age.",
            "Remember never to open two kennel doors at the same time.",
            "If a dog seems nervous or frightened, speak softly and wait until it comes to you.",
            "Before you take a dog out for a walk, make sure that the front gate is closed behind you.",
        ],
    },
    "interview": {
        "topic": "shopping habits",
        "scenario": (
            "You have agreed to take part in a research study about shopping habits. You will have a short "
            "online interview with a researcher. The researcher will ask you some questions."
        ),
        "voice": "F-UK",
        "questions": [
            {
                "kind": "event",
                "q": (
                    "Thank you for joining me today. I'd like to begin with a recent experience. Please tell me "
                    "about the last time you bought something that you were really pleased with. What was it, "
                    "and why were you happy with it?"
                ),
                "model": (
                    "A few weeks ago, I bought a secondhand bicycle, and I am still very pleased with it. I had "
                    "been taking the bus to the university every day, which was slow and cost me quite a lot "
                    "each month. I found the bike on a website where students sell things they no longer need, "
                    "and the price was less than half of what a new one costs. The owner let me ride it around "
                    "the block before I paid, so I knew that the brakes and the gears worked well. Now I get to "
                    "class in fifteen minutes, I save money, and I get some exercise at the same time. It was "
                    "easily my best purchase this year."
                ),
            },
            {
                "kind": "life",
                "q": (
                    "Some people enjoy going to stores in person, while others would rather buy almost "
                    "everything online. Which do you prefer, and why?"
                ),
                "model": (
                    "I prefer shopping online for most things, mainly because it saves time. I have classes all "
                    "day and a part-time job in the evening, so I can't easily get to the stores before they "
                    "close. Online, I can compare prices from several sellers in a few minutes and read what "
                    "other buyers thought of the product. That said, there are some things I always buy in "
                    "person. Shoes are a good example, because sizes differ so much between brands, and I also "
                    "like to choose my own fruit and vegetables. So I would say I do about three-quarters of my "
                    "shopping online and the rest in real stores."
                ),
            },
            {
                "kind": "opinion",
                "q": (
                    "Now I'd like to hear your opinion. Some people believe that discounts and sales encourage "
                    "shoppers to spend more money than they had planned. Do you agree or disagree? Why?"
                ),
                "model": (
                    "Yes, I mostly agree. When people see a sign that says fifty percent off, they focus on how "
                    "much they are saving rather than on how much they are spending. I have done this myself. "
                    "Last winter I went into a store for a pair of gloves and came out with a jacket as well, "
                    "only because it was on sale. I didn't really need it, and I have worn it twice. Sales also "
                    "create a feeling of hurry, because the offer ends soon, so shoppers don't take time to "
                    "think. Of course, a sale is useful if you were already planning to buy that item. The "
                    "trick, I think, is to make a list first and keep to it."
                ),
            },
            {
                "kind": "opinion",
                "q": (
                    "Here is my last question. Do you think schools should teach students how to manage their "
                    "money, for example how to plan a budget and compare prices? Why or why not?"
                ),
                "model": (
                    "Yes, I strongly believe schools should teach this. Managing money is a skill that everyone "
                    "needs, but many young people only learn it by making expensive mistakes. When I first "
                    "lived away from home, I spent most of my monthly budget in two weeks because nobody had "
                    "shown me how to plan. A short course could cover simple things, such as writing a budget, "
                    "comparing prices, and understanding how interest on a loan works. Some people argue that "
                    "parents should teach these things, but not every parent has the time or the knowledge. If "
                    "schools include this, every student gets the same chance to start adult life with good "
                    "habits."
                ),
            },
        ],
    },
}

FORM = {
    "number": 6,
    "theme": "Bilingual brains and biomimicry; potatoes, floating ice, network effects, oral epics",
    "reading": {"router": READING_ROUTER, "lower": READING_LOWER, "upper": READING_UPPER},
    "listening": {"router": LISTENING_ROUTER, "lower": LISTENING_LOWER, "upper": LISTENING_UPPER},
    "writing": WRITING,
    "speaking": SPEAKING,
}
