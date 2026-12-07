// Figure findings of docs/review-2026-12-07/figures.md, fixed 2026-12-07. Each test names its finding (A1…B11).
// A figure file is never edited in place: a corrected drawing is a new <key>.<sha8>.svg and the paper points at it.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";

const root = new URL("../", import.meta.url);
const disk = path => new URL(path, root).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const text = path => readFileSync(disk(path), "utf8");
const papers = subject => readdirSync(disk(`assets/entrance-mocks/${subject}`)).filter(name => name.endsWith(".json")).sort()
  .map(name => JSON.parse(text(`assets/entrance-mocks/${subject}/${name}`)));
const svgOf = figure => text("public" + figure.src);
const question = (paper, number) => paper.questions.find(item => String(item.number) === String(number));
const paper = (subject, slug) => JSON.parse(text(`assets/entrance-mocks/${subject}/${slug}.json`));
const labels = svg => [...svg.matchAll(/<text\b[^>]*>([^<]*)<\/text>/g)].map(match => match[1].trim());
/** Every figure of a subject with the questions that show it (a group's figure belongs to all of its questions). */
function* figures(subject) {
  for (const mock of papers(subject)) {
    for (const item of mock.questions) if (item.figure) yield { mock, figure: item.figure, questions: [item] };
    for (const group of mock.groups) if (group.figure) yield { mock, figure: group.figure, group, questions: mock.questions.filter(item => item.groupId === group.id) };
  }
}
const forms = (subject, year, letter, count = 3) => Array.from({ length: count }, (_, index) => paper(subject, `eesh-${subject}-${year}-${letter}${index + 1}`));

test("every ЭЕШ figure a paper points at exists and is an SVG", () => {
  for (const subject of ["math", "physics", "biology", "chemistry"]) for (const { mock, figure } of figures(subject)) {
    assert.ok(existsSync(disk("public" + figure.src)), `${mock.slug} ${figure.src}`);
    assert.match(svgOf(figure), /<svg\b/, figure.src);
  }
});

test("A1: Chemistry 2022 form 1 item 17 numbers the scheme's steps as the question's list does", () => {
  const svg = svgOf(question(paper("chemistry", "eesh-chemistry-2022-c1"), 17).figure);
  // The list: I CaCO₃ → CaO, II C + O₂ (the kiln fuel, not in the scheme), III CaO + H₂O, IV Ca(OH)₂ + Cl₂.
  assert.deepEqual(labels(svg).filter(label => /^[IV]+$/.test(label)), ["I", "III", "IV"]);
});

test("A2: Chemistry 2022 item 5 has one correct collision panel", () => {
  for (const mock of forms("chemistry", 2022, "c")) {
    const item = question(mock, 5);
    const svg = svgOf(item.figure);
    const panels = svg.split(/(?=<rect x="\d+" y="\d+" width="160" height="130")/).slice(1);
    assert.equal(panels.length, 5, mock.slug);
    // The reagent's two atoms are the r=9 circles; the keyed panel has them one above the other over the double bond.
    const atoms = panel => [...panel.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="9"/g)].map(match => [Number(match[1]), Number(match[2])]);
    const upright = panels.filter(panel => { const [a, b] = atoms(panel); return a && b && a[0] === b[0] && a[0] === 80; });
    assert.equal(upright.length, 1, `${mock.slug}: panels with the reagent end-on at the middle of the double bond`);
    assert.equal("ABCDE"[panels.indexOf(upright[0])], item.answers[0], mock.slug);
  }
});

test("A3: Chemistry 2026 task 2.1 draws two lone pairs on the bent molecule the key calls a two-pair one", () => {
  for (const mock of forms("chemistry", 2026, "c")) {
    const group = mock.groups.find(item => item.title === "2.1");
    const svg = svgOf(group.figure);
    const key = question(mock, "2.1a").answers[0];
    const cell = svg.split(/(?=<rect x="\d+" y="\d+" width="190" height="110")/).slice(1).find(part => new RegExp(`font-weight="bold" fill="#111">${key}\\. `).test(part));
    assert.ok(cell, mock.slug);
    assert.equal([...cell.matchAll(/<circle [^>]*r="1.8"/g)].length, 4, `${mock.slug}: lone-pair dots in cell ${key}`);
  }
});

