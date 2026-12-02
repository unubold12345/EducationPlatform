"""TOEFL iBT practice test 07. Same structure as form01.py; content plan: AUTHORING.md section 5, Form 07."""

from common import build, lcr, q

# ===============================================================================================================
# READING
# ===============================================================================================================
READING_ROUTER = [
    {
        "type": "complete_words",
        "subject": "Geology",
        "text": (
            "An earthquake is a sudden shaking of the ground that starts at a fault, a deep crack in the Earth's "
            "crust. "
            "The rocks on each side of a fault a[re] pushed i[n] different direc[tions], but fric[tion] holds "
            "th[em] in pl[ace]. "
            "Stress bui[lds] for ma[ny] years un[til] the ro[cks] suddenly slip, and the stored energy travels "
            "outward as waves. "
            "Scientists record these waves with seismographs, but nobody can yet predict exactly when an "
            "earthquake will strike."
        ),
    },
    {
        "type": "complete_words",
        "subject": "Health science",
        "text": (
            "Vitamins are substances that the human body needs in very small amounts in order to stay healthy. "
            "Because the bo[dy] cannot ma[ke] most o[f] them, peo[ple] must g[et] them fr[om] food. "
            "Vitamin C, fo[und] in fr[esh] fruit, he[lps] wounds he[al], while vitamin D keeps bones strong. "
            "Long before vitamins were discovered, sailors who spent months at sea without fruit or vegetables "
            "often developed a disease called scurvy."
        ),
    },
    {
        "type": "daily_life",
        "format": "notice",
        "heading": "Read a notice.",
        "text": """
NOTICE TO ALL RESIDENTS OF LARKSPUR COURT

The water in the building will be shut off on Thursday, October 15, from 9:00 a.m. to 2:00 p.m. so that a plumber can replace a leaking pipe in the basement. Please fill a few containers the night before for drinking and cooking. When the water returns, it may look cloudy at first. Let the cold tap run for two minutes before you use it.

Building Management
""".strip(),
        "questions": [
            q("What is the main purpose of the notice?",
              "To prepare residents for several hours without running water",
              "To explain why the water in the building has looked cloudy",
              "To ask residents to let a plumber into their apartments",
              "To warn residents that the basement will be closed all week",
              "A", "purpose",
              "The water 'will be shut off on Thursday, October 15, from 9:00 a.m. to 2:00 p.m.', and the rest of "
              "the notice helps residents get ready. Cloudy water is only something that may follow, and the "
              "plumber works in the basement, not in apartments."),
            q("A resident comes home at 3:00 p.m. on October 15 and wants a glass of tap water. What does the "
              "notice tell this resident to do?",
              "Use only stored water, because the taps stay off until the evening",
              "Call Building Management if the water does not look clear",
              "Let the cold water run for a couple of minutes first",
              "Wait until the plumber says that the new pipe is safe",
              "C", "detail",
              "The water returns at 2:00 p.m., so at 3:00 p.m. it is back on: 'When the water returns, it may "
              "look cloudy at first. Let the cold tap run for two minutes before you use it.' The stored water "
              "is for the hours of the shutoff."),
        ],
    },
    {
        "type": "daily_life",
        "format": "email",
        "heading": "Read an email.",
        "text": """
To: Hana Kobayashi
From: Bluefinch Airways
Subject: Change to your flight BF 482

Dear Ms. Kobayashi,

The departure time of your flight from Denver to Seattle on June 14 has changed. Flight BF 482 will now leave at 4:55 p.m. instead of 2:10 p.m. because of a change to our summer schedule. Your seat, 17C, and your checked bag allowance remain the same.

If the new time suits you, you do not need to do anything, since your original ticket is still valid. If it does not suit you, you may move to another Bluefinch flight on the same day at no charge, or cancel your trip for a full refund. To choose either option, visit My Trips on our website by June 7. Please note that changes made by telephone cost $25.

We apologize for the inconvenience.

Bluefinch Airways Customer Care
""".strip(),
        "questions": [
            q("Why did the airline write to Ms. Kobayashi?",
              "To confirm that her seat and bag allowance have been updated",
              "To let her know that her flight will leave later than planned",
              "To offer her a refund for a flight that has been canceled",
              "To tell her that she must rebook on the website by June 7",
              "B", "purpose",
              "'Flight BF 482 will now leave at 4:55 p.m. instead of 2:10 p.m.' Her seat and bag allowance "
              "'remain the same', the flight is not canceled, and she need not do anything if the time suits "
              "her."),
            q("Ms. Kobayashi decides that she would rather take an earlier flight on June 14. How can she change "
              "her flight without paying anything?",
              "By phoning Customer Care at least a week before the flight",
              "By choosing another flight in My Trips no later than June 7",
              "By doing nothing, because her original ticket is still valid",
              "By writing back to Customer Care before the day of the flight",
              "B", "detail",
              "She 'may move to another Bluefinch flight on the same day at no charge' through 'My Trips on our "
              "website by June 7'. 'Changes made by telephone cost $25', and doing nothing keeps her on the "
              "4:55 p.m. flight."),
            q("Which of the following is NOT mentioned in the email?",
              "The time the flight is due to land in Seattle",
              "The reason the departure time was changed",
              "The last day for choosing another option",
              "The charge for making a change by telephone",
              "A", "negative",
              "The email gives the reason (a new summer schedule), the deadline (June 7) and the telephone fee "
              "($25). It never gives an arrival time."),
        ],
    },
    {
        "type": "daily_life",
        "format": "social_post",
        "heading": "Read a post in a neighborhood group.",
        "text": """
Riverbend Neighbors Group
Posted by Tomás Herrera, yesterday at 7:15 p.m.

Love reading but never finish a book? Join our new book club! We'll meet on the first Tuesday of every month at 7 p.m. in the back room of Juniper Café. Our first book is short, and the public library has plenty of copies, so there's no need to buy one. Comment below if you're coming so that I know how many chairs to set out.
""".strip(),
        "questions": [
            q("Why did Tomás write the post?",
              "To recommend the back room of a café for meetings",
              "To ask neighbors to lend him copies of a short book",
              "To invite neighbors to join a monthly reading group",
              "To find out which book the group should read first",
              "C", "purpose",
              "'Join our new book club! We'll meet on the first Tuesday of every month.' The café is only the "
              "meeting place, and the first book has already been chosen."),
            q("What does Tomás imply about the first book?",
              "He will hand out copies of it at the first meeting.",
              "The public library has only a few copies of it left.",
              "The members will choose it when they meet on Tuesday.",
              "People can read it without having to pay for it.",
              "D", "inference",
              "'The public library has plenty of copies, so there's no need to buy one': members can borrow it. "
              "'Plenty' rules out a shortage, and 'our first book is short' shows it is already chosen."),
        ],
    },
    {
        "type": "daily_life",
        "format": "webpage",
        "heading": "Read a webpage.",
        "text": """
IRONBRIDGE FITNESS: MEMBERSHIP PLANS

Basic: $19 a month
- Gym floor, Monday to Friday, 6:00 a.m. to 4:00 p.m.
- Locker rental: $3 a visit

Standard: $32 a month
- Gym floor at any time
- Two group classes a week
- Free locker

Premium: $48 a month
- Gym floor and pool at any time
- Unlimited group classes
- Free locker and towel service
- One guest pass every month

All plans:
- A one-time joining fee of $25 applies. It is not charged if you sign up for twelve months.
- Students with a valid ID receive 10% off the Standard and Premium plans.
- You may cancel at any time with thirty days' written notice.
""".strip(),
        "questions": [
            q("A student with a valid ID signs up for twelve months on the Standard plan. How much does the "
              "student pay to Ironbridge Fitness in the first month?",
              "$28.80",
              "$32.00",
              "$53.80",
              "$57.00",
              "A", "inference",
              "Students get '10% off the Standard and Premium plans': $32 less $3.20 is $28.80. The $25 joining "
              "fee 'is not charged if you sign up for twelve months', so nothing is added."),
            q("Which of these people would need the Premium plan?",
              "Someone who wants to use the gym floor on Saturday evenings",
              "Someone who takes a group class every Monday and Thursday",
              "Someone who wants a locker without paying for each visit",
              "Someone who plans to swim before work twice a week",
              "D", "inference",
              "Only Premium includes the 'pool'. The Standard plan already gives the 'gym floor at any time', "
              "'two group classes a week' and a 'free locker'."),
            q("A Basic member wants to start exercising at 7:00 p.m. on Wednesdays. What does the webpage "
              "suggest this member has to do?",
              "Pay an extra $3 for each evening visit",
              "Give thirty days' written notice first",
              "Sign up for twelve months of the Basic plan",
              "Move to the Standard or the Premium plan",
              "D", "inference",
              "Basic covers the gym floor only 'Monday to Friday, 6:00 a.m. to 4:00 p.m.'; the other two plans "
              "give the gym floor 'at any time'. The $3 is for a locker, and thirty days' notice is for "
              "canceling."),
        ],
    },
    {
        "type": "academic",
        "subject": "Psychology",
        "title": "How Habits Take Hold",
        "paragraphs": [
            "A habit is a behavior that a person performs almost automatically, with little conscious thought. "
            "Brushing one's teeth, locking the door, and checking a phone on waking are familiar examples. "
            "Psychologists describe a habit as a loop with three parts: a cue that triggers the behavior, the "
            "routine itself, and a reward that makes the brain want to repeat it.",
            "Habits form through repetition in a stable setting. Each time a routine follows the same cue and "
            "brings a reward, the link between them grows stronger, until the cue alone is enough to start the "
            "action. This takes longer than many people assume. In one well-known study at a London university, "
            "volunteers needed about two months, on average, before a new daily behavior felt automatic, and "
            "some needed far longer. Missing a single day, however, did not noticeably slow their progress.",
            "Because habits are tied to cues, they are hard to break by willpower alone. An old routine tends to "
            "return whenever the familiar cue appears, especially when a person is tired or under stress. For "
            "this reason, psychologists often advise changing the surroundings instead: keeping snacks out of "
            "sight, for instance, or taking a different route home. Research on people who have just moved "
            "suggests the same thing. In a new place, the old cues are missing, so old routines are easier to "
            "replace.",
        ],
        "questions": [
            q("What is the passage mainly about?",
              "Why willpower matters more than surroundings in changing behavior",
              "How habits are formed and why they resist deliberate change",
              "How a London study measured the time needed to form a habit",
              "Why people who move house tend to have fewer habits",
              "B", "main_idea",
              "Paragraphs 1 and 2 explain what a habit is and how repetition builds it; paragraph 3 explains why "
              "habits 'are hard to break by willpower alone'. The London study is one supporting detail."),
            q("What does the author suggest by describing the London study?",
              "A volunteer who skipped one day had to begin all over again.",
              "Every volunteer needed about two months to form a habit.",
              "People tend to expect a new habit to settle in too quickly.",
              "Repetition mattered less to the volunteers than rewards did.",
              "C", "inference",
              "The study follows the sentence 'This takes longer than many people assume' and supports it: about "
              "two months 'on average', and 'some needed far longer'. Two months was an average, not everyone's "
              "time, and missing a day 'did not noticeably slow their progress'."),
            q('The word "triggers" in the passage is closest in meaning to',
              "interrupts", "rewards", "follows", "sets off",
              "D", "vocabulary",
              "A cue that triggers a behavior starts it, or sets it off: in the loop the cue comes first and the "
              "routine follows it."),
            q("Why does the author mention people who have just moved?",
              "To show that stress makes old routines come back more quickly",
              "To support the claim that a habit weakens without its cue",
              "To suggest that willpower is stronger in unfamiliar places",
              "To give an example of a routine that takes months to build",
              "B", "purpose",
              "'In a new place, the old cues are missing, so old routines are easier to replace.' The example "
              "backs up the advice to change the surroundings."),
            q("According to the passage, all of the following are true of habits EXCEPT:",
              "They tend to weaken when a person is tired.",
              "They are performed with little conscious thought.",
              "They grow stronger each time the routine brings a reward.",
              "They often come back when a familiar cue appears.",
              "A", "negative_factual",
              "The passage says the opposite of the first option: an old routine tends to return 'especially "
              "when a person is tired or under stress'. The other three are stated in the passage."),
        ],
    },
]

