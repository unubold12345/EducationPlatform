import { apiFailure, apiUser, privateJson } from "@/lib/api";
import { getDb } from "@/lib/db";
import { mockPilotPaymentsEnabled } from "@/lib/local-pilot";
import { pricedPlans, type PricedPlan } from "@/modules/subscriptions/prices";
import { findAnyPlan, planCovers, termLabel, type ExamKey, type PlanTerm } from "@/modules/subscriptions/plans";
import { examDefinitions } from "@/modules/exams/definitions";
import { entranceTotal } from "@/modules/exams/entrance/catalog";
import { jlptMocks } from "@/modules/exams/jlpt/catalog";
import { hskMocks } from "@/modules/exams/hsk/catalog";
import { toeflMocks } from "@/modules/exams/toefl/catalog";
import { topikMocks } from "@/modules/exams/topik/catalog";
import { freeMocksOf } from "@/modules/exams/free/catalog";
import type { ExamProgram } from "@/modules/exams/types";
import { MOCK_PRICE_LABEL, MOCK_PRICE_TERM, MOCK_PURCHASE_DAYS } from "@/modules/exams/pricing";
import { creditAllowances, creditSummary } from "@/modules/credits/service";
import { creditPacks } from "@/modules/credits/purchase";
import { DEFAULT_CREDIT_PACKS, defaultAllowances, formatCredits } from "@/modules/credits/pricing";
import { VOCABULARY_LIMITS } from "@/modules/vocabulary/contracts";
import { MY_EXAM_LIMITS } from "@/modules/my-exams/contracts";
import { READING_LIMITS } from "@/modules/reading-lab/contracts";
import { EXPERT_LIMITS } from "@/modules/writing-lab/expert";

const count = (program: string) => examDefinitions.filter(exam => exam.program === program).length;
/** The exam tabs of /workspace/plans, in the order of the exams hub. */
const EXAMS: { key: ExamKey; name: string; symbol: string; mocks: number; workshop: string }[] = [
  { key: "entrance", name: "ЭЕШ", symbol: "∑", mocks: entranceTotal, workshop: "—" },
  { key: "sat", name: "SAT", symbol: "x²", mocks: count("sat"), workshop: "—" },
  { key: "ielts", name: "IELTS", symbol: "Aa", mocks: count("ielts"), workshop: "Лаб, Writing & Speaking" },
  { key: "toefl", name: "TOEFL", symbol: "iBT", mocks: toeflMocks.length, workshop: "Сонсгол, уншлага, ярих, бичих" },
  { key: "jlpt", name: "JLPT", symbol: "あ", mocks: jlptMocks.length, workshop: "Үг, ханз, кана, унших" },
  { key: "hsk", name: "HSK", symbol: "汉", mocks: hskMocks.length, workshop: "Үг, pinyin, унших, бичих" },
  { key: "topik", name: "TOPIK", symbol: "한", mocks: topikMocks.length, workshop: "Үг, хангыль, унших, бичих" },
];
const words = (value: number) => value.toLocaleString("en-US");

