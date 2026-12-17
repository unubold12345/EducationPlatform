/**
 * AI credits: one price list for every AI action, derived from DeepSeek's published token prices
 * (the vocabulary import and the exam from a file add a margin over them; see `MARGIN_ACTIONS`).
 * Pure module (no server or browser APIs): the server charges from it, pages show the same numbers,
 * and the unit tests import it directly.
 */
import { addCalendarMonth, allPlans, planMonth, type SubscriptionProgram } from "../subscriptions/plans.ts";
import { VOCABULARY_LIMITS } from "../vocabulary/contracts.ts";
import { INBOX_LIMITS } from "../vocabulary/inbox.ts";
import { AI_IMAGE_LIMITS } from "../ai-images/contracts.ts";
import { READING_LIMITS, passageWords } from "../reading-lab/contracts.ts";
import { MY_EXAM_LIMITS } from "../my-exams/contracts.ts";
import { READING_LENGTHS, type ReadingLength } from "../language-reading/contracts.ts";
import { BOOK_LIMITS } from "../reading-lab/books.ts";

/**
 * DeepSeek list prices in USD per million tokens for the model every AI feature calls.
 * Peak rates (weekdays 09:00–12:00 and 14:00–18:00 Ulaanbaatar) are used, so a charge never
 * undercounts; off-peak is half. Update these and the costs below follow.
 */
export const DEEPSEEK_PRICE = {
  model: "deepseek-flash",
  source: "https://api-docs.deepseek.com/quick_start/pricing",
  checkedOn: "2026-11-09",
  inputCacheHit: 0.006,
  inputCacheMiss: 0.3,
  output: 1.2,
} as const;

/** One credit buys this much DeepSeek usage at the peak list price (a tenth of a US cent). */
export const CREDIT_USD = 0.001;
/** Every verified student gets this many credits each Ulaanbaatar month, plan or not. */
export const FREE_MONTHLY_CREDITS = 100;

// Integer arithmetic in nano-dollars (1e-9 USD) keeps prices like 0.3 from rounding a cost up a credit.
const NANO_PER_TOKEN = {
  hit: Math.round(DEEPSEEK_PRICE.inputCacheHit * 1000),
  miss: Math.round(DEEPSEEK_PRICE.inputCacheMiss * 1000),
  output: Math.round(DEEPSEEK_PRICE.output * 1000),
};
const NANO_PER_CREDIT = Math.round(CREDIT_USD * 1e9);

export type AiAction =
  | "chat" | "review-coach" | "practice-assistant" | "math-tutor"
  | "writing-ideas" | "writing-grammar" | "writing-feedback" | "writing-review"
  | "speaking-turn" | "speaking-report"
  | "vocabulary-import" | "vocabulary-translate" | "exam" | "exam-retry" | "exam-10" | "exam-20" | "reading-practice" | "reading-retry"
  | "language-reading" | "book-extra-words" | "book-summary" | "book-passage";

/**
 * Номын сан's two helps on a part of the student's own book (owner pick 2026-11-26). A summary reads the whole part
 * (one token per two characters of a spaced language, per character of Japanese, Chinese or Korean) and writes at most
 * `outputTokens`; a passage answer reads the passage, the text around it and the last answer. Both are sold at twice
 * their DeepSeek peak list cost (`BOOK_HELP_PRICE`), and the part's length is known before the call, so each price is
 * exact up front.
 */
export const BOOK_SUMMARY_RATE = { promptTokens: 1200, charsPerToken: 2, cjkCharsPerToken: 1, outputTokens: 1400 } as const;
export const BOOK_PASSAGE_RATE = { promptTokens: 4500, outputTokens: 900 } as const;
export const BOOK_HELP_PRICE = { floorMargin: 2 } as const;

type ActionBudget = { label: string; area: string; inputTokens: number; outputTokens: number };

/**
 * Token budget per action. Output is the provider's max_tokens for that call (services read it from
 * here); input is a generous upper estimate of the prompt, the supplied material and the history.
 * Every input token is priced as a cache miss.
 */
