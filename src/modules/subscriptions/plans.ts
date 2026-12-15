// Plans (owner rule 2026-11-20, after 2026-11-13, 2026-11-17 and 2026-11-19): the free account plus one plan per exam.
// - entrance (ЭЕШ), sat_basic, ielts_basic, toefl_basic, jlpt_basic, hsk_basic, topik_basic: every mock of that one exam and its
//   practice mode, no limit, and that exam's workshops (IELTS and TOEFL labs; SAT labs, rules and tools since 2026-11-20;
//   JLPT, HSK and TOPIK decks, reading and writing). ЭЕШ's Workshop is open to everyone and uses mock access instead.
//   Prices follow the exam (owner requests 2026-12-15): JLPT and HSK 19,900 a month, ЭЕШ, SAT and TOPIK 29,900, IELTS and TOEFL 39,900.
//   ЭЕШ is sold at 19,900 through a stored sale (migration 20261215110000), and as a pass until the summer 2027 exam (`SEASON_PASSES`).
// - sat_pro, ielts_pro, toefl_pro: the same exam, plus Pro coaching for it (score forecast, progress report, weak-spot plan;
//   SAT Pro also the SAT skill drills) and the larger limits. Only these three
//   exams have a Pro for now.
// Every plan is sold for one billing month or for three (`PLAN_TERMS`); the three-month price is its own admin-editable row.
// Basic and Pro differ in coaching and limits: 800 (ЭЕШ, JLPT, HSK), 1,200 (SAT, TOPIK) or 1,500 (IELTS, TOEFL) AI credits against
// Pro's 3,000, a 1,500 / 3,000-word bank, 5 / 15 saved file exams.
// The family plans of 2026-11-19 (Англи хэл Basic / Pro for SAT, IELTS, TOEFL; Ази хэл Basic / Pro for JLPT, HSK, TOPIK) and the
// Гадаад хэл, IELTS and SAT plans before them are retired: no longer sold or renewed, and a subscription bought before the change
// keeps every mock and workshop it opened, its AI credits and limits until it ends (`legacyPlans`).
//
// aiCredits: monthly AI credits the plan adds to the free allowance (see src/modules/credits/pricing.ts).
// vocabularyWords: the vocabulary bank size while the plan is active; the largest active plan wins and the
// free bank is VOCABULARY_LIMITS.freeWords (see src/modules/vocabulary/contracts.ts).
// savedExams: how many exams made from a file the student keeps while the plan is active; the largest active
// plan wins and a free account keeps MY_EXAM_LIMITS.freeExams (see src/modules/my-exams/contracts.ts).
// readingPractices: how many Reading Lab practices the student keeps (owner rule 2026-11-17: Basic 5, Pro 15); the
// largest active plan wins and a free account keeps READING_LIMITS.freePractices (see reading-lab/state.ts).
// expertReviews: Essay Studio expert reviews by Claude Opus a plan month (owner rule 2026-11-17; since 2026-12-15 Basic 3,
// Pro 6; the retired plans keep 2 and 5); 0 means the plan adds none, and an account without one gets EXPERT_LIMITS.freeReviews (now 0; see writing-lab/expert.ts).
// The Essay Studio is IELTS and TOEFL writing, so only those plans add reviews.
// exams: the exam programmes whose mocks the plan opens. mockPicks: mocks a student may pick per plan month,
// null when every covered mock is open. workshops: the plan opens the workshops of the exams it covers; see `planWorkshopFor`.
// quarterMnt: the default price of three billing months (admins can change it, like the monthly price).
/** SAT, IELTS, TOEFL (english) or JLPT, HSK, TOPIK (asian): how the progress pages group exams. ЭЕШ has no coaching. */
export type CoachingFamily = "english" | "asian";
export type SubscriptionProgram = "entrance" | "sat_basic" | "sat_pro" | "ielts_basic" | "ielts_pro" | "toefl_basic" | "toefl_pro" | "jlpt_basic" | "hsk_basic" | "topik_basic"
  | "english_basic" | "english_pro" | "asian_basic" | "asian_pro" | "language" | "language_basic" | "ielts" | "sat";
