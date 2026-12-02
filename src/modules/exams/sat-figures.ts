// SAT-style figures as small, self-contained SVG files: black-on-white line drawings like the Digital SAT's, drawn to
// scale, with no script, font file or remote resource. `scripts/build/build-sat-figures.mjs` writes them to
// public/sat-mocks/<question id>.svg and `tests/sat-figures.test.mjs` checks the files still match. A figure never
// prints an answer: an unknown side or angle is left blank or marked x, as the question says.
export type SatFigure = { svg: string; alt: string; width: number; height: number };
type Point = [number, number];
/** The question's `figure` for a generated SVG: shown at its own size, its <title> repeated as alt text. */
export function satFigureRef(id: string, figure: SatFigure) {
  return { kind: "image" as const, src: `/sat-mocks/${id}.svg`, alt: figure.alt, width: figure.width, height: figure.height };
}

const INK = "#172b42", GRID = "#d3dbe5", FONT = "Manrope, 'Segoe UI', Arial, sans-serif";
const r1 = (n: number) => String(Math.round(n * 10) / 10);
const esc = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const add = (a: Point, b: Point): Point => [a[0] + b[0], a[1] + b[1]];
const sub = (a: Point, b: Point): Point => [a[0] - b[0], a[1] - b[1]];
const mul = (a: Point, k: number): Point => [a[0] * k, a[1] * k];
const unit = (a: Point): Point => { const l = Math.hypot(a[0], a[1]) || 1; return [a[0] / l, a[1] / l]; };
const mid = (a: Point, b: Point): Point => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const rad = (degrees: number) => degrees * Math.PI / 180;

const segment = (a: Point, b: Point, extra = "") => `<line x1="${r1(a[0])}" y1="${r1(a[1])}" x2="${r1(b[0])}" y2="${r1(b[1])}"${extra}/>`;
const polygon = (points: Point[]) => `<polygon points="${points.map(p => `${r1(p[0])},${r1(p[1])}`).join(" ")}"/>`;
const dot = (p: Point) => `<circle cx="${r1(p[0])}" cy="${r1(p[1])}" r="4" fill="${INK}" stroke="none"/>`;
/** The variables x, y and t, standing alone, are set in italics as printed maths does; units such as "m" stay upright. */
const mathText = (text: string) => esc(text).replace(/(^|[^A-Za-z])([xyt])(?![A-Za-z])/g, '$1<tspan font-style="italic">$2</tspan>');
/** A text label; `halo` paints a white edge under it so a grid line or curve passing behind it cannot hide it. */
function label(p: Point, text: string, anchor: "start" | "middle" | "end" = "middle", size = 15, halo = false) {
  const edge = halo ? ' stroke="#fff" stroke-width="3.5" stroke-linejoin="round" paint-order="stroke"' : "";
  return `<text x="${r1(p[0])}" y="${r1(p[1])}" text-anchor="${anchor}" dominant-baseline="central" font-size="${size}"${edge}>${mathText(text)}</text>`;
}
/** An arrowhead at `tip`, pointing away from `from`. */
function arrow(from: Point, tip: Point) {
  const d = unit(sub(tip, from)), n: Point = [-d[1], d[0]], back = sub(tip, mul(d, 9));
  return `<polyline points="${[add(back, mul(n, 4.5)), tip, add(back, mul(n, -4.5))].map(p => `${r1(p[0])},${r1(p[1])}`).join(" ")}"/>`;
}
/** The arc of the angle at `v` between the rays towards `a` and `b` (the smaller angle). */
function arc(v: Point, a: Point, b: Point, radius: number) {
  const u = unit(sub(a, v)), w = unit(sub(b, v)), start = add(v, mul(u, radius)), end = add(v, mul(w, radius));
  const sweep = u[0] * w[1] - u[1] * w[0] > 0 ? 1 : 0;
  return `<path d="M${r1(start[0])},${r1(start[1])} A${radius},${radius} 0 0 ${sweep} ${r1(end[0])},${r1(end[1])}"/>`;
}
/** Where an angle's label sits: on the bisector, far enough out to clear both sides. */
function angleLabelAt(v: Point, a: Point, b: Point, minimum = 30) {
  const u = unit(sub(a, v)), w = unit(sub(b, v));
  const half = Math.acos(Math.max(-1, Math.min(1, u[0] * w[0] + u[1] * w[1]))) / 2;
  return add(v, mul(unit(add(u, w)), Math.min(64, Math.max(minimum, 15 / Math.sin(half) + 6))));
}
function rightMark(v: Point, a: Point, b: Point, size = 12) {
  const u = mul(unit(sub(a, v)), size), w = mul(unit(sub(b, v)), size);
  return `<polyline points="${[add(v, u), add(add(v, u), w), add(v, w)].map(p => `${r1(p[0])},${r1(p[1])}`).join(" ")}"/>`;
}
/** A side label just outside the shape, beside the side's midpoint. */
function sideLabel(a: Point, b: Point, inside: Point, text: string, gap = 16) {
  const m = mid(a, b), d = unit(sub(b, a));
  let n: Point = [-d[1], d[0]];
  if ((inside[0] - m[0]) * n[0] + (inside[1] - m[1]) * n[1] > 0) n = mul(n, -1);
  const anchor = Math.abs(n[0]) < 0.35 ? "middle" : n[0] > 0 ? "start" : "end";
  return label(add(m, mul(n, gap)), text, anchor);
}
const centroid = (points: Point[]): Point => mul(points.reduce(add, [0, 0]), 1 / points.length);
function vertexLabel(v: Point, centre: Point, text: string) {
  return label(add(v, mul(unit(sub(v, centre)), 17)), text);
}

