import styles from "./sat.module.css";

// Workshop → SAT → Desmos ба томьёо: the formulas the test gives on its reference sheet, and the ones it does not give
// but expects (owner request 2026-11-20). Static and open to everyone.
type Formula = [label: string, formula: string];
const GROUPS: { title: string; given?: boolean; items: Formula[] }[] = [
  { title: "Шалгалтын лавлах хуудсанд өгдөг", given: true, items: [
    ["Тойрог", "A = πr²,  C = 2πr"], ["Тэгш өнцөгт, гурвалжин", "A = ℓw,  A = ½bh"], ["Пифагорын теорем", "a² + b² = c²"],
    ["Тусгай гурвалжин", "45°–45°–90°: x, x, x√2;  30°–60°–90°: x, x√3, 2x"], ["Эзлэхүүн", "V = ℓwh,  V = πr²h,  V = ⅓πr²h,  V = ⁴⁄₃πr³,  V = ⅓ℓwh"],
    ["Өнцөг", "Гурвалжны өнцгийн нийлбэр 180°;  тойрог 360° = 2π радиан"],
  ] },
  { title: "Шулуун", items: [
    ["Налалт", "m = (y₂ − y₁) / (x₂ − x₁)"], ["Налалт-огтлол", "y = mx + b"], ["Параллель / перпендикуляр", "m₁ = m₂;  m₁ · m₂ = −1"],
    ["Зай, дундаж цэг", "d = √((x₂ − x₁)² + (y₂ − y₁)²);  ((x₁ + x₂)/2, (y₁ + y₂)/2)"],
  ] },
  { title: "Квадрат функц", items: [
    ["Шийдийн томьёо", "x = (−b ± √(b² − 4ac)) / 2a"], ["Дискриминант", "b² − 4ac > 0: 2 шийд;  = 0: 1;  < 0: бодит шийдгүй"],
    ["Оройн цэг", "x = −b / 2a;  y = a(x − h)² + k → орой (h, k)"], ["Шийдийн нийлбэр, үржвэр", "x₁ + x₂ = −b/a;  x₁ · x₂ = c/a"],
  ] },
  { title: "Хувь ба өсөлт", items: [
    ["Хувийн өөрчлөлт", "(шинэ − хуучин) / хуучин × 100%"], ["Экспоненциал өсөлт / бууралт", "y = a(1 + r)ᵗ;  y = a(1 − r)ᵗ"],
    ["Дараалсан хувь", "20% өсөөд 20% буурвал: ×1.2 × 0.8 = ×0.96"],
  ] },
  { title: "Тойрог ба тригонометр", items: [
    ["Тойргийн тэгшитгэл", "(x − h)² + (y − k)² = r²"], ["Нумын урт, секторын талбай", "(θ/360)·2πr;  (θ/360)·πr²"],
    ["Радиан", "радиан = градус × π/180"], ["SOH-CAH-TOA", "sin = эсрэг/гипотенуз, cos = налсан/гипотенуз, tan = эсрэг/налсан;  sin x° = cos(90° − x°)"],
  ] },
  { title: "Статистик ба зэрэг", items: [
    ["Дундаж", "нийлбэр = дундаж × тоо"], ["Медиан, далайц", "эрэмбэлсэн дундах утга;  хамгийн их − хамгийн бага"],
    ["Зэргийн дүрэм", "aᵐ·aⁿ = aᵐ⁺ⁿ;  (aᵐ)ⁿ = aᵐⁿ;  a⁻ⁿ = 1/aⁿ;  a^(m/n) = ⁿ√(aᵐ)"],
  ] },
];

export function FormulaSheet() {
  return <section className={styles.formulas} aria-labelledby="sat-formulas">
    <header className={styles.head}><p className={styles.eyebrow}>Formula sheet</p><h2 id="sat-formulas">Томьёоны хуудас</h2>
      <p className={styles.muted}>Эхний хэсгийг шалгалтын Reference цонхонд өгдөг. Бусдыг нь өгдөггүй тул цээжилнэ үү.</p></header>
    <div className={styles.formulaGroups}>{GROUPS.map(group => <div key={group.title} className={styles.formulaGroup}>
      <h3>{group.title}{group.given ? <> · <span className={styles.given}>өгдөг</span></> : null}</h3>
      <dl>{group.items.map(([label, formula]) => <div key={label}><dt>{label}</dt><dd lang="en">{formula}</dd></div>)}</dl>
    </div>)}</div>
  </section>;
}

/** The test's graphing calculator beside the Desmos lessons (the same embed the SAT mocks offer under Tools). */
export function DesmosPanel() {
  return <div className={styles.desmos}>
    <iframe title="Desmos graphing calculator" src="https://www.desmos.com/calculator?embed" loading="lazy" />
    <p>Desmos · интернет шаардлагатай. Шалгалтын Math хэсэгт яг ийм тооны машин нээлттэй.</p>
  </div>;
}
