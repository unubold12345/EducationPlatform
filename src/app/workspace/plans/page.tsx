import type { Metadata } from "next";
import Link from "next/link";
import { getSession } from "@/lib/session";
import { getDb } from "@/lib/db";
import { pricedPlans, type PricedPlan } from "@/modules/subscriptions/prices";
import { findAnyPlan, planCovers, SEASON_TERM, termLabel, type ExamKey, type OrderLength } from "@/modules/subscriptions/plans";
import { examDefinitions } from "@/modules/exams/definitions";
import { entranceTotal } from "@/modules/exams/entrance/catalog";
import { jlptMocks } from "@/modules/exams/jlpt/catalog";
import { hskMocks } from "@/modules/exams/hsk/catalog";
import { toeflMocks } from "@/modules/exams/toefl/catalog";
import { topikMocks } from "@/modules/exams/topik/catalog";
import { freeMocksOf } from "@/modules/exams/free/catalog";
import type { ExamProgram } from "@/modules/exams/types";
import { MOCK_PRICE_LABEL, MOCK_PRICE_TERM, MOCK_PURCHASE_DAYS } from "@/modules/exams/pricing";
import { mockPilotPaymentsEnabled } from "@/lib/local-pilot";
import { creditAllowances, creditSummary } from "@/modules/credits/service";
import { creditPacks } from "@/modules/credits/purchase";
import { CreditTopUp } from "@/modules/credits/purchase-client";
import { DEFAULT_CREDIT_PACKS, defaultAllowances, formatCredits } from "@/modules/credits/pricing";
import { VOCABULARY_LIMITS } from "@/modules/vocabulary/contracts";
import { MY_EXAM_LIMITS } from "@/modules/my-exams/contracts";
import { READING_LIMITS } from "@/modules/reading-lab/contracts";
import { EXPERT_LIMITS } from "@/modules/writing-lab/expert";
import "./plans.css";

export const metadata: Metadata = { title: "Багцууд" };

const count = (program: string) => examDefinitions.filter(exam => exam.program === program).length;
/** The exam tabs (owner rule 2026-11-20: every exam has its own plan), in the order of the exams hub. */
const EXAMS: { key: ExamKey; name: string; symbol: string; mocks: number; workshop: string }[] = [
  { key: "entrance", name: "ЭЕШ", symbol: "∑", mocks: entranceTotal, workshop: "—" },
  { key: "sat", name: "SAT", symbol: "x²", mocks: count("sat"), workshop: "—" },
  { key: "ielts", name: "IELTS", symbol: "Aa", mocks: count("ielts"), workshop: "Лаб, Writing & Speaking" },
  { key: "toefl", name: "TOEFL", symbol: "iBT", mocks: toeflMocks.length, workshop: "Сонсгол, уншлага, ярих, бичих" },
  { key: "jlpt", name: "JLPT", symbol: "あ", mocks: jlptMocks.length, workshop: "Үг, ханз, кана, унших" },
  { key: "hsk", name: "HSK", symbol: "汉", mocks: hskMocks.length, workshop: "Үг, pinyin, унших, бичих" },
  { key: "topik", name: "TOPIK", symbol: "한", mocks: topikMocks.length, workshop: "Үг, хангыль, унших, бичих" },
];
const findTab = (value: unknown) => EXAMS.find(exam => exam.key === value);

const money = (value: number) => "₮" + value.toLocaleString("en-US");
const words = (value: number) => value.toLocaleString("en-US");

