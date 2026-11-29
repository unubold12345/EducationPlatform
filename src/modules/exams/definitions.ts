import { reviseIelts } from "./ielts-revisions.ts";
import { readingModule } from "./sat-reading.ts";
import { mathModule } from "./sat-math.ts";
import { ieltsReading, readingPassages } from "./ielts-reading.ts";
import { ieltsListening } from "./ielts-listening.ts";
import type { ExamDefinition, ExamQuestion } from "./types.ts";
import { createAdditionalExams } from "./additional-definitions.ts";
import { createIeltsForms } from "./ielts-forms.ts";
import { hardenIelts } from "./ielts-hard.ts";
import { withRealListening } from "./ielts-real.ts";
import { entranceDefinition } from "./entrance/content.ts";
import { entranceSlugs } from "./entrance/catalog.ts";
import { jlptDefinition } from "./jlpt/content.ts";
import { jlptSlugs } from "./jlpt/catalog.ts";
import { hskDefinition } from "./hsk/content.ts";
import { hskSlugs } from "./hsk/catalog.ts";
import { topikDefinition } from "./topik/content.ts";
import { topikSlugs } from "./topik/catalog.ts";
import { freeDefinition } from "./free/content.ts";
import { freeSlugs } from "./free/catalog.ts";
import { toeflDefinition } from "./toefl/content.ts";
import { toeflSlugs } from "./toefl/catalog.ts";
const speaking = (id:string,prompt:string):ExamQuestion => ({id,domain:"Speaking",prompt,kind:"speaking",answers:[],explanation:"Speaking is assessed on fluency/coherence, vocabulary, grammar and pronunciation. AI grades the Speaking test after the mock and gives a practice band."});
const writing: ExamQuestion[] = [
  {id:"iw1",domain:"Writing",kind:"essay",minWords:150,answers:[],prompt:"You should spend about 20 minutes on this task. The table shows the percentage of commuters using four types of transport in a fictional town in 2010 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",passage:"Transport | 2010 | 2025\nCar | 60% | 40%\nBus | 25% | 35%\nBicycle | 10% | 20%\nWalking | 5% | 5%",explanation:"Include an overview: car use declined but remained the largest category; bus and bicycle shares rose; walking was unchanged. Compare 20-, 10- and 10-percentage-point changes accurately. Writing must be reviewed by a qualified person for task achievement, coherence/cohesion, vocabulary and grammar; this mock does not assign a band."},
  {id:"iw2",domain:"Writing",kind:"essay",minWords:250,answers:[],prompt:"You should spend about 40 minutes on this task. Some people believe that secondary schools should require all students to take part in community service. Others think students should decide for themselves. Discuss both views and give your own opinion. Give reasons for your answer and include relevant examples from your own knowledge or experience. Write at least 250 words.",explanation:"Address both views and state a consistent personal position. Develop reasons and relevant examples rather than listing assertions. Review task response, coherence/cohesion, vocabulary and grammar. In official IELTS, Task 2 carries twice the weight of Task 1; AI grades both tasks after the test and combines them the same way."},
];
const originalExamDefinitions: ExamDefinition[] = [
  {slug:"sat-full-01",version:1,program:"sat",title:"Digital SAT · Full Mock 01",description:"54 Reading & Writing + 44 Math questions. Standard-time modules, a ten-minute break, numeric responses and practice adaptive routing.",sources:[
    {label:"College Board — SAT structure",url:"https://satsuite.collegeboard.org/sat/whats-on-the-test/structure"},
    {label:"College Board — Testing rules",url:"https://satsuite.collegeboard.org/testing-rules/sat"},
    {label:"College Board — Math overview",url:"https://satsuite.collegeboard.org/sat/whats-on-the-test/math/overview"},
  ],stages:[
    {id:"sat-rw-1",title:"Reading & Writing · Module 1",seconds:1920,kind:"questions",instructions:"27 questions · 32 minutes. Read each short text and select one answer. Move freely within this module and flag questions for review. You cannot end a standard-time module early or return to it after time expires.",questions:readingModule("first")},
    {id:"sat-rw-2",title:"Reading & Writing · Module 2",seconds:1920,kind:"questions",instructions:"27 questions · 32 minutes. Your first-module work selected this practice route. Continue until the timer ends; there is no break between the two Reading and Writing modules.",questions:[],variants:{lower:readingModule("lower"),higher:readingModule("higher")}},
    {id:"sat-break",title:"Scheduled break",seconds:600,kind:"break",instructions:"Ten-minute break. The Math section begins automatically when this timer ends. Keep your device open. Completed Reading and Writing modules are locked.",questions:[]},
    {id:"sat-math-1",title:"Math · Module 1",seconds:2100,kind:"questions",instructions:"22 questions · 35 minutes. A calculator is permitted throughout Math. Some questions require a numerical response: enter an integer, decimal or fraction, without units. Reference formulas and a graphing calculator are available from Tools.",questions:mathModule("first")},
    {id:"sat-math-2",title:"Math · Module 2",seconds:2100,kind:"questions",instructions:"22 questions · 35 minutes. Work within this module until time expires. Unanswered questions receive no credit. Your answers will be finalised automatically at the deadline.",questions:[],variants:{lower:mathModule("lower"),higher:mathModule("higher")}},
  ]},
  {slug:"ielts-academic-01",version:1,program:"ielts",title:"IELTS Academic · Full Mock 01",description:"Four Listening recordings, three academic Reading passages, both Writing tasks and all three Speaking parts. Computer-format timing with a recorded Speaking simulation.",sources:[
    {label:"IELTS — Academic test format",url:"https://ielts.org/take-a-test/test-types/ielts-academic-test"},
    {label:"IDP — Computer Listening timing",url:"https://ielts.idp.com/bahrain/about/ielts-on-computer"},
    {label:"IELTS — Reading",url:"https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-reading"},
    {label:"IELTS — Speaking",url:"https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-speaking"},
  ],stages:[
    {id:"ielts-listening",title:"Listening · Parts 1–4",seconds:1800,kind:"listening",instructions:"40 questions · four recordings, played once in order. Use headphones. The audio contains time to read and check each group of questions. Follow the word/number limit printed on each item. Recordings continue when you change questions; there is no pause or replay. Refresh resumes at the elapsed recording position.",questions:ieltsListening},
    {id:"ielts-listening-check",title:"Listening · Final answer check",seconds:120,kind:"questions",instructions:"Two minutes to check your Listening answers. There is no ten-minute paper transfer period in this computer-format mock. Audio has ended; Listening locks when this timer expires.",questions:ieltsListening},
    {id:"ielts-reading",title:"Academic Reading · Passages 1–3",seconds:3600,kind:"questions",instructions:"40 questions · 60 minutes, including answer entry. Three original texts. Follow each task's instructions. For TRUE/FALSE/NOT GIVEN, distinguish contradiction from missing information; YES/NO/NOT GIVEN refers to the writer's views. You may move among all three passages until time ends.",questions:ieltsReading,passages:readingPassages},
    {id:"ielts-writing",title:"Academic Writing · Tasks 1 & 2",seconds:3600,kind:"writing",instructions:"Both tasks share one 60-minute timer. Suggested allocation: 20 minutes for Task 1 (at least 150 words), 40 minutes for Task 2 (at least 250). You may switch tasks throughout this hour. Task 2 has twice the official weighting. Responses are saved, and AI grades them after the test.",questions:writing},
    {id:"ielts-speaking-1",title:"Speaking · Part 1 interview",seconds:240,kind:"speaking",instructions:"Four minutes. Enable your microphone and answer these familiar-topic questions aloud, in order. Aim for natural, developed answers. This is a recorded prompt-based simulation, not a live examiner interview. Do not include identity documents or private contact details.",questions:[
      speaking("is1","What do you study, or what kind of work do you do?"),speaking("is2","What do you enjoy most about your studies or work?"),speaking("is3","Describe the area where you live."),speaking("is4","Is there anything you would like to change about your neighbourhood?"),speaking("is5","What do you usually do in your free time?"),speaking("is6","Have your interests changed since you were younger?"),
    ]},
    {id:"ielts-speaking-prep",title:"Speaking · Part 2 preparation",seconds:60,kind:"preparation",instructions:"You have exactly one minute to prepare. Make brief notes. Speaking Part 2 begins automatically; you will then have two minutes to speak. The preparation minute is part of the long-turn sequence.",questions:[speaking("is-notes","Describe a place where you enjoy learning something new. Say where it is, what you learn there, who you usually go with, and explain why it helps you learn.")]},
    {id:"ielts-speaking-2",title:"Speaking · Part 2 long turn",seconds:120,kind:"speaking",instructions:"Speak for up to two minutes about your prepared topic. Keep speaking until the timer ends. The recording is saved, and AI grades it after the test.",questions:[speaking("is7","Describe a place where you enjoy learning something new. Say where it is, what you learn there, who you usually go with, and explain why it helps you learn.")]},
    {id:"ielts-speaking-3",title:"Speaking · Part 3 discussion",seconds:300,kind:"speaking",instructions:"Five minutes. Develop your answers with reasons, examples and qualifications. These broader questions follow the learning-place topic from Part 2. The test ends automatically after this part.",questions:[
      speaking("is8","How has technology changed the places where people learn?"),speaking("is9","What are the advantages and disadvantages of learning online?"),speaking("is10","Should public libraries focus more on books or on providing places to learn together?"),speaking("is11","How can cities make learning opportunities accessible to people of different ages?"),speaking("is12","Why might learning practical skills outside school be valuable?"),
    ]},
  ]},
];
const revisedDefinitions: ExamDefinition[] = [...originalExamDefinitions,...createAdditionalExams(originalExamDefinitions)].map(reviseIelts);
// IELTS Mocks 07–12 come from the offline pack and borrow the revised Mock 02 stage timing.
// The harder-question revision is applied after them, so Mocks 07–12 still borrow the unrevised Mock 02 stage timing;
// the recorded-Listening revision (ielts-real.ts) comes last and replaces all twelve Listening sections.
export const examDefinitions: ExamDefinition[] = [...revisedDefinitions,...createIeltsForms(revisedDefinitions.find(exam=>exam.slug==="ielts-academic-02")!)].map(hardenIelts).map(withRealListening);
// SAT/IELTS live in memory; the ЭЕШ, JLPT, HSK, TOEFL and free mocks are read from assets on demand. The free mocks stay out
// of `examDefinitions` (the paid collections and mock counts), so they are found by slug only.
export function findExam(slug:string) { return examDefinitions.find(exam=>exam.slug===slug) ?? entranceDefinition(slug) ?? jlptDefinition(slug) ?? hskDefinition(slug) ?? toeflDefinition(slug) ?? topikDefinition(slug) ?? freeDefinition(slug); }
export function allExamSlugs(): string[] { return [...examDefinitions.map(exam=>exam.slug), ...entranceSlugs(), ...jlptSlugs(), ...hskSlugs(), ...toeflSlugs(), ...topikSlugs(), ...freeSlugs()]; }
