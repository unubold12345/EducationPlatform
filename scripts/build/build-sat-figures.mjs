// Writes the SAT Math figures drawn by src/modules/exams/sat-figures.ts (list: src/modules/exams/sat-figure-files.ts)
// and removes SVG files in those folders that no question uses any more. After a change to the free mock's figures,
// rebuild the pack (python -B MockExmps/free/_source/build.py sat) and then run node scripts/build/build-free-mocks.mjs.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { SAT_FIGURE_DIR, SAT_FREE_FIGURE_DIR, satFigureFiles } from "../../src/modules/exams/sat-figure-files.ts";

const files = satFigureFiles(), wanted = new Set(files.map(file => file.path));
let written = 0, removed = 0;
for (const file of files) {
  mkdirSync(dirname(file.path), { recursive: true });
  if (existsSync(file.path) && readFileSync(file.path, "utf8") === file.svg) continue;
  writeFileSync(file.path, file.svg);
  written++;
}
for (const dir of [SAT_FIGURE_DIR, SAT_FREE_FIGURE_DIR]) {
  for (const name of readdirSync(dir)) {
    const path = `${dir}/${name}`;
    if (name.endsWith(".svg") && !wanted.has(path)) { rmSync(join(dir, name)); removed++; }
  }
}
console.log(`SAT figures: ${files.length} files, ${written} written, ${removed} removed.`);
