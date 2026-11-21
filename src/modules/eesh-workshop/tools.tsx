"use client";
import Link from "next/link";
import { Fragment, useId, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { balance, ChemError, molarMass, parseFormula, splitEquation, subscripts } from "./chem";
import { ELEMENTS, type ChemElement, type ElementKind } from "./elements";
import { checkUnit, formatNumber, UNIT_TEMPLATES, unitTask, type UnitTask } from "./units";
import { cross, GeneticsError, ratio } from "./genetics";
import { IDIOMS, PHRASAL_VERBS, spelling, WORD_FORMS, type PhraseItem, type WordFormItem } from "./english-data";
import styles from "./eesh.module.css";

// Workshop → ЭЕШ → subject tools (/labs/eesh/<subject>/tools, owner request 2026-11-20). Everything runs in the browser
// on this site's own data (elements.ts, units.ts, english-data.ts): no exam question, no grading, nothing stored, except
// the English words a signed-in student chooses to save to their vocabulary bank (the normal bulk add API).

/** A fixed-seed generator for the first question, so the server and the browser render the same page; later questions
 * use Math.random. */
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function shuffle<T>(list: readonly T[], random: () => number = Math.random) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [copy[i], copy[j]] = [copy[j], copy[i]]; }
  return copy;
}
const message = (error: unknown, fallback: string) => error instanceof ChemError || error instanceof GeneticsError ? error.message : fallback;

function Tool({ id, title, lead, children }: { id: string; title: string; lead: string; children: ReactNode }) {
  return <section id={id} className={styles.tool} aria-labelledby={id + "-title"}>
    <div className={styles.sectionHead}><h2 id={id + "-title"}>{title}</h2><p>{lead}</p></div>
    {children}
  </section>;
}
function Score({ right, asked }: { right: number; asked: number }) {
  return asked ? <span className={styles.score}>Зөв <b>{right}/{asked}</b></span> : null;
}

/* Chemistry */
const EQUATIONS = ["Fe + O2 = Fe2O3", "C3H8 + O2 = CO2 + H2O", "Al + HCl = AlCl3 + H2", "Ca(OH)2 + H3PO4 = Ca3(PO4)2 + H2O", "NH3 + O2 = NO + H2O", "FeS2 + O2 = Fe2O3 + SO2", "Cu + HNO3 = Cu(NO3)2 + NO + H2O", "KMnO4 + HCl = KCl + MnCl2 + Cl2 + H2O"];
type Parsed = { left: string[]; right: string[]; compositions: Map<string, number>[] };
function readEquation(text: string): Parsed {
  const { left, right } = splitEquation(text);
  return { left, right, compositions: [...left, ...right].map(parseFormula) };
}