export type ExamKey = "sat" | "ielts" | "entrance" | "jlpt" | "hsk" | "toefl" | "topik";
/** An exam with Pro coaching: every exam but ЭЕШ. */
export type CoachingExam = Exclude<ExamKey, "entrance">;
export type PlanTier = "basic" | "pro";
export type PlanDefinition = {
  program: SubscriptionProgram; title: string; shortTitle: string; amountMnt: number; quarterMnt: number; tier: PlanTier; aiCredits: number;
  vocabularyWords: number; savedExams: number; readingPractices: number; expertReviews: number; symbol: string; description: string; features: readonly string[];
  exams: readonly ExamKey[]; mockPicks: number | null; workshops: boolean;
  /** Pro coaching (owner rules 2026-11-20): the exams whose score forecast, progress report and weak-spot plan this plan opens;
   * "sat" also opens the SAT drills. */
  coaching?: readonly CoachingExam[];
};
export const ENGLISH_EXAMS = ["sat", "ielts", "toefl"] as const satisfies readonly ExamKey[];
export const ASIAN_EXAMS = ["jlpt", "hsk", "topik"] as const satisfies readonly ExamKey[];

/**
 * Prices and perks by exam (owner requests 2026-12-15, replacing the 29,900 / 49,900 placeholders); admins change prices and
 * monthly credits in the Prices tab. Three months cost about 17% less than three single months.
 * - LIGHT (JLPT, HSK): 19,900 / 49,900, 800 AI credits. ЭЕШ keeps LIGHT's 800 credits at BASIC's list price (29,900 / 74,900),
 *   with a launch sale of 19,900 / 49,900 stored as price rows, so the pages show the list price struck through.
 * - BASIC (SAT, TOPIK): 29,900 / 74,900, 1,200 credits. PRO (SAT): 49,900 / 124,900, 3,000 credits.
 * - ESSAY_BASIC (IELTS, TOEFL): 39,900 / 99,900, 1,500 credits, 3 expert reviews. ESSAY_PRO: 59,900 / 149,900, 3,000 credits, 6.
 */
const BASIC = { amountMnt:29900, quarterMnt:74900, tier:"basic", aiCredits:1200, vocabularyWords:1500, savedExams:5, readingPractices:5, mockPicks:null } as const;
const LIGHT = { ...BASIC, amountMnt:19900, quarterMnt:49900, aiCredits:800, expertReviews:0 } as const;
const ESSAY_BASIC = { ...BASIC, amountMnt:39900, quarterMnt:99900, aiCredits:1500, expertReviews:3 } as const;
const PRO = { amountMnt:49900, quarterMnt:124900, tier:"pro", aiCredits:3000, vocabularyWords:3000, savedExams:15, readingPractices:15, mockPicks:null } as const;
const ESSAY_PRO = { ...PRO, amountMnt:59900, quarterMnt:149900, expertReviews:6 } as const;
const PRO_FEATURES = ["Онооны таамаг, сарын ахицын тайлан", "Сул талын төлөвлөгөө"] as const;
/** SAT Workshop (owner request 2026-11-20): seven workshops, see src/modules/sat-workshop/catalog.ts. */
const SAT_WORKSHOP_FEATURE = "SAT workshop: R&W, Math лаб, дүрэм, шилжилт, Desmos, цаг, оноо";