// The mobile app's counterpart of /workspace/plans?exam=&term= (src/app/workspace/plans/page.tsx): the same loaders,
// fallbacks and lines the page builds, for every exam tab and both terms at once, so the app switches tabs without a
// request. Every price is the server's (pricedPlans: sale prices, terms); buying goes through the existing order
// routes, which price the order again. Dates are formatted here, as on the page.
export async function GET(request: Request) {
  try {
    const user = await apiUser(request);
    const query = new URL(request.url).searchParams;
    const [plans, allowances, packs] = await Promise.all([
      pricedPlans(), creditAllowances().catch(() => defaultAllowances()), creditPacks().catch(() => DEFAULT_CREDIT_PACKS.map(item => ({ ...item }))),
    ]);
    const now = new Date();
    const active = await getDb().subscription.findMany({ where: { userId: user.id, startsAt: { lte: now }, endsAt: { gt: now } }, orderBy: { endsAt: "asc" }, select: { program: true, endsAt: true } });
    const owned = new Map(active.map(item => [item.program, item]));
    const credits = await creditSummary(user.id, now).catch(() => null);
    const date = new Intl.DateTimeFormat("mn-MN", { timeZone: "Asia/Ulaanbaatar", dateStyle: "medium" });

    const months: PlanTerm = query.get("term") === "3" ? 3 : 1;
    const ownedExam = active.map(row => findAnyPlan(row.program)?.exams).find(exams => exams?.length === 1)?.[0];
    const exam = (EXAMS.find(item => item.key === query.get("exam")) ?? EXAMS.find(item => item.key === ownedExam) ?? EXAMS[0]).key;
    const opens = (key: ExamKey) => active.some(row => { const plan = findAnyPlan(row.program); return plan ? planCovers(plan, key) : false; });
    const freeExpert = EXPERT_LIMITS.freeReviews ? `${EXPERT_LIMITS.freeReviews} удаа` : "—";

    const exams = EXAMS.map(tab => {
      const tiers = plans.filter(plan => plan.exams.length === 1 && plan.exams[0] === tab.key).sort((a, b) => a.amountMnt - b.amountMnt);
      const saving = Math.max(0, ...tiers.map(plan => { const [month, quarter] = plan.terms; return Math.round((1 - quarter.amountMnt / (month.amountMnt * 3)) * 100); }));
      const free = freeMocksOf(tab.key as ExamProgram).length;
      const hasPro = tiers.some(plan => plan.coaching?.length);
      const comparison: { label: string; values: string[] }[] = [
        { label: "Үнэгүй хагас mock", values: [String(free), ...tiers.map(() => String(free))] },
        { label: "Бүтэн mock", values: [`${MOCK_PRICE_TERM} / mock`, ...tiers.map(() => `${tab.mocks} mock, хязгааргүй`)] },
        { label: "Цаггүй дадлага + AI туслах", values: ["Авсан, үнэгүй mock-д", ...tiers.map(plan => plan.mockPicks ? "Сонгосон mock-д" : "✓")] },
        { label: "Workshop", values: ["—", ...tiers.map(plan => plan.workshops ? tab.workshop : "—")] },
        ...(hasPro ? [{ label: "Онооны таамаг, сул талын төлөвлөгөө", values: ["—", ...tiers.map(plan => plan.coaching?.length ? "✓" : "—")] }] : []),
        { label: "AI кредит / сар", values: [formatCredits(allowances.free), ...tiers.map(plan => "+" + formatCredits(allowances[plan.program]))] },
        { label: "Үгсийн сан", values: [VOCABULARY_LIMITS.freeWords, ...tiers.map(plan => plan.vocabularyWords)].map(value => `${words(value)} үг`) },
        { label: "Файлаас шалгалт хадгалах", values: [MY_EXAM_LIMITS.freeExams, ...tiers.map(plan => plan.savedExams)].map(String) },
        { label: "Reading Lab дасгал хадгалах", values: [READING_LIMITS.freePractices, ...tiers.map(plan => plan.readingPractices)].map(String) },
        ...(tiers.some(plan => plan.expertReviews) ? [{ label: "Шинжээчийн эссэ үнэлгээ", values: [freeExpert, ...tiers.map(plan => plan.expertReviews ? `${plan.expertReviews} / сар` : freeExpert)] }] : []),
        { label: "Хадгалсан явц, үр дүн", values: ["✓", ...tiers.map(() => "✓")] },
      ];
      return {
        key: tab.key, name: tab.name, symbol: tab.symbol, mocks: tab.mocks, owned: opens(tab.key), saving,
        // The free programme screen a free account opens from this tab.
        hub: tab.key === "entrance" ? "eesh" : tab.key,
        free: [
          free ? `${tab.name}-ийн ${free} үнэгүй хагас mock` : `${tab.name}-д одоогоор үнэгүй mock байхгүй`,
          "Workspace: AI туслах, үгсийн сан, файлаас шалгалт",
          `Үгсийн санд ${words(VOCABULARY_LIMITS.freeWords)} үг, файлаас ${MY_EXAM_LIMITS.freeExams} шалгалт`,
          `Бүтэн mock-ийг нэг бүрчлэн ${MOCK_PRICE_LABEL}-өөр ${MOCK_PURCHASE_DAYS} хоногоор авна`,
        ],
        tiers: tiers.map(plan => tier(plan)),
        columns: ["Үнэгүй", ...tiers.map(plan => plan.shortTitle)],
        comparison,
      };
    });

    function tier(plan: PricedPlan) {
      const current = owned.get(plan.program);
      return {
        program: plan.program, title: plan.title, shortTitle: plan.shortTitle, symbol: plan.symbol, tier: plan.tier,
        badge: current ? "✓ Идэвхтэй" : plan.tier === "pro" ? "PRO" : `${EXAMS.find(item => plan.exams[0] === item.key)?.mocks ?? ""} MOCK · ХЯЗГААРГҮЙ`,
        credits: allowances[plan.program],
        features: [
          ...plan.features,
          ...(plan.vocabularyWords > VOCABULARY_LIMITS.freeWords || plan.savedExams > MY_EXAM_LIMITS.freeExams
            ? [`Үгсийн санд ${words(plan.vocabularyWords)} үг, файлаас ${plan.savedExams} шалгалт`] : []),
        ],
        until: current ? date.format(current.endsAt) : null,
        terms: plan.terms.map(term => ({
          months: term.months, label: termLabel(term.months), amountMnt: term.amountMnt, regularMnt: term.regularMnt, onSale: term.onSale,
          saleUntil: term.onSale && term.saleEndsAt ? date.format(term.saleEndsAt) : null,
          perMonth: Math.round(term.amountMnt / term.months / 100) * 100,
        })),
      };
    }

    return privateJson({
      exam, months, exams,
      freeCredits: allowances.free,
      credits: credits ? { normal: Math.max(0, credits.balance - credits.yellow), yellow: credits.yellow } : null,
      packs: packs.map(pack => ({ credits: pack.credits, amountMnt: pack.amountMnt })),
      mockPrice: { label: MOCK_PRICE_LABEL, days: MOCK_PURCHASE_DAYS },
      enabled: mockPilotPaymentsEnabled(),
    });
  } catch (error) { return apiFailure(error); }
}