function Balancer() {
  const inputId = useId();
  const [text, setText] = useState(EQUATIONS[0]);
  const [parsed, setParsed] = useState<Parsed>(() => readEquation(EQUATIONS[0]));
  const [coefficients, setCoefficients] = useState<string[]>(() => Array(parsed.compositions.length).fill(""));
  const [verdict, setVerdict] = useState<{ ok: boolean; text: string } | null>(null);
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  function load(value: string) {
    setText(value); setVerdict(null); setAnswer("");
    try { const next = readEquation(value); setParsed(next); setCoefficients(Array(next.compositions.length).fill("")); setError(""); }
    catch (cause) { setError(message(cause, "Тэгшитгэлийг уншиж чадсангүй.")); }
  }
  const species = [...parsed.left, ...parsed.right];
  // An empty box counts as 1 (its placeholder), in the atom table and in the check alike.
  const factor = (i: number) => coefficients[i] ? Number(coefficients[i]) : 1;
  const elements = [...new Set(parsed.compositions.flatMap(composition => [...composition.keys()]))];
  const atoms = elements.map(element => {
    const count = (from: number, to: number) => parsed.compositions.slice(from, to).reduce((sum, composition, i) => sum + (composition.get(element) ?? 0) * factor(from + i), 0);
    return { element, left: count(0, parsed.left.length), right: count(parsed.left.length, species.length) };
  });
  const equationText = parsed.left.join(" + ") + " = " + parsed.right.join(" + ");
  function check() {
    setAnswer("");
    const values = species.map((_, i) => factor(i));
    if (values.some(value => !Number.isInteger(value) || value < 1)) { setVerdict({ ok: false, text: "Коэффициент нь 1 буюу түүнээс их бүхэл тоо байна (хоосон нүд 1 гэсэн үг)." }); return; }
    let solved;
    try { solved = balance(equationText); }
    catch (cause) { setVerdict({ ok: false, text: message(cause, "Энэ тэгшитгэлийг шалгаж чадсангүй.") }); return; }
    const solution = [...solved.reactants, ...solved.products].map(item => item.coefficient);
    const proportional = values.every((value, i) => value * solution[0] === solution[i] * values[0]);
    const times = values[0] / solution[0];
    setVerdict(!proportional ? { ok: false, text: "Тэнцээгүй байна. Доорх хүснэгтээс аль элементийн атомын тоо зөрж байгааг харна уу." }
      : times === 1 ? { ok: true, text: "Зөв! Бүх элементийн атомын тоо тэнцүү, коэффициентүүд хамгийн бага бүхэл тоо." }
        : { ok: false, text: `Тэнцсэн, гэхдээ хамгийн бага бүхэл коэффициент биш: бүгдийг ${times}-д хуваана уу.` });
  }
  function reveal() {
    try { setAnswer(subscripts(balance(equationText).text)); setVerdict(null); }
    catch (cause) { setVerdict({ ok: false, text: message(cause, "Энэ тэгшитгэлийг тэнцүүлж чадсангүй.") }); }
  }
  return <Tool id="balance" title="Тэгшитгэл тэнцүүлэх" lead="Бодис бүрийн өмнө коэффициент бичээд шалгана. Хүснэгт хоёр талын атомын тоог шууд харуулна. Өөрийн тэгшитгэлийг «=» эсвэл «→»-ээр бичиж болно.">
    <form className={styles.toolForm} onSubmit={(event: FormEvent) => { event.preventDefault(); load(text); }}>
      <div className={styles.field}><label htmlFor={inputId}>Тэгшитгэл</label><input id={inputId} className={styles.toolInput} value={text} onChange={event => setText(event.target.value)} spellCheck={false} autoComplete="off" lang="en" /></div>
      <button type="submit" className="button secondary">Ачаалах</button>
    </form>
    <div className={styles.examples} role="group" aria-label="Жишээ тэгшитгэл">{EQUATIONS.map(item => <button key={item} type="button" onClick={() => load(item)} aria-pressed={item === text}>{subscripts(item.split("=")[0].trim())}…</button>)}</div>
    {error ? <p className={styles.error} role="alert">{error}</p> : <>
      <div className={styles.equation}>{species.map((formula, i) => <Fragment key={i + formula}>
        {i === parsed.left.length ? <span className={styles.arrow} aria-hidden="true">→</span> : i ? <span aria-hidden="true">+</span> : null}
        <span className={styles.term}>
          <input className={styles.coef} inputMode="numeric" maxLength={3} value={coefficients[i] ?? ""} aria-label={formula + "-ийн коэффициент"} placeholder="1"
            onChange={event => { const next = [...coefficients]; next[i] = event.target.value.replace(/\D/g, ""); setCoefficients(next); setVerdict(null); }} />
          <span className={styles.formula} lang="en">{subscripts(formula)}</span>
        </span>
      </Fragment>)}</div>
      <div className={styles.scroll}><table className={styles.table}>
        <thead><tr><th scope="col">Элемент</th><th scope="col">Зүүн тал</th><th scope="col">Баруун тал</th><th scope="col"><span className="sr-only">Тэнцсэн эсэх</span></th></tr></thead>
        <tbody>{atoms.map(row => <tr key={row.element}><th scope="row" lang="en">{row.element}</th><td>{row.left}</td><td>{row.right}</td><td className={row.left === row.right ? styles.up : styles.down}>{row.left === row.right ? "тэнцүү" : "зөрүүтэй"}</td></tr>)}</tbody>
      </table></div>
      <div className={styles.itemActions}>
        <button type="button" className="button" onClick={check}>Шалгах</button>
        <button type="button" className="button secondary" onClick={reveal}>Хариу харах</button>
      </div>
      {verdict ? <p className={styles.verdict} data-ok={verdict.ok ? "" : undefined} role="status">{verdict.text}</p> : null}
      {answer ? <p className={styles.verdict} role="status">Тэнцүүлсэн: <b lang="en">{answer}</b></p> : null}
    </>}
  </Tool>;
}