export const subscriptionPlans = [
  { program:"entrance", title:"ЭЕШ", shortTitle:"ЭЕШ", ...LIGHT, amountMnt:BASIC.amountMnt, quarterMnt:BASIC.quarterMnt, vocabularyWords:500, symbol:"∑", exams:["entrance"], workshops:false,
    description:"ЭЕШ-ийн бүх хичээлийн бүтэн mock шалгалт, дадлага хязгааргүй.",
    features:["Бүх 194 ЭЕШ mock: математик 55, физик 60, хими 18, биологи 21, англи 40", "Хязгааргүй өгөх, цаггүй дадлага", "AI туслах, тайлбартай үр дүн", "Хадгалсан явц, дахин өгөх боломж"] },
  { program:"sat_basic", title:"SAT Basic", shortTitle:"SAT Basic", ...BASIC, expertReviews:0, symbol:"x²", exams:["sat"], workshops:true,
    description:"Digital SAT-ийн бүх бүтэн mock, SAT workshop, цаггүй дадлага хязгааргүй.",
    features:["SAT-ийн бүх бүтэн mock", "Хязгааргүй өгөх, цаггүй дадлага", SAT_WORKSHOP_FEATURE, "AI туслах, тайлбартай үр дүн"] },
  { program:"sat_pro", title:"SAT Pro", shortTitle:"SAT Pro", ...PRO, expertReviews:0, symbol:"x²+", exams:["sat"], workshops:true, coaching:["sat"],
    description:"SAT Basic-ийн бүх боломж, нэмээд албан бус онооны таамаг, сул талын төлөвлөгөө, SAT сэдвийн дасгал.",
    features:["SAT-ийн бүх бүтэн mock", "Хязгааргүй өгөх, цаггүй дадлага", SAT_WORKSHOP_FEATURE, ...PRO_FEATURES, "SAT сэдвийн 10 асуултын дасгал", "AI туслах, тайлбартай үр дүн"] },
  { program:"ielts_basic", title:"IELTS Basic", shortTitle:"IELTS Basic", ...ESSAY_BASIC, symbol:"Aa", exams:["ielts"], workshops:true,
    description:"IELTS Academic-ийн бүх mock, IELTS workshop, сард 3 шинжээчийн эссэ үнэлгээ.",
    features:["IELTS Academic-ийн бүх mock", "Хязгааргүй өгөх, цаггүй дадлага", "IELTS workshop: сонсгол, уншлага, Writing & Speaking", "Шинжээчийн эссэ үнэлгээ: сард 3", "AI туслах, тайлбартай үр дүн"] },
  { program:"ielts_pro", title:"IELTS Pro", shortTitle:"IELTS Pro", ...ESSAY_PRO, symbol:"Aa+", exams:["ielts"], workshops:true, coaching:["ielts"],
    description:"IELTS Basic-ийн бүх боломж, нэмээд band-ийн таамаг, сул талын төлөвлөгөө, сард 6 эссэ үнэлгээ.",
    features:["IELTS Academic-ийн бүх mock", "Хязгааргүй өгөх, цаггүй дадлага", ...PRO_FEATURES, "IELTS workshop: сонсгол, уншлага, Writing & Speaking", "Шинжээчийн эссэ үнэлгээ: сард 6", "AI туслах, тайлбартай үр дүн"] },
  { program:"toefl_basic", title:"TOEFL Basic", shortTitle:"TOEFL Basic", ...ESSAY_BASIC, symbol:"iBT", exams:["toefl"], workshops:true,
    description:"TOEFL iBT-ийн бүх mock, TOEFL workshop, сард 3 шинжээчийн эссэ үнэлгээ.",
    features:["TOEFL iBT-ийн бүх mock", "Хязгааргүй өгөх, цаггүй дадлага", "TOEFL workshop: сонсгол, уншлага, ярих, бичих", "Шинжээчийн эссэ үнэлгээ: сард 3", "AI туслах, тайлбартай үр дүн"] },
  { program:"toefl_pro", title:"TOEFL Pro", shortTitle:"TOEFL Pro", ...ESSAY_PRO, symbol:"iBT+", exams:["toefl"], workshops:true, coaching:["toefl"],
    description:"TOEFL Basic-ийн бүх боломж, нэмээд онооны таамаг, сул талын төлөвлөгөө, сард 6 эссэ үнэлгээ.",
    features:["TOEFL iBT-ийн бүх mock", "Хязгааргүй өгөх, цаггүй дадлага", ...PRO_FEATURES, "TOEFL workshop: сонсгол, уншлага, ярих, бичих", "Шинжээчийн эссэ үнэлгээ: сард 6", "AI туслах, тайлбартай үр дүн"] },
  { program:"jlpt_basic", title:"JLPT", shortTitle:"JLPT", ...LIGHT, symbol:"あ", exams:["jlpt"], workshops:true,
    description:"JLPT N5, N4-ийн бүх mock, үг, ханзны сан, кана, унших workshop.",
    features:["JLPT N5, N4-ийн бүх mock", "Хязгааргүй өгөх, цаггүй дадлага", "N5, N4 үг, ханзны сан, хирагана, катакана", "Унших workshop", "AI туслах, тайлбартай үр дүн"] },
  { program:"hsk_basic", title:"HSK", shortTitle:"HSK", ...LIGHT, symbol:"汉", exams:["hsk"], workshops:true,
    description:"HSK 1, 2-ын бүх mock, үгсийн сан, pinyin, унших, бичих workshop.",
    features:["HSK 1, 2-ын бүх mock", "Хязгааргүй өгөх, цаггүй дадлага", "HSK 1, 2 үгсийн сан, pinyin", "Унших, бичих workshop", "AI туслах, тайлбартай үр дүн"] },
  { program:"topik_basic", title:"TOPIK", shortTitle:"TOPIK", ...BASIC, expertReviews:0, symbol:"한", exams:["topik"], workshops:true,
    description:"TOPIK Ⅰ, Ⅱ-ын бүх mock, үгсийн сан, хангыль, унших, бичих workshop.",
    features:["TOPIK Ⅰ, Ⅱ-ын бүх mock", "Хязгааргүй өгөх, цаггүй дадлага", "TOPIK Ⅰ, Ⅱ үгсийн сан, хангыль", "Унших, бичих workshop", "AI туслах, тайлбартай үр дүн"] },
] as const satisfies readonly PlanDefinition[];