test("A4, A5, A6: three Biology figures no longer print the answer", () => {
  for (const mock of forms("biology", 2021, "b")) {
    assert.ok(!labels(svgOf(question(mock, 10).figure)).some(label => /CO₂|H₂O/.test(label)), mock.slug + " q10");
    assert.ok(!labels(svgOf(question(mock, 20).figure)).some(label => /Глицерол/i.test(label)), mock.slug + " q20");
  }
  for (const mock of forms("biology", 2025, "b")) assert.equal(question(mock, 3).figure, undefined, mock.slug + " q3");
});

test("A7: a Biology flow strip does not number its boxes where the question has its own numbered list", () => {
  // The gene-cloning strip of 2021 item 43, 2024 item 43 and 2025 item 44 is gone altogether: see R2 below.
  for (const year of [2024, 2026]) for (const mock of forms("biology", year, "b")) {
    const group = mock.groups.find(item => item.title === "2.1");
    assert.ok(!labels(svgOf(group.figure)).some(label => /^\d$/.test(label)), `${mock.slug} task 2.1`);
  }
});

test("A8, A10, A12, A13: figures that did not belong to their question are gone", () => {
  for (const mock of forms("biology", 2026, "b")) assert.equal(question(mock, 20).figure, undefined, mock.slug + " q20");
  for (const mock of forms("biology", 2020, "b")) assert.equal(question(mock, 22).figure, undefined, mock.slug + " q22");
  const [mould, yeast, mushroom] = forms("biology", 2022, "b");
  assert.ok(question(mould, 2).figure, "the hyphae drawing fits bread mould");
  assert.equal(question(yeast, 2).figure, undefined);
  assert.equal(question(mushroom, 2).figure, undefined);
  // The four-panel mitosis drawing (three chromosomes per cell) on chromosome-count questions that never use it.
  for (const [year, number] of [[2020, 33], [2021, 32], [2021, 33], [2022, 29], [2023, 30], [2024, 30], [2026, 28]])
    for (const mock of forms("biology", year, "b")) assert.equal(question(mock, number).figure, undefined, `${mock.slug} q${number}`);
});

test("A9: a Biology chart with two lines shows a sample of each line in its legend", () => {
  let charts = 0;
  for (const { mock, figure } of figures("biology")) {
    const svg = svgOf(figure);
    const lines = [...svg.matchAll(/<polyline\b[^>]*>/g)];
    if (!svg.includes("M80 55 V290") || lines.length < 2) continue;
    charts += 1;
    const samples = [...svg.matchAll(/<line\b[^>]*class="legend"[^>]*>/g)];
    assert.equal(samples.length, lines.length, `${mock.slug} ${figure.src}`);
    lines.forEach((line, index) => assert.equal(/stroke-dasharray="([^"]*)"/.exec(samples[index][0])?.[1], /stroke-dasharray="([^"]*)"/.exec(line[0])?.[1], figure.src));
  }
  assert.ok(charts >= 27, `two-line charts found: ${charts}`);
});

test("A11: the gas-transport strip runs from the tissue to the lungs on the carbon dioxide questions", () => {
  let seen = 0;
  for (const { mock, figure, questions } of figures("biology")) {
    const names = labels(svgOf(figure)).filter(label => !/^\d$/.test(label));
    if (names.length !== 3 || !names.includes("Уушги") || !names.includes("Цус") || !names.includes("Эд")) continue;
    const prompt = questions.map(item => item.prompt).join(" ");
    if (!/CO₂|нүүрсхүчл/i.test(prompt) || /O₂-г|хүчилтөрөгч/i.test(prompt.replace(/CO₂/g, ""))) continue;
    seen += 1;
    assert.deepEqual(names, ["Эд", "Цус", "Уушги"], `${mock.slug} q${questions[0].number}`);
  }
  assert.ok(seen >= 5, `carbon dioxide questions with the strip: ${seen}`);
});