function MolarMass() {
  const inputId = useId();
  const [text, setText] = useState("CuSO4·5H2O");
  const result = useMemo(() => {
    if (!text.trim()) return null;
    try { return { value: molarMass(text) }; } catch (cause) { return { error: message(cause, "Томьёог уншиж чадсангүй.") }; }
  }, [text]);
  return <Tool id="molar" title="Молийн масс" lead="Томьёо бичихэд молийн масс, элемент бүрийн массын хувь гарна. Хаалт (Ca(OH)2), талст ус (CuSO4·5H2O, «*» тэмдгээр ч болно) уншина.">
    <div className={styles.field}><label htmlFor={inputId}>Томьёо</label><input id={inputId} className={styles.toolInput} value={text} onChange={event => setText(event.target.value)} spellCheck={false} autoComplete="off" lang="en" /></div>
    {result?.error ? <p className={styles.error} role="alert">{result.error}</p> : result?.value ? <>
      <p className={styles.bigResult} role="status">M({subscripts(text.trim())}) = <b>{result.value.total.toFixed(2)}</b> г/моль</p>
      <div className={styles.scroll}><table className={styles.table}>
        <thead><tr><th scope="col">Элемент</th><th scope="col">Атомын тоо</th><th scope="col">Ar</th><th scope="col">Масс</th><th scope="col">Массын хувь</th></tr></thead>
        <tbody>{result.value.parts.map(part => <tr key={part.symbol}>
          <th scope="row"><span lang="en">{part.symbol}</span> <small className={styles.cellNote}>{part.name}</small></th>
          <td>{part.count}</td><td>{(part.mass / part.count).toFixed(2)}</td><td>{part.mass.toFixed(2)}</td><td>{(part.share * 100).toFixed(1)}%</td>
        </tr>)}</tbody>
      </table></div>
    </> : null}
    <p className={styles.note}>Харьцангуй атомын массыг стандарт утгаар авсан (Cl = 35.45). Сурах бичиг, ЭЕШ-д ихэвчлэн бүхэлчилсэн утга (Cl = 35.5, Cu = 64) хэрэглэдэг тул хариу бага зэрэг зөрж болно.</p>
  </Tool>;
}

const KIND: Record<ElementKind, string> = { alkali: "шүлтлэг металл", "alkaline-earth": "шүлтлэг шороон металл", transition: "шилжилтийн металл", "post-transition": "бусад металл", metalloid: "хагас металл", nonmetal: "металл бус", halogen: "галоген", noble: "инерт хий", lanthanide: "лантаноид", actinide: "актиноид" };
/** IUPAC group 1–18 with the A/B numbering of Mongolian textbooks: 17 → VIIA, 8–10 → VIIIB. */
function groupName(group: number | null) {
  if (group === null) return "f-элемент";
  const roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
  const label = group <= 2 ? roman[group - 1] + "A" : group >= 13 ? roman[group - 11] + "A" : group <= 7 ? roman[group - 1] + "B" : group <= 10 ? "VIIIB" : roman[group - 11] + "B";
  return `${group}-р бүлэг (${label})`;
}
type ElementQuestion = { element: ChemElement; options: string[] };
function elementQuestion(pool: readonly ChemElement[], random: () => number): ElementQuestion {
  const element = pool[Math.floor(random() * pool.length)];
  const others = shuffle(pool.filter(item => item.z !== element.z), random).slice(0, 3).map(item => item.mn);
  return { element, options: shuffle([element.mn, ...others], random) };
}

