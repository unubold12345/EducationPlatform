"""TOEFL iBT practice test 04. Structure follows form01.py (see AUTHORING.md)."""

from common import build, lcr, q

# ===============================================================================================================
# READING
# ===============================================================================================================
READING_ROUTER = [
    {
        "type": "complete_words",
        "subject": "Biology",
        "text": (
            "The immune system is the body's defense against bacteria, viruses, and other causes of disease. "
            "White bl[ood] cells tra[vel] through t[he] body a[nd] search f[or] anything th[at] does n[ot] belong. "
            "Some of these cells des[troy] the inv[ader] directly, wh[ile] others produce antibodies that mark it "
            "for removal. "
            "After an infection, the body keeps special cells that remember the germ, so it can respond faster "
            "the next time."
        ),
    },
    {
        "type": "complete_words",
        "subject": "Environmental science",
        "text": (
            "Renewable energy comes from natural sources that are constantly renewed, such as sunlight, wind, and "
            "flowing water. "
            "Unlike co[al] and o[il], these sou[rces] will n[ot] run o[ut] in t[he] future. "
            "They al[so] release f[ar] less car[bon] dioxide wh[en] they are used to make electricity. "
            "However, sunshine and wind are not constant, so engineers are developing larger batteries that can "
            "store electricity until it is needed."
        ),
    },
    {
        "type": "daily_life",
        "format": "notice",
        "heading": "Read a notice.",
        "text": """
NOTICE: STREET CLEANING ON ALDER STREET

City crews will wash Alder Street between Fifth Avenue and Ninth Avenue on Thursday, October 8, from 7:00 a.m. to noon. Parking is not allowed on either side of the street during these hours. Vehicles that are still on the street at 7:00 a.m. will be towed at the owner's expense. Residents with a zone permit may use the Marsh Road garage free of charge from 6:00 p.m. on Wednesday until noon on Thursday. Other drivers pay the regular rate.

Department of Public Works
""".strip(),
        "questions": [
            q("Why was the notice written?",
              "To explain how owners can get back a car that the city has towed",
              "To announce that the Marsh Road garage is now free for all drivers",
              "To ask residents to keep Alder Street clean until the crews arrive",
              "To tell drivers when a street must be kept clear of cars",
              "D", "purpose",
              "'Parking is not allowed on either side of the street during these hours', that is, Thursday from "
              "7:00 a.m. to noon. The garage is free only for residents with a permit, and nothing is said "
              "about collecting a towed car."),
            q("A resident with a zone permit leaves her car in the Marsh Road garage on Wednesday night. What "
              "does the notice say about her?",
              "She will be charged the regular garage rate.",
              "She may park there at no cost until Thursday noon.",
              "She must return the car to Alder Street by 7:00 a.m.",
              "She can keep the car there free for the rest of the week.",
              "B", "inference",
              "Permit holders 'may use the Marsh Road garage free of charge from 6:00 p.m. on Wednesday until "
              "noon on Thursday'. The regular rate is for 'other drivers', and 7:00 a.m. is when parking on "
              "Alder Street stops."),
        ],
    },
    {
        "type": "daily_life",
        "format": "email",
        "heading": "Read an email.",
        "text": """
To: Tomás Herrera
From: Brightwater Dental Care
Subject: Your appointment on June 16

Dear Mr. Herrera,

This message confirms your cleaning and checkup with Dr. Anand on Tuesday, June 16, at 2:30 p.m. Please arrive fifteen minutes early to update your patient form, and bring your insurance card.

Our office has moved since your last visit. We are now on the second floor of the Linden Building at 40 Canal Street. Parking behind the building is free for patients; simply give your license plate number to the receptionist.

If you need to change the time, call us at 555-0118 at least 48 hours in advance. Appointments changed or canceled later than that are charged a $40 fee.

We look forward to seeing you.

Brightwater Dental Care
""".strip(),
        "questions": [
            q("By what time should Mr. Herrera be at the office on June 16?",
              "2:00 p.m.",
              "2:15 p.m.",
              "2:30 p.m.",
              "2:45 p.m.",
              "B", "detail",
              "The appointment is at 2:30 p.m., and he is asked to 'arrive fifteen minutes early', so by 2:15."),
            q("What can be inferred about Mr. Herrera?",
              "He has been treated at this dental office before.",
              "He must phone the office to confirm his visit.",
              "He will pay $40 when he arrives for his checkup.",
              "He has to pay to park behind the Linden Building.",
              "A", "inference",
              "'Our office has moved since your last visit' shows that he has been a patient before. The "
              "message itself confirms the visit, the $40 is only for late changes, and parking 'is free for "
              "patients'."),
            q("Mr. Herrera calls on Monday, June 15, to move his appointment to another day. What will happen?",
              "He will be given a new time at no charge.",
              "He will have to fill in a new patient form.",
              "He will need to give his license plate number.",
              "He will have to pay a fee of $40.",
              "D", "inference",
              "Changes must be made 'at least 48 hours in advance', and Monday is less than 48 hours before "
              "Tuesday at 2:30 p.m.: 'Appointments changed or canceled later than that are charged a $40 "
              "fee.'"),
        ],
    },
    {
        "type": "daily_life",
        "format": "text_messages",
        "heading": "Read a chain of text messages.",
        "text": """
Nadia (3:05 p.m.): Hi Callum, my chemistry lab is running late today. Could we move our tutoring session from 4:00 to 5:30?
Callum (3:09 p.m.): I have soccer practice at 6:00, so 5:30 is too tight. How about tomorrow at 4:00 instead?
Nadia (3:11 p.m.): Tomorrow works. Same table on the third floor of the library?
Callum (3:12 p.m.): Yes. Bring the practice problems from Chapter 6. We'll start with those.
""".strip(),
        "questions": [
            q("Why does Callum suggest meeting tomorrow?",
              "A 5:30 session would be too close to his practice.",
              "His chemistry lab will not finish until this evening.",
              "The library table they use is taken until tomorrow.",
              "He needs a day to prepare the Chapter 6 problems.",
              "A", "inference",
              "'I have soccer practice at 6:00, so 5:30 is too tight.' The lab that is running late is Nadia's, "
              "and it is Nadia who must bring the Chapter 6 problems."),
            q("What can be inferred about Nadia and Callum?",
              "They take the same chemistry lab.",
              "They both play on the soccer team.",
              "They have met in the library before.",
              "They finished Chapter 6 last time.",
              "C", "inference",
              "Nadia asks, 'Same table on the third floor of the library?', so they have used that table "
              "before. The lab is hers alone, the practice is his alone, and Chapter 6 is where they will "
              "start."),
        ],
    },
    {
        "type": "daily_life",
        "format": "webpage",
        "heading": "Read a webpage.",
        "text": """
HARTWELL MUSEUM OF NATURAL HISTORY
Become a Member

Individual: $60 a year
Unlimited free admission for one adult, 10% off in the museum shop, and our monthly email newsletter.

Family: $110 a year
All Individual benefits for two adults and up to four children under 18, plus two free guest passes each year.

Student: $35 a year
All Individual benefits. A valid student ID must be shown at every visit.

Good to know:
- Membership begins on the day you join and lasts twelve months.
- Members enter special exhibitions at half price. These are not included in free admission.
- Members-only evenings are held on the first Friday of each month, 6:00 to 9:00 p.m.

Join online or at the ticket desk.
""".strip(),
        "questions": [
            q("Two adults buy one Family membership instead of two Individual memberships. How much less do "
              "they pay for the year?",
              "$10",
              "$25",
              "$50",
              "$60",
              "A", "inference",
              "Two Individual memberships cost $60 + $60 = $120, and a Family membership costs $110, which is "
              "$10 less."),
            q("What must a Student member do to see a special exhibition?",
              "Come on the first Friday evening of the month",
              "Use one of the two free guest passes",
              "Join again at the museum's ticket desk",
              "Show a student ID and pay half the price",
              "D", "inference",
              "A student ID 'must be shown at every visit', and 'Members enter special exhibitions at half "
              "price. These are not included in free admission.' Guest passes belong to the Family plan, and "
              "first Fridays are members-only evenings."),
            q("Which of the following is NOT part of an Individual membership?",
              "Entry to members-only evenings",
              "Half-price special exhibitions",
              "Free passes for guests",
              "Museum news by email",
              "C", "negative",
              "Guest passes come only with the Family plan ('plus two free guest passes'). The newsletter is "
              "listed under Individual, and the notes on special exhibitions and members-only evenings apply "
              "to all members."),
        ],
    },
    {
        "type": "academic",
        "subject": "Linguistics",
        "title": "Borrowed Words",
        "paragraphs": [
            "No language is built entirely from its own materials. When speakers of different languages trade, "
            "travel, or live side by side, words pass from one language to another. Linguists call these words "
            "loanwords, although the term is slightly misleading, since a borrowed word is never given back.",
            "Borrowing usually happens when a language lacks a name for something new. English speakers who first "
            "encountered foods such as sushi and yogurt simply adopted the Japanese and Turkish names along with "
            "the products. Borrowed words rarely stay unchanged, however. Their pronunciation is adjusted to fit "
            "the sound system of the new language, and their form may be shortened. In Japanese, for example, "
            "the English word \"television\" became terebi.",
            "Not all borrowing fills a gap. After the Norman Conquest of 1066, French was the language of "
            "England's rulers, and thousands of French words entered English even where native words already "
            "existed. This is why the animals in the field are called cow and sheep, both Old English words, "
            "while the meat on the table is beef and mutton, both from French. Borrowing, in other words, "
            "reflects prestige as well as need, and a language's vocabulary is a record of the peoples its "
            "speakers have met.",
        ],
        "questions": [
            q("What is the passage mainly about?",
              "The stages by which French replaced Old English after 1066",
              "The ways a borrowed word is reshaped to fit new sounds",
              "The reasons words pass between languages and how they change",
              "The difficulty of tracing a borrowed word back to its first language",
              "C", "main_idea",
              "Paragraph 1 defines loanwords, paragraph 2 explains borrowing out of need and how the words "
              "change, and paragraph 3 adds borrowing out of prestige. Reshaping is one detail of paragraph 2, "
              "and French never replaced English."),
            q('Why does the author call the term "loanwords" slightly misleading?',
              "Such words usually lose their original pronunciation.",
              "The word \"loan\" suggests something that will be returned.",
              "Many such words name things a language already had.",
              "Speakers often adopt them without knowing their source.",
              "B", "inference",
              "The reason given is 'since a borrowed word is never given back': a real loan is returned, a "
              "loanword is not. The changes in pronunciation come later and are not linked to the term."),
            q('The word "adopted" in the passage is closest in meaning to',
              "translated", "began using", "shortened", "replaced",
              "B", "vocabulary",
              "To adopt a name is to take it over and start using it: English speakers used the Japanese and "
              "Turkish names 'along with the products'. They did not translate or replace them."),
            q("How does paragraph 3 relate to paragraph 2?",
              "It gives more examples of the sound changes described there.",
              "It argues that the explanation offered there is mistaken.",
              "It adds a second motive for borrowing to the one given there.",
              "It traces how the food names listed there first reached English.",
              "C", "paragraph_relationship",
              "Paragraph 2 says borrowing happens 'when a language lacks a name for something new'. Paragraph "
              "3 begins 'Not all borrowing fills a gap' and ends 'Borrowing... reflects prestige as well as "
              "need': a second reason, not a rejection of the first."),
            q("What does the passage suggest about English after 1066?",
              "Its native names for farm animals fell out of use.",
              "It took in French words because French speakers held power.",
              "It borrowed French words mainly to name unfamiliar foods.",
              "Its French loanwords have since dropped out of everyday use.",
              "B", "inference",
              "'French was the language of England's rulers, and thousands of French words entered English "
              "even where native words already existed', which shows 'prestige as well as need'. Cow and "
              "sheep are still in use, and beef and mutton did not name anything new."),
        ],
    },
]

