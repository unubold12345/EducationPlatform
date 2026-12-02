import { renderToString } from "katex";

const superscriptDigits: Record<string, string> = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁻": "-" };
const scriptIndex = (group: string) => [...group].map(char => superscriptDigits[char]).join("");

const cyrillicRun = /^[А-Яа-яӨөҮүЁё]+/;
/** Word subscripts set upright, as physics writes them: h_max, C_экв, U_гар, F_ү. Other Latin runs keep TeX's one letter. */
const latinWordSubscripts = new Set(["max", "min"]);

/**
 * The script after ^ or _ in a plain-text source. TeX reads only the next character, so 10^(−7) used to raise just "("
 * and 7^2020 just "2". A script is a bracketed group; after ^ a run of digits (^2020, ^-1); after _ a Mongolian or
 * listed word (set as text), a run of digits (U_12), or a root over one digit. Log bases follow the papers' own
 * convention: log_58, log_710 and log_√516 have a one-symbol base (5, 7, √5), log_10(20) a bracket after the base.
 */
function scriptGroup(text: string, start: number, mark: string): { inner: string; end: number; word?: boolean } | null {
  if (text[start] === "(") {
    let depth = 0;
    for (let i = start; i < text.length; i++) {
      if (text[i] === "(") depth++;
      else if (text[i] === ")" && --depth === 0) return { inner: text.slice(start + 1, i), end: i + 1 };
    }
    return null;
  }
  const rest = text.slice(start);
  if (mark === "^") {
    const run = /^[-−]?\d+/.exec(rest);
    if (run && run[0].length > 1) return { inner: run[0], end: start + run[0].length };
    return null;
  }
  const word = cyrillicRun.exec(rest) ?? /^[A-Za-z]+/.exec(rest);
  if (word && (cyrillicRun.test(word[0]) || latinWordSubscripts.has(word[0]))) return { inner: word[0], end: start + word[0].length, word: true };
  if (text[start] === "√" && /\d/.test(text[start + 1] ?? "")) return { inner: text.slice(start, start + 2), end: start + 2 };
  const digits = /^\d+/.exec(rest);
  if (digits && digits[0].length > 1) {
    const log = text.slice(0, start - 1).endsWith("log");
    if (!log || text[start + digits[0].length] === "(") return { inner: digits[0], end: start + digits[0].length };
  }
  return null;
}

/**
 * Function names the sources type as plain letters (log_58, sinx, cos2x, lnb). TeX sets bare letters in italic as a
 * product of variables, so they become upright operators. A name inside a longer Latin word (limit, cosine) is left alone.
 */
const functionNames = /(?<![A-Za-z\\])(arcsin|arccos|arctan|arcctg|arctg|ctg|cot|cos|sin|tan|tg|log|lg|ln|lim)(?![A-Za-z]{2})/g;
const texOperators = new Set(["arcsin", "arccos", "arctan", "cot", "cos", "sin", "tan", "log", "lg", "ln", "lim"]);
const operatorTex = (name: string) => texOperators.has(name) ? "\\" + name + " " : "\\operatorname{" + name + "}";

/**
 * A plain number over a number stacks as \dfrac: 3/4, 0.9/1.8, 5π/6, 1/√2. A decimal stays whole on either side, a
 * multiple of π stays whole on top (5π/6, not 5 beside π/6, which reads as a mixed number), and a power on the
 * denominator stays with it (56.25/15², 3/10^(−7)), since a/b² means a over b².
 */
const plainFraction = /((?<![\d.^_])(?:-?\d+(?:\.\d+)?|\d*\\pi))\/(\\sqrt\{\d+\}|\d+(?:\.\d+)?(?:\^\{[^{}]*\}|\^[0-9A-Za-z]|\uE000[\uE100-\uF8FF])?)/g;

const rootIndex = { "√": "", "∛": "[3]", "∜": "[4]" } as const;
const rootOpen = (root: keyof typeof rootIndex) => "\\sqrt" + rootIndex[root] + "{";
/** A letter with a macron (Ā for NOT A in logic, Ē for a mean energy) as an accent, which KaTeX takes in maths. */
const barred = (char: string) => "\\bar{" + char.normalize("NFD")[0] + "}";
/** ½, ⅓, ¾ … as fractions: their glyphs are not maths symbols. */
const vulgar = (char: string, script: boolean) => {
  const [top, bottom] = char.normalize("NFKD").split("⁄");
  return (script ? "\\tfrac{" : "\\dfrac{") + top + "}{" + bottom + "}";
};