function PeriodicQuiz() {
  const inputId = useId();
  const [mode, setMode] = useState<"name" | "symbol">("name");
  const [scope, setScope] = useState<"common" | "all">("common");
  const pool = useMemo(() => scope === "common" ? ELEMENTS.filter(item => item.common) : ELEMENTS, [scope]);
  const [question, setQuestion] = useState(() => elementQuestion(ELEMENTS.filter(item => item.common), seeded(11)));
  const [picked, setPicked] = useState("");
  const [typed, setTyped] = useState("");
  const [score, setScore] = useState({ right: 0, asked: 0 });
  const answered = Boolean(picked);
  const right = mode === "name" ? picked === question.element.mn : picked.toLowerCase() === question.element.symbol.toLowerCase();
  function next(nextPool = pool) { setQuestion(elementQuestion(nextPool, Math.random)); setPicked(""); setTyped(""); }
  function answer(value: string) {
    if (answered || !value.trim()) return;
    const ok = mode === "name" ? value === question.element.mn : value.trim().toLowerCase() === question.element.symbol.toLowerCase();
    setPicked(value.trim()); setScore(current => ({ right: current.right + (ok ? 1 : 0), asked: current.asked + 1 }));
  }
  const { element } = question;
  return <Tool id="elements" title="Үелэх систем" lead="Химийн тэмдгээс нэрийг, нэрээс тэмдгийг таних. Хариулсны дараа элементийн дугаар, масс, үе, бүлгийг харуулна.">
    <div className={styles.toolBar}>
      <div className={styles.segmented} role="group" aria-label="Асуултын төрөл">
        <button type="button" aria-pressed={mode === "name"} onClick={() => { setMode("name"); next(); }}>Тэмдэг → нэр</button>
        <button type="button" aria-pressed={mode === "symbol"} onClick={() => { setMode("symbol"); next(); }}>Нэр → тэмдэг</button>
      </div>
      <div className={styles.segmented} role="group" aria-label="Элементүүд">
        <button type="button" aria-pressed={scope === "common"} onClick={() => { setScope("common"); next(ELEMENTS.filter(item => item.common)); }}>Түгээмэл {ELEMENTS.filter(item => item.common).length}</button>
        <button type="button" aria-pressed={scope === "all"} onClick={() => { setScope("all"); next(ELEMENTS); }}>Бүгд {ELEMENTS.length}</button>
      </div>
      <Score {...score} />
    </div>
    <div className={styles.quizCard}>
      {mode === "name" ? <>
        <p className={styles.quizAsk}>Энэ ямар элемент вэ?</p>
        <p className={styles.symbol} lang="en">{element.symbol}</p>
        <div className={styles.choices}>{question.options.map(option => <button key={option} type="button" disabled={answered} onClick={() => answer(option)}
          data-state={answered ? option === element.mn ? "right" : option === picked ? "wrong" : undefined : undefined}>{option}</button>)}</div>
      </> : <>
        <p className={styles.quizAsk}>«{element.mn}»-ийн химийн тэмдэг</p>
        <form className={styles.toolForm} onSubmit={(event: FormEvent) => { event.preventDefault(); answer(typed); }}>
          <div className={styles.field}><label htmlFor={inputId}>Тэмдэг</label><input id={inputId} className={styles.toolInput} value={typed} onChange={event => setTyped(event.target.value)} disabled={answered} maxLength={3} autoComplete="off" spellCheck={false} lang="en" /></div>
          <button type="submit" className="button" disabled={answered || !typed.trim()}>Шалгах</button>
        </form>
      </>}
      {answered ? <div className={styles.verdict} data-ok={right ? "" : undefined} role="status">
        <p><b>{right ? "Зөв!" : "Буруу."}</b> <span lang="en">{element.symbol}</span> — {element.mn} ({element.en})</p>
        <p>№{element.z} · Ar ≈ {element.mass.toFixed(2)} · {element.period}-р үе · {groupName(element.group)} · {KIND[element.kind]}</p>
      </div> : null}
      {answered ? <div className={styles.itemActions}><button type="button" className="button" onClick={() => next()}>Дараах →</button></div> : null}
    </div>
  </Tool>;
}