/** Model points (y up) mapped into a drawing area of at most `box` pixels, plus padding. */
function fit(points: Point[], box: Point, pad: { l: number; r: number; t: number; b: number }) {
  const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
  const xmin = Math.min(...xs), xmax = Math.max(...xs), ymin = Math.min(...ys), ymax = Math.max(...ys);
  const scale = Math.min(box[0] / Math.max(xmax - xmin, 1e-9), box[1] / Math.max(ymax - ymin, 1e-9));
  const map = (p: Point): Point => [pad.l + (p[0] - xmin) * scale, pad.t + (ymax - p[1]) * scale];
  return { map, scale, width: Math.ceil((xmax - xmin) * scale + pad.l + pad.r), height: Math.ceil((ymax - ymin) * scale + pad.t + pad.b) };
}
function draw(width: number, height: number, alt: string, shapes: string[], labels: string[]): SatFigure {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img">`
    + `<title>${esc(alt)}</title><rect width="${width}" height="${height}" fill="#fff"/>`
    + `<g fill="none" stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${shapes.join("")}</g>`
    + `<g fill="${INK}" font-family="${FONT}">${labels.join("")}</g></svg>\n`;
  return { svg, alt, width, height };
}

/** A right triangle with its right angle at the lower left, legs along the bottom and the left. */
export function rightTriangle(o: { base: number; height: number; sides?: { base?: string; height?: string; hypotenuse?: string };
  vertices?: { right?: string; base?: string; top?: string }; angle?: { at: "base" | "top"; text: string }; alt: string }): SatFigure {
  const { map, width, height } = fit([[0, 0], [o.base, 0], [0, o.height]], [280, 170], { l: 52, r: 44, t: 30, b: 44 });
  const R = map([0, 0]), B = map([o.base, 0]), T = map([0, o.height]), centre = centroid([R, B, T]);
  const shapes = [polygon([R, B, T]), rightMark(R, B, T)], labels: string[] = [];
  if (o.sides?.base) labels.push(sideLabel(R, B, centre, o.sides.base));
  if (o.sides?.height) labels.push(sideLabel(R, T, centre, o.sides.height));
  if (o.sides?.hypotenuse) labels.push(sideLabel(T, B, centre, o.sides.hypotenuse));
  if (o.vertices?.right) labels.push(vertexLabel(R, centre, o.vertices.right));
  if (o.vertices?.base) labels.push(vertexLabel(B, centre, o.vertices.base));
  if (o.vertices?.top) labels.push(vertexLabel(T, centre, o.vertices.top));
  if (o.angle) {
    const [v, a, b] = o.angle.at === "base" ? [B, R, T] : [T, R, B];
    shapes.push(arc(v, a, b, 24));
    labels.push(label(angleLabelAt(v, a, b, 44), o.angle.text));
  }
  return draw(width, height, o.alt, shapes, labels);
}

