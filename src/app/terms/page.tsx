import type { Metadata } from "next";
import { site } from "@/lib/site";
import { termsContactLead, termsContactTail, termsEffective, termsSections } from "./content";
import styles from "./terms.module.css";

export const metadata: Metadata = { title: "Ашиглах нөхцөл" };

export default function TermsPage() {
  const last = termsSections.length - 1;
  return <div className={`container page-space ${styles.page}`}>
    <p className="eyebrow">Туршилтын үйлчилгээ</p>
    <h1>{site.name} ашиглах нөхцөл</h1>
    <p className={styles.effective}>Хүчин төгөлдөр болох огноо — {termsEffective}</p>
    {termsSections.map((section, index) => <section key={section.title} aria-labelledby={`terms-${index + 1}`}>
      <h2 id={`terms-${index + 1}`}><span aria-hidden="true">{index + 1}</span>{section.title}</h2>
      {section.paragraphs.map(text => <p key={text}>{text}</p>)}
      {index === last ? <p>{termsContactLead} {site.supportEmail
        ? <><a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> хаягаар илгээнэ үү.</>
        : <>{site.name}-д илгээнэ үү. Холбоо барих имэйл хаягийг энэ хуудсанд нийтэлнэ.</>} {termsContactTail}</p> : null}
    </section>)}
  </div>;
}
