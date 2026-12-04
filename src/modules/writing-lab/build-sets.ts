// The Build a Sentence sets of the TOEFL Essay Studio (items and keys). Kept apart from `build-sentence.ts` (types and
// checks, which the browser needs) so that only the server imports them: the TOEFL page hands them to the studio for a
// plan that opens the TOEFL Workshop, and no other account receives them (owner 2026-12-04).
import type {BuildSet} from "./build-sentence.ts";

export const BUILD_SETS:BuildSet[]=[
 {id:"campus",title:"Сургуулийн амьдрал",items:[
  {id:"campus-01",context:"Did you finish the lab report?",answer:"Not yet, I still need to add the final graph.",prefix:"Not yet,",chips:["I","still need","to add","the final","graph"],focus:"statement"},
  {id:"campus-02",context:"The bookstore is having a sale this week.",answer:"Do you know if textbooks are included?",chips:["do you","know","if","textbooks","are","included"],extra:"does",focus:"embedded_question"},
  {id:"campus-03",context:"I heard the professor changed the exam date.",answer:"Was it moved to next week?",chips:["was it","moved","to","next week"],extra:"did",focus:"passive"},
  {id:"campus-04",context:"Why weren't you at the meeting yesterday?",answer:"Sorry, I had to go to the dentist.",prefix:"Sorry,",chips:["I","had","to go","to","the dentist"],extra:"going",focus:"statement"},
  {id:"campus-05",context:"This coffee machine never works.",answer:"I know, it has been broken since Monday.",prefix:"I know,",chips:["it","has","been","broken"],suffix:"since Monday",focus:"perfect"},
  {id:"campus-06",context:"Can I borrow your notes from Tuesday?",answer:"Sure, but I will need them back before the quiz.",prefix:"Sure, but",chips:["I","will need","them","back"],suffix:"before the quiz",focus:"statement"},
  {id:"campus-07",context:"Where should we meet for the project?",answer:"How about the study room on the second floor?",chips:["how about","the","study room","on","the second floor"],focus:"suggestion"},
  {id:"campus-08",context:"I can't decide which elective to take.",answer:"The one that Professor Lee teaches is really popular.",chips:["the one","that","Professor Lee","teaches","is","really popular"],extra:"who",focus:"relative_clause"},
  {id:"campus-09",context:"My laptop battery died during class.",answer:"Did you forget to charge it last night?",chips:["did you","forget","to charge","it"],suffix:"last night",extra:"charging",focus:"yes_no_question"},
  {id:"campus-10",context:"The library closes at six on Saturdays.",answer:"Oh, I didn't realize it closed so early.",prefix:"Oh,",chips:["I","didn't","realize","it","closed","so early"],focus:"negation"},
 ]},
 {id:"daily",title:"Ажил, өдөр тутам",items:[
  {id:"daily-01",context:"How was your first day at the new job?",answer:"It was busier than I expected.",chips:["it","was","busier","than","I","expected"],extra:"more",focus:"comparative"},
  {id:"daily-02",context:"I'm going to the post office later.",answer:"Could you mail this letter for me?",chips:["could you","mail","this letter","for me"],extra:"to mail",focus:"request"},
  {id:"daily-03",context:"Have you seen the new art exhibit downtown?",answer:"No, but my sister said it was amazing.",prefix:"No, but",chips:["my sister","said","it","was","amazing"],focus:"reported_speech"},
  {id:"daily-04",context:"The train was forty minutes late this morning.",answer:"Did they say if it will happen again?",chips:["did they","say","if","it","will happen","again"],extra:"will it",focus:"embedded_question"},
  {id:"daily-05",context:"Our manager wants the report by Thursday.",answer:"That doesn't give us much time.",chips:["that","doesn't","give","us","much time"],focus:"negation"},
  {id:"daily-06",context:"I'm thinking about selling my old bike.",answer:"How much are you going to ask for it?",chips:["how much","are you","going to","ask","for it"],extra:"do",focus:"wh_question"},
  {id:"daily-07",context:"The new café on Maple Street just opened.",answer:"I have already been there twice.",chips:["I","have","already","been","there"],suffix:"twice",focus:"perfect"},
  {id:"daily-08",context:"Do you need help carrying those boxes?",answer:"Thanks, the big one is too heavy for me.",prefix:"Thanks,",chips:["the big one","is","too heavy","for me"],focus:"statement"},
  {id:"daily-09",context:"Why is the street closed today?",answer:"I think the water pipes are being repaired this week.",prefix:"I think",chips:["the water pipes","are","being","repaired"],suffix:"this week",extra:"repairing",focus:"passive"},
  {id:"daily-10",context:"I missed the bus again this morning.",answer:"If you leave five minutes earlier, you will catch it.",prefix:"If you leave five minutes earlier,",chips:["you","will","catch","it"],extra:"would",focus:"conditional"},
 ]},
 {id:"study",title:"Хичээл, төлөвлөгөө",items:[
  {id:"study-01",context:"Are you taking any classes this summer?",answer:"Yes, I signed up for an online statistics course.",prefix:"Yes,",chips:["I","signed up","for","an online","statistics course"],focus:"statement"},
  {id:"study-02",context:"The professor posted the reading list.",answer:"How many books do we have to read?",chips:["how many","books","do we","have to","read"],extra:"are",focus:"wh_question"},
  {id:"study-03",context:"I'm worried about my presentation tomorrow.",answer:"You should practice it in front of a friend.",chips:["you","should","practice","it","in front of","a friend"],extra:"to",focus:"advice"},
  {id:"study-04",context:"Is Professor Kim's office hour still on Tuesday?",answer:"No, it was changed to Wednesday afternoon.",prefix:"No,",chips:["it","was","changed","to","Wednesday afternoon"],focus:"passive"},
  {id:"study-05",context:"Did you enjoy the guest lecture?",answer:"Yes, it was the best talk I have attended this year.",prefix:"Yes,",chips:["it","was","the best","talk","I have","attended"],suffix:"this year",extra:"better",focus:"superlative"},
  {id:"study-06",context:"I don't know where to find a part-time job.",answer:"Have you checked the job board in the student center?",chips:["have you","checked","the job board","in","the student center"],focus:"perfect"},
  {id:"study-07",context:"Why did you change your major?",answer:"I realized that I enjoyed economics more.",chips:["I","realized","that","I","enjoyed","economics","more"],focus:"statement"},
  {id:"study-08",context:"Who is going to lead the discussion next week?",answer:"The student whose notes we borrowed is leading it.",chips:["the student","whose","notes","we","borrowed","is","leading it"],extra:"who",focus:"relative_clause"},
  {id:"study-09",context:"Should I print the essay or send it by email?",answer:"The professor prefers that we submit it online.",chips:["the professor","prefers","that","we","submit","it","online"],focus:"statement"},
  {id:"study-10",context:"I'm not sure I can finish the project alone.",answer:"Do you want me to check your outline first?",chips:["do you","want","me","to check","your outline"],suffix:"first",extra:"I",focus:"request"},
 ]},
];

export const findBuildSet=(id:string)=>BUILD_SETS.find(set=>set.id===id);
