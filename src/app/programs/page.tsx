import type { Metadata } from "next";
import { programs } from "@/modules/programs/catalog";
import { ProgramSpotlight } from "@/components/program-spotlight";
import Link from "next/link";
import { LawTestRecommendation } from "@/components/lawtest";
import { entranceTotal } from "@/modules/exams/entrance/catalog";
import { jlptMocks } from "@/modules/exams/jlpt/catalog";
import { hskMocks } from "@/modules/exams/hsk/catalog";
import { toeflMocks } from "@/modules/exams/toefl/catalog";
import { topikMocks } from "@/modules/exams/topik/catalog";
import { totalMocks } from "@/components/home-data";
import { pageMetadata } from "@/lib/seo";
export const metadata: Metadata = pageMetadata("/programs");

const steps = [
  { title: "Хөтөлбөрөө сонго", copy: "Зорилгодоо тохирох шалгалтаа сонгоно уу. Хөтөлбөр бүр өөр өөрийн замтай." },
  { title: "Бүтэн шалгалт өг", copy: "Бодит хугацаатай шалгалт. Хариулт тань хадгалагдаж, орхисон газраасаа үргэлжилнэ." },
  { title: "Дүнгээ шинжил", copy: "Алдсан асуултаа хараад, дараагийн шалгалтаа илүү сайн өгнө үү." },
];

export default function ProgramsPage() {
  return <div className="container page-space programs-page">
    <h1 className="sr-only">Хөтөлбөрүүд</h1>

    <div className="programs-meta" aria-label="Хөтөлбөрийн товч"><div><strong>{totalMocks}</strong><span>Бүтэн mock шалгалт</span></div><div><strong>{entranceTotal}</strong><span>ЭЕШ mock</span></div><div><strong>04</strong><span>Writing & Speaking workshop</span></div></div>

    <h2 className="sr-only">Шалгалтаа сонгоно уу</h2>
    <div className="program-grid program-picker">{programs.map((program, index) => <ProgramSpotlight key={program.slug} program={program} index={index} />)}</div>

    <p className="fine-print">Мөн нэг шалгалтын эрхээр: <Link className="text-link" href="/exams/jlpt">JLPT N5 / N4 · {jlptMocks.length} mock</Link> · <Link className="text-link" href="/exams/hsk">HSK 1–2 · {hskMocks.length} mock</Link> · <Link className="text-link" href="/exams/toefl">TOEFL iBT · {toeflMocks.length} mock</Link> · <Link className="text-link" href="/exams/topik">TOPIK I–II · {topikMocks.length} mock</Link></p>

    <section className="programs-steps" aria-labelledby="programs-steps-heading">
      <div><p className="eyebrow">ХЭРХЭН БЭЛДЭХ ВЭ</p><h2 id="programs-steps-heading">Нэг алхмаас<br />эхэл. Дараа нь<br />өдөр бүр.</h2></div>
      <ol>{steps.map((step, index) => <li key={step.title}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><div><h3>{step.title}</h3><p>{step.copy}</p></div></li>)}</ol>
    </section>

    <LawTestRecommendation />
  </div>;
}