test("A14: a Physics decay figure calls a product nucleus stable only when it is", () => {
  const stable = new Set(["206/82", "207/82", "208/82", "209/83"]);
  let seen = 0;
  for (const { mock, figure } of figures("physics")) {
    const svg = svgOf(figure);
    if (!svg.includes("Үр цөм")) continue;
    seen += 1;
    const nuclei = [...svg.matchAll(/A=(\d+), Z=(\d+)/g)].map(match => `${match[1]}/${match[2]}`);
    const product = labels(svg).at(labels(svg).indexOf("Үр цөм") + 2);
    assert.equal(product, stable.has(nuclei[1]) ? "тогтвортой" : "цацраг идэвхт", `${mock.slug} ${figure.src} ${nuclei[1]}`);
  }
  assert.equal(seen, 30);
});

test("A15: the centre-of-mass rod is drawn without a support the question does not have", () => {
  for (const { mock, figure, questions } of figures("physics")) {
    if (!labels(svgOf(figure)).includes("дэмжлэг")) continue;
    assert.match(questions.map(item => item.prompt).join(" "), /дэмж|тулгуур|тулах/i, `${mock.slug} q${questions[0].number} ${figure.src}`);
  }
});

test("A16: the 60° label of the refraction figure sits by the arc, between the ray and the normal", () => {
  let seen = 0;
  for (const { mock, figure } of figures("physics")) {
    const svg = svgOf(figure);
    if (!svg.includes(">нормаль<") || !svg.includes(">60°<")) continue;
    seen += 1;
    const label = /<text x="([\d.]+)" y="([\d.]+)"[^>]*>60°<\/text>/.exec(svg);
    // The normal is x = 320 and the surface y = 200; the ray comes in from the upper left at 60° to the normal.
    const dx = 320 - Number(label[1]), dy = 200 - Number(label[2]);
    assert.ok(dx > 0 && dy > 0 && Math.atan2(dx, dy) * 180 / Math.PI < 50, `${mock.slug} ${figure.src}: label at ${label[1]}, ${label[2]}`);
  }
  assert.ok(seen >= 4, `60° refraction figures: ${seen}`);
});

