// Which handbook topic a mock question tests (owner request 2026-11-21: students practise the mocks' own questions on each
// grammar topic). Pure and erasable TypeScript: it reads a question's text, key and explanation, never the student's data.
// One topic per question; null when the question is not a grammar question (vocabulary, reading) or no rule is sure.
// - ЭЕШ English: the «Дүрэм, хэл зүй» domain, and Part II word-form tasks («correct word forms»). Ordered rules over the
//   Mongolian explanation, the prompt and the key: specific structures first, tense after them, word classes last.
// - SAT: the Standard English Conventions domain, from the English explanation.
// - TOEFL: Build a Sentence by its «Grammar focus: …» line; Complete the Words gaps only when the word is a function word.
// Every rule here was checked against the whole index on 2026-12-10 (1,072 questions read by topic). A rule reads the
// answer and the prompt before the explanation, because explanations name the wrong choices' grammar too.

export type MockSource = "eesh" | "sat" | "toefl";
export type MockQuestionText = {
  id?: string; source: MockSource; domain?: string; prompt?: string; passage?: string; context?: string; options?: string[];
  answers?: string[]; answerDisplay?: string; explanation?: string; groupInstructions?: string; build?: boolean; gap?: boolean;
};

const PREPS = /^(in|on|at|by|for|from|to|with|of|about|under|through|between|among|into|onto|since|during|across|along|over|off|behind|near|opposite|above|below|towards?|inside|outside|without|against|beside|around|past)$/i;
const TIME_PREPS = /^(in|on|at|since|for|during|by|from)$/i;
// What stands after the gap decides a time preposition («___ night», «___ 1st September»), not a word in the explanation.
const TIME_NOUN = /___ (the )?(\d|night|midnight|noon|midday|half past|quarter (past|to)|January|February|March|April|May|June|July|August|September|October|November|December|(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)days?|weekdays?|weekends?|morning|afternoon|evening|New Year|Christmas|spring|summer|autumn|winter|public holidays?)/;
const TRANSPORT = /___ (\w+ )?(foot|bus|car|train|plane|bike|bicycle|taxi|boat|ship)\b/i;
// Adjectives, verbs and nouns that keep one fixed preposition: the word before the gap.
const PREP_HEAD = /\b(good|bad|married|proud|interested|famous|afraid|keen|fond|tired|worried|capable|aware|responsible|similar|different|angry|sorry|accused|depend(s|ed)?|belong(s|ed)?|insist(s|ed)?|rel(y|ies|ied)|consists?|succeed(s|ed)?|apologi[sz]ed?|talent|effect|reason) ___/i;
const plain = (text: string) => text.replace(/\[[A-E] |\]/g, "");
const MODAL = /\b(must|mustn't|needn't|should|shouldn't|could|couldn't|can|can't|might|may|have to|has to|had to|don't have|doesn't have|had better|ought|be able|was able|were able|would)\b/i;
const parts = (answer: string) => answer.split(" / ").map(part => part.trim()).filter(Boolean);

type Text = { e: string; p: string; a: string; o: string[] };

const BE = /\b(am|is|are|was|were|be|been|being)\b/i;
const STRONG_TENSE = /төгссөн|үргэлжилсэн|үргэлжилж (буй|байгаа|байх)|өнгөрсөн энгийн|одоо энгийн|ирээдүйн|Present Perfect|Past Perfect|Continuous/i;
const QUANT = /^(a few|few|a little|little|much|many|a lot of|lots of|a lot|plenty of|some|any|no|none|hardly any|half|half of|several|each|every|both|both of|either|either of|neither|neither of|all|all of|each of|none of|most of|a great deal of|a large number of|a number of|the number of|an amount of)$/i;
const INDEF = /^(some|any|no|every)(one|body|thing|where)$|^no one$/i;
const LINK: [RegExp, string][] = [
  [/^(although|though|even though|despite|in spite of|however|whereas|while|but|nevertheless|yet|on the other hand)$/i, "contrast"],
  [/^(so that|in order to|in order that|so as to|in order not to)$/i, "purpose"],
  [/^(because|because of|due to|thanks to|as a result|as a result of|therefore|owing to|consequently|so|that's why)$/i, "cause-result"],
  [/^(until|before|after|as soon as|once|by the time)$/i, "time-clauses"],
  [/^(unless|provided|providing|as long as|in case)$/i, "unless-provided"],
  [/^(moreover|furthermore|in addition|for example|for instance|besides|also|what's more)$/i, "transitions"],
  [/^(and|or|nor|either … or|neither … nor|both … and|not only)$/i, "coordinating"],
];

function tenseTopic(x: Text): string {
  const e = x.e, a = x.a.toLowerCase();
  if (/ирээдүйн (төгссөн|үргэлжилсэн)/i.test(e) || /\bwill (have|be) \w+(ed|en|ing|t|wn)\b|\bwill have been\b/.test(a)) return "future-continuous-perfect";
  if (/одоо төгссөн үргэлжилсэн/i.test(e) || /\b(has|have) been \w+ing\b/.test(a)) return "present-perfect-continuous";
  if (/өнгөрсөн төгссөн үргэлжилсэн/i.test(e) || /\bhad been \w+ing\b/.test(a)) return "past-perfect-continuous";
  if (/өнгөрсөн тодорхой|дууссан хугацаа/i.test(e) && !/^had\b/.test(a)) return "past-simple";
  if (/өнгөрсөн төгссөн|Past Perfect/i.test(e) || /^had \w+/.test(a)) return "past-perfect";
  if (/одоо төгссөн|Present Perfect/i.test(e) || /^(has|have|'ve|haven't|hasn't) \w+/.test(a)) return "present-perfect";
  if (/өнгөрсөн үргэлжилсэн|өнгөрсөнд үргэлжилж/i.test(e) || /^(was|were) \w+ing\b/.test(a)) return "past-continuous";
  if (/байдал заасан|байдал илэрхийлдэг|stative/i.test(e)) return "stative-verbs";
  if (/ирээдүй/i.test(e) && /одоо (энгийн|цаг)/i.test(e) && /\b(when|until|as soon as|before|after|if)\b/i.test(x.p)) return "time-clauses";
  if ((/одоо үргэлжилсэн|одоо үргэлжилж буй|яг одоо/i.test(e) && !(/одоо энгийн/i.test(e) && !/ing\b/.test(a))) || /^(am|is|are|'m|'re|'s) \w+ing\b/.test(a))
    return /ирээдүй|төлөвлө|товло|тохиролц/i.test(e) ? "present-for-future" : "present-continuous";
  if (/өнгөрсөн энгийн|өнгөрсөн цаг/i.test(e)) return "past-simple";
  if (/одоо энгийн|давтагд|байнга|doesn't|don't|“does”/i.test(e)) return "present-simple";
  if (/ирээдүй|going to|\bwill\b/i.test(e) || /^(will|won't|am going|is going|are going)\b/.test(a)) return "future-will-going";
  return "tense-consistency";
}

// ЭЕШ grammar questions: the first rule that matches wins. Answer-shape rules (a preposition, a quantifier, a linking word)
// come before the explanation-keyword rules, and tense and agreement come last because many explanations name a tense or a
// number in passing.
const EESH_RULES: [string | ((x: Text) => string), (x: Text) => boolean][] = [
  ["phrasal-verbs", x => /phrasal|хэлц үйл үг/i.test(x.e) && !(STRONG_TENSE.test(x.e) && x.a.includes(" / "))],
  ["used-to", x => /\b(used to|use to|get used|be used)\b/i.test(plain(x.p) + " " + x.a + " " + x.o.join(" ")) && /дасса|дадал|used to|өмнө нь/i.test(x.e)],
  [x => /suggest|admit|deny|recommend|insist|apologi[sz]|accuse|offer|refuse|promise|warn|invite/i.test(x.a) ? "reporting-verbs"
    : /асуулт/i.test(x.e) || /\b(if|whether)\b/i.test(x.a) ? "reported-questions"
    : /тушаал|хүсэлт|\b(told|asked|ordered|advised) \w+ (to|not to)\b/i.test(x.e + " " + x.a) ? "reported-commands" : "reported-statements",
   x => /шууд бус|reported|дамжуул/i.test(x.e) || /\basked( me| him| her| us| them)? ___/i.test(x.p)],
  [x => parts(x.a).every(part => TIME_PREPS.test(part)) && (TIME_NOUN.test(x.p) || parts(x.a).some(part => /^(since|during)$/i.test(part))) ? "prepositions-time"
    : TRANSPORT.test(x.p) ? "prepositions-other"
    : PREP_HEAD.test(x.p) || /хэвшсэн|хэвшдэг|хэвшиж|тогтвортой|тогтсон хэллэг|хамт хэрэглэгд|хэрэглэгддэг холбоо|угтвар үгээр авдаг|dependent/i.test(x.e) ? "dependent-prepositions"
    : /байр|газар|хот|орц|хөдөл|чиглэл|дотор|дээр|доор|цэг|тойр|гатл|хөндлөн/i.test(x.e) ? "prepositions-place" : "prepositions-other",
   x => parts(x.a).length > 0 && parts(x.a).every(part => PREPS.test(part) || (part.toLowerCase() === "as" && /угтвар/i.test(x.e)))],
  ["wish-if-only", x => /\bwish\b|if only|would rather|it's time/i.test(x.p + " " + x.a)],
  [x => /холимог|mixed/i.test(x.e) ? "conditional-mixed" : /^(unless|provided|providing|as long as|in case|on condition)/i.test(x.a) ? "unless-provided"
    : /1-р төрл|0-р төрл/i.test(x.e) && (x.p.includes("[A ") ? !/2-р|3-р/.test(x.e) : !/\b(would|could|were|had)\b/i.test(x.a)) ? "conditional-zero-first"
    : /would have|had \w+(ed|en)\b|3-р|гуравдугаар/i.test(x.a + " " + x.e) ? "conditional-third"
    : /\bwould\b|\bwere\b|2-р|хоёрдугаар|бодит бус|төсөөл/i.test(x.a + " " + x.e) ? "conditional-second" : "conditional-zero-first",
   x => (/нөхцөл|unless|provided|as long as/i.test(x.e) || (/\bif\b/i.test(x.e) && /\bwould\b|\bhad\b|\bwere\b/i.test(x.a))) && !/^“?(until|before)/i.test(x.a)
     && !LINK.some(([pattern, topic]) => topic !== "unless-provided" && pattern.test(x.a))],
  ["causative", x => /үйлдүүлэх|causative|have something done|get something done/i.test(x.e)],
  [x => /it is (said|thought|believed|reported|known)|(is|are|was|were) (said|thought|believed|reported|known) to/i.test(x.a + " " + x.p) ? "passive-reporting"
    : /\b(been|being|will be|be \w+(ed|en))\b/i.test(x.a) || /\b(can|could|should|must|may|might) be\b/i.test(x.a) ? "passive-tenses" : "passive-basic",
   x => /үйлдэгдэх хэв|идэвхгүй хэв|passive/i.test(x.e) && (x.p.includes("[A ") || (BE.test(x.a) && !/\b(am|is|are|was|were|be|been) \w+ing$/i.test(x.a)))],
  [x => /\b(of|,) ___/.test(x.p) && /^(which|whom|who)$/i.test(x.a) || /, \[[A-E] (who|which|that)\]/.test(x.p) ? "relative-non-defining"
    : /^(whose|where|when|whom)$/i.test(x.a) ? "relative-whose-where" : /таслал|нэмэлт мэдээлэл|non-defining/i.test(x.e) ? "relative-non-defining" : "relative-defining",
   x => /харьцангуй|тодотгол өгүүлбэр/i.test(x.e) || /^(who|which|whose|whom|where|that)$/i.test(x.a)],
  ["present-for-future", x => /товло|тохиролц|төлөвлө/i.test(x.e) && /^(am |is |are |'m |'re )?\w+ing( \/|$)/i.test(x.a)],
  ["adjective-order", x => /^[a-z]+(,? [a-z]+){2,4}$/i.test(x.a) && !/\b(is|are|was|were|has|have|had|will|be|been|the|a|an)\b/i.test(x.a) && (x.e.match(/сэтгэгдэл|үнэлгээ|хэмжээ|өнгө|нас|хэлбэр|гарал|материал|юугаар хийс/gi) ?? []).length >= 2],
  ["so-such-too-enough", x => (/^(so|such|too|enough|so many|so much|such a|such an|too many|too much|not enough|\w+ enough|too \w+)$/i.test(x.a) && !(/^so$/i.test(x.a) && /шалтгаан|үр дагавар/i.test(x.e)))
    || (/^(so|such) \w+/i.test(x.a) && /that/i.test(x.p)) || (/\b(too|enough)\b/i.test(x.a) && /too|enough/i.test(x.e))],
  [x => INDEF.test(x.a) ? "indefinite-pronouns" : /^(each|every|both|both of|either|either of|neither|neither of|all|all of|each of|none|none of)$/i.test(x.a) ? "each-every-both"
    : /^(some|any|no)$/i.test(x.a) ? "some-any-no" : "much-many-few-little",
   x => QUANT.test(x.a) || INDEF.test(x.a)],
  [x => LINK.find(([pattern]) => pattern.test(x.a))![1], x => LINK.some(([pattern]) => pattern.test(x.a))],
  [x => /хавсралт асуулт/i.test(x.e) || /,\s*\w+n't\s+\w+\s*\?|,\s*(is|are|do|does|did|have|has|can|will|shall|was|were)\s+\w+\s*\?/i.test(x.a) ? "question-tags" : "short-answers",
   x => /хавсралт асуулт/i.test(x.e) || /^(so|neither|nor) (am|is|are|was|were|do|does|did|have|has|had|can|could|will|would|should) (i|you|he|she|we|they)\.?$|^me (too|neither)\.?$|^(yes|no)[,.!]/i.test(x.a)],
  ["possessive-pronouns", x => /^(my|your|his|her|its|our|their|mine|yours|hers|ours|theirs)$/i.test(x.a)],
  ["reflexive-pronouns", x => /self$|selves$|^each other$|^one another$/i.test(x.a)],
  ["adjective-adverb", x => /тэмдэг нэр биш дайвар|дайвар үг биш тэмдэг нэр|дайвар үг хэрэгтэй|тэмдэг нэр хэрэгтэй/i.test(x.e) || /^(hardly|hard|lately|late)$/i.test(x.a)],
  ["subject-verb-agreement", x => /^(is|are|was|were|has|have|do|does)$/i.test(x.a) && /ганц тоо|олон тоо|тоологдохгүй/i.test(x.e) && !/үйлдэгдэх хэв/i.test(x.e)],
  [x => /^(similar|similar to|the same|the same as|same|different|different from|like)$/i.test(x.a) || /as … as|as \w+ as|\bas \/ as\b/i.test(x.e + " " + x.a) || /^as$/i.test(x.a) ? "as-as"
    : /^(the )?(most|least|best|worst|\w+est)\b/i.test(x.a) ? "superlatives"
    : /\bthan\b/i.test(x.p + " " + x.a) || /^(the )?(more|less|fewer|better|worse|\w+er)\b/i.test(x.a) ? "comparatives" : /дээд зэрэг|оргил зэрэг/i.test(x.e) ? "superlatives" : "comparatives",
   x => /харьцуул|дээд зэрэг|оргил зэрэг|адилтга|as … as/i.test(x.e) || /\bthan\b|^as( \/ as)?$|^as \w+ as$|^(the )?same( as)?$|^similar( to)?$/i.test(x.a)],
  [x => /have \w+(ed|en)\b|have been\b/i.test(x.a) || /___ have \w+/i.test(x.p) ? "modals-past" : /чадвар|чадах|able to/i.test(x.e) ? "modals-ability"
    : /зөвшөөрөл|эелдэг|хүсэлт/i.test(x.e) && /^(can|could|may|might|can't|would)\b/i.test(x.a) ? "modals-permission" : /магадлал|таамаг|итгэл|боломжгүй|магадгүй|must be|can't be/i.test(x.e + " " + x.a) ? "modals-deduction" : "modals-obligation",
   x => MODAL.test(x.a) && parts(x.a).length === 1 && /модаль|үүрэг|чадвар|чадах|зөвлөгөө|сануулга|боломж|хориг|шаардлага|магадлал|магадгүй|зөвшөөрөл|таамаг|итгэл|эелдэг/i.test(x.e)],
  ["subject-verb-agreement", x => /ганц тоонд тооцогд/i.test(x.e) && x.p.includes("[A ")],
  [x => /\b(can|could|able)\b/i.test(plain(x.p)) ? "modals-ability" : "modals-obligation", x => /модаль үйл үгийн (дараа|ард|араас)/i.test(x.e) && x.p.includes("[A ")],
  [x => /“?to”? нь (инфинитивийн биш )?угтвар|угтвар үгийн (ард|араас|дараа)|“for” угтвар/i.test(x.e) ? "preposition-gerund"
    : /хүний дараа|дараа хүн|хүн, дараа нь|хүн \+|тусагдахуун/i.test(x.e) ? "verb-object-infinitive" : "gerund-infinitive",
   x => /герунд|инфинитив|-ing хэлбэр|\+ -ing|“to” \+|to \+ үйл|“to”-гүй|“how to”/i.test(x.e)],
  [x => /^[–—-]$|артикльгүй|артикль (ордоггүй|хэрэглэхгүй)/i.test(x.a + " " + x.e) ? "zero-article" : "articles",
   x => (/артикл|эгшиг авиа|гийгүүлэгч|эгшгээр/i.test(x.e) && !(x.p.includes("[A ") && /олон тоо хэрэглэ/i.test(x.e))) || /^(a|an|the)( \/ (a|an|the|–))*$/i.test(x.a)],
  [x => /тоологдохгүй/i.test(x.e) ? "countable-uncountable" : "plural-nouns",
   x => /олон тоо нь|олон тоо хэрэглэ|олон тоондоо|олон тооны “?-s”? авахгүй|олон тооны “?-s”? авдаггүй|дүрмийн бус “|-ves|олон тооны нэр үг ордог|ганц, олон тоондоо/i.test(x.e) && !BE.test(x.a)],
  ["there-it", x => (/“There (is|are)”|There is” биш|There are” биш/i.test(x.e) || /^There ___/.test(x.p)) && /^(is|are|was|were)( \/ .*)?$/i.test(x.a)],
  ["subject-verb-agreement", x => /үйл үг|туслах үйл/i.test(x.e) && /ганц тоо|олон тоо|3-р бие|гуравдугаар бие/i.test(x.e)
    && (x.p.includes("[A ") || /өгүүлэгдэхүүн|тоонд тооцогд/i.test(x.e)) && !(STRONG_TENSE.test(x.e) && x.a.split(/\s+/).length >= 2)],
  [tenseTopic, x => STRONG_TENSE.test(x.e) || /туслах үйл үг|цагийн хэлбэр|цагт (байх|орно)|цаг шаард/i.test(x.e)],
  ["subject-verb-agreement", x => /ганц тоо|олон тоо|тоогоор/i.test(x.e) && /^(is|are|was|were|has|have|do|does|don't|doesn't)$/i.test(x.a)],
  [x => /эргэх/i.test(x.e) ? "reflexive-pronouns" : /эзэмшлийн/i.test(x.e) ? "possessive-pronouns" : "personal-pronouns", x => /төлөөний үг/i.test(x.e)],
  [x => /(ed|ing)$/i.test(x.a) && /мэдрэмж|сэтгэгдэл|-ed|-ing/i.test(x.e) ? "ed-ing-adjectives" : "adjective-adverb", x => /тэмдэг нэр|дайвар/i.test(x.e)],
  [x => /эзэмшил|'s\b|’s\b/i.test(x.e + " " + x.a) ? "possessive-nouns" : "plural-nouns", x => /нэр үг|эзэмшил/i.test(x.e) && !/үйл үг/i.test(x.e)],
  [x => /үгийн дараалал/i.test(x.e) ? "word-order" : "wh-questions", x => /асуух үг|асуулт|үгийн дараалал/i.test(x.e)],
];

// Questions no rule can file from their wording: the id decides (ids never change; publishing edits wording only).
const FILED: Record<string, string> = {
  "eesh-english-2023-e4-q16": "word-formation", // «the young chef's creative [cook]»: the slip is the word form, not the possessive
};

function eeshTopic(q: MockQuestionText): string | null {
  if (/word forms?/i.test(q.groupInstructions ?? "")) return "word-formation";
  if (q.domain !== "Дүрэм, хэл зүй") return null;
  // «Choose the appropriate response» dialogues: «So do I», «Not yet», «I'm afraid so».
  if (/appropriate response/i.test(q.groupInstructions ?? "")) return "short-answers";
  const x: Text = { e: q.explanation ?? "", p: [q.prompt, q.passage, q.context].filter(Boolean).join(" "), a: String(q.answerDisplay ?? q.answers?.[0] ?? "").trim(), o: q.options ?? [] };
  for (const [topic, test] of EESH_RULES) if (test(x)) return typeof topic === "string" ? topic : topic(x);
  return null;
}

function satTopic(q: MockQuestionText): string | null {
  if (q.domain !== "Standard English Conventions") return null;
  const e = (q.explanation ?? "").toLowerCase(), a = String(q.answers?.[0] ?? "");
  if (/modifier|opening phrase|introductory (\w+ )?phrase|must modify|describes the|who did|dangling/.test(e)) return "modifiers";
  if (/parallel/.test(e)) return "parallelism";
  if (/^(whose|who's)\b/i.test(a)) return "relative-whose-where";
  if (/^(its|it's|their|they're|there)\b/i.test(a) && /possess|contraction|marks possession/.test(e)) return "possessive-pronouns";
  if (/possess|apostrophe|plural noun|plural form/.test(e)) return "possessive-nouns";
  if (/pronoun/.test(e)) return "pronoun-agreement";
  if (/agree|singular subject|plural subject|subject is (singular|plural)|subject .* verb/.test(e)) return "subject-verb-agreement";
  if (/tense|simple past|past perfect|present perfect|verb form|finite verb|main verb|in the past/.test(e)) return /fragment|lacks a main verb|finite/.test(e) ? "sentence-boundaries" : "tense-consistency";
  if (/:(\s|$)/.test(a)) return "semicolons-colons";
  if (/nonessential|non-essential|supplementary|parenthetical|appositive|pair of (commas|dashes)|opened with a dash|interrupt/.test(e)) return "commas";
  if (/independent clause|run-on|comma splice|fragment|complete sentence|two sentences|separate sentences/.test(e)) return "sentence-boundaries";
  if (/colon|dash/.test(e) || /^[:—]/.test(a)) return "semicolons-colons";
  if (/semicolon/.test(e)) return "sentence-boundaries";
  if (/comma|no punctuation|list/.test(e)) return "commas";
  return null;
}

const FOCUS: Record<string, string> = { "embedded question": "indirect-questions", "negation": "negation", "wh question": "wh-questions", "yes no question": "yes-no-questions",
  "perfect": "present-perfect", "relative clause": "relative-defining", "conditional": "conditional-second", "passive": "passive-tenses", "comparison": "comparatives",
  "modal": "modals-obligation", "infinitive": "gerund-infinitive", "statement": "word-order" };
const WORD_TOPIC: [RegExp, string][] = [
  [/^(the|a|an)$/, "articles"], [/^(this|these|those|that)$/, "demonstratives"], [/^(it|they|them|he|she|him|we|us)$/, "personal-pronouns"],
  [/^(its|their|his|her|our)$/, "possessive-pronouns"], [/^(whose|whom)$/, "relative-whose-where"], [/^(which|who)$/, "relative-defining"],
  [/^(of|to|in|on|at|for|with|by|from|into|about|through|during|across|between|among|without|within|under|over)$/, "prepositions-other"],
  [/^(and|or|but|nor)$/, "coordinating"], [/^(although|though|while|whereas)$/, "contrast"], [/^(because|since|so)$/, "cause-result"],
  [/^(when|until|before|after|once)$/, "time-clauses"], [/^(if|unless)$/, "conditional-zero-first"], [/^(than|more|most|less|least)$/, "comparatives"],
  [/^(many|much|few|little|some|several)$/, "much-many-few-little"], [/^(each|every|both|all|either|neither)$/, "each-every-both"],
  [/^(can|could|may|might|must|should|would|will)$/, "modals-ability"],
];

function toeflTopic(q: MockQuestionText): string | null {
  if (q.build) {
    const focus = /Grammar focus: ([^.]+)\./.exec(q.explanation ?? "")?.[1]?.toLowerCase();
    const topic = focus ? FOCUS[focus] : undefined;
    if (!topic) return null;
    const answer = String(q.answerDisplay ?? q.answers?.[0] ?? "");
    if (/\bI wish\b|\bif only\b/i.test(answer)) return "wish-if-only";
    if (topic === "conditional-second" && /\b(unless|as long as|provided)\b/i.test(answer)) return "unless-provided";
    if (topic === "relative-defining") return /\b(whose|whom|where)\b/i.test(answer) ? "relative-whose-where" : topic;
    if (topic === "gerund-infinitive") return /\b(ask|tell|want|like|need|expect|allow|remind|advise|invite|encourage)(s|ed)? (me|you|him|her|us|them|someone|somebody|(the|a|an|my|your|our) \w+) to \w+/i.test(answer) ? "verb-object-infinitive" : topic;
    if (topic === "conditional-second") return /would have|had \w+(ed|en)\b/i.test(answer) ? "conditional-third" : /\bwould\b|\bwere\b/i.test(answer) ? "conditional-second" : "conditional-zero-first";
    if (topic === "present-perfect") return /\bhad \w+/i.test(answer) ? "past-perfect" : /\b(has|have) been \w+ing\b/i.test(answer) ? "present-perfect-continuous" : "present-perfect";
    if (topic === "modals-obligation") return /\b(should|shouldn't|might|may|must|could|couldn't|can't|needn't) have \w+/i.test(answer) ? "modals-past"
      : /\b(might|may|must|could|can't) be\b/i.test(answer) ? "modals-deduction" : /^(could|can|would|will|may) (you|i|we)\b/i.test(answer) ? "modals-permission"
      : /\b(can|could|able)\b/i.test(answer) ? "modals-ability" : "modals-obligation";
    if (topic === "passive-tenses") return /\b(has|have|had) (\w+ )?been|\bbeing\b|\bwill be\b|\b(can|could|should|must|may|might) be\b/i.test(answer) ? "passive-tenses" : "passive-basic";
    if (topic === "comparatives") return /\bthe (most|least|\w+est)\b/i.test(answer) ? "superlatives" : /\bas \w+ as\b/i.test(answer) ? "as-as" : "comparatives";
    return topic;
  }
  if (q.gap) {
    const word = String(q.answerDisplay ?? "").toLowerCase();
    return WORD_TOPIC.find(([pattern]) => pattern.test(word))?.[1] ?? null;
  }
  return null;
}

/** The handbook topic one mock question tests, or null. */
export function grammarTopicOf(question: MockQuestionText): string | null {
  if (question.id && FILED[question.id]) return FILED[question.id];
  if (question.source === "eesh") return eeshTopic(question);
  if (question.source === "sat") return satTopic(question);
  return toeflTopic(question);
}