READING_LOWER = [
    {
        "type": "complete_words",
        "subject": "History",
        "text": (
            "The Silk Road was a network of trade routes that connected China with Europe for many centuries. "
            "Traders car[ried] silk, spi[ces], and ot[her] goods acr[oss] deserts a[nd] high moun[tains]. "
            "Most tra[ders] did n[ot] travel t[he] whole w[ay]. "
            "Instead, goods were passed from one merchant to another in busy market towns. "
            "Ideas and inventions, such as the art of making paper, also moved along these routes."
        ),
    },
    {
        "type": "daily_life",
        "format": "review",
        "heading": "Read a review.",
        "text": """
Lemon Tree Kitchen
Review by Hana K. (4 out of 5 stars)

I had lunch here on Saturday with two friends. The vegetable soup was hot and tasty, and the bread was fresh. Our waiter was friendly and brought the food quickly. The only problem was the noise. The room is small, and it was hard to hear my friends. I will go again, but next time I will sit outside.
""".strip(),
        "questions": [
            q("What was Hana unhappy about at the restaurant?",
              "The soup was not hot.",
              "The waiter was slow.",
              "The bread was not fresh.",
              "The room was noisy.",
              "D", "detail",
              "'The only problem was the noise... it was hard to hear my friends.' The soup was hot, the bread "
              "fresh and the waiter quick."),
            q("What does Hana plan to do next time?",
              "Sit at a table outside",
              "Bring two more friends",
              "Come on a quieter day",
              "Try a different soup",
              "A", "detail",
              "'I will go again, but next time I will sit outside.'"),
        ],
    },
    {
        "type": "daily_life",
        "format": "form",
        "heading": "Read a form.",
        "text": """
NORTHFIELD HOME STORE: RETURN FORM

Order number: 77154
Item: Desk lamp, white
Reason for return (check one):
[ ] Wrong item   [X] Item is damaged   [ ] No longer needed

How to return your item:
1. Fill in this form and put it in the box with the item.
2. Use the original box if you still have it.
3. Stick the free return label on the outside of the box.
4. Take the box to any post office within 30 days of delivery.

Your money will be returned to your card about 7 days after we receive the item. Keep your post office receipt until then.
Questions? Call 555-0167, Monday to Friday, 9 a.m. to 5 p.m.
""".strip(),
        "questions": [
            q("Why is the customer sending the lamp back?",
              "The wrong item was sent.",
              "It is no longer needed.",
              "The lamp has some damage.",
              "It came 30 days late.",
              "C", "detail",
              "The box that is checked is 'Item is damaged'. The other two reasons on the form are not "
              "checked."),
            q("What does the customer NOT need to do?",
              "Put the form in the box with the lamp",
              "Pay for the return label on the box",
              "Take the box to a post office",
              "Keep the receipt from the post office",
              "B", "negative",
              "Steps 1 and 4 and the last paragraph give the other three. The return label is 'free', so the "
              "customer does not pay for it."),
            q("When will the customer get the money back?",
              "About 30 days after the lamp was delivered",
              "On the day the box is taken to the post office",
              "After calling the store between 9 a.m. and 5 p.m.",
              "About a week after the store gets the lamp",
              "D", "detail",
              "'Your money will be returned to your card about 7 days after we receive the item.' Thirty days "
              "is the time allowed for sending the box."),
        ],
    },
]

