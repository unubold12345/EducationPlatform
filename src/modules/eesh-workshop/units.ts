// ЭЕШ Workshop → Физикийн хэрэгсэл (owner request 2026-11-20): unit conversion drills with random values. Pure and
// client-side. Values use the constants of Mongolian school physics (1 атм ≈ 1.01·10⁵ Па, 1 эВ = 1.6·10⁻¹⁹ Ж, 0 °C = 273 К).
export type UnitTask = { id: string; question: string; from: string; to: string; value: number; answer: number; tolerance: number; hint: string };
type Template = { id: string; from: string; to: string; make: (random: () => number) => number; convert: (value: number) => number; tolerance: number; hint: string; absolute?: boolean };

const pick = (random: () => number, list: readonly number[]) => list[Math.floor(random() * list.length)];
const round = (value: number, digits = 3) => Number(value.toPrecision(digits));
export const UNIT_TEMPLATES: readonly Template[] = [
  { id: "kmh-ms", from: "км/ц", to: "м/с", make: r => pick(r, [18, 36, 54, 72, 90, 108, 126, 144]), convert: v => v / 3.6, tolerance: 0.01, hint: "1 км/ц = 1000 м / 3600 с, тиймээс 3.6-д хуваана." },
  { id: "ms-kmh", from: "м/с", to: "км/ц", make: r => pick(r, [5, 10, 15, 20, 25, 30, 40]), convert: v => v * 3.6, tolerance: 0.01, hint: "м/с-ээс км/ц руу 3.6-аар үржүүлнэ." },
  { id: "c-k", from: "°C", to: "К", make: r => pick(r, [-73, -23, 0, 27, 37, 77, 127, 227]), convert: v => v + 273, tolerance: 0.6, absolute: true, hint: "T = t + 273." },
  { id: "k-c", from: "К", to: "°C", make: r => pick(r, [200, 250, 300, 310, 350, 400, 573]), convert: v => v - 273, tolerance: 0.6, absolute: true, hint: "t = T − 273." },
  { id: "atm-pa", from: "атм", to: "Па", make: r => pick(r, [0.5, 1, 2, 3, 5]), convert: v => v * 1.013e5, tolerance: 0.02, hint: "1 атм ≈ 1.01·10⁵ Па." },
  { id: "mmhg-pa", from: "мм.муб", to: "Па", make: r => pick(r, [380, 570, 750, 760]), convert: v => v * 133.3, tolerance: 0.02, hint: "1 мм мөнгөн усны багана ≈ 133 Па." },
  { id: "kwh-j", from: "кВт·ц", to: "Ж", make: r => pick(r, [0.5, 1, 2, 5, 10]), convert: v => v * 3.6e6, tolerance: 0.01, hint: "1 кВт·ц = 1000 Вт · 3600 с = 3.6·10⁶ Ж." },
  { id: "ev-j", from: "эВ", to: "Ж", make: r => pick(r, [1, 2, 5, 10, 100]), convert: v => v * 1.6e-19, tolerance: 0.02, hint: "1 эВ = 1.6·10⁻¹⁹ Ж." },
  { id: "gcm3-kgm3", from: "г/см³", to: "кг/м³", make: r => pick(r, [0.8, 1, 2.7, 7.8, 11.3, 13.6]), convert: v => v * 1000, tolerance: 0.01, hint: "1 г/см³ = 1000 кг/м³." },
  { id: "l-m3", from: "л", to: "м³", make: r => pick(r, [0.5, 2, 5, 20, 250]), convert: v => v * 1e-3, tolerance: 0.01, hint: "1 л = 1 дм³ = 10⁻³ м³." },
  { id: "cm2-m2", from: "см²", to: "м²", make: r => pick(r, [2, 5, 25, 50, 400]), convert: v => v * 1e-4, tolerance: 0.01, hint: "1 см² = (10⁻² м)² = 10⁻⁴ м²." },
  { id: "mm3-m3", from: "мм³", to: "м³", make: r => pick(r, [1, 8, 125, 1000]), convert: v => v * 1e-9, tolerance: 0.01, hint: "1 мм³ = (10⁻³ м)³ = 10⁻⁹ м³." },
  { id: "uf-f", from: "мкФ", to: "Ф", make: r => pick(r, [1, 2.2, 4.7, 10, 47, 100]), convert: v => v * 1e-6, tolerance: 0.01, hint: "мк (микро) = 10⁻⁶." },
  { id: "nm-m", from: "нм", to: "м", make: r => pick(r, [400, 500, 550, 600, 700]), convert: v => v * 1e-9, tolerance: 0.01, hint: "н (нано) = 10⁻⁹." },
  { id: "mA-A", from: "мА", to: "А", make: r => pick(r, [5, 20, 150, 250, 500]), convert: v => v * 1e-3, tolerance: 0.01, hint: "м (милли) = 10⁻³." },
  { id: "MHz-Hz", from: "МГц", to: "Гц", make: r => pick(r, [1.5, 88, 100, 101.5, 2400]), convert: v => v * 1e6, tolerance: 0.01, hint: "М (мега) = 10⁶." },
  { id: "kN-N", from: "кН", to: "Н", make: r => pick(r, [0.2, 1.5, 3, 12, 50]), convert: v => v * 1e3, tolerance: 0.01, hint: "к (кило) = 10³." },
  { id: "min-s", from: "ц", to: "с", make: r => pick(r, [0.5, 1.5, 2, 2.5, 24]), convert: v => v * 3600, tolerance: 0.01, hint: "1 ц = 60 мин = 3600 с." },
  { id: "rpm-rad", from: "эрг/мин", to: "рад/с", make: r => pick(r, [30, 60, 120, 300, 600]), convert: v => v * 2 * Math.PI / 60, tolerance: 0.02, hint: "ω = 2π·n, n-ийг эргэлт/секундээр. 1 эрг/мин = 2π/60 рад/с." },
];

