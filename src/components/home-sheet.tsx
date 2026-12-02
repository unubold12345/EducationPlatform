import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { pricedPlans } from "@/modules/subscriptions/prices";
import { FREE_MONTHLY_CREDITS } from "@/modules/credits/pricing";
import { MOCK_PRICE_LABEL, MOCK_PURCHASE_DAYS } from "@/modules/exams/pricing";
import { speakingLabEnabled, writingLabEnabled, listeningLabEnabled, readingLabEnabled } from "@/lib/local-pilot";
import { HANDBOOK } from "@/modules/english-grammar/handbook";
import { LawTestRecommendation } from "@/components/lawtest";
import { HomeMotion } from "@/components/home-motion";
import { HomeTry, type TryExam } from "@/components/home-try";
import { HOME_ART_STYLE, homeArtwork } from "@/components/home-art";
import { AXIS_MINUTES, clock, freeMockTotal, homeExams, partKinds, totalMocks } from "@/components/home-data";
import { entranceMocks } from "@/modules/exams/entrance/catalog";

// Homepage since 2026-11-20 (owner: new layout, no typing headline, more detail; same colours and background).
// The first screen is a sample question to answer; the rest is the exams' real structure, the Workspace, plans by goal
// and questions. Restore the previous page: artifacts/design-backups/design-backup-2026-11-20-home/restore.ps1. The product films and
// the plan-limits table were removed 2026-11-27 (owner); the films' media stays in public/home.
type Plans = Awaited<ReturnType<typeof pricedPlans>>;
type Plan = Plans[number];
const mnt = (value: number) => "₮" + value.toLocaleString("en-US");
// A bar label is hidden, not cut to "Co…", when its segment is too short for it at desktop width (about 3.2 px a minute,
// 6.4 px a character); the section list under the bar names it anyway.
const labelHidden = (part: { label: string; minutes: number }) => part.minutes * 3.2 < part.label.length * 6.4 + 14;
// Hero text (owner 2026-11-26: "texts, but with our website details, not motivation text"; a result card and an exam
// booklet were tried the same day): the mock count, then what the site does, one line each. Counts and the ЭЕШ years
// come from the catalogues. Restore the old headline: artifacts/design-backups/design-backup-2026-11-26-hero/restore.ps1.
const eeshYears = entranceMocks.map(mock => mock.year);
const EESH_YEARS = `${Math.min(...eeshYears)}–${Math.max(...eeshYears)}`;