READING_UPPER = [
    {
        "type": "complete_words",
        "subject": "Economics",
        "text": (
            "Inflation is a general rise in the prices of goods and services across an economy over time. "
            "As pri[ces] climb, ea[ch] unit o[f] currency bu[ys] less th[an] it d[id] before. "
            "Economists usu[ally] measure infl[ation] by trac[king] the co[st] of a fixed basket of everyday "
            "items. "
            "When wages fail to keep pace, households can afford less. "
            "Central banks therefore try to keep inflation low and steady, often by raising or lowering interest "
            "rates."
        ),
    },
    {
        "type": "academic",
        "subject": "Astronomy",
        "title": "Detecting Distant Worlds",
        "paragraphs": [
            "Astronomers long suspected that the Sun was not the only star with planets, but proof was slow to "
            "come. A planet shines only by reflected light, and that faint glow is drowned out by the star it "
            "circles. Seeing one directly is like trying to spot a firefly beside a lighthouse from many "
            "kilometers away. The first planet orbiting a Sun-like star was not confirmed until 1995.",
            "Because direct observation is so difficult, most discoveries have relied on indirect evidence. One "
            "approach watches for a wobble: as a planet orbits, its gravity tugs the star slightly back and "
            "forth, and this motion subtly shifts the color of the star's light. Another, the transit method, "
            "monitors a star's brightness. If a planet happens to pass between the star and Earth, the light "
            "dims by a tiny fraction at regular intervals. Space telescopes using this technique have identified "
            "thousands of planets.",
            "Neither method is neutral, however. A large planet close to its star produces a stronger wobble and "
            "deeper, more frequent dips in brightness than a small, distant one, so giant planets in tight "
            "orbits dominated the early lists. Astronomers therefore caution that the catalog reflects the "
            "limits of their instruments as much as the true population of planets. Worlds resembling Earth may "
            "be common; they are simply harder to detect.",
        ],
        "questions": [
            q("What does the comparison with a firefly and a lighthouse illustrate?",
              "Why a planet produces no light of its own",
              "How far the nearest planets lie from Earth",
              "Why a planet's glow is lost beside its star",
              "How the first such planet was confirmed in 1995",
              "C", "purpose",
              "The comparison follows 'that faint glow is drowned out by the star it circles': the firefly is "
              "the planet, the lighthouse the star. It is about brightness, not about distance or about why "
              "planets only reflect light."),
            q("According to the passage, what must be true for the transit method to reveal a planet?",
              "The planet must pull its star back and forth.",
              "The planet must reflect enough light to be seen.",
              "The planet must cross our line of sight to the star.",
              "The star must change color at regular intervals.",
              "C", "factual",
              "'If a planet happens to pass between the star and Earth, the light dims by a tiny fraction.' "
              "The pull on the star and the shift in color belong to the wobble method, and neither method "
              "sees the planet's own glow."),
            q('The word "neutral" in the passage is closest in meaning to',
              "unbiased", "dependable", "precise", "sufficient",
              "A", "vocabulary",
              "The next sentence shows that both methods favor large planets close to their stars, so 'not "
              "neutral' means not unbiased. The passage does not say that the methods are unreliable or "
              "inexact."),
            q("What does the author suggest about the early lists of planets?",
              "They proved that giant planets are the most common kind.",
              "They were drawn up before the transit method was in use.",
              "They left out any planet whose star was too bright.",
              "They gave too large a share to the easiest planets to find.",
              "D", "inference",
              "Large, close planets give the strongest signals, 'so giant planets in tight orbits dominated "
              "the early lists', and the catalog 'reflects the limits of their instruments as much as the true "
              "population of planets'."),
            q("Which statement would the author most likely agree with?",
              "No instrument will ever be able to detect Earth-like planets.",
              "The wobble method is less one-sided than the transit method.",
              "Earth-like planets may be less rare than the catalog suggests.",
              "Indirect methods are no longer needed to find new planets.",
              "C", "inference",
              "'Worlds resembling Earth may be common; they are simply harder to detect.' 'Neither method is "
              "neutral' rules out ranking one above the other, and 'harder' does not mean impossible."),
        ],
    },
]