READING_LOWER = [
    {
        "type": "complete_words",
        "subject": "History",
        "text": (
            "Hieroglyphs were the picture signs that people in ancient Egypt used for writing. "
            "Ea[ch] sign w[as] a sm[all] picture, a[nd] it co[uld] stand f[or] a wh[ole] word o[r] just for a "
            "sound. "
            "The Egyptians car[ved] these si[gns] into stone walls and wrote them on paper made from a river "
            "plant. "
            "The skill of reading them was later lost, until a French scholar worked out their meaning in 1822 "
            "with the help of the Rosetta Stone."
        ),
    },
    {
        "type": "daily_life",
        "format": "text_messages",
        "heading": "Read a chain of text messages.",
        "text": """
Dario (8:05 a.m.): Hi Mei. Can you work for me on Saturday morning? My brother's wedding is that day.
Mei (8:11 a.m.): I can work from 8 to 12, but I have a class at 1.
Dario (8:13 a.m.): That's fine. My shift ends at noon. I'll take your Sunday shift in return.
Mei (8:14 a.m.): Deal! Please tell Ms. Farrow, the manager, that we've swapped shifts.
Dario (8:15 a.m.): I'll call her right now.
""".strip(),
        "questions": [
            q("Why does Dario write to Mei?",
              "To ask her to work his Saturday shift",
              "To invite her to his brother's wedding",
              "To find out when her class finishes",
              "To say the manager changed his shift",
              "A", "purpose",
              "'Can you work for me on Saturday morning?' He will be at his brother's wedding."),
            q("What will Dario do right after this chat?",
              "Go to a class at one o'clock",
              "Start work at eight o'clock",
              "Call Ms. Farrow, the manager",
              "Ask Mei to call the manager",
              "C", "detail",
              "Mei asks him to tell Ms. Farrow, the manager, and he answers, 'I'll call her right now.' The class "
              "at one is Mei's."),
        ],
    },
    {
        "type": "daily_life",
        "format": "flyer",
        "heading": "Read a flyer.",
        "text": """
ELM STREET YARD SALE
Saturday, May 9, 8:00 a.m. to 2:00 p.m.

Twelve families on Elm Street are selling things they no longer need. Come and find a bargain!

For sale:
- Children's clothes, toys, and bicycles
- Books and board games (most under $2)
- Kitchen items and small furniture
- Garden tools

Good to know:
- Please bring cash. Sellers cannot take cards.
- Free parking is available at Elm Street School. Please do not park in front of driveways.
- Lemonade and cookies will be sold at number 14. All the money will go to the animal shelter.
- Nothing will be sold before 8:00 a.m., so please do not come early.

Do you want to sell something, too? Call Rosa at 555-0153 before May 6.
""".strip(),
        "questions": [
            q("What is NOT on the list of things for sale?",
              "Garden tools",
              "Board games",
              "Small furniture",
              "Laptop computers",
              "D", "negative",
              "The list has board games, small furniture and garden tools. Computers are not on it."),
            q("What does the flyer tell shoppers to do?",
              "Come before 8:00 a.m. to find a bargain",
              "Park their cars in front of driveways",
              "Bring cash to pay for what they buy",
              "Call Rosa before they come to the sale",
              "C", "detail",
              "'Please bring cash. Sellers cannot take cards.' Shoppers should not come early or park in front "
              "of driveways, and calling Rosa is for people who want to sell."),
            q("What will happen to the money from the lemonade and cookies?",
              "It will go to an animal shelter.",
              "It will go to Elm Street School.",
              "It will go to the family at number 14.",
              "It will go to the twelve families.",
              "A", "detail",
              "'All the money will go to the animal shelter.'"),
        ],
    },
]

