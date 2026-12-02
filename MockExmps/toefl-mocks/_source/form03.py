"""TOEFL iBT practice test 03. Same structure as form01.py; content follows the Form 03 row of AUTHORING.md."""

from common import build, lcr, q

# ===============================================================================================================
# READING
# ===============================================================================================================
READING_ROUTER = [
    {
        "type": "complete_words",
        "subject": "Geology",
        "text": (
            "Plate tectonics is the theory that Earth's outer shell is broken into large pieces called plates. "
            "These pla[tes] move ve[ry] slowly, usu[ally] by on[ly] a f[ew] centimeters ea[ch] year. "
            "Most earthquakes a[nd] volcanic erup[tions] happen al[ong] the bound[aries] between plates. "
            "When two plates collide, the land can be pushed upward to form mountain ranges such as the "
            "Himalayas. "
            "The theory also explains why the continents have changed position over millions of years."
        ),
    },
    {
        "type": "complete_words",
        "subject": "Psychology",
        "text": (
            "Human memory is the ability to keep information and use it at a later time. "
            "Psychologists bel[ieve] that mem[ory] works i[n] three sta[ges]. "
            "First, the br[ain] receives n[ew] information thr[ough] the sen[ses], such a[s] sight a[nd] "
            "hearing. "
            "Next, it stores this information, sometimes for a few seconds and sometimes for a lifetime. "
            "Finally, the stored information is recalled when a person needs it, for example during an exam."
        ),
    },
    {
        "type": "daily_life",
        "format": "menu",
        "heading": "Read a café menu board.",
        "text": """
THE COPPER KETTLE CAFÉ
Today's Menu: Thursday

Soup of the day (tomato and basil): $4.50
Grilled cheese sandwich: $6.00
Chicken wrap with salad: $7.50
Vegetable pasta: $8.00

LUNCH DEAL, 11:30 a.m. to 2:00 p.m.
Any sandwich or wrap with a cup of soup for $9.00

All hot drinks are half price after 3:00 p.m.
Sorry, we have no blueberry muffins today.
""".strip(),
        "questions": [
            q("A customer orders a chicken wrap and a cup of soup at 2:30 p.m. How much will the customer pay?",
              "$7.50",
              "$9.00",
              "$10.50",
              "$12.00",
              "D", "detail",
              "The lunch deal runs only from '11:30 a.m. to 2:00 p.m.', so at 2:30 the customer pays the two "
              "menu prices: $7.50 + $4.50 = $12.00. $9.00 is the deal price; $10.50 is a grilled cheese "
              "sandwich with soup."),
            q("What can be inferred from the menu board?",
              "The vegetable pasta can be part of the lunch deal.",
              "Blueberry muffins are usually sold at the café.",
              "Hot drinks cost the least during the lunch deal.",
              "Tomato and basil soup is served there every day.",
              "B", "inference",
              "'Sorry, we have no blueberry muffins today' shows that muffins are normally sold. The deal "
              "covers 'any sandwich or wrap', not pasta; hot drinks are half price only 'after 3:00 p.m.', "
              "so they are cheapest in the late afternoon, not at lunch; 'soup of the day' on 'Today's "
              "Menu' means the soup changes."),
        ],
    },
    {
        "type": "daily_life",
        "format": "email",
        "heading": "Read an email.",
        "text": """
To: Students in HIST 214
From: Farida Rahimi, History Department Office
Subject: Change to Dr. Castellano's office hours

Dear students,

Dr. Castellano will be attending a conference from Tuesday to Thursday next week, so his regular office hours on Wednesday afternoon are canceled for that week only. To make up for this, he will hold extra office hours on Monday of that week, October 12, from 10:00 a.m. to 12:00 p.m. in his usual office, Room 318.

If you cannot come on Monday, you may book a fifteen-minute video meeting for Friday using the sign-up sheet on the course website. Please do not email Dr. Castellano to arrange a time, since he will have limited internet access while he is away. Regular office hours will start again the following Wednesday.

Best regards,
Farida Rahimi
Department Assistant
""".strip(),
        "questions": [
            q("Why did Ms. Rahimi send the email?",
              "To invite history students to a conference next week",
              "To announce that a class will now meet in Room 318",
              "To tell students about a short-term change in office hours",
              "To ask students to sign up for a regular weekly meeting",
              "C", "purpose",
              "The Wednesday office hours 'are canceled for that week only', and the email gives the "
              "replacement times."),
            q("What should a student who has classes all Monday morning do in order to talk with "
              "Dr. Castellano that week?",
              "Send him an email to arrange another time",
              "Use the course website to book a video meeting",
              "Go to Room 318 on Wednesday afternoon",
              "Call Ms. Rahimi at the department office",
              "B", "detail",
              "The extra office hours are on Monday from 10:00 a.m. to 12:00 p.m. 'If you cannot come on "
              "Monday, you may book a fifteen-minute video meeting for Friday using the sign-up sheet on the "
              "course website.' Students are told not to email him, and Wednesday is canceled."),
            q("During the week of the conference, when can a student meet Dr. Castellano in person?",
              "On Monday morning",
              "On Wednesday afternoon",
              "On Friday, by appointment",
              "On Thursday evening",
              "A", "inference",
              "He is at the conference 'from Tuesday to Thursday', the Wednesday hours 'are canceled', and "
              "Friday is 'a fifteen-minute video meeting'. That leaves the extra hours 'on Monday of that "
              "week... in his usual office'."),
        ],
    },
    {
        "type": "daily_life",
        "format": "social_post",
        "heading": "Read a post in a neighborhood group.",
        "text": """
Maple Street Neighbors
Posted by Tomás R., 40 minutes ago

MISSING CAT: Our cat Pepper got out through an open window last night. He is small and black with one white front paw, and he is wearing a red collar. He is friendly but easily frightened, so please don't run after him. If you see him near Maple Street or Linden Park, call me at 555-0163. Thank you!
""".strip(),
        "questions": [
            q("What does Tomás want a neighbor who sees Pepper to do?",
              "Bring the cat back to Maple Street",
              "Leave a window open for the cat",
              "Phone him and not chase the cat",
              "Hold the cat by its red collar",
              "C", "detail",
              "'Please don't run after him. If you see him near Maple Street or Linden Park, call me.' He "
              "does not ask anyone to catch or carry the cat."),
            q("Why does Tomás say that Pepper is easily frightened?",
              "To warn neighbors that the cat may scratch them",
              "To explain why people should not chase the cat",
              "To explain how the cat got out of the window",
              "To show that the cat does not like people",
              "B", "purpose",
              "'He is friendly but easily frightened, so please don't run after him': the fear is the reason "
              "for the request. 'Friendly' rules out a cat that dislikes people."),
        ],
    },
    {
        "type": "daily_life",
        "format": "advertisement",
        "heading": "Read an advertisement.",
        "text": """
FOR RENT: BRIGHT ONE-BEDROOM APARTMENT
48 Alder Lane, second floor

- $850 per month. Water and heating are included; the tenant pays for electricity and internet.
- Available from August 1. Minimum lease: twelve months.
- Five-minute walk to the Route 6 bus stop, then fifteen minutes by bus to the university.
- New refrigerator and stove. Shared washing machines in the basement (coins needed).
- Small balcony facing the garden.
- No smoking. Cats are welcome, but sorry, no dogs.

A deposit equal to one month's rent is due when you sign the lease.

Viewings: Saturdays, 10:00 a.m. to 1:00 p.m., by appointment only.
Contact Ms. Ilves at 555-0178 or ilves.rentals@aldermail.example.
""".strip(),
        "questions": [
            q("How much is the deposit that a new tenant must pay?",
              "$850",
              "$1,700",
              "$5,100",
              "$10,200",
              "A", "detail",
              "The deposit is 'equal to one month's rent', and the rent is '$850 per month'. $10,200 is the "
              "rent for the whole twelve-month lease."),
            q("Who would probably NOT be able to rent this apartment?",
              "A nonsmoker who owns two cats",
              "A student who will stay for one semester",
              "A person who travels to campus by bus",
              "A tenant who can move in only in September",
              "B", "inference",
              "'Minimum lease: twelve months' rules out a one-semester stay. Cats are welcome, a bus stop is "
              "five minutes away, and 'available from August 1' allows a later move."),
            q("Which of the following will a tenant have to pay extra for?",
              "Heating the apartment in winter",
              "Water used in the kitchen",
              "Washing clothes in the basement",
              "Booking a time to see the apartment",
              "C", "inference",
              "The shared washing machines are marked 'coins needed'. 'Water and heating are included', and "
              "nothing says that a viewing costs money."),
        ],
    },
    {
        "type": "academic",
        "subject": "Psychology",
        "title": "Why We Put Things Off",
        "paragraphs": [
            "Almost everyone has delayed an important task, such as studying for an exam, even when they knew "
            "the delay would cause trouble later. This habit is called procrastination. It is often blamed on "
            "laziness or poor time management, but many psychologists now believe that the real cause lies "
            "elsewhere.",
            "According to this view, procrastination is mainly a way of managing emotions. A difficult task can "
            "produce unpleasant feelings, including boredom, anxiety, and doubt about one's own ability. Turning "
            "to something more enjoyable, like watching videos, brings immediate relief. The human mind also "
            "tends to value rewards that come now more than rewards that come later, so the comfort of the "
            "present moment easily outweighs a distant deadline. The relief is temporary, however, and the "
            "unfinished work usually returns with added stress and guilt.",
            "Understanding this cycle suggests practical remedies. Dividing a large project into small steps "
            "makes the first step less frightening, and removing distractions, for example by switching off a "
            "phone, reduces temptation. Surprisingly, being kind to oneself also seems to help. In one study, "
            "students who forgave themselves for delaying their preparation for an exam procrastinated less "
            "before the next one. Harsh self-criticism, by contrast, tends to increase the negative feelings "
            "that led to the delay in the first place.",
        ],
        "questions": [
            q("What is the passage mainly about?",
              "Why poor time management makes students miss deadlines",
              "How stress and guilt affect the results of exams",
              "Why enjoyable activities make hard tasks easier",
              "How feelings drive procrastination and what reduces it",
              "D", "main_idea",
              "Paragraph 2 explains procrastination as 'a way of managing emotions'; paragraph 3 gives "
              "'practical remedies'. Time management is named only as the cause that psychologists now doubt."),
            q("How does paragraph 3 relate to paragraph 2?",
              "It offers solutions that follow from the explanation in paragraph 2.",
              "It questions the explanation of procrastination given in paragraph 2.",
              "It describes the study that first led to the view in paragraph 2.",
              "It adds further causes of the problem described in paragraph 2.",
              "A", "paragraph_relationship",
              "Paragraph 3 opens, 'Understanding this cycle suggests practical remedies': the remedies are "
              "drawn from the emotional explanation in paragraph 2."),
            q('The word "outweighs" in the passage is closest in meaning to',
              "takes the place of",
              "matters more than",
              "depends on",
              "leads to",
              "B", "vocabulary",
              "To outweigh something is to be greater or more important than it: because the mind values "
              "rewards 'that come now', present comfort counts for more than 'a distant deadline'."),
            q("Why does the author mention a study of students preparing for an exam?",
              "To show that exams are a major cause of anxiety",
              "To prove that most students put off studying",
              "To explain how small steps make a task easier",
              "To support the idea that self-forgiveness helps",
              "D", "purpose",
              "The study follows 'Surprisingly, being kind to oneself also seems to help': students who "
              "forgave themselves 'procrastinated less before the next' exam."),
            q("What does the author imply about the belief that procrastinators are simply lazy?",
              "It is supported by the study of students.",
              "It explains why self-criticism is useful.",
              "It misses the part that emotions play.",
              "It applies only to people with poor time management.",
              "C", "inference",
              "Procrastination 'is often blamed on laziness or poor time management, but... the real cause "
              "lies elsewhere': it is 'mainly a way of managing emotions'."),
        ],
    },
]

