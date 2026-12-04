"""TOEFL iBT practice test 05. Same structure as form01.py, entirely different content (see AUTHORING.md)."""

from common import build, lcr, q

# ===============================================================================================================
# READING
# ===============================================================================================================
READING_ROUTER = [
    {
        "type": "complete_words",
        "subject": "Ecology",
        "text": (
            "A food chain shows how energy passes from one living thing to another in an ecosystem. "
            "Green pla[nts] use sunl[ight] to ma[ke] their o[wn] food, s[o] scientists call them producers. "
            "Rabbits a[nd] other ani[mals] that e[at] grass a[re] the pri[mary] consumers. "
            "Foxes and other hunters eat these consumers in turn, and the energy moves one more step along the "
            "chain. "
            "When living things die, bacteria and fungi break them down and return nutrients to the soil."
        ),
    },
    {
        "type": "complete_words",
        "subject": "History",
        "text": (
            "The Industrial Revolution was a period of rapid change that began in Britain in the late eighteenth "
            "century. "
            "For cent[uries], most go[ods] had be[en] made b[y] hand i[n] small workshops. "
            "Then engi[neers] built mach[ines] that co[uld] spin thr[ead] and we[ave] cloth far faster than any "
            "person. "
            "Steam engines soon powered this equipment, and production moved into large factories. "
            "As a result, millions of people left farms and villages to find work in growing cities."
        ),
    },
    {
        "type": "daily_life",
        "format": "notice",
        "heading": "Read a note.",
        "text": """
TO EVERYONE WHO SHARES THIS FRIDGE

It is getting hard to find space in here, and some things have clearly been forgotten. Starting this week, I will clear out the fridge every Friday at 6:00 p.m. Anything that does not have both a name and a date on it will be thrown away, including the container. So please label whatever you want to keep. Stickers and a pen are in the drawer under the microwave.

Thanks!
Tomasz, Room 12
""".strip(),
        "questions": [
            q("Why did Tomasz write the note?",
              "To announce a new weekly routine",
              "To find out who has left food behind",
              "To ask for help with cleaning on Fridays",
              "To say where spare containers are kept",
              "A", "purpose",
              "'Starting this week, I will clear out the fridge every Friday at 6:00 p.m.' He mentions forgotten "
              "things but does not look for their owners, he does the clearing himself, and the drawer holds "
              "stickers and a pen, not containers."),
            q("A resident puts a box of food in the fridge on Thursday with only her name on it. What will "
              "probably happen to it on Friday evening?",
              "Tomasz will write the missing date on it.",
              "The food will be removed, but the box will be kept.",
              "Both the food and the box will be thrown out.",
              "It will stay, because it shows whose it is.",
              "C", "inference",
              "'Anything that does not have both a name and a date on it will be thrown away, including the container.' A name "
              "alone is not enough, and the box goes too."),
        ],
    },
    {
        "type": "daily_life",
        "format": "email",
        "heading": "Read an email.",
        "text": """
To: Ines Carvalho
From: BrightLine Internet
Subject: Your installation visit

Dear Ms. Carvalho,

A technician will come to your apartment on Thursday, June 11, to install your internet service. The technician will arrive between 1:00 and 4:00 p.m. and will call you about 30 minutes before reaching your building.

An adult must be at home during the visit. Please also clear the area around the wall socket where the cable enters the apartment. You do not need to buy any equipment: the technician will bring a router, which is included in your plan.

If this time does not suit you, you can change it on our website up to 24 hours before the visit. After that, the time cannot be changed, and a $25 fee applies for a missed appointment.

Kind regards,
BrightLine Customer Care
""".strip(),
        "questions": [
            q("What is the main purpose of the email?",
              "To confirm that a router has been shipped",
              "To warn a customer about a missed appointment",
              "To set out the arrangements for a home visit",
              "To ask a customer to pick an installation date",
              "C", "purpose",
              "The email gives the date, the arrival window and what the customer must do for the installation "
              "visit. The date is already set, no appointment has been missed, and the technician brings the "
              "router."),
            q("What can be inferred about a customer who decides on the morning of June 11 to move the visit?",
              "The customer can pay $25 to choose a new time.",
              "The customer should call the technician 30 minutes ahead.",
              "The customer can still use the website to do it.",
              "The customer has left it too late.",
              "D", "inference",
              "The time can be changed only 'up to 24 hours before the visit', and the visit is on June 11 itself. "
              "'After that, the time cannot be changed'; the $25 is charged for a missed appointment, not for a "
              "new time."),
            q("What is suggested about the router?",
              "Ms. Carvalho should place it beside the wall socket.",
              "It will arrive about 30 minutes before the technician.",
              "It can be ordered on the website the day before.",
              "Its cost is covered by the service she chose.",
              "D", "inference",
              "'You do not need to buy any equipment: the technician will bring a router, which is included in "
              "your plan.'"),
        ],
    },
    {
        "type": "daily_life",
        "format": "social_post",
        "heading": "Read a post in an online student group.",
        "text": """
Maple Hill Students: Buy and Sell
Posted by Kenji W., 40 minutes ago

SELLING: 2 tickets for the Harbor Lights concert at Granville Arena this Saturday at 8 p.m. My brother and I can't go because our cousin's wedding is on the same day. I paid $45 each, and I'm asking $35 each. I'd rather sell them together. They're e-tickets, so I can send them to your phone as soon as you pay. Message me!
""".strip(),
        "questions": [
            q("Why is Kenji selling the tickets?",
              "A family event falls on the day of the concert.",
              "His brother has decided not to go with him.",
              "The concert has been moved to Saturday.",
              "He needs $35 for a wedding present.",
              "A", "detail",
              "He and his brother cannot go 'because our cousin's wedding is on the same day'. Both brothers are "
              "busy, and nothing says the concert date changed."),
            q("What can be inferred from the post?",
              "The buyer has to collect the tickets from Kenji in person.",
              "Kenji will get back less than he spent.",
              "Kenji will send the tickets before any money arrives.",
              "Kenji's brother will use one of the two tickets.",
              "B", "inference",
              "He paid $45 each and is asking $35 each. They are e-tickets sent to a phone 'as soon as you pay', "
              "and neither brother can go."),
        ],
    },
    {
        "type": "daily_life",
        "format": "schedule",
        "heading": "Read a schedule.",
        "text": """
RIVERBEND SHORT FILM WEEKEND
Old Mill Cinema, October 17 and 18

SATURDAY
11:00 a.m. Animated Shorts (60 minutes), for all ages
2:00 p.m. Student Films (90 minutes), followed by a talk with the directors
7:30 p.m. Opening Night Feature: The Salt Road (110 minutes)

SUNDAY
11:00 a.m. Documentary Shorts (75 minutes)
3:00 p.m. Workshop: Make a Film on Your Phone (2 hours), $10, 20 places, sign up at the box office
6:00 p.m. Award Winners (80 minutes), free entry

Tickets: $8 per screening, $6 for students with ID
Weekend pass: $24 for all screenings, $18 for students (the workshop is not included)
Doors open 20 minutes before each screening. Latecomers are seated only during breaks.
""".strip(),
        "questions": [
            q("A student with ID plans to watch both Sunday screenings and nothing else. How much will the "
              "student pay in total?",
              "$16",
              "$12",
              "$6",
              "$0",
              "C", "detail",
              "Sunday has two screenings. Documentary Shorts costs a student $6, and Award Winners has 'free "
              "entry'. The workshop is not a screening."),
            q("What can be inferred about a visitor who holds a weekend pass?",
              "The visitor must pay separately to join the workshop.",
              "The visitor may sit down at once after arriving late.",
              "The visitor has no need to sign up for the workshop.",
              "The visitor paid less than three single tickets cost.",
              "A", "inference",
              "The pass is 'for all screenings', '(the workshop is not included)', and the workshop costs $10. "
              "Latecomers are 'seated only during breaks', and a pass costs exactly what three tickets cost "
              "($24 or, for students, $18)."),
            q("Which of the following is NOT stated in the schedule?",
              "How long the talk with the directors lasts",
              "How many people can join the workshop",
              "When the doors open for a screening",
              "What a student pays for a weekend pass",
              "A", "negative",
              "The workshop has '20 places', doors open '20 minutes before each screening', and the pass is '$18 "
              "for students'. The talk follows the 90-minute Student Films, but its length is not given."),
        ],
    },
    {
        "type": "academic",
        "subject": "Food science",
        "title": "Umami: The Fifth Taste",
        "paragraphs": [
            "For most of the twentieth century, textbooks listed four basic tastes: sweet, sour, salty, and "
            "bitter. Yet as early as 1908, a Japanese chemist named Kikunae Ikeda had argued for a fifth. He "
            "noticed that a traditional broth made from kelp had a rich, savory quality that none of the four "
            "could explain. He went on to isolate the substance responsible, an amino acid called glutamate, and "
            "named the taste umami.",
            "Many scientists outside Japan doubted that umami was truly distinct. They assumed it was merely a "
            "blend of the other tastes. The debate was settled only around 2000, when researchers identified "
            "receptors on the tongue that respond specifically to glutamate. Like sweetness, which signals "
            "energy, umami appears to have a purpose: it tells the body that a food contains protein.",
            "Cooks made use of umami long before it had a name. Glutamate is plentiful in ripe tomatoes, "
            "mushrooms, and aged cheese, and methods such as drying and fermenting release even more of it. That "
            "is why a little soy sauce or grated Parmesan can make a simple dish taste fuller. Some food "
            "scientists also believe that savory ingredients can keep meals satisfying when less salt is used.",
        ],
        "questions": [
            q("According to the passage, what led Ikeda to propose a fifth taste?",
              "His success in isolating an amino acid from kelp",
              "A quality in a broth that the known tastes did not account for",
              "The finding that the tongue has receptors for glutamate",
              "A wish to show that savory food signals protein",
              "B", "factual",
              "Paragraph 1: the kelp broth 'had a rich, savory quality that none of the four could explain'. He "
              "isolated glutamate afterward ('He went on to'), and the receptors were found around 2000."),
            q('The word "distinct" in the passage is closest in meaning to',
              "natural", "valuable", "recent", "separate",
              "D", "vocabulary",
              "Scientists doubted that umami was a separate taste; they thought it was 'merely a blend of the "
              "other tastes'."),
            q("Why does the author mention sweetness?",
              "To show that umami is a blend of sweet and salty tastes",
              "To explain why the receptors for glutamate were found so late",
              "To argue that sweet foods contain very little protein",
              "To suggest that umami, like sweetness, signals a nutrient",
              "D", "purpose",
              "'Like sweetness, which signals energy, umami appears to have a purpose: it tells the body "
              "that a food contains protein.' The comparison presents umami as a signal of the same kind."),
            q("How does the third paragraph relate to the first two?",
              "It adds evidence that finally settled the debate over umami.",
              "It turns from how umami was established to how it is used.",
              "It questions whether Ikeda deserves credit for the discovery.",
              "It explains why the tongue's receptors respond to glutamate.",
              "B", "paragraph_relationship",
              "Paragraphs 1 and 2 tell how umami was proposed, doubted and confirmed. Paragraph 3 begins 'Cooks "
              "made use of umami long before it had a name' and deals with ingredients and cooking methods."),
            q("What can be inferred from the passage about dried mushrooms?",
              "They were the main ingredient of the broth Ikeda studied.",
              "They lose most of their glutamate during drying.",
              "They make it unnecessary to add any salt to a meal.",
              "They probably taste more savory than fresh ones.",
              "D", "inference",
              "Glutamate is plentiful in mushrooms, 'and methods such as drying and fermenting release even more "
              "of it'. Ikeda's broth was made from kelp, and the last sentence speaks of 'less salt', not none."),
        ],
    },
]