READING_UPPER = [
    {
        "type": "complete_words",
        "subject": "Economics",
        "text": (
            "Globalization is the process by which the economies of different countries become increasingly "
            "connected through trade, investment, and technology. "
            "Falling tran[sport] costs a[nd] faster commun[ication] have all[owed] companies t[o] manufacture "
            "go[ods] wherever produ[ction] is chea[pest]. "
            "As a result, cons[umers] often en[joy] lower prices and greater variety, although workers in some "
            "industries have lost their jobs to foreign competition. "
            "Economists therefore continue to debate how the gains from open markets should be shared."
        ),
    },
    {
        "type": "academic",
        "subject": "History of science",
        "title": "Penicillin and the Rise of Resistance",
        "paragraphs": [
            "In 1928, Alexander Fleming returned from a holiday to find that mold had "
            "grown on a dish in which he was raising bacteria. Around the mold, the bacteria had "
            "died. Fleming named the substance responsible penicillin, but he could not produce enough of it to "
            "treat patients, and for years it remained a laboratory curiosity. The obstacle was overcome more "
            "than a decade later by a team at Oxford led by Howard Florey, and by the "
            "mid-1940s the drug was being made in bulk.",
            "Penicillin transformed medicine. Infections that had often been fatal could now be cured within "
            "days. Yet Fleming sounded a warning. Accepting the Nobel Prize in 1945, he cautioned that "
            "careless use of the drug, especially in doses too small to kill every microbe, might allow "
            "bacteria to become resistant to it.",
            "His fear proved justified. In any large population of bacteria, a few may happen to carry a trait "
            "that lets them survive a drug. When an antibiotic kills their competitors, these survivors multiply "
            "and pass the trait on. The more widely antibiotics are used, the more chances resistant "
            "strains have to spread. Today some infections no longer respond to drugs that once "
            "cured them, and few new antibiotics have appeared in recent decades. The discovery that "
            "seemed to defeat bacterial disease turned out to be only the opening move in a much longer contest.",
        ],
        "questions": [
            q("What can be inferred about penicillin in the years just after 1928?",
              "Fleming was unsure whether the mold had killed the bacteria.",
              "The Oxford team had already begun giving it to patients.",
              "Doctors refused to rely on a drug that came from a mold.",
              "It interested scientists but was of no practical use to doctors.",
              "D", "inference",
              "Fleming 'could not produce enough of it to treat patients, and for years it remained a laboratory "
              "curiosity'. The Oxford team came 'more than a decade later'."),
            q("Why does the author mention what Fleming said when he accepted the Nobel Prize?",
              "To show that he claimed credit for the work done at Oxford",
              "To show that the danger was foreseen while the drug was new",
              "To explain why doctors in the 1940s kept their doses small",
              "To suggest that he came to regret discovering the drug",
              "B", "purpose",
              "Already in 1945, when the drug was new, Fleming 'cautioned that careless use of the drug... might "
              "allow bacteria to become resistant'; paragraph 3 begins 'His fear proved justified.' He warned "
              "against small doses; he did not say doctors used them on purpose."),
            q('The word "justified" in the passage is closest in meaning to',
              "well founded", "exaggerated", "long-standing", "short-lived",
              "A", "vocabulary",
              "A justified fear is one that there was good reason to have. The next sentences show that what "
              "Fleming feared did happen, so the fear was neither exaggerated nor short-lived."),
            q("Which of the following statements about resistance is supported by paragraph 3?",
              "An antibiotic causes bacteria to develop a new protective trait.",
              "An antibiotic favors bacteria that could already survive it.",
              "Resistant bacteria appear only where a drug is used carelessly.",
              "Resistant bacteria outgrow the others even when no drug is used.",
              "B", "factual",
              "'A few may happen to carry a trait that lets them survive a drug. When an antibiotic kills their "
              "competitors, these survivors multiply.' The trait is there before the drug; the drug only removes "
              "the bacteria that lack it."),
            q('What does the author imply by describing penicillin as "only the opening move in a much longer '
              'contest"?',
              "Fleming's discovery mattered less than the work that followed it.",
              "Newer antibiotics will in time make resistance disappear.",
              "Bacteria kept adapting, so the drug's victory was never final.",
              "Rival scientists spent decades trying to improve on penicillin.",
              "C", "inference",
              "An opening move is only the start of a game. The discovery 'seemed to defeat bacterial disease', "
              "but resistant strains spread and 'few new antibiotics have appeared', so the contest "
              "between medicine and bacteria goes on."),
        ],
    },
]