/* Physics */
function UnitQuiz() {
  const inputId = useId(), selectId = useId();
  const [only, setOnly] = useState("");
  const [task, setTask] = useState<UnitTask>(() => unitTask(seeded(7)));
  const [input, setInput] = useState("");
  const [result, setResult] = useState<boolean | null>(null);
  const [error, setError] = useState("");
  const [score, setScore] = useState({ right: 0, asked: 0 });
  function next(id = only) { setTask(unitTask(Math.random, id || undefined)); setInput(""); setResult(null); setError(""); }
  function check(event: FormEvent) {
    event.preventDefault();
    if (result !== null) { next(); return; }
    const ok = checkUnit(task, input);
    if (ok === null) { setError("Тоогоо 2.5, 3.6e6 эсвэл 3.6·10^6 хэлбэрээр бичнэ үү."); return; }
    setError(""); setResult(ok); setScore(current => ({ right: current.right + (ok ? 1 : 0), asked: current.asked + 1 }));
  }
  return <Tool id="units" title="Нэгж хувиргах" lead="ЭЕШ-ийн бодлогод хамгийн их алддаг алхам: нэгжийг SI руу хувиргах. Утга нь санамсаргүй, хариуг 1–2%-ийн нарийвчлалтай шалгана.">
    <div className={styles.toolBar}>
      <div className={styles.field}><label htmlFor={selectId}>Хувиргалт</label><select id={selectId} className={styles.toolInput} value={only} onChange={event => { setOnly(event.target.value); next(event.target.value); }}>
        <option value="">Бүгд холимог</option>
        {UNIT_TEMPLATES.map(item => <option key={item.id} value={item.id}>{item.from} → {item.to}</option>)}
      </select></div>
      <Score {...score} />
    </div>
    <div className={styles.quizCard}>
      <p className={styles.symbol}>{task.question}</p>
      <form className={styles.toolForm} onSubmit={check}>
        <div className={styles.field}><label htmlFor={inputId}>Хариу ({task.to})</label><input id={inputId} className={styles.toolInput} value={input} onChange={event => setInput(event.target.value)} readOnly={result !== null} inputMode="decimal" autoComplete="off" spellCheck={false} placeholder="жишээ: 3.6·10^6" /></div>
        <button type="submit" className="button" disabled={result === null && !input.trim()}>{result === null ? "Шалгах" : "Дараах →"}</button>
      </form>
      {error ? <p className={styles.error} role="alert">{error}</p> : null}
      {result !== null ? <div className={styles.verdict} data-ok={result ? "" : undefined} role="status">
        <p><b>{result ? "Зөв!" : "Буруу."}</b> {formatNumber(task.value)} {task.from} = <b>{formatNumber(task.answer)} {task.to}</b></p>
        <p>{task.hint}</p>
      </div> : null}
    </div>
    <p className={styles.note}>Бичих хэлбэр: 0.0025, 2,5·10^-3, 2.5e-3 бүгд нэг тоо. Зэрэг тэмдгийг ⁻³ гэж бичиж болно.</p>
  </Tool>;
}

