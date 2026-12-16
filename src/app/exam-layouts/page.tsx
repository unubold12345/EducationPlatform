import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { layoutOptions } from "@/modules/exam-layouts/options";
import { previewPrograms, realOptions } from "@/modules/exam-layouts/real/catalog";
import "@/modules/exam-layouts/gallery.css";

export const metadata: Metadata = { title: "Шалгалт өгөх дэлгэц · 5 загвар" };

// The gallery of the five sitting layouts (2026-12-16). Local only: a hosted build answers 404.
export default function ExamLayoutsGallery() {
  if (process.env.VERCEL) notFound();
  return <div className="xg">
    <header className="xg-head">
      <p className="xg-kicker">Шалгалт өгөх дэлгэц · 5 загвар</p>
      <h1>Аль нь вэ?</h1>
      <p className="xg-lead">Тав нь бүгд ажилладаг жишээ: хариу сонгох, тэмдэглэх, шилжих, цаг. Reading болон Math хэсгээр тус бүрийг үзнэ. Одоогийн дэлгэц: зүүн талд хуудас, баруун талд хариултын хуудасны багана.</p>
    </header>
    <ol className="xg-list">{layoutOptions.map(option => <li key={option.n} className="xg-card">
      <Link href={`/exam-layouts/${option.n}`} className="xg-wire" data-n={option.n} aria-label={`Загвар ${option.n} нээх`}><Wire n={option.n} /></Link>
      <div className="xg-text">
        <p className="xg-n">{String(option.n).padStart(2, "0")}</p>
        <h2>{option.name}</h2>
        <p className="xg-idea">{option.idea}</p>
        <p className="xg-ref">Санаа: {option.reference}</p>
        <p className="xg-links"><Link className="button small" href={`/exam-layouts/${option.n}`}>Reading</Link><Link className="button small secondary" href={`/exam-layouts/${option.n}?s=math`}>Math</Link></p>
      </div>
    </li>)}</ol>

    <section className="xg-real" aria-labelledby="xg-real-title">
      <p className="xg-kicker">Бүх шалгалт · 1 ба 5</p>
      <h2 id="xg-real-title">Жинхэнэ mock-оор</h2>
      <p className="xg-lead">Шалгалт бүрийн жинхэнэ хуудас 1 ба 5-р загварт. Хариу хадгалагдахгүй, бичлэг тоглохгүй. Хэсгийг доод талын товчноос сольно.</p>
      <ul className="xg-exams">{previewPrograms.map(program => <li key={program.program}>
        <p className="xg-exam-name">{program.name}</p>
        <ul>{program.mocks.map(mock => <li key={mock.slug}><span>{mock.label}</span>{realOptions.map(n => <Link key={n} className="xg-open" href={`/exam-layouts/${n}/${mock.slug}`}>{n} · {layoutOptions.find(item => item.n === n)?.name}</Link>)}</li>)}</ul>
      </li>)}</ul>
    </section>
  </div>;
}

/** A schematic of each layout drawn with boxes. */
function Wire({ n }: { n: number }) {
  const lines = (count: number) => Array.from({ length: count }, (_, i) => <i key={i} className="w-line" />);
  const options = <span className="w-opts">{[0, 1, 2, 3].map(i => <i key={i} />)}</span>;
  if (n === 1) return <span className="w w1"><i className="w-bar" /><span className="w-split"><span className="w-pane">{lines(6)}</span><i className="w-rule" /><span className="w-pane"><i className="w-chip" />{lines(2)}{options}</span></span><i className="w-bar w-bar-b"><b /></i></span>;
  if (n === 2) return <span className="w w2"><i className="w-thin" /><i className="w-band" /><span className="w-split"><span className="w-pane">{lines(7)}</span><span className="w-pane w-qs">{[0, 1, 2].map(i => <span key={i} className="w-q"><i className="w-dot" />{lines(1)}{options}</span>)}</span></span><span className="w-foot"><b /><i /><i /></span></span>;
  if (n === 3) return <span className="w w3"><span className="w-seg">{Array.from({ length: 10 }, (_, i) => <i key={i} data-on={i < 3 ? "" : undefined} />)}</span><span className="w-center"><i className="w-card" />{lines(2)}{options}<i className="w-next" /></span></span>;
  if (n === 4) return <span className="w w4"><span className="w-bubbles">{Array.from({ length: 10 }, (_, i) => <i key={i} data-on={i % 3 === 0 ? "" : undefined} />)}</span><span className="w-paper">{lines(4)}<span className="w-q">{lines(1)}{options}</span><span className="w-q">{lines(1)}</span></span></span>;
  return <span className="w w5"><i className="w-thin" /><span className="w-split"><span className="w-pane w-rows">{Array.from({ length: 7 }, (_, i) => <i key={i} data-on={i === 2 ? "" : undefined} />)}</span><span className="w-pane"><i className="w-card" />{lines(2)}{options}</span></span></span>;
}