READING_LOWER = [
    {
        "type": "complete_words",
        "subject": "Earth science",
        "text": (
            "A glacier is a large body of ice that moves slowly over land. "
            "It fo[rms] in pla[ces] where mo[re] snow fa[lls] in win[ter] than me[lts] in summer. "
            "Over ma[ny] years, t[he] snow i[s] pressed in[to] hard ice. "
            "When the ice becomes thick and heavy, it starts to slide downhill. "
            "As it moves, a glacier can cut deep valleys into the rock below it."
        ),
    },
    {
        "type": "daily_life",
        "format": "text_messages",
        "heading": "Read a chain of text messages.",
        "text": """
Farid (3:05 p.m.): I caught an earlier train, so I'll get in at 4:10, not 4:40. Can you still pick me up?
Lucia (3:07 p.m.): Sure, I'm free. Which exit should I wait at?
Farid (3:08 p.m.): The north exit, next to the flower shop. I have a big blue suitcase.
Lucia (3:10 p.m.): OK. I'll park across the street and meet you there.
""".strip(),
        "questions": [
            q("Why does Farid write to Lucia?",
              "To ask which exit he should use",
              "To say that his train will be late",
              "To tell her that he will arrive sooner",
              "To ask her to bring his suitcase",
              "C", "purpose",
              "'I caught an earlier train, so I'll get in at 4:10, not 4:40.' His train is not late; it is Lucia "
              "who asks about the exit."),
            q("What can be inferred about Lucia?",
              "She will drive to the station.",
              "She is busy until 4:40 today.",
              "She took an earlier train than Farid.",
              "She has a big blue suitcase with her.",
              "A", "inference",
              "Farid asks her to pick him up, and she says, 'I'll park across the street.' She is free, and the "
              "train and the suitcase are Farid's."),
        ],
    },
    {
        "type": "daily_life",
        "format": "letter",
        "heading": "Read a letter.",
        "text": """
Westbrook Public Library
14 Canal Street

March 3

Dear Ms. Novak,

Our records show that two items on your library card are late:

The Garden in Winter (book), due February 10
Easy Italian, Level 1 (audio CD), due February 17

The fine is 20 cents a day for each item. Today you owe $7.00. The fine stops growing when you return the items.

You can return items at the front desk or put them in the box outside the main door at any time. You can pay at the front desk or on our website. Please note that you cannot borrow new items while you owe more than $5.00.

If you think this letter is a mistake, please call us at 555-0135.

Sincerely,
Rosa Delgado
Circulation Desk
""".strip(),
        "questions": [
            q("Why did the library send this letter?",
              "To tell Ms. Novak that two items are overdue",
              "To ask Ms. Novak to pay for a lost audio CD",
              "To explain how to borrow items on the website",
              "To remind Ms. Novak that a book is due on March 3",
              "A", "purpose",
              "'Our records show that two items on your library card are late.' March 3 is the date of the "
              "letter, and the website is for paying."),
            q("How can Ms. Novak stop the fine from growing?",
              "By paying $7.00 at the front desk",
              "By calling the number in the letter",
              "By paying on the library's website",
              "By taking the two late items back to the library",
              "D", "detail",
              "'The fine stops growing when you return the items.' Paying is a separate step, and the phone "
              "number is for reporting a mistake."),
            q("What can be inferred about Ms. Novak?",
              "She cannot borrow any new items right now.",
              "She has already paid $5.00 of her fine.",
              "She brought the audio CD back on February 17.",
              "She borrowed both items on the same day.",
              "A", "inference",
              "She owes $7.00, and 'you cannot borrow new items while you owe more than $5.00'."),
        ],
    },
]