/* Biology */
const CROSSES: [string, string][] = [["Aa", "Aa"], ["Aa", "aa"], ["AA", "aa"], ["AaBb", "AaBb"], ["AaBb", "aabb"], ["AaBB", "AABb"], ["AaBbCc", "AaBbCc"]];
function Punnett() {
  const motherId = useId(), fatherId = useId();
  const [mother, setMother] = useState("AaBb");
  const [father, setFather] = useState("AaBb");
  const result = useMemo(() => { try { return { value: cross(mother, father) }; } catch (cause) { return { error: message(cause, "Генотипийг уншиж чадсангүй.") }; } }, [mother, father]);
  const value = result.value;
  return <Tool id="punnett" title="Пеннетийн тор" lead="Эцэг эхийн генотипийг бичихэд гамет, тор, үр удмын генотип ба фенотипийн харьцаа гарна. Том үсэг давамгай, жижиг үсэг рецессив аллель (бүрэн давамгайлал); гурав хүртэлх ген.">
    <div className={styles.toolForm}>
      <div className={styles.field}><label htmlFor={motherId}>♀ эх</label><input id={motherId} className={styles.toolInput} value={mother} onChange={event => setMother(event.target.value)} maxLength={6} autoComplete="off" spellCheck={false} lang="en" /></div>
      <span className={styles.arrow} aria-hidden="true">×</span>
      <div className={styles.field}><label htmlFor={fatherId}>♂ эцэг</label><input id={fatherId} className={styles.toolInput} value={father} onChange={event => setFather(event.target.value)} maxLength={6} autoComplete="off" spellCheck={false} lang="en" /></div>
    </div>
    <div className={styles.examples} role="group" aria-label="Жишээ эрлийзжүүлэг">{CROSSES.map(([a, b]) => <button key={a + b} type="button" aria-pressed={a === mother && b === father} onClick={() => { setMother(a); setFather(b); }}>{a} × {b}</button>)}</div>
    {result.error ? <p className={styles.error} role="alert">{result.error}</p> : value ? <>
      <p className={styles.access}>♀ гамет: <b lang="en">{value.gametes[0].join(", ")}</b> · ♂ гамет: <b lang="en">{value.gametes[1].join(", ")}</b> · {value.total} хослол</p>
      <div className={styles.scroll}><table className={`${styles.table} ${styles.punnett}`}>
        <thead><tr><th scope="col"><span aria-label="эх ба эцгийн гамет">♀ \ ♂</span></th>{value.gametes[1].map(gamete => <th key={gamete} scope="col" lang="en">{gamete}</th>)}</tr></thead>
        <tbody>{value.grid.map((row, i) => <tr key={value.gametes[0][i]}><th scope="row" lang="en">{value.gametes[0][i]}</th>{row.map((cell, j) => <td key={j} lang="en">{cell}</td>)}</tr>)}</tbody>
      </table></div>
      <div className={styles.ratios}>
        <div><h3>Генотип</h3><p className={styles.ratio}>{ratio(value.genotypes.map(item => item.count))}</p>
          <ul>{value.genotypes.map(item => <li key={item.genotype}><span lang="en">{item.genotype}</span><span>{item.count}/{value.total}</span></li>)}</ul></div>
        <div><h3>Фенотип</h3><p className={styles.ratio}>{ratio(value.phenotypes.map(item => item.count))}</p>
          <ul>{value.phenotypes.map(item => <li key={item.phenotype}><span lang="en">{item.phenotype}</span><span>{item.count}/{value.total} · {Math.round(item.count / value.total * 1000) / 10}%</span></li>)}</ul></div>
      </div>
      <p className={styles.note}>A_ гэдэг нь AA эсвэл Aa: давамгай шинж илэрнэ; aa үед рецессив шинж илэрнэ. Генүүд өөр өөр хромосом дээр (бие даан удамших) гэж тооцсон.</p>
    </> : null}
  </Tool>;
}