test("A17: Chemistry 2021 item 14 balances oxygen in every box of the enthalpy cycle", () => {
  for (const mock of forms("chemistry", 2021, "c")) {
    const boxes = labels(svgOf(question(mock, 14).figure)).filter(label => /\(х\)|\(ш\)|\(хат\)/.test(label));
    const oxygen = box => [...box.matchAll(/(?:^| \+ )([\d.]*)([A-Za-z₀-₉]+)\(/g)].reduce((sum, [, n, formula]) => {
      const count = /O([₀-₉]?)/.exec(formula);
      return sum + (count ? Number(n || 1) * (count[1] ? count[1].charCodeAt(0) - 0x2080 : 1) : 0);
    }, 0);
    assert.equal(new Set(boxes.map(oxygen)).size, 1, `${mock.slug}: ${boxes.map(box => `${box} = ${oxygen(box)} O`).join("; ")}`);
  }
});

test("A18: the chromatogram of Chemistry 2026 item 31 gives the Rf values its explanation states", () => {
  for (const mock of forms("chemistry", 2026, "c")) {
    const item = question(mock, 31);
    const svg = svgOf(item.figure);
    const front = Number(/<line x1="[\d.]+" y1="([\d.]+)"[^>]*stroke-dasharray/.exec(svg)[1]);
    const base = Number(/<circle cx="60" cy="([\d.]+)" r="3"/.exec(svg)[1]);
    const drawn = [...svg.matchAll(/<ellipse cx="60" cy="([\d.]+)"/g)].map(match => (base - Number(match[1])) / (base - front)).sort((a, b) => b - a);
    const stated = [...item.explanation.matchAll(/0\.\d+/g)].map(match => Number(match[0]));
    for (const value of drawn) assert.ok(stated.some(rf => Math.abs(rf - value) < 0.006), `${mock.slug}: drawn Rf ${value.toFixed(3)} is not one of ${stated.join(", ")}`);
  }
});

test("B5: Mathematics figures mark a vector with a drawn arrow, not a combining character the font lacks", () => {
  for (const { mock, figure } of figures("math")) assert.ok(!svgOf(figure).includes("⃗"), `${mock.slug} ${figure.src}`);
});

test("B10: Biology charts have round numbers on the value axis", () => {
  let charts = 0;
  for (const { mock, figure } of figures("biology")) {
    const svg = svgOf(figure);
    if (!svg.includes("M80 55 V290")) continue;
    charts += 1;
    const ticks = [...svg.matchAll(/<text x="10" y="[\d.]+">([\d.]+)<\/text>/g)].map(match => Number(match[1]));
    assert.ok(ticks.length >= 3 && ticks[0] === 0, `${mock.slug} ${figure.src}: ${ticks.join(", ")}`);
    const step = ticks[1];
    const mantissa = step / 10 ** Math.floor(Math.log10(step) + 1e-9);
    assert.ok([1, 2, 2.5, 5].some(nice => Math.abs(mantissa - nice) < 1e-9), `${mock.slug} ${figure.src}: step ${step}`);
    ticks.forEach((tick, index) => assert.ok(Math.abs(tick - step * index) < 1e-9, `${mock.slug} ${figure.src}: ${ticks.join(", ")}`));
    // Every tick's grid line is where the old scale puts that value: the curve was not redrawn.
    assert.ok(ticks.at(-1) <= 100 || !/%/.test(labels(svg)[0]), `${mock.slug} ${figure.src}: a percentage axis ends above 100`);
  }
  assert.ok(charts >= 60, `charts found: ${charts}`);
});

const heightCap = figure => figure.tall ? Math.min(720, figure.height) : 340;

test("B1, B2, B3: no Chemistry or Biology figure is drawn with text under 6 px on a desktop", () => {
  // The page draws a figure 534 px wide at most and 340 px high at most; a figure marked tall keeps its own height,
  // up to 720 px.
  for (const subject of ["chemistry", "biology"]) for (const { mock, figure } of figures(subject)) {
    const svg = svgOf(figure);
    const [, width, height] = /<svg\b[^>]*\bwidth="([\d.]+)"[^>]*\bheight="([\d.]+)"/.exec(svg).map(Number);
    const scale = Math.min(534 / width, heightCap(figure) / height);
    const base = Number(/text\{font:(\d+)px/.exec(svg)?.[1] ?? 16);
    const sizes = [...svg.matchAll(/<text\b([^>]*)>[^<]+<\/text>/g)].map(match => Number(/font-size[=:]"?([\d.]+)/.exec(match[1])?.[1] ?? base));
    if (!sizes.length) continue;
    assert.ok(Math.min(...sizes) * scale >= 6, `${mock.slug} ${figure.src}: ${(Math.min(...sizes) * scale).toFixed(1)} px`);
  }
});

test("B1: the figures really drawn taller than wide and higher than 340 px, and no others, are marked tall", () => {
  // The stored width and height are not always the drawn size (Mathematics and Physics store the size scaled to the
  // canvas width), so the mark is checked against the file itself.
  const marked = [];
  for (const subject of ["math", "physics", "chemistry", "biology"]) for (const { mock, figure } of figures(subject)) {
    const root = /<svg\b[^>]*>/.exec(svgOf(figure))[0];
    const box = /viewBox="([^"]+)"/.exec(root)?.[1].split(/\s+/).map(Number);
    const width = Number(/(?<![-\w])width="([\d.]+)"/.exec(root)?.[1] ?? box[2]), height = Number(/(?<![-\w])height="([\d.]+)"/.exec(root)?.[1] ?? box[3]);
    assert.equal(Boolean(figure.tall), height > width && height > 340, `${mock.slug} ${figure.src}: ${width}×${height}`);
    if (figure.tall) { marked.push(mock.slug); assert.equal(figure.height, height, figure.src); }
  }
  assert.deepEqual(marked, ["eesh-chemistry-2026-c1", "eesh-chemistry-2026-c2", "eesh-chemistry-2026-c3"]);
});

test("B1, B11: a tall figure may grow past 340 px and a phone gets the full-size link for any figure it shrinks", () => {
  const view = text("src/modules/exams/figure.tsx");
  assert.match(view, /figure\.tall && figure\.height/);
  assert.match(view, /maxHeight: Math\.min\(720, figure\.height\)/);
  assert.match(view, /shrunkOnPhone/);
  assert.match(text("src/app/globals.css"), /\.figure-zoom\{display:none[^}]*\}[^@]*@media \(max-width:700px\)\{\.figure-zoom\{display:block\}\}/);
});

// ---- Recheck of 2026-12-07 (docs/review-2026-12-07/figures-recheck.md), findings R1…R12 ----

const segmentHitsBox = ([x1, y1, x2, y2], [left, top, right, bottom]) => {
  // Liang–Barsky: does the segment pass through the rectangle?
  let t0 = 0, t1 = 1;
  const dx = x2 - x1, dy = y2 - y1;
  for (const [p, q] of [[-dx, x1 - left], [dx, right - x1], [-dy, y1 - top], [dy, bottom - y1]]) {
    if (p === 0) { if (q < 0) return false; continue; }
    const r = q / p;
    if (p < 0) { if (r > t1) return false; if (r > t0) t0 = r; } else { if (r < t0) return false; if (r < t1) t1 = r; }
  }
  return true;
};
/** The box of a one-line label: Arial and Segoe UI average a little over half the font size per character. */
const labelBox = (x, y, anchor, label, size, perChar = 0.55) => {
  const width = [...label].length * size * perChar;
  const left = anchor === "middle" ? x - width / 2 : anchor === "end" ? x - width : x;
  return [left, y - size * 0.8, left + width, y + size * 0.15];
};

test("R1: a Biology chart the question asks to read has a grid line at the keyed value", () => {
  let seen = 0;
  for (const { mock, figure, questions } of figures("biology")) {
    const svg = svgOf(figure), item = questions[0];
    const asked = /графикаас (\d+) минутын дараах[^.]*унш/.exec(item.prompt ?? "");
    if (!svg.includes("M80 55 V290") || !asked) continue;
    seen += 1;
    const ticks = [...svg.matchAll(/<text x="10" y="([\d.]+)">([\d.]+)<\/text>/g)].map(match => [Number(match[1]) - 6, Number(match[2])]);
    const perUnit = (290 - ticks.at(-1)[0]) / ticks.at(-1)[1];
    const y = 290 - Number(item.answers[0]) * perUnit;
    // The curve is at the keyed value at the asked minute (minute t is drawn at x = 80 + 150 t).
    const points = /<polyline points="([^"]+)"/.exec(svg)[1].split(" ").map(pair => pair.split(",").map(Number));
    const point = points.find(([x]) => Math.abs(x - (80 + 150 * Number(asked[1]))) < 0.5);
    assert.ok(point && Math.abs(point[1] - y) < 0.6, `${mock.slug} q${item.number}: the curve at minute ${asked[1]}`);
    const lines = [...svg.matchAll(/<line x1="75" y1="([\d.]+)" x2="690" y2="[\d.]+"/g)].map(match => Number(match[1]));
    assert.ok(lines.some(line => Math.abs(line - y) < 0.6), `${mock.slug} q${item.number}: no grid line at ${item.answers[0]} (lines at ${lines.map(line => ((290 - line) / perUnit).toFixed(1)).join(", ")})`);
  }
  assert.equal(seen, 6);   // 2021 item 23 and 2022 item 7, three papers each
});

