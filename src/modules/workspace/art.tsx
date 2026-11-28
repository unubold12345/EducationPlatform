import type { ExamProgram } from "@/modules/exams/types";

// Small preview drawings for the programme cards, drawn for this site. Colours come from workspace.css.
export function ProgramArt({ program }: { program: ExamProgram }) {
  if (program === "sat") return <svg className="wsp-art" viewBox="0 0 240 132" aria-hidden="true">
    <rect x="22" y="14" width="196" height="104" rx="12" className="paper" />
    <rect x="38" y="30" width="112" height="7" rx="3.5" className="ink" /><rect x="38" y="44" width="150" height="5" rx="2.5" className="line" />
    {["A", "B", "C", "D"].map((letter, i) => <g key={letter} transform={`translate(38 ${60 + i * 13})`}>
      <circle cx="5" cy="4" r="5" className={i === 2 ? "fill" : "ring"} /><text x="5" y="7" textAnchor="middle" className={i === 2 ? "dot on" : "dot"}>{letter}</text>
      <rect x="16" y="1.5" width={[88, 70, 96, 62][i]} height="5" rx="2.5" className={i === 2 ? "accent" : "line"} />
    </g>)}
    <rect x="166" y="66" width="38" height="20" rx="10" className="badge" /><text x="185" y="80" textAnchor="middle" className="badge-text">R&amp;W</text>
  </svg>;
  if (program === "ielts") return <svg className="wsp-art" viewBox="0 0 240 132" aria-hidden="true">
    <rect x="22" y="14" width="196" height="104" rx="12" className="paper" />
    <rect x="38" y="28" width="84" height="7" rx="3.5" className="ink" />
    {["L", "R", "W", "S"].map((skill, i) => <g key={skill} transform={`translate(38 ${46 + i * 17})`}>
      <rect width="14" height="12" rx="4" className={i === 2 ? "fill" : "tile"} /><text x="7" y="9" textAnchor="middle" className={i === 2 ? "dot on" : "dot"}>{skill}</text>
      <rect x="20" y="3.5" width="104" height="5" rx="2.5" className="line" /><rect x="20" y="3.5" width={[86, 78, 64, 92][i]} height="5" rx="2.5" className={i === 2 ? "accent" : "bar"} />
    </g>)}
    <circle cx="186" cy="66" r="24" className="ring" /><path d="M186 42a24 24 0 1 1-22.8 31.4" className="arc" />
    <text x="186" y="71" textAnchor="middle" className="score">7.5</text><text x="186" y="104" textAnchor="middle" className="dot">BAND</text>
  </svg>;
  if (program === "toefl") return <svg className="wsp-art" viewBox="0 0 240 132" aria-hidden="true">
    <rect x="22" y="14" width="196" height="104" rx="12" className="paper" />
    <path d="M44 74v-8a26 26 0 0 1 52 0v8" className="stroke" /><rect x="38" y="70" width="14" height="24" rx="6" className="ink" /><rect x="88" y="70" width="14" height="24" rx="6" className="ink" />
    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => { const h = [10, 18, 30, 22, 36, 24, 14, 26, 12][i]; return <rect key={i} x={118 + i * 9} y={66 - h / 2} width="5" height={h} rx="2.5" className="accent" />; })}
    <rect x="118" y="92" width="80" height="5" rx="2.5" className="line" /><rect x="118" y="104" width="56" height="5" rx="2.5" className="line" />
  </svg>;
  if (program === "entrance") return <svg className="wsp-art" viewBox="0 0 240 132" aria-hidden="true">
    <rect x="22" y="14" width="196" height="104" rx="12" className="paper" />
    {[0, 1, 2, 3, 4, 5].map(i => <path key={"v" + i} d={`M${46 + i * 28} 26v80`} className="grid" />)}
    {[0, 1, 2, 3].map(i => <path key={"h" + i} d={`M40 ${34 + i * 22}h160`} className="grid" />)}
    <path d="M120 26v82M40 90h160" className="axis" />
    <path d="M56 32Q120 152 184 32" className="curve" />
    <circle cx="88" cy="70" r="4" className="fill" /><circle cx="152" cy="70" r="4" className="fill" />
    <rect x="150" y="96" width="50" height="14" rx="7" className="badge" /><text x="175" y="106" textAnchor="middle" className="badge-text">y = x²</text>
  </svg>;
  if (program === "hsk") return <svg className="wsp-art" viewBox="0 0 240 132" aria-hidden="true">
    <rect x="22" y="14" width="196" height="104" rx="12" className="paper" />
    {[["hàn", "汉"], ["zì", "字"]].map(([pinyin, hanzi], i) => <g key={hanzi} transform={`translate(${44 + i * 64} 0)`}>
      <text x="28" y="32" textAnchor="middle" className={i ? "pinyin on" : "pinyin"}>{pinyin}</text>
      <rect y="38" width="56" height="56" rx="12" className={i ? "tile accent-tile" : "tile"} />
      <path d="M28 42v48M4 66h48" className="guide" />
      <text x="28" y="78" textAnchor="middle" className={i ? "kana zh on" : "kana zh"}>{hanzi}</text>
    </g>)}
    {["M0 4h14", "M0 12l14-10", "M0 2l7 9 7-9", "M0 2l14 10"].map((d, i) => <path key={d} d={d} transform={`translate(180 ${32 + i * 18})`} className={i === 1 ? "tone on" : "tone"} />)}
    <rect x="44" y="104" width="120" height="5" rx="2.5" className="line" />
  </svg>;
  if (program === "topik") return <svg className="wsp-art" viewBox="0 0 240 132" aria-hidden="true">
    <rect x="22" y="14" width="196" height="104" rx="12" className="paper" />
    {["ㅎ", "ㅏ", "ㄴ"].map((jamo, i) => <g key={jamo} transform={`translate(${36 + i * 40} 45)`}>
      <rect width="30" height="30" rx="8" className="tile" /><text x="15" y="22" textAnchor="middle" className="kana ko small">{jamo}</text>
      {i < 2 ? <text x="35" y="20" textAnchor="middle" className="op">+</text> : null}
    </g>)}
    <text x="155" y="65" textAnchor="middle" className="op">=</text>
    <rect x="166" y="36" width="48" height="48" rx="12" className="tile accent-tile" /><text x="190" y="70" textAnchor="middle" className="kana ko on">한</text>
    <rect x="36" y="100" width="110" height="5" rx="2.5" className="line" /><rect x="166" y="100" width="48" height="5" rx="2.5" className="bar" />
  </svg>;
  return <svg className="wsp-art" viewBox="0 0 240 132" aria-hidden="true">
    <rect x="22" y="14" width="196" height="104" rx="12" className="paper" />
    <rect x="44" y="34" width="56" height="56" rx="12" className="tile" /><text x="72" y="74" textAnchor="middle" className="kana">あ</text>
    <rect x="112" y="34" width="56" height="56" rx="12" className="tile accent-tile" /><text x="140" y="74" textAnchor="middle" className="kana on">語</text>
    <rect x="180" y="46" width="22" height="22" rx="6" className="tile" /><text x="191" y="62" textAnchor="middle" className="kana small">ン</text>
    <rect x="44" y="100" width="124" height="5" rx="2.5" className="line" />
  </svg>;
}
