// ЭЕШ Workshop → Биологийн хэрэгсэл (owner request 2026-11-20): Punnett squares for crosses of up to three genes with
// complete dominance (a capital letter is the dominant allele). Pure and client-side.
export class GeneticsError extends Error {}
export type Cross = { genes: string[]; gametes: [string[], string[]]; grid: string[][]; genotypes: { genotype: string; count: number }[]; phenotypes: { phenotype: string; count: number }[]; total: number };

/** "AaBb" → [["A","a"],["B","b"]], by gene letter; refuses odd lengths, mixed genes and more than three genes. */
export function readGenotype(text: string): Map<string, [string, string]> {
  const letters = text.replace(/\s+/g, "");
  if (!letters || letters.length % 2 || !/^[A-Za-z]+$/.test(letters)) throw new GeneticsError("Генотипийг хос үсгээр бичнэ үү (жишээ: Aa, AaBb).");
  const genes = new Map<string, [string, string]>();
  for (let i = 0; i < letters.length; i += 2) {
    const [a, b] = [letters[i], letters[i + 1]], gene = a.toLowerCase();
    if (b.toLowerCase() !== gene) throw new GeneticsError(`«${a}${b}»: нэг генийн хоёр аллель ижил үсэгтэй байна (жишээ: Aa).`);
    if (genes.has(gene)) throw new GeneticsError(`«${gene.toUpperCase()}» ген хоёр удаа бичигдсэн байна.`);
    genes.set(gene, [a, b]);
  }
  if (genes.size > 3) throw new GeneticsError("Гурваас олон гентэй эрлийзжүүлгийг энд харуулахгүй.");
  return genes;
}
/** The distinct gametes of a genotype, one allele per gene, in gene order (AA gives only A). With independent genes every
 * distinct gamete is equally likely, so the square of distinct gametes gives the true ratios, as in the textbook. */
export function gametes(genotype: Map<string, [string, string]>, genes: string[]) {
  return [...new Set(genes.reduce<string[]>((list, gene) => list.flatMap(prefix => genotype.get(gene)!.map(allele => prefix + allele)), [""]))];
}
/** One gene's pair written dominant first: aA → Aa. */
const pair = (a: string, b: string) => (a <= b ? a + b : b + a);
export function cross(mother: string, father: string): Cross {
  const a = readGenotype(mother), b = readGenotype(father);
  const genes = [...a.keys()].sort();
  if (genes.length !== b.size || genes.some(gene => !b.has(gene))) throw new GeneticsError("Хоёр эцэг эх ижил генүүдтэй байх ёстой (жишээ: AaBb × aabb).");
  const left = gametes(a, genes), top = gametes(b, genes);
  const grid = left.map(x => top.map(y => genes.map((_, i) => pair(x[i], y[i])).join("")));
  const genotypes = new Map<string, number>(), phenotypes = new Map<string, number>();
  for (const genotype of grid.flat()) {
    genotypes.set(genotype, (genotypes.get(genotype) ?? 0) + 1);
    const phenotype = genes.map((gene, i) => (/[A-Z]/.test(genotype.slice(i * 2, i * 2 + 2)) ? gene.toUpperCase() + "_" : gene + gene)).join("");
    phenotypes.set(phenotype, (phenotypes.get(phenotype) ?? 0) + 1);
  }
  const sorted = <T extends string>(map: Map<T, number>) => [...map].sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0]));
  return { genes, gametes: [left, top], grid, genotypes: sorted(genotypes).map(([genotype, count]) => ({ genotype, count })), phenotypes: sorted(phenotypes).map(([phenotype, count]) => ({ phenotype, count })), total: left.length * top.length };
}
/** 9:3:3:1 from counts (divided by their greatest common divisor). */
export function ratio(counts: readonly number[]) {
  const gcd = (x: number, y: number): number => (y ? gcd(y, x % y) : x);
  const g = counts.reduce((acc, value) => gcd(acc, value), 0) || 1;
  return counts.map(value => value / g).join(" : ");
}