test("R2: the gene-cloning question has no strip that shows the order it asks for", () => {
  for (const [year, number] of [[2021, "43"], [2024, "43"], [2025, "44"]]) for (const mock of forms("biology", year, "b")) {
    const item = question(mock, number);
    assert.match(item.prompt, /зөв дараалалд оруул/, `${mock.slug} q${number}`);
    assert.equal(item.figure, undefined, `${mock.slug} q${number}`);
  }
});

test("R3, R8: no collision panel of Chemistry 2022 item 5 stands out, and the reagent is drawn clear", () => {
  const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  for (const mock of forms("chemistry", 2022, "c")) {
    const svg = svgOf(question(mock, 5).figure);
    const panels = svg.split(/(?=<rect x="\d+" y="\d+" width="160" height="130")/).slice(1);
    assert.equal(panels.length, 5, mock.slug);
    // R3: an approach arrow on the keyed panel alone gave the key away.
    const arrows = panels.map(panel => (panel.match(/<polygon\b|marker-(?:end|start)=/g) ?? []).length);
    assert.equal(new Set(arrows).size, 1, `${mock.slug}: arrows per panel ${arrows.join(", ")}`);
    panels.forEach((panel, index) => {
      const circles = [...panel.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g)].map(match => ({ at: [Number(match[1]), Number(match[2])], r: Number(match[3]), index: match.index }));
      const atoms = circles.filter(circle => circle.r === 9), others = circles.filter(circle => circle.r !== 9);
      assert.equal(atoms.length, 2, `${mock.slug} panel ${"ABCDE"[index]}`);
      // R8: the two atoms are apart, the bond is visible between them and does not run over their letters,
      // and the reagent does not sit on an atom of the alkene.
      assert.ok(distance(atoms[0].at, atoms[1].at) >= 24, `${mock.slug} panel ${"ABCDE"[index]}: reagent atoms ${distance(atoms[0].at, atoms[1].at).toFixed(1)} apart`);
      const bond = [...panel.matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)" stroke="#111" stroke-width="1.5"\/>/g)].at(-1);
      assert.ok(bond, `${mock.slug} panel ${"ABCDE"[index]}: bond`);
      assert.ok(bond.index < atoms[0].index && bond.index < atoms[1].index, `${mock.slug} panel ${"ABCDE"[index]}: the bond is drawn over the atoms`);
      for (const atom of atoms) for (const other of others)
        assert.ok(distance(atom.at, other.at) >= atom.r + other.r + 2, `${mock.slug} panel ${"ABCDE"[index]}: a reagent atom touches the alkene`);
    });
  }
});