/** A triangle given its two base angles; labelled angles get an arc. `equal` marks the two sides to the apex as equal. */
export function angleTriangle(o: { left: number; right: number; texts: { left?: string; right?: string; top?: string };
  vertices?: { left?: string; right?: string; top?: string }; equal?: boolean; alt: string }): SatFigure {
  const top = 180 - o.left - o.right, toApex = Math.sin(rad(o.right)) / Math.sin(rad(top));
  const apex: Point = [toApex * Math.cos(rad(o.left)), toApex * Math.sin(rad(o.left))];
  const { map, width, height } = fit([[0, 0], [1, 0], apex], [290, 165], { l: 34, r: 34, t: 30, b: 34 });
  const L = map([0, 0]), R = map([1, 0]), T = map(apex), centre = centroid([L, R, T]);
  const shapes = [polygon([L, R, T])], labels: string[] = [];
  for (const [v, a, b, text] of [[L, R, T, o.texts.left], [R, L, T, o.texts.right], [T, L, R, o.texts.top]] as [Point, Point, Point, string | undefined][]) {
    if (!text) continue;
    shapes.push(arc(v, a, b, 16));
    labels.push(label(angleLabelAt(v, a, b), text));
  }
  if (o.equal) for (const [a, b] of [[L, T], [R, T]] as [Point, Point][]) {
    const m = mid(a, b), d = unit(sub(b, a)), n: Point = [-d[1], d[0]];
    shapes.push(segment(add(m, mul(n, 6)), add(m, mul(n, -6))));
  }
  if (o.vertices?.left) labels.push(vertexLabel(L, centre, o.vertices.left));
  if (o.vertices?.right) labels.push(vertexLabel(R, centre, o.vertices.right));
  if (o.vertices?.top) labels.push(vertexLabel(T, centre, o.vertices.top));
  return draw(width, height, o.alt, shapes, labels);
}

/** A rectangle `long` across and `tall` high, with optional side, inside and diagonal labels. */
export function rectangle(o: { long: number; tall: number; bottom?: string; side?: string; inside?: string; diagonal?: boolean; alt: string }): SatFigure {
  const { map, width, height } = fit([[0, 0], [o.long, 0], [0, o.tall], [o.long, o.tall]], [270, 150], { l: 58, r: 26, t: 22, b: 40 });
  const A = map([0, 0]), B = map([o.long, 0]), C = map([o.long, o.tall]), D = map([0, o.tall]), centre = centroid([A, B, C, D]);
  const shapes = [polygon([A, B, C, D])], labels: string[] = [];
  if (o.diagonal) shapes.push(segment(A, C));
  if (o.bottom) labels.push(sideLabel(A, B, centre, o.bottom));
  if (o.side) labels.push(sideLabel(A, D, centre, o.side));
  if (o.inside) labels.push(label(o.diagonal ? add(centre, [0, 26]) : centre, o.inside));
  return draw(width, height, o.alt, shapes, labels);
}

/** A circle with its centre marked and a radius (to the right) or a diameter drawn and labelled. */
export function circle(o: { mode: "radius" | "diameter"; text: string; centre?: string; alt: string }): SatFigure {
  const width = 250, height = 196, c: Point = [125, 100], r = 78;
  // The centre is dotted for a radius or a named centre; an unnamed dot under a diameter's length read as its label.
  const shapes = [`<circle cx="${c[0]}" cy="${c[1]}" r="${r}"/>`, ...(o.mode === "radius" || o.centre ? [dot(c)] : [])], labels: string[] = [];
  if (o.mode === "radius") { shapes.push(segment(c, [c[0] + r, c[1]])); labels.push(label([c[0] + r / 2, c[1] - 14], o.text)); }
  // A diameter's length sits above its midpoint, the centre; over one half it would read as the radius (2026-11-30).
  else { shapes.push(segment([c[0] - r, c[1]], [c[0] + r, c[1]])); labels.push(label([c[0], c[1] - 14], o.text)); }
  if (o.centre) labels.push(label([c[0] - 6, c[1] + 17], o.centre));
  return draw(width, height, o.alt, shapes, labels);
}

/** Two horizontal parallel lines ℓ (top) and m cut by a transversal that makes `given`° with ℓ. The given angle is
 * marked below ℓ, right of the transversal; x° is the same-side interior angle above m, so x = 180 − given. */
