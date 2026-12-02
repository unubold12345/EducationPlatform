import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { mathHtml, mathParts, optionParts, optionTex } from "../src/modules/exams/math-typesetting.ts";

const root = new URL("../", import.meta.url);
const disk = path => new URL(path, root).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const visible = html => html.replace(/<span class="katex-mathml">[\s\S]*?<\/span><span class="katex-html"/g, '<span class="katex-html"').replace(/<[^>]+>/g, "");

test("powers written as ^( ) or with several digits raise the whole exponent", () => {
  assert.equal(optionTex("10^(−7)"), "10^{-7}");
  assert.equal(optionTex("3×10^(−4)"), "3×10^{-4}");
  assert.equal(optionTex("7^2020"), "7^{2020}");
  assert.equal(optionTex("x^-1"), "x^{-1}");
  assert.equal(optionTex("2^x"), "2^x");
  assert.equal(optionTex("e^(2x)/2+C"), "e^{2x}/2+C");
  assert.equal(optionTex("2^(x^(2)+1)"), "2^{x^{2}+1}");
  assert.equal(optionTex("(log₃9)^(log₂7)"), "(\\log ₃9)^{\\log ₂7}");
});

test("a fraction inside a power stays inline, outside it still stacks", () => {
  assert.equal(optionTex("y^(1/3)"), "y^{1/3}");
  assert.equal(optionTex("1100e^(-14/5)"), "1100e^{-14/5}");
  assert.equal(optionTex("(1/3)^(1/4)"), "(\\dfrac{1}{3})^{1/4}");
  assert.equal(optionTex("8^(3/2)=16√2"), "8^{3/2}=16\\sqrt{2}");
});

test("subscripts in brackets, log bases and the symbols KaTeX rejected", () => {
  assert.equal(optionTex("log_(1/5)x"), "\\log _{1/5}x");
  assert.equal(optionTex("log_58"), "\\log _58");
  assert.equal(optionTex("log_√516"), "\\log _{\\sqrt{5}}16");
  assert.equal(optionTex("∛(5²)·5^(1/3)"), "\\sqrt[3]{5^{2}}·5^{1/3}");
  assert.equal(optionTex("∜7, ∛5"), "\\sqrt[4]{7}, \\sqrt[3]{5}");
  assert.equal(optionTex("2πfC"), "2\\pi fC");
  assert.equal(optionTex("f′(x)"), "f'(x)");
  assert.equal(optionTex("y″"), "y''");
  for (const formula of ["10^(−7)", "y^(1/3)", "log_√516", "∛(5²)·5^(1/3)", "X_C = 1/(2πfC)", "f′(x)=2/(2x−1)"]) assert.doesNotThrow(() => mathHtml(optionTex(formula)), formula);
  // An unclosed bracket is left as written (the formula component then shows the source text).
  assert.equal(optionTex("x^(2"), "x^(2");
});

test("powers inside Mongolian prose become formulas; the prose around them stays text", () => {
  assert.deepEqual(mathParts("Нэг ширхэг нунтаг талст 3×10^(−7) мг."), [
    { text: "Нэг ширхэг нунтаг талст ", math: false, literal: false },
    { text: "3×10^(−7)", math: true, literal: false },
    { text: " мг.", math: false, literal: false },
  ]);
  assert.deepEqual(mathParts("x^2-ийн утгыг ол"), [{ text: "x^2", math: true, literal: false }, { text: "-ийн утгыг ол", math: false, literal: false }]);
  // The fraction inside the power stays part of the same formula instead of being split out.
  assert.deepEqual(mathParts("Утга нь 2^(1/3) байна"), [
    { text: "Утга нь ", math: false, literal: false },
    { text: "2^(1/3)", math: true, literal: false },
    { text: " байна", math: false, literal: false },
  ]);
  // Brackets around a run that do not belong to it stay prose: (жишээ нь 2^x)
  assert.deepEqual(mathParts("(жишээ нь 2^x) гэж бич"), [
    { text: "(жишээ нь ", math: false, literal: false },
    { text: "2^x", math: true, literal: false },
    { text: ") гэж бич", math: false, literal: false },
  ]);
});