/**
 * Plans that already cover everything a plan opens: it is not sold while one of them is active (409), since it would only
 * waste the student's money. An exam's Pro covers its Basic; the retired family Pro plans cover their exams' Basic until they end.
 */
export const PRO_OF: Partial<Record<SubscriptionProgram, readonly SubscriptionProgram[]>> = {
  sat_basic: ["sat_pro", "english_pro", "language"], ielts_basic: ["ielts_pro", "english_pro", "language"], toefl_basic: ["toefl_pro", "english_pro", "language"],
};

/** Retired: not sold or renewed; active subscriptions keep these rules until they end. */
export const legacyPlans = [
  { program:"english_basic", title:"Англи хэл Basic (хуучин багц)", shortTitle:"Англи хэл Basic", amountMnt:29900, quarterMnt:79900, tier:"basic", aiCredits:1200, vocabularyWords:1500, savedExams:5, readingPractices:5, expertReviews:2, symbol:"En", exams:ENGLISH_EXAMS, mockPicks:null, workshops:true,
    description:"Хуучин Англи хэл Basic багц: хугацаа дуустал SAT, IELTS, TOEFL-ийн бүх mock, workshop нээлттэй.", features:["SAT, IELTS, TOEFL-ийн бүх mock", "IELTS, TOEFL workshop"] },
  { program:"english_pro", title:"Англи хэл Pro (хуучин багц)", shortTitle:"Англи хэл Pro", amountMnt:49900, quarterMnt:133900, tier:"pro", aiCredits:3000, vocabularyWords:3000, savedExams:15, readingPractices:15, expertReviews:5, symbol:"En+", exams:ENGLISH_EXAMS, mockPicks:null, workshops:true, coaching:ENGLISH_EXAMS,
    description:"Хуучин Англи хэл Pro багц: хугацаа дуустал SAT, IELTS, TOEFL-ийн бүх mock, workshop, Pro боломжууд нээлттэй.", features:["SAT, IELTS, TOEFL-ийн бүх mock", "IELTS, TOEFL workshop", "Онооны таамаг, сул талын төлөвлөгөө"] },
  { program:"asian_basic", title:"Ази хэл Basic (хуучин багц)", shortTitle:"Ази хэл Basic", amountMnt:29900, quarterMnt:79900, tier:"basic", aiCredits:1200, vocabularyWords:1500, savedExams:5, readingPractices:5, expertReviews:0, symbol:"あ", exams:ASIAN_EXAMS, mockPicks:null, workshops:true,
    description:"Хуучин Ази хэл Basic багц: хугацаа дуустал JLPT, HSK, TOPIK-ийн бүх mock, workshop нээлттэй.", features:["JLPT, HSK, TOPIK-ийн бүх mock", "JLPT, HSK, TOPIK workshop"] },
  { program:"asian_pro", title:"Ази хэл Pro (хуучин багц)", shortTitle:"Ази хэл Pro", amountMnt:49900, quarterMnt:133900, tier:"pro", aiCredits:3000, vocabularyWords:3000, savedExams:15, readingPractices:15, expertReviews:0, symbol:"あ+", exams:ASIAN_EXAMS, mockPicks:null, workshops:true, coaching:ASIAN_EXAMS,
    description:"Хуучин Ази хэл Pro багц: хугацаа дуустал JLPT, HSK, TOPIK-ийн бүх mock, workshop, Pro боломжууд нээлттэй.", features:["JLPT, HSK, TOPIK-ийн бүх mock", "JLPT, HSK, TOPIK workshop", "Онооны таамаг, сул талын төлөвлөгөө"] },
  { program:"language_basic", title:"Гадаад хэл Basic (хуучин багц)", shortTitle:"Гадаад хэл Basic", amountMnt:29900, quarterMnt:79900, tier:"basic", aiCredits:1200, vocabularyWords:1500, savedExams:5, readingPractices:5, expertReviews:2, symbol:"Aa", exams:["sat","ielts","toefl","jlpt","hsk","topik"], mockPicks:null, workshops:true,
    description:"Хуучин Гадаад хэл Basic багц: хугацаа дуустал ЭЕШ-ээс бусад бүх mock, workshop нээлттэй.", features:["SAT, IELTS, TOEFL, JLPT, HSK, TOPIK-ийн бүх mock", "Бүх workshop"] },
  { program:"language", title:"Гадаад хэл Pro (хуучин багц)", shortTitle:"Гадаад хэл Pro", amountMnt:49900, quarterMnt:133900, tier:"pro", aiCredits:3000, vocabularyWords:3000, savedExams:15, readingPractices:15, expertReviews:5, symbol:"Aa+", exams:["sat","ielts","toefl","jlpt","hsk","topik"], mockPicks:null, workshops:true, coaching:["sat","ielts","toefl","jlpt","hsk","topik"],
    description:"Хуучин Гадаад хэл Pro багц: хугацаа дуустал ЭЕШ-ээс бусад бүх mock, workshop нээлттэй.", features:["SAT, IELTS, TOEFL, JLPT, HSK, TOPIK-ийн бүх mock", "Бүх workshop"] },
  { program:"ielts", title:"IELTS (хуучин багц)", shortTitle:"IELTS", amountMnt:60000, quarterMnt:180000, tier:"basic", aiCredits:3000, vocabularyWords:3000, savedExams:15, readingPractices:15, expertReviews:5, symbol:"Aa", exams:["ielts"], mockPicks:null, workshops:true,
    description:"Хуучин IELTS багц: хугацаа дуустал IELTS mock, workshop нээлттэй.", features:["12 бүтэн IELTS Academic mock", "4 Writing & Speaking workshop"] },
  { program:"sat", title:"SAT (хуучин багц)", shortTitle:"SAT", amountMnt:60000, quarterMnt:180000, tier:"basic", aiCredits:2000, vocabularyWords:3000, savedExams:15, readingPractices:15, expertReviews:0, symbol:"x²", exams:["sat"], mockPicks:null, workshops:false,
    description:"Хуучин SAT багц: хугацаа дуустал SAT mock нээлттэй.", features:["6 бүтэн Digital SAT mock"] },
] as const satisfies readonly PlanDefinition[];