export function parallelLines(o: { given: number; alt: string }): SatFigure {
  const width = 360, height = 220, top = 66, bottom = 156, theta = rad(o.given);
  const d: Point = [Math.cos(theta), Math.sin(theta)], P: Point = [150, top], Q = add(P, mul(d, (bottom - top) / Math.sin(theta)));
  const ends = (y: number): [Point, Point] => [[22, y], [318, y]];
  const [l1, l2] = ends(top), [m1, m2] = ends(bottom), t1 = add(P, mul(d, -52)), t2 = add(Q, mul(d, 52));
  const shapes = [segment(l1, l2), segment(m1, m2), segment(t1, t2), arrow(l2, l1), arrow(l1, l2), arrow(m2, m1), arrow(m1, m2), arrow(t2, t1), arrow(t1, t2),
    arc(P, [P[0] + 10, P[1]], Q, 22), arc(Q, [Q[0] + 10, Q[1]], P, 18)];
  const labels = [label(angleLabelAt(P, [P[0] + 10, P[1]], Q, 42), `${o.given}°`), label(angleLabelAt(Q, [Q[0] + 10, Q[1]], P, 34), "x°"),
    `<text x="334" y="${top}" dominant-baseline="central" font-size="17" font-style="italic">ℓ</text>`,
    `<text x="334" y="${bottom}" dominant-baseline="central" font-size="17" font-style="italic">m</text>`];
  return draw(width, height, o.alt, shapes, labels);
}

/** A rectangular box in oblique view: `long` across the front, `tall` up, `deep` going back; hidden edges dashed. */
export function box(o: { long: number; tall: number; deep: number; texts: { long: string; tall: string; deep: string }; alt: string }): SatFigure {
  const depth: Point = [o.deep * 0.55 * Math.cos(rad(35)), o.deep * 0.55 * Math.sin(rad(35))];
  const F: Point[] = [[0, 0], [o.long, 0], [o.long, o.tall], [0, o.tall]], Bk = F.map(p => add(p, depth));
  const { map, width, height } = fit([...F, ...Bk], [260, 160], { l: 40, r: 40, t: 22, b: 40 });
  const f = F.map(map), b = Bk.map(map), dash = ' stroke-dasharray="6 5" stroke-width="1.6"';
  const shapes = [polygon(f), segment(f[3], b[3]), segment(f[2], b[2]), segment(b[3], b[2]), segment(f[1], b[1]), segment(b[1], b[2]),
    segment(f[0], b[0], dash), segment(b[0], b[1], dash), segment(b[0], b[3], dash)];
  const centre = centroid(f);
  const labels = [sideLabel(f[0], f[1], centre, o.texts.long), sideLabel(f[0], f[3], centre, o.texts.tall), sideLabel(f[1], b[1], centroid([...f, ...b]), o.texts.deep, 14)];
  return draw(width, height, o.alt, shapes, labels);
}

/** Two similar triangles side by side (base angles 50° and 65°), with corresponding bases labelled. */
export function similarTriangles(o: { small: number; large: number; texts: [string, string]; alt: string }): SatFigure {
  const shape = (s: number, x: number): Point[] => {
    const top = 65, toApex = Math.sin(rad(65)) / Math.sin(rad(top));
    return [[x, 0], [x + s, 0], [x + s * toApex * Math.cos(rad(50)), s * toApex * Math.sin(rad(50))]];
  };
  const a = shape(o.small, 0), b = shape(o.large, o.small + Math.max(1.2, o.large * 0.35));
  const { map, width, height } = fit([...a, ...b], [320, 150], { l: 24, r: 24, t: 22, b: 40 });
  const ma = a.map(map), mb = b.map(map);
  return draw(width, height, o.alt, [polygon(ma), polygon(mb)], [sideLabel(ma[0], ma[1], centroid(ma), o.texts[0]), sideLabel(mb[0], mb[1], centroid(mb), o.texts[1])]);
}

/** Whether a polyline (pixels) passes through a box [left, top, right, bottom], sampled about every pixel. */
function crosses(path: Point[], box: [number, number, number, number]) {
  for (let i = 1; i < path.length; i++) {
    const [a, b] = [path[i - 1], path[i]], steps = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1])));
    for (let s = 0; s <= steps; s++) {
      const x = a[0] + (b[0] - a[0]) * s / steps, y = a[1] + (b[1] - a[1]) * s / steps;
      if (x >= box[0] && x <= box[2] && y >= box[1] && y <= box[3]) return true;
    }
  }
  return false;
}