// /workspace/plans?exam=<exam>&term=3 (owner pick 2026-11-20, "pick exam, then tier"): exam tabs, a 1 / 3 month switch (with
// a third choice, ?term=season, on an exam whose plan sells a season pass now: ЭЕШ until the summer 2027 exam), then
// the free account beside that exam's Basic and Pro, and that exam's comparison. Guests can compare plans too; every price,
// order and access decision is made again on the server.
export default async function PlansPage({ searchParams }: { searchParams: Promise<{ exam?: string; term?: string }> }) {
  // Credit amounts and the pack are admin-editable; a database without those tables falls back to the code defaults.
  const [session, plans, allowances, packs, query] = await Promise.all([getSession(), pricedPlans(), creditAllowances().catch(() => defaultAllowances()), creditPacks().catch(() => DEFAULT_CREDIT_PACKS.map(item => ({ ...item }))), searchParams]);
  const now = new Date();
  const active = session ? await getDb().subscription.findMany({ where: { userId: session.user.id, startsAt: { lte: now }, endsAt: { gt: now } }, orderBy: { endsAt: "asc" }, select: { program: true, endsAt: true } }) : [];
  const owned = new Map(active.map(item => [item.program, item]));
  // The credit tables may be missing on a database that has not run the latest migration; the page still renders.
  const credits = session ? await creditSummary(session.user.id, now).catch(() => null) : null;
  const date = new Intl.DateTimeFormat("mn-MN", { timeZone: "Asia/Ulaanbaatar", dateStyle: "medium" });

  // The asked exam, else the exam of the student's first active plan, else ЭЕШ.
  const ownedExam = active.map(row => findAnyPlan(row.program)?.exams).find(exams => exams?.length === 1)?.[0];
  const exam = findTab(query.exam) ?? findTab(ownedExam) ?? EXAMS[0];
  const href = (key: string, length: OrderLength) => `/workspace/plans?exam=${key}${length === 1 ? "" : "&term=" + length}`;
  const opens = (key: ExamKey) => active.some(row => { const plan = findAnyPlan(row.program); return plan ? planCovers(plan, key) : false; });
  const tiers = plans.filter(plan => plan.exams.length === 1 && plan.exams[0] === exam.key).sort((a, b) => a.amountMnt - b.amountMnt);
  // The season pass of this exam's plans, when one is sold now and adds time (not to a plan that already runs to its last
  // day: the server refuses that order); on another exam ?term=season shows one month.
  const passOf = (plan: PricedPlan) => plan.season && !((owned.get(plan.program)?.endsAt.getTime() ?? 0) >= plan.season.endsAt.getTime()) ? plan.season : null;
  const pass = tiers.map(passOf).find(Boolean) ?? null;
  const months: OrderLength = query.term === "3" ? 3 : query.term === SEASON_TERM && pass ? SEASON_TERM : 1;
  const lengths: OrderLength[] = pass ? [1, 3, SEASON_TERM] : [1, 3];
  const lengthName = (length: OrderLength, short = false) => length === SEASON_TERM ? (short ? pass!.short : pass!.label) : termLabel(length);
  // The three-month saving shown on the switch: the largest among this exam's plans.
  const saving = Math.max(0, ...tiers.map(plan => { const [month, quarter] = plan.terms; return Math.round((1 - quarter.amountMnt / (month.amountMnt * 3)) * 100); }));

  const free = freeMocksOf(exam.key as ExamProgram).length;
  const freeFeatures = [
    free ? `${exam.name}-ийн ${free} үнэгүй хагас mock` : `${exam.name}-д одоогоор үнэгүй mock байхгүй`,
    "Workspace: AI туслах, үгсийн сан, файлаас шалгалт",
    `Үгсийн санд ${words(VOCABULARY_LIMITS.freeWords)} үг, файлаас ${MY_EXAM_LIMITS.freeExams} шалгалт`,
    `Бүтэн mock-ийг нэг бүрчлэн ${MOCK_PRICE_LABEL}-өөр ${MOCK_PURCHASE_DAYS} хоногоор авна`,
  ];
  // What a card shows for the chosen length: a plan length, or the plan's season pass (one month where it has none).
  const termOf = (plan: PricedPlan) => { const season = months === SEASON_TERM ? passOf(plan) : null; return season ? { ...season, months: SEASON_TERM as OrderLength } : plan.terms.find(item => item.months === months) ?? plan.terms[0]; };
  const freeExpert = EXPERT_LIMITS.freeReviews ? `${EXPERT_LIMITS.freeReviews} удаа` : "—";
  const hasPro = tiers.some(plan => plan.coaching?.length);
  const comparison: { label: string; values: string[] }[] = [
    { label: "Үнэгүй хагас mock", values: [String(free), ...tiers.map(() => String(free))] },
    { label: "Бүтэн mock", values: [`${MOCK_PRICE_TERM} / mock`, ...tiers.map(() => `${exam.mocks} mock, хязгааргүй`)] },
    { label: "Цаггүй дадлага + AI туслах", values: ["Авсан, үнэгүй mock-д", ...tiers.map(plan => plan.mockPicks ? "Сонгосон mock-д" : "✓")] },
    { label: "Workshop", values: ["—", ...tiers.map(plan => plan.workshops ? exam.workshop : "—")] },
    ...(hasPro ? [{ label: "Онооны таамаг, сул талын төлөвлөгөө", values: ["—", ...tiers.map(plan => plan.coaching?.length ? "✓" : "—")] }] : []),
    { label: "AI кредит / сар", values: [formatCredits(allowances.free), ...tiers.map(plan => "+" + formatCredits(allowances[plan.program]))] },
    { label: "Үгсийн сан", values: [VOCABULARY_LIMITS.freeWords, ...tiers.map(plan => plan.vocabularyWords)].map(value => `${words(value)} үг`) },
    { label: "Файлаас шалгалт хадгалах", values: [MY_EXAM_LIMITS.freeExams, ...tiers.map(plan => plan.savedExams)].map(String) },
    { label: "Reading Lab дасгал хадгалах", values: [READING_LIMITS.freePractices, ...tiers.map(plan => plan.readingPractices)].map(String) },
    ...(tiers.some(plan => plan.expertReviews) ? [{ label: "Шинжээчийн эссэ үнэлгээ", values: [freeExpert, ...tiers.map(plan => plan.expertReviews ? `${plan.expertReviews} / сар` : freeExpert)] }] : []),
    { label: "Хадгалсан явц, үр дүн", values: ["✓", ...tiers.map(() => "✓")] },
  ];
  const normal = credits ? Math.max(0, credits.balance - credits.yellow) : 0;
  return <div className="container page-space pricing-page">
    <h1 className="sr-only">Багцууд</h1>

    <div className="pricing-bar">
      <nav className="pricing-exams" id="pricing-exams" aria-label="Шалгалт">
        {EXAMS.map(item => <Link key={item.key} href={href(item.key, months)} scroll={false} aria-current={item.key === exam.key ? "page" : undefined} data-owned={opens(item.key) ? "" : undefined} data-exam={item.key}>
          <span className="pricing-exam-symbol" aria-hidden="true">{item.symbol}</span>
          <span className="pricing-exam-name">{item.name}</span>
          {opens(item.key) ? <span className="sr-only"> (идэвхтэй)</span> : null}
        </Link>)}
      </nav>
      <nav className="pricing-length" aria-label="Хугацаа" data-count={lengths.length}>
        {lengths.map(length => <Link key={length} href={href(exam.key, length)} scroll={false} aria-current={length === months ? "page" : undefined} data-term={length}>
          {lengthName(length, true)}{length === 3 && saving > 0 ? <small>−{saving}%</small> : null}
        </Link>)}
      </nav>
    </div>

    <section className="pricing-plans" id="plans" aria-labelledby="pricing-plans-heading">
      <h2 className="sr-only" id="pricing-plans-heading">{exam.name}: үнэгүй ба багцууд</h2>
      <div className="pricing-grid" data-count={tiers.length + 1}>
        {/* The free account is not a purchase: every verified account has it, with or without a plan. */}
        <article className="pricing-card" data-program="free" data-active={session ? "" : undefined}>
          <header className="pricing-card-top">
            <span className="pricing-symbol" aria-hidden="true">✦</span>
            <span className={session ? "status access-unlocked" : "status"}>{session ? "✓ Идэвхтэй" : "БҮРТГЭЛТЭЙ БҮХ ХҮНД"}</span>
          </header>
          <h3>Үнэгүй</h3>
          <div className="pricing-price"><strong>₮0</strong><span>/ сар</span></div>
          <p className="pricing-credits"><Bolt /><strong>{formatCredits(allowances.free)}</strong> AI кредит / сар</p>
          <ul className="pricing-features">{freeFeatures.map(feature => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}</ul>
          <div className="pricing-card-foot">
            <Link className="button secondary" href={session ? "/exams/" + (exam.key === "entrance" ? "eesh" : exam.key) : "/register"}>{session ? "Үнэгүй mock үзэх" : "Үнэгүй бүртгүүлэх"} <span aria-hidden="true">→</span></Link>
          </div>
        </article>
        {tiers.map(plan => {
          const current = owned.get(plan.program), term = termOf(plan);
          const season = term.months === SEASON_TERM ? passOf(plan) : null;
          const perMonth = Math.round(term.amountMnt / (season ? season.monthsLeft : Number(term.months)) / 100) * 100;
          return <article key={plan.program} className="pricing-card" data-program={plan.program} data-tier={plan.tier} data-featured={plan.tier === "pro" ? "" : undefined} data-active={current ? "" : undefined}>
            <header className="pricing-card-top">
              <span className="pricing-symbol" aria-hidden="true">{plan.symbol}</span>
              <span className={current ? "status access-unlocked" : "status"}>{current ? "✓ Идэвхтэй" : plan.tier === "pro" ? "PRO" : `${exam.mocks} MOCK · ХЯЗГААРГҮЙ`}</span>
            </header>
            <h3>{plan.title}</h3>
            <div className="pricing-price" data-sale={term.onSale ? "" : undefined}>
              {term.onSale ? <s aria-label="Энгийн үнэ">{money(term.regularMnt)}</s> : null}
              <strong>{money(term.amountMnt)}</strong><span>/ {term.months === 1 ? "сар" : lengthName(term.months)}</span>
              {season ? <p className="pricing-term-note">{date.format(season.endsAt)} хүртэл · сард ойролцоогоор {money(perMonth)}</p> : term.months !== 1 ? <p className="pricing-term-note">Сард {money(perMonth)}</p> : null}
              {term.onSale ? <p className="pricing-sale-note">Хямдарсан үнэ{term.saleEndsAt ? ` · ${date.format(term.saleEndsAt)} хүртэл` : ""}</p> : null}
            </div>
            <p className="pricing-credits"><Bolt /><strong>{formatCredits(allowances[plan.program])}</strong> AI кредит / сар</p>
            <ul className="pricing-features">
              {plan.features.map(feature => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}
              {plan.vocabularyWords > VOCABULARY_LIMITS.freeWords || plan.savedExams > MY_EXAM_LIMITS.freeExams
                ? <li><span aria-hidden="true">✓</span>Үгсийн санд {words(plan.vocabularyWords)} үг, файлаас {plan.savedExams} шалгалт</li> : null}
            </ul>
            <div className="pricing-card-foot">
              {current ? <p className="pricing-expiry">{date.format(current.endsAt)} хүртэл</p> : null}
              <Link className="button" href={"/subscribe/" + plan.program + (term.months === 1 ? "" : "?term=" + term.months)}>{current ? (season ? `${date.format(season.endsAt)} хүртэл сунгах` : `${lengthName(term.months)} сунгах`) : "Багц сонгох"} <span aria-hidden="true">→</span></Link>
            </div>
          </article>;
        })}
      </div>
    </section>

    <section className="pricing-compare" aria-labelledby="pricing-compare-heading">
      <div className="pricing-section-head"><h2 id="pricing-compare-heading">{exam.name}: харьцуулалт</h2></div>
      <div className="pricing-table-wrap">
        <table className="pricing-table" data-count={tiers.length + 1}>
          <caption className="sr-only">Үнэгүй бүртгэл болон {exam.name}-ийн багцуудын харьцуулалт</caption>
          <thead><tr><th scope="col">Багц</th><th scope="col">Үнэгүй</th>{tiers.map(plan => <th scope="col" key={plan.program}>{plan.shortTitle}</th>)}</tr></thead>
          <tbody>{comparison.map(row => <tr key={row.label}><th scope="row">{row.label}</th>{row.values.map((value, index) => <td key={index} data-out={value === "—" ? "" : undefined}>{value === "✓" ? <span className="pricing-check" aria-label="Багтсан">✓</span> : value}</td>)}</tr>)}</tbody>
          <tfoot><tr><th scope="row">Үнэ / {months === 1 ? "сар" : lengthName(months)}</th><td><strong>₮0</strong></td>{tiers.map(plan => { const term = termOf(plan); return <td key={plan.program}>{term.onSale ? <s className="plan-was">{money(term.regularMnt)}</s> : null} <strong>{money(term.amountMnt)}</strong></td>; })}</tr></tfoot>
        </table>
      </div>
    </section>

    {/* The rail's credit meter links here (#credits). Purchased credits are "yellow" credits (owner rule 2026-11-13):
        shown apart from the month's and plan's credits, never lapsing, spent on AI after those, and the only credits
        that buy permanent vocabulary space. */}
    <section className="pricing-single pricing-topup pricing-yellow" id="credits" aria-labelledby="pricing-topup-heading">
      <div>
        <h2 id="pricing-topup-heading"><span className="pricing-yellow-dot" aria-hidden="true" />Кредит</h2>
        {credits ? <p className="pricing-topup-balance"><Bolt />AI кредит <strong>{formatCredits(normal)}</strong><span className="pricing-yellow-balance"><span className="pricing-yellow-dot" aria-hidden="true" />Кредит <strong>{formatCredits(credits.yellow)}</strong></span></p> : null}
      </div>
      <CreditTopUp packs={packs} signedIn={Boolean(session)} enabled={mockPilotPaymentsEnabled()} />
    </section>

    <section className="pricing-single" aria-labelledby="pricing-single-heading">
      <div>
        <h2 id="pricing-single-heading">Нэг шалгалт</h2>
      </div>
      <div className="pricing-single-price"><strong>{MOCK_PRICE_LABEL}</strong><span>/ нэг mock · {MOCK_PURCHASE_DAYS} хоног</span></div>
      <Link className="button secondary" href="/exams">Шалгалт сонгох <span aria-hidden="true">→</span></Link>
    </section>
  </div>;
}

function Bolt() {
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M13 3.5 5.5 13.5H12l-1 7 7.5-10H12Z" /></svg>;
}