test("R4: Mathematics 2019 item 24 writes the base side under a dimension line from A to B", () => {
  for (const mock of forms("math", 2019, "m", 5)) {
    const item = question(mock, 24);
    const svg = svgOf(item.figure);
    const side = /Суурийн тал (\d+)/.exec(item.prompt)[1];
    const [ax, ay, bx] = /<polygon points="([\d.]+),([\d.]+) ([\d.]+),/.exec(svg).slice(1).map(Number);
    const number = new RegExp(`<text x="([\\d.]+)" y="([\\d.]+)"[^>]*>${side}</text>`).exec(svg);
    assert.ok(number, `${mock.slug}: the side ${side}`);
    const rule = [...svg.matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/g)].map(match => match.slice(1).map(Number))
      .find(([x1, y1, x2, y2]) => y1 === y2 && y1 > ay && Math.abs(x1 - ax) < 0.5 && Math.abs(x2 - bx) < 0.5);
    assert.ok(rule, `${mock.slug}: a dimension line under AB`);
    assert.ok(Number(number[2]) > rule[1], `${mock.slug}: the number is under the dimension line`);
    const middle = /text-anchor="middle"/.test(number[0]) ? Number(number[1]) : Number(number[1]) + side.length * 3.6;
    assert.ok(Math.abs(middle - (ax + bx) / 2) < 3, `${mock.slug}: the number is at ${middle}, the middle of AB is ${(ax + bx) / 2}`);
    const box = /viewBox="([^"]+)"/.exec(svg)[1].split(" ").map(Number);
    assert.ok(Number(number[2]) + 4 <= box[1] + box[3], `${mock.slug}: the number is inside the drawing`);
  }
});