export const AI_ACTIONS: Record<AiAction, ActionBudget> = {
  "chat": { label: "Нэг хариулт", area: "AI туслах", inputTokens: 6000, outputTokens: 2000 },
  "review-coach": { label: "Нэг хариулт", area: "Үр дүнгийн AI багш", inputTokens: 10000, outputTokens: 2000 },
  "practice-assistant": { label: "Нэг хариулт", area: "Дадлагын AI туслах", inputTokens: 8000, outputTokens: 2000 },
  "math-tutor": { label: "Нэг хариулт", area: "SAT математикийн AI багш", inputTokens: 4000, outputTokens: 1400 },
  "writing-ideas": { label: "Санаа авах", area: "Essay Studio", inputTokens: 3000, outputTokens: 1200 },
  "writing-grammar": { label: "Дүрэм шалгах", area: "Essay Studio", inputTokens: 5000, outputTokens: 2400 },
  // The quick report the mobile app still asks for; the website's full review is "writing-review".
  "writing-feedback": { label: "Товч үнэлгээ (апп)", area: "Essay Studio", inputTokens: 5000, outputTokens: 3600 },
  // The full examiner review on DeepSeek with thinking (owner request 2026-11-17): reasoning is usually 7,000–9,000
  // tokens and the review 3,000–4,000, so 16,000 leaves room for a long text.
  "writing-review": { label: "Бүрэн үнэлгээ", area: "Essay Studio", inputTokens: 4000, outputTokens: 16000 },
  "speaking-turn": { label: "Ярилцагчийн нэг хариулт", area: "Speaking Lab", inputTokens: 5000, outputTokens: 900 },
  "speaking-report": { label: "Эцсийн тайлан", area: "Speaking Lab", inputTokens: 14000, outputTokens: 3200 },
  "vocabulary-import": { label: "Файлаас үг оруулах", area: "Үгсийн сан", inputTokens: 24000, outputTokens: 8000 },
  // Pending words translated by AI (2026-12-17; `vocabularyTranslateCredits` below): the most words one request carries,
  // each at the bank's longest term, and a short translation for each.
  "vocabulary-translate": {
    label: "AI орчуулга", area: "Үгсийн сан",
    inputTokens: 700 + INBOX_LIMITS.translateWords * (VOCABULARY_LIMITS.term / 2),
    outputTokens: 100 + INBOX_LIMITS.translateWords * 60,
  },
  // Priced by its questions (`examCredits` below); this budget is the largest exam from a full-length file:
  // 40 questions written as two parallel replies of 20, each reading the whole file.
  "exam": { label: "Шалгалт үүсгэх", area: "Файлаас шалгалт", inputTokens: 48000, outputTokens: 16000 },
  // New questions for a saved exam from its kept text (`examRetryCredits` below): the same two replies, each also
  // reading the prompts of the questions it replaces.
  "exam-retry": { label: "Шинэ асуулт үүсгэх (хямд)", area: "Файлаас шалгалт", inputTokens: 54800, outputTokens: 16000 },
  // Retired 2026-11-12, when the exam became priced per question. Nothing charges these any more; they stay
  // so earlier charges keep their name and totals in the admin's credit reports.
  "exam-10": { label: "10 асуулттай шалгалт (хуучин үнэ)", area: "Файлаас шалгалт", inputTokens: 24000, outputTokens: 4800 },
  "exam-20": { label: "20 асуулттай шалгалт (хуучин үнэ)", area: "Файлаас шалгалт", inputTokens: 24000, outputTokens: 8000 },
  // Priced by length (`readingPracticeCredits` below); this budget is the most one practice can cost.
  "reading-practice": { label: "Унших дасгал үүсгэх", area: "Reading Lab", inputTokens: 24000, outputTokens: 8000 },
  // New questions on a saved practice's own passage (`readingRetryCredits` below): the longest stored passage and
  // the questions it replaces in, the most questions out, no passage written.
  "reading-retry": { label: "Шинэ асуулт үүсгэх (хямд)", area: "Reading Lab", inputTokens: 17340, outputTokens: 5400 },
  // A JLPT/HSK/TOPIK reading text (Workshop → Унших дасгал; `languageReadingCredits` below): the rules, the allowed kanji or
  // HSK words and the sampled hints in, the longest text out (15 sentences, each word with its reading).
  "language-reading": { label: "Унших текст үүсгэх", area: "Унших дасгал (JLPT/HSK/TOPIK)", inputTokens: 5000, outputTokens: 300 + 240 * 15 },
  // Not an AI call: the one-time fee for a Номын сан book above the free length (`bookExtraCredits` below, `FEE_ACTIONS`).
  // It goes through the same hold-and-refund ledger, so it has an entry here with no token budget.
  "book-extra-words": { label: "Урт номын нэмэлт үг", area: "Workshop · Номын сан", inputTokens: 0, outputTokens: 0 },
  // The budget is the longest part in Japanese, Chinese or Korean (`bookSummaryCredits` below prices each part by its length).
  "book-summary": { label: "Хэсгийн хураангуй", area: "Workshop · Номын сан", inputTokens: BOOK_SUMMARY_RATE.promptTokens + BOOK_LIMITS.partChars / BOOK_SUMMARY_RATE.cjkCharsPerToken, outputTokens: BOOK_SUMMARY_RATE.outputTokens },
  "book-passage": { label: "Сонгосон хэсгийн тайлбар", area: "Workshop · Номын сан", inputTokens: BOOK_PASSAGE_RATE.promptTokens, outputTokens: BOOK_PASSAGE_RATE.outputTokens },
};
export const AI_ACTION_IDS = Object.keys(AI_ACTIONS) as AiAction[];

/** DeepSeek list cost of a call, in nano-dollars. Cached input tokens are part of the prompt total. */
export function costNanoUsd(promptTokens: number, completionTokens: number, cachedTokens = 0) {
  const cached = Math.min(Math.max(0, cachedTokens), Math.max(0, promptTokens));
  return cached * NANO_PER_TOKEN.hit + (Math.max(0, promptTokens) - cached) * NANO_PER_TOKEN.miss + Math.max(0, completionTokens) * NANO_PER_TOKEN.output;
}
/** Whole credits needed to cover a token budget, rounded up; never less than one. */
export function creditsForTokens(promptTokens: number, completionTokens: number, cachedTokens = 0) {
  return Math.max(1, Math.ceil(costNanoUsd(promptTokens, completionTokens, cachedTokens) / NANO_PER_CREDIT));
}

/**
 * What DeepSeek bills for a file import: the document text it reads plus each word it writes back.
 * These rates fill that action's token budget above (a full 45,000-character document with 120 words).
 */
export const VOCABULARY_IMPORT_RATE = {
  /** Extraction rules and the optional selection request. */
  promptTokens: 1500,
  /** Document text: one token per two characters, generous for Mongolian Cyrillic. */
  charsPerToken: 2,
  /** One entry: term, translation, an optional example and the JSON around them. */
  tokensPerWord: 66,
} as const;