/* English */
type SavedWord = { term: string; translation: string; example: string };
/** Saves the words the student missed to their vocabulary bank, in a deck of this name (created on first save). */
function SaveWords({ words, deck, signedIn }: { words: SavedWord[]; deck: string; signedIn: boolean }) {
  const [saved, setSaved] = useState<string[]>([]);
  const [state, setState] = useState<{ busy?: boolean; done?: string; error?: string }>({});
  const pending = words.filter(word => !saved.includes(word.term));
  if (!words.length) return null;
  if (!signedIn) return <p className={styles.access}><Link href={"/login?next=" + encodeURIComponent("/labs/eesh/english/tools")}>Нэвтэрч</Link> орсны дараа алдсан үгээ үгийн санд хадгална.</p>;
  async function save() {
    setState({ busy: true });
    try {
      const response = await fetch("/api/workspace/vocabulary/words", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "add", words: pending, deckId: null, deckName: deck, sourceName: "ЭЕШ Workshop" }) });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) { setState({ error: body.error ?? "Хадгалж чадсангүй." }); if (response.status === 409) setSaved(current => [...current, ...pending.map(word => word.term)]); return; }
      setSaved(current => [...current, ...pending.map(word => word.term)]);
      setState({ done: `${body.added} үг «${deck}» багцад нэмэгдлээ.${body.duplicates ? ` ${body.duplicates} нь өмнө хадгалагдсан байсан.` : ""}` });
    } catch { setState({ error: "Сүлжээний алдаа. Дахин оролдоно уу." }); }
  }
  return <div className={styles.saveRow}>
    <button type="button" className="button secondary" disabled={state.busy || !pending.length} onClick={() => void save()}>{pending.length ? `Алдсан ${pending.length} үгээ үгийн санд хадгалах` : "Хадгалсан"}</button>
    {state.done ? <span role="status">{state.done} <Link href="/workspace/vocabulary">Үгийн сан →</Link></span> : null}
    {state.error ? <span className={styles.down} role="alert">{state.error}</span> : null}
  </div>;
}

function WordForms({ signedIn }: { signedIn: boolean }) {
  const inputId = useId();
  const [order, setOrder] = useState(() => shuffle(WORD_FORMS.map((_, i) => i), seeded(3)));
  const [position, setPosition] = useState(0);
  const [input, setInput] = useState("");
  const [result, setResult] = useState<boolean | null>(null);
  const [score, setScore] = useState({ right: 0, asked: 0 });
  const [missed, setMissed] = useState<WordFormItem[]>([]);
  const item = WORD_FORMS[order[position]];
  const [before, after] = item.sentence.split("___");
  function next() {
    if (position + 1 >= order.length) { setOrder(shuffle(order)); setPosition(0); } else setPosition(position + 1);
    setInput(""); setResult(null);
  }
  function check(event: FormEvent) {
    event.preventDefault();
    if (result !== null) { next(); return; }
    const ok = spelling(input) === spelling(item.answer);
    setResult(ok); setScore(current => ({ right: current.right + (ok ? 1 : 0), asked: current.asked + 1 }));
    if (!ok) setMissed(current => current.some(word => word.answer === item.answer) ? current : [...current, item]);
  }
  return <Tool id="word-forms" title="Үгийн хэлбэр" lead="ЭЕШ-ийн англи хэлний «үгийн хэлбэр» даалгавар: хаалтад буй үгийг өгүүлбэрт тохирох хэлбэрт оруулна (нэр үг, тэмдэг нэр, дайвар, эсрэг утга).">
    <div className={styles.toolBar}><span className={styles.access}>{WORD_FORMS.length} өгүүлбэр · {position + 1}-р</span><Score {...score} /></div>
    <div className={styles.quizCard}>
      <p className={styles.sentence} lang="en">{before}<span className={styles.blank}>{result !== null ? item.answer : "_____"}</span>{after} <b>({item.base.toUpperCase()})</b></p>
      <form className={styles.toolForm} onSubmit={check}>
        <div className={styles.field}><label htmlFor={inputId}>Хариу</label><input id={inputId} className={styles.toolInput} value={input} onChange={event => setInput(event.target.value)} readOnly={result !== null} autoComplete="off" spellCheck={false} autoCapitalize="none" lang="en" /></div>
        <button type="submit" className="button" disabled={result === null && !input.trim()}>{result === null ? "Шалгах" : "Дараах →"}</button>
      </form>
      {result !== null ? <p className={styles.verdict} data-ok={result ? "" : undefined} role="status"><b>{result ? "Зөв!" : "Буруу."}</b> <span lang="en">{item.answer}</span> — {item.mn}</p> : null}
    </div>
    <SaveWords signedIn={signedIn} deck="ЭЕШ: үгийн хэлбэр" words={missed.map(word => ({ term: word.answer, translation: word.mn, example: word.sentence.replace("___", word.answer) }))} />
  </Tool>;
}