/** An xy-plane on a unit grid: axes, ticks, and the origin O. The window is widened to a square around the given
 * ranges, as the SAT's graphs are; up to 12 units across, every gridline is numbered, and beyond that every second
 * one (closer numbers would run into each other and into O). The gridlines at the arrowheads are not numbered.
 * Returns the map, the window, the drawing parts and `numbers`, which gives the axis numbers for the drawn graph. */
function plane(xRange: [number, number], yRange: [number, number], maxCell = 28) {
  const span = Math.max(xRange[1] - xRange[0], yRange[1] - yRange[0]);
  const grow = (r: [number, number]): [number, number] => { const extra = span - (r[1] - r[0]), left = Math.floor(extra / 2); return [r[0] - left, r[1] + extra - left]; };
  const xr = grow(xRange), yr = grow(yRange);
  const cell = Math.min(maxCell, 300 / span), pad = { l: 30, r: 24, t: 22, b: 30 };
  const map = (p: Point): Point => [pad.l + (p[0] - xr[0]) * cell, pad.t + (yr[1] - p[1]) * cell];
  const width = Math.ceil(span * cell + pad.l + pad.r), height = Math.ceil(span * cell + pad.t + pad.b);
  const step = cell >= 25 ? 1 : 2, grid: string[] = [], shapes: string[] = [], labels: string[] = [];
  for (let x = Math.ceil(xr[0]); x <= xr[1]; x++) grid.push(segment(map([x, yr[0]]), map([x, yr[1]])));
  for (let y = Math.ceil(yr[0]); y <= yr[1]; y++) grid.push(segment(map([xr[0], y]), map([xr[1], y])));
  shapes.push(`<g stroke="${GRID}" stroke-width="1">${grid.join("")}</g>`);
  const x0 = map([xr[0], 0]), x1 = map([xr[1], 0]), y0 = map([0, yr[0]]), y1 = map([0, yr[1]]);
  shapes.push(`<g stroke-width="1.6">${segment(x0, x1)}${segment(y0, y1)}${arrow(x0, x1)}${arrow(x1, x0)}${arrow(y0, y1)}${arrow(y1, y0)}</g>`);
  const ticks: { at: Point; text: string; anchor: "middle" | "end" }[] = [];
  for (let x = Math.ceil(xr[0]); x < xr[1]; x++) if (x > xr[0] && x && x % step === 0) ticks.push({ at: add(map([x, 0]), [0, 13]), text: String(x).replace("-", "−"), anchor: "middle" });
  for (let y = Math.ceil(yr[0]); y < yr[1]; y++) if (y > yr[0] && y && y % step === 0) ticks.push({ at: add(map([0, y]), [-6, 0]), text: String(y).replace("-", "−"), anchor: "end" });
  labels.push(label(add(map([0, 0]), [-8, 12]), "O", "middle", 12, true), label(add(x1, [-2, -12]), "x", "middle", 15, true), label(add(y1, [12, 4]), "y", "middle", 15, true));
  /** The axis numbers that no drawn line or curve (in pixels) runs through. A number the graph would cross is left
   * out, as on a printed graph, and read from the gridlines beside it (2026-11-30: curves ran through the numbers). */
  const numbers = (paths: Point[][]) => ticks.filter(tick => {
    const w = 6.8 * tick.text.length, left = tick.anchor === "middle" ? tick.at[0] - w / 2 : tick.at[0] - w;
    const box: [number, number, number, number] = [left - 2, tick.at[1] - 7, left + w + 2, tick.at[1] + 7];
    return !paths.some(path => crosses(path, box));
  }).map(tick => label(tick.at, tick.text, tick.anchor, 12, true));
  return { map, width, height, shapes, labels, numbers, cell, xr, yr };
}