/** Every plan a subscription row can name: on sale first, then retired. */
export const allPlans: readonly PlanDefinition[] = [...subscriptionPlans, ...legacyPlans];
export type SalePlan = (typeof subscriptionPlans)[number];

/** A plan on sale now (buy, renew, price, grant). Retired plans return undefined. */
export function findSubscriptionPlan(program:unknown) { return subscriptionPlans.find(plan=>plan.program===program); }
/** Any plan a stored subscription can name, retired ones included (access, credits, limits, titles). */
export function findAnyPlan(program:unknown): PlanDefinition | undefined { return allPlans.find(plan=>plan.program===program); }
/** Plans whose active subscription opens Pro coaching (the retired family Pro plans keep theirs until they end). */
export const COACHING_PROGRAMS: readonly string[] = allPlans.filter(plan=>plan.coaching?.length).map(plan=>plan.program);
/** The exams whose coaching a plan opens; none for a plan without coaching. */
export const coachingExams = (program: string): readonly CoachingExam[] => allPlans.find(plan=>plan.program===program)?.coaching ?? [];
/** The Pro plans on sale with coaching for one of these exams, for "take Pro" links; empty when none has a Pro yet. */
export const coachingPlansFor = (exams: readonly string[]) => (subscriptionPlans as readonly PlanDefinition[]).filter(plan => plan.coaching?.some(exam => exams.includes(exam)));
/** Whether a plan opens mocks of an exam programme (picked or not). */
export function planCovers(plan:Pick<PlanDefinition,"exams">, examProgram:string) { return (plan.exams as readonly string[]).includes(examProgram); }
/** The plans on sale for one exam, cheapest (Basic) first. */
export function examPlans(examProgram:string) { return subscriptionPlans.filter(plan=>planCovers(plan,examProgram)).sort((a,b)=>a.amountMnt-b.amountMnt); }
/** The cheapest plan on sale that opens an exam programme's mocks (its Basic), for "or take the plan" links. */
export function salePlanFor(examProgram:string) { return examPlans(examProgram)[0]; }
/** Where a student goes to use a plan: the programme page for ЭЕШ and the retired IELTS / SAT plans, else that exam's hub. */
export function planHomeHref(program:string) {
  if(program==="entrance"||program==="ielts"||program==="sat")return "/programs/"+program;
  const exams=findAnyPlan(program)?.exams??[];
  return exams.length===1 ? "/exams/"+exams[0] : "/exams";
}
/** Whether a plan opens the workshops of an exam: it has workshops and covers that exam's mocks. */
export function planWorkshopFor(plan:Pick<PlanDefinition,"exams"|"workshops">|undefined, exam:string) { return Boolean(plan?.workshops&&planCovers(plan,exam)); }
/** The plans on sale whose workshops include an exam, for "in the plan" notes on locked tiles. */
export function workshopPlansFor(exam:string) { return subscriptionPlans.filter(plan=>planWorkshopFor(plan,exam)); }

