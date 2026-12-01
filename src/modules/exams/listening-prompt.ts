// Display-only split of generated IELTS Listening prompts (Mocks 02–12 and the recorded Listening revision use
// "Part N · Title\nLabel: Instruction") so the title and instruction show once per part
// instead of on every question. Prompts in any other shape pass through unchanged.
const INSTRUCTION = /^([\s\S]*?):\s*((?:(?:Complete the (?:notes|form|table|sentences|summary|flow-chart)|Answer the questions|Choose ONE answer)\.|Choose the correct letter,|Choose (?:TWO|THREE) letters,|Label the plan\b|(?:What|Which) [^?\n]*\?\s*Write the correct letter)[\s\S]*)$/;

export type ListeningPrompt = { title: string | null; text: string; instruction: string | null };

export function splitListeningPrompt(prompt: string): ListeningPrompt {
  const newline = prompt.indexOf("\n");
  const head = newline >= 0 ? prompt.slice(0, newline).trim() : null;
  const body = newline >= 0 ? prompt.slice(newline + 1).trim() : prompt;
  const match = INSTRUCTION.exec(body);
  return {
    title: head ? head.replace(/^Part \d+\s*·\s*/, "") : null,
    text: match ? match[1].trim() : body,
    instruction: match ? match[2].trim() : null,
  };
}

/**
 * Heading text, the distinct instructions and `runs` for one part's prompts. A part with one instruction prints it once
 * in its heading (one run, no instruction of its own); a part with several tasks (the recorded IELTS sets, whose word
 * limits can differ within a part) prints each instruction above its own run of consecutive questions, as the paper does.
 */
export function listeningPartInfo(prompts: string[]) {
  const parsed = prompts.map(splitListeningPrompt);
  const instructions = [...new Set(parsed.map(p => p.instruction).filter((i): i is string => !!i))];
  const runs: { instruction: string | null; from: number; to: number }[] = [];
  if (instructions.length > 1) parsed.forEach((p, i) => {
    const last = runs[runs.length - 1];
    if (last && last.instruction === p.instruction) last.to = i + 1;
    else runs.push({ instruction: p.instruction, from: i, to: i + 1 });
  });
  else runs.push({ instruction: null, from: 0, to: parsed.length });
  return { title: parsed.find(p => p.title)?.title ?? null, instructions, parsed, runs };
}

/** Part of a run: plain questions (`passage` null) or a summary/notes paragraph shared by its gap questions. */
export type RunSegment = { from: number; to: number; passage: string | null };

/**
 * Splits questions `from`–`to` of a part into segments. The recorded sets store a summary task as one prompt per gap: the
 * whole paragraph, with that question's gap as "____" and the others as "(17)". Consecutive questions whose paragraphs are
 * identical once their own gap becomes "(their number)" share it, so the page prints the paragraph once (owner test run
 * 2026-12-01: Questions 16–20 repeated it five times). Anything else, numbering that does not line up included, stays a
 * plain question.
 */
export function runSegments(texts: string[], numbers: (number | string)[], choice: boolean[], from = 0, to = texts.length): RunSegment[] {
  const key = (i: number) => choice[i] || !/_{3,}/.test(texts[i]) || !/\(\d+\)/.test(texts[i]) ? null : texts[i].replace(/_{3,}/, `(${numbers[i]})`);
  const segments: RunSegment[] = [];
  for (let i = from; i < to;) {
    const shared = key(i);
    let end = i + 1;
    if (shared) while (end < to && key(end) === shared) end++;
    if (shared && end - i > 1) { segments.push({ from: i, to: end, passage: shared }); i = end; continue; }
    const last = segments[segments.length - 1];
    if (last && last.passage === null) last.to = i + 1; else segments.push({ from: i, to: i + 1, passage: null });
    i++;
  }
  return segments;
}

/** The shared paragraph in pieces: text, and the gap numbers of `numbers` (other "(n)" stay text). */
export function passagePieces(passage: string, numbers: (number | string)[]): (string | { gap: string })[] {
  const own = new Set(numbers.map(String));
  return passage.split(/\((\d+)\)/).map((piece, i) => i % 2 && own.has(piece) ? { gap: piece } : i % 2 ? `(${piece})` : piece).filter(piece => piece !== "");
}
