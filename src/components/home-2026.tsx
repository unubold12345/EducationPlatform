import Link from "next/link";
import type { CSSProperties } from "react";
import { pricedPlans } from "@/modules/subscriptions/prices";
import { FREE_MONTHLY_CREDITS } from "@/modules/credits/pricing";
import { speakingLabEnabled, writingLabEnabled, listeningLabEnabled, readingLabEnabled } from "@/lib/local-pilot";
import { HANDBOOK } from "@/modules/english-grammar/handbook";
import { readingSamples } from "@/modules/reading-lab/samples";
import { HomeTry, type TryExam } from "@/components/home-try";
import { HomeExplorer, type ExplorerExam } from "@/components/home-2026-explorer";
import { clock, freeMockTotal, homeExams, totalMocks } from "@/components/home-data";
import { entranceMocks } from "@/modules/exams/entrance/catalog";

// Homepage since 2026-12-10 (owner: "change the main website homepage completely, it can be completely different", after
// "very modern darker themed … only reference websites"). Built from what linear.app, raycast.com, vercel.com, cursor.com
// and partiful.com showed that day: the seven exam names as one all-caps headline (Partiful), each with its mock count in
// Geist Mono (Vercel), rising in word by word and dimming the others on hover (Linear); numbered sections (Linear); an
// exam explorer switched with 1-7 keycaps (Raycast). Facts only, no motivation text (owner 2026-11-26); no closing call to
// action, Lexlab card or plan-limits table (removed 2026-12-04 and 2026-11-27). The previous page is home-sheet.tsx:
// artifacts/design-backups/design-backup-2026-12-10-dark-2026/restore.ps1 puts it back.
type Plans = Awaited<ReturnType<typeof pricedPlans>>;
const mnt = (value: number) => "₮" + value.toLocaleString("en-US");
const eeshYears = entranceMocks.map(mock => mock.year);
const EESH_YEARS = `${Math.min(...eeshYears)}–${Math.max(...eeshYears)}`;

export async function HomeNext() {
  const plans = await pricedPlans();
  const planFor = (program: string, tier: "basic" | "pro") => {
    const plan = plans.find(item => item.tier === tier && (item.exams as readonly string[]).includes(program));
    return plan ? { program: plan.program, title: plan.title, price: mnt(plan.amountMnt), regular: plan.onSale ? mnt(plan.regularMnt) : undefined } : undefined;
  };
  const exams: ExplorerExam[] = homeExams.map(exam => ({
    program: exam.program, href: exam.href, name: exam.name, symbol: exam.symbol, who: exam.who, mocks: exam.mocks, free: exam.free,
    levels: exam.levels.map(level => ({ name: level.name, stage: level.stage, time: clock(level.minutes), detail: level.detail, parts: level.parts.map(part => ({ label: part.full ?? part.label, minutes: part.minutes, kind: part.kind })) })),
    basic: planFor(exam.program, "basic"), pro: planFor(exam.program, "pro"),
  }));
  const tryExams: TryExam[] = homeExams.map(exam => {
    const first = exam.levels[0];
    return { slug: exam.slug, name: exam.name, href: exam.href, free: exam.free, full: `Бүтэн ${exam.levels.length > 1 ? first.name : exam.name}: ${clock(first.minutes)}` };
  });

  return <div className="hx">
    <section className="hx-hero container" aria-labelledby="hx-title">
      <a className="hx-badge" href="#programs"><i aria-hidden="true" />{totalMocks} бүтэн mock, {homeExams.length} шалгалт<span aria-hidden="true">→</span></a>
      <h1 id="hx-title" className="hx-names">
        <span className="sr-only">Mock шалгалт: </span>
        {homeExams.map((exam, index) => <Link key={exam.slug} href={exam.href} style={{ "--i": index } as CSSProperties}>{exam.name}<sup><span className="sr-only">, </span>{exam.mocks}<span className="sr-only"> mock{index < homeExams.length - 1 ? "; " : ""}</span></sup></Link>)}
      </h1>
      <div className="hx-hero-foot">
        <p className="hx-lead">Жинхэнэ шалгалтын дараалал, хугацаагаар; цагтай эсвэл цаггүй дадлагаар. Асуулт бүр тайлбартай. IELTS, TOEFL-ийн Writing, Speaking-ийг AI үнэлнэ.</p>
        <div className="hx-actions">
          <Link className="button" href="/workspace">Бэлтгэлээ эхлэх</Link>
          <a className="button secondary" href="#try">Нэг асуулт бодох</a>
        </div>
      </div>
      <ul className="hx-meta" aria-label="Үнэгүй бүртгэлд">
        <li><strong>{freeMockTotal}</strong>үнэгүй хагас mock</li>
        <li><strong>{FREE_MONTHLY_CREDITS}</strong>AI кредит сар бүр</li>
        <li><strong>{entranceMocks.length}</strong>ЭЕШ тест, {EESH_YEARS}</li>
      </ul>
    </section>

    <section className="hx-section container" id="programs" aria-labelledby="hx-programs-title">
      <header className="hx-head">
        <p className="hx-index"><span>01</span>Шалгалт</p>
        <h2 id="hx-programs-title">Шалгалт бүрийн бүтэц</h2>
        <p>Хэсэг бүрийн хугацаа, дараалал жинхэнэ шалгалтынхтай ижил. Mock бүрийг цагтай эсвэл цаггүй дадлагаар өгнө.</p>
      </header>
      <HomeExplorer exams={exams} />
    </section>

    <section className="hx-section hx-try-section container" id="try" aria-labelledby="home-try-title">
      <p className="hx-index"><span>02</span>Дадлага</p>
      <HomeTry exams={tryExams} />
    </section>

    <HomeWorkspace />
    <HomePrices exams={exams} />
    <HomeFaq />
  </div>;
}