export async function HomeSheet() {
  const plans = await pricedPlans();
  const tryExams: TryExam[] = homeExams.map(exam => {
    const first = exam.levels[0];
    return { slug: exam.slug, name: exam.name, href: exam.href, free: exam.free, full: `Бүтэн ${exam.levels.length > 1 ? first.name : exam.name}: ${clock(first.minutes)}` };
  });
  return <>
    <HomeMotion className={"home-page home-art-" + HOME_ART_STYLE}>
      <section className="home-hero" aria-labelledby="home-hero-title">
        <div className="home-hero-card">
          <div className="home-hero-copy">
            <h1 id="home-hero-title"><span>{totalMocks} бүтэн mock,</span> <span>{homeExams.length} шалгалт.</span></h1>
            <dl className="home-hero-facts">
              <div><dt>Mock</dt><dd>Жинхэнэ шалгалтын дараалал, хугацаагаар; цагтай эсвэл цаггүй дадлагаар.</dd></div>
              <div><dt>Дүн</dt><dd>Асуулт бүр тайлбартай; IELTS, TOEFL-ийн Writing, Speaking-ийг AI үнэлнэ.</dd></div>
              <div><dt>ЭЕШ</dt><dd>{EESH_YEARS} оны {entranceMocks.length} тест: математик, физик, хими, биологи, англи хэл.</dd></div>
              <div><dt>Workspace</dt><dd>AI туслах, үгсийн сан, файлаасаа шалгалт үүсгэх, шалгалт бүрийн Workshop.</dd></div>
            </dl>
            <div className="home-hero-actions"><Link className="button" href="/workspace">Бэлтгэлээ эхлэх</Link></div>
            <ul className="home-hero-free" aria-label="Үнэгүй бүртгэлд">
              <li><strong>{freeMockTotal}</strong>үнэгүй хагас mock</li>
              <li><strong>{FREE_MONTHLY_CREDITS}</strong>AI кредит сар бүр</li>
            </ul>
          </div>
          <HomeTry exams={tryExams} />
          <nav className="launch-panel" aria-label="Шалгалтууд">{homeExams.map(exam => <Link key={exam.slug} href={exam.href}><span className="home-launch-symbol" aria-hidden="true">{exam.symbol}</span><strong>{exam.name}</strong><small>{exam.mocks} mock</small></Link>)}</nav>
        </div>
      </section>

      <section className="home-structure" id="programs" aria-labelledby="programs-heading">
        <header className="home-head"><h2 id="programs-heading">Шалгалт бүрийн бүтэц</h2><p>Хэсэг бүрийн хугацаа, дараалал жинхэнэ шалгалтынхтай ижил. Mock бүрийг цагтай эсвэл цаггүй дадлагаар өгнө.</p></header>
        <div className="home-chart">
          <div className="home-chart-axis" aria-hidden="true"><span /><span className="home-axis-ticks">{[0, 30, 60, 90, 120, 150, 180].map(minute => <i key={minute} style={{ left: (minute / AXIS_MINUTES) * 100 + "%" }}>{minute === 180 ? "180 мин" : minute}</i>)}</span><span /></div>
          {homeExams.map(exam => <article className="home-exam" id={"program-" + exam.program} key={exam.slug} data-reveal>
            <Link className="home-exam-name" href={exam.href}><span className="home-exam-symbol" aria-hidden="true">{exam.symbol}</span><span><strong>{exam.name}</strong><small>{exam.who}</small></span></Link>
            <div className="home-exam-levels">{exam.levels.map(level => <div className="home-level" key={level.name}>
              <span className="home-level-name">{level.name}{level.stage ? <small>{level.stage}</small> : null}</span>
              <ol className="home-bar" aria-label={`${exam.name} ${level.name}, нийт ${clock(level.minutes)}`}>{level.parts.map((part, index) => <li key={index} data-kind={part.kind} data-tight={labelHidden(part) || undefined} style={{ "--w": (part.minutes / AXIS_MINUTES) * 100 + "%" } as CSSProperties} title={`${part.label}, ${part.minutes} мин`}><span>{part.label}</span><span className="sr-only">, {part.minutes} минут</span></li>)}</ol>
              <span className="home-level-time">{clock(level.minutes)}</span>
              {level.parts.length > 1 ? <ul className="home-level-parts" aria-hidden="true">{level.parts.map((part, index) => <li key={index} data-kind={part.kind}><i />{part.full ?? part.label}<b>{part.minutes} мин</b></li>)}</ul> : null}
              <p className="home-level-detail">{level.detail}</p>
            </div>)}</div>
            <p className="home-exam-count"><strong>{exam.mocks}</strong> бүтэн mock{exam.free ? <small>{exam.free} үнэгүй хагас mock</small> : null}</p>
          </article>)}
        </div>
        <ul className="home-legend" aria-label="Өнгөний тайлбар">{partKinds.map(item => <li key={item.kind} data-kind={item.kind}><i aria-hidden="true" />{item.label}</li>)}</ul>
      </section>

      <HomeTools />
      <HomePlans plans={plans} />
      <HomeQuestions />

      <section className="home-close" aria-labelledby="home-close-title" data-reveal>
        <div><h2 id="home-close-title">Эхний mock-оо өнөөдөр өг.</h2><p>Бүртгэл үнэгүй. {freeMockTotal} хагас mock, сар бүр {FREE_MONTHLY_CREDITS} AI кредит шууд нээгдэнэ.</p></div>
        <div className="home-close-actions"><Link className="button" href="/register">Үнэгүй бүртгүүлэх</Link><Link className="home-close-link" href="/workspace">Workspace нээх</Link></div>
      </section>
      <div data-reveal><LawTestRecommendation /></div>
    </HomeMotion>
  </>;
}

const tools = [
  { mark: "✳", title: "AI туслах", text: "Бодлого, эссэ, үгээ асуу; зургаар ч болно. Цагтай шалгалтын үеэр хаалттай." },
  { mark: "Aa", title: "Үгсийн сан", text: "Файлаас үг ялгаж, Leitner давталт, quiz-ээр цээжил." },
  { mark: "▤", title: "Файлаас шалгалт", text: "PDF, Word эсвэл хуудасны зургаас 5–40 асуулттай шалгалт." },
  { mark: "↗", title: "Миний үр дүн", text: "Өгсөн mock бүрийн оноо, сул чадвар, асуулт бүрийн тайлбар. Pro-д онооны таамаг, сарын ахицын тайлан." },
];