READING_UPPER = [
    {
        "type": "complete_words",
        "subject": "Political science",
        "text": (
            "Democracy is a system of government in which political power ultimately belongs to the people. "
            "In mod[ern] states, citi[zens] rarely vo[te] on la[ws] directly; ins[tead], they el[ect] officials "
            "to decide for them. "
            "Regular elec[tions] give vot[ers] a cha[nce] to rem[ove] leaders who have lost public support. "
            "A democracy also depends on freedoms that let people criticize those in power, such as a free press. "
            "Without these protections, voting alone cannot guarantee that a government truly answers to the "
            "people it governs."
        ),
    },
    {
        "type": "academic",
        "subject": "Economic history",
        "title": "The First Paper Money",
        "paragraphs": [
            "Paper money was born from an inconvenience. In the Chinese region of Sichuan about a thousand years "
            "ago, everyday coins were made of iron, and a large purchase could require a load of coins too heavy "
            "to carry. Merchants therefore deposited their coins with trusted shops and received paper receipts "
            "in return. Because a receipt could be exchanged for coins at any time, people soon began to trade "
            "the receipts themselves rather than the metal they stood for.",
            "In the 1020s the government of the Song dynasty took over the system and began issuing official "
            "notes, generally regarded as the first paper money issued by a state. The idea astonished later "
            "visitors. When the Venetian traveler Marco Polo described China in the thirteenth century, he wrote "
            "with amazement about sheets of paper that people accepted as readily as silver or gold.",
            "Yet the invention carried a danger. Coins are limited by the supply of metal, whereas paper can be "
            "printed at almost no cost. Rulers short of funds found the temptation hard to resist: they issued "
            "more and more notes, and each note bought less than before. Repeated episodes of this kind "
            "eventually led China to abandon paper notes and rely on silver for several centuries. Paper money, "
            "it turned out, depends less on paper than on trust in whoever prints it.",
        ],
        "questions": [
            q("Which statement best expresses the main idea of the passage?",
              "Paper money spread from China to Europe once travelers had seen that it worked.",
              "Paper money solved a practical problem but proved easy for its issuers to misuse.",
              "Paper money failed in China because merchants never trusted the state's notes.",
              "Paper money was invented by a government that had run short of metal.",
              "B", "main_idea",
              "Paragraph 1 presents the receipts as the answer to coins 'too heavy to carry'; paragraph 3 shows "
              "rulers printing 'more and more notes' until 'each note bought less'. Merchants, not a government, "
              "began the system, and nothing is said about Europe adopting it."),
            q("What can be inferred about the receipts described in the first paragraph?",
              "They were first printed by Song officials for the use of local merchants.",
              "They came to be worth more than the coins left in the shops.",
              "They changed hands because people were sure coins stood behind them.",
              "They could be used only by the merchant who had made the deposit.",
              "C", "inference",
              "'Because a receipt could be exchanged for coins at any time, people soon began to trade the "
              "receipts themselves.' The shops were private and 'trusted'; the Song government took over only "
              "in the 1020s."),
            q('The word "readily" in the passage is closest in meaning to',
              "widely", "willingly", "cautiously", "officially",
              "B", "vocabulary",
              "People took the paper without hesitation, just as they took silver or gold, which is what "
              "amazed Marco Polo. 'Readily' describes how willing they were, not how many of them there were."),
            q("According to the passage, what made paper notes riskier than coins?",
              "Their quantity was not held in check by any scarce material.",
              "Their value rose and fell with the price of silver.",
              "They were trusted by foreign visitors less than metal was.",
              "They wore out and were costly to print again.",
              "A", "inference",
              "'Coins are limited by the supply of metal, whereas paper can be printed at almost no cost', so "
              "nothing stopped rulers from issuing 'more and more notes'."),
            q('Why does the author end the passage by saying that paper money "depends less on paper than on '
              'trust in whoever prints it"?',
              "To explain why Marco Polo doubted what he saw in China",
              "To argue that notes should once more be exchangeable for coins",
              "To sum up what China's experience of overprinting showed",
              "To suggest that silver was trusted no more than paper was",
              "C", "purpose",
              "'It turned out' marks the sentence as the lesson of the paragraph: when rulers printed too many "
              "notes, the notes lost value and were abandoned, so their worth rested on the issuer's restraint."),
        ],
    },
]