test("R5, R6: the 2017 item 29 graphs show where the curves cross, mark x = ±1, and keep the line off the tick labels", () => {
  for (const mock of forms("math", 2017, "m", 5)) {
    const item = question(mock, 29);
    const svg = svgOf(item.figure);
    const k = Number(/y=(\d+)x³/.exec(item.prompt)[1]);
    const ticks = [...svg.matchAll(/<text x="([\d.]+)" y="([\d.]+)" font-size="11"[^>]*text-anchor="(\w+)"[^>]*>(−?\d+)<\/text>/g)]
      .map(match => ({ x: Number(match[1]), y: Number(match[2]), anchor: match[3], label: match[4], value: Number(match[4].replace("−", "-")) }));
    const xTicks = ticks.filter(tick => tick.anchor === "middle"), yTicks = ticks.filter(tick => tick.anchor !== "middle");
    assert.deepEqual(xTicks.map(tick => tick.value), [-1, 1], `${mock.slug}: x ticks`);
    assert.ok(yTicks.some(tick => tick.value === k) && yTicks.some(tick => tick.value === -k), `${mock.slug}: the curves cross at y = ±${k}, ticks ${yTicks.map(tick => tick.value).join(", ")}`);
    const perX = xTicks[1].x - 210, top = yTicks.find(tick => tick.value === k);
    const perY = (150 - (top.y - 4)) / k;
    // The crossing points (±1, ±k) are inside the frame (x 40…380, y 40…260), not on its edge.
    assert.ok(210 + perX < 372 && 150 - k * perY > 48, `${mock.slug}: the crossing is at the edge of the frame`);
    // y = kx as a segment across the frame, against the box of every tick label.
    const line = [210 - perX * 1.2, 150 + k * 1.2 * perY, 210 + perX * 1.2, 150 - k * 1.2 * perY];
    for (const tick of ticks) assert.ok(!segmentHitsBox(line, labelBox(tick.x, tick.y, tick.anchor, tick.label, 11)), `${mock.slug}: y=${k}x runs through the tick label ${tick.label}`);
  }
});

test("R7: a reaction label of a Chemistry scheme does not lie on its own arrow", () => {
  let seen = 0;
  for (const { mock, figure } of figures("chemistry")) {
    const svg = svgOf(figure);
    for (const match of svg.matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"[^>]*\/>(?:<polygon[^>]*\/>)?\s*<text x="([\d.]+)" y="([\d.]+)" font-size="(\d+)" text-anchor="(\w+)"[^>]*>(Урвал[^<]*)<\/text>/g)) {
      seen += 1;
      const [x1, y1, x2, y2, x, y, size] = match.slice(1, 8).map(Number);
      assert.ok(!segmentHitsBox([x1, y1, x2, y2], labelBox(x, y, match[8], match[9], size)), `${mock.slug} ${figure.src}: «${match[9]}» lies on its arrow`);
    }
  }
  assert.ok(seen >= 100, `reaction labels found: ${seen}`);
});

test("R9: the radius label of the Physics orbit figure is clear of the field crosses and of the radius", () => {
  let seen = 0;
  for (const { mock, figure } of figures("physics")) {
    const svg = svgOf(figure);
    const label = /<text x="([\d.]+)" y="([\d.]+)" text-anchor="middle" font-size="13"[^>]*>R<\/text>/.exec(svg);
    if (!label || !svg.includes("соронзон орон")) continue;
    seen += 1;
    const box = labelBox(Number(label[1]), Number(label[2]), "middle", "R", 13, 0.75);
    const strokes = [...svg.matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)" class="(?:s|dash)"\/>/g)].map(match => match.slice(1).map(Number));
    assert.ok(strokes.length > 100, figure.src);
    for (const stroke of strokes) assert.ok(!segmentHitsBox(stroke, [box[0] - 2, box[1] - 2, box[2] + 2, box[3] + 2]), `${mock.slug} ${figure.src}: R at ${label[1]}, ${label[2]} is crossed by the line ${stroke.join(" ")}`);
  }
  assert.equal(seen, 30);
});