/**
 * What a student pays for a file import (owner rule 2026-11-11: an AI action should earn, not only cover
 * its DeepSeek cost). The price follows what the student receives: a base fee plus a fee per new word found,
 * cheaper per word as the list grows. It is never below `floorMargin` times the DeepSeek peak list cost of
 * that import, so a long document that yields few words still earns.
 */
export const VOCABULARY_IMPORT_PRICE = {
  base: 3,
  /** Tenths of a credit per word, by position in the list: words 1–20, 21–60 and 61–120. */
  tiers: [{ upTo: 20, tenths: 5 }, { upTo: 60, tenths: 4 }, { upTo: 120, tenths: 3 }],
  floorMargin: 2,
} as const;

// Missing or malformed input prices as the maximum, so a bug can never undercharge.
const bounded = (value: number, max: number) => Number.isFinite(value) ? Math.min(max, Math.max(0, Math.ceil(value))) : max;

/** DeepSeek peak list cost, in nano-dollars, of reading `textChars` (or `images` page photos) and writing `words` entries. */
export function vocabularyImportCostNano(textChars: number, words: number, images = 0) {
  const chars = bounded(textChars, VOCABULARY_LIMITS.textChars);
  const count = bounded(words, VOCABULARY_LIMITS.importWords);
  const pictures = bounded(images, AI_IMAGE_LIMITS.perUpload);
  return costNanoUsd(
    VOCABULARY_IMPORT_RATE.promptTokens + Math.ceil(chars / VOCABULARY_IMPORT_RATE.charsPerToken) + pictures * AI_IMAGE_LIMITS.tokens,
    count * VOCABULARY_IMPORT_RATE.tokensPerWord,
  );
}

/**
 * Credits for a scan that read `textChars` of document text (or `images` page photos) and found `words` new
 * words: the value price, or the cost floor when that is higher.
 */
export function vocabularyImportCredits(textChars: number, words: number, images = 0) {
  const count = bounded(words, VOCABULARY_LIMITS.importWords);
  let tenths = 0, from = 0;
  for (const tier of VOCABULARY_IMPORT_PRICE.tiers) {
    tenths += Math.max(0, Math.min(count, tier.upTo) - from) * tier.tenths;
    from = tier.upTo;
  }
  const value = VOCABULARY_IMPORT_PRICE.base + Math.ceil(tenths / 10);
  const floor = Math.ceil(VOCABULARY_IMPORT_PRICE.floorMargin * vocabularyImportCostNano(textChars, words, images) / NANO_PER_CREDIT);
  return Math.max(value, floor);
}
/** The most a scan for up to `words` new words can cost (a full-length document); held before the call. */
export function vocabularyImportHold(words: number) {
  return vocabularyImportCredits(VOCABULARY_LIMITS.textChars, words);
}

/**
 * Pending words translated by AI (owner request 2026-12-17: "use ai for translation with credits"). DeepSeek reads the
 * rules and the terms and writes one short translation per word. The rates fill the action's budget above.
 */
export const VOCABULARY_TRANSLATE_RATE = {
  /** The translation rules and the JSON shape. */
  promptTokens: 700,
  /** Terms: one token per two characters, generous for every script the student meets. */
  charsPerToken: 2,
  /** The JSON around the reply. */
  replyTokens: 100,
  /** One entry: its number and a translation of at most about 80 characters. */
  tokensPerWord: 60,
} as const;
/**
 * What a student pays for it: like the file scan, sold by what they receive (a base fee plus a fee per word translated)
 * and never below `floorMargin` times the DeepSeek peak list cost. 1 word = 2 credits, 10 = 4, 20 = 7, 40 = 13.
 * The owner named no figure; these are code constants.
 */
export const VOCABULARY_TRANSLATE_PRICE = { base: 1, tenthsPerWord: 3, floorMargin: 2 } as const;
/** The reply budget, and the provider's `max_tokens`, of a request with `words` terms. */
export function vocabularyTranslateOutputTokens(words: number) {
  return VOCABULARY_TRANSLATE_RATE.replyTokens + Math.max(1, bounded(words, INBOX_LIMITS.translateWords)) * VOCABULARY_TRANSLATE_RATE.tokensPerWord;
}
/** DeepSeek peak list cost, in nano-dollars, of reading `termChars` characters of terms and writing `words` translations. */
export function vocabularyTranslateCostNano(termChars: number, words: number) {
  const chars = bounded(termChars, INBOX_LIMITS.translateWords * VOCABULARY_LIMITS.term);
  return costNanoUsd(
    VOCABULARY_TRANSLATE_RATE.promptTokens + Math.ceil(chars / VOCABULARY_TRANSLATE_RATE.charsPerToken),
    VOCABULARY_TRANSLATE_RATE.replyTokens + bounded(words, INBOX_LIMITS.translateWords) * VOCABULARY_TRANSLATE_RATE.tokensPerWord,
  );
}
/**
 * Credits for translating `words` pending words whose terms are `termChars` characters together. The terms are known
 * before the call, so this is the hold; the charge settles to the words that came back translated.
 */
export function vocabularyTranslateCredits(termChars: number, words: number) {
  const value = VOCABULARY_TRANSLATE_PRICE.base + Math.ceil(bounded(words, INBOX_LIMITS.translateWords) * VOCABULARY_TRANSLATE_PRICE.tenthsPerWord / 10);
  const floor = Math.ceil(VOCABULARY_TRANSLATE_PRICE.floorMargin * vocabularyTranslateCostNano(termChars, words) / NANO_PER_CREDIT);
  return Math.max(value, floor);
}