export function unitTask(random: () => number = Math.random, only?: string): UnitTask {
  const pool = only ? UNIT_TEMPLATES.filter(item => item.id === only) : UNIT_TEMPLATES;
  const template = pool[Math.floor(random() * pool.length)] ?? UNIT_TEMPLATES[0];
  const value = template.make(random);
  return { id: template.id, question: `${formatNumber(value)} ${template.from} = ? ${template.to}`, from: template.from, to: template.to, value, answer: template.convert(value), tolerance: template.tolerance * (template.absolute ? 1 : 1), hint: template.hint };
}
/** Accepts 2.5, 2,5, 3.6e6, 3.6·10^6, 3.6*10^-6, 3,6×10⁻⁶ and 10^5. */
export function parseNumber(input: string): number | null {
  const superscript: Record<string, string> = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁻": "-", "⁺": "+" };
  let text = input.trim().replace(/\s+/g, "").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, run => "^" + [...run].map(char => superscript[char]).join(""))
    .replace(/,/g, ".").replace(/[−–]/g, "-").replace(/[·×x*]/g, "*").replace(/\^\^/g, "^");
  text = text.replace(/^10\^/, "1*10^");
  const match = /^([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:\*10\^?([+-]?\d+))?$/i.exec(text);
  if (!match) return null;
  const value = Number(match[1]) * (match[2] !== undefined ? 10 ** Number(match[2]) : 1);
  return Number.isFinite(value) ? value : null;
}
export function checkUnit(task: UnitTask, input: string) {
  const value = parseNumber(input);
  if (value === null) return null;
  const template = UNIT_TEMPLATES.find(item => item.id === task.id);
  const ok = template?.absolute ? Math.abs(value - task.answer) <= task.tolerance : Math.abs(value - task.answer) <= Math.abs(task.answer) * task.tolerance;
  return ok;
}
/** 3600000 → 3.6·10⁶; 0.0001 → 1·10⁻⁴; everyday sizes stay plain. */
export function formatNumber(value: number) {
  if (value === 0) return "0";
  const size = Math.abs(value);
  if (size >= 0.01 && size < 1e5) return String(round(value, 4)).replace(".", ".");
  const exponent = Math.floor(Math.log10(size)), mantissa = round(value / 10 ** exponent, 3);
  const sup = String(exponent).replace(/[-\d]/g, char => char === "-" ? "⁻" : "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(char)]);
  return `${mantissa}·10${sup}`;
}
