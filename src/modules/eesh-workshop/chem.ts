// ЭЕШ Workshop → Химийн хэрэгсэл (owner request 2026-11-20): formula parsing, molar mass and equation balancing. Pure and
// client-side: nothing is sent anywhere. Exact rational arithmetic (BigInt), so coefficients are never rounded.
import { ELEMENTS } from "./elements.ts";

const SYMBOLS = new Map(ELEMENTS.map(element => [element.symbol, element]));
export type Composition = Map<string, number>;
export class ChemError extends Error {}

/** H2SO4, Ca(OH)2, [Fe(CN)6], CuSO4·5H2O (· or * for a hydrate); a leading coefficient is not part of a formula. */
export function parseFormula(formula: string): Composition {
  const text = formula.replace(/\s+/g, "");
  if (!text) throw new ChemError("Томьёо хоосон байна.");
  const total: Composition = new Map();
  for (const [index, part] of text.split(/[·*•]/).entries()) {
    const match = /^(\d*)(.+)$/.exec(part);
    if (!match || (index === 0 && match[1])) throw new ChemError(`«${part}» томьёог уншиж чадсангүй.`);
    const times = match[1] ? Number(match[1]) : 1;
    for (const [symbol, count] of parseGroup(match[2])) total.set(symbol, (total.get(symbol) ?? 0) + count * times);
  }
  return total;
}
function parseGroup(text: string): Composition {
  const stack: Composition[] = [new Map()];
  let i = 0;
  const number = () => { const start = i; while (i < text.length && /\d/.test(text[i])) i++; return i > start ? Number(text.slice(start, i)) : 1; };
  while (i < text.length) {
    const char = text[i];
    if (char === "(" || char === "[") { stack.push(new Map()); i++; continue; }
    if (char === ")" || char === "]") {
      i++;
      if (stack.length < 2) throw new ChemError("Хаалт тохирохгүй байна.");
      const inner = stack.pop()!, times = number(), outer = stack.at(-1)!;
      for (const [symbol, count] of inner) outer.set(symbol, (outer.get(symbol) ?? 0) + count * times);
      continue;
    }
    const match = /^[A-Z][a-z]?/.exec(text.slice(i));
    if (!match) throw new ChemError(`«${text}» томьёонд «${char}» тэмдэгт буруу байна. Элементийг том үсгээр эхлүүлнэ үү (жишээ: NaCl).`);
    // Two letters only when that is an element (Co is cobalt, CO is carbon and oxygen).
    const symbol = SYMBOLS.has(match[0]) ? match[0] : match[0][0];
    if (!SYMBOLS.has(symbol)) throw new ChemError(`«${match[0]}» гэсэн элемент байхгүй.`);
    i += symbol.length;
    const count = number(), top = stack.at(-1)!;
    top.set(symbol, (top.get(symbol) ?? 0) + count);
  }
  if (stack.length !== 1) throw new ChemError("Хаалт тохирохгүй байна.");
  return stack[0];
}

/** Molar mass in г/моль, with each element's share. */
export function molarMass(formula: string) {
  const composition = parseFormula(formula);
  const parts = [...composition].map(([symbol, count]) => ({ symbol, count, mass: SYMBOLS.get(symbol)!.mass * count, name: SYMBOLS.get(symbol)!.mn }));
  const total = parts.reduce((sum, part) => sum + part.mass, 0);
  return { total, parts: parts.map(part => ({ ...part, share: part.mass / total })) };
}