# ===============================================================================================================
# LISTENING
# ===============================================================================================================
LISTENING_ROUTER = [
    lcr("F-US", "Is the chemistry lab open on Saturdays?",
        "It's on the third floor.",
        "It opened two years ago.",
        "Only in the morning, I think.",
        "Saturday's lab was on acids.",
        "C", "A yes/no question about opening days, answered indirectly with a limit. 'It's on the third floor' "
             "answers 'where', 'It opened two years ago' answers 'when did it open', and the last reply is "
             "about the content of a class."),
    lcr("M-UK", "Could you lend me a pen for a moment?",
        "Sure. Here, take this one.",
        "Thanks, I'll give it back after class.",
        "It only took a moment to write.",
        "I'd love one. Mine just ran out.",
        "A", "A request to borrow something is met by handing it over. 'Thanks, I'll give it back after class' "
             "is what the borrower would say, and 'I'd love one' answers an offer, not a request. 'It only "
             "took a moment to write' merely echoes the word 'moment'."),
    lcr("F-AU", "What did you make of the documentary we saw in class?",
        "I made it with two classmates.",
        "It was about deep-sea fishing.",
        "We watched it on Tuesday.",
        "Slow at first, but it got better.",
        "D", "'What did you make of...?' asks for an opinion. 'I made it' takes 'make' literally; the other two "
             "say what the film was about and when it was shown."),
    lcr("M-US", "When is our history essay due, do you know?",
        "A week from Monday.",
        "It took me a week to write.",
        "On the fall of the Roman Empire.",
        "Yes, he does know a lot of history.",
        "A", "'When' needs a time. 'It took me a week' answers 'how long', 'On the fall of the Roman Empire' "
             "answers 'what about', and the last reply is about another person."),
    lcr("F-UK", "I can't get this window to close.",
        "Let me try. Sometimes it sticks.",
        "Thanks, it was cold in here.",
        "Sure, I'll open it for you.",
        "Yes, it's close to the door.",
        "A", "The speaker has a small problem, and the reply offers help. 'Thanks...' would follow a closed "
             "window, 'I'll open it' answers a request that was not made, and the last reply uses another "
             "meaning of 'close'."),
    lcr("M-AU", "Shall I save you a seat at the lecture?",
        "Sure, I'll save you one near the front.",
        "It's a lecture on climate change, I think.",
        "Please do. I may be a bit late.",
        "I saved my notes on the laptop.",
        "C", "'Shall I...?' is an offer, and 'Please do' accepts it. 'I'll save you one' turns the offer around, "
             "the second reply says what the lecture is about, and the last uses another meaning of 'save'."),
    lcr("F-US", "Why is the cafeteria so crowded today?",
        "It's across from the gym.",
        "There's a conference on campus.",
        "Because I skipped breakfast this morning.",
        "Let's go there before it gets crowded.",
        "B", "'Why' needs a reason for the crowd; the key gives one without 'because'. 'Because I skipped "
             "breakfast' is a reason for something else, and 'before it gets crowded' ignores that it already "
             "is."),
    lcr("M-UK", "You've met my lab partner, haven't you?",
        "Just once, at the welcome event.",
        "Nice to meet you. Which lab are you in?",
        "No, we haven't finished the lab report.",
        "I don't have a lab partner yet.",
        "A", "The tag question checks whether they have met, and the key confirms it without 'yes'. 'Nice to "
             "meet you' is said to a person being introduced; the others are about a report and the listener's "
             "own partner."),
    lcr("F-AU", "The projector in the seminar room isn't working again.",
        "I'll let the technician know.",
        "Great, then we can show the slides.",
        "It's in the seminar room down the hall.",
        "The project is working out well so far.",
        "A", "The speaker reports a fault, and the reply promises to do something about it. 'Great, then we can "
             "show the slides' would follow good news, the third reply says where something is, and the last "
             "plays on 'projector/project'."),
    lcr("M-US", "How about going over our notes together tonight?",
        "They went over them last night.",
        "I thought it went pretty well.",
        "Sure. Is seven all right?",
        "About twenty pages of notes.",
        "C", "'How about...?' is a suggestion to study together; the key accepts and proposes a time. The "
             "others report what other people did, answer 'How did it go?' and answer 'How many?'."),
    lcr("F-UK", "I can't believe how much the textbook costs.",
        "Tell me about it. I got mine used.",
        "Around ninety dollars, I think.",
        "Thanks, I'll pay you back Friday.",
        "I believe it's in the library.",
        "A", "'Tell me about it' means 'I completely agree'. The speaker already knows the price, so 'Around "
             "ninety dollars' answers a question that was not asked, and nobody has offered to lend money."),
    lcr("M-AU", "Are you presenting first, or is Dana?",
        "Yes, that's what we decided.",
        "It was a present from Dana.",
        "We're presenting on water pollution.",
        "She is. I'm right after her.",
        "D", "An either/or question needs a choice, not 'yes'. The key says Dana goes first; 'We're presenting "
             "on water pollution' answers 'what about'."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation at a campus health center.",
        "voices": {"Man": "M-US", "Woman": "F-AU"},
        "script": [
            ("Man", "Hi. I'd like to make an appointment for a sports check-up. I need a form signed before I can "
                    "join the rowing team."),
            ("Woman", "Sure. Have you been here before?"),
            ("Man", "No, this is my first year."),
            ("Woman", "Then there's a new patient form to fill in first. The earliest check-up I have is Thursday "
                      "at two fifteen."),
            ("Man", "Hmm, I have a lab until three on Thursdays. Is there anything later?"),
            ("Woman", "Let me see. There's four thirty on Thursday, or Friday morning at nine."),
            ("Man", "Four thirty works. Should I bring anything?"),
            ("Woman", "Just your student card and the form from the team. And please come ten minutes early to do "
                      "the paperwork."),
        ],
        "questions": [
            q("Why does the woman mention a new patient form?",
              "The rowing team requires one from every member.",
              "A student card is not enough to book a check-up.",
              "The man has never used the health center before.",
              "The man will not have time to fill it in on Thursday.",
              "C", "function",
              "She asks, 'Have you been here before?' He says, 'No, this is my first year', and she replies, "
              "'Then there's a new patient form to fill in first.' The team's form is a different one."),
            q("What will the man probably do on Thursday?",
              "Leave his lab early to be there by two fifteen",
              "Reach the health center at about four twenty",
              "Go from his lab to rowing practice at four thirty",
              "Collect the team's form at the health center",
              "B", "prediction",
              "He takes the four thirty appointment and is asked to 'come ten minutes early'. Two fifteen is the "
              "time he could not accept, and he brings the team's form with him."),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation between two neighbors.",
        "voices": {"Woman": "F-UK", "Man": "M-AU"},
        "script": [
            ("Woman", "Hi, sorry to bother you. I'm Yasmin, from the flat upstairs. I think this box is yours. It "
                      "was outside my door when I got home."),
            ("Man", "Oh! That must be the desk lamp I ordered. The tracking page said it was delivered on Monday, "
                    "and I couldn't find it anywhere."),
            ("Woman", "The driver must have mixed up Three B and Two B. It happened to me last month, too."),
            ("Man", "Really? Maybe the numbers on our doors are hard to read from the stairs."),
            ("Woman", "Could be. Mine is half hidden behind a plant, actually."),
            ("Man", "Well, I'm going to ask the building manager for bigger ones. Thanks so much for bringing it "
                    "down."),
            ("Woman", "No trouble at all."),
        ],
        "questions": [
            q("What can be inferred about the man?",
              "He lives in the flat above the woman's.",
              "He had not noticed that his order was missing.",
              "He has already asked the manager for bigger numbers.",
              "He lives on a lower floor than the woman.",
              "D", "inference",
              "The woman is 'from the flat upstairs', so the man lives below her, not above. He had looked "
              "for the lamp ('I couldn't find it anywhere'), and he is only now 'going to ask the building "
              "manager for bigger ones'."),
            q("What does the man intend to do about the problem?",
              "Move the plant that hides a number",
              "Ask for door numbers that are easier to see",
              "Complain to the delivery company",
              "Check the tracking page for his next order",
              "B", "detail",
              "'I'm going to ask the building manager for bigger ones', meaning the numbers that are 'hard to "
              "read from the stairs'. The plant is in front of the woman's number, not his."),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation between a student and a professor.",
        "voices": {"Man": "M-UK", "Woman": "F-US"},
        "script": [
            ("Man", "Professor Hartmann, do you have a minute? I missed the quiz this morning."),
            ("Woman", "I noticed. What happened, Callum?"),
            ("Man", "My bus broke down halfway to campus, and we waited forty minutes for another one. I took a "
                    "photo of the notice the bus company posted, if that helps."),
            ("Woman", "It does, thank you. Well, things like that can't be helped. Now, I don't give the same "
                      "quiz twice, but you can take a different version."),
            ("Man", "That's fair. When could I do it?"),
            ("Woman", "During my office hours tomorrow, at three. It covers the same two chapters."),
            ("Man", "I'll be there. And I think I'll start catching the earlier bus."),
            ("Woman", "On quiz days, that's probably wise."),
        ],
        "questions": [
            q("Why does the man mention a photo?",
              "To back up his account of what happened",
              "To ask the professor to contact the bus company",
              "To show that he reached campus during the quiz",
              "To explain why he will take an earlier bus",
              "A", "function",
              "He offers the photo of the bus company's notice 'if that helps', and the professor answers, 'It "
              "does, thank you': it is evidence that the bus really broke down."),
            q("What will the man do tomorrow at three?",
              "Retake the quiz that the class took this morning",
              "Show the professor the bus company's notice",
              "Take a quiz on two chapters he has not yet studied",
              "Take a new quiz on the same material",
              "D", "inference",
              "'I don't give the same quiz twice, but you can take a different version', and 'It covers the "
              "same two chapters.' The questions are new; the chapters are not."),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation at a bakery.",
        "voices": {"Woman": "F-AU", "Man": "M-UK"},
        "script": [
            ("Woman", "Hello. I'd like to order a cake for Saturday. It's for my grandmother's eightieth "
                      "birthday."),
            ("Man", "How lovely. How many people does it need to feed?"),
            ("Woman", "About twenty."),
            ("Man", "Then you'll want our large round one. We do chocolate, lemon, or carrot."),
            ("Woman", "She loves lemon. Could you write 'Happy Birthday, Nana' on top?"),
            ("Man", "Of course. That comes to forty-eight dollars, and we ask for half when you order."),
            ("Woman", "That's fine. Oh, one more thing. Two of the guests can't eat nuts."),
            ("Man", "No problem. There are no nuts in the lemon cake, and I'll put a note on the order anyway."),
            ("Woman", "Perfect. I'll pick it up on Saturday at ten."),
        ],
        "questions": [
            q("How much will the woman probably pay before she leaves the bakery today?",
              "Ten dollars",
              "Twenty dollars",
              "Twenty-four dollars",
              "Forty-eight dollars",
              "C", "inference",
              "The cake 'comes to forty-eight dollars, and we ask for half when you order'. She says, "
              "'That's fine.' Half of forty-eight is twenty-four; twenty is the number of guests and ten is "
              "the pick-up time."),
            q("Why does the woman mention that two guests cannot eat nuts?",
              "To ask for a second, smaller cake",
              "To change her order to another flavor",
              "To explain why she did not pick carrot",
              "To make sure her cake will suit them",
              "D", "function",
              "She raises it after choosing lemon, and the baker reassures her: 'There are no nuts in the "
              "lemon cake, and I'll put a note on the order anyway.' She chose lemon because her grandmother "
              "loves it, and she keeps that order."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement at a train station.",
        "voice": "M-AU",
        "script": (
            "Attention, please, passengers waiting for the nine forty-five service to Clearwater. This train is "
            "running about twenty-five minutes late because of a signal problem further up the line. It is now "
            "expected at ten past ten, and it will leave from platform six instead of platform two. Your tickets "
            "are still valid, and seat reservations have not changed. If you have a connection at Clearwater, "
            "please speak to a member of staff at the information desk. We are sorry for the delay to your "
            "journey."
        ),
        "questions": [
            q("What is the main purpose of the announcement?",
              "To explain how a signal on the line failed",
              "To tell passengers to reserve their seats again",
              "To give a train's new time and platform",
              "To send all Clearwater passengers to a desk",
              "C", "purpose",
              "The train is 'about twenty-five minutes late' and 'will leave from platform six instead of "
              "platform two'. Reservations 'have not changed', and only passengers with a connection are sent "
              "to the desk."),
            q("What should a passenger with a reserved seat who is ending the journey at Clearwater do?",
              "Ask staff for a different seat",
              "Wait on platform two until ten past ten",
              "Exchange the ticket for a later service",
              "Go to platform six and use the same seat",
              "D", "inference",
              "The train leaves 'from platform six instead of platform two', tickets 'are still valid, and seat "
              "reservations have not changed'. The desk is only for people with a connection at Clearwater."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement in a geology class.",
        "voice": "F-US",
        "script": (
            "One more thing before you go. Next Tuesday I'll be collecting your field notebooks for a quick "
            "check. Now, don't panic. I'm not grading your handwriting or your drawing skills. What I want to see "
            "is that every entry has a date, a location, and a labeled sketch. Just those three things. If an "
            "entry is missing one of them, add it this weekend, but please don't copy old pages out again to make "
            "them look neat. A messy notebook from the field is worth more to me than a clean copy. You'll get "
            "them back on Thursday, in time for our trip to the quarry."
        ),
        "questions": [
            q("What is the professor mainly doing?",
              "Reminding students what to bring to the quarry",
              "Explaining what she will look for in the notebooks",
              "Telling students how their sketches will be graded",
              "Asking students to rewrite any untidy entries",
              "B", "main_idea",
              "She will collect the notebooks 'for a quick check' and names the three things every entry needs. "
              "She is 'not grading' drawing skills and asks students not to copy pages out again."),
            q("What does the professor imply about a notebook with untidy pages?",
              "It should be copied out neatly by Tuesday.",
              "It is fine as long as no entry lacks anything.",
              "It will lose points for its poor drawings.",
              "It will be kept until after the quarry trip.",
              "B", "inference",
              "She checks only for 'a date, a location, and a labeled sketch' and says, 'A messy notebook from "
              "the field is worth more to me than a clean copy.' The notebooks come back on Thursday, before "
              "the trip."),
        ],
    },
    {
        "type": "talk",
        "subject": "Meteorology",
        "voice": "M-US",
        "script": (
            "OK, so last time we talked about ordinary thunderstorms. Today, something much bigger: hurricanes. "
            "And I want you to think of a hurricane as an engine. Like any engine, it needs fuel. So what's the "
            "fuel? It's warm ocean water. The sea surface has to be at least about twenty-seven degrees Celsius. "
            "That's why these storms are born in the tropics, in late summer and early fall, when the ocean is "
            "at its warmest. Here's what happens. Warm, wet air rises from the sea surface. As it rises, it "
            "cools, and the water vapor in it turns into cloud droplets. Now, this is the key step. When vapor "
            "turns into liquid, it gives off heat. That heat warms the air around it, so the air rises even "
            "faster, and more wet air gets pulled in below to replace it. You see? The storm feeds itself. Now, "
            "why does it spin? That comes from the rotation of the Earth, which bends the path of the moving "
            "air. Interestingly, that effect is too weak right at the equator, so hurricanes don't form there. "
            "And what stops the engine? Well, take away the fuel. Once a hurricane moves over land or over "
            "cooler water, its supply of warm, wet air is cut off, and it gradually weakens."
        ),
        "questions": [
            q("What is the talk mainly about?",
              "How a hurricane starts, grows and dies down",
              "Why hurricanes are stronger than thunderstorms",
              "How the Earth's rotation creates tropical storms",
              "Why warm oceans now produce more storms",
              "A", "main_idea",
              "The professor explains the fuel, the rising air by which 'the storm feeds itself', the spin and "
              "what finally weakens it. The Earth's rotation explains only the spin."),
            q('Why does the professor say, "The storm feeds itself"?',
              "To explain why hurricanes travel toward land",
              "To show that a formed hurricane no longer needs warm water",
              "To describe how the Earth's rotation keeps it turning",
              "To sum up a cycle in which rising air draws in more fuel",
              "D", "function",
              "It follows the 'key step': released heat makes the air rise 'even faster, and more wet air gets "
              "pulled in below to replace it'. Later he says the storm weakens once the warm, wet air is cut "
              "off."),
            q("According to the professor, why do hurricanes not form at the equator?",
              "The Earth's rotation has too little effect there.",
              "The sea surface is below twenty-seven degrees there.",
              "Rising air cools too quickly there.",
              "Storms there are cut off from wet air.",
              "A", "detail",
              "The spin comes from the Earth's rotation, and 'that effect is too weak right at the equator, so "
              "hurricanes don't form there'."),
            q("Based on the talk, which of the following would most likely make a hurricane lose strength?",
              "Crossing a stretch of unusually warm ocean",
              "Drawing in more wet air beneath the rising air",
              "Drifting from tropical water over a cooler sea",
              "Giving off more heat as vapor turns to droplets",
              "C", "inference",
              "'Once a hurricane moves over land or over cooler water, its supply of warm, wet air is cut off, "
              "and it gradually weakens.' The other three all supply the 'engine' with fuel."),
        ],
    },
    {
        "type": "talk",
        "subject": "Art history",
        "voice": "F-UK",
        "script": (
            "Take a look at these two paintings. The one on the left is from the thirteen hundreds. Notice "
            "anything odd? The most important figure is huge, even though he's standing at the back, and the "
            "buildings look as if they might slide off the wall. Now the one on the right, painted about a "
            "century later. Suddenly you feel you could walk into the room. So what changed? Painters didn't "
            "simply get better at drawing. They learned a system, and we call it linear perspective. The idea is "
            "simple. Lines that are parallel in real life, like the edges of a road, seem to come together as "
            "they move away from you. In a painting, they meet at a single spot called the vanishing point. And "
            "the farther away an object is, the smaller you paint it. We usually give the credit to an "
            "architect, Filippo Brunelleschi, working in Florence in the early fourteen hundreds. He painted a "
            "building in his city so accurately that people standing in front of it could compare the two, and "
            "they matched. Some years later, another architect, Leon Battista Alberti, wrote the rules down, so "
            "any painter could learn them. Alberti said a painting should be like an open window. And for the "
            "next four hundred years or so, that's pretty much what European painting tried to be."
        ),
        "questions": [
            q("What is the main topic of the talk?",
              "How two architects designed buildings in Florence",
              "A system that let painters create a sense of depth",
              "Why early painters drew important figures large",
              "Why painters began comparing pictures with buildings",
              "B", "main_idea",
              "The talk introduces linear perspective, the 'system' that makes you feel 'you could walk into the "
              "room', and tells who worked it out and who wrote it down."),
            q("Why does the professor show the two paintings at the start of the talk?",
              "To prove that later painters simply drew with more skill",
              "To let students see the difference perspective made",
              "To compare two works that Brunelleschi painted",
              "To show how a road looks different from a room",
              "B", "function",
              "In the older picture the buildings 'look as if they might slide off the wall'; in the later one "
              "'you feel you could walk into the room'. She then asks 'So what changed?' and answers that "
              "painters 'didn't simply get better at drawing. They learned a system.'"),
            q("What does the professor imply about painters in the thirteen hundreds?",
              "They lacked the drawing ability of later painters.",
              "They knew the rules of perspective but ignored them.",
              "They sized figures by importance, not by distance.",
              "They avoided showing buildings in their pictures.",
              "C", "inference",
              "In the older painting 'the most important figure is huge, even though he's standing at the "
              "back', whereas under perspective 'the farther away an object is, the smaller you paint it'. The "
              "rules of perspective were worked out and written down only in the following century."),
            q("According to the professor, what happens at the vanishing point of a painting?",
              "Lines that are parallel in reality come together.",
              "Objects far from the viewer are shown full size.",
              "The most important figure is placed there.",
              "The painting begins to look like an open window.",
              "A", "detail",
              "Parallel lines 'seem to come together as they move away from you. In a painting, they meet at a "
              "single spot called the vanishing point.'"),
        ],
    },
]

LISTENING_LOWER = [
    lcr("F-UK", "Excuse me, where is the computer room?",
        "It opens at nine o'clock.",
        "Yes, I have a new computer.",
        "Next to the main office.",
        "The computers are very fast.",
        "C", "'Where' needs a place. 'It opens at nine o'clock' answers 'when'."),
    lcr("M-US", "How much does a cup of tea cost here?",
        "I drink two cups a day.",
        "Two dollars, I think.",
        "Yes, I like green tea.",
        "It's very hot in here today.",
        "B", "'How much does it cost?' asks for a price. 'Two cups a day' answers 'how many'."),
    lcr("F-AU", "Can you help me move this table to the window?",
        "I moved here in May.",
        "The window is open.",
        "Sure. Let me take this end.",
        "It's a very nice table.",
        "C", "A request for help is accepted with 'Sure'. The other replies talk about moving house, the window "
             "and the table, but do not answer the request."),
    lcr("M-UK", "Have you paid the electricity bill yet?",
        "The lights are in the kitchen.",
        "It was forty dollars last month.",
        "She gets paid every month.",
        "Not yet. I'll do it tonight.",
        "D", "A yes/no question about something the listener had to do. Only 'Not yet. I'll do it tonight' "
             "answers it; 'It was forty dollars last month' answers 'how much', and 'She gets paid' is about another person's salary."),
    lcr("F-US", "Happy birthday, Ana! This is for you.",
        "Yes, I can do it for you.",
        "You're welcome, Ana.",
        "Oh, thank you! That's so kind.",
        "I bought it for my sister.",
        "C", "The speaker is giving a present, and the natural reply is thanks. 'You're welcome' is what the "
             "giver says."),
    lcr("M-AU", "Is it still raining? I want to walk home.",
        "No, it stopped an hour ago.",
        "It rained a lot last winter.",
        "My home is near the station.",
        "It's a twenty-minute walk.",
        "A", "A yes/no question about the weather now. Only the key answers it; the others are about last "
             "winter, where home is and how long the walk takes."),
    lcr("F-UK", "Who teaches your art class on Mondays?",
        "In Room 5, upstairs.",
        "Mr. Banerjee. He's great.",
        "For about two years.",
        "We paint with watercolors.",
        "B", "'Who' needs a person. The other replies answer 'where', 'how long' and 'what do you do'."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between two students.",
        "voices": {"Man": "M-UK", "Woman": "F-AU"},
        "script": [
            ("Man", "Hi, Sofia. Are you going to watch the football match on Saturday?"),
            ("Woman", "The one against North College? Yes! What time does it start?"),
            ("Man", "At three o'clock. But I want to get there early to find good seats."),
            ("Woman", "Good idea. How much are the tickets?"),
            ("Man", "They're free for students. You just show your student card."),
            ("Woman", "Great. Shall we meet at the main gate at two thirty?"),
            ("Man", "OK. And bring a jacket. It gets cold in the stadium."),
            ("Woman", "I will. See you on Saturday!"),
        ],
        "questions": [
            q("Why does the man want to arrive early?",
              "To get good places to sit",
              "To buy tickets at the main gate",
              "To pick up a student card",
              "To meet the North College team",
              "A", "detail",
              "'I want to get there early to find good seats.' The tickets are free for students."),
            q("What time will the two students meet?",
              "At three o'clock",
              "At two thirty",
              "At three thirty",
              "At two o'clock",
              "B", "detail",
              "'Shall we meet at the main gate at two thirty?' 'OK.' Three o'clock is when the match "
              "starts."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement at a swimming pool.",
        "voice": "F-US",
        "script": (
            "Good morning, swimmers, and welcome to Hillside Pool. Please listen to a few rules. First, take a "
            "shower before you get into the water. Second, please walk. Do not run next to the pool, because the "
            "floor is wet. Third, food and drinks stay in the café area. And one more thing: the deep end is only "
            "for good swimmers. If you are not sure, ask a lifeguard. The pool closes at eight tonight. Have a "
            "nice swim!"
        ),
        "questions": [
            q("What is the announcement mainly about?",
              "The opening of a new café",
              "Lessons for good swimmers",
              "Rules for people who use the pool",
              "A change in the closing time",
              "C", "main_idea",
              "'Please listen to a few rules', followed by rules about showers, running, food and the deep end."),
            q("What should people do if they are not sure about the deep end?",
              "Take a shower first",
              "Stay in the café area",
              "Walk next to the pool",
              "Talk to a lifeguard",
              "D", "detail",
              "'The deep end is only for good swimmers. If you are not sure, ask a lifeguard.'"),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement at a community center.",
        "voice": "M-AU",
        "script": (
            "Good evening, everyone. Here is some news from the front desk. The City Community Orchestra will "
            "give its spring concert next Friday at seven thirty, here in the main hall. Tickets go on sale "
            "tomorrow at the front desk. They cost twelve dollars, or eight dollars if you are a member of the "
            "center. Each person can buy up to four tickets, because the hall has only two hundred seats. Please "
            "don't wait until Friday. Last year, every ticket was sold in three days."
        ),
        "questions": [
            q("What is the announcement mainly about?",
              "Tickets for a concert at the center",
              "A music class for new members",
              "New hours at the front desk",
              "Free seats for orchestra members",
              "A", "main_idea",
              "The speaker gives the date of the orchestra's spring concert and explains when, where and for how "
              "much tickets are sold."),
            q("How much does a ticket cost for a member of the center?",
              "Three dollars",
              "Four dollars",
              "Twelve dollars",
              "Eight dollars",
              "D", "detail",
              "'They cost twelve dollars, or eight dollars if you are a member of the center.' Four is the "
              "number of tickets one person can buy."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement at a shopping mall.",
        "voice": "M-US",
        "script": (
            "Attention, shoppers. A small black backpack was found this afternoon near the escalators on the "
            "second floor. There is a red water bottle in the side pocket. If this is your backpack, please come "
            "to the customer service desk on the ground floor, next to the bookstore. You will need to tell us "
            "what is inside. The desk is open until nine o'clock tonight. Thank you."
        ),
        "questions": [
            q("What is the announcement about?",
              "A sale on backpacks at the bookstore",
              "A water bottle left at the service desk",
              "A new desk on the second floor",
              "A bag that was found in the mall",
              "D", "main_idea",
              "'A small black backpack was found', and its owner is asked to come and collect it."),
            q("Where should the owner of the backpack go?",
              "To the escalators on the second floor",
              "To the desk beside the bookstore",
              "To the bookstore on the second floor",
              "To the main entrance of the mall",
              "B", "detail",
              "'Please come to the customer service desk on the ground floor, next to the bookstore.' The "
              "escalators are where the bag was found."),
        ],
    },
]

LISTENING_UPPER = [
    lcr("M-UK", "I don't suppose you'd be up for proofreading my cover letter tonight?",
        "Thanks, I'd really appreciate a second pair of eyes.",
        "Send it over. I'm free after nine.",
        "I suppose they'll let you know within a week.",
        "It's addressed to the hiring manager, isn't it?",
        "B", "'I don't suppose you'd be up for...' is a hesitant request, and the key agrees to it. 'Thanks, "
             "I'd really appreciate a second pair of eyes' is what the person asking would say; the others are "
             "about hearing back from an employer and about the address."),
    lcr("F-US", "Rumor has it the midterm's being pushed back a week.",
        "Really? I can't possibly be ready a week early.",
        "So that's why everyone did so poorly on it.",
        "I pushed mine back against the wall.",
        "What a relief. I'm way behind.",
        "D", "'Pushed back' means postponed, so the news is welcome to someone who is behind. 'A week early' "
             "gets the direction wrong, the second reply treats the exam as already taken, and the third takes "
             "the phrase literally."),
    lcr("M-AU", "You'd think they'd have fixed the heating in this library by now.",
        "I know. I've kept my coat on all day.",
        "Yes, it's so much warmer since they did.",
        "Good idea. I'll turn it down a little.",
        "By now, I'd say about two hours.",
        "A", "'You'd think they'd have...' is a complaint that something has still not been done, and the key "
             "agrees with it. 'Warmer since they did' assumes the repair was made, and 'Good idea' answers a "
             "suggestion nobody made."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between two students.",
        "voices": {"Woman": "F-AU", "Man": "M-US"},
        "script": [
            ("Woman", "Have you heard anything from Dmitri about his section of the report?"),
            ("Man", "Not a word. He said he'd upload it on Sunday, and it's now Wednesday."),
            ("Woman", "That's the second time. I'm tempted to just write it myself and be done with it."),
            ("Man", "I get that, but then he gets credit for our work. And honestly, we don't know what's going "
                    "on with him."),
            ("Woman", "True. He did seem pretty stretched at the last meeting. Didn't he mention taking on extra "
                      "shifts?"),
            ("Man", "He did. Look, why don't we ask him straight out? Give him until Friday, and offer to split "
                    "his part if he's swamped."),
            ("Woman", "And if Friday comes and goes?"),
            ("Man", "Then we bring Professor Mensah into it. But I'd rather not go over his head before we've "
                    "even asked."),
            ("Woman", "Fair enough. I'll message him now."),
        ],
        "questions": [
            q("What is the man's attitude toward the woman's idea of writing the section herself?",
              "He agrees that it is the quickest way out.",
              "He worries that it would upset the professor.",
              "He understands the urge but sees a cost to them.",
              "He doubts that she knows the topic well.",
              "C", "attitude",
              "'I get that, but then he gets credit for our work.' He sympathizes with her impatience and then "
              "names what they would lose."),
            q('What does the man mean when he says, "I\'d rather not go over his head before we\'ve even asked"?',
              "The task may be more than Dmitri can manage right now.",
              "The professor should not be told even if Friday passes.",
              "They should wait for the professor to notice the delay.",
              "Dmitri should be approached before the professor is.",
              "D", "function",
              "To go over someone's head is to take a problem to someone higher up without first dealing with "
              "the person concerned. The man will 'bring Professor Mensah into it' only if Friday passes; "
              "first he wants to 'ask him straight out'."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement from a university scholarship office.",
        "voice": "F-UK",
        "script": (
            "Good afternoon. This is a notice for anyone applying for next year's scholarships. As of March "
            "first, paper applications will no longer be accepted. Everything now goes through the new online "
            "portal, which you can reach from the Scholarship Office home page. You'll need to upload three "
            "things: an academic transcript, a personal statement of no more than five hundred words, and one "
            "letter of recommendation. Please note that the portal will not let you submit until all three are "
            "attached, so do chase up your referee in good time. Applications already started on paper must be "
            "entered again online. The deadline remains April fifteenth."
        ),
        "questions": [
            q("What is the main purpose of the announcement?",
              "To announce that the deadline has been changed",
              "To explain a change in how applications are handed in",
              "To introduce three scholarships offered next year",
              "To remind referees to send their letters by post",
              "B", "purpose",
              "Paper applications end and 'everything now goes through the new online portal'. The deadline "
              "'remains' the same, and 'three' refers to the documents to upload."),
            q('What does the speaker imply when she tells students to "chase up your referee in good time"?',
              "A late letter would hold up the whole application.",
              "Referees must upload letters from their own accounts.",
              "Letters of over five hundred words will be refused.",
              "The portal closes to referees on March first.",
              "A", "inference",
              "'The portal will not let you submit until all three are attached, so do chase up your referee': "
              "without the letter nothing can be sent. The word limit applies to the personal statement."),
        ],
    },
    {
        "type": "talk",
        "subject": "Biology",
        "voice": "F-US",
        "script": (
            "If you've ever watched an octopus on a reef, you'll know it can vanish in front of your eyes. One "
            "moment it's brown, the next it's the exact pattern of the rock behind it. And we're talking well "
            "under a second. So how on earth does it manage that? The secret is in the skin, which is packed "
            "with thousands of tiny organs called chromatophores. Picture each one as a little elastic bag of "
            "pigment, with a ring of muscles around it. When those muscles tighten, they stretch the bag out "
            "flat, and you see a spot of color. When they relax, the bag shrinks to a dot you can barely see. "
            "Now, here's the crucial part. Each of those muscles is wired straight to the brain. In many other "
            "animals that change color, the signal is chemical. It travels in the blood, so it's slow. The "
            "octopus uses nerves, and that's why the change is practically instant. But there's a twist, and "
            "frankly, it still bothers researchers. As far as we can tell, octopuses are color-blind. Their eyes "
            "have just one kind of light-detecting cell. So how do they match colors they can't see? One "
            "suggestion is that the skin itself detects light. It's an attractive idea, but I'd call it unproven "
            "for now."
        ),
        "questions": [
            q("What is the talk mainly about?",
              "Why octopuses need camouflage on a reef",
              "What lies behind an octopus's rapid color change",
              "How octopus skin detects light without eyes",
              "Why chemical signals are slower than nerves",
              "B", "main_idea",
              "The professor asks 'how on earth does it manage that?' and explains the chromatophores and the "
              "nerves that control them. Light-detecting skin is only a suggestion at the end."),
            q('Why does the professor describe a chromatophore as "a little elastic bag of pigment"?',
              "To explain why the pigment travels through the blood",
              "To show that octopus skin stretches more than other skin",
              "To help students picture how stretching reveals color",
              "To suggest that each organ holds several pigments",
              "C", "function",
              "The image prepares the next two sentences: when the muscles tighten 'they stretch the bag out "
              "flat, and you see a spot of color'; when they relax 'the bag shrinks to a dot'."),
            q("Why does the professor mention other animals that change color?",
              "To show that color change is common among sea animals",
              "To argue that chemical signals are more exact than nerves",
              "To explain where an octopus's pigment comes from",
              "To bring out why nerve control makes the octopus fast",
              "D", "function",
              "In many other animals the signal 'travels in the blood, so it's slow. The octopus uses nerves, "
              "and that's why the change is practically instant.' The contrast explains the speed."),
            q("What would the professor most likely say about the claim that octopus skin can sense light?",
              "It explains why octopuses are color-blind.",
              "It has been ruled out by studies of their eyes.",
              "It is a promising answer that still lacks proof.",
              "It shows that their eyes play no part in camouflage.",
              "C", "attitude",
              "'It's an attractive idea, but I'd call it unproven for now.'"),
        ],
    },
    {
        "type": "talk",
        "subject": "Anthropology",
        "voice": "M-UK",
        "script": (
            "Let me start with a confession. Last week a neighbor brought me a jar of homemade jam, and my first "
            "thought wasn't 'how nice.' It was, 'Now I owe her something.' Well, according to the French scholar "
            "Marcel Mauss, that reaction is the whole point. In a famous essay from the nineteen twenties, Mauss "
            "argued that there's no such thing as a free gift. A gift carries three duties: to give, to accept, "
            "and, sooner or later, to give something back. Some of his best-known evidence came from the "
            "Trobriand Islands, near New Guinea. There, men sailed long distances to exchange shell necklaces "
            "and armbands with partners on other islands. Now, these objects were of no practical use. Nobody "
            "kept one for long, either. You held it for a while, then passed it on. So what was the point? The "
            "point was the partnership itself. Each exchange renewed a bond between two people, sometimes for "
            "life, and ordinary trade in food and tools followed along behind it. Compare that with buying "
            "something in a shop. You pay, you leave, and you and the cashier are even. A gift does the "
            "opposite. It leaves a debt hanging, and that debt is precisely what holds people together. So the "
            "next time you get a present you didn't ask for, well, you'll know what you've signed up for."
        ),
        "questions": [
            q("What is the talk mainly about?",
              "How Trobriand Islanders made and traded shell jewelry",
              "Why buying is replacing giving in modern societies",
              "The view that gifts bind people through obligation",
              "How Mauss collected his evidence on Pacific islands",
              "C", "main_idea",
              "Mauss's argument is that a gift creates duties, and the resulting debt 'is precisely what holds "
              "people together'. The islands are his evidence, not the topic."),
            q("Why does the professor mention the jar of jam?",
              "To give a personal instance of the duty Mauss described",
              "To show that homemade gifts mean more than bought ones",
              "To admit that he seldom returns his neighbors' gifts",
              "To contrast a neighbor's gift with island exchanges",
              "A", "function",
              "His first thought was 'Now I owe her something', and he says 'that reaction is the whole point' "
              "of Mauss's argument."),
            q("What does the professor imply about the shell necklaces and armbands?",
              "They served as money for buying food and tools.",
              "They were prized because owners kept them for life.",
              "They lost their meaning once ordinary trade began.",
              "They mattered for the ties they kept alive.",
              "D", "inference",
              "They 'were of no practical use' and nobody kept one for long: 'The point was the partnership "
              "itself. Each exchange renewed a bond between two people.' It is the bond, not the object, that "
              "could last for life, and ordinary trade 'followed along behind'."),
            q('What does the professor mean when he says, "You\'ll know what you\'ve signed up for"?',
              "Students should turn down presents they did not ask for.",
              "A gift is an agreement that both sides must sign.",
              "Taking a present commits you to giving one in return.",
              "Unwanted presents are best passed on to someone else.",
              "C", "function",
              "The remark applies Mauss's third duty, 'sooner or later, to give something back', to the "
              "students: a gift 'leaves a debt hanging'. 'Signed up for' is a figure of speech."),
        ],
    },
]

# ===============================================================================================================
# WRITING
# ===============================================================================================================
WRITING = {
    "build": [
        build("Is your brother coming to the game with us?",
              "I doubt it. He does not like watching sports at all.",
              ["he", "does not", "like", "watching", "sports at all"], "negation", prefix="I doubt it."),
        build("I can't log in to the course website.",
              "Have you tried changing your password?",
              ["have you", "tried", "changing", "your", "password"], "yes_no_question"),
        build("I finally bought a bike for getting to campus.",
              "How often do you plan to ride it?",
              ["how often", "do you", "plan", "to ride", "it"], "wh_question"),
        build("How was the second exam?",
              "It was much harder than the first one.",
              ["it was", "much", "harder", "than", "the first", "one"], "comparison"),
        build("I don't have a car to get to the airport.",
              "You can catch the shuttle from the student center.",
              ["can catch", "the shuttle", "from", "the student", "center"], "modal", prefix="You"),
        build("My cousin is moving to Toronto next month.",
              "Has she already found a place to live?",
              ["has she", "already found", "a place", "to live"], "perfect", extra="did she"),
        build("Why is the gym closed this week?",
              "It is being painted and will reopen on Monday.",
              ["it is", "being", "painted", "and will", "reopen on Monday"], "passive"),
        build("The syllabus doesn't say much about the final project.",
              "I wonder whether we have to work in groups.",
              ["I wonder", "whether", "we", "have to", "work", "in groups"], "embedded_question",
              extra="do we"),
        build("Which section of the writing course did you pick?",
              "I chose the one that fits best with my work schedule.",
              ["the one", "that", "fits best", "with"], "relative_clause",
              prefix="I chose", suffix="my work schedule", extra="what"),
        build("I emailed the landlord twice about the broken window.",
              "What will you do if he does not reply by Friday?",
              ["if", "he", "does not", "reply"], "conditional",
              prefix="What will you do", suffix="by Friday"),
    ],
    "email": {
        "scenario": (
            "You booked a mock job interview at your university's career center for Thursday at 2:00 p.m. "
            "Yesterday, your statistics professor announced that the midterm exam has been moved to the same "
            "time. The practice is important to you because you have a real interview for a summer internship in "
            "two weeks. You decide to write to the career adviser, Ms. Rao."
        ),
        "to": "Ms. Rao",
        "subject": "Mock interview on Thursday",
        "bullets": [
            "Explain the problem with your appointment.",
            "Suggest another time for the mock interview.",
            "Ask how you should prepare for it.",
        ],
        "model": """
Dear Ms. Rao,

I am writing about the mock interview that I booked with you for this Thursday at 2:00 p.m. Unfortunately, my statistics professor announced yesterday that our midterm exam has been moved to exactly that time, so I will not be able to come. I am sorry for the short notice.

I would still very much like to do the practice interview, because I have a real interview for a summer internship in two weeks. Would it be possible to meet on Friday morning, or at any time next Monday or Tuesday afternoon? I have no classes then.

Finally, could you tell me how I should prepare? For example, should I send you my résumé and the internship description in advance, and should I dress as I would for the real interview?

Thank you very much for your understanding.

Best regards,
Mateo Fernandes
""".strip(),
    },
    "discussion": {
        "course": "education technology",
        "professor": {
            "name": "Dr. Halvorsen",
            "post": (
                "This week we are examining how digital devices affect learning in the classroom. Some "
                "universities, and many individual instructors, now ask students to put away laptops and phones "
                "during lectures. They argue that screens distract both the user and the people sitting nearby. "
                "Others reply that devices are essential tools for taking notes and looking things up. I would "
                "like to know where you stand. Should laptops and phones be banned in lecture halls? Why or why "
                "not?"
            ),
        },
        "students": [
            {
                "name": "Yuki",
                "post": (
                    "I support a ban. Whenever the person in front of me opens a shopping site or a game, I end "
                    "up watching that screen instead of the professor, even though I don't want to. A lecture "
                    "lasts only an hour or so. Everyone can manage that long with a pen and paper, and we would "
                    "all pay more attention."
                ),
            },
            {
                "name": "Emeka",
                "post": (
                    "I disagree with a ban. I type much faster than I write, and I keep my notes in folders that "
                    "I can search before exams. Some students also depend on a device to enlarge the slides or to "
                    "record the lecture. We are adults, and we should be trusted to decide how we learn best."
                ),
            },
        ],
        "model": (
            "I do not think laptops and phones should be banned completely, but I would treat the two devices "
            "differently. Yuki is right that a screen showing a game pulls everyone's eyes toward it, and that "
            "problem is real. However, as Emeka says, many students take better notes on a laptop, and some need "
            "one to follow the slides. A total ban would punish them for other people's habits. My suggestion is "
            "a simple seating rule: students who use laptops sit in the back rows or along the sides, where their "
            "screens are not in front of anyone, and phones stay in bags unless the professor asks the class to "
            "use them, for example for a quick poll. In my experience, the phone is the bigger danger because of "
            "its constant notifications, while a laptop is mostly a tool. A rule like this protects students who "
            "are easily distracted without taking a useful tool away from the others."
        ),
    },
}

# ===============================================================================================================
# SPEAKING
# ===============================================================================================================
SPEAKING = {
    "repeat": {
        "scenario": (
            "You are learning how to welcome guests at a hotel front desk. Listen to your manager and repeat "
            "what he says. Repeat only once."
        ),
        "picture": "A hotel lobby with a front desk, elevators beside a small gift shop and a dining room behind "
                   "glass doors.",
        "voice": "M-AU",
        "sentences": [
            "Good evening, and welcome to our hotel.",
            "May I see your passport or photo ID?",
            "Your room is on the fifth floor, at the end of the hallway.",
            "Breakfast is served from six thirty until ten in the dining room.",
            "The elevators are just behind you, next to the gift shop.",
            "If you need extra towels or pillows, just call the front desk and we'll bring them up right away.",
            "Please remember that checkout is at eleven, although we can store your bags if you leave later.",
        ],
    },
    "interview": {
        "topic": "music listening habits",
        "scenario": (
            "You have agreed to take part in a research study about music listening habits. You will have a "
            "short online interview with a researcher. The researcher will ask you some questions."
        ),
        "voice": "F-UK",
        "questions": [
            {
                "kind": "event",
                "q": (
                    "Thank you for joining me today. To start, please tell me about the last time you listened "
                    "to music. Where were you, what were you listening to, and why did you choose it?"
                ),
                "model": (
                    "The last time I listened to music was this morning on the bus to campus. The ride takes "
                    "about twenty-five minutes, and I almost always put my headphones on as soon as I sit down. "
                    "Today I listened to a playlist of quiet piano music, because I had a presentation in my "
                    "first class and I wanted to feel calm. Usually I prefer pop songs with a strong beat, but "
                    "when I am nervous, music without words helps me organize my thoughts. By the time I got off "
                    "the bus, I felt much more relaxed and ready to speak."
                ),
            },
            {
                "kind": "life",
                "q": (
                    "Some people like to have music playing while they study or work. Others need silence to "
                    "concentrate. Which is true for you, and why?"
                ),
                "model": (
                    "It depends on the task, but most of the time I need silence. When I read a difficult "
                    "chapter or write an essay, songs with lyrics pull my attention away, because I start "
                    "following the words instead of my own ideas. I have tried it many times, and I always work "
                    "more slowly. However, for simple tasks, such as copying my notes or cleaning up my files, I "
                    "enjoy having music on. It makes boring work feel shorter. So my rule is easy: silence for "
                    "thinking and music for routine jobs."
                ),
            },
            {
                "kind": "opinion",
                "q": (
                    "Now I'd like to hear your opinion. Some people say that wearing headphones in public places "
                    "makes people less friendly and less aware of others. Do you agree or disagree? Why?"
                ),
                "model": (
                    "I partly disagree. It is true that someone wearing headphones is less likely to start a "
                    "conversation with a stranger, and sometimes people do not notice that another person needs "
                    "to get past them. But I do not think this makes them unfriendly. On a crowded train, most "
                    "people would not talk to each other anyway. Headphones simply give them a little private "
                    "space in a noisy place, and that can make them calmer and more patient. The important thing "
                    "is to stay aware, for example by keeping the volume low and taking the headphones off when "
                    "someone speaks to you."
                ),
            },
            {
                "kind": "opinion",
                "q": (
                    "Here is my last question. Do you think every school should require students to learn a "
                    "musical instrument? Why or why not?"
                ),
                "model": (
                    "I think schools should give every student the chance to learn an instrument, but I would "
                    "not require it for more than a year or two. Learning an instrument teaches patience, because "
                    "you improve only through regular practice, and playing in a group teaches students to "
                    "listen to each other. For those reasons, one or two years of lessons in primary school "
                    "would be valuable for everyone. After that, students should be free to choose. If teenagers "
                    "are forced to continue with an instrument they dislike, the lessons become a punishment, "
                    "and that time could be spent on art, sports, or another skill."
                ),
            },
        ],
    },
}

FORM = {
    "number": 5,
    "theme": "Umami and paper money; hurricanes, perspective, octopus skin, the gift",
    "reading": {"router": READING_ROUTER, "lower": READING_LOWER, "upper": READING_UPPER},
    "listening": {"router": LISTENING_ROUTER, "lower": LISTENING_LOWER, "upper": LISTENING_UPPER},
    "writing": WRITING,
    "speaking": SPEAKING,
}
