import type { ReactNode } from "react";
import styles from "./sat.module.css";

// Pictures for the SAT tab's tiles (2026-11-20), drawn in the Workshop tiles' style: one ink, one blue, a dark badge.
const ARTS: Record<string, { label: string; body: ReactNode }> = {
  rw: { label: "Хоосон зайтай текст ба A–D хувилбар", body: <>
    <rect x="34" y="22" width="172" height="104" rx="12" className={styles.card} />
    {[0, 1, 2].map(i => <rect key={i} x="50" y={40 + i * 16} width={[132, 120, 70][i]} height="6" rx="3" className={styles.line} />)}
    <rect x="124" y="70" width="48" height="10" rx="3" className={styles.soft} /><rect x="128" y="78" width="40" height="2.5" rx="1" className={styles.accent} />
    {[0, 1, 2, 3].map(i => <g key={i}><circle cx={60 + i * 42} cy="108" r="9" className={i === 1 ? styles.accent : styles.line} /><text x={60 + i * 42} y="112.5" textAnchor="middle" className={styles.label} style={{ fontSize: 11 }}>{"ABCD"[i]}</text></g>)}
    <circle cx="200" cy="30" r="20" className={styles.badge} /><text x="200" y="35" textAnchor="middle" className={styles.badgeInk}>RW</text></> },
  math: { label: "Координатын торон дээр парабол ба шулуун", body: <>
    <rect x="34" y="18" width="172" height="112" rx="12" className={styles.card} />
    {[0, 1, 2, 3, 4, 5].map(i => <line key={"v" + i} x1={52 + i * 28} y1="30" x2={52 + i * 28} y2="120" className={styles.grid} />)}
    {[0, 1, 2, 3].map(i => <line key={"h" + i} x1="44" y1={36 + i * 26} x2="196" y2={36 + i * 26} className={styles.grid} />)}
    <path d="M60 36 Q120 160 180 36" className={styles.curve} /><path d="M50 112 L190 46" className={styles.stroke} />
    <circle cx="97.8" cy="89.5" r="5" className={styles.ink} /><circle cx="169.6" cy="55.6" r="5" className={styles.ink} />
    <circle cx="200" cy="30" r="20" className={styles.badge} /><text x="200" y="35" textAnchor="middle" className={styles.badgeInk}>x²</text></> },
  grammar: { label: "Цэг таслал засварласан өгүүлбэр", body: <>
    <rect x="30" y="34" width="180" height="76" rx="12" className={styles.card} />
    <rect x="46" y="54" width="60" height="7" rx="3.5" className={styles.ink} /><rect x="130" y="54" width="62" height="7" rx="3.5" className={styles.ink} />
    <text x="117" y="66" textAnchor="middle" className={styles.label} style={{ fontSize: 26, fill: "var(--blue)" }}>;</text>
    <rect x="46" y="80" width="146" height="5" rx="2.5" className={styles.line} /><rect x="46" y="94" width="96" height="5" rx="2.5" className={styles.line} />
    <circle cx="200" cy="30" r="20" className={styles.badge} /><path d="m190 30 7 7 13-14" fill="none" stroke="var(--btn-ink)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></> },
  expression: { label: "Хоёр өгүүлбэрийг холбосон шилжих үг", body: <>
    <rect x="22" y="44" width="76" height="52" rx="10" className={styles.card} /><rect x="142" y="44" width="76" height="52" rx="10" className={styles.card} />
    {[0, 1, 2].map(i => <g key={i}><rect x="32" y={56 + i * 11} width={[54, 46, 34][i]} height="5" rx="2.5" className={styles.line} /><rect x="152" y={56 + i * 11} width={[52, 40, 48][i]} height="5" rx="2.5" className={styles.line} /></g>)}
    <path d="M100 70 H138" className={styles.stroke} /><path d="m130 63 8 7-8 7" className={styles.stroke} />
    <rect x="84" y="102" width="72" height="20" rx="10" className={styles.accent} /><text x="120" y="116" textAnchor="middle" className={styles.label} style={{ fill: "var(--on-accent)", fontSize: 11 }}>however</text>
    <circle cx="200" cy="30" r="20" className={styles.badge} /><text x="200" y="35" textAnchor="middle" className={styles.badgeInk}>→</text></> },
  desmos: { label: "График тооны машин дээр огтлолцох хоёр шулуун", body: <>
    <rect x="34" y="18" width="172" height="112" rx="12" className={styles.card} />
    <line x1="120" y1="28" x2="120" y2="120" className={styles.grid} style={{ strokeWidth: 2 }} /><line x1="44" y1="74" x2="196" y2="74" className={styles.grid} style={{ strokeWidth: 2 }} />
    <path d="M52 118 L188 34" className={styles.curve} /><path d="M52 40 L188 112" className={styles.stroke} />
    <circle cx="120" cy="76" r="6" className={styles.ink} /><rect x="140" y="67" width="50" height="16" rx="5" className={styles.soft} />
    <text x="165" y="79" textAnchor="middle" className={styles.label} style={{ fontSize: 10 }}>(4, 2)</text>
    <circle cx="200" cy="30" r="20" className={styles.badge} /><text x="200" y="35" textAnchor="middle" className={styles.badgeInk}>ƒ</text></> },
  pace: { label: "Секундомер ба зорилтот хугацаа", body: <>
    <circle cx="120" cy="78" r="46" className={styles.card} /><rect x="112" y="22" width="16" height="10" rx="3" className={styles.ink} />
    <path d="M120 78 L120 46" className={styles.stroke} /><path d="M120 78 L144 90" className={styles.stroke} />
    <path d="M120 32 A46 46 0 0 1 162 96" fill="none" stroke="var(--blue)" strokeWidth="6" strokeLinecap="round" />
    <circle cx="120" cy="78" r="4" className={styles.ink} />
    <circle cx="200" cy="30" r="20" className={styles.badge} /><text x="200" y="35" textAnchor="middle" className={styles.badgeInk} style={{ fontSize: 12 }}>71с</text></> },
  score: { label: "400-аас 1600 хүртэлх онооны шкал ба зорилго", body: <>
    <rect x="30" y="40" width="180" height="64" rx="12" className={styles.card} />
    {[0, 1, 2, 3, 4].map(i => <rect key={i} x={46 + i * 30} y={88 - [14, 22, 30, 38, 30][i]} width="18" height={[14, 22, 30, 38, 30][i]} rx="4" className={i === 3 ? styles.accent : styles.soft} />)}
    <rect x="196" y="52" width="4" height="40" rx="2" className={styles.line} />
    <text x="46" y="122" className={styles.label} style={{ fontSize: 10 }}>400</text><text x="186" y="122" className={styles.label} style={{ fontSize: 10 }}>1600</text>
    <circle cx="200" cy="30" r="20" className={styles.badge} /><text x="200" y="35" textAnchor="middle" className={styles.badgeInk} style={{ fontSize: 11 }}>1400</text></> },
  pro: { label: "Сул чадвар руу чиглэсэн бай", body: <>
    {[44, 32, 20].map((r, i) => <circle key={r} cx="112" cy="76" r={r} className={i === 1 ? styles.soft : styles.card} style={i === 1 ? undefined : { strokeWidth: 2 }} />)}
    <circle cx="112" cy="76" r="8" className={styles.accent} /><path d="M176 30 L118 72" className={styles.stroke} /><path d="m118 72 4-12m-4 12 12-3" className={styles.stroke} />
    <circle cx="200" cy="30" r="20" className={styles.badge} /><text x="200" y="35" textAnchor="middle" className={styles.badgeInk} style={{ fontSize: 12 }}>Pro</text></> },
  // Ахиц ба таамаг (IELTS, TOEFL and SAT tabs, 2026-11-23): mock scores rising towards a dashed target line.
  progress: { label: "Mock-уудын онооны өсөх шугам ба зорилтот шугам", body: <>
    <rect x="30" y="20" width="180" height="108" rx="12" className={styles.card} />
    {[0, 1, 2].map(i => <line key={i} x1="44" y1={66 + i * 20} x2="196" y2={66 + i * 20} className={styles.grid} />)}
    <line x1="44" y1="46" x2="170" y2="46" stroke="var(--ink)" strokeWidth="2" strokeDasharray="5 5" opacity=".45" />
    <path d="M50 106 L80 96 L110 100 L140 76 L170 58 V114 H50 Z" className={styles.soft} />
    <path d="M50 106 L80 96 L110 100 L140 76 L170 58" className={styles.curve} strokeLinejoin="round" />
    {[[50, 106], [80, 96], [110, 100], [140, 76]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" className={styles.ink} />)}
    <circle cx="170" cy="58" r="6" className={styles.accent} />
    <circle cx="200" cy="30" r="20" className={styles.badge} /><path d="m191 36 7-8 4 4 7-9m-6 0h6v6" fill="none" stroke="var(--btn-ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></> },
  // Академик үгс (2026-11-28), also in the IELTS and TOEFL tabs: a word card with its translation over a second card.
  words: { label: "Англи үг ба монгол орчуулгатай үгийн карт", body: <>
    <rect x="52" y="26" width="150" height="92" rx="12" className={styles.soft} transform="rotate(-5 127 72)" />
    <rect x="38" y="32" width="152" height="94" rx="12" className={styles.card} />
    <text x="56" y="66" className={styles.label} style={{ fontSize: 21 }}>lexicon</text>
    <rect x="56" y="80" width="84" height="7" rx="3.5" className={styles.accent} />
    <rect x="56" y="96" width="112" height="5" rx="2.5" className={styles.line} /><rect x="56" y="107" width="76" height="5" rx="2.5" className={styles.line} />
    <circle cx="200" cy="30" r="20" className={styles.badge} /><text x="200" y="35" textAnchor="middle" className={styles.badgeInk}>Aa</text></> },
};

export function SatTileArt({ id }: { id: string }) {
  const art = ARTS[id];
  if (!art) return null;
  return <div className="workshop-tile-art"><svg className={styles.art} viewBox="0 0 240 140" role="img" aria-label={art.label}>{art.body}</svg></div>;
}