type Frac = { n: bigint; d: bigint };
// BigInt() rather than 0n/1n literals: the project compiles to a target below ES2020.
const ZERO = BigInt(0), ONE = BigInt(1);
const gcd = (a: bigint, b: bigint): bigint => { a = a < ZERO ? -a : a; b = b < ZERO ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
const frac = (n: bigint, d = ONE): Frac => { if (d < ZERO) { n = -n; d = -d; } const g = gcd(n, d) || ONE; return { n: n / g, d: d / g }; };
const sub = (a: Frac, b: Frac) => frac(a.n * b.d - b.n * a.d, a.d * b.d);
const mul = (a: Frac, b: Frac) => frac(a.n * b.n, a.d * b.d);
const div = (a: Frac, b: Frac) => frac(a.n * b.d, a.d * b.n);

export type Balanced = { reactants: { formula: string; coefficient: number }[]; products: { formula: string; coefficient: number }[]; text: string };
/** Splits "Fe + O2 = Fe2O3" (also -> or →); coefficients typed by the student are ignored. */
export function splitEquation(equation: string) {
  const sides = equation.split(/=|->|→|⟶/);
  if (sides.length !== 2) throw new ChemError("Тэгшитгэлд урвалд орох ба үүсэх бодисыг «=» эсвэл «→»-ээр тусгаарлана уу.");
  const side = (text: string) => text.split("+").map(item => item.trim().replace(/^\d+\s*/, "")).filter(Boolean);
  const [left, right] = sides.map(side);
  if (!left.length || !right.length) throw new ChemError("Хоёр талд нь дор хаяж нэг бодис бичнэ үү.");
  return { left, right };
}
/** The smallest whole coefficients that balance every element, or an error when there is none or no single answer. */
export function balance(equation: string): Balanced {
  const { left, right } = splitEquation(equation);
  const species = [...left, ...right], compositions = species.map(parseFormula);
  const elements = [...new Set(compositions.flatMap(composition => [...composition.keys()]))];
  for (const element of elements) {
    if (!left.some((_, i) => compositions[i].has(element)) || !right.some((_, i) => compositions[left.length + i].has(element))) throw new ChemError(`«${element}» элемент зөвхөн нэг талд байна: тэгшитгэлээ шалгана уу.`);
  }
  // Rows: elements; columns: species, products negative. Reduced row echelon form over the rationals.
  const rows: Frac[][] = elements.map(element => species.map((_, j) => frac(BigInt((compositions[j].get(element) ?? 0) * (j < left.length ? 1 : -1)))));
  const cols = species.length, pivots: number[] = [];
  let r = 0;
  for (let c = 0; c < cols && r < rows.length; c++) {
    const p = rows.findIndex((row, i) => i >= r && row[c].n !== ZERO);
    if (p < 0) continue;
    [rows[r], rows[p]] = [rows[p], rows[r]];
    const pivot = rows[r][c];
    rows[r] = rows[r].map(value => div(value, pivot));
    for (let i = 0; i < rows.length; i++) if (i !== r && rows[i][c].n !== ZERO) { const factor = rows[i][c]; rows[i] = rows[i].map((value, j) => sub(value, mul(factor, rows[r][j]))); }
    pivots.push(c); r++;
  }
  const free = [...Array(cols).keys()].filter(c => !pivots.includes(c));
  if (free.length !== 1) throw new ChemError(free.length ? "Энэ тэгшитгэл хэд хэдэн аргаар тэнцэх тул нэг хариу олдсонгүй. Бодисуудаа шалгана уу." : "Тэгшитгэлийг тэнцүүлэх боломжгүй: бодисуудаа шалгана уу.");
  const values: Frac[] = Array(cols).fill(frac(ZERO));
  values[free[0]] = frac(ONE);
  pivots.forEach((c, i) => { values[c] = frac(-rows[i][free[0]].n, rows[i][free[0]].d); });
  const lcm = values.reduce((acc, value) => acc / gcd(acc, value.d) * value.d, ONE);
  let ints = values.map(value => value.n * (lcm / value.d));
  if (ints.every(value => value <= ZERO)) ints = ints.map(value => -value);
  if (ints.some(value => value <= ZERO)) throw new ChemError("Тэгшитгэлийг эерэг коэффициентээр тэнцүүлэх боломжгүй: бодисуудаа шалгана уу.");
  const g = ints.reduce((acc, value) => gcd(acc, value));
  const coefficients = ints.map(value => Number(value / g));
  const term = (formula: string, coefficient: number) => (coefficient === 1 ? "" : coefficient) + formula;
  const reactants = left.map((formula, i) => ({ formula, coefficient: coefficients[i] }));
  const products = right.map((formula, i) => ({ formula, coefficient: coefficients[left.length + i] }));
  return { reactants, products, text: reactants.map(item => term(item.formula, item.coefficient)).join(" + ") + " → " + products.map(item => term(item.formula, item.coefficient)).join(" + ") };
}
/** Subscript digits for display: H2SO4 → H₂SO₄ (a hydrate's leading count stays full size). */
export const subscripts = (formula: string) => formula.replace(/([A-Za-z)\]])(\d+)/g, (_, before: string, digits: string) => before + [...digits].map(digit => "₀₁₂₃₄₅₆₇₈₉"[Number(digit)]).join(""));