test("subscripts: Mongolian and max/min words set upright, digit runs and log bases", () => {
  assert.equal(optionTex("C_экв"), "C_{\\text{экв}}");
  assert.equal(optionTex("F_ү=μN"), "F_{\\text{ү}}=μN");
  assert.equal(optionTex("h_max=υ²/2g"), "h_{\\text{max}}=υ^{2}/2g");
  assert.equal(optionTex("U_12"), "U_{12}");
  assert.equal(optionTex("x_1+x_2"), "x_1+x_2");
  assert.equal(optionTex("N_A"), "N_A");
  // The papers write log base 7 of 10 as log_710; a bracket after the digits means they are all the base.
  assert.equal(optionTex("log_710"), "\\log _710");
  assert.equal(optionTex("log_10(20)"), "\\log _{10}(20)");
  for (const formula of ["C_экв", "F_ү=μN", "h_max=υ²/2g", "U_гар/(U−U_гар)", "log_10(20)", "E_эхний − E_эцсийн"]) assert.doesNotThrow(() => mathHtml(optionTex(formula)), formula);
});

test("subscripts inside Mongolian prose become formulas; blanks and snake_case stay text", () => {
  assert.deepEqual(mathParts("хэдэн атом вэ? (N_A = 6·10²³ моль⁻¹)"), [
    { text: "хэдэн атом вэ? (", math: false, literal: false },
    { text: "N_A", math: true, literal: false },
    { text: " = 6·10²³ моль⁻¹)", math: false, literal: false },
  ]);
  // A Mongolian word right after _ is the subscript; a suffix after a hyphen stays prose.
  assert.deepEqual(mathParts("Хүчдэл U_гар-ын утга, C_экв·U"), [
    { text: "Хүчдэл ", math: false, literal: false },
    { text: "U_гар", math: true, literal: false },
    { text: "-ын утга, ", math: false, literal: false },
    { text: "C_экв·U", math: true, literal: false },
  ]);
  // A bracket or bar the run did not open stays with the prose around it.
  assert.deepEqual(mathParts("тул f = 1/(2πCX_C) болно"), [
    { text: "тул f = 1/(", math: false, literal: false },
    { text: "2πCX_C", math: true, literal: false },
    { text: ") болно", math: false, literal: false },
  ]);
  assert.deepEqual(mathParts("энерги hf = |E_эхний − E_эцсийн|; иймд"), [
    { text: "энерги hf = |", math: false, literal: false },
    { text: "E_эхний", math: true, literal: false },
    { text: " − ", math: false, literal: false },
    { text: "E_эцсийн", math: true, literal: false },
    { text: "|; иймд", math: false, literal: false },
  ]);
  for (const prose of ["Нэр file_name гэж бич", "Хоосон зай ____ бөглө", "Үг is____ байна"]) {
    assert.deepEqual(mathParts(prose), [{ text: prose, math: false, literal: false }], prose);
  }
});

test("decimals stay whole in a fraction, a power stays on the denominator, a binary minus stays outside", () => {
  assert.equal(optionTex("6/0.4"), "\\dfrac{6}{0.4}");
  assert.equal(optionTex("6.28/10"), "\\dfrac{6.28}{10}");
  assert.equal(optionTex("72·1.2/0.9"), "72·\\dfrac{1.2}{0.9}");
  assert.equal(optionTex("√(10/0.625)"), "\\sqrt{\\dfrac{10}{0.625}}");
  assert.equal(optionTex("10/4²"), "\\dfrac{10}{4^{2}}");
  assert.equal(optionTex("50/2.5²"), "\\dfrac{50}{2.5^{2}}");
  assert.equal(optionTex("3/10^(−7)"), "\\dfrac{3}{10^{-7}}");
  assert.equal(optionTex("6−1/3"), "6-\\dfrac{1}{3}");
  assert.equal(optionTex("−1/3"), "\\dfrac{-1}{3}");
  assert.equal(optionTex("x=−1/3"), "x=\\dfrac{-1}{3}");
  // A multiple of π stays whole on top: 5 beside π/6 reads as a mixed number.
  assert.equal(optionTex("2π/3"), "\\dfrac{2\\pi}{3}");
  assert.equal(optionTex("x=3π+5π/6+2πn"), "x=3\\pi+\\dfrac{5\\pi}{6}+2\\pi n");
  assert.equal(optionTex("−π/2"), "-\\dfrac{\\pi}{2}");
  // A subscript slot is not a power: it never joins a denominator.
  assert.equal(optionTex("1/2·U_12"), "\\dfrac{1}{2}·U_{12}");
});