/** Characters and words to TeX symbols, once per formula (structure() below may run again on parts of the result). */
function symbols(text: string, script: boolean): string {
  // π before a letter (2πfC) needs a space, or TeX reads one command \pifC; so does ∪ (A∪B is not \cupB).
  return text.replace(functionNames, (_, name: string) => operatorTex(name))
    .replaceAll("−", "-").replace(/π(?=[A-Za-z])/g, "\\pi ").replaceAll("π", "\\pi").replaceAll("∞", "\\infty")
    .replace(/∪(?=[A-Za-z])/g, "\\cup ").replaceAll("∪", "\\cup").replace(/∅(?=[A-Za-z])/g, "\\varnothing ").replaceAll("∅", "\\varnothing")
    .replace(/(?<!\\)%/g, "\\%")
    .replaceAll("″", "''").replaceAll("′", "'")
    .replace(/[A-Za-z]̄|[ĀāĒēĪīŌōŪū]/g, barred)
    .replace(/[¼½¾⅐-⅞]/g, char => vulgar(char, script))
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, group => "^{" + scriptIndex(group) + "}");
}

/** A root over a bracket takes the whole bracket, nested ones included: √(3√(5√(3…))), √((x−6)/(x−1)). */
function bracketRoots(tex: string, script: boolean): string {
  let out = "";
  for (let i = 0; i < tex.length; i++) {
    const root = tex[i];
    if ((root === "√" || root === "∛" || root === "∜") && tex[i + 1] === "(") {
      let depth = 0;
      let end = -1;
      for (let j = i + 1; j < tex.length && end === -1; j++) {
        if (tex[j] === "(") depth++;
        else if (tex[j] === ")" && --depth === 0) end = j;
      }
      if (end !== -1) {
        out += rootOpen(root) + structure(tex.slice(i + 2, end), script) + "}";
        i = end;
        continue;
      }
    }
    out += root;
  }
  return out;
}

/** Roots and fractions. Inside a script a fraction stays 1/4: a tall \dfrac would not fit. */
function structure(tex: string, script: boolean): string {
  tex = bracketRoots(tex, script)
    .replace(/([∛∜])([0-9A-Za-z]+)/g, (_, root: "∛" | "∜", inner: string) => rootOpen(root) + inner + "}")
    .replace(/√(\d+)/g, "\\sqrt{$1}")
    // A root over letters covers the run (√x dx, 2√ab, √a+√b); any other bare √ is the radical sign, never a raw glyph.
    .replace(/√([A-Za-zΑ-Ωα-ω]+|\\pi)/g, "\\sqrt{$1}")
    .replaceAll("√", "\\surd ");
  return script ? tex : tex.replace(plainFraction, "\\dfrac{$1}{$2}");
}

/** Plain-text maths to TeX, scripts already set aside. */
function convertBody(text: string, script: boolean): string {
  return structure(symbols(text, script), script).replace(/;/g, ";\\,");
}

/** A matrix written as nested lists, [[x,−3],[−2,y]] or the column [[3],[−3]]: two or more rows of one length. */
const matrixLiteral = /\[\[[^[\]]+\](?:,\s*\[[^[\]]+\])*\]/g;
function matrixTex(literal: string, script: boolean): string | null {
  const rows = literal.slice(2, -2).split(/\],\s*\[/).map(row => row.split(",").map(cell => cell.trim()));
  if (rows.some(row => row.length !== rows[0].length || row.some(cell => !cell))) return null;
  return "\\begin{pmatrix}" + rows.map(row => row.map(cell => optionTex(cell, script)).join("&")).join("\\\\") + "\\end{pmatrix}";
}