/**
 * What DeepSeek bills for an exam from a file: the material it reads plus the questions it writes back. An exam
 * above 20 questions is written as parallel replies of at most 20 (`examReplies`), and every reply reads the whole
 * material. `examOutputTokens` is also the provider's `max_tokens` for one reply, so the cost below is the most
 * the exam can cost. The rates fill the action's token budget above (a full 45,000-character document, 40 questions).
 */
export const EXAM_RATE = {
  /** Exam rules, the structure rules and the student's optional structure request. */
  promptTokens: 1500,
  /** Document text: one token per two characters, generous for Mongolian Cyrillic. */
  charsPerToken: 2,
  /** The title and the JSON around the questions. */
  replyTokens: 800,
  /** One question: prompt, four options, the key, an explanation and a topic. */
  tokensPerQuestion: 360,
  /** A retry lists each question it replaces by at most 160 characters of its prompt. */
  tokensPerEarlier: 85,
} as const;

/**
 * What a student pays for an exam from a file (owner rule 2026-11-12: the price follows the number of
 * questions, and, as for the vocabulary import, an AI action should earn rather than only cover its DeepSeek
 * cost). Each question delivered costs `perQuestion` credits; the price is never below `floorMargin` times
 * the DeepSeek peak list cost of that exam, so a few questions from a long document still earn.
 */
export const EXAM_PRICE = { perQuestion: 2, floorMargin: 2 } as const;

/** How many model replies write an exam of `questions` questions: one per 20 (`examParts` in my-exams/contracts.ts). */
export function examReplies(questions: number) {
  return Math.max(1, Math.ceil(bounded(questions, MY_EXAM_LIMITS.questions) / MY_EXAM_LIMITS.partQuestions));
}
/** The budget, and the provider's `max_tokens`, of one reply that writes `questions` questions (at most one part's). */
export function examOutputTokens(questions: number) {
  return EXAM_RATE.replyTokens + bounded(questions, MY_EXAM_LIMITS.partQuestions) * EXAM_RATE.tokensPerQuestion;
}
/**
 * DeepSeek peak list cost, in nano-dollars, of reading `textChars` (or `images` page photos) and writing `questions`
 * questions. A retry also reads the `earlier` questions it replaces.
 */
export function examCostNano(textChars: number, questions: number, images = 0, earlier = 0) {
  const chars = bounded(textChars, MY_EXAM_LIMITS.textChars);
  const pictures = bounded(images, AI_IMAGE_LIMITS.perUpload);
  const count = bounded(questions, MY_EXAM_LIMITS.questions);
  const replies = examReplies(count);
  // An exam reads a document or page photos, never both, so the larger one is priced; every reply reads it again.
  const read = EXAM_RATE.promptTokens + Math.max(Math.ceil(chars / EXAM_RATE.charsPerToken), pictures * AI_IMAGE_LIMITS.tokens)
    + bounded(earlier, MY_EXAM_LIMITS.questions) * EXAM_RATE.tokensPerEarlier;
  return costNanoUsd(replies * read, replies * EXAM_RATE.replyTokens + count * EXAM_RATE.tokensPerQuestion);
}
/**
 * Credits for an exam that read `textChars` of document text (or `images` page photos) and delivered
 * `questions` questions: the per-question price, or the cost floor when that is higher.
 */
export function examCredits(textChars: number, questions: number, images = 0) {
  const value = bounded(questions, MY_EXAM_LIMITS.questions) * EXAM_PRICE.perQuestion;
  const floor = Math.ceil(EXAM_PRICE.floorMargin * examCostNano(textChars, questions, images) / NANO_PER_CREDIT);
  return Math.max(1, value, floor);
}
/**
 * The most an exam of up to `questions` questions can cost, held before the call: a full-length document
 * (its text is only known after extraction) or the page photos chosen, whose number is known.
 */
export function examHold(questions: number, images = 0) {
  return images > 0 ? examCredits(0, questions, images) : examCredits(MY_EXAM_LIMITS.textChars, questions);
}

/**
 * A retry (owner decision 2026-11-15): new questions that replace the ones on a saved exam or Reading Lab
 * practice, made from material the same account already paid to generate from, for this share of what making
 * it the first time costs. The server only offers it for the student's own row that still has its material.
 */
export const RETRY_PRICE = { percent: 50 } as const;
const retryShare = (credits: number) => Math.ceil(credits * RETRY_PRICE.percent / 100);

/**
 * Credits for a retry of an exam whose kept text is `textChars` long and that delivers `questions` questions:
 * half the first price, and never below the DeepSeek peak list cost of the retry itself (which also reads the
 * replaced questions). The text and the count are known before the call, so this is also the hold.
 */
export function examRetryCredits(textChars: number, questions: number) {
  const cost = Math.ceil(examCostNano(textChars, questions, 0, questions) / NANO_PER_CREDIT);
  return Math.max(1, retryShare(examCredits(textChars, questions)), cost);
}

/**
 * A Reading Lab practice is priced by length (owner rule 2026-11-10), not one flat fee: the material DeepSeek reads
 * (one token per two characters, or one image's tokens per page photo) plus the passage and questions it writes back.
 * The first live call (2026-11-10) read 1,935 characters and returned a 351-word passage with 12 questions for
 * 1,206 + 1,951 tokens ($0.0027); these rates price that at 6 credits, leaving room for longer Mongolian explanations.
 * They fill the action's budget, so a full 45,000-character file with the longest passage and most questions costs
 * exactly the listed (maximum) price. The student chooses the number of questions (8–24, owner decision 2026-11-15).
 */