test("numeric fractions in prose keep their decimals and powers; commas still separate", () => {
  assert.deepEqual(mathParts("Хариу нь 6/0.4 Гц, 90·0.9/1.8 ба 56.25/15² байна."), [
    { text: "Хариу нь ", math: false, literal: false },
    { text: "6/0.4", math: true, literal: false },
    { text: " Гц, 90·", math: false, literal: false },
    { text: "0.9/1.8", math: true, literal: false },
    { text: " ба ", math: false, literal: false },
    { text: "56.25/15²", math: true, literal: false },
    { text: " байна.", math: false, literal: false },
  ]);
  assert.deepEqual(mathParts("Огтлол (0,99/2) ба {0,12/7} байна"), [
    { text: "Огтлол (0,", math: false, literal: false },
    { text: "99/2", math: true, literal: false },
    { text: ") ба {0,", math: false, literal: false },
    { text: "12/7", math: true, literal: false },
    { text: "} байна", math: false, literal: false },
  ]);
});

test("function names are upright operators; longer words that contain one are not", () => {
  assert.equal(optionTex("2cos(15x)sin(2x)=0"), "2\\cos (15x)\\sin (2x)=0");
  assert.equal(optionTex("−cosx+cos3x/3"), "-\\cos x+\\cos 3x/3");
  assert.equal(optionTex("ln|x|+lg100"), "\\ln |x|+\\lg 100");
  assert.equal(optionTex("tgx+ctgx"), "\\operatorname{tg}x+\\operatorname{ctg}x");
  assert.equal(optionTex("arcsin(1/2)"), "\\arcsin (\\dfrac{1}{2})");
  assert.equal(optionTex("sin²x"), "\\sin ^{2}x");
  assert.equal(optionTex("13t<limit"), "13t<limit");
  assert.equal(optionTex("cosine"), "cosine");
  for (const formula of ["2cos(15x)sin(2x)=0", "tgx+ctgx", "(log₃9)^(log₂7)", "sin²x+cos²x=1", "log_√516"]) assert.doesNotThrow(() => mathHtml(optionTex(formula)), formula);
});

test("formulas KaTeX refused: nested roots, roots over letters, ½, barred letters, ∪, %, set braces and ∅", () => {
  assert.equal(optionTex("X=√(3√(5√(3√(5…))))"), "X=\\sqrt{3\\sqrt{5\\sqrt{3\\sqrt{5…}}}}");
  assert.equal(optionTex("y=√((x−6)/(x−1))"), "y=\\sqrt{(x-6)/(x-1)}");
  assert.equal(optionTex("√((−3)²)"), "\\sqrt{(-3)^{2}}");
  assert.equal(optionTex("√(4+√15)"), "\\sqrt{4+\\sqrt{15}}");
  assert.equal(optionTex("√(a+b+2√ab)=√a+√b"), "\\sqrt{a+b+2\\sqrt{ab}}=\\sqrt{a}+\\sqrt{b}");
  assert.equal(optionTex("∫(x+3)/√x dx"), "∫(x+3)/\\sqrt{x} dx");
  assert.equal(optionTex("∛(x+1)+∜16"), "\\sqrt[3]{x+1}+\\sqrt[4]{16}");
  assert.equal(optionTex("mgh + ½mv²"), "mgh + \\dfrac{1}{2}mv^{2}");
  assert.equal(optionTex("(A + B)·(Ā + B)"), "(A + B)·(\\bar{A} + B)");
  assert.equal(optionTex("(2/3)·n·Ē"), "(\\dfrac{2}{3})·n·\\bar{E}");
  assert.equal(optionTex("|A∪B|=14"), "|A\\cup B|=14");
  assert.equal(optionTex("η = 40 %"), "η = 40 \\%");
  assert.equal(optionTex("A={1,…,101}"), "A=\\{1,…,101\\}");
  // Typed TeX keeps its braces as groups.
  assert.equal(optionTex("x = \\frac{1}{2}"), "x = \\frac{1}{2}");
  assert.equal(optionTex("∅"), "\\varnothing");
  assert.equal(optionTex("(0; 3) ∪ (3; +∞)"), "(0;\\, 3) \\cup (3;\\, +\\infty)");
  // A stray √ with nothing to cover is the radical sign, never a raw glyph KaTeX refuses.
  assert.equal(optionTex("√"), "\\surd ");
  for (const formula of ["X=√(3√(5√(3√(5…))))", "√(a+b+2√ab)=√a+√b", "mgh + ½mv0² = ½mv²", "(A + B)·(Ā + B)", "|A∪B|=14", "η = 40 %", "A={1,…,101}, B={9", "∅", "√"]) {
    assert.doesNotThrow(() => mathHtml(optionTex(formula)), formula);
  }
});