function HomeTools() {
  const labs = [
    { enabled: speakingLabEnabled(), mark: "◌", title: "Speaking Lab", text: "AI хамтрагчтай дуугаар ярилц: IELTS-ийн 3 хэсэг, TOEFL-ийн Interview", href: "/labs/ielts-speaking" },
    { enabled: writingLabEnabled(), mark: "Aa", title: "Essay Studio", text: "IELTS, TOEFL-ийн эссэ, захидал; AI засвар, үнэлгээ", href: "/labs/ielts-writing" },
    { enabled: listeningLabEnabled(), mark: "≋", title: "Listening Lab", text: "IELTS-ийн 10 бүрэн тест, IELTS, TOEFL mock-уудын сонсгол, тексттэй харьцуул", href: "/labs/ielts-listening" },
    { enabled: readingLabEnabled(), mark: "¶", title: "Reading Lab", text: "5 текст, 7 төрлийн асуулт, өөрийн материалаас дасгал", href: "/labs/ielts-reading" },
    { enabled: true, mark: "x²", title: "SAT Workshop", text: "Reading & Writing, Math лаб, дүрэм, Desmos, цагийн менежмент, онооны төлөвлөгөө", href: "/workspace/workshop?exam=sat" },
    { enabled: true, mark: "Ab", title: "Англи хэлний дүрэм", text: `A1–C1 хүртэл ${HANDBOOK.length} сэдэв; SAT, IELTS, TOEFL, ЭЕШ-ийн mock-уудын асуултаар давт`, href: "/labs/grammar" },
    { enabled: true, mark: "∑", title: "ЭЕШ Workshop", text: "Таван хичээл: сэдвийн оноо, 2027 оны таамаг, II хэсгийн даалгавар, томьёоны хуудас", href: "/workspace/workshop?exam=eesh" },
    { enabled: true, mark: "あ", title: "Ази хэлний Workshop", text: "JLPT, HSK, TOPIK: кана, pinyin, хангыль, үгс ба ханз, унших, сонсох, бичих", href: "/workspace/workshop?exam=jlpt" },
  ].filter(lab => lab.enabled);
  return <section className="home-tools" id="workspace" aria-labelledby="home-tools-heading">
    <div className="home-workshop-photo" data-reveal><Image src={homeArtwork.workshopCover.src} alt={homeArtwork.workshopCover.alt} fill sizes="(max-width: 860px) 100vw, 40vw" /></div>
    <div className="home-tools-copy">
      <h2 id="home-tools-heading">Workspace: бэлтгэлийн бүх хэрэгсэл нэг дор</h2>
      <p className="home-tools-lead">Нэвтэрсний дараа mock, AI туслах, үгсийн сан, үр дүн чинь нэг цонхонд байна.</p>
      <ul className="home-tool-list">{tools.map(tool => <li key={tool.title}><span className="home-tool-mark" aria-hidden="true">{tool.mark}</span><div><h3>{tool.title}</h3><p>{tool.text}</p></div></li>)}</ul>
      <h3 className="home-tools-sub" id="workshop">Workshop</h3>
      <div className="home-lab-grid">{labs.map(lab => <Link className="home-lab-card" href={lab.href} key={lab.href} prefetch={false}><span className="home-tool-mark" aria-hidden="true">{lab.mark}</span><span><strong>{lab.title}</strong><small>{lab.text}</small></span></Link>)}</div>
    </div>
  </section>;
}

function PlanRow({ plan }: { plan: Plan }) {
  return <div className="home-plan" data-program={plan.program}>
    <h4 className="home-plan-name">{plan.title}</h4>
    <p className="home-plan-price">{plan.onSale ? <s aria-label="Энгийн үнэ">{mnt(plan.regularMnt)}</s> : null}<strong>{mnt(plan.amountMnt)}</strong><span>/ сар</span></p>
    <Link className="home-plan-link" href={"/subscribe/" + plan.program}>Сонгох<span className="sr-only">: {plan.title}</span></Link>
  </div>;
}