export const READING_PRACTICE_RATE = {
  /** Instructions, the JSON shape and the explanation language. */
  promptTokens: 1500,
  charsPerToken: 2,
  /** The passage as written back. */
  tokensPerPassageWord: 2,
  /** One question with its options, explanation and quoted evidence. */
  tokensPerQuestion: 200,
  /** The title and the JSON around the reply. */
  replyTokens: 600,
} as const;

/**
 * What a practice costs a student (owner rule 2026-11-17, was its DeepSeek cost): like an exam from a file, a
 * fixed price per question delivered, never below `floorMargin` times the DeepSeek peak cost of that practice.
 */
export const READING_PRICE = { perQuestion: 2, floorMargin: 2 } as const;
/** DeepSeek peak list cost, in nano-dollars, of reading `textChars` (or `images` page photos) and returning a passage of `passageWords` with `questions` questions. */
export function readingPracticeCostNano(textChars: number, passageWords: number, questions: number, images = 0) {
  const rate = READING_PRACTICE_RATE;
  const chars = bounded(textChars, READING_LIMITS.textChars);
  const words = bounded(passageWords, READING_LIMITS.passageWords.max);
  const count = bounded(questions, READING_LIMITS.questions.max);
  const pictures = bounded(images, AI_IMAGE_LIMITS.perUpload);
  return costNanoUsd(
    // A practice reads pasted text, a document or page photos, never two of them, so the larger one is priced.
    rate.promptTokens + Math.max(Math.ceil(chars / rate.charsPerToken), pictures * AI_IMAGE_LIMITS.tokens),
    rate.replyTokens + words * rate.tokensPerPassageWord + count * rate.tokensPerQuestion,
  );
}
/** Credits for a practice from `textChars` of material (or `images` page photos) with a passage of `passageWords` and `questions` questions. */
export function readingPracticeCredits(textChars: number, passageWords: number, questions: number, images = 0) {
  const value = bounded(questions, READING_LIMITS.questions.max) * READING_PRICE.perQuestion;
  const floor = Math.ceil(READING_PRICE.floorMargin * readingPracticeCostNano(textChars, passageWords, questions, images) / NANO_PER_CREDIT);
  return Math.max(1, value, floor);
}
/** The reply budget, and the provider's `max_tokens`, of a practice with up to `questions` questions: the longest passage plus them. */
export function readingOutputTokens(questions: number) {
  const rate = READING_PRACTICE_RATE;
  return rate.replyTokens + READING_LIMITS.passageWords.max * rate.tokensPerPassageWord + bounded(questions, READING_LIMITS.questions.max) * rate.tokensPerQuestion;
}
/**
 * The most a practice from this material can cost: its known length (pasted text) or photo count, with the longest
 * passage and the `questions` the student asked for (the most there can be when it is not given). A document's text
 * is only known after extraction, so it holds the full-file price.
 */
export function readingPracticeHold(textChars: number, images = 0, questions: number = READING_LIMITS.questions.max) {
  return readingPracticeCredits(textChars, READING_LIMITS.passageWords.max, questions, images);
}

/**
 * Credits for a retry of a Reading Lab practice: new questions on the passage already saved with it. Half of what
 * a new practice with this passage (`passageChars` characters, `passageWords` words) and `questions` questions
 * costs (`RETRY_PRICE`). The passage and the count are known before the call, so this is also the hold. Reading
 * Lab practices are sold above DeepSeek's cost since 2026-11-17 (`READING_PRICE`), so half the price still covers
 * a retry's own cost.
 */
export function readingRetryCredits(passageChars: number, passageWords: number, questions: number) {
  return Math.max(1, retryShare(readingPracticeCredits(passageChars, passageWords, questions)));
}
/**
 * The retry price of a stored practice, from its own passage and `questions` (its current count, or the number
 * delivered): the page shows this figure and the server holds and settles it.
 */
export function readingRetryPrice(paragraphs: readonly string[], questions: number) {
  const count = Math.min(READING_LIMITS.questions.max, Math.max(READING_LIMITS.questions.min, Math.ceil(questions) || 0));
  return readingRetryCredits(paragraphs.join("\n").length, passageWords(paragraphs), count);
}
/** The reply budget, and the provider's `max_tokens`, of a retry that writes `questions` questions and no passage. */
export function readingRetryOutputTokens(questions: number) {
  return READING_PRACTICE_RATE.replyTokens + bounded(questions, READING_LIMITS.questions.max) * READING_PRACTICE_RATE.tokensPerQuestion;
}

/**
 * A JLPT/HSK/TOPIK reading text (owner request 2026-11-19: "generates reading content, charges credit"). The length the
 * student picks is known before the call, so the price is exact up front: twice the DeepSeek peak list
 * cost of the prompt budget and the reply budget of that length (`languageReadingOutputTokens`, also the call's
 * `max_tokens`). Short 8, medium 10, long 13. A retry after a reply that broke the level's script rules is not charged
 * again; two calls of one length still cost less than its price.
 */
export const LANGUAGE_READING_RATE = {
  /** The rules, the JSON shape, the allowed kanji (278 at N4) or HSK words (498 at HSK 2) and about 30 sampled words. */
  promptTokens: 5000,
  /** The title and the JSON around the sentences. */
  replyTokens: 300,
  /** One sentence: its words with their readings, and the Mongolian translation. */
  tokensPerSentence: 240,
} as const;
export const LANGUAGE_READING_PRICE = { floorMargin: 2 } as const;
const readingLength = (length: ReadingLength) => READING_LENGTHS[length] ?? READING_LENGTHS.long;
/** The reply budget, and the provider's `max_tokens`, of a text of this length: its most sentences. */
export function languageReadingOutputTokens(length: ReadingLength) {
  return LANGUAGE_READING_RATE.replyTokens + readingLength(length).max * LANGUAGE_READING_RATE.tokensPerSentence;
}
/** Credits for a reading text of this length (an unknown length prices as the longest). */
export function languageReadingCredits(length: ReadingLength) {
  return Math.ceil(LANGUAGE_READING_PRICE.floorMargin * costNanoUsd(LANGUAGE_READING_RATE.promptTokens, languageReadingOutputTokens(length)) / NANO_PER_CREDIT);
}