READING_LOWER = [
    {
        "type": "complete_words",
        "subject": "History",
        "text": (
            "The printing press is a machine that changed the way books were made in Europe. "
            "Before i[t] was inve[nted], people cop[ied] every bo[ok] by ha[nd], so bo[oks] were ra[re] and "
            "expe[nsive]. "
            "In the 1400s, Johannes Gutenberg bu[ilt] a pr[ess] with small metal letters that could be used "
            "again. "
            "Printers could now make many copies of a page in a short time. "
            "As books became cheaper, more people learned to read, and new ideas traveled faster."
        ),
    },
    {
        "type": "daily_life",
        "format": "receipt",
        "heading": "Read a receipt.",
        "text": """
BRIGHTWAY HOME STORE
212 Harbor Road
March 14, 2:35 p.m.

Desk lamp: $18.00
Bath towels (2): $12.00
Coffee mug: $5.00
TOTAL: $35.00
Paid by card

RETURNS: Bring this receipt within 30 days to get your money back. Without a receipt, we can only give store credit. Sale items cannot be returned.

Thank you for shopping with us!
""".strip(),
        "questions": [
            q("What does the receipt say about sale items?",
              "They cost less if you pay by card.",
              "They can be returned within 30 days.",
              "They cannot be taken back.",
              "They can be exchanged for store credit.",
              "C", "detail",
              "'Sale items cannot be returned.' The 30 days and the store credit are for other items."),
            q("A customer wants to get money back for the desk lamp. What must the customer do?",
              "Return the lamp in the first week",
              "Ask for store credit at the desk",
              "Pay for the lamp with the same card",
              "Bring the receipt within 30 days",
              "D", "detail",
              "'Bring this receipt within 30 days to get your money back.' Without a receipt the store gives "
              "only store credit."),
        ],
    },
    {
        "type": "daily_life",
        "format": "memo",
        "heading": "Read a memo.",
        "text": """
MEMO

To: All employees
From: Grace Mbeki, Office Manager
Date: May 5
Subject: New parking rules

Starting Monday, May 11, the parking lot behind our building will have new rules.

1. Every car must show a parking card in the front window. You can pick up your card at the front desk this week. It is free.
2. The six spaces near the back door are for visitors only. Please do not park there.
3. The lot will be locked at 8:00 p.m. every evening. If you plan to work late, park on Mill Street instead.

Cars without a card may be removed, and the owner will have to pay $60 to get the car back.

Thank you for your help.
""".strip(),
        "questions": [
            q("What should employees who drive to work do this week?",
              "Pay $60 for a parking card",
              "Move their cars to Mill Street",
              "Show their cards at the back door",
              "Get a parking card at the front desk",
              "D", "detail",
              "'You can pick up your card at the front desk this week. It is free.' The $60 is for getting a "
              "removed car back."),
            q("Who may park in the spaces near the back door?",
              "People who come to visit the company",
              "Employees who plan to work late",
              "Drivers who do not have a card yet",
              "The office manager and her staff",
              "A", "detail",
              "'The six spaces near the back door are for visitors only.'"),
            q("Why might an employee park on Mill Street?",
              "The lot is for visitors only after May 11.",
              "The employee has not picked up a card.",
              "The employee will leave after 8:00 p.m.",
              "Parking on Mill Street is free this week.",
              "C", "inference",
              "The lot is locked at 8:00 p.m.: 'If you plan to work late, park on Mill Street instead.'"),
        ],
    },
]

