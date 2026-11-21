export const dynamic="force-dynamic";
import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { MOCK_PRICE_LABEL, MOCK_PURCHASE_DAYS } from "@/modules/exams/pricing";
import { clock, homeExams, partKinds, totalMocks } from "@/components/home-data";
import "./library.css";
export const metadata:Metadata={title:"Бүтэн шалгалтууд"};

// Exam tickets (owner 2026-11-20, after a shelf they found too much: "change the design completely, think different, no plain
// rows on desktop"). Each programme is a boarding pass: the destination is who the exam is for, the big code is the exam, a
// few fields give time, sections and levels, and the torn-off stub holds the mock count, the price and the way in. Counts and
// section lengths come from the homepage table (home-data.ts). Restore the row layout:
// artifacts/design-backup-2026-11-20-exams/restore.ps1.
const subjectsLine = "Математик, физик, хими, биологи, англи хэл";
const skillName = Object.fromEntries(partKinds.map(item => [item.kind, item.label]));

export default function ExamsPage(){
  const tickets = homeExams.map((exam, index) => {
    const kinds = [...new Set(exam.levels.flatMap(level => level.parts.map(part => part.kind)))].filter(kind => kind !== "break");
    return {
      exam, index,
      sections: exam.program === "entrance" ? subjectsLine : kinds.map(kind => skillName[kind]).join(", "),
      time: exam.program === "entrance" ? exam.levels.map(level => clock(level.minutes)).join(" / ") :
        exam.levels.length > 1 ? exam.levels.map(level => `${level.name} · ${clock(level.minutes)}`).join("   ") : clock(exam.levels[0].minutes),
      levelLabel: exam.program === "entrance" ? "Хичээл" : "Хэсгүүд",
    };
  });
  return <div className="container page-space library-page">
    <header className="wsp-page-head library-head">
      <div><h1>Бүтэн шалгалтууд</h1><p>{homeExams.length} шалгалт, {totalMocks} бүтэн mock. Хүрэх газраа сонго.</p></div>
      <Link className="wsp-link" href="/workspace/review">Миний үр дүн →</Link>
    </header>

    <section className="library-list tickets" aria-label="Шалгалтын хөтөлбөрүүд">
      {tickets.map(({ exam, index, sections, time, levelLabel }) => <article key={exam.slug} id={exam.slug} className={"exam-card ticket " + exam.program}
        style={{ "--i": index } as CSSProperties} aria-labelledby={exam.slug + "-code"}>
        <div className="ticket-body">
          <p className="ticket-to"><span>Хүрэх газар</span>{exam.who}</p>
          <h2 className="ticket-code" id={exam.slug + "-code"}><Link href={exam.href}>{exam.name}</Link></h2>
          <span className="ticket-symbol" aria-hidden="true">{exam.symbol}</span>
          <dl className="ticket-fields">
            <div><dt>Хугацаа</dt><dd>{time}</dd></div>
            <div><dt>{levelLabel}</dt><dd>{sections}</dd></div>
          </dl>
        </div>
        <div className="ticket-stub">
          <p className="ticket-count"><strong>{exam.mocks}</strong>бүтэн mock{exam.free ? <small>+{exam.free} үнэгүй</small> : null}</p>
          <div className="exam-price"><strong>{MOCK_PRICE_LABEL}</strong><span>{`нэг mock / ${MOCK_PURCHASE_DAYS} хоног`}</span></div>
          <span className="ticket-go" aria-hidden="true">Сонгох →</span>
        </div>
      </article>)}
      <aside className="ticket ticket-plans" aria-labelledby="ticket-plans-title">
        <div className="ticket-body">
          <p className="ticket-to"><span>Бүх чиглэл</span>Сарын багц</p>
          <h2 className="ticket-code" id="ticket-plans-title"><Link href="/workspace/plans">Багц</Link></h2>
          <p className="ticket-plans-copy">Шалгалт бүр өөрийн багцтай: тухайн шалгалтын бүх mock-ийг 1 эсвэл 3 сар хязгааргүй нээнэ.</p>
        </div>
        <div className="ticket-stub"><p className="ticket-count"><strong>{totalMocks}</strong>бүтэн mock</p><span className="ticket-go" aria-hidden="true">Багц үзэх →</span></div>
      </aside>
    </section>

    <footer className="library-note">
      <p>Бүх даалгаврыг энэ сайтад зориулж зохиосон; College Board, IELTS, ETS (TOEFL), JLPT, HSK, TOPIK, БҮТ-ийн албан материал биш. SAT, IELTS, TOEFL-ийн албан оноо, band тооцохгүй.</p>
      <div><Link className="text-link" href="/workspace/plans">Сарын багцууд →</Link><Link className="text-link" href="/programs">Хөтөлбөрүүд →</Link></div>
    </footer>
  </div>;
}