/**
 * A Reading Lab book above the free length (owner rules 2026-11-23): uploads are free up to `BOOK_LIMITS.freeWords`
 * (150,000 words); each started `perWords` (10,000) above it costs `credits` (50), so the most, at 200,000 words, is
 * 250. Charged once, after the student confirms the price shown, from any credits in the usual order (owner choice:
 * monthly and plan credits first, purchased last), and refunded if the book is not saved. Deleting the book later
 * does not refund it. No AI is called.
 */
export const BOOK_EXTRA_PRICE = { perWords: 10_000, credits: 50 } as const;
export function bookExtraCredits(words: number) {
  const over = Number.isFinite(words) ? Math.min(BOOK_LIMITS.maxWords, Math.ceil(words)) - BOOK_LIMITS.freeWords : BOOK_LIMITS.maxWords - BOOK_LIMITS.freeWords;
  return over > 0 ? Math.ceil(over / BOOK_EXTRA_PRICE.perWords) * BOOK_EXTRA_PRICE.credits : 0;
}

/**
 * Credits for a summary of a book part of `chars` characters (`cjk`: Japanese, Chinese or Korean text): twice the
 * DeepSeek peak list cost of reading it and writing the longest summary. A malformed length prices as the longest part.
 */
export function bookSummaryCredits(chars: number, cjk: boolean) {
  const read = Math.ceil(bounded(chars, BOOK_LIMITS.partChars) / (cjk ? BOOK_SUMMARY_RATE.cjkCharsPerToken : BOOK_SUMMARY_RATE.charsPerToken));
  return Math.max(1, Math.ceil(BOOK_HELP_PRICE.floorMargin * costNanoUsd(BOOK_SUMMARY_RATE.promptTokens + read, BOOK_SUMMARY_RATE.outputTokens) / NANO_PER_CREDIT));
}
/** Credits for one answer about a selected passage: twice the cost of its whole budget. */
export function bookPassageCredits() {
  return Math.ceil(BOOK_HELP_PRICE.floorMargin * costNanoUsd(BOOK_PASSAGE_RATE.promptTokens, BOOK_PASSAGE_RATE.outputTokens) / NANO_PER_CREDIT);
}

/**
 * Actions sold above their DeepSeek cost; every other action's price is its token budget's cost, except the two
 * retries (`RETRY_ACTIONS`), which are a share of the first generation's price.
 */
export const MARGIN_ACTIONS: readonly AiAction[] = ["vocabulary-import", "vocabulary-translate", "exam", "reading-practice", "language-reading", "book-summary", "book-passage"];
export const RETRY_ACTIONS: readonly AiAction[] = ["exam-retry", "reading-retry"];
/** Charges that call no AI and are priced by their own rule, not a token budget. */
export const FEE_ACTIONS: readonly AiAction[] = ["book-extra-words"];
/** The longest passage a stored practice can hold, in characters: what a Reading Lab retry reads at most. */
const READING_PASSAGE_CHARS = READING_LIMITS.paragraphs.max * READING_LIMITS.paragraph;
export const CREDIT_COSTS = {
  ...Object.fromEntries(AI_ACTION_IDS.map(action => [action, creditsForTokens(AI_ACTIONS[action].inputTokens, AI_ACTIONS[action].outputTokens)])),
  "vocabulary-import": vocabularyImportHold(VOCABULARY_LIMITS.importWords),
  "vocabulary-translate": vocabularyTranslateCredits(INBOX_LIMITS.translateWords * VOCABULARY_LIMITS.term, INBOX_LIMITS.translateWords),
  "exam": examHold(MY_EXAM_LIMITS.questions),
  "exam-retry": examRetryCredits(MY_EXAM_LIMITS.textChars, MY_EXAM_LIMITS.questions),
  "reading-practice": readingPracticeHold(READING_LIMITS.textChars),
  "reading-retry": readingRetryCredits(READING_PASSAGE_CHARS, READING_LIMITS.passageWords.max, READING_LIMITS.questions.max),
  "language-reading": languageReadingCredits("long"),
  "book-extra-words": bookExtraCredits(BOOK_LIMITS.maxWords),
  "book-summary": bookSummaryCredits(BOOK_LIMITS.partChars, true),
  "book-passage": bookPassageCredits(),
} as Record<AiAction, number>;
/**
 * An image attached to a conversation is billed by DeepSeek as at most 1,024 more input tokens, and the reply
 * first restates what it read (the prompt asks for that), budgeted here as this many more output tokens.
 * The owner asked on 2026-11-09 for a picture to raise a chat reply's price a little more than its bare
 * input cost: 2 credits per image at the peak price.
 */
export const IMAGE_OUTPUT_TOKENS = 600;
/**
 * Whole credits each image adds to that reply. Photos given to an import or an exam replace the document text,
 * which the action's budget already covers, so those prices do not change.
 */
