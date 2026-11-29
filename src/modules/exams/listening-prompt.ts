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