// ---------- Plan lengths (owner rule 2026-11-20): one billing month, or three for one price.
export const PLAN_TERMS = [1, 3] as const;
export type PlanTerm = (typeof PLAN_TERMS)[number];
export const isPlanTerm = (value: unknown): value is PlanTerm => value === 1 || value === 3;
/** The PlanPrice row of one plan length: the plan's program for a month (the rows admins already set), "<program>:3m" for three. */
export const priceKey = (program: string, months: PlanTerm) => months === 1 ? program : `${program}:${months}m`;
/** A PlanPrice key back to its plan on sale and length; undefined for a retired plan or anything else. */
export function parsePriceKey(key: unknown): { plan: SalePlan; months: PlanTerm } | undefined {
  if (typeof key !== "string" || key.length > 40) return undefined;
  const match = /^([a-z_]+?)(?::(\d+)m)?$/.exec(key);
  const plan = match ? findSubscriptionPlan(match[1]) : undefined;
  const months = match?.[2] === undefined ? 1 : Number(match[2]);
  return plan && isPlanTerm(months) && priceKey(plan.program, months) === key ? { plan, months } : undefined;
}
/** A plan length's code default: the monthly price, or the plan's three-month price. */
export const defaultTermPrice = (plan: Pick<PlanDefinition, "amountMnt" | "quarterMnt">, months: PlanTerm) => months === 1 ? plan.amountMnt : plan.quarterMnt;