type PhraseQuestion = { item: PhraseItem; options: string[] };
function phraseQuestion(list: readonly PhraseItem[], random: () => number, skip?: string): PhraseQuestion {
  const pool = list.filter(entry => entry.term !== skip);
  const item = pool[Math.floor(random() * pool.length)];
  const others = shuffle(list.filter(entry => entry.term !== item.term && entry.mn !== item.mn), random).slice(0, 3).map(entry => entry.mn);
  return { item, options: shuffle([item.mn, ...others], random) };
}
const PHRASE_SETS = { phrasal: { list: PHRASAL_VERBS, label: "Phrasal verb", deck: "ЭЕШ: phrasal verbs" }, idioms: { list: IDIOMS, label: "Хэлц үг", deck: "ЭЕШ: хэлц үг" } } as const;

function PhraseQuiz({ signedIn }: { signedIn: boolean }) {
  const [set, setSet] = useState<keyof typeof PHRASE_SETS>("phrasal");
  const [question, setQuestion] = useState(() => phraseQuestion(PHRASAL_VERBS, seeded(5)));
  const [picked, setPicked] = useState("");
  const [score, setScore] = useState({ right: 0, asked: 0 });
  const [missed, setMissed] = useState<Record<string, PhraseItem[]>>({ phrasal: [], idioms: [] });
  const { list, deck } = PHRASE_SETS[set];
  function choose(next: keyof typeof PHRASE_SETS) { setSet(next); setQuestion(phraseQuestion(PHRASE_SETS[next].list, Math.random)); setPicked(""); }
  function answer(option: string) {
    if (picked) return;
    const ok = option === question.item.mn;
    setPicked(option); setScore(current => ({ right: current.right + (ok ? 1 : 0), asked: current.asked + 1 }));
    if (!ok) setMissed(current => current[set].some(entry => entry.term === question.item.term) ? current : { ...current, [set]: [...current[set], question.item] });
  }
  return <Tool id="phrases" title="Phrasal verb ба хэлц үг" lead="Холбоо үгийн утгыг жишээ өгүүлбэрээс нь таних. ЭЕШ-ийн текст, харилцан ярианд хамгийн их гардаг холбоо үгс.">
    <div className={styles.toolBar}>
      <div className={styles.segmented} role="group" aria-label="Үгийн жагсаалт">
        {(Object.keys(PHRASE_SETS) as (keyof typeof PHRASE_SETS)[]).map(key => <button key={key} type="button" aria-pressed={set === key} onClick={() => choose(key)}>{PHRASE_SETS[key].label} · {PHRASE_SETS[key].list.length}</button>)}
      </div>
      <Score {...score} />
    </div>
    <div className={styles.quizCard}>
      <p className={styles.symbol} lang="en">{question.item.term}</p>
      <p className={styles.sentence} lang="en">{question.item.example}</p>
      <div className={styles.choices}>{question.options.map(option => <button key={option} type="button" disabled={Boolean(picked)} onClick={() => answer(option)}
        data-state={picked ? option === question.item.mn ? "right" : option === picked ? "wrong" : undefined : undefined}>{option}</button>)}</div>
      {picked ? <div className={styles.itemActions}><button type="button" className="button" onClick={() => { setQuestion(phraseQuestion(list, Math.random, question.item.term)); setPicked(""); }}>Дараах →</button></div> : null}
    </div>
    <SaveWords key={set} signedIn={signedIn} deck={deck} words={missed[set].map(entry => ({ term: entry.term, translation: entry.mn, example: entry.example }))} />
  </Tool>;
}

/** The tools of one subject (math has none: its page is not served). */
export function EeshTools({ subject, signedIn }: { subject: string; signedIn: boolean }) {
  if (subject === "chemistry") return <><Balancer /><MolarMass /><PeriodicQuiz /></>;
  if (subject === "physics") return <UnitQuiz />;
  if (subject === "biology") return <Punnett />;
  if (subject === "english") return <><WordForms signedIn={signedIn} /><PhraseQuiz signedIn={signedIn} /></>;
  return null;
}