# ===============================================================================================================
# LISTENING
# ===============================================================================================================
LISTENING_ROUTER = [
    lcr("F-UK", "Where did you put the charger for the laptop?",
        "I charged it for about an hour.",
        "I bought it when I got the laptop.",
        "It's plugged in by the sofa.",
        "You can put it back when you're done.",
        "C", "'Where did you put...?' needs a place. 'For about an hour' answers 'how long', 'when I got the "
             "laptop' answers 'when', and 'You can put it back' is what the person asking might say."),
    lcr("M-US", "Have you had a chance to look over my essay yet?",
        "Yes, you can look it over tonight.",
        "I'm about halfway through it.",
        "I wrote it over the weekend.",
        "There's a good chance it'll rain.",
        "B", "'I'm about halfway through it' answers indirectly: the reading has started but is not "
             "finished. The essay is the speaker's own, so 'you can look it over' and 'I wrote it' turn the "
             "roles around; the last reply only repeats 'chance'."),
    lcr("F-AU", "Could you give me a hand with these posters?",
        "I handed mine in on Monday.",
        "Thanks, that would be a big help.",
        "They're for the film festival, I think.",
        "Sure. Where do you want them?",
        "D", "'Give me a hand' is a request for help, and 'Sure. Where do you want them?' agrees. 'I handed "
             "mine in' plays on the word 'hand'; 'Thanks, that would be a big help' is what the person asking "
             "would say; the film festival answers 'What are they for?'."),
    lcr("M-UK", "What did you think of the campus tour?",
        "I think it starts at the main gate.",
        "Yes, I thought so, too.",
        "You should ask the guide for a map.",
        "A bit rushed, but the guide was helpful.",
        "D", "'What did you think of...?' asks for an opinion of something already seen. 'It starts at the "
             "main gate' answers 'where', 'Yes, I thought so, too' agrees with nothing, and the advice about "
             "a map is for someone who has not taken the tour yet."),
    lcr("F-US", "Shouldn't you be at swimming practice by now?",
        "Yes, you should hurry up.",
        "I practice three times a week.",
        "It was canceled at the last minute.",
        "It's in the pool behind the gym.",
        "C", "The speaker is surprised to see the other person; 'It was canceled' explains why they are not "
             "at practice. 'You should hurry up' is about the wrong person, and the other two answer 'how "
             "often' and 'where'."),
    lcr("M-AU", "How often do you go back to your hometown?",
        "It takes about five hours by train.",
        "Only two or three times a year.",
        "I grew up there, near the river.",
        "I often go running in the morning.",
        "B", "'How often' asks about frequency. 'About five hours' is a length of time, 'I grew up there' "
             "answers 'Where are you from?', and the last reply only repeats 'often'."),
    lcr("F-UK", "I heard the cafeteria is raising its prices again.",
        "Again? It's already expensive.",
        "Yes, I heard it opens at seven.",
        "I'll have the soup, please.",
        "The prize was a free lunch.",
        "A", "A natural reaction to unwelcome news. The opening time is a different piece of news, 'I'll "
             "have the soup' is said to cafeteria staff, and 'prize' only sounds like 'prices'."),
    lcr("M-US", "Would it be all right if I turned in the assignment tomorrow?",
        "Thanks, I'll have it done by then.",
        "Turn right at the next corner.",
        "As long as it's on my desk by noon.",
        "Yes, it was all right, thank you.",
        "C", "The speaker asks for permission. 'As long as it's on my desk by noon' gives it with a "
             "condition, without saying 'yes'. 'Thanks, I'll have it done by then' is what the student would "
             "say next, 'it was all right' answers a question about the past, and 'Turn right' only repeats "
             "sounds."),
    lcr("F-AU", "Which bus should I take to get downtown?",
        "The 12 or the 40. Both go there.",
        "It takes about half an hour.",
        "You should take an umbrella.",
        "I took it downtown last night.",
        "A", "'Which bus' needs a bus. 'About half an hour' answers 'how long', 'I took it downtown last "
             "night' names no bus, and the umbrella only repeats 'should... take'."),
    lcr("M-UK", "This room is freezing. Is the heating on?",
        "No, I put it in the freezer.",
        "Let me check the thermostat.",
        "Thanks, I'm warm enough now.",
        "Yes, I'll open a window for you.",
        "B", "The speaker is cold; 'Let me check the thermostat' offers to find out. 'Thanks, I'm warm "
             "enough' would come from the person who is cold, opening a window would make things worse, and "
             "'freezer' only sounds like 'freezing'."),
    lcr("F-US", "When is the last day to sign up for the trip?",
        "I believe it's this Friday.",
        "At the desk in the student center.",
        "It lasted three days in all.",
        "Yes, I signed up for it yesterday.",
        "A", "'When' needs a time. The desk answers 'where', 'three days' answers 'how long' and plays on "
             "'last', and a 'When' question cannot be answered with 'Yes'."),
    lcr("M-AU", "You've done a great job on these slides.",
        "Yes, you really have. Well done.",
        "I'm still looking for a job.",
        "No, I haven't seen them yet.",
        "Thanks. They took me all weekend.",
        "D", "The remark is a compliment, and 'Thanks. They took me all weekend' accepts it. 'Yes, you "
             "really have' praises the wrong person, 'I haven't seen them' cannot be said by the person who "
             "made them, and the other reply takes 'job' literally."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between a student and a housing office employee.",
        "voices": {"Man": "M-AU", "Woman": "F-US"},
        "script": [
            ("Man", "Hi. I'd like to ask about moving to a different room. I'm in Dalton Hall, on the first "
                    "floor."),
            ("Woman", "OK. Is there a problem with your room?"),
            ("Man", "It's right next to the laundry room. The machines run until midnight, and I can't sleep."),
            ("Woman", "I see. We do have a few empty rooms, but room changes only start in the third week of "
                      "the semester."),
            ("Man", "So I have to wait until next Monday?"),
            ("Woman", "That's right. But you can fill out the request form today, and you'll be first on the "
                      "list."),
            ("Man", "All right. Is there a fee?"),
            ("Woman", "No, the first change is free. Here's the form."),
        ],
        "questions": [
            q("When does the conversation most likely take place?",
              "On the first day of the semester",
              "In the third week of the semester",
              "Just after room changes have started",
              "In the second week of the semester",
              "D", "inference",
              "Room changes 'only start in the third week of the semester', and the man asks, 'So I have to "
              "wait until next Monday?' The third week begins next Monday, so this is the second week."),
            q("What does the woman imply about the man's request?",
              "It should be among the first to be dealt with.",
              "It cannot be handed in before next Monday.",
              "It will cost him less if he applies today.",
              "It may fail because every room is taken.",
              "A", "inference",
              "'You can fill out the request form today, and you'll be first on the list.' The form can be "
              "handed in now, 'the first change is free', and 'we do have a few empty rooms'."),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation between two coworkers.",
        "voices": {"Woman": "F-UK", "Man": "M-US"},
        "script": [
            ("Woman", "Ravi, are you working this Saturday?"),
            ("Man", "No, I've got the day off. Why?"),
            ("Woman", "I'm down for the morning shift at the bakery counter, but my cousin's graduation is at "
                      "eleven. Could you cover for me?"),
            ("Man", "Saturday morning... I suppose I could. But then I'd need someone to take my Sunday evening "
                    "shift. I have a paper due Monday."),
            ("Woman", "I can do Sunday evening. That's easy."),
            ("Man", "Great. Should we tell the manager?"),
            ("Woman", "We have to. She wants every swap written in the schedule book before Friday."),
            ("Man", "Then let's go and see her now, before she leaves."),
        ],
        "questions": [
            q("If the manager accepts the swap, who will work when?",
              "The man on both Saturday and Sunday",
              "The woman on both Saturday and Sunday",
              "The man on Saturday, the woman on Sunday",
              "The woman on Saturday, the man on Sunday",
              "C", "inference",
              "The man agrees to cover her Saturday morning ('I suppose I could') if someone takes his Sunday "
              "evening shift, and she says, 'I can do Sunday evening.' The woman on Saturday and the man on "
              "Sunday is the schedule before the swap."),
            q("Why do the speakers decide to see the manager right away?",
              "They need her to find someone for Sunday evening.",
              "The woman's shift at the bakery counter is about to start.",
              "The man wants to ask her for time to write his paper.",
              "She has to record the swap, and she may leave soon.",
              "D", "inference",
              "'She wants every swap written in the schedule book before Friday', and the man says, 'let's go "
              "and see her now, before she leaves.' Sunday evening is already covered by the woman."),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation between a student and a teaching assistant.",
        "voices": {"Woman": "F-AU", "Man": "M-UK"},
        "script": [
            ("Woman", "Excuse me, Tunde? Do you have a minute? It's about my quiz from last week."),
            ("Man", "Of course. What's the matter?"),
            ("Woman", "I got six out of ten, but I think question four was marked wrong by mistake. My answer "
                      "matches the one in the textbook."),
            ("Man", "Let me see. Hmm, your final number is right, but you didn't show any of your steps. The "
                    "instructions said to show all work."),
            ("Woman", "Oh. I did the steps on scrap paper."),
            ("Man", "I can't give credit for that, I'm afraid. But look at question seven. I took off two "
                    "points, and your answer is actually correct. That's my mistake."),
            ("Woman", "So my grade goes up after all?"),
            ("Man", "To eight. I'll change it in the system this afternoon."),
        ],
        "questions": [
            q("What does the man mean when he says, \"I can't give credit for that, I'm afraid\"?",
              "She must bring the scrap paper before he decides.",
              "Her final number differs from the textbook's.",
              "He has no right to change grades in the system.",
              "Steps written on scrap paper do not count.",
              "D", "inference",
              "'The instructions said to show all work', and she answers, 'I did the steps on scrap paper.' "
              "He means that this work, which is not on the quiz, cannot earn points. Her 'final number is "
              "right', and he does change the grade later."),
            q("What happens to the student's grade as a result of the conversation?",
              "It rises because of a question she had not raised.",
              "It falls because question seven was wrong.",
              "It stays at six because she showed no work.",
              "It rises because question four is marked again.",
              "A", "inference",
              "She came about question four, which stays as it is. The assistant himself finds that on "
              "question seven 'I took off two points, and your answer is actually correct', so the grade "
              "goes from six to eight."),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation at a post office.",
        "voices": {"Man": "M-AU", "Woman": "F-UK"},
        "script": [
            ("Man", "Good morning. I'd like to send this package to my sister in Portugal."),
            ("Woman", "Sure. Put it on the scale, please. It's just under two kilos. What's inside?"),
            ("Man", "Two books and a photo album. It's a birthday present."),
            ("Woman", "OK. Standard delivery is twenty-two dollars and takes about ten working days. Express is "
                      "forty-five, and it gets there in three."),
            ("Man", "Her birthday isn't until the end of the month, so there's plenty of time. Standard should "
                    "be fine."),
            ("Woman", "Then I'll need you to fill in this customs form. Just list the contents and their "
                      "value."),
            ("Man", "Do I have to write the exact price?"),
            ("Woman", "A rough figure is fine. Bring it back to this window when you're done."),
        ],
        "questions": [
            q("What does the man decide to do?",
              "Pay forty-five dollars so the present arrives in three days",
              "Send the books without the album to keep the package light",
              "Wait until the end of the month before sending the package",
              "Pay twenty-two dollars because the present is not urgent",
              "D", "inference",
              "'Standard delivery is twenty-two dollars', and he says, 'there's plenty of time. Standard "
              "should be fine.' Forty-five dollars and three days describe express delivery, and the end of "
              "the month is his sister's birthday."),
            q("What does the woman imply about the customs form?",
              "It is needed only for express delivery.",
              "The value he writes may be an estimate.",
              "He needs to list only the books on it.",
              "It is not required for a birthday present.",
              "B", "inference",
              "He asks whether he must write the exact price, and she answers, 'A rough figure is fine.' She "
              "asks for the form after he chooses standard delivery, and he must 'list the contents', so the "
              "photo album as well as the books."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement at a community center.",
        "voice": "F-AU",
        "script": (
            "Good evening, everyone. Before you go, a quick note about next week. The gym floor is being "
            "repainted, so Wednesday's yoga class can't be held in here. We're moving it upstairs to the dance "
            "studio at the usual time, six thirty. The studio is a bit smaller, so we'll be closer together than "
            "usual. Also, there are no mats up there, so please pick one up from the cupboard by the front desk "
            "on your way. We'll be back in the gym the week after."
        ),
        "questions": [
            q("What is the main purpose of the announcement?",
              "To describe a one-week change to a class",
              "To announce a new starting time for a class",
              "To say that a class will not meet next week",
              "To invite people to try a class in the dance studio",
              "A", "purpose",
              "'We're moving it upstairs to the dance studio at the usual time', and 'We'll be back in the gym "
              "the week after.' The class still meets, at the same time."),
            q("Why should people stop near the front desk before Wednesday's class?",
              "They must sign in because the studio holds fewer people.",
              "The room upstairs has no mats of its own.",
              "They need to check whether the gym floor is dry.",
              "The key to the dance studio is kept in a cupboard there.",
              "B", "detail",
              "'There are no mats up there, so please pick one up from the cupboard by the front desk on your "
              "way.' The smaller studio only means that people will be 'closer together'."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement in a chemistry class.",
        "voice": "M-UK",
        "script": (
            "One more thing before you pack up. Next Tuesday we'll be heating liquids in the lab, so safety "
            "goggles are required for everyone. No goggles, no experiment. I'm serious about that. Regular "
            "glasses don't count, I'm afraid, because they're open at the sides. If you don't own a pair, the "
            "campus bookstore sells them for about eight dollars. We do keep a few spare pairs in the lab, but "
            "only six, and there are thirty of you. So please don't rely on those."
        ),
        "questions": [
            q("What is the professor's main point?",
              "Students need proper eye protection for the next lab.",
              "Students must buy their goggles at the campus bookstore.",
              "Students who wear glasses may do without goggles.",
              "Students should practice heating liquids before Tuesday.",
              "A", "main_idea",
              "'Safety goggles are required for everyone. No goggles, no experiment.' The bookstore is only "
              "one place to get a pair, and 'regular glasses don't count'."),
            q("What does the professor imply about the spare goggles in the lab?",
              "They can be borrowed for about eight dollars.",
              "Most students cannot expect to get a pair.",
              "They are unsafe because they are open at the sides.",
              "They are kept for students who wear glasses.",
              "B", "inference",
              "There are 'only six' spare pairs 'and there are thirty of you. So please don't rely on those.' "
              "Eight dollars is the bookstore price, and 'open at the sides' describes regular glasses."),
        ],
    },
    {
        "type": "talk",
        "subject": "Psychology",
        "voice": "F-UK",
        "script": (
            "Imagine you have a headache, and I give you a pill. Half an hour later, the pain is gone. Now, what "
            "if I told you that pill was made of sugar? Nothing in it at all. Would you believe me? Well, this "
            "happens all the time, and psychologists call it the placebo effect. A placebo is a treatment with "
            "no active ingredient. What does the work isn't the pill. It's your expectation that you're going to "
            "feel better. And here's the part I find fascinating. The details of the treatment matter. In "
            "experiments, people report more relief from two sugar pills than from one. A placebo they're told "
            "is expensive works better than one they think is cheap. So it's really the meaning we attach to the "
            "treatment that counts. Is it all imagination, then? Not exactly. When people expect pain relief, "
            "their brains actually release natural painkilling chemicals. So the change is real. But let's be "
            "careful here. Placebos mostly affect things we feel, like pain or tiredness. A sugar pill won't "
            "mend a broken bone. And this is exactly why researchers testing a new medicine give one group the "
            "real drug and another group a placebo. Only if the drug beats the placebo can they say it really "
            "works."
        ),
        "questions": [
            q("What is the talk mainly about?",
              "How belief in a treatment can bring real relief",
              "How researchers set the price of a new medicine",
              "Why sugar pills are replacing some painkillers",
              "Why patients often imagine pain that is not there",
              "A", "main_idea",
              "The placebo effect: 'What does the work isn't the pill. It's your expectation that you're going "
              "to feel better', and 'the change is real'."),
            q("Why does the professor mention two sugar pills and an expensive placebo?",
              "To show that placebos help most when people pay for them",
              "To show that a larger dose of medicine relieves more pain",
              "To show that people can tell a placebo from a real drug",
              "To show that what people believe about a treatment shapes its effect",
              "D", "function",
              "Both examples follow 'The details of the treatment matter' and lead to 'it's really the meaning "
              "we attach to the treatment that counts'. The pills contain no medicine, and the people are "
              "only told that the placebo is expensive."),
            q("What does the professor mean when she says that the change is real?",
              "Sugar acts on the brain as a mild painkiller.",
              "A placebo can mend an injury if people expect it to.",
              "People report less pain only to please researchers.",
              "The brain itself releases substances that reduce pain.",
              "D", "detail",
              "'When people expect pain relief, their brains actually release natural painkilling chemicals. "
              "So the change is real.' The pill has 'nothing in it at all', and 'a sugar pill won't mend a "
              "broken bone'."),
            q("What would the professor most likely say about a new drug that helps people no more than a "
              "sugar pill does?",
              "It should be sold as a cheap placebo.",
              "It acts only on pain and tiredness.",
              "It has not been shown to work.",
              "It was tested on the wrong group.",
              "C", "inference",
              "'Only if the drug beats the placebo can they say it really works.' A drug that only equals the "
              "placebo has not passed that test."),
        ],
    },
    {
        "type": "talk",
        "subject": "Geography",
        "voice": "M-US",
        "script": (
            "OK, let's start with a little puzzle. In the Sahara, an afternoon can easily reach forty degrees "
            "Celsius. But stay there after dark, and the temperature may fall by twenty degrees or more. On a "
            "winter night, it can even come close to freezing. So where does all that heat go? Any ideas? Well, "
            "the short answer is: straight up. Let me explain. During the day, the "
            "ground soaks up energy from the sun. At night, it gives that energy back as heat, which escapes "
            "upward. Now, in most places, something keeps a lot of that heat from getting away. Water. Water "
            "vapor in the air and clouds overhead absorb the heat and send part of it back down. They work like "
            "a blanket. That's why a cloudy night usually feels milder than a clear one. But desert air is "
            "extremely dry, and the sky is almost always clear. There's no blanket. So the heat just leaks away "
            "into space. And there's a second reason. Sand itself. Sand warms up fast, but only the top layer "
            "gets hot, so it doesn't hold much heat, and it loses it quickly once the sun goes down. Compare "
            "that with a tropical rainforest. The air there is full of moisture, so the nights are only a little "
            "cooler than the days. Same sun, very different nights."
        ),
        "questions": [
            q("What is the main topic of the talk?",
              "Why the Sahara is hotter by day than a rainforest",
              "How clouds manage to form over very dry regions",
              "Why deserts lose their daytime heat so quickly",
              "How sand stores the sun's energy through the night",
              "C", "main_idea",
              "The professor's puzzle is hot afternoons and cold nights in the Sahara: 'So where does all that "
              "heat go?' His answer is that nothing holds it in. Sand 'doesn't hold much heat', and the "
              "rainforest has the 'same sun'."),
            q("Why does the professor talk about a blanket?",
              "To describe how sand covers the ground in a desert",
              "To explain how moisture in the air holds heat in",
              "To suggest how travelers keep warm after dark",
              "To show why clear nights feel milder than cloudy ones",
              "B", "function",
              "Water vapor and clouds 'absorb the heat and send part of it back down. They work like a "
              "blanket.' It is the cloudy night that 'feels milder than a clear one'."),
            q("What can be inferred about a desert night on which the sky is unusually cloudy?",
              "It would be colder than a clear night.",
              "It would stay warmer than usual.",
              "The air would be drier than usual.",
              "The next afternoon would be hotter.",
              "B", "inference",
              "Clouds 'absorb the heat and send part of it back down', which is 'why a cloudy night usually "
              "feels milder than a clear one'. The desert is cold because 'there's no blanket'; with clouds "
              "there would be one. Clouds mean moisture, so the air would not be drier."),
            q("Which two things does the professor say make desert nights cold?",
              "Dry, clear air and sand that holds little heat",
              "A clear sky and winds that carry heat away",
              "Moist air and sand that is hot only on top",
              "A weak winter sun and ground that stays dry",
              "A", "detail",
              "First, 'desert air is extremely dry, and the sky is almost always clear', so heat 'leaks away "
              "into space'. Then 'a second reason. Sand itself': 'it doesn't hold much heat, and it loses it "
              "quickly'. Wind is never mentioned."),
        ],
    },
]

LISTENING_LOWER = [
    lcr("F-US", "How much are these pencils?",
        "Fifty cents each.",
        "I need two of them.",
        "They are in my bag.",
        "Yes, I like them a lot.",
        "A", "'How much are...?' asks for a price. 'I need two' answers 'how many', and 'in my bag' answers "
             "'where'."),
    lcr("M-UK", "Can you close the door, please?",
        "It's very close to here.",
        "Yes, I closed it yesterday.",
        "The door is next to the window.",
        "Sure, no problem.",
        "D", "A polite request is answered by agreeing to do it. 'I closed it yesterday' is about the past, "
             "and 'next to the window' answers 'where'."),
    lcr("F-AU", "When does the next train leave?",
        "From platform two.",
        "It goes to the city center.",
        "A ticket costs four dollars.",
        "In about ten minutes.",
        "D", "'When' needs a time. 'From platform two' answers 'where from', and 'the city center' answers "
             "'where to'."),
    lcr("M-US", "Do you live with your family?",
        "No, I live with two friends.",
        "Yes, I'd like to meet them.",
        "My family is very big.",
        "I lived there for a year.",
        "A", "'No, I live with two friends' answers the question about the person's home now. 'I lived "
             "there for a year' is about the past, and a big family is not an answer."),
    lcr("F-UK", "It's really hot in here today.",
        "I'd like a hot coffee, please.",
        "Let's turn on the fan.",
        "You should wear a warm coat.",
        "It's half past two.",
        "B", "The speaker feels hot; 'Let's turn on the fan' suggests a way to cool the room. A warm coat "
             "would make things worse."),
    lcr("M-AU", "Who is the new manager at the bookstore?",
        "On Mondays and Thursdays.",
        "Ms. Abara. She started last week.",
        "It's next to the bank.",
        "Yes, I bought two books there.",
        "B", "'Who' needs a person. 'On Mondays and Thursdays' answers 'when', and 'next to the bank' "
             "answers 'where'."),
    lcr("F-US", "Would you like to come to my party on Saturday?",
        "It was a great party.",
        "She came last Saturday.",
        "I'd love to. What time?",
        "Yes, you can come with me.",
        "C", "An invitation is accepted with 'I'd love to'. 'It was a great party' is about the past, and "
             "'you can come with me' turns the invitation around."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between two students.",
        "voices": {"Woman": "F-AU", "Man": "M-UK"},
        "script": [
            ("Woman", "Do you want to see a movie tonight?"),
            ("Man", "Sure. What's on?"),
            ("Woman", "There's a space movie at seven and a comedy at eight."),
            ("Man", "I don't really like space movies. They're too long."),
            ("Woman", "OK. The comedy, then. My sister saw it, and she laughed a lot."),
            ("Man", "Great. How much are the tickets?"),
            ("Woman", "Nine dollars. But on Tuesdays, students pay only six."),
            ("Man", "Good, today is Tuesday! Let's meet at the theater at seven forty-five."),
            ("Woman", "OK. I'll bring my student card. See you there."),
        ],
        "questions": [
            q("Why do the students choose the comedy?",
              "The man does not like space movies.",
              "The comedy starts earlier in the evening.",
              "Tickets for the comedy cost less.",
              "The woman has already seen the space movie.",
              "A", "detail",
              "The man says, 'I don't really like space movies', so the woman says, 'The comedy, then.' The "
              "comedy starts later, at eight, and it was her sister who saw it."),
            q("How much will each student pay for a ticket tonight?",
              "Nine dollars",
              "Eight dollars",
              "Seven dollars",
              "Six dollars",
              "D", "detail",
              "'On Tuesdays, students pay only six', and 'today is Tuesday'. Nine dollars is the usual "
              "price."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement in a store.",
        "voice": "M-AU",
        "script": (
            "Attention, shoppers. The store will close in fifteen minutes, at nine o'clock. Please finish your "
            "shopping and bring your items to the checkout now. Checkouts one and two are open. The café on the "
            "second floor is already closed. If you have a shopping cart, please leave it by the front doors. We "
            "open again tomorrow at eight in the morning. Thank you for shopping with us, and good night."
        ),
        "questions": [
            q("What should shoppers do now?",
              "Go up to the café on the second floor",
              "Take their items to a checkout",
              "Come back at nine o'clock",
              "Leave their items by the front doors",
              "B", "detail",
              "'Please finish your shopping and bring your items to the checkout now.' The café 'is already "
              "closed', and it is carts that are left by the front doors."),
            q("What does the speaker say about the café?",
              "It is next to checkout two.",
              "It will open at eight tonight.",
              "It has already closed.",
              "It is by the front doors.",
              "C", "detail",
              "'The café on the second floor is already closed.' Eight is when the store opens tomorrow "
              "morning."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement at a public library.",
        "voice": "F-UK",
        "script": (
            "Good afternoon, and welcome to Stonebridge Public Library. Our yearly book sale starts this Saturday "
            "in the meeting room on the first floor. It runs from ten in the morning to four in the afternoon. "
            "Most books cost two dollars, and travel guides are only one dollar. Please bring cash, because we "
            "cannot take cards. The money from the sale will pay for new chairs in the reading room. If you "
            "have books to give us, please leave them at the front desk before Friday."
        ),
        "questions": [
            q("What will the library buy with the money from the sale?",
              "Travel guides for visitors",
              "More books for the meeting room",
              "Chairs for the reading room",
              "A new desk for the front hall",
              "C", "detail",
              "'The money from the sale will pay for new chairs in the reading room.' The meeting room is "
              "where the sale takes place."),
            q("What should people do if they have books to give to the library?",
              "Bring them to the front desk before Friday",
              "Take them to the meeting room on Saturday",
              "Leave them on a chair in the reading room",
              "Sell them at the sale for two dollars",
              "A", "detail",
              "'If you have books to give us, please leave them at the front desk before Friday.'"),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement at a university registration day.",
        "voice": "M-US",
        "script": (
            "Welcome to registration, everyone. Before you leave today, you need a photo for your student ID "
            "card. Photos are taken in room twelve, at the end of this hall. The room is open until five "
            "o'clock. Please take off your hat for the picture. It takes only two minutes, and it is free. "
            "Your card will be ready on Thursday. You can pick it up at the library desk. You will need the "
            "card to borrow books and to enter the gym."
        ),
        "questions": [
            q("What do students need to do before they leave today?",
              "Pay for their ID card",
              "Borrow a book from the library",
              "Have their photo taken",
              "Collect their card from room twelve",
              "C", "detail",
              "'Before you leave today, you need a photo for your student ID card.' The photo is free, and "
              "the card is ready only on Thursday."),
            q("Where can students pick up their ID cards on Thursday?",
              "In room twelve",
              "At the library desk",
              "At the gym entrance",
              "At the end of the hall",
              "B", "detail",
              "'Your card will be ready on Thursday. You can pick it up at the library desk.' Room twelve, "
              "at the end of the hall, is where the photos are taken."),
        ],
    },
]

LISTENING_UPPER = [
    lcr("F-AU", "I'm completely swamped with this grant report.",
        "Can I take some of it off your hands?",
        "Great, so you're free for lunch.",
        "Congratulations! When was it awarded?",
        "The swamp is just past the river.",
        "A", "'Swamped' means overloaded with work, so the natural reply is an offer of help. 'You're free "
             "for lunch' takes the remark to mean the opposite, 'Congratulations' treats a report still "
             "being written as a grant already won, and the last reply takes 'swamp' literally."),
    lcr("M-US", "You're not seriously thinking of handing it in like that, are you?",
        "Yes, he has always been a serious student.",
        "I'll hand you the other copy instead.",
        "No, I think it was due last Friday.",
        "Why, what's wrong with it?",
        "D", "The question implies criticism of the work; 'Why, what's wrong with it?' asks what the problem "
             "is. 'He has always been a serious student' is about someone else, the due date answers a "
             "question about when, and 'hand you' takes 'handing in' literally."),
    lcr("F-UK", "It looks as though the dean has finally come round to our proposal.",
        "She came round at about six, I think.",
        "Then we'd better start writing one.",
        "What a shame. We worked so hard on it.",
        "About time. It's been months since we sent it.",
        "D", "'Come round to' means to accept an idea after resisting it; 'About time' reacts to that good "
             "news. 'What a shame' treats it as a rejection, 'start writing one' ignores that the proposal "
             "exists, and 'She came round at about six' treats the phrase as a visit."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between a student and a professor.",
        "voices": {"Woman": "F-US", "Man": "M-AU"},
        "script": [
            ("Woman", "Kofi, have you sent in your abstract for the undergraduate conference? The deadline's on "
                      "Friday."),
            ("Man", "Not yet. To be honest, Professor, I'm having second thoughts. My results are so thin. I "
                    "only finished half the interviews."),
            ("Woman", "Nobody expects a finished study at a student conference. Half of what you'll hear is "
                      "work in progress."),
            ("Man", "I suppose. But what if someone asks a question I can't answer?"),
            ("Woman", "Then you say, 'That's a good point, and I haven't looked into it yet.' I say it myself "
                      "more often than you'd think."),
            ("Man", "Really? Still, standing in front of a room full of strangers..."),
            ("Woman", "Which is exactly why you should do it now, while the stakes are low. Would it help to "
                      "run through your slides with me first?"),
            ("Man", "It would, actually. Could I come by on Wednesday?"),
        ],
        "questions": [
            q("Why does the professor mention what she herself says to audiences?",
              "To admit that her own research is still unfinished",
              "To teach him a way of keeping an audience from asking questions",
              "To show that admitting ignorance is normal even for experts",
              "To warn him that the audience is likely to be critical",
              "C", "function",
              "He fears a question he cannot answer; she replies that she says 'I haven't looked into it yet' "
              "herself 'more often than you'd think'. The point is that such an answer is normal, not that "
              "questions can be avoided."),
            q("What does the professor mean when she says \"while the stakes are low\"?",
              "Few people are expected to come to his session.",
              "His results are too thin to attract much attention.",
              "The deadline for the abstract could still be moved.",
              "A weak performance at this event would cost him little.",
              "D", "inference",
              "She has just said that 'nobody expects a finished study at a student conference', and "
              "'stakes' are what a person stands to lose. A student conference is therefore the place to "
              "practice speaking 'in front of a room full of strangers'."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement from a university office.",
        "voice": "M-UK",
        "script": (
            "Good afternoon. This is a message from the Registrar's Office about a change to course "
            "registration. As many of you will recall, last term the system crashed within minutes of opening, "
            "when several thousand students logged in at once. To avoid a repeat, registration will no longer "
            "open to everyone at the same moment. Instead, you will be assigned a time slot according to the "
            "number of credits you have completed, with final-year students going first. Your slot will appear "
            "on your student portal by Monday. Logging in ahead of your slot won't work, I'm afraid, but you may "
            "register at any point after it begins."
        ),
        "questions": [
            q("Why does the speaker bring up what happened last term?",
              "To apologize to students who lost their places then",
              "To give the reason for the new arrangement",
              "To remind students to log in as early as they can",
              "To suggest that final-year students caused the problem",
              "B", "function",
              "'The system crashed within minutes of opening, when several thousand students logged in at "
              "once. To avoid a repeat, registration will no longer open to everyone at the same moment.' "
              "The crash is the justification for time slots."),
            q("A second-year student's slot begins on Tuesday at noon. What can be inferred about her?",
              "She has to finish registering by Tuesday at noon.",
              "She can log in on Monday to hold a place.",
              "She could still register on Wednesday.",
              "She will register before final-year students.",
              "C", "inference",
              "'Logging in ahead of your slot won't work... but you may register at any point after it "
              "begins.' Final-year students go first, so a second-year student comes after them."),
        ],
    },
    {
        "type": "talk",
        "subject": "Economics",
        "voice": "F-AU",
        "script": (
            "Picture a pasture that belongs to no one and is open to every herder in the village. Each herder "
            "asks a perfectly reasonable question: should I add one more cow? Well, the profit from that cow is "
            "mine alone. The damage it does to the grass, on the other hand, is shared by everybody. So I add "
            "the cow. And so does my neighbor, and hers. Before long, the pasture is bare, and everyone is worse "
            "off. In nineteen sixty-eight, the ecologist Garrett Hardin called this the tragedy of the commons, "
            "and you can see why the label stuck. Swap the pasture for the open ocean, and the cows for fishing "
            "boats, and you have a fair description of overfishing. Notice that nobody in the story is a "
            "villain. Each person acts sensibly, and together they wreck the thing they depend on. Hardin saw "
            "essentially two ways out: divide the resource into private property, or have the government "
            "regulate it. Now, that's where I think he was too gloomy. The political scientist Elinor Ostrom "
            "spent decades studying real communities, Swiss mountain villages sharing pastures, farmers sharing "
            "irrigation water, and she found that many had managed common resources for centuries. They made "
            "their own rules, kept an eye on one another, and punished cheats. So the tragedy is a real risk. It "
            "just isn't destiny."
        ),
        "questions": [
            q("What is the talk mainly about?",
              "Why shared resources get overused, and whether that must happen",
              "Why private owners protect land better than village communities can",
              "How Hardin and Ostrom arrived at the same conclusion",
              "How overfishing in the open ocean could be stopped",
              "A", "main_idea",
              "The pasture story and the overfishing example explain the tragedy of the commons; Ostrom's "
              "findings show that it 'is a real risk. It just isn't destiny.' Ostrom's conclusion differs "
              "from Hardin's."),
            q("Why does the professor swap the pasture and cows for the ocean and fishing boats?",
              "To argue that fishing does more damage than herding",
              "To show that the same reasoning fits a present-day problem",
              "To explain where Hardin first noticed the problem",
              "To suggest that an ocean cannot be made private property",
              "B", "function",
              "'Swap the pasture for the open ocean, and the cows for fishing boats, and you have a fair "
              "description of overfishing': the story of the herders also describes something happening "
              "now."),
            q("What is the professor's attitude toward Hardin's ideas?",
              "She thinks his story is unfair to the herders.",
              "She accepts the problem but finds his way out too narrow.",
              "She believes later research proved him wrong on every point.",
              "She agrees that only a government can protect a commons.",
              "B", "attitude",
              "She presents the tragedy as 'a real risk', but Hardin 'saw essentially two ways out', and of "
              "these she says, 'that's where I think he was too gloomy'. She adds a third that Ostrom found: "
              "communities that manage the resource themselves."),
            q("What would the professor most likely say about a village that has shared one forest for "
              "generations without ruining it?",
              "It must have divided the forest into private plots.",
              "It proves that the tragedy of the commons is a myth.",
              "It has probably been regulated by the government.",
              "It probably makes and enforces rules of its own.",
              "D", "inference",
              "Ostrom found communities that 'had managed common resources for centuries. They made their own "
              "rules, kept an eye on one another, and punished cheats.' Private property and government "
              "regulation are Hardin's two ways out, and the tragedy remains 'a real risk'."),
        ],
    },
    {
        "type": "talk",
        "subject": "Marine biology",
        "voice": "M-US",
        "script": (
            "Go down a thousand meters into the ocean, and the last trace of sunlight is gone. You'd expect "
            "total darkness. And yet, if you switch off your submarine's lights, the water around you flickers "
            "and sparkles. That's bioluminescence, light made by living things, and down there it's not the "
            "exception. It's the rule. The chemistry is fairly simple. A molecule called luciferin reacts with "
            "oxygen, with help from an enzyme, and the energy comes out as light instead of heat. What's more "
            "interesting is what the light is for. The anglerfish dangles a glowing lure in front of its mouth, "
            "and you can guess how that ends for a curious little fish. Some shrimp do the opposite. When "
            "attacked, they spit out a glowing cloud and slip away while the predator is dazzled. Then there's "
            "my favorite trick, and for this one we go a little higher, where a faint glow still filters down "
            "from the surface. The hatchetfish has lights along its belly. Odd place for them, isn't it? But "
            "seen from below, a fish is a dark shape against that glow. By lighting its belly to match, the "
            "hatchetfish erases its own shadow. It hides by shining. Most of this light is blue, because blue "
            "travels farthest through seawater. A few dragonfish, though, make red light, which most of their "
            "neighbors can't see at all. In effect, they hunt with a private flashlight."
        ),
        "questions": [
            q("What is the talk mainly about?",
              "The chemical reaction that turns energy into light",
              "The reasons sunlight fades out in deep water",
              "The uses deep-sea animals make of their own light",
              "The contrast between blue and red light in seawater",
              "C", "main_idea",
              "The professor gives the chemistry briefly ('fairly simple') and then says, 'What's more "
              "interesting is what the light is for': a lure, an escape, a disguise, a hidden flashlight."),
            q("What does the professor mean when he says of bioluminescence, \"It's the rule\"?",
              "All deep-sea animals rely on the same chemistry.",
              "Making light is normal for life at that depth.",
              "Scientists have a law that accounts for it.",
              "No animal survives down there without it.",
              "B", "inference",
              "He says 'down there it's not the exception. It's the rule': producing light is the usual "
              "thing among deep-sea creatures, not a rarity. He does not say that every animal needs it."),
            q("Why does the professor say of the hatchetfish, \"It hides by shining\"?",
              "Its glow cancels the dark shape it would show from below.",
              "Its glow dazzles an attacker while it slips away.",
              "Its glow draws small fish toward its mouth.",
              "Its glow is a color its neighbors cannot see.",
              "A", "function",
              "'Seen from below, a fish is a dark shape against that glow. By lighting its belly to match, the "
              "hatchetfish erases its own shadow.' The other three describe the shrimp, the anglerfish and "
              "the dragonfish."),
            q("What advantage does red light give the dragonfish?",
              "Its light travels farther than blue light does.",
              "Its light blends with the faint glow from the surface.",
              "It can confuse attackers with a glowing cloud.",
              "It can light up prey without being noticed.",
              "D", "inference",
              "Red light is something 'most of their neighbors can't see at all. In effect, they hunt with a "
              "private flashlight': the dragonfish sees, and the others do not know. It is blue that "
              "'travels farthest'."),
        ],
    },
]

# ===============================================================================================================
# WRITING
# ===============================================================================================================
WRITING = {
    "build": [
        build("Do you want to get lunch at the new noodle place?",
              "Sorry, my class does not end until one o'clock.",
              ["my class", "does", "not", "end", "until", "one o'clock"], "negation", prefix="Sorry,"),
        build("I just came back from the bookstore.",
              "Did they have the book that you needed?",
              ["did", "they", "have", "the book", "that", "you needed"], "yes_no_question"),
        build("I finally found an apartment near the university.",
              "How long does it take to walk to campus?",
              ["how long", "does", "it", "take", "to walk", "to campus"], "wh_question"),
        build("Did you enjoy the new science fiction movie?",
              "It was not as exciting as the book.",
              ["it was", "not as", "exciting", "as", "the book"], "comparison"),
        build("The heater in the seminar room is broken again.",
              "Should we ask the technician to bring a new one?",
              ["should", "we", "ask", "the technician", "to bring", "a new one"], "infinitive"),
        build("Why is the main entrance to the science building blocked?",
              "A new glass door is being installed today.",
              ["a new", "glass door", "is", "being", "installed"], "passive",
              suffix="today", extra="are"),
        build("Professor Ivanova's seminar sounds really interesting.",
              "Have you ever taken a course with her before?",
              ["have", "you ever", "taken", "a course", "with her"], "perfect",
              suffix="before", extra="took"),
        build("What are you working on this afternoon?",
              "I am reading the article that the professor mentioned yesterday.",
              ["I am", "reading", "the article", "that", "the professor", "mentioned yesterday"],
              "relative_clause"),
        build("I heard the campus gym is changing its opening hours.",
              "Did they say what time the gym will close on weekends?",
              ["what time", "the gym", "will", "close on weekends"], "embedded_question",
              prefix="Did they say"),
        build("The scholarship applications closed last Friday.",
              "If I had known about the deadline, I would have applied earlier.",
              ["I had known", "about", "the deadline", "I would", "have", "applied earlier"], "conditional",
              prefix="If"),
    ],
    "email": {
        "scenario": (
            "You want to apply for a six-week summer program in science journalism at another university. The "
            "application requires a recommendation letter from a professor, and the deadline is only ten days "
            "away. Last semester you took Professor Haddad's news writing course and received a high grade on "
            "your final article. You decide to write to Professor Haddad to ask for a letter."
        ),
        "to": "Professor Haddad",
        "subject": "Request for a recommendation letter",
        "bullets": [
            "Explain why you want to attend the program.",
            "Describe the work you did in Professor Haddad's course.",
            "Ask for the letter and say when it is needed.",
        ],
        "model": """
Dear Professor Haddad,

I hope you are well. I am writing to ask whether you would be willing to write a recommendation letter for me.

I am applying to the Summer Program in Science Journalism at Northgate University. I hope to become a science reporter, and the program would let me practice interviewing researchers and writing for a real student magazine.

I took your News Writing course last semester. For my final project, I wrote an article about water quality in the campus lake, and you kindly said that it was clear and carefully researched. I learned a great deal from your comments on my drafts.

I am sorry for the short notice, but the letter must be uploaded by March 20, which is ten days from now. I have attached my résumé and the program description. Please let me know if you need anything else.

Thank you very much for considering my request.

Sincerely,
Linh Tran
""".strip(),
    },
    "discussion": {
        "course": "environmental studies",
        "professor": {
            "name": "Dr. Marchetti",
            "post": (
                "This week we are looking at policies designed to reduce plastic waste. Many governments have "
                "targeted single-use plastic bags, but they have chosen different tools. Some, such as Kenya "
                "and Rwanda, have banned the bags completely. Others, such as Ireland, require stores to charge "
                "customers a small fee for each bag. Both approaches aim to change shoppers' habits. Which do "
                "you think is the better policy: banning single-use plastic bags or charging a fee for them? "
                "Why?"
            ),
        },
        "students": [
            {
                "name": "Yusuf",
                "post": (
                    "I think a ban is better because it is simple and it works immediately. When a fee is "
                    "small, many shoppers just pay it and keep using plastic bags, especially people with "
                    "higher incomes. A ban treats everyone the same way. After a few weeks, bringing a reusable "
                    "bag becomes a normal habit, just like bringing a wallet."
                ),
            },
            {
                "name": "Greta",
                "post": (
                    "I prefer a fee. A ban removes people's choice, and sometimes a plastic bag is really "
                    "necessary, for example when you buy fresh fish or forget your own bag. A fee still makes "
                    "people think twice, and the money collected can pay for recycling programs or beach "
                    "cleanups. A ban produces no money at all for the environment."
                ),
            },
        ],
        "model": (
            "I believe that charging a fee is the better policy, as long as the fee is high enough to matter. "
            "Yusuf is right that a very small charge is easy to ignore, but that is an argument for raising the "
            "price, not for a ban. Greta mentions that the money can support recycling, and I would add another "
            "advantage: a fee is much easier to enforce. When bags are banned completely, some shops keep "
            "handing them out secretly, and inspectors must visit every market to stop them. With a fee, stores "
            "simply record each bag at the cash register, so the rule is followed almost automatically. "
            "Finally, a fee can be adjusted. If people are still using too many bags after a year, the "
            "government can increase the charge step by step until the habit really changes."
        ),
    },
}

# ===============================================================================================================
# SPEAKING
# ===============================================================================================================
SPEAKING = {
    "repeat": {
        "scenario": (
            "You are learning how to show new members around a fitness center. Listen to your manager and "
            "repeat what he says. Repeat only once."
        ),
        "picture": "A fitness center lobby with a reception desk, treadmills behind a glass wall and a pool "
                   "entrance on the left.",
        "voice": "M-AU",
        "sentences": [
            "The changing rooms are down the hall.",
            "Every member gets a free towel.",
            "The swimming pool is open from six in the morning until nine at night.",
            "You can book a fitness class online or on our phone app.",
            "Please wipe down each machine after you finish using it.",
            "If you'd like a personal training session, you can sign up with any of our coaches.",
            "Before you leave today, I'll show you how the lockers work so that you can store your things safely.",
        ],
    },
    "interview": {
        "topic": "travel and vacations",
        "scenario": (
            "You have agreed to take part in a research study about travel and vacations. You will have a short "
            "online interview with a researcher. The researcher will ask you some questions."
        ),
        "voice": "F-UK",
        "questions": [
            {
                "kind": "event",
                "q": (
                    "Thank you for taking part in this study. Let's start with your own experience. Please "
                    "tell me about a trip you took that you remember well. Where did you go, and what made it "
                    "memorable?"
                ),
                "model": (
                    "A trip I remember very well is a visit to my grandparents' village two summers ago. I "
                    "went with my cousin, and we traveled by train for almost nine hours. The village is in "
                    "the mountains, so the air was cool and clean, which was a big change from the city. What "
                    "made the trip memorable was how simple each day was. We helped my grandfather pick apples "
                    "in the morning, swam in the river in the afternoon, and listened to his stories at night. "
                    "There was almost no phone signal, so nobody looked at a screen. I came home feeling "
                    "completely rested."
                ),
            },
            {
                "kind": "life",
                "q": (
                    "Some people like to plan every detail of a vacation in advance, while others prefer to "
                    "decide what to do after they arrive. Which kind of traveler are you, and why?"
                ),
                "model": (
                    "I am definitely a planner, although I leave a little free time. Before a trip, I book my "
                    "transportation and my accommodation, and I make a short list of places I really want to "
                    "see. The main reason is money. Tickets and rooms are usually cheaper when you reserve "
                    "them early, and as a student I have to be careful with my budget. Planning also saves "
                    "time, because I don't spend half a morning deciding where to go. However, I never fill "
                    "the whole schedule. I always keep one afternoon open, since the best moments often happen "
                    "when you simply walk around without a plan."
                ),
            },
            {
                "kind": "opinion",
                "q": (
                    "Now I'd like to ask for your opinion. Some people say that you learn more by traveling to "
                    "another country than by reading or watching videos about it. Do you agree or disagree? "
                    "Why?"
                ),
                "model": (
                    "I mostly agree. Books and videos can give you facts, but they are chosen and edited by "
                    "someone else, so you only see what that person wants to show. When you travel, you notice "
                    "small things that nobody films, such as how people wait in line, how loudly they speak, "
                    "or what they eat for breakfast. You also have to solve real problems, like buying a "
                    "ticket in another language, and that teaches you a lot. On the other hand, a short trip "
                    "can give a false picture, because tourists usually see only the most famous places. So I "
                    "think travel teaches more, but only if you stay long enough and talk to local people."
                ),
            },
            {
                "kind": "opinion",
                "q": (
                    "Here is my final question. Popular tourist destinations sometimes become so crowded that "
                    "daily life gets harder for the people who live there. Do you think cities should limit "
                    "the number of tourists who can visit? Why or why not?"
                ),
                "model": (
                    "Yes, I think cities should be able to limit tourist numbers when it is really necessary. "
                    "In very popular places, residents face higher rents, crowded buses, and noise late at "
                    "night, and some of them eventually move away. If that continues, the city loses the local "
                    "life that made it attractive in the first place. However, I would not close the city to "
                    "visitors. A better method is to control the busiest places and times, for example by "
                    "selling a fixed number of tickets for a famous square or museum each day. Cities can also "
                    "encourage people to come in the quiet season. In this way, tourism still supports local "
                    "jobs without making life unpleasant for residents."
                ),
            },
        ],
    },
}

FORM = {
    "number": 4,
    "theme": "Borrowed words and distant planets; placebos, cold desert nights, shared pastures, living light",
    "reading": {"router": READING_ROUTER, "lower": READING_LOWER, "upper": READING_UPPER},
    "listening": {"router": LISTENING_ROUTER, "lower": LISTENING_LOWER, "upper": LISTENING_UPPER},
    "writing": WRITING,
    "speaking": SPEAKING,
}