/** Convert legacy, plain-text option values for display only. Stored answers never change. */
export function optionTex(text: string, script = false): string {
  // Braces in the sources are set braces (A={1,…,101}); in TeX they group, so they are escaped (once: this recurses).
  // A text that already holds TeX commands (\frac{1}{2}, typed in My exams material) keeps its braces as groups.
  if (!/\\[A-Za-z]/.test(text)) text = text.replace(/(?<!\\)([{}])/g, "\\$1");
  // Matrices are typeset first and kept aside like the scripts below (slot ), so no later rule reaches into them.
  const matrices: string[] = [];
  text = text.replace(matrixLiteral, literal => {
    const tex = matrixTex(literal, script);
    if (tex === null) return literal;
    matrices.push(tex);
    return "" + String.fromCharCode(0xE100 + matrices.length - 1);
  });
  // A leading superscript marks a root index in the source (⁵√x); it must become \sqrt[5]{x},
  // because a bare ^{5} has no base and KaTeX rejects it.
  const nestedRoot = /^([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)√\(([\s\S]*)\)$/.exec(text);
  if (nestedRoot) return "\\sqrt[" + scriptIndex(nestedRoot[1]) + "]{" + optionTex(nestedRoot[2], script) + "}";
  const simpleRoot = /^([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)√([0-9A-Za-z]+)$/.exec(text);
  if (simpleRoot) return "\\sqrt[" + scriptIndex(simpleRoot[1]) + "]{" + optionTex(simpleRoot[2], script) + "}";
  // Scripts are converted first and kept aside (private-use placeholders, no digits), so the rules below cannot reach into
  // them. A power's slot starts with \uE000 and a subscript's with \uE003, so a fraction can keep the power on its denominator.
  const kept: string[] = [];
  let body = "";
  for (let i = 0; i < text.length; i++) {
    const mark = text[i];
    const group = mark === "^" || mark === "_" ? scriptGroup(text, i + 1, mark) : null;
    if (!group) { body += mark; continue; }
    kept.push(mark + "{" + (group.word ? "\\text{" + group.inner + "}" : optionTex(group.inner, true)) + "}");
    body += (mark === "^" ? "\uE000" : "\uE003") + String.fromCharCode(0xE100 + kept.length - 1);
    i = group.end - 1;
  }
  return convertBody(body, script).replace(/[\uE000\uE003]([\uE100-\uF8FF])/g, (slot, index: string) => kept[index.charCodeAt(0) - 0xE100] ?? slot)
    .replace(/\uE004([\uE100-\uF8FF])/g, (slot, index: string) => matrices[index.charCodeAt(0) - 0xE100] ?? slot);
}

export function mathHtml(tex: string): string {
  return renderToString(tex, { throwOnError: true, trust: false, strict: "error", output: "htmlAndMathml", maxExpand: 200, maxSize: 12 });
}

/** A piece of a prompt or explanation. `literal` maths is TeX already; the rest goes through optionTex. */
export type MathPart = { text: string; math: boolean; literal: boolean };

const cyrillic = /[А-Яа-яӨөҮүЁё]/;
const formulaSignal = /[=√²³⁴⁵π^∞≤≥≠±×÷·−]/;
/** A short line that is entirely a formula (no Mongolian prose) reads best through KaTeX. */
function formulaOnly(text: string) {
  return text.length <= 240 && !cyrillic.test(text) && formulaSignal.test(text) && !text.includes("$");
}
/** Many prompts start with a formula and add a Mongolian ending: ⁵√(√(49⁵))-ын утгыг ол. */
function leadingMath(text: string) {
  if (text.includes("$")) return null;
  const firstCyrillic = text.search(cyrillic);
  if (firstCyrillic <= 1) return null;
  const prefix = text.slice(0, firstCyrillic);
  const math = prefix.replace(/[-\s]+$/, "");
  // A prefix cut inside a subscript (U = U_гар…) is not a formula of its own; the prose rules typeset it whole.
  if (math.length < 2 || math.length > 90 || !formulaSignal.test(math) || math.startsWith("{") || math.endsWith("_")) return null;
  return { math, rest: prefix.slice(math.length) + text.slice(firstCyrillic) };
}

const powerOpen = "\uE001";
const powerClose = "\uE002";
const tokenStop = /[\s$А-Яа-яӨөҮүЁё]/;
const balanced = (token: string) => {
  let depth = 0;
  for (const char of token) if ((depth += char === "(" ? 1 : char === ")" ? -1 : 0) < 0) return false;
  return depth === 0;
};
/** Index of the last ( in a token that no later ) closes, or -1. */
function unclosedOpen(token: string) {
  let depth = 0;
  for (let i = token.length - 1; i >= 0; i--) {
    if (token[i] === ")") depth++;
    else if (token[i] === "(" && depth-- === 0) return i;
  }
  return -1;
}
/**
 * In prose, _ marks a subscript only after a short symbol (N_A, h_max, mυ_max, log_5, 2πCX_C: one to three Latin or
 * Greek letters) and before a letter, digit, bracket or root, so snake_case words and ____ blanks stay text.
 */
function subscriptAt(text: string, mark: number) {
  const base = /[A-Za-zΑ-Ωα-ω]+$/.exec(text.slice(Math.max(0, mark - 8), mark));
  return !!base && base[0].length <= 3 && /[\p{L}\d(√]/u.test(text[mark + 1] ?? "");
}

/**
 * Marks powers and subscripts written inside Mongolian prose (…талст 3×10^(−7) мг…, F(n)=4^n+33n+35 нь…,
 * N_A = 6·10²³, C_экв·U) so they are typeset instead of showing ^ or _. A token is the run of non-space, non-Cyrillic
 * characters around the mark, plus a Mongolian word right after _ (the subscript itself); brackets may hold spaces;
 * trailing punctuation or a hyphen before a suffix (x^2-ийн) stays prose. Unbalanced runs stay prose.
 */
function markScripts(text: string): string {
  let out = "";
  let copied = 0; // text before this index is already in `out`
  let searchFrom = 0;
  for (;;) {
    const next = /[\^_]/.exec(text.slice(searchFrom));
    if (!next) break;
    const mark = searchFrom + next.index;
    searchFrom = mark + 1;
    if (text[mark] === "_" && !subscriptAt(text, mark)) continue;
    let start = mark;
    while (start > copied && !tokenStop.test(text[start - 1])) start--;
    let end = mark + 1;
    let depth = 0;
    while (end < text.length) {
      const char = text[end];
      if (cyrillic.test(char)) {
        if (text[end - 1] !== "_" || !subscriptAt(text, end - 1)) break;
        while (end < text.length && cyrillic.test(text[end])) end++; // C_экв, U_гар: the word is the subscript
        continue;
      }
      if (char === "$" || (depth === 0 && /\s/.test(char))) break;
      if (char === "(") depth++;
      else if (char === ")") { if (depth === 0) break; depth--; } // a bracket the run did not open belongs to the prose
      end++;
    }
    let token = text.slice(start, end);
    for (;;) {
      if (/[.,;:!?\-–]$/.test(token) || (token.endsWith(")") && !balanced(token))) { token = token.slice(0, -1); continue; }
      // An absolute-value bar whose partner is in the prose stays there too: |E_эхний − E_эцсийн|.
      if (token.split("|").length % 2 === 0) {
        if (token.startsWith("|") && start + 1 < mark) { token = token.slice(1); start++; continue; }
        if (token.endsWith("|")) { token = token.slice(0, -1); continue; }
      }
      // A bracket opened before the mark that the run never closes belongs to the prose: (x^2 → x^2, 1/(2πCX_C) → 2πCX_C.
      const open = balanced(token) ? -1 : unclosedOpen(token);
      if (open === -1 || start + open >= mark) break;
      token = token.slice(open + 1);
      start += open + 1;
    }
    // A mark needs a base before it and a script after it, and the run must close its brackets.
    if (mark <= start || mark + 1 >= start + token.length || !balanced(token)) continue;
    out += text.slice(copied, start) + powerOpen + token + powerClose;
    copied = start + token.length;
    searchFrom = Math.max(searchFrom, copied);
  }
  return out + text.slice(copied);
}

/**
 * A numeric fraction in prose: 3/4, 0.9/1.8 (decimals stay whole), 56.25/15² (the power belongs to the denominator).
 * It must not start or end inside a longer number or word.
 */
const proseFraction = /(?<![\p{L}\d]|\d\.)[-−]?\d+(?:\.\d+)?\/\d+(?:\.\d+)?[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]*(?![\p{L}\d]|\.\d)/u;
const wholeFraction = /^[-−]?\d+(?:\.\d+)?\/\d+(?:\.\d+)?[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]*$/u;
const proseWithFractions = new RegExp("(\\$[^$]+\\$|\\uE001[^\\uE002]*\\uE002|" + proseFraction.source + ")", "gu");

function splitParts(marked: string, fractions: boolean): MathPart[] {
  const pattern = fractions ? proseWithFractions : /(\uE001[^\uE002]*\uE002)/gu;
  return marked.split(pattern).filter(Boolean).map(part => {
    if (part.startsWith("$") && part.endsWith("$") && part.length > 1) return { text: part.slice(1, -1), math: true, literal: true };
    if (part.startsWith(powerOpen)) return { text: part.slice(1, -1), math: true, literal: false };
    if (fractions && wholeFraction.test(part)) return { text: part, math: true, literal: false };
    return { text: part, math: false, literal: false };
  });
}

/** Prose with formulas inside: explicit $…$ TeX, plain numeric fractions (decimals too), and powers and subscripts written in plain text. */
export function mathSegments(text: string): MathPart[] {
  if (!text.includes("$")) {
    text = text.replace(matrixLiteral, literal => { const tex = matrixTex(literal, false); return tex === null ? literal : "$" + tex + "$"; })
      .replace(/\(([A-Za-z\d²³⁴⁵⁻+−*· =]+)\)\/\(([A-Za-z\d²³⁴⁵⁻+−*· =]+)\)/g, (_, numerator: string, denominator: string) => `$\\dfrac{${optionTex(numerator)}}{${optionTex(denominator)}}$`);
  }
  // Powers and subscripts are marked outside explicit $…$ only, and before fractions are split out, so 2^(1/3) stays one formula.
  const marked = text.split(/(\$[^$]+\$)/g).map(piece => piece.startsWith("$") ? piece : markScripts(piece)).join("");
  return splitParts(marked, true);
}

/** How MathText shows a prompt or explanation: one formula, a leading formula with a Mongolian ending, or prose with formulas inside. */
export function mathParts(text: string): MathPart[] {
  if (formulaOnly(text)) return sentences(text);
  const lead = leadingMath(text);
  // The ending of a leading-formula prompt was plain text; only its powers and subscripts are typeset, nothing else changes.
  if (lead) return [...sentences(lead.math), ...splitParts(markScripts(lead.rest), false)];
  return mathSegments(text);
}

/**
 * A formula run that holds two sentences (f(x)=4^(8x−5)+33. f⁻¹(97)…) is two formulas with the full stop and space between
 * them as text: KaTeX drops spaces, so one formula would read "+33.f⁻¹(97)". A decimal point has no space after it.
 */
function sentences(math: string): MathPart[] {
  return math.split(/(\.\s+)/).map((piece, index) => ({ text: piece, math: index % 2 === 0, literal: false })).filter(part => part.text);
}

/**
 * Mongolian words in a Mathematics option (Арифметик; d=9 · x=… эсвэл x=… · Шийдгүй), with the spaces, hyphen and
 * punctuation around them. A word right after _ or inside another word is a subscript (C_экв) and stays in its formula.
 */
const optionWords = /((?:\s*-)?\s*(?<![_А-Яа-яӨөҮүЁё])[А-Яа-яӨөҮүЁё]+(?:[\s,;:-]+[А-Яа-яӨөҮүЁё]+)*[\s,;:.!?]*)/gu;
/**
 * How MathFormula shows a Mathematics option or answer. KaTeX refuses Mongolian words, so an option with words is split:
 * the words stay text and only the pieces between them that look like formulas (=, √, π, a power…) are typeset, the way
 * prose is. An option without words is one formula, as before.
 */
export function optionParts(text: string): MathPart[] {
  // split() puts the captured word runs at odd indexes; with none, the option is one formula.
  const pieces = cyrillic.test(text) && !text.includes("$") ? text.split(optionWords) : [text];
  if (pieces.length === 1) return [{ text, math: true, literal: false }];
  const parts: MathPart[] = [];
  pieces.forEach((piece, index) => {
    if (!piece) return;
    const math = index % 2 === 0 && (formulaSignal.test(piece) || /[\^_/]/.test(piece));
    const last = parts.at(-1);
    if (last && !last.math && !math) last.text += piece;
    else parts.push({ text: piece, math, literal: false });
  });
  return parts;
}