const tools = [
  { mark: "✳", title: "AI туслах", text: "Бодлого, эссэ, үгээ асууна; зургаар ч болно. Цагтай шалгалтын үеэр хаалттай." },
  { mark: "Aa", title: "Үгсийн сан", text: "Файлаас үг ялгаж, Leitner давталт, quiz-ээр цээжилнэ." },
  { mark: "▤", title: "Файлаас шалгалт", text: "PDF, Word эсвэл хуудасны зургаас 5–40 асуулттай шалгалт." },
  { mark: "↗", title: "Миний үр дүн", text: "Mock бүрийн оноо, сул чадвар, асуулт бүрийн тайлбар. Pro-д онооны таамаг, сарын ахицын тайлан." },
];

function HomeWorkspace() {
  const labs = [
    { enabled: speakingLabEnabled(), title: "Speaking Lab", text: "AI хамтрагчтай дуугаар ярилцана: IELTS-ийн 3 хэсэг, TOEFL-ийн Interview", href: "/labs/ielts-speaking" },
    { enabled: writingLabEnabled(), title: "Essay Studio", text: "IELTS, TOEFL-ийн эссэ, захидал; AI засвар, үнэлгээ", href: "/labs/ielts-writing" },
    { enabled: listeningLabEnabled(), title: "Listening Lab", text: "IELTS-ийн 10 бүрэн тест, mock-уудын сонсгол, тексттэй харьцуулна", href: "/labs/ielts-listening" },
    { enabled: readingLabEnabled(), title: "Reading Lab", text: `${readingSamples.length} текст, 7 төрлийн асуулт, өөрийн материалаас дасгал`, href: "/labs/ielts-reading" },
    { enabled: true, title: "SAT Workshop", text: "Reading & Writing, Math лаб, дүрэм, Desmos, онооны төлөвлөгөө", href: "/workspace/workshop?exam=sat" },
    { enabled: true, title: "Англи хэлний дүрэм", text: `A1–C1 хүртэл ${HANDBOOK.length} сэдэв, mock-уудын асуултаар давтана`, href: "/labs/grammar" },
    { enabled: true, title: "ЭЕШ Workshop", text: "Таван хичээл: сэдвийн оноо, 2027 оны таамаг, II хэсэг, томьёоны хуудас", href: "/workspace/workshop?exam=eesh" },
    { enabled: true, title: "Ази хэлний Workshop", text: "JLPT, HSK, TOPIK: кана, pinyin, хангыль, үгс ба ханз, унших, сонсох", href: "/workspace/workshop?exam=jlpt" },
  ].filter(lab => lab.enabled);
  return <section className="hx-section container" id="workspace" aria-labelledby="hx-workspace-title">
    <header className="hx-head">
      <p className="hx-index"><span>03</span>Workspace</p>
      <h2 id="hx-workspace-title">Бүх хэрэгсэл нэг цонхонд</h2>
      <p>Нэвтэрсний дараа mock, AI туслах, үгсийн сан, үр дүн чинь нэг дор.</p>
    </header>
    <ul className="hx-tools">{tools.map(tool => <li key={tool.title}><kbd aria-hidden="true">{tool.mark}</kbd><h3>{tool.title}</h3><p>{tool.text}</p></li>)}</ul>
    <h3 className="hx-sub" id="workshop">Workshop</h3>
    <ul className="hx-labs">{labs.map(lab => <li key={lab.href}><Link href={lab.href} prefetch={false}><strong>{lab.title}</strong><span>{lab.text}</span><i aria-hidden="true">→</i></Link></li>)}</ul>
  </section>;
}