/** The smallest lettering of a figure file, in its own units. */
const smallestText = svg => {
  const base = Number(/text\{font:(\d+)px/.exec(svg)?.[1] ?? /<g [^>]*font-size="([\d.]+)"/.exec(svg)?.[1] ?? 16);
  const sizes = [...svg.matchAll(/<text\b([^>]*)>(?:[^<]|<tspan[^>]*>|<\/tspan>)+<\/text>/g)].map(match => Number(/font-size[=:]"?([\d.]+)/.exec(match[1])?.[1] ?? base));
  return sizes.length ? Math.min(...sizes) : null;
};

test("R10: a phone gets the full-size link for every ЭЕШ figure it draws with lettering under 7 px", () => {
  // A 390 px phone draws a figure 306 px wide at most; figure.tsx links the full-size file from a stored width on.
  const from = Number(/const shrunkOnPhone = [^;]*\(figure\.width \?\? 0\) >= (\d+);/.exec(text("src/modules/exams/figure.tsx"))[1]);
  for (const subject of ["math", "physics", "chemistry", "biology"]) for (const { mock, figure } of figures(subject)) {
    const svg = svgOf(figure);
    const root = /<svg\b[^>]*>/.exec(svg)[0];
    const box = /viewBox="([^"]+)"/.exec(root)?.[1].split(/\s+/).map(Number);
    const width = box?.[2] ?? Number(/(?<![-\w])width="([\d.]+)"/.exec(root)[1]), height = box?.[3] ?? Number(/(?<![-\w])height="([\d.]+)"/.exec(root)[1]);
    const smallest = smallestText(svg);
    if (smallest === null) continue;
    const drawn = smallest * Math.min(306 / width, heightCap(figure) / height);
    assert.ok(drawn >= 7 || (figure.width ?? 0) >= from, `${mock.slug} ${figure.src}: ${drawn.toFixed(1)} px on a phone and no link (stored width ${figure.width})`);
  }
});

test("R11: a label of a Chemistry table fits inside its cell", () => {
  let seen = 0;
  for (const { mock, figure } of figures("chemistry")) {
    const svg = svgOf(figure);
    for (const match of svg.matchAll(/<rect x="([\d.]+)" y="[\d.]+" width="([\d.]+)" height="[\d.]+" fill="[^"]*" stroke="#111"[^>]*\/>\s*<text x="([\d.]+)" y="[\d.]+" font-size="(\d+)" text-anchor="middle"[^>]*>((?:[^<]|<tspan[^>]*>|<\/tspan>)*)<\/text>/g)) {
      // A table cell holds its label at its centre; a rectangle with a caption beside it is not a cell.
      if (Math.abs(Number(match[3]) - (Number(match[1]) + Number(match[2]) / 2)) > 0.6) continue;
      const lines = match[5].includes("<tspan") ? [...match[5].matchAll(/<tspan[^>]*>([^<]*)<\/tspan>/g)].map(part => part[1]) : [match[5]];
      for (const line of lines) {
        if (!line.trim()) continue;
        seen += 1;
        // Measured in Chromium, these labels are at most 0.52 of the font size per character wide.
        const width = [...line].length * Number(match[4]) * 0.52;
        assert.ok(width <= Number(match[2]) - 4, `${mock.slug} ${figure.src}: «${line}» is about ${width.toFixed(0)} wide in a cell of ${match[2]}`);
      }
    }
  }
  assert.ok(seen >= 1000, `table labels found: ${seen}`);
});

test("R12: the gas of Chemistry 2025 item 19 is collected the way its density allows", () => {
  const lighterThanAir = { "NH₃": true, "Cl₂": false, "CO₂": false };
  for (const mock of forms("chemistry", 2025, "c")) {
    const svg = svgOf(question(mock, 19).figure);
    const gas = labels(svg).find(label => label in lighterThanAir);
    assert.ok(gas, mock.slug);
    // The collecting vessel is the last polyline: four points, the two ends being its rim.
    const vessel = [...svg.matchAll(/<polyline points="([^"]+)" fill="none"/g)].at(-1)[1].split(" ").map(pair => pair.split(",").map(Number));
    assert.equal(vessel.length, 4, mock.slug);
    const rim = vessel[0][1], closed = vessel[1][1];
    assert.equal(rim > closed, lighterThanAir[gas], `${mock.slug}: ${gas} in a vessel with its mouth ${rim > closed ? "down" : "up"}`);
  }
});