# ===============================================================================================================
# LISTENING
# ===============================================================================================================
LISTENING_ROUTER = [
    lcr("F-US", "Have you seen the sign-up sheet for the volleyball tournament?",
        "Yes, I watched the final. We lost.",
        "It's pinned up by the gym door.",
        "Sure, I'll sign it when I've finished.",
        "They need six players on each team.",
        "B", "The speaker is looking for the sheet, and the key says where it is. 'I watched the final' answers "
             "'Have you seen the tournament?', 'I'll sign it' answers a request, and the number of players is "
             "another question."),
    lcr("M-UK", "What's that new sandwich place on Mill Street like?",
        "I'd like the chicken one, with no onions.",
        "It's just past the bridge, on the left.",
        "Not bad, though the portions are small.",
        "It opened about two weeks ago, I think.",
        "C", "'What's it like?' asks for an opinion. The first reply confuses it with 'would like'; the others "
             "say where the place is and when it opened."),
    lcr("F-AU", "Could you save my seat while I print something?",
        "Sure, but I'm leaving in ten minutes.",
        "Thanks, I'd love one by the window.",
        "Yes, I saved the file before printing.",
        "Yes, it's the one nearest the door.",
        "A", "'Save my seat' means keep it for me; the key agrees, with a condition. 'Thanks, I'd love one' "
             "accepts an offer, 'the one nearest the door' answers 'Which seat is yours?', and 'saved the file' is "
             "another meaning of 'save'."),
    lcr("M-US", "When are the lab reports supposed to be handed in?",
        "Not until the end of next week.",
        "In the box outside Room 210.",
        "To the teaching assistant, I think.",
        "Yes, I handed mine in yesterday.",
        "A", "'When' needs a time. The others answer 'where', 'to whom' and a yes/no question."),
    lcr("F-UK", "The heating in our dorm keeps switching itself off.",
        "Thanks, but I'm warm enough as I am.",
        "I know. I study in the library now.",
        "Yes, please switch it off when you leave.",
        "No, the dorm stays open until midnight.",
        "B", "The key agrees and says how the speaker copes with the cold room. 'Thanks, but...' turns down an "
             "offer, 'Yes, please' answers 'Shall I switch it off?', and nobody asked when the dorm closes."),
    lcr("M-AU", "Who's bringing the projector for our presentation tomorrow?",
        "It's in Room 12, at half past nine.",
        "Yes, the projector worked well last time.",
        "Lena said she'd borrow one.",
        "It's about the history of jazz.",
        "C", "'Who' needs a person. The others answer where and when, a yes/no question about the past, and "
             "what the presentation is about."),
    lcr("F-US", "Do you want me to print the handouts, or will you do it?",
        "Leave it to me. You've done enough.",
        "Twenty copies should be plenty.",
        "They were really clear. Thank you.",
        "Yes, I'd like that one, please.",
        "A", "An either/or question needs a choice. The key chooses: the second speaker will print them. 'Twenty "
             "copies' answers 'how many', and 'They were really clear' is about handouts already read."),
    lcr("M-UK", "Mind if I sit in on your rehearsal this afternoon?",
        "No, I'd be glad to watch you rehearse.",
        "Thanks. I think the rehearsal went well.",
        "Yes, I usually sit near the back.",
        "Be my guest. We start at three.",
        "D", "'Mind if I...?' asks for permission, and 'Be my guest' gives it. The first reply turns the roles "
             "around (it is the first speaker who wants to watch), and the second is about a rehearsal that is "
             "over."),
    lcr("F-AU", "Why wasn't Carlos at the seminar this morning?",
        "It was held in the main hall, I think.",
        "His train was canceled, apparently.",
        "Yes, he's giving the talk next week.",
        "He said it was the best one so far.",
        "B", "'Why wasn't he there?' needs a reason for his absence. The others say where the seminar was, "
             "talk about a later talk, or report an opinion of his."),
    lcr("M-US", "You look exhausted. Were you up late again?",
        "Yes, you should try to get more sleep.",
        "No, I'll wake you up early, I promise.",
        "I looked everywhere, but it was too late.",
        "Until three, working on my chemistry report.",
        "D", "The key confirms it without saying 'yes' and gives the reason. 'You should try to get more sleep' is "
             "what the first speaker might say, not the tired one; the second and third replies reuse 'up', 'look' and 'late'."),
    lcr("F-UK", "I can't decide which elective to take next term.",
        "Good choice. I heard that one is excellent.",
        "Yes, I think the election is next Tuesday.",
        "Well, which ones are you choosing between?",
        "I took it last term, and it wasn't hard.",
        "C", "A friend who hears this asks about the options. 'Good choice' and 'I took it' suppose that a "
             "course has been chosen; 'election' only sounds like 'elective'."),
    lcr("M-AU", "The bookshop says my textbook won't arrive until after the exam.",
        "Good, so it'll be here in time for the exam.",
        "I'd like to order the same book, please.",
        "You can share my copy until it comes.",
        "The exam is in the main hall, I believe.",
        "C", "The speaker has a problem, and the key offers a solution. The first reply gets the news backwards, "
             "and the second is what a customer says to the bookshop."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation at a university financial aid office.",
        "voices": {"Man": "M-US", "Woman": "F-AU"},
        "script": [
            ("Man", "Good morning. How can I help you?"),
            ("Woman", "Hi. I got a message saying my grant application is incomplete, but I'm sure I uploaded "
                      "everything."),
            ("Man", "Let me pull up your file. What's your name?"),
            ("Woman", "Ingrid Solberg."),
            ("Man", "OK, Ingrid. We have your form and your bank details, but your parents' income statement is "
                    "missing."),
            ("Woman", "That's strange. I scanned it last week."),
            ("Man", "Hmm. It looks like the file was too large, so the system rejected it. That happens a lot "
                    "with scans."),
            ("Woman", "Oh, no. And the deadline's tomorrow, isn't it?"),
            ("Man", "It is, but you don't need to upload it again. Bring the paper copy here before five today, "
                    "and I'll add it myself."),
            ("Woman", "Great. It's in my room. I'll go and get it now."),
        ],
        "questions": [
            q("Why was the woman's application marked incomplete?",
              "She forgot to scan one of the documents.",
              "A file she sent was turned away by the system.",
              "Her bank details did not match her form.",
              "She uploaded her form after the deadline.",
              "B", "detail",
              "The income statement is missing because 'the file was too large, so the system rejected it'. She "
              "did scan it, and the office has her form and bank details."),
            q("What does the man imply about the deadline?",
              "It has been moved to five o'clock tomorrow.",
              "It applies only to documents sent online.",
              "It has passed, but he can make an exception.",
              "She can still meet it without another upload.",
              "D", "inference",
              "The deadline is tomorrow, 'but you don't need to upload it again. Bring the paper copy here "
              "before five today, and I'll add it myself.' Five o'clock is today's time for the paper copy."),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation between two friends.",
        "voices": {"Woman": "F-US", "Man": "M-UK"},
        "script": [
            ("Woman", "Kofi, are you around next week? I need a huge favor."),
            ("Man", "I should be. What's up?"),
            ("Woman", "I'm going to my cousin's graduation, and I can't take Biscuit with me. Could you look "
                      "after him?"),
            ("Man", "Your dog? I'd love to, but my landlord doesn't allow pets."),
            ("Woman", "Oh, he wouldn't stay with you. You'd just come over twice a day to feed him and take him "
                      "for a walk."),
            ("Man", "That's doable. Mornings are easy, but on Wednesday I don't finish work until eight at "
                    "night."),
            ("Woman", "That's fine. He's used to eating late."),
            ("Man", "All right, then. You'd better show me where everything is."),
            ("Woman", "Come by on Sunday, and I'll give you the spare key, too."),
        ],
        "questions": [
            q("Why does the man hesitate at first?",
              "He will be away at a graduation next week.",
              "He assumes the dog would have to live with him.",
              "He finishes work too late to feed a dog.",
              "He has never been to the woman's home.",
              "B", "inference",
              "'I'd love to, but my landlord doesn't allow pets': he thinks the dog would stay at his place. The "
              "woman corrects him: 'Oh, he wouldn't stay with you.'"),
            q("What can be inferred about Wednesday?",
              "The man will ask a friend to feed the dog.",
              "The woman will come home early that evening.",
              "The man's second visit will be after 8 p.m.",
              "The dog will miss its walk in the morning.",
              "C", "inference",
              "He is to come 'twice a day', and 'on Wednesday I don't finish work until eight at night'; the "
              "woman says the dog is 'used to eating late'. Mornings 'are easy', so the morning visit is not "
              "affected."),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation between a student and a professor.",
        "voices": {"Woman": "F-UK", "Man": "M-AU"},
        "script": [
            ("Woman", "Professor Demir, do you have a minute? I really enjoyed this week's unit on ocean "
                      "currents."),
            ("Man", "Glad to hear it, Yuki. What can I do for you?"),
            ("Woman", "I was wondering if you could recommend something extra to read. The textbook chapter was "
                      "a bit short."),
            ("Man", "It is, isn't it? Well, there's a classic book on the subject, but honestly, it's rather "
                    "technical for a first-year student."),
            ("Woman", "I don't mind a challenge."),
            ("Man", "Even so, I'd start with something lighter. A colleague of mine wrote a series of magazine "
                    "articles about the Gulf Stream. They're on the course website, in the folder called "
                    "Optional."),
            ("Woman", "Oh, I never noticed that folder."),
            ("Man", "Hardly anyone does. Read those first, and if you still want more, come and borrow my copy "
                    "of the book."),
        ],
        "questions": [
            q("Why does the professor not recommend the classic book right away?",
              "It deals with ocean currents only briefly.",
              "His own copy is on loan to a colleague.",
              "It cannot be found on the course website.",
              "He thinks it may be too hard for her for now.",
              "D", "detail",
              "'Honestly, it's rather technical for a first-year student... I'd start with something lighter.' "
              "It is the textbook chapter that is short, and he still has his copy to lend."),
            q('What does the professor mean when he says, "Hardly anyone does"?',
              "Few first-year students read technical books.",
              "Most students overlook the Optional folder.",
              "Few students think the chapter is too short.",
              "Most students never ask for extra reading.",
              "B", "function",
              "The student has just said, 'Oh, I never noticed that folder.' 'Hardly anyone does' means that "
              "almost nobody notices it."),
        ],
    },
    {
        "type": "conversation",
        "setting": "Listen to a conversation at a hotel front desk.",
        "voices": {"Man": "M-UK", "Woman": "F-AU"},
        "script": [
            ("Man", "Good evening. How can I help?"),
            ("Woman", "Hi, I'm in room three oh eight. There's some kind of machine humming right outside my "
                      "window, and I can't sleep."),
            ("Man", "I'm so sorry. That'll be the air-conditioning unit on the roof next door. It usually "
                    "switches off at ten."),
            ("Woman", "Well, it's nearly eleven, and it's still going. I have an interview at eight tomorrow."),
            ("Man", "I understand. I can move you to a room on the other side of the building. It faces the "
                    "garden, so it's much quieter."),
            ("Woman", "Is it the same price?"),
            ("Man", "It's actually a larger room, but there'd be no extra charge. I'll send someone up to help "
                    "with your bags."),
            ("Woman", "Thank you. Give me ten minutes to pack."),
        ],
        "questions": [
            q("What can be inferred about the air-conditioning unit?",
              "It has stayed on later than it normally does.",
              "It belongs to the hotel and is being repaired.",
              "It is in the room directly above the woman's.",
              "It will be switched off at eleven o'clock.",
              "A", "inference",
              "'It usually switches off at ten', but 'it's nearly eleven, and it's still going'. The unit is 'on "
              "the roof next door', so it is not the hotel's."),
            q("What will the woman get if she accepts the man's offer?",
              "A smaller, quieter room at a lower price",
              "A bigger room for what she already pays",
              "A room that faces the roof next door",
              "A garden room for a small extra charge",
              "B", "detail",
              "'It's actually a larger room, but there'd be no extra charge.' The room faces the garden, away "
              "from the roof next door."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement on a tour boat.",
        "voice": "M-US",
        "script": (
            "Good morning, everyone, and welcome aboard the Heron. Before we leave the dock, I have a few safety "
            "rules for you. Life jackets are under your seats, and children under twelve must wear one for the "
            "whole trip. Please stay seated while the boat is turning, and keep your arms inside the rail. If "
            "you'd like to take photos from the upper deck, wait until I tell you it's safe to use the stairs. "
            "One last thing. The deck gets slippery when it's wet, so please, no running. Now sit back and "
            "enjoy the river."
        ),
        "questions": [
            q("What is the main purpose of the announcement?",
              "To tell passengers where to stand for the best photos",
              "To go over the safety rules before the boat sets off",
              "To warn passengers that the river is rough today",
              "To ask adults to wear life jackets on the stairs",
              "B", "purpose",
              "'Before we leave the dock, I have a few safety rules for you.' Photos and the stairs come up only "
              "as part of one rule."),
            q("According to the announcement, which passenger is breaking a rule?",
              "A ten-year-old who takes off a life jacket halfway through",
              "An adult who leaves a life jacket under the seat all trip",
              "A passenger who stands up while the boat is going straight",
              "A passenger who goes upstairs for photos when told it is safe",
              "A", "inference",
              "'Children under twelve must wear one for the whole trip.' Adults are not told to wear one, "
              "passengers must stay seated only 'while the boat is turning', and the upper deck is allowed once "
              "the guide says it is safe."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement in a business class.",
        "voice": "F-UK",
        "script": (
            "All right, before you go, let's sort out the teams for the market research project. This year, I'm "
            "not letting you choose your own partners. I've put you into groups of four, and I've mixed people "
            "from different majors on purpose, because you'll each see the problem differently. The list goes "
            "up on the course page at noon. Your first job is to meet this week and pick a local business to "
            "study. Send me its name by Monday. And if there's a real scheduling problem in your team, come and "
            "see me. Don't just swap on your own."
        ),
        "questions": [
            q("What is the professor mainly doing?",
              "Asking students to pick partners from other majors",
              "Reminding students that the project is due on Monday",
              "Describing the local business each team will study",
              "Explaining how teams were formed and what to do first",
              "D", "main_idea",
              "'Let's sort out the teams... I've put you into groups of four', then 'your first job is to meet "
              "this week and pick a local business'. Only the name of the business is due on Monday, and the "
              "teams pick it themselves."),
            q("What does the professor imply about changing teams?",
              "Any change has to be arranged through her.",
              "Students may swap if the majors stay mixed.",
              "Swaps are allowed once the list is posted.",
              "No change will be made for any reason.",
              "A", "inference",
              "'If there's a real scheduling problem in your team, come and see me. Don't just swap on your "
              "own.' A change is possible, but only she can make it."),
        ],
    },
    {
        "type": "talk",
        "subject": "Architecture",
        "voice": "F-AU",
        "script": (
            "Here's something that might surprise you. If you stand at the top of a very tall building on a "
            "windy day, the floor under your feet is moving. Skyscrapers sway. The very tallest can move a "
            "meter or more in a storm, and they're designed to. A tower that can bend a little is actually "
            "safer than one that can't. So the real problem for engineers isn't keeping the building up. It's "
            "keeping the people inside comfortable, because nobody wants to feel seasick at their desk. So, how "
            "do they do it? One answer is shape. When wind flows around a square tower, it breaks into swirls "
            "of air that push the building from side to side. Rounded corners, or an outline that changes as "
            "the tower rises, break up those swirls before they get strong. The Burj Khalifa in Dubai does "
            "exactly that. Its outline keeps changing on the way up, so the wind never gets organized. A second "
            "answer is weight. Near the top of Taipei 101, in Taiwan, there's an enormous steel ball, more than "
            "six hundred tons of it, hanging from cables. When the wind pushes the tower one way, the ball "
            "swings the other way and absorbs much of the movement. And it isn't hidden. Visitors can go and "
            "look at it. For next time, I'd like each of you to find one more building that uses a trick like "
            "this."
        ),
        "questions": [
            q("What is the talk mainly about?",
              "Why very tall buildings are less safe in storms than short ones",
              "How wind speed is measured at the top of a skyscraper",
              "Why square towers are no longer built in windy cities",
              "How designers limit the swaying that people feel in towers",
              "D", "main_idea",
              "After explaining that towers sway and that the problem is 'keeping the people inside "
              "comfortable', the professor asks 'how do they do it?' and gives two answers: shape and weight."),
            q("What does the professor imply about a tower that sways in a storm?",
              "It was built with too little steel near the top.",
              "It should be closed until the wind has dropped.",
              "It has lost the heavy ball that hangs inside it.",
              "It is doing what its engineers meant it to do.",
              "D", "inference",
              "'The very tallest can move a meter or more in a storm, and they're designed to. A tower that can "
              "bend a little is actually safer than one that can't.'"),
            q("Why does the professor mention the Burj Khalifa?",
              "To illustrate how a tower's shape can disrupt the wind",
              "To show that even the tallest tower sways by a meter",
              "To compare its steel ball with the one in Taipei 101",
              "To name a tower whose top floors visitors can see",
              "A", "purpose",
              "It is her example of the first answer, shape: 'Its outline keeps changing on the way up, so the "
              "wind never gets organized.' The steel ball and the visitors belong to Taipei 101."),
            q("How does the steel ball in Taipei 101 help the building?",
              "It stops the wind from forming swirls around the tower.",
              "It is kept out of sight so that visitors stay calm.",
              "It moves against the tower's motion and steadies it.",
              "It makes the tower too heavy for the wind to move.",
              "C", "detail",
              "'When the wind pushes the tower one way, the ball swings the other way and absorbs much of the "
              "movement.' Breaking up swirls is the job of shape, and the ball 'isn't hidden'."),
        ],
    },
    {
        "type": "talk",
        "subject": "Agriculture",
        "voice": "M-UK",
        "script": (
            "Today's topic is a farming idea that's thousands of years old and still in use: crop rotation. "
            "The idea is simple. You don't grow the same crop in the same field year after year. Why not? "
            "Well, think about what happens if you plant wheat again and again. Wheat takes a lot of nitrogen "
            "out of the soil, so each harvest gets a little smaller. And the insects and diseases that like "
            "wheat stay right there in the field, waiting for next year's meal. Now, farmers long ago knew "
            "nothing about nitrogen, but they could see the results. In medieval Europe, many villages divided "
            "their land into three big fields, and each year one of the three was left empty to rest. It "
            "worked. But notice the cost. A third of the land grew nothing. The real breakthrough, which spread "
            "across England in the seventeen hundreds, was a four-year rotation. Two of the years were for "
            "grain. In the other two, farmers grew turnips and clover. No resting year at all. How was that "
            "possible? Clover belongs to the same family as peas and beans, and bacteria living on the "
            "roots of these plants take nitrogen from the air and put it back into the soil. So the clover was "
            "feeding the field. And the turnips and clover also fed the farm animals through the winter, which "
            "meant more animals and more manure for the soil. More food from the same land. Not bad for a "
            "simple change of plan."
        ),
        "questions": [
            q("What is the main topic of the talk?",
              "Why wheat needs more nitrogen than other grain crops",
              "How medieval villages shared land among their farmers",
              "How clover and turnips took the place of wheat in England",
              "How changing the crop in a field keeps the land productive",
              "D", "main_idea",
              "The topic is named at the start, 'crop rotation', and the talk explains why it works and how it "
              "improved. In the four-year rotation grain was still grown in two of the years."),
            q('Why does the professor say that farmers long ago "knew nothing about nitrogen"?',
              "To explain why medieval harvests were so small",
              "To criticize the three-field system as unscientific",
              "To show that poor soil was not yet a problem then",
              "To stress that they went by results, not by theory",
              "D", "function",
              "'Farmers long ago knew nothing about nitrogen, but they could see the results.' He does not "
              "criticize them: of the three-field system he says, 'It worked.'"),
            q("What advantage did the four-year rotation have over the three-field system?",
              "It let farmers grow wheat in every field each year.",
              "It kept all of the land in use every year.",
              "It made manure unnecessary for the soil.",
              "It ended the need to feed animals in winter.",
              "B", "detail",
              "In the three-field system 'a third of the land grew nothing'; the four-year rotation had 'no "
              "resting year at all'. It brought more manure, not less, and winter food for the animals."),
            q("What can be inferred about peas and beans?",
              "Growing them would add nitrogen to a field.",
              "They take as much nitrogen from soil as wheat.",
              "They were the main winter food of farm animals.",
              "They were grown in the resting field in the Middle Ages.",
              "A", "inference",
              "'Clover belongs to the same family as peas and beans, and bacteria living on the roots of these "
              "plants take nitrogen from the air and put it back into the soil.'"),
        ],
    },
]

LISTENING_LOWER = [
    lcr("M-US", "Is it OK if I use the washing machine after you?",
        "It's in the basement, next to the dryer.",
        "I washed them yesterday.",
        "Yes, I use it every Sunday.",
        "Sure. I'll be done in ten minutes.",
        "D", "The speaker asks a roommate for permission. The key gives it and says when the machine will be "
             "free."),
    lcr("F-UK", "Does this bus stop near the swimming pool?",
        "It's two dollars for adults.",
        "I go swimming every Saturday.",
        "Yes, it's the third stop.",
        "The pool closes at nine tonight.",
        "C", "The speaker asks about the bus route. The key says yes and adds which stop."),
    lcr("M-AU", "Your new haircut looks great!",
        "Thanks! I had it cut yesterday.",
        "Yes, I'd like it a bit shorter.",
        "The salon is next to the bank.",
        "It takes about half an hour.",
        "A", "The natural reply to a compliment is thanks. 'I'd like it a bit shorter' is what a customer tells a "
             "hairdresser."),
    lcr("F-US", "How many people are coming to the picnic?",
        "In the park by the lake.",
        "About ten, I think.",
        "At half past twelve.",
        "Fruit and cold drinks.",
        "B", "'How many' needs a number. The others answer where, when and what."),
    lcr("M-UK", "Could you spell your last name for me, please?",
        "Yes, that's my last name.",
        "Sure. It's M-O-R-A-L-E-S.",
        "It's my first day here.",
        "I'm from Portugal, actually.",
        "B", "The speaker asks for the spelling of a name; the key gives the letters."),
    lcr("F-AU", "I forgot my lunch at home today.",
        "I usually eat at about one.",
        "Yes, lunch was very good today.",
        "You can have half of my sandwich.",
        "My home is near the office.",
        "C", "A kind reply to this problem is an offer to share."),
    lcr("M-US", "Whose red backpack is this?",
        "It's red and black.",
        "I think it's Omar's.",
        "It's under the chair.",
        "Yes, it's a backpack.",
        "B", "'Whose' asks about the owner."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between two neighbors.",
        "voices": {"Man": "M-AU", "Woman": "F-US"},
        "script": [
            ("Man", "Hi, Nadia. Are you on your way to choir practice?"),
            ("Woman", "Yes. It starts in ten minutes at the community center. Why?"),
            ("Man", "I'd like to join, but I'm a little nervous. Do I have to sing alone in front of everyone?"),
            ("Woman", "No, not at all. New members just sing with the group."),
            ("Man", "That's good. I can't read music, though."),
            ("Woman", "That's OK. Our director plays each song on the piano first, and we learn it by "
                      "listening."),
            ("Man", "And when do you practice?"),
            ("Woman", "Every Tuesday and Thursday at seven, after most of us finish work."),
            ("Man", "Great. Can I come with you tonight?"),
            ("Woman", "Of course. Let's go!"),
        ],
        "questions": [
            q("What is the man worried about?",
              "Paying for music lessons",
              "Finding the community center",
              "Practicing twice a week",
              "Singing by himself in front of others",
              "D", "detail",
              "'I'm a little nervous. Do I have to sing alone in front of everyone?'"),
            q("What will the man probably do next?",
              "Take a piano lesson",
              "Go to the practice with the woman",
              "Learn to read music at home",
              "Wait until next Tuesday",
              "B", "prediction",
              "'Can I come with you tonight?' 'Of course. Let's go!'"),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to a recorded telephone message from a community college.",
        "voice": "F-UK",
        "script": (
            "Thank you for calling Larchmont Community College. This is a recorded message for Tuesday. "
            "Because of the heavy snow last night, the college is closed today, and all day and evening classes "
            "are canceled. The parking lots have not been cleared yet. Your instructors will send you work by "
            "email before noon. Tonight's job fair in the main hall will be held next Tuesday instead. We "
            "expect to open again tomorrow. Please call this number after six this evening for the latest news."
        ),
        "questions": [
            q("Why is the college closed today?",
              "It snowed heavily during the night.",
              "The parking lots are being rebuilt.",
              "A job fair is using the main hall.",
              "The instructors have a meeting.",
              "A", "detail",
              "'Because of the heavy snow last night, the college is closed today.'"),
            q("How can callers find out whether the college will open tomorrow?",
              "By checking their email before noon",
              "By going to the main hall at six",
              "By phoning the same number this evening",
              "By asking at the job fair",
              "C", "detail",
              "'Please call this number after six this evening for the latest news.' The email before noon is "
              "work from instructors."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement in a museum.",
        "voice": "M-US",
        "script": (
            "Attention, visitors. The museum will close in twenty minutes, at five o'clock. Please start walking "
            "to the main exit on the ground floor. The gift shop will stay open until five fifteen, so you still "
            "have time to buy postcards and books. If you left a coat or a bag in the cloakroom, please pick it "
            "up now. We are open again tomorrow from nine in the morning. Thank you for visiting the Harborview "
            "Museum, and have a good evening."
        ),
        "questions": [
            q("What is the announcement mainly about?",
              "A sale on postcards and books",
              "A bag found in the cloakroom",
              "The museum closing for the day",
              "New opening hours from tomorrow",
              "C", "main_idea",
              "'The museum will close in twenty minutes, at five o'clock.'"),
            q("What can visitors do until five fifteen?",
              "Visit rooms on the ground floor",
              "Buy tickets for tomorrow morning",
              "Leave a bag in the cloakroom",
              "Shop for postcards and books",
              "D", "detail",
              "'The gift shop will stay open until five fifteen, so you still have time to buy postcards and "
              "books.'"),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to the coach of an adult amateur football club before evening training.",
        "voice": "M-AU",
        "script": (
            "OK, everyone, listen up. Thanks for coming straight from work. The lights on the main field aren't "
            "working tonight, so we'll train on the small field behind the parking lot. We can only have it "
            "until eight thirty, so we'll finish half an hour early. Saturday's game is still at two o'clock, "
            "but please be here by one fifteen to warm up. And one more thing. Club fees for this season are "
            "due by Friday. You can pay me tonight, or you can pay online. Right, let's get started."
        ),
        "questions": [
            q("Why is the team using the small field tonight?",
              "The main field has no lights tonight.",
              "The main field is too wet to play on.",
              "Another club is using the main field.",
              "The small field is closer to the parking lot.",
              "A", "detail",
              "'The lights on the main field aren't working tonight, so we'll train on the small field.'"),
            q("When should the players arrive on Saturday?",
              "At one fifteen",
              "At two o'clock",
              "At eight thirty",
              "At half past one",
              "A", "detail",
              "'Saturday's game is still at two o'clock, but please be here by one fifteen to warm up.' Eight "
              "thirty is when tonight's training ends."),
        ],
    },
]

LISTENING_UPPER = [
    lcr("F-AU", "I gather the committee wasn't exactly thrilled with our budget proposal.",
        "Good. Then we can start spending next month.",
        "Yes, I'm thrilled they approved it so quickly.",
        "That's putting it mildly. They sent it back.",
        "We gathered the figures from last year's report.",
        "C", "'Wasn't exactly thrilled' is understatement for 'disliked it'. The key agrees and goes further. "
             "The first two replies miss the understatement and treat the proposal as approved; the last reuses "
             "'gather' with another meaning."),
    lcr("M-UK", "You couldn't spare five minutes to look over my abstract, could you?",
        "No, thanks. I've already written mine.",
        "Yes, it took about five minutes to read.",
        "Go on, then. Send it over before lunch.",
        "I couldn't find a spare copy anywhere.",
        "C", "A tentative request for help; 'Go on, then' agrees to it. 'No, thanks' turns down an offer that "
             "was not made, the second reply speaks as if the abstract had been read already, and the last "
             "reuses 'spare'."),
    lcr("F-US", "If I'd known the seminar would drag on like that, I'd have brought a snack.",
        "Thanks, but I've only just had lunch.",
        "Tell me about it. I was starving.",
        "Don't worry, it should finish on time.",
        "Yes, he dragged the chairs to the back.",
        "B", "'Drag on' means last too long, and the seminar is over. 'Tell me about it' is an idiom of strong "
             "agreement. 'Thanks, but...' answers an offer that was not made, and 'it should finish on time' "
             "treats the seminar as still to come."),
    {
        "type": "conversation",
        "setting": "Listen to a conversation between two student lab assistants.",
        "voices": {"Woman": "F-UK", "Man": "M-US"},
        "script": [
            ("Woman", "Ravi, have a look at this. The temperature readings from last Thursday can't be right. "
                      "They're all exactly two degrees higher than every other day."),
            ("Man", "Huh. Did somebody forget to recalibrate the sensor?"),
            ("Woman", "That'd be my guess. The trouble is, half the department has already downloaded this data "
                      "set."),
            ("Man", "So if we flag it, Dr. Castellan has to email everyone, and it looks as if the mistake came "
                    "from our shift."),
            ("Woman", "It wasn't our shift. We weren't even in on Thursday."),
            ("Man", "True. Still, I'd rather not be the one to rock the boat. Couldn't we just quietly correct "
                    "the file?"),
            ("Woman", "And leave people working with the old version? That's worse. Somebody's thesis could be "
                      "built on those numbers."),
            ("Man", "Yeah. When you put it like that, it's hard to argue. All right. But let's go and tell her "
                    "together."),
        ],
        "questions": [
            q('What does the man mean when he says he would "rather not be the one to rock the boat"?',
              "He is reluctant to stir up trouble by reporting the error.",
              "He doubts that the Thursday readings are really wrong.",
              "He thinks the sensor should be left exactly as it is.",
              "He wants to finish his shift before he deals with it.",
              "A", "function",
              "To 'rock the boat' is to disturb a calm situation. He fears the email to everyone, so he goes on, "
              "'Couldn't we just quietly correct the file?' He himself suggested the sensor was not "
              "recalibrated, so he does not doubt the error."),
            q("Why does the man finally agree to report the error?",
              "He learns that the mistake was made on someone else's shift.",
              "He accepts that other people's work may rest on bad data.",
              "He realizes that Dr. Castellan has probably noticed it.",
              "He finds that the file cannot be corrected without a trace.",
              "B", "inference",
              "The woman says, 'Somebody's thesis could be built on those numbers', and he answers, 'When you "
              "put it like that, it's hard to argue.' He already knew it was not their shift ('True. Still...')."),
        ],
    },
    {
        "type": "announcement",
        "setting": "Listen to an announcement in a university library.",
        "voice": "F-US",
        "script": (
            "May I have your attention, please. Starting Monday, the library is changing the way its overnight "
            "study rooms work. Between midnight and six a.m., the main doors will open only for people who tap "
            "a valid student card, and guests will no longer be admitted during those hours. Study rooms must "
            "now be reserved online, for a maximum of three hours per person each night. If you haven't checked "
            "in within fifteen minutes of your start time, the booking is released to the next person in line. "
            "These changes follow a number of complaints about rooms being held all night by groups who weren't "
            "actually using them."
        ),
        "questions": [
            q("A student has a room booked from 1:00 a.m. and arrives at 1:20. What can be inferred?",
              "The student may now stay only until three o'clock.",
              "The room may already have gone to someone else.",
              "The student has to tap a card twice to get in.",
              "The student can bring one guest to share the room.",
              "B", "inference",
              "'If you haven't checked in within fifteen minutes of your start time, the booking is released to "
              "the next person in line.' Twenty minutes is too late."),
            q("Why does the speaker mention complaints at the end of the announcement?",
              "To apologize for the way rooms were handled before",
              "To warn that the rules may soon become stricter",
              "To ask students to report groups that misuse rooms",
              "To give the reason the library is making the changes",
              "D", "function",
              "'These changes follow a number of complaints about rooms being held all night by groups who weren't "
              "actually using them.' The complaints explain the new limits; she neither apologizes nor asks for "
              "reports."),
        ],
    },
    {
        "type": "talk",
        "subject": "Physics",
        "voice": "F-UK",
        "script": (
            "Why is the sky blue? It sounds like a child's question, and that's exactly why I like it, because "
            "most adults can't answer it. A surprising number will tell you, quite confidently, that the sky "
            "reflects the ocean. It doesn't. So let's do this properly. Sunlight looks white, but it's really a "
            "mixture of every color, and each color travels as a wave of a different length. Red waves are "
            "long. Blue and violet waves are short. Now, the air is full of gas molecules, far smaller than any "
            "of those waves, and when sunlight hits them, it gets scattered, sent off in all directions. But "
            "not equally. Short waves are scattered far more strongly than long ones. So blue light ends up "
            "bouncing around the whole sky and reaching your eyes from every direction, while most of the red "
            "passes straight through. We call this Rayleigh scattering, after the British physicist who worked "
            "out the mathematics in the nineteenth century. Now, some of you are already thinking, hang on, "
            "violet is even shorter than blue, so why isn't the sky violet? Good. Partly, the sun gives off "
            "less violet to begin with, and partly, our eyes just aren't very sensitive to it. And sunsets? At "
            "the end of the day, sunlight has to cross far more air to reach you. By then, most of the blue has "
            "been scattered out of the beam, and what's left is orange and red."
        ),
        "questions": [
            q("What is the professor's main purpose?",
              "To show why children ask better questions than adults do",
              "To describe how Rayleigh measured the length of light waves",
              "To compare the colors of the sky and of the ocean",
              "To explain a familiar sight through the scattering of light",
              "D", "main_idea",
              "The professor answers her opening question, 'Why is the sky blue?', with the scattering of "
              "sunlight by air molecules, and uses the same idea for sunsets."),
            q("Why does the professor mention the belief that the sky reflects the ocean?",
              "To show how confidently people give a wrong explanation",
              "To introduce the idea that water scatters light as air does",
              "To present the explanation that Rayleigh later improved",
              "To show that the question has more than one right answer",
              "A", "purpose",
              "'Most adults can't answer it. A surprising number will tell you, quite confidently, that the sky "
              "reflects the ocean. It doesn't.'"),
            q("What would the professor most likely say about the daytime sky seen from a place with no air "
              "at all?",
              "It would look violet instead of blue.",
              "It would look red, as it does at sunset.",
              "It would not be blue, as nothing scatters the light.",
              "It would be a deeper blue, as no light is lost.",
              "C", "inference",
              "In her explanation the blue comes from 'gas molecules' in the air: 'when sunlight hits them, it "
              "gets scattered'. With no air there are no molecules to send blue light across the sky."),
            q('Why does the professor say this: "Now, some of you are already thinking, hang on, violet is even '
              'shorter than blue"?',
              "To correct an error in what she said about short waves",
              "To check whether the students remember Rayleigh's name",
              "To move on from the daytime sky to the subject of sunsets",
              "To raise an objection that a careful listener might make",
              "D", "function",
              "She voices the objection for the students ('so why isn't the sky violet?'), praises it ('Good') "
              "and then answers it. What she said about short waves stands."),
        ],
    },
    {
        "type": "talk",
        "subject": "Linguistics",
        "voice": "M-US",
        "script": (
            "There are roughly seven thousand languages spoken in the world today. By the end of this century, "
            "by many estimates, around half of them will have fallen silent. Now, I want to be careful here, "
            "because people tend to picture this the wrong way. Languages rarely die because their speakers "
            "die. They die because parents, usually for perfectly sensible reasons, stop passing them on. If "
            "the language of school, of work, of the city is something else, then speaking that other language "
            "to your children looks like giving them a head start. Nobody decides to kill a language. It just "
            "isn't handed down. And one generation is all it takes. So what, you might say. Wouldn't life be "
            "simpler with fewer languages? Well, consider what goes with them. A community that has lived in "
            "one place for centuries has names for plants, for animals, for kinds of weather, that often exist "
            "nowhere else and were never written down. And for us linguists, every language is a piece of "
            "evidence about what the human mind can do. Lose it, and that evidence is gone for good. It isn't "
            "hopeless, though. In New Zealand in the nineteen eighties, Māori communities began running "
            "preschools, called language nests, where small children heard nothing but Māori all day. The idea "
            "has since been copied elsewhere, including Hawaii. It doesn't guarantee survival. But it does show "
            "that the decline is not a law of nature."
        ),
        "questions": [
            q("What is the talk mainly about?",
              "How linguists estimate the number of living languages",
              "Why parents find it hard to raise children in two languages",
              "Why languages vanish, why it matters and what can be done",
              "How Māori preschools became a model for those in Hawaii",
              "C", "main_idea",
              "The professor explains how languages are lost (they are not passed on), what is lost with them, "
              "and one attempt to stop the decline."),
            q("What does the professor imply about parents who do not pass their language on?",
              "They are made to give it up by their children's schools.",
              "They are acting reasonably in their children's interest.",
              "They do not realize that the language is in danger.",
              "They expect their children to pick it up later in life.",
              "B", "inference",
              "They stop 'usually for perfectly sensible reasons': speaking the language of school and work to "
              "their children 'looks like giving them a head start'."),
            q("Why does the professor mention names for plants, animals and kinds of weather?",
              "To show what knowledge disappears along with a language",
              "To explain why some languages were never written down",
              "To prove that old communities had larger vocabularies",
              "To describe how linguists gather evidence about the mind",
              "A", "purpose",
              "He is answering 'Wouldn't life be simpler with fewer languages?': 'consider what goes with them'. "
              "The names 'often exist nowhere else and were never written down'."),
            q("What would the professor most likely say about a community that opens a language nest?",
              "Its language is now certain to survive.",
              "It has a chance, but no guarantee.",
              "It is copying an idea that has failed.",
              "It should use the school language, too.",
              "B", "attitude",
              "'It doesn't guarantee survival. But it does show that the decline is not a law of nature.'"),
        ],
    },
]

# ===============================================================================================================
# WRITING
# ===============================================================================================================
WRITING = {
    "build": [
        build("Is your roommate coming to the party tonight?",
              "No, she does not like loud music.",
              ["she", "does not", "like", "loud", "music"], "negation", prefix="No,"),
        build("I heard you moved out of the dorm.",
              "Is your new apartment far from campus?",
              ["is", "your", "new", "apartment", "far", "from campus"], "yes_no_question"),
        build("I have to give a talk in my history seminar.",
              "Which topic did you choose for your talk?",
              ["which", "topic", "did", "you", "choose for", "your talk"], "wh_question"),
        build("Should I take the morning or the evening section?",
              "The evening class is less crowded than the morning one.",
              ["is", "less", "crowded", "than", "the morning", "one"], "comparison",
              prefix="The evening class"),
        build("The concert is likely to sell out quickly.",
              "You might want to buy your ticket before the weekend.",
              ["you", "might", "want", "to buy", "your ticket"], "modal", suffix="before the weekend"),
        build("Our group presentation is on Thursday morning.",
              "Has everyone sent you their slides yet?",
              ["has", "everyone", "sent you", "their slides yet"], "perfect", extra="have"),
        build("How do we hand in the final essay?",
              "All assignments must be submitted through the course website.",
              ["assignments", "must", "be", "submitted through", "the course website"], "passive",
              prefix="All"),
        build("Why do you look so worried?",
              "I can't find the charger that you lent me.",
              ["I", "can't find", "the charger", "that", "you", "lent me"], "relative_clause", extra="who"),
        build("The swimming pool has been closed since Monday.",
              "Does anyone know how long the repairs will take?",
              ["does", "anyone", "know", "how long", "the repairs will", "take"], "embedded_question",
              extra="will the repairs"),
        build("I don't think I can finish my project on time.",
              "What would you do if the professor refused to extend the deadline?",
              ["what", "would you", "do if", "the professor", "refused", "to extend", "the deadline"],
              "conditional"),
    ],
    "email": {
        "scenario": (
            "Yesterday evening you attended a public lecture in a university building. When you got home, you "
            "realized that you had left your jacket on your seat, and your locker key was in one of its pockets. You "
            "went back, but the building was already locked. You decide to write to the building coordinator, "
            "Ms. Okonkwo."
        ),
        "to": "Ms. Okonkwo",
        "subject": "Jacket left in the lecture hall",
        "bullets": [
            "Explain what happened.",
            "Describe the jacket and where you left it.",
            "Ask how you can get your belongings back.",
        ],
        "model": """
Dear Ms. Okonkwo,

I am writing because I left something behind in Whitlock Hall yesterday. I attended the public lecture on city gardens, which ended at about 8:30 p.m. When I got home, I realized that my jacket was missing. I went back at once, but the building was already locked.

The jacket is dark green with a gray hood. I was sitting in the fourth row of the lecture hall, near the left aisle, and I believe I hung it over the back of my seat. My locker key is in the inside pocket, on a red key ring, so I am anxious to get it back.

Could you please tell me whether the jacket has been handed in? If it has, when and where could I collect it? I can come to the building at any time today or tomorrow, and I will bring my student card.

Thank you very much for your help.

Sincerely,
Lucía Ferrer
""".strip(),
    },
    "discussion": {
        "course": "public health",
        "professor": {
            "name": "Dr. Halvorsen",
            "post": (
                "This week we are studying how governments try to influence what people eat and drink. Dozens "
                "of countries, including Mexico and the United Kingdom, now place a special tax on sugary "
                "drinks. Supporters argue that higher prices lead people to consume less sugar and that the "
                "money can pay for health programs. Critics reply that such taxes fall hardest on families with "
                "low incomes and that people should be free to choose. What is your view? Should governments "
                "tax sugary drinks? Why or why not?"
            ),
        },
        "students": [
            {
                "name": "Renata",
                "post": (
                    "I support the tax. When something costs more, people buy less of it, and that is "
                    "especially true of teenagers, who have little money of their own. A tax also pushes "
                    "companies to put less sugar in their products so that they pay less. A small change in "
                    "price seems to me an easy way to protect children."
                ),
            },
            {
                "name": "Callum",
                "post": (
                    "I don't think a tax is the right tool. Rich people will hardly notice a few extra cents, "
                    "so the cost falls mostly on poorer families. Besides, people can simply switch to other "
                    "sweet foods. I would rather see governments spend money on education and on free drinking "
                    "water in every school."
                ),
            },
        ],
        "model": (
            "I believe governments should tax sugary drinks, but only if the tax is designed carefully. Callum "
            "is right that a higher price is harder on families with little money. However, those same "
            "families often suffer most from the health problems connected with too much sugar, so they also "
            "have the most to gain. To make the policy fair, the money collected should go back to the "
            "communities that pay it, for example by lowering the price of fruit and vegetables or by putting "
            "free water fountains in public places. I would also add an idea that has not been mentioned: the "
            "tax could depend on the amount of sugar in each drink rather than on the size of the bottle. Then "
            "companies would have a strong reason to change their recipes, and people could keep buying their "
            "favorite brands in a healthier form."
        ),
    },
}

# ===============================================================================================================
# SPEAKING
# ===============================================================================================================
SPEAKING = {
    "repeat": {
        "scenario": (
            "You are learning how to help travelers at a train station information desk. Listen to your "
            "supervisor and repeat what he says. Repeat only once."
        ),
        "picture": "A train station hall with an information desk, a departure board, ticket machines and "
                   "stairs leading down to the platforms.",
        "voice": "M-AU",
        "sentences": [
            "The ticket office is on your left.",
            "Trains to the airport leave every half hour.",
            "The next train to the coast leaves from platform six at noon.",
            "You can buy a day pass at any of the blue machines.",
            "Lost property is kept in the small office near the exit.",
            "If a passenger has missed the last train, show them the list of night buses on the screen.",
            "When a platform changes, tell the passengers right away so that nobody misses the train.",
        ],
    },
    "interview": {
        "topic": "friendship and keeping in touch",
        "scenario": (
            "You have agreed to take part in a research study about friendship and keeping in touch. You will "
            "have a short online interview with a researcher. The researcher will ask you some questions."
        ),
        "voice": "F-US",
        "questions": [
            {
                "kind": "event",
                "q": (
                    "Thank you for joining me today. I'd like to start with your own experience. Think of a "
                    "friend you don't see very often. How did the two of you meet, and how do you stay in "
                    "contact now?"
                ),
                "model": (
                    "One friend I don't see very often is Mateo. We met on the first day of high school, "
                    "because the teacher gave us seats next to each other. We soon discovered that we "
                    "supported the same football team, and after that we spent almost every weekend together. "
                    "Two years ago, he moved to another city to study engineering, so now we mostly keep in "
                    "touch online. We send each other short voice messages a few times a week, usually about "
                    "football or something funny that happened. About once a month we have a long video call, "
                    "and during the holidays we always try to meet in person."
                ),
            },
            {
                "kind": "life",
                "q": (
                    "Some people like to have a large circle of friends, while others prefer just a few close "
                    "ones. Which is closer to your own preference, and why?"
                ),
                "model": (
                    "I definitely prefer having a few close friends. For me, friendship takes time, and I only "
                    "have a limited amount of it because of my studies and my part-time job. If I tried to "
                    "stay close to twenty people, I would not be able to give any of them real attention. With "
                    "my three best friends, I can talk about serious things, such as family problems or "
                    "worries about the future, and I know they will listen. Of course, I enjoy meeting new "
                    "people in class, and I am friendly with many of them. But I would call them acquaintances "
                    "rather than true friends."
                ),
            },
            {
                "kind": "opinion",
                "q": (
                    "Now I'd like to hear your opinion. Some people believe that a friendship cannot really "
                    "stay strong when two friends live far away from each other. Do you agree or disagree? Why?"
                ),
                "model": (
                    "I disagree with that view. Distance certainly makes a friendship harder, because you "
                    "cannot share everyday moments, like eating lunch together. However, I think the strength "
                    "of a friendship depends on effort, not on location. My cousin and her best friend have "
                    "lived in different countries for ten years, and they are still very close because they "
                    "call each other every Sunday. In some ways, distance can even improve a friendship, since "
                    "people stop taking each other for granted. On the other hand, if neither person makes "
                    "time for the other, the friendship will fade, even if they live on the same street."
                ),
            },
            {
                "kind": "opinion",
                "q": (
                    "Here is my last question. Many students move to a new city for university and find it "
                    "hard to make friends there. Do you think universities should do more to help new students "
                    "build friendships, or is that the students' own responsibility? Please explain."
                ),
                "model": (
                    "I think universities should do more, although students also have to make an effort. "
                    "Starting university can be very lonely, especially for students who come from another "
                    "city or country and know nobody. Loneliness affects their health and their grades, so it "
                    "is in the university's interest to help. For example, universities could organize small "
                    "group activities in the first weeks, such as hiking trips or cooking evenings, instead of "
                    "only big welcome parties where shy people feel lost. They could also match each new "
                    "student with an older student from the same department. After that first step, it is up "
                    "to the students to keep the friendships going."
                ),
            },
        ],
    },
}

FORM = {
    "number": 7,
    "theme": "Habits and penicillin; swaying towers, crop rotation, the blue sky, endangered languages",
    "reading": {"router": READING_ROUTER, "lower": READING_LOWER, "upper": READING_UPPER},
    "listening": {"router": LISTENING_ROUTER, "lower": LISTENING_LOWER, "upper": LISTENING_UPPER},
    "writing": WRITING,
    "speaking": SPEAKING,
}