function HomePrices({ exams }: { exams: ExplorerExam[] }) {
  return <section className="hx-section container" id="plans" aria-labelledby="hx-plans-title">
    <header className="hx-head">
      <p className="hx-index"><span>04</span>Багц</p>
      <h2 id="hx-plans-title">Шалгалт бүр өөрийн багцтай</h2>
      <p>Тухайн шалгалтын бүх mock, Workshop хязгааргүй; 1 эсвэл 3 сараар. Pro-д онооны таамаг, сарын ахицын тайлан, AI кредит илүү.</p>
    </header>
    <div className="hx-prices" role="table" aria-label="Сарын үнэ">
      <div className="hx-price-row hx-price-head" role="row"><span role="columnheader">Шалгалт</span><span role="columnheader">Basic</span><span role="columnheader">Pro</span></div>
      {exams.map(exam => <div className="hx-price-row" role="row" key={exam.program}>
        <span role="rowheader"><kbd aria-hidden="true">{exam.symbol}</kbd><strong>{exam.name}</strong></span>
        {[exam.basic, exam.pro].map((plan, index) => <span role="cell" key={index}>{plan
          ? <Link href={"/subscribe/" + plan.program}>{plan.regular ? <s aria-label="Энгийн үнэ">{plan.regular}</s> : null}<strong>{plan.price}</strong><small>/ сар</small><span className="sr-only">: {plan.title}</span></Link>
          : <span className="hx-price-none" aria-label="Pro багцгүй">—</span>}</span>)}
      </div>)}
    </div>
  </section>;
}

const questions = [
  ["Шалгалт ба дадлага ямар ялгаатай вэ?", "Шалгалт хэсэг бүрийн хугацаатай. Дадлагад цаггүй ажиллаж, хариулсныхаа дараа тайлбарыг үзэж болно. Хоёр горимд ижил mock-ийн эрх үйлчилнэ."],
  ["Үнэгүй бүртгэлд юу багтах вэ?", `SAT, IELTS, ЭЕШ (хичээл бүрт), JLPT N5, N4, HSK 1-ийн ${freeMockTotal} хагас mock, сар бүр ${FREE_MONTHLY_CREDITS} AI кредит, үгсийн сан, файлаас шалгалт. TOEFL, TOPIK-д одоогоор үнэгүй mock байхгүй.`],
  ["Сарын багц юуг нээх вэ?", "Шалгалт бүр өөрийн багцтай: ЭЕШ, SAT, IELTS, TOEFL, JLPT, HSK, TOPIK. Багц тухайн шалгалтын бүх mock, түүний workshop-ийг хязгааргүй нээнэ; 1 эсвэл 3 сараар авна. SAT, IELTS, TOEFL-д Pro багц бий: онооны таамаг, сарын ахицын тайлан, сул талын төлөвлөгөө (SAT-д сул чадварын дасгал), AI кредит, үгсийн сан, файлаас шалгалтын багтаамж илүү. Нэг mock-ийг тусад нь авбал 7 хоногийн турш нээлттэй."],
  ["Оноо маань албан ёсны оноотой ижил үү?", "Үгүй. Mock зөв хариултын тоо, хэсэг бүрийн оноог харуулна; SAT scaled score, албан band тооцохгүй. IELTS, TOEFL-ийн Writing, Speaking-ийг AI шалгалтын дараа үнэлдэг бөгөөд энэ нь дадлагын тооцоо."],
  ["AI туслахыг үнэгүй ашиглаж болох уу?", "Баталгаажсан бүртгэл бүр сар бүр 100 AI кредит авна. Сарын багц нэмэлт кредиттэй. Кредитийг тусад нь авч болно: хугацаагүй, AI-д зарцуулагдаж, үгсийн сангийн байнгын багтаамж авна. Хугацаатай шалгалтын үеэр AI хаалттай."],
  ["Хуудсаа хаавал цаг зогсох уу?", "Үгүй. Хугацаатай mock-ийн цаг үргэлжилнэ. Хадгалсан хариугаа үргэлжлүүлж болно; хугацаа дууссан хэсгийг өөрчлөхгүй."],
  ["Багц дуусвал үр дүнгээ үзэж болох уу?", "Болно. Багцтай үед эхэлсэн шалгалтаа үргэлжлүүлж, өмнөх үр дүнгээ үзнэ. Шинээр эхлэхэд хүчинтэй багц эсвэл тухайн mock-ийн эрх хэрэгтэй."],
];

function HomeFaq() {
  return <section className="hx-section hx-faq container" id="questions" aria-labelledby="hx-questions-title">
    <header className="hx-head">
      <p className="hx-index"><span>05</span>Асуулт</p>
      <h2 id="hx-questions-title">Түгээмэл асуулт</h2>
    </header>
    <div className="hx-faq-list">{questions.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
  </section>;
}