export const IMAGE_CREDITS = creditsForTokens(AI_IMAGE_LIMITS.tokens, IMAGE_OUTPUT_TOKENS);
export const IMAGE_ACTIONS: readonly AiAction[] = ["chat", "review-coach", "practice-assistant", "math-tutor"];
const imageCount = (images: number) => Number.isFinite(images) ? Math.min(AI_IMAGE_LIMITS.perMessage, Math.max(0, Math.ceil(images))) : AI_IMAGE_LIMITS.perMessage;
/** The listed price of one action, plus the image surcharge when a conversation message carries images. */
export function creditCost(action: AiAction, images = 0) {
  return CREDIT_COSTS[action] + (IMAGE_ACTIONS.includes(action) ? imageCount(images) * IMAGE_CREDITS : 0);
}
/** The most one request of this action can ever hold: its price with the most images a message may carry. */
export function maxCreditCost(action: AiAction) { return creditCost(action, AI_IMAGE_LIMITS.perMessage); }
export function isAiAction(value: unknown): value is AiAction {
  return typeof value === "string" && Object.hasOwn(AI_ACTIONS, value);
}

/** The lowest and highest charge of an action; equal for every fixed-price action. */
export function creditRange(action: AiAction) {
  const max = CREDIT_COSTS[action];
  if (action === "vocabulary-import") return { min: vocabularyImportCredits(0, 1), max };
  if (action === "vocabulary-translate") return { min: vocabularyTranslateCredits(0, 1), max };
  if (action === "exam") return { min: examCredits(0, MY_EXAM_LIMITS.minQuestions), max };
  if (action === "exam-retry") return { min: examRetryCredits(0, MY_EXAM_LIMITS.minQuestions), max };
  if (action === "reading-practice") return { min: readingPracticeCredits(READING_LIMITS.minSourceChars, READING_LIMITS.passageWords.min, READING_LIMITS.questions.min), max };
  if (action === "reading-retry") return { min: readingRetryCredits(READING_LIMITS.minSourceChars, READING_LIMITS.passageWords.min, READING_LIMITS.questions.min), max };
  if (action === "language-reading") return { min: languageReadingCredits("short"), max };
  if (action === "book-extra-words") return { min: bookExtraCredits(BOOK_LIMITS.freeWords + 1), max };
  if (action === "book-summary") return { min: bookSummaryCredits(0, false), max };
  return { min: max, max };
}
/** "5" for a fixed price, "1–17" for a priced-by-result action. */
export function creditRangeLabel(action: AiAction) {
  const { min, max } = creditRange(action);
  return min === max ? String(max) : `${min}–${max}`;
}

export function writingCreditAction(action: "ideas" | "grammar" | "feedback"): AiAction {
  return action === "feedback" ? "writing-feedback" : action === "grammar" ? "writing-grammar" : "writing-ideas";
}
export function speakingCreditAction(action: string): AiAction {
  return action === "report" ? "speaking-report" : "speaking-turn";
}

/**
 * Monthly amounts an admin can change: the free credits and each plan's credits. Retired plans (IELTS, SAT) keep a
 * key so a subscription bought before 2026-11-13 still gets its credits until it ends.
 */
export type AllowanceKey = "free" | SubscriptionProgram;
export type AllowanceTable = Record<AllowanceKey, number>;
export const ALLOWANCE_KEYS = ["free", ...allPlans.map(plan => plan.program)] as AllowanceKey[];
export const CREDIT_ALLOWANCE_LIMITS = { min: 0, max: 100_000 } as const;
/** An admin grant adds bonus credits to one student's current month. */
export const CREDIT_GRANT_LIMITS = { min: 1, max: 10_000 } as const;
export function isAllowanceKey(value: unknown): value is AllowanceKey {
  return typeof value === "string" && (ALLOWANCE_KEYS as string[]).includes(value);
}
export function validAllowance(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= CREDIT_ALLOWANCE_LIMITS.min && value <= CREDIT_ALLOWANCE_LIMITS.max;
}
export function validGrant(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= CREDIT_GRANT_LIMITS.min && value <= CREDIT_GRANT_LIMITS.max;
}
/**
 * The AI credit packs on sale (owner rule 2026-11-17: several sizes, admin-editable). Admins add, change and remove packs
 * in the Prices tab (`CreditPack`, one row per pack); these are the fallback when no row exists. Owner rule 2026-11-20:
 * 200 for ₮3,000 (₮15 a credit), then ₮12 a credit for 500 and 1,000, with no discount for the larger pack.
 * Purchased credits never expire and are spent after the monthly and plan credits.
 */
export type CreditPackOffer = { credits: number; amountMnt: number };
export const DEFAULT_CREDIT_PACKS: readonly CreditPackOffer[] = [
  { credits: 200, amountMnt: 3000 }, { credits: 500, amountMnt: 6000 }, { credits: 1000, amountMnt: 12000 },
];
/** The single pack older code (the mobile app's plans route) still reads: the 1,000-credit pack. */
export const DEFAULT_CREDIT_PACK = { credits: 1000, amountMnt: 12000 } as const;
export const CREDIT_PACK_LIMITS = { credits: { min: 10, max: 100_000 }, amountMnt: { min: 1000, max: 1_000_000, step: 100 } } as const;
/** How many packs the list may hold. */
export const CREDIT_PACK_COUNT = { min: 1, max: 12 } as const;
export function validCreditPack(credits: unknown, amountMnt: unknown) {
  const { credits: c, amountMnt: m } = CREDIT_PACK_LIMITS;
  return typeof credits === "number" && Number.isInteger(credits) && credits >= c.min && credits <= c.max
    && typeof amountMnt === "number" && Number.isInteger(amountMnt) && amountMnt >= m.min && amountMnt <= m.max && amountMnt % m.step === 0;
}