test("a Mathematics option with Mongolian words: the words stay text, formulas between them are typeset", () => {
  assert.deepEqual(optionParts("Арифметик; d=9"), [
    { text: "Арифметик; ", math: false, literal: false },
    { text: "d=9", math: true, literal: false },
  ]);
  assert.deepEqual(optionParts("x=3π+π/6+2πn эсвэл x=3π+5π/6+2πn"), [
    { text: "x=3π+π/6+2πn", math: true, literal: false },
    { text: " эсвэл ", math: false, literal: false },
    { text: "x=3π+5π/6+2πn", math: true, literal: false },
  ]);
  // Pieces without a formula sign (180°, Oy, x) stay in the text around them.
  assert.deepEqual(optionParts("Дотоод өнцгүүдийн нийлбэр 180°"), [{ text: "Дотоод өнцгүүдийн нийлбэр 180°", math: false, literal: false }]);
  assert.deepEqual(optionParts("Oy тэнхлэгийн тэгш хэм"), [{ text: "Oy тэнхлэгийн тэгш хэм", math: false, literal: false }]);
  assert.deepEqual(optionParts("Шийдгүй"), [{ text: "Шийдгүй", math: false, literal: false }]);
  // No words, or a Mongolian subscript: one formula, as before.
  assert.deepEqual(optionParts("x=3π−π/6+2πn"), [{ text: "x=3π−π/6+2πn", math: true, literal: false }]);
  assert.deepEqual(optionParts("C_экв·U"), [{ text: "C_экв·U", math: true, literal: false }]);
});

test("whole formulas, leading formulas, explicit TeX and plain fractions keep their old handling", () => {
  assert.deepEqual(mathParts("y^(1/3)"), [{ text: "y^(1/3)", math: true, literal: false }]);
  assert.deepEqual(mathParts("(5^(x+2)−125)/(5^(2x)−25)=5/(6) тэгшитгэлийг бод."), [
    { text: "(5^(x+2)−125)/(5^(2x)−25)=5/(6)", math: true, literal: false },
    { text: " тэгшитгэлийг бод.", math: false, literal: false },
  ]);
  assert.deepEqual(mathParts("Томьёо $x^2$ ба 5/6 хэсэг"), [
    { text: "Томьёо ", math: false, literal: false },
    { text: "x^2", math: true, literal: true },
    { text: " ба ", math: false, literal: false },
    { text: "5/6", math: true, literal: false },
    { text: " хэсэг", math: false, literal: false },
  ]);
  assert.deepEqual(mathParts("Энгийн өгүүлбэр"), [{ text: "Энгийн өгүүлбэр", math: false, literal: false }]);
});

test("a formula run of two sentences keeps its full stop and space; a decimal point does not split it", () => {
  assert.deepEqual(mathParts("f(x)=4^(8x−5)+33. f⁻¹(97)-ийг ол."), [
    { text: "f(x)=4^(8x−5)+33", math: true, literal: false },
    { text: ". ", math: false, literal: false },
    { text: "f⁻¹(97)", math: true, literal: false },
    { text: "-ийг ол.", math: false, literal: false },
  ]);
  assert.deepEqual(mathParts("x=0.5+2.25"), [{ text: "x=0.5+2.25", math: true, literal: false }]);
  assert.equal(mathParts("A = ηQ1 = 0.3·100 = 30. Q2 = Q1 − A = 70 кЖ.").filter(part => part.math).length, 2);
});