READING_UPPER = [
    {
        "type": "complete_words",
        "subject": "Sociology",
        "text": (
            "Urbanization is the process by which a growing share of a country's population comes to live in "
            "cities. "
            "It typi[cally] occurs wh[en] people le[ave] rural ar[eas] in sea[rch] of emplo[yment] and "
            "educ[ation]. "
            "Although cities of[fer] greater opport[unities], rapid gro[wth] frequently creates overcrowded "
            "housing and heavy traffic. "
            "Governments must therefore plan carefully for water, transport, and schools. "
            "Today, more than half of the world's people live in urban areas, and the proportion is still rising."
        ),
    },
    {
        "type": "academic",
        "subject": "Environmental science",
        "title": "Reading the Rings",
        "paragraphs": [
            "In regions with distinct seasons, a tree adds a new layer of wood beneath its bark every year. "
            "Rapid growth in spring produces pale wood, while slower growth late in the summer leaves a thin, "
            "dark band. Together, the two form one annual ring, so counting the rings of a trunk reveals the "
            "tree's age. The rings record far more than age, however.",
            "Because trees grow more in favorable years, a wide ring generally indicates plentiful rain and a "
            "narrow one drought or cold. Trees throughout a region therefore share a similar sequence of wide "
            "and narrow rings. By matching the pattern in a living tree with the overlapping pattern in older "
            "wood, such as beams from historic buildings, researchers can extend the record back thousands of "
            "years. This technique has allowed archaeologists to date ancient wooden structures to the very "
            "year their timber was cut, and it has given climate scientists a year-by-year account of past "
            "droughts.",
            "The method is not without shortcomings. Many tropical trees, which grow throughout the year, form "
            "no clear annual rings. Moreover, a narrow ring is ambiguous: it may reflect a dry year, but an "
            "insect attack or the shade of a taller neighbor can stunt growth as well. For this reason, "
            "scientists avoid drawing conclusions from a single tree and compare samples from many trees "
            "instead.",
        ],
        "questions": [
            q("Which statement best expresses the main idea of the passage?",
              "Tree rings are a valuable but imperfect record of past conditions.",
              "Tree rings have replaced older ways of dating wooden structures.",
              "Tree rings are of more use to archaeologists than to climate scientists.",
              "Tree rings can be read only in trees that have already been cut down.",
              "A", "main_idea",
              "The rings 'record far more than age' (paragraphs 1 and 2), yet 'the method is not without "
              "shortcomings' (paragraph 3). The passage compares neither older methods nor the two groups of "
              "researchers, and it speaks of the pattern 'in a living tree'."),
            q("Why can the ring pattern of a living tree be matched with that of a centuries-old beam?",
              "Old beams were usually cut from trees that are still alive today.",
              "Wood goes on adding thin rings for a few years after it is cut.",
              "Trees in one region lay down a similar pattern of good and bad years.",
              "Builders in the past chose timber that had unusually wide rings.",
              "C", "inference",
              "'Trees throughout a region therefore share a similar sequence of wide and narrow rings', so "
              "the years in which an old tree and a younger one were both alive show the same 'overlapping "
              "pattern'."),
            q('The word "shortcomings" in the passage is closest in meaning to',
              "exceptions",
              "flaws",
              "rivals",
              "refinements",
              "B", "vocabulary",
              "A shortcoming is a fault or flaw. The paragraph lists what the method cannot do: it fails "
              "with many tropical trees, and a narrow ring does not show its own cause."),
            q("A researcher finds one unusually narrow ring in a sample taken from a single tree. Based on the "
              "passage, what should the researcher conclude?",
              "The tree grew in a region that has no distinct seasons.",
              "The region went through a severe drought in that year.",
              "More trees must be studied to find the cause.",
              "The tree was attacked by insects rather than short of water.",
              "C", "inference",
              "A narrow ring 'is ambiguous': drought, insects or shade can each cause it. 'For this reason, "
              "scientists avoid drawing conclusions from a single tree and compare samples from many trees "
              "instead.'"),
            q("Why does the author mention tropical trees?",
              "To point out that the method cannot be used everywhere",
              "To show where the longest ring records have been found",
              "To explain why some rings are much darker than others",
              "To give an example of rings that mislead researchers",
              "A", "purpose",
              "The sentence follows 'The method is not without shortcomings': trees that 'grow throughout "
              "the year, form no clear annual rings', so there is nothing to count or match. They do not "
              "mislead; they give no record."),
        ],
    },
]