/** Plan names for an upgrade hint: "A", "A эсвэл B", "A, B эсвэл C". */
export const orList = (items: readonly string[]) => items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} эсвэл ${items[items.length - 1]}`;
/** "1 сар" / "3 сар". */
export const termLabel = (months: PlanTerm) => `${months} сар`;

export function addCalendarMonth(value:Date) {
  if(!Number.isFinite(value.getTime()))throw new RangeError("Invalid date");
  // Billing calendar follows Ulaanbaatar (UTC+08), preserving local day/time.
  const offset=8*60*60*1000;const next=new Date(value.getTime()+offset);const day=next.getUTCDate();next.setUTCDate(1);next.setUTCMonth(next.getUTCMonth()+1);
  const last=new Date(Date.UTC(next.getUTCFullYear(),next.getUTCMonth()+1,0)).getUTCDate();next.setUTCDate(Math.min(day,last));return new Date(next.getTime()-offset);
}
/** `months` billing months after `value`, one calendar step at a time: the same steps the plan months and credits count. */
export function addCalendarMonths(value:Date, months:number) {
  let next=value;for(let step=0;step<months;step++)next=addCalendarMonth(next);return next;
}
/** A guard against a malformed subscription row; 20 years of months. */
const MAX_PLAN_MONTHS = 240;
/**
 * The plan month that contains `now` (epoch ms): the subscription's start stepped by billing months, the same steps
 * a renewal adds, so a renewed plan keeps its month boundaries. The month ends at the next step or when the plan
 * ends, whichever is first. Null outside the subscription.
 */
export function planMonth(startsAt:number, endsAt:number, now:number): { start:number; end:number } | null {
  if(![startsAt,endsAt,now].every(Number.isFinite)||now<startsAt||now>=endsAt)return null;
  let start=startsAt;
  for(let months=0;months<MAX_PLAN_MONTHS;months++){
    const next=addCalendarMonth(new Date(start)).getTime();
    if(next>now)return { start, end:Math.min(next,endsAt) };
    start=next;
  }
  return null;
}
// ---------- Season pass (owner request 2026-12-15: "next ЭЕШ exam is 2027 summer, make plan to 2027 summer"): the plan
// from payment until a fixed day, for one price. It is a third length of that plan, kept apart from `PLAN_TERMS` (whose
// lengths are counted in months): its own price row (`key`), its own open order, and `SubscriptionOrder.until` in place of
// a month count. `endsAt` is the end of July 2027 in Ulaanbaatar: after the summer exam, whose 2027 day is not announced.
// The pass is sold only while it costs less than the same time bought with the plan's one- and three-month prices
// (`seasonPriceOf` in prices.ts), so late in the season it leaves the pages by itself. Next year's pass is a new entry.
export type SeasonPass = { program: SubscriptionProgram; key: string; label: string; short: string; endsAt: string; amountMnt: number };
export const SEASON_PASSES: readonly SeasonPass[] = [
  { program:"entrance", key:"entrance:season", label:"2027 оны ЭЕШ дуустал", short:"2027 ЭЕШ", endsAt:"2027-07-31T23:59:59.999+08:00", amountMnt:89000 },
];
export const SEASON_TERM = "season";
/** What a student buys: one or three billing months, or the plan's season pass. */
export type OrderLength = PlanTerm | typeof SEASON_TERM;
export const isOrderLength = (value: unknown): value is OrderLength => value === SEASON_TERM || isPlanTerm(value);
export const seasonPassFor = (program: unknown) => SEASON_PASSES.find(pass => pass.program === program);
/** Billing months needed to reach `end` from `now`: the fewest calendar steps that land on or after it. */
export function monthsToReach(end: Date, now = new Date()) {
  let months = 0, at = now;
  while (at.getTime() < end.getTime() && months < MAX_PLAN_MONTHS) { at = addCalendarMonth(at); months++; }
  return months;
}
/** The least a student pays for `months` billing months with the one- and three-month prices. */
export function cheapestCover(months: number, monthMnt: number, quarterMnt: number) {
  let best = Infinity;
  for (let quarters = 0; quarters <= Math.ceil(months / 3); quarters++) best = Math.min(best, quarters * quarterMnt + Math.max(0, months - quarters * 3) * monthMnt);
  return best;
}
/**
 * A season pass priced now. Null when it has ended, or when the same time costs no more with the plan's one- and
 * three-month prices (`insteadMnt`): the pass is never sold at a loss to the student. `row` is its stored price row,
 * `monthMnt` / `quarterMnt` what the plan's one and three months are charged now.
 */
export type SeasonOffer = { key: string; label: string; short: string; endsAt: Date; amountMnt: number; regularMnt: number; onSale: boolean; saleEndsAt: Date | null; monthsLeft: number; insteadMnt: number };
export function seasonOffer(pass: SeasonPass, row: ({ amountMnt: number } & PlanSale) | null | undefined, monthMnt: number, quarterMnt: number, now = new Date()): SeasonOffer | null {
  const endsAt = new Date(pass.endsAt);
  if (endsAt.getTime() <= now.getTime()) return null;
  const regularMnt = row?.amountMnt ?? pass.amountMnt, amountMnt = chargedPrice(regularMnt, row, now);
  const insteadMnt = cheapestCover(monthsToReach(endsAt, now), monthMnt, quarterMnt);
  if (amountMnt >= insteadMnt) return null;
  // About how many months the pass lasts from now, for the "a month" figure beside its price.
  const monthsLeft = Math.max(1, (endsAt.getTime() - now.getTime()) / (30.44 * 86_400_000));
  return { key: pass.key, label: pass.label, short: pass.short, endsAt, amountMnt, regularMnt, onSale: amountMnt < regularMnt, saleEndsAt: amountMnt < regularMnt ? row?.saleEndsAt ?? null : null, monthsLeft, insteadMnt };
}

/** Every price an admin can set: each plan on sale at each length, then its season pass. */
export type PriceTarget = { plan: SalePlan; months: OrderLength; key: string; title: string; unit: string; defaultMnt: number };
export function priceTargets(): PriceTarget[] {
  return subscriptionPlans.flatMap(plan => {
    const terms: PriceTarget[] = PLAN_TERMS.map(months => ({ plan, months, key: priceKey(plan.program, months), title: months === 1 ? plan.title : `${plan.title} · ${termLabel(months)}`, unit: months === 1 ? "сар" : termLabel(months), defaultMnt: defaultTermPrice(plan, months) }));
    const pass = seasonPassFor(plan.program);
    return pass ? [...terms, { plan, months: SEASON_TERM, key: pass.key, title: `${plan.title} · ${pass.label}`, unit: pass.label, defaultMnt: pass.amountMnt }] : terms;
  });
}
/** A PlanPrice key back to what it prices; undefined for a retired plan or anything else. */
export const findPriceTarget = (key: unknown) => typeof key === "string" && key.length <= 40 ? priceTargets().find(target => target.key === key) : undefined;
export function formatBillingDate(value:string) {
  const parts=Object.fromEntries(new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Ulaanbaatar",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date(value)).map(part=>[part.type,part.value]));
  return `${parts.year}.${parts.month}.${parts.day} · ${parts.hour}:${parts.minute}`;
}
// Admin price edits stay in whole hundreds of tugrik within a sane monthly range.
export const PLAN_PRICE_LIMITS = { min: 1000, max: 1000000, step: 100 } as const;
export const PLAN_SALE_MIN = PLAN_PRICE_LIMITS.min;
export function validPlanPrice(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= PLAN_PRICE_LIMITS.min && value <= PLAN_PRICE_LIMITS.max && value % PLAN_PRICE_LIMITS.step === 0;
}

/** A stored sale on a plan price: the sale price and when it ends (null = until an admin removes it). */
export type PlanSale = { saleAmountMnt: number | null; saleEndsAt: Date | null };
/**
 * The price charged now: the sale price while a sale is set, cheaper than the regular price and not ended; otherwise
 * the regular price. The sale never raises a price, so a stale row cannot overcharge.
 */
export function chargedPrice(regularMnt: number, sale: PlanSale | null | undefined, now = new Date()) {
  if (!sale || sale.saleAmountMnt === null || sale.saleAmountMnt >= regularMnt) return regularMnt;
  if (sale.saleEndsAt && sale.saleEndsAt.getTime() <= now.getTime()) return regularMnt;
  return sale.saleAmountMnt;
}
/** A sale price an admin may set: whole hundreds, within the price limits and below the regular price. */
export function validSalePrice(value: unknown, regularMnt: number): value is number {
  return validPlanPrice(value) && value < regularMnt;
}
/** The end of a sale day (23:59:59.999 Ulaanbaatar) from a "YYYY-MM-DD" date; null for anything else or a past day. */
export function saleEndFromDate(value: unknown, now = new Date()): Date | null {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const end = new Date(`${value}T23:59:59.999+08:00`);
  return Number.isFinite(end.getTime()) && end.getTime() > now.getTime() ? end : null;
}