test("nested lists are matrices, letters and column vectors included; a ragged list is left as it is", () => {
  assert.equal(optionTex("[[0,−1],[1,0]]"), "\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}");
  assert.equal(optionTex("A=[[x,−3],[−2,y]]"), "A=\\begin{pmatrix}x&-3\\\\-2&y\\end{pmatrix}");
  assert.equal(optionTex("A[[x],[y]]=[[3],[−3]]"), "A\\begin{pmatrix}x\\\\y\\end{pmatrix}=\\begin{pmatrix}3\\\\-3\\end{pmatrix}");
  assert.equal(optionTex("[[x^2,1],[0,x]]"), "\\begin{pmatrix}x^2&1\\\\0&x\\end{pmatrix}");
  assert.equal(optionTex("[[1,2],[3]]"), "[[1,2],[3]]");
  // A row matrix times a column matrix (2019 Q2).
  assert.equal(optionTex("[[−3, 2]]·[[4],[5]]"), "\\begin{pmatrix}-3&2\\end{pmatrix}·\\begin{pmatrix}4\\\\5\\end{pmatrix}");
  assert.doesNotThrow(() => mathHtml(optionTex("[[−3, 2]]·[[4],[5]]")));
  const prompt = mathParts("A=[[x,−3],[−2,y]], A−3A⁻¹=5I. x²+y²-г ол.");
  assert.equal(optionTex(prompt[0].text), "A=\\begin{pmatrix}x&-3\\\\-2&y\\end{pmatrix}, A-3A^{-1}=5I");
  assert.doesNotThrow(() => mathHtml(optionTex(prompt[0].text)));
  const prose = mathParts("(3,1),(1,4) төгсгөлтэй хэрчмийг [[0,−1],[1,0]] матрицаар хувиргана.");
  assert.deepEqual(prose.filter(part => part.math).map(part => part.text), ["\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}"]);
});

test("no ЭЕШ maths or physics text shows a raw caret or subscript, a split decimal fraction, an italic log or sin, or is refused by KaTeX", () => {
  // A fraction cut out of a decimal (6/0 then .4, 6. then 28/10), a power on a whole fraction, a function name left italic.
  const badTex = /\\dfrac\{[^{}]*\}\{[^{}]*\}(?:\.\d|\^)|\d\.\\dfrac|(?<![\\A-Za-z{])(?:log|ln|lg|sin|cos|tan|cot|tg|ctg)(?![A-Za-z]{2})/;
  const render = (text, option) => {
    const parts = option ? optionParts(text) : mathParts(text);
    return parts.map((part, index) => {
      if (!part.math) return part.text;
      const tex = part.literal ? part.text : optionTex(part.text);
      // The same split in prose: a decimal or a power left in the text beside a fraction.
      const before = parts[index - 1], after = parts[index + 1];
      const splitInProse = (before && !before.math && /\d\.$/.test(before.text)) || (after && !after.math && /^(?:\.\d|[⁰¹²³⁴⁵⁶⁷⁸⁹])/.test(after.text));
      if (splitInProse || badTex.test(tex)) return "SPLIT " + part.text;
      try { return visible(mathHtml(tex)); } catch { return "REJECTED " + part.text; }
    }).join("");
  };
  const problems = [];
  for (const subject of ["math", "physics"]) {
    for (const file of readdirSync(disk("assets/entrance-mocks/" + subject))) {
      const paper = JSON.parse(readFileSync(disk("assets/entrance-mocks/" + subject + "/" + file), "utf8"));
      const texts = [...(paper.groups ?? []).map(group => [group.instructions, false])];
      for (const question of paper.questions ?? []) {
        texts.push([question.prompt, false], [question.explanation, false]);
        if (subject === "math") texts.push(...(question.options ?? []).map(option => [option, true]), [question.answerDisplay, true]);
      }
      for (const [text, option] of texts) {
        if (!text) continue;
        const shown = render(text, option);
        if (/\^|_[(\dA-Za-zА-Яа-яӨөҮү√]|REJECTED|SPLIT/.test(shown)) problems.push(file + ": " + text.slice(0, 80));
      }
    }
  }
  assert.deepEqual(problems, []);
});