# ===============================================================================================================
# LISTENING
# ===============================================================================================================
LISTENING_ROUTER = [
    lcr("M-US", "Where did you park your bike this morning?",
        "At about eight, before class.",
        "It's the blue one with a basket.",
        "I usually walk in the park.",
        "By the science lab, as usual.",
        "D", "'Where' needs a place. 'At about eight' answers 'when', 'the blue one' answers 'which', and the "
             "third reply only repeats the word 'park'."),
    lcr("F-UK", "Have you handed in your history essay yet?",
        "It's on trade in ancient Egypt.",
        "He teaches history on Mondays.",
        "I'm still fixing the last page.",
        "By hand, with a blue pen.",
        "C", "The key answers indirectly: the essay is not finished, so it has not been handed in. 'It's on "
             "trade' answers 'what is it about', and 'He teaches history' is about another person."),
    lcr("M-AU", "Would you mind keeping your voice down in here?",
        "Of course. I'll speak up a bit.",
        "No, I don't mind the noise.",
        "Sorry. I didn't realize I was so loud.",
        "It's down the hall on the left.",
        "C", "A request to speak quietly is met with an apology. 'I'll speak up' promises the opposite, and "
             "'I don't mind the noise' answers as if the speaker had asked whether noise was a problem."),
    lcr("F-US", "How often does the shuttle to the train station run?",
        "Three or four times an hour.",
        "It takes about half an hour.",
        "It leaves from the main gate.",
        "I ran there this morning.",
        "A", "'How often' asks for frequency. 'It takes about half an hour' answers 'how long' and 'from the "
             "main gate' answers 'where'."),
    lcr("M-UK", "I think I left my umbrella in the lecture hall.",
        "Thanks. I wondered where it was.",
        "No, the lecture is in the other hall.",
        "The hall may still be open. Let's check.",
        "I'd rather sit on the left.",
        "C", "The helpful reaction to a forgotten item is to offer to go back for it. 'Thanks. I wondered where "
             "it was' is what the owner would say when someone else found it."),
    lcr("F-AU", "What did you think of the guest speaker?",
        "I think she's on at four o'clock.",
        "Yes, I thought of her as well.",
        "Honestly, I expected a bit more.",
        "About two hundred guests, I heard.",
        "C", "The question asks for an opinion. The key gives one indirectly: the speaker was disappointing. "
             "'She's on at four' answers 'when', and 'Yes' cannot answer a 'what' question."),
    lcr("M-US", "Would you like me to save you a seat at the front?",
        "Sure, I'll keep one free for you.",
        "No, this seat isn't taken.",
        "I saved it all on my laptop.",
        "Please do. I may be a bit late.",
        "D", "An offer is accepted with 'Please do'. 'I'll keep one free for you' turns the offer around, and "
             "'this seat isn't taken' answers a different question."),
    lcr("F-UK", "Isn't the chemistry lab closed on Fridays?",
        "Only in the afternoon, I think.",
        "Yes, it's close to the library.",
        "No, the lab report is due Friday.",
        "Yes, I take chemistry on Fridays.",
        "A", "The key corrects the speaker's belief: the lab is closed for only part of the day. The replies "
             "about the lab report and the chemistry class say nothing about whether the lab is open."),
    lcr("M-AU", "Do you know who's teaching the drawing class next term?",
        "It's on Tuesdays in the art studio.",
        "Yes, I've known her for years.",
        "She's drawing a picture of the lake.",
        "Mr. Banerjee again, from what I hear.",
        "D", "'Do you know who...' asks for a person. 'On Tuesdays in the art studio' answers 'when' and "
             "'where'; 'I've known her for years' answers 'Do you know her?'"),
    lcr("F-US", "This coffee machine just took my money and gave me nothing.",
        "Thanks, but I've just had one.",
        "It's two dollars a cup, I think.",
        "The front desk can refund you.",
        "No, I gave it back to you.",
        "C", "The speaker is complaining about a broken machine; the key says how to get the money back. "
             "'Thanks, but I've just had one' would answer an offer of coffee, and the price was not asked."),
    lcr("M-UK", "How come you weren't at practice yesterday?",
        "My shift at work ran late.",
        "By bus, the same as always.",
        "It was in the gym at six.",
        "Yes, I practice every day.",
        "A", "'How come' means 'why'. Only the key gives a reason. 'By bus' takes 'how come' literally, and "
             "'in the gym at six' answers 'where' and 'when'."),
    lcr("F-AU", "Should I bring anything to the study session tonight?",
        "Just your notes from last week.",
        "It's in room twelve at seven.",
        "Yes, I brought it back yesterday.",
        "Sure, I'll bring you a copy.",
        "A", "The key says what to bring. 'Room twelve at seven' answers 'where' and 'when', and 'I'll bring you "
             "a copy' answers a request, not a question about what the speaker should bring."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between a student and an employee at a campus print center.",
        "voices": {"Man": "M-AU", "Woman": "F-US"},
        "script": [
            ("Man", "Hi. I'm here to pick up a poster. I sent the file on Monday. The name's Emre Kaya."),
            ("Woman", "Kaya... here it is. Oh. It looks like it was printed in the small size, not the large one "
                      "you ordered."),
            ("Man", "Oh no. My presentation is at two o'clock this afternoon."),
            ("Woman", "Don't worry. The large printer's free right now, so I can print it again. It takes about "
                      "forty minutes."),
            ("Man", "Will I have to pay again?"),
            ("Woman", "No, of course not. It was our mistake. Do you want to wait here?"),
            ("Man", "I've got a class now. I'll come back at noon."),
            ("Woman", "That's fine. It'll be rolled up and waiting at this desk."),
        ],
        "questions": [
            q("What is the problem with the man's poster?",
              "The file he sent could not be opened.",
              "It was printed too late for his talk.",
              "It was handed to another student.",
              "It came out smaller than he ordered.",
              "D", "detail",
              "'It was printed in the small size, not the large one you ordered.'"),
            q("What can be inferred about the new poster?",
              "It will cost the man half the usual price.",
              "It will be made on the smaller printer.",
              "It will be ready well before his presentation.",
              "It will be taken to the man's classroom.",
              "C", "inference",
              "Printing 'takes about forty minutes', he will 'come back at noon', and the presentation is "
              "'at two o'clock'. He pays nothing ('It was our mistake'), and the poster waits 'at this desk'."),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation between two friends.",
        "voices": {"Man": "M-UK", "Woman": "F-AU"},
        "script": [
            ("Man", "So, what should we make for the dinner on Friday? Everyone's bringing something."),
            ("Woman", "I was thinking of my chicken curry. People always like it."),
            ("Man", "Hmm, but Jonas and Mei don't eat meat, remember?"),
            ("Woman", "Oh, right. I forgot. What about a vegetable curry, then? With chickpeas."),
            ("Man", "That works. And I could make rice to go with it."),
            ("Woman", "Perfect. But we don't have a pot that's big enough for eight people."),
            ("Man", "My neighbor has a huge one. I'll ask her tonight."),
            ("Woman", "Great. Then I'll go shopping for the vegetables tomorrow morning."),
        ],
        "questions": [
            q("Why does the woman give up her first idea for the dinner?",
              "The man does not like her chicken curry.",
              "Their pot is too small to make a curry in.",
              "People have eaten her curry too often.",
              "Two of the guests do not eat meat.",
              "D", "detail",
              "'Jonas and Mei don't eat meat, remember?' She then suggests a vegetable curry. The pot comes "
              "up later, and people 'always like' her curry."),
            q("What will the man do for the dinner?",
              "Make the curry and buy the chickpeas",
              "Shop for vegetables tomorrow morning",
              "Ask Jonas and Mei to bring a big pot",
              "Cook the rice and borrow a large pot",
              "D", "inference",
              "'I could make rice to go with it' and 'My neighbor has a huge one. I'll ask her tonight.' The "
              "woman makes the curry and shops for the vegetables."),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation between a student and a professor.",
        "voices": {"Woman": "F-UK", "Man": "M-US"},
        "script": [
            ("Woman", "Professor Voss, do you have a minute? I wanted to ask about your seminar on city "
                      "planning."),
            ("Man", "Of course. Though I should tell you, it's been full since the first day of registration."),
            ("Woman", "I know. I'm on the waiting list. But I need it to graduate in the spring."),
            ("Man", "I see. The trouble is, the room only seats fifteen, so I can't simply add a chair."),
            ("Woman", "Is there any chance someone will drop it?"),
            ("Man", "It happens. Usually one or two students leave after the first week. Come to the first "
                    "meeting on Monday anyway."),
            ("Woman", "So I should just show up?"),
            ("Man", "Yes. If a seat opens up, I'll give it to whoever's there. And final-year students come "
                    "first."),
        ],
        "questions": [
            q("What does the professor mean when he says he \"can't simply add a chair\"?",
              "The room cannot hold any more students.",
              "He is not allowed to change the waiting list.",
              "He would rather keep the group small.",
              "The seminar is moving to a smaller room.",
              "A", "function",
              "'The room only seats fifteen, so I can't simply add a chair': the limit is the size of the "
              "room, not his wishes or a rule about the list."),
            q("Why is the woman likely to get a seat if one opens up?",
              "She was the first to join the waiting list.",
              "She has taken the professor's classes before.",
              "She asked the professor before anyone else.",
              "She is close to finishing her degree.",
              "D", "inference",
              "She needs the seminar 'to graduate in the spring', and the professor says 'final-year students "
              "come first'. Nothing is said about her place on the list."),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation in a shoe store.",
        "voices": {"Woman": "F-AU", "Man": "M-US"},
        "script": [
            ("Woman", "Hello. I'd like to return these running shoes. I bought them last Saturday."),
            ("Man", "Sure. Is there something wrong with them?"),
            ("Woman", "They're a little tight. I wore them around the house for an hour, and my toes hurt."),
            ("Man", "That's no problem, as long as you haven't worn them outside. Do you have the receipt?"),
            ("Woman", "Yes, here it is."),
            ("Man", "Thanks. Would you like to try a bigger size? We have a half size up in the same color."),
            ("Woman", "Hmm. Actually, I'd rather just get my money back. I want to look around some other "
                      "stores first."),
            ("Man", "All right. The refund will go back onto your card in three to five days."),
        ],
        "questions": [
            q("According to the man, what makes it possible for the woman to return the shoes?",
              "She has not worn them outdoors.",
              "She is willing to try a larger pair.",
              "She agreed to wait three to five days.",
              "One of the shoes has a fault in it.",
              "A", "inference",
              "'That's no problem, as long as you haven't worn them outside', and she wore them only "
              "'around the house'. Nothing is faulty: the shoes are only 'a little tight'. 'Three to five days' is "
              "how long the refund takes."),
            q("Why does the woman turn down the larger size?",
              "The store has it only in another color.",
              "She thinks a half size will not help.",
              "She wants to see what other stores have.",
              "She needs her money back within three days.",
              "C", "detail",
              "'I'd rather just get my money back. I want to look around some other stores first.' The larger "
              "pair is 'in the same color'."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement by a museum guide.",
        "voice": "M-AU",
        "script": (
            "Good morning, everyone, and welcome to the Harrowgate Museum of Natural History. My name's Callum, "
            "and I'll be your guide for the next hour. Before we go in, just a few rules. You're welcome to "
            "take photos, but please switch off your flash, because bright light can damage some of the older "
            "objects. Food and drinks have to stay in your bags. And please keep together as a group, since "
            "some of the rooms are quite narrow. If you have any questions, just ask me as we go. All right, "
            "let's begin with the dinosaur hall."
        ),
        "questions": [
            q("Why does the guide mention that some of the rooms are narrow?",
              "To explain why bags must be left outside",
              "To warn that taking photos is hard there",
              "To tell visitors that the tour will be short",
              "To explain why the group should stay together",
              "D", "function",
              "'Please keep together as a group, since some of the rooms are quite narrow.' Bags are not "
              "left outside: food and drinks 'have to stay in your bags'."),
            q("Which visitor would be breaking one of the guide's rules?",
              "One who drinks water in the dinosaur hall",
              "One who takes photos with the flash off",
              "One who asks a question during the tour",
              "One who carries a snack in a bag",
              "A", "inference",
              "'Food and drinks have to stay in your bags.' Photos are allowed without a flash, questions "
              "are welcome 'as we go', and a snack kept in a bag follows the rule."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement in a classroom.",
        "voice": "F-US",
        "script": (
            "OK, before you pack up, a quick change to the research assignment. I know several of you have "
            "other papers due this week, so I've decided to move our deadline from this Friday to next "
            "Wednesday. There's one more change. Instead of a written report, I'd like each of you to prepare a "
            "five-minute presentation with slides. You'll present in class on Wednesday and Thursday, and I'll "
            "post the order of speakers online tomorrow. You don't need to hand in anything on paper, but "
            "please upload your slides the night before you present."
        ),
        "questions": [
            q("How has the research assignment changed?",
              "It is due sooner and must include slides.",
              "It is due later and will be given as a talk.",
              "It is due on Friday and may be done in pairs.",
              "It is due later and must be printed out.",
              "B", "main_idea",
              "The deadline moves 'from this Friday to next Wednesday', and 'instead of a written report' "
              "each student prepares 'a five-minute presentation'. Nothing is handed in on paper."),
            q("What should a student who presents on Thursday do?",
              "Hand in a printed report on Thursday",
              "Upload the slides on Wednesday night",
              "Post the order of speakers online",
              "Upload the slides by Tuesday night",
              "B", "inference",
              "'Please upload your slides the night before you present': for a Thursday speaker that is "
              "Wednesday night. The professor, not the students, posts the order of speakers."),
        ],
    },
    {
        "type": "talk",
        "subject": "Zoology",
        "voice": "F-UK",
        "script": (
            "OK, let's start with a puzzle. How does an animal catch a tiny flying insect in complete darkness? "
            "Bats do it hundreds of times a night. And no, it's not because they have amazing eyes. By the way, "
            "bats aren't blind. That's a myth. But in the dark, they rely on something else, called "
            "echolocation. Here's how it works. As a bat flies, it sends out very short, very high calls. Most "
            "of them are too high for human ears, so to us the night seems quiet. When a call hits an object, "
            "say, a moth, an echo bounces back. The bat's brain measures how long that echo took to return. A "
            "quick echo means the moth is close. A slower one means it's farther away. And the bat doesn't call "
            "at a steady rate. When it's just searching, it might call ten or twenty times a second. But as it "
            "closes in on an insect, the calls come faster and faster, up to two hundred a second. Scientists "
            "actually call this the feeding buzz. So the bat gets more and more detail exactly when it needs "
            "it. Now, the insects aren't helpless. Some moths have ears that can pick up bat calls, and when "
            "they hear one, they dive toward the ground. So next time, we'll look at this contest between the "
            "hunter and the hunted."
        ),
        "questions": [
            q("What is the talk mainly about?",
              "Why bats hunt only when it is dark",
              "How moths have learned to hear bats",
              "Why the eyesight of bats is so poor",
              "How bats find their prey by using sound",
              "D", "main_idea",
              "The professor explains echolocation: calls, echoes and what the bat learns from them. She "
              "says bats 'aren't blind'; the moths come only at the end."),
            q("Why does the professor say that bats aren't blind?",
              "To explain how bats see moths at night",
              "To correct a common false belief",
              "To show that bats seldom need echolocation",
              "To compare bats' eyes with human eyes",
              "B", "function",
              "'By the way, bats aren't blind. That's a myth. But in the dark, they rely on something else.' "
              "She sets a popular belief right before going on."),
            q("A bat hears an echo that takes longer to return than the one before. What does this tell the bat?",
              "The insect is larger than it seemed.",
              "The insect has heard the bat's call.",
              "The insect is now farther away.",
              "The feeding buzz is about to begin.",
              "C", "detail",
              "'A quick echo means the moth is close. A slower one means it's farther away.'"),
            q("What can be inferred about a bat that is calling about two hundred times a second?",
              "It is searching a wide area for food.",
              "It is very close to catching an insect.",
              "It is warning other bats to stay away.",
              "It can be heard easily by people nearby.",
              "B", "inference",
              "When 'just searching' a bat calls 'ten or twenty times a second'; 'as it closes in on an "
              "insect, the calls come faster and faster, up to two hundred a second'. Most calls are 'too "
              "high for human ears'."),
        ],
    },
    {
        "type": "talk",
        "subject": "Economics",
        "voice": "M-UK",
        "script": (
            "Let's begin with a simple question. Why do countries trade at all? Why doesn't each country just "
            "make everything it needs? Well, part of the answer is obvious. Bananas grow easily in Ecuador. "
            "They don't grow easily in Norway. So Norway buys bananas, and it sells things like fish and oil. "
            "But here's the less obvious part. Trade can help both sides even when one country is better at "
            "making everything. This idea goes back to David Ricardo, an English economist writing in the early "
            "eighteen hundreds. Economists call it comparative advantage. Let me give you an everyday example. "
            "Imagine a doctor who also happens to type faster than her assistant. Should she do her own typing? "
            "No. Every hour she spends typing is an hour she isn't seeing patients, and that's where she's most "
            "valuable. So she hires the assistant, and they're both better off. Countries work the same way. A "
            "country gains by concentrating on what it does best, compared with its other options, and trading "
            "for the rest. Now, I'm not saying trade is painless. When cheaper imports arrive, some local "
            "factories close, and those workers pay a real price. But for the economy as a whole, most "
            "economists agree that specializing and trading leaves countries richer than doing everything "
            "alone."
        ),
        "questions": [
            q("What is the main topic of the talk?",
              "Why countries gain when they specialize and trade",
              "Why some countries are better at making everything",
              "How imports affect the workers in local factories",
              "How David Ricardo changed the way England traded",
              "A", "main_idea",
              "The talk opens with 'Why do countries trade at all?' and answers with comparative advantage: "
              "'specializing and trading leaves countries richer'."),
            q("What point does the professor make with the example of the doctor?",
              "Being better at a task is no reason to do it yourself.",
              "A fast typist can be worth as much as a doctor.",
              "People should be trained to do more than one job.",
              "Assistants usually work faster than their employers.",
              "A", "function",
              "The doctor types faster than her assistant, yet 'every hour she spends typing is an hour she "
              "isn't seeing patients, and that's where she's most valuable'. 'Countries work the same way.'"),
            q("What would the professor most likely say about a country that can make every product more "
              "efficiently than its neighbors?",
              "It has no reason to import anything.",
              "It can still gain by trading with them.",
              "It should keep its factories from closing.",
              "It will lose more than its neighbors gain.",
              "B", "inference",
              "'Trade can help both sides even when one country is better at making everything.' Like the "
              "doctor, such a country gains 'by concentrating on what it does best... and trading for the "
              "rest'."),
            q("What is the professor's attitude toward international trade?",
              "It mostly helps countries that are already rich.",
              "Its costs to workers are too small to matter.",
              "It is hard to say whether it helps or harms.",
              "It is good overall, though some people lose out.",
              "D", "attitude",
              "'I'm not saying trade is painless... those workers pay a real price. But for the economy as a "
              "whole' it 'leaves countries richer'."),
        ],
    },
]

LISTENING_LOWER = [
    lcr("F-AU", "Where is the nearest bus stop?",
        "It comes at seven thirty.",
        "Just across the street.",
        "The number five bus.",
        "It takes ten minutes.",
        "B", "'Where' needs a place. The other replies give a time, a bus number and a length of time."),
    lcr("M-UK", "Can I borrow your pen for a minute?",
        "Thanks. I'll give it back soon.",
        "No, I didn't write it.",
        "Sure. Here you go.",
        "It took about a minute.",
        "C", "A request is answered by agreeing and handing the pen over. 'Thanks. I'll give it back soon' is "
             "what the person who borrows the pen says."),
    lcr("F-US", "How was the concert last night?",
        "Great. The band played for two hours.",
        "It was at the town hall.",
        "I'm fine, thank you.",
        "It starts at eight tonight.",
        "A", "'How was...?' asks for a description. 'At the town hall' answers 'where', and 'I'm fine' answers "
             "'How are you?'"),
    lcr("M-AU", "Do you have any pets at home?",
        "Yes, my home is near here.",
        "No, I left it at home.",
        "I'd like to see your cat.",
        "Just one small dog.",
        "D", "The key tells the speaker about a pet. The other replies do not say whether the person has one."),
    lcr("F-UK", "Let's meet in front of the cinema at six.",
        "I met him there last year.",
        "Yes, it was a great movie.",
        "Sure. I'll see you there at six.",
        "There were six of us.",
        "C", "A plan to meet is accepted with 'Sure. I'll see you there at six.' The other replies talk about the past."),
    lcr("M-US", "It's really cold in this room.",
        "Yes, I caught a cold last week.",
        "Thanks, I'd love a cold drink.",
        "The room is on the second floor.",
        "I'll close the window.",
        "D", "The speaker feels cold; the key offers to fix the problem. The first reply uses 'cold' as an "
             "illness."),
    lcr("F-AU", "How much is this notebook?",
        "It has eighty pages.",
        "I need two of them.",
        "It's on the top shelf.",
        "Two dollars fifty.",
        "D", "'How much is...?' asks for a price. 'Eighty pages' answers 'how many pages'."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between two students in a university building.",
        "voices": {"Man": "M-US", "Woman": "F-UK"},
        "script": [
            ("Man", "Excuse me. Do you know where Room 15 is? I have a math class there."),
            ("Woman", "I'm looking for the same room. It's my first day here."),
            ("Man", "Mine, too. I walked down this hall, but the numbers stop at twelve."),
            ("Woman", "Maybe it's upstairs. Oh, look. There's a map on the wall."),
            ("Man", "Oh, good. Let's see... Room 15 is on the second floor, next to the library."),
            ("Woman", "Great. The class starts in five minutes."),
            ("Man", "Then let's go up together. I'm Kenji, by the way."),
            ("Woman", "Nice to meet you. I'm Sofia."),
        ],
        "questions": [
            q("What are the speakers trying to do?",
              "Find the library on the second floor",
              "Meet their new math teacher",
              "Find the room for their class",
              "Get a map of the building",
              "C", "detail",
              "The man asks where Room 15 is, and the woman says, 'I'm looking for the same room.'"),
            q("Where is Room 15?",
              "Upstairs, beside the library",
              "At the end of the first hall",
              "Next to Room 12",
              "Behind the map on the wall",
              "A", "detail",
              "'Room 15 is on the second floor, next to the library.' The numbers in the first hall 'stop at "
              "twelve'."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement in a university cafeteria.",
        "voice": "M-AU",
        "script": (
            "Attention, students. Starting next Monday, the cafeteria will have new opening hours. Breakfast "
            "will be served from seven to nine thirty. Lunch will start at eleven thirty and finish at two. In "
            "the evening, the cafeteria will now stay open until eight o'clock, one hour later than before. On "
            "Saturdays and Sundays, it will open only for lunch. You can find the new hours on the cafeteria "
            "door. Thank you."
        ),
        "questions": [
            q("What will change next Monday?",
              "The dishes on the lunch menu",
              "The price of an evening meal",
              "The door that students must use",
              "The times when the cafeteria is open",
              "D", "main_idea",
              "'Starting next Monday, the cafeteria will have new opening hours.'"),
            q("How late was the cafeteria open in the evening before the change?",
              "Until two o'clock",
              "Until seven o'clock",
              "Until eight o'clock",
              "Until nine thirty",
              "B", "inference",
              "It 'will now stay open until eight o'clock, one hour later than before', so it used to close "
              "at seven."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement at a university.",
        "voice": "F-US",
        "script": (
            "Good morning, everyone. I have some news about the university's charity fun run. It will be this "
            "Saturday in Riverside Park, and the money will go to the city food bank. The five-kilometer run "
            "starts at nine o'clock. Please come to the sign-up table by eight thirty to get your number. It "
            "costs ten dollars to join, and every runner gets a free T-shirt. Bring a bottle of water, because "
            "it will be a warm day. If it rains, the run will still go ahead. And you can walk if you don't "
            "want to run."
        ),
        "questions": [
            q("What should runners do by eight thirty?",
              "Start the five-kilometer run",
              "Get a number at the sign-up table",
              "Take ten dollars to the food bank",
              "Buy a T-shirt and a bottle of water",
              "B", "detail",
              "'Please come to the sign-up table by eight thirty to get your number.' The run itself starts "
              "at nine, and the T-shirt is free."),
            q("What will happen if it rains on Saturday?",
              "The run will take place as planned.",
              "The run will move to another park.",
              "The runners will get their money back.",
              "The run will start one hour later.",
              "A", "detail",
              "'If it rains, the run will still go ahead.'"),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement in a train station.",
        "voice": "M-UK",
        "script": (
            "Attention, please. This is a platform change for passengers going to Westbridge. The ten fifteen "
            "train to Westbridge will now leave from platform six, not platform two. Please go to platform six "
            "now. You can use the stairs or the elevator near the ticket office. The train will leave on time, "
            "so please do not be late. We are sorry for the change. Thank you."
        ),
        "questions": [
            q("What should passengers going to Westbridge do now?",
              "Stay on platform two",
              "Move to platform six",
              "Go to the ticket office",
              "Take a later train",
              "B", "detail",
              "The train 'will now leave from platform six, not platform two. Please go to platform six "
              "now.' The ticket office is only where the stairs and elevator are."),
            q("What does the speaker say about the train?",
              "It will leave fifteen minutes late.",
              "It will not stop at Westbridge today.",
              "It will wait for late passengers.",
              "It will leave at the planned time.",
              "D", "detail",
              "'The train will leave on time, so please do not be late.'"),
        ],
    },
]

LISTENING_UPPER = [
    lcr("F-UK", "I don't suppose you could look after my cat this weekend?",
        "If only I could. My family's coming to stay.",
        "That's kind of you. She's no trouble at all.",
        "Yes, I suppose it does look a bit like yours.",
        "No, I'd never leave a cat alone that long.",
        "A", "'I don't suppose you could...?' is a polite request. The key refuses politely by giving a reason. "
             "'That's kind of you' would answer an offer, which is what the cat's owner would say."),
    lcr("M-US", "That exam wasn't nearly as bad as everyone made out.",
        "I know. All that worrying for nothing.",
        "True, it was the worst one so far.",
        "Yes, almost everyone made it out in time.",
        "I hope it won't be as bad as they say.",
        "A", "The speaker found the exam easier than expected, and the key agrees. 'True, it was the worst one' "
             "agrees in form but says the opposite; 'I hope it won't be' treats the exam as still to come."),
    lcr("F-AU", "You might want to back up your files before you install that update.",
        "Thanks. That saves me doing it myself.",
        "Good point. I learned that the hard way.",
        "No, I'd rather you didn't install it.",
        "I'll back the car up a little.",
        "B", "'You might want to' is polite advice. The key accepts it and hints at a past loss of files. "
             "'That saves me doing it myself' answers an offer, and 'I'd rather you didn't' gets the person wrong."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between two students.",
        "voices": {"Woman": "F-US", "Man": "M-AU"},
        "script": [
            ("Woman", "You look like you've got something on your mind."),
            ("Man", "I have. That software company I worked for last summer offered me a full-time job. They "
                    "want me to start in January."),
            ("Woman", "That's fantastic! But... you've still got a year left of your degree."),
            ("Man", "Exactly. They say I could finish part-time, but realistically, how many people ever do?"),
            ("Woman", "Not many, I'd guess. Then again, offers like that don't grow on trees."),
            ("Man", "I know. My parents think I'd be mad to turn it down."),
            ("Woman", "And what do you think?"),
            ("Man", "Honestly? I'd hate to be thirty and still two courses short of a degree."),
            ("Woman", "Have you asked whether they'd hold the job until you graduate?"),
            ("Man", "No... I suppose it can't hurt to ask."),
        ],
        "questions": [
            q("What does the woman imply when she says, \"offers like that don't grow on trees\"?",
              "The man should not trust the company's promise.",
              "The man could easily find a better job later.",
              "The man may not get such a chance again.",
              "The man ought to finish his degree first.",
              "C", "function",
              "Offers that 'don't grow on trees' are hard to come by. After doubting that he would "
              "finish part-time, she says 'Then again' and reminds him how rare the offer is."),
            q("What is the man's main reservation about accepting the job?",
              "His parents would be disappointed in him.",
              "He might never complete his degree.",
              "The company might not keep him for long.",
              "Studying part-time would cost too much.",
              "B", "inference",
              "'They say I could finish part-time, but realistically, how many people ever do?' and 'I'd "
              "hate to be thirty and still two courses short of a degree.' His parents want him to accept."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement from a university office.",
        "voice": "M-UK",
        "script": (
            "Good afternoon. A reminder from the International Programs Office: our information session on next "
            "year's exchange programs is this Thursday at four in Ashby Hall. Please note that the exchange is "
            "open only to students who will have completed two full semesters here before they leave, and whose "
            "grade average is at least a B. For partner universities where English isn't the main language, "
            "you'll also need an intermediate level in the local language, unless your courses are taught in "
            "English. Not sure whether you qualify? Come anyway. Advisers will be on hand to look at individual "
            "cases. Applications close on the first of March, and late ones won't be considered."
        ),
        "questions": [
            q("Based on the announcement, which student meets the conditions for the exchange?",
              "A second-year student with a B average whose courses abroad are in English",
              "A third-year student with a C average who speaks the local language well",
              "A second-year student with an A average who applies in the middle of March",
              "A third-year student with a B average who is a beginner in the language of his courses",
              "A", "inference",
              "The exchange needs 'two full semesters here', a grade average of 'at least a B', and the local "
              "language 'unless your courses are taught in English'. A C average is too low, applications "
              "'close on the first of March', and a beginner lacks the 'intermediate level'."),
            q("Why does the speaker say, \"Come anyway\"?",
              "To remind students that the session is compulsory",
              "To indicate that unclear cases can be assessed in person",
              "To warn that late applicants will have to see an adviser",
              "To suggest that the requirements are seldom enforced",
              "B", "function",
              "'Not sure whether you qualify? Come anyway. Advisers will be on hand to look at individual "
              "cases.' Late applications 'won't be considered' at all."),
        ],
    },
    {
        "type": "talk",
        "subject": "Engineering",
        "voice": "M-US",
        "script": (
            "Here's something that ought to embarrass modern engineers a little. A concrete sea wall built "
            "today may start crumbling within fifty years. Yet Roman harbors have sat in salt water for two "
            "thousand years, and the Pantheon's concrete dome in Rome is still standing after nearly nineteen "
            "centuries. So what did the Romans know that we don't? Well, their recipe was different. Instead of "
            "modern cement, they mixed lime with volcanic ash. And in sea water, something remarkable happens. "
            "The water seeps in and reacts with the ash, and over time new crystals grow inside the concrete. "
            "In other words, the very thing that destroys our concrete made theirs stronger. There's a second "
            "clue. Roman concrete is full of tiny white lumps of lime. For years, people wrote these off as "
            "sloppy mixing. But recent research suggests they act as a repair kit. When a crack opens and "
            "rainwater gets in, it dissolves some of that lime, which then hardens again and seals the crack. "
            "Now, before you get carried away, Roman concrete isn't better across the board. It's weaker than "
            "ours under heavy loads, and it sets slowly. You couldn't build a skyscraper with it. Still, cement "
            "production is a major source of carbon emissions, so a concrete that repairs itself and lasts for "
            "centuries is well worth a second look."
        ),
        "questions": [
            q("What is the main purpose of the talk?",
              "To explain why Roman concrete outlasts the modern kind",
              "To argue that modern cement should be replaced with lime",
              "To describe how the dome of the Pantheon was built",
              "To show how sea water wears away harbor walls",
              "A", "purpose",
              "The professor asks 'what did the Romans know that we don't?' and gives two reasons their "
              "concrete has lasted. He does not call for replacing cement: Roman concrete 'isn't better "
              "across the board'."),
            q("What does the professor imply about sea water?",
              "It damages every kind of concrete at about the same rate.",
              "It reaches only the outer surface of Roman walls.",
              "It harms modern concrete but improved the Roman kind.",
              "It slowly washes the volcanic ash out of old walls.",
              "C", "inference",
              "Sea water 'reacts with the ash, and over time new crystals grow inside the concrete. In other "
              "words, the very thing that destroys our concrete made theirs stronger.'"),
            q("Why does the professor mention that the lumps of lime were once put down to sloppy mixing?",
              "To explain why Roman concrete takes so long to set",
              "To suggest that Roman builders were poorly trained",
              "To show that recent research has been careless",
              "To show that a supposed flaw turned out to be useful",
              "D", "function",
              "'For years, people wrote these off as sloppy mixing. But recent research suggests they act as "
              "a repair kit' that 'seals the crack'."),
            q("What would the professor most likely say about using Roman-style concrete today?",
              "It is worth studying, though not for every structure.",
              "It should take the place of modern cement at once.",
              "It would add to the carbon emissions of building.",
              "It is too weak to be of any practical use.",
              "A", "attitude",
              "It 'isn't better across the board... You couldn't build a skyscraper with it. Still... a "
              "concrete that repairs itself and lasts for centuries is well worth a second look.'"),
        ],
    },
    {
        "type": "talk",
        "subject": "Sociology",
        "voice": "F-AU",
        "script": (
            "Think about the last time you heard about a job opening, or an apartment, or even a good film. Who "
            "told you? Your best friend? Possibly. But there's a fair chance it was someone you barely know. "
            "Back in nineteen seventy-three, the sociologist Mark Granovetter published a paper with a "
            "wonderfully paradoxical title, The Strength of Weak Ties. By strong ties, he meant close friends "
            "and family. Weak ties are acquaintances: an old classmate, a neighbor you nod to. Granovetter had "
            "asked people near Boston how they'd found their jobs. And of those who'd heard through a personal "
            "contact, most said it was someone they saw only occasionally or rarely. Not a close friend. Why "
            "would that be? Well, your close friends know one another. They read the same things and hear the "
            "same news, so what they tell you is, more often than not, something you already know. An "
            "acquaintance, on the other hand, moves in different circles. She's a bridge to information that "
            "would never reach you otherwise. Now, I'm not suggesting close friends don't matter. They're the "
            "ones who'll help you move house or sit with you when things go wrong. Weak ties won't do that. But "
            "when it comes to fresh information, it's the people at the edge of your social world who tend to "
            "deliver."
        ),
        "questions": [
            q("What is the main point of the talk?",
              "Close friends matter less than they used to.",
              "Most people find their jobs through relatives.",
              "Acquaintances are more loyal than close friends.",
              "Casual contacts are a key source of fresh news.",
              "D", "main_idea",
              "'When it comes to fresh information, it's the people at the edge of your social world who "
              "tend to deliver.' She adds that close friends still matter."),
            q("Why does the professor call the title of Granovetter's paper \"paradoxical\"?",
              "It was chosen before the research had been done.",
              "It claims that friendships grow weaker over time.",
              "It contradicts what he found out near Boston.",
              "It credits weak relationships with a kind of strength.",
              "D", "function",
              "The title is 'The Strength of Weak Ties': it joins two words that seem to contradict each "
              "other, and the talk shows why acquaintances are nevertheless valuable."),
            q("Based on the talk, who would be most likely to tell you about a job you had not heard of?",
              "A relative you speak to every day",
              "A former classmate you meet now and then",
              "A best friend who works in your field",
              "A roommate you have lived with for years",
              "B", "inference",
              "Of those who heard through a contact, 'most said it was someone they saw only occasionally or "
              "rarely', because an acquaintance 'moves in different circles'. Close friends and family tell "
              "you 'something you already know'."),
            q("Why does the professor mention helping someone move house?",
              "To show how acquaintances turn into close friends",
              "To give an example of news that spreads quickly",
              "To admit that close friends give what acquaintances cannot",
              "To suggest that weak ties are more reliable in a crisis",
              "C", "function",
              "'I'm not suggesting close friends don't matter. They're the ones who'll help you move house... "
              "Weak ties won't do that.'"),
        ],
    },
]

# ===============================================================================================================
# WRITING
# ===============================================================================================================
WRITING = {
    "build": [
        build("I finally finished my chemistry report.",
              "Did you remember to add the list of sources?",
              ["did you", "remember to", "add", "the list", "of sources"], "yes_no_question"),
        build("Should we take the bus back after the concert?",
              "I do not think that the buses are running tonight.",
              ["I", "do not", "think that", "the buses", "are", "running tonight"], "negation"),
        build("I'm going to the farmers' market on Saturday morning.",
              "How much does a basket of strawberries cost there?",
              ["how much", "does", "a basket", "of strawberries", "cost there"], "wh_question",
              extra="do"),
        build("The microwave in our kitchen stopped working yesterday.",
              "You can use the one in the student lounge.",
              ["you can", "use", "the one", "in the", "student lounge"], "modal"),
        build("How was the new Thai place near the station?",
              "The food was much better than I had expected.",
              ["the food", "was", "much better", "than", "I had", "expected"], "comparison"),
        build("I'm applying for a summer job at the city aquarium.",
              "Have you already asked a professor for a reference letter?",
              ["have you", "already asked", "a professor", "for", "a reference letter"], "perfect",
              extra="did you"),
        build("I want to return these books before my morning class.",
              "Do you know if the library opens before eight?",
              ["do you", "know", "if", "the library", "opens"], "embedded_question",
              suffix="before eight"),
        build("Why is there a sign on the chemistry lab door?",
              "The equipment is being checked by a safety inspector.",
              ["the equipment", "is", "being", "checked by", "a safety inspector"], "passive",
              extra="are"),
        build("Did you find someone to help you with calculus?",
              "Yes, the tutor who taught my cousins has agreed to help me.",
              ["the tutor", "who taught", "my cousins", "has agreed", "to help me"], "relative_clause",
              prefix="Yes,"),
        build("I missed the last bus and had to walk home in the rain.",
              "If I had known, I would have driven over to pick you up.",
              ["I", "would have", "driven over", "to pick", "you up"], "conditional",
              prefix="If I had known,"),
    ],
    "email": {
        "scenario": (
            "You ordered a textbook for your biology course from an online bookstore. The course requires the "
            "fifth edition, but the package you received yesterday contains the third edition, which has "
            "different chapters and exercises. Your class begins next week, so you need the correct book "
            "quickly. You decide to write to the store's customer service manager, Ms. Brandt."
        ),
        "to": "Ms. Brandt",
        "subject": "Wrong edition of a textbook",
        "bullets": [
            "Describe the mistake in your order.",
            "Explain why you need the correct book soon.",
            "Suggest how the store could solve the problem.",
        ],
        "model": """
Dear Ms. Brandt,

I am writing about order number 60731, which I placed on your website on August 18. I ordered the fifth edition of my biology textbook, but the package that arrived yesterday contained the third edition. The covers look similar, but the chapters and exercises are different.

I need the correct edition urgently because my course begins next Monday, and the professor will assign reading and exercises from the fifth edition in the first week. Without it, I will not be able to do the homework.

Could you please send the fifth edition by express delivery so that it arrives before Monday? I would be happy to return the wrong book if you email me a prepaid shipping label. If the fifth edition is not in stock, I would prefer a full refund so that I can buy it elsewhere.

Thank you for your help.

Sincerely,
Aigerim Sadykova
""".strip(),
    },
    "discussion": {
        "course": "business management",
        "professor": {
            "name": "Dr. Nakamura",
            "post": (
                "This week we are examining how the workplace has changed. In recent years, millions of office "
                "employees have started working from home, and many companies have found that the work still "
                "gets done. Some firms have since told their staff that they never need to return to the "
                "office, while others have called everyone back. I would like to hear your view. Should "
                "companies allow employees to work from home permanently? Why or why not?"
            ),
        },
        "students": [
            {
                "name": "Yuki",
                "post": (
                    "I think companies should allow it. My mother used to spend almost three hours a day "
                    "traveling to and from her office. Now she works from home, and she uses that time to "
                    "exercise and to have dinner with us. She says she is less tired and gets more done, so "
                    "both she and her employer benefit."
                ),
            },
            {
                "name": "Mateus",
                "post": (
                    "I disagree. When everyone works at home all the time, new employees have nobody to learn "
                    "from. In my first part-time job, I learned the most by watching experienced coworkers and "
                    "asking quick questions at the next desk. That kind of learning does not happen in a video "
                    "meeting."
                ),
            },
        ],
        "model": (
            "In my view, companies should let employees work from home permanently if they wish, but they "
            "should not close their offices completely. I agree with Yuki that avoiding a long commute gives "
            "people more time and energy. However, Mateus makes a fair point about new staff, who need contact "
            "with experienced colleagues. I would add an idea that neither of them mentioned: permanent remote "
            "work allows a company to hire talented people who live far from its office, including parents of "
            "young children and people with disabilities who find daily travel difficult. This makes the "
            "workforce more diverse and gives the company a wider choice of candidates. To deal with the "
            "problem Mateus describes, firms could bring teams together for a few days each month for training "
            "and planning. In this way, employees keep their freedom, and the company keeps its team spirit."
        ),
    },
}

# ===============================================================================================================
# SPEAKING
# ===============================================================================================================
SPEAKING = {
    "repeat": {
        "scenario": (
            "You are learning how to guide visitors around a history museum. Listen to your trainer and repeat "
            "what he says. Repeat only once."
        ),
        "picture": "A museum gallery with glass display cases, a rope barrier and a guide wearing a name badge.",
        "voice": "M-UK",
        "sentences": [
            "Welcome to the history museum.",
            "Our tour today will last about an hour.",
            "Please stay behind the rope in front of every display case.",
            "The oldest objects in our collection are in the first room.",
            "You can borrow an audio guide at the information desk.",
            "If you would like to know more about any of the objects, please ask me during the tour.",
            "When the tour is over, you are welcome to visit the gift shop next to the main entrance.",
        ],
    },
    "interview": {
        "topic": "cooking and eating habits",
        "scenario": (
            "You have agreed to take part in a research study about cooking and eating habits. You will have a "
            "short online interview with a researcher. The researcher will ask you some questions."
        ),
        "voice": "F-US",
        "questions": [
            {
                "kind": "event",
                "q": (
                    "Thank you for taking part today. Let's start with something simple. Think about the last "
                    "meal that you cooked or helped to cook. What was it, and who did you make it for?"
                ),
                "model": (
                    "The last meal I cooked was a simple fried rice, which I made on Sunday evening for my two "
                    "roommates. We had some rice left from the day before, so I added eggs, carrots, green "
                    "onions, and a little soy sauce. It took only about fifteen minutes. I chose it because it "
                    "is cheap and fast, and because I did not want to waste the leftover rice. My roommates "
                    "said it was delicious, although I think they were just being polite, since I put in too "
                    "much salt. Anyway, we ate together at the kitchen table and talked for an hour, which was "
                    "the best part."
                ),
            },
            {
                "kind": "life",
                "q": (
                    "Thanks. Now let's talk about your routine. Some people like to cook at home most days, "
                    "while others prefer to eat out or order food. Which do you prefer, and why?"
                ),
                "model": (
                    "I prefer cooking at home on most days. The main reason is money: as a student, I cannot "
                    "afford to eat in restaurants very often, and a home-cooked meal costs less than half as "
                    "much. Another reason is that I know exactly what is in my food, so I can use more "
                    "vegetables and less oil. Cooking also helps me relax after a long day of classes. Of "
                    "course, I still enjoy eating out with friends once or twice a month, especially when we "
                    "want to try food from another country. But for everyday meals, my own kitchen is the "
                    "better choice."
                ),
            },
            {
                "kind": "opinion",
                "q": (
                    "Now I'd like to hear your opinion. Some people think that eating meals together as a "
                    "family is less important now than it was in the past, because everyone is so busy. Do you "
                    "agree with this view? Why or why not?"
                ),
                "model": (
                    "No, I don't agree. I think eating together is more important now precisely because everyone "
                    "is so busy. During the day, the people in a family are in different places, and in the "
                    "evening they often look at their own screens. A shared meal may be the only time when "
                    "they really talk to each other. In my family, dinner was the moment when my parents found "
                    "out what was happening at school, and when my sister and I heard their stories from work. "
                    "It does not have to happen every day, and the food does not have to be special. Even two "
                    "or three meals a week can keep a family close."
                ),
            },
            {
                "kind": "opinion",
                "q": (
                    "Here is my final question. Do you think schools should teach all students how to cook "
                    "basic meals? Why or why not?"
                ),
                "model": (
                    "Yes, I believe schools should teach every student to cook a few basic meals. Cooking is a "
                    "life skill, just like managing money, and not all children can learn it at home, because "
                    "many parents work long hours. Students who know how to prepare simple dishes will be able "
                    "to eat well and save money when they live alone for the first time. Cooking classes are "
                    "also a practical way to learn about other subjects, for example measuring in mathematics "
                    "or how heat changes food in science. The lessons would not need much time. One hour a "
                    "week for a single school year would probably be enough to give young people confidence in "
                    "the kitchen."
                ),
            },
        ],
    },
}

FORM = {
    "number": 3,
    "theme": "Procrastination and tree rings; bat echolocation, trade, Roman concrete, weak ties",
    "reading": {"router": READING_ROUTER, "lower": READING_LOWER, "upper": READING_UPPER},
    "listening": {"router": LISTENING_ROUTER, "lower": LISTENING_LOWER, "upper": LISTENING_UPPER},
    "writing": WRITING,
    "speaking": SPEAKING,
}