/** A line through two marked lattice points on a unit grid; the student reads the points from the grid. */
export function lineGraph(o: { points: [Point, Point]; alt: string }): SatFigure {
  const [p, q] = o.points, xs = [p[0], q[0], 0], ys = [p[1], q[1], 0];
  const g = plane([Math.min(...xs) - 2, Math.max(...xs) + 2], [Math.min(...ys) - 2, Math.max(...ys) + 2]), { xr, yr } = g, slope = (q[1] - p[1]) / (q[0] - p[0]);
  // Clip the line to the grid's box.
  const at = (x: number): Point => [x, p[1] + slope * (x - p[0])];
  const ends = [at(xr[0]), at(xr[1])].map(([x, y]): Point => y > yr[1] ? [p[0] + (yr[1] - p[1]) / slope, yr[1]] : y < yr[0] ? [p[0] + (yr[0] - p[1]) / slope, yr[0]] : [x, y]);
  const line = ends.map(g.map);
  g.shapes.push(segment(line[0], line[1], ' stroke-width="2.2"'), dot(g.map(p)), dot(g.map(q)));
  return draw(g.width, g.height, o.alt, g.shapes, [...g.numbers([line]), ...g.labels]);
}

/** The graph of y = k(x − r1)(x − r2) on a unit grid, with its x-intercepts and y-intercept marked. */
export function parabolaGraph(o: { k: number; roots: [number, number]; alt: string }): SatFigure {
  const f = (x: number) => o.k * (x - o.roots[0]) * (x - o.roots[1]), vx = (o.roots[0] + o.roots[1]) / 2;
  const ys = [f(vx), f(0), 0];
  const g = plane([Math.min(o.roots[0], 0) - 2, Math.max(o.roots[1], 0) + 2], [Math.floor(Math.min(...ys)) - 2, Math.ceil(Math.max(...ys)) + 2]), { xr, yr } = g;
  const runs: Point[][] = [[]];
  for (let i = 0; i <= 160; i++) {
    const x = xr[0] + (xr[1] - xr[0]) * i / 160, y = f(x);
    if (y < yr[0] || y > yr[1]) { if (runs[runs.length - 1].length) runs.push([]); continue; }
    runs[runs.length - 1].push(g.map([x, y]));
  }
  for (const run of runs) if (run.length > 1) g.shapes.push(`<polyline points="${run.map(p => `${r1(p[0])},${r1(p[1])}`).join(" ")}" stroke-width="2.2"/>`);
  g.shapes.push(dot(g.map([o.roots[0], 0])), dot(g.map([o.roots[1], 0])), dot(g.map([0, f(0)])));
  return draw(g.width, g.height, o.alt, g.shapes, [...g.numbers(runs), ...g.labels]);
}

/** A first-quadrant line graph from the origin: `rate` units of y for each unit of x, over `span` units of x. */
export function rateGraph(o: { rate: number; span: number; xTitle: string; yTitle: string; alt: string }): SatFigure {
  const pad = { l: 78, r: 26, t: 20, b: 58 }, cw = 50, ch = 38, width = pad.l + o.span * cw + pad.r, height = pad.t + o.span * ch + pad.b;
  const map = (p: Point): Point => [pad.l + p[0] * cw, pad.t + (o.span - p[1] / o.rate) * ch];
  const grid: string[] = [], labels: string[] = [];
  for (let i = 0; i <= o.span; i++) {
    grid.push(segment(map([i, 0]), map([i, o.span * o.rate])), segment(map([0, i * o.rate]), map([o.span, i * o.rate])));
    labels.push(label(add(map([i, 0]), [0, 15]), String(i), "middle", 12), label(add(map([0, i * o.rate]), [-8, 0]), String(i * o.rate), "end", 12));
  }
  const shapes = [`<g stroke="${GRID}" stroke-width="1">${grid.join("")}</g>`,
    `<g stroke-width="1.6">${segment(map([0, 0]), map([o.span, 0]))}${segment(map([0, 0]), map([0, o.span * o.rate]))}</g>`,
    segment(map([0, 0]), map([o.span, o.span * o.rate]), ' stroke-width="2.4"')];
  labels.push(label([pad.l + o.span * cw / 2, height - 16], o.xTitle, "middle", 13),
    `<text x="20" y="${r1(pad.t + o.span * ch / 2)}" text-anchor="middle" dominant-baseline="central" font-size="13" transform="rotate(-90 20 ${r1(pad.t + o.span * ch / 2)})">${esc(o.yTitle)}</text>`);
  return draw(width, height, o.alt, shapes, labels);
}