function HomePlans({ plans }: { plans: Plans }) {
  const pick = (...programs: string[]) => programs.map(program => plans.find(plan => plan.program === program)).filter((plan): plan is Plan => Boolean(plan));
  const entrance = homeExams.find(exam => exam.program === "entrance");
  const mocksOf = (...programs: string[]) => homeExams.filter(exam => programs.includes(exam.program)).reduce((total, exam) => total + exam.mocks, 0);
  const paths = [
    { goal: "Монголын их сургууль", art: homeArtwork.eeshCover, exams: ["ЭЕШ"], text: `Математик, физик, хими, биологи, англи хэлний ${entrance?.mocks ?? 0} mock. ЭЕШ Workshop: сэдэв бүрийн оноо, таамаглал, II хэсгийн даалгавар, томьёоны хуудас.`, plans: pick("entrance") },
    { goal: "Гадаадын их сургууль", art: homeArtwork.languageCover, exams: ["SAT", "IELTS", "TOEFL"], text: `SAT, IELTS, TOEFL тус бүр өөрийн багцтай: ${mocksOf("sat", "ielts", "toefl")} mock, шалгалт бүрийн Workshop, англи хэлний дүрэм. Pro-д онооны таамаг, сарын ахицын тайлан, сул талын төлөвлөгөө, AI кредит илүү.`, plans: pick("sat_basic", "ielts_basic", "toefl_basic") },
    { goal: "Ази хэл", art: homeArtwork.japaneseCover, exams: ["JLPT", "HSK", "TOPIK"], text: `JLPT, HSK, TOPIK тус бүр өөрийн багцтай: ${mocksOf("jlpt", "hsk", "topik")} mock, үгийн сан, кана, pinyin, хангыль, унших, сонсох, бичих Workshop.`, plans: pick("jlpt_basic", "hsk_basic", "topik_basic") },
  ];
  return <section className="home-paths" id="plans" aria-labelledby="home-plans-heading">
    <header className="home-head"><h2 id="home-plans-heading">Зорилгоосоо эхэл</h2><p>Шалгалт бүр өөрийн багцтай: тухайн шалгалтын бүх mock хязгааргүй, 1 эсвэл 3 сараар. Эсвэл нэг mock-оор эхэл.</p></header>
    <div className="home-path-grid">{paths.map(path => <article className="home-path" key={path.goal} data-reveal>
      <div className="home-path-photo"><Image src={path.art.src} alt={path.art.alt} fill sizes="(max-width: 860px) 100vw, 33vw" /></div>
      <div className="home-path-body">
        <ul className="home-path-exams" aria-label="Шалгалтууд">{path.exams.map(name => <li key={name}>{name}</li>)}</ul>
        <h3>{path.goal}</h3>
        <p>{path.text}</p>
        <div className="home-path-plans">{path.plans.map(plan => <PlanRow plan={plan} key={plan.program} />)}</div>
      </div>
    </article>)}</div>
    <div className="home-plan-extra">
      <div className="home-plan" data-program="free"><h4 className="home-plan-name">Үнэгүй</h4><p className="home-plan-price"><strong>₮0</strong><span>/ сар</span></p><p className="home-plan-what">{freeMockTotal} хагас mock, сар бүр {FREE_MONTHLY_CREDITS} AI кредит, үгсийн сан, файлаас шалгалт</p><Link className="home-plan-link" href="/register">Бүртгүүлэх</Link></div>
      <div className="home-plan" data-program="single"><h4 className="home-plan-name">Нэг mock</h4><p className="home-plan-price"><strong>{MOCK_PRICE_LABEL}</strong><span>/ {MOCK_PURCHASE_DAYS} хоног</span></p><p className="home-plan-what">Дурын нэг mock: дахин өгөх, цаггүй дадлага багтана</p><Link className="home-plan-link" href="/exams">Шалгалт сонгох</Link></div>
    </div>
    <p className="home-note">Туршилтын төлбөр: бодит мөнгө суутгахгүй, автоматаар сунгахгүй.</p>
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

function HomeQuestions() {
  return <section className="home-faq" id="questions" aria-labelledby="home-questions-heading">
    <header className="home-head"><h2 id="home-questions-heading">Түгээмэл асуулт</h2></header>
    <div className="home-question-list">{questions.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div>
  </section>;
}