/** A whole list of packs an admin saves: 1–12 valid packs with different credit amounts. */
export function validCreditPacks(value: unknown): value is CreditPackOffer[] {
  if (!Array.isArray(value) || value.length < CREDIT_PACK_COUNT.min || value.length > CREDIT_PACK_COUNT.max) return false;
  const seen = new Set<number>();
  for (const item of value) {
    if (!item || typeof item !== "object" || Array.isArray(item) || Object.keys(item).length !== 2) return false;
    const { credits, amountMnt } = item as Record<string, unknown>;
    if (!validCreditPack(credits, amountMnt) || seen.has(credits as number)) return false;
    seen.add(credits as number);
  }
  return true;
}

/** The code defaults, used where no admin-set row exists. */
export function defaultAllowances(): AllowanceTable {
  return Object.fromEntries([["free", FREE_MONTHLY_CREDITS], ...allPlans.map(plan => [plan.program, plan.aiCredits])]) as AllowanceTable;
}
const UB_OFFSET_MS = 8 * 3600_000;
/** The Ulaanbaatar calendar month a charge belongs to, as "YYYY-MM": the admin usage report and the dashboard history. */
export function creditPeriod(now: number) { return new Date(now + UB_OFFSET_MS).toISOString().slice(0, 7); }
/** 00:00 Ulaanbaatar on the 1st of the next calendar month. Before 2026-11-22 the free credits lapsed here. */
export function creditResetAt(now: number) {
  const local = new Date(now + UB_OFFSET_MS);
  return new Date(Date.UTC(local.getUTCFullYear(), local.getUTCMonth() + 1, 1) - UB_OFFSET_MS);
}
/**
 * The free credits' month (owner rule 2026-11-22): billing months counted from the account's registration, stepped
 * like a plan's months (`planMonth`), not the calendar month. `key` is its CreditPeriod row: the month's first
 * Ulaanbaatar day "YYYY-MM-DD", so it never collides with the calendar rows ("YYYY-MM") written before.
 */
export function freeCreditMonth(registeredAt: number, now: number): { key: string; start: number; end: number } {
  const anchor = Number.isFinite(registeredAt) ? registeredAt : now;
  // A clock behind the registration time counts as the first month.
  const month = planMonth(anchor, Number.MAX_SAFE_INTEGER, now) ?? { start: anchor, end: addCalendarMonth(new Date(anchor)).getTime() };
  return { key: new Date(month.start + UB_OFFSET_MS).toISOString().slice(0, 10), ...month };
}

export type TokenUsage = { prompt: number; cached: number; completion: number };
const count = (value: unknown) => typeof value === "number" && Number.isSafeInteger(value) && value >= 0 ? value : 0;
/** Reads DeepSeek's `usage` block; anything missing or malformed counts as zero. */
export function readUsage(value: unknown): TokenUsage {
  if (!value || typeof value !== "object" || Array.isArray(value)) return { prompt: 0, cached: 0, completion: 0 };
  const usage = value as Record<string, unknown>;
  const prompt = count(usage.prompt_tokens), cached = count(usage.prompt_cache_hit_tokens);
  return { prompt, cached: Math.min(cached, prompt), completion: count(usage.completion_tokens) };
}

/** Sums the provider's reported usage over one charged action, retries included. */
export class UsageMeter {
  prompt = 0;
  cached = 0;
  completion = 0;
  calls = 0;
  add(raw: unknown) {
    const usage = readUsage(raw);
    this.prompt += usage.prompt; this.cached += usage.cached; this.completion += usage.completion; this.calls += 1;
  }
  /** Actual list cost at the peak price, in whole micro-dollars rounded up. */
  costMicroUsd() { return Math.ceil(costNanoUsd(this.prompt, this.completion, this.cached) / 1000); }
}

/**
 * What an AI reply says about the credits: `balance` is every credit left (normal and yellow), `allowance` the
 * meter's size (this month's and the plan terms' credits plus the yellow credits still unspent) and `yellow` the
 * purchased credits left, which the page shows apart from the normal ones. A reply from a server older than the
 * yellow figure carries none (`null`); the page then keeps the yellow figure it had.
 */
export type CreditReceipt = { action: AiAction; spent: number; balance: number; allowance: number; yellow: number | null };
const whole = (item: unknown): item is number => typeof item === "number" && Number.isSafeInteger(item) && item >= 0;
/** Accepts only a well-formed receipt from an AI reply, for the page's balance display. */
export function readReceipt(value: unknown): CreditReceipt | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const receipt = (value as Record<string, unknown>).credits;
  if (!receipt || typeof receipt !== "object" || Array.isArray(receipt)) return null;
  const { action, spent, balance, allowance, yellow } = receipt as Record<string, unknown>;
  if (!isAiAction(action)) return null;
  if (![spent, balance, allowance].every(whole)) return null;
  if (yellow !== undefined && (!whole(yellow) || yellow > (balance as number))) return null;
  return { action, spent: spent as number, balance: balance as number, allowance: allowance as number, yellow: yellow === undefined ? null : yellow };
}

export function formatCredits(value: number) { return value.toLocaleString("en-US"); }
/** Micro-dollars as a short USD amount: four decimals below a dollar, two above. */
export function formatUsd(microUsd: number) {
  const usd = microUsd / 1e6;
  return "$" + (usd >= 1 ? usd.toFixed(2) : usd.toFixed(4));
}
/** What spent credits are worth at the credit's DeepSeek list value, in micro-dollars. */
export function creditValueMicroUsd(credits: number) { return Math.round(credits * CREDIT_USD * 1e6); }
