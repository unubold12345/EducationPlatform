// The English grammar handbook's map (owner request 2026-11-21: "PUT ALL POSSIBLE GRAMMAR OF ENGLISH. And show which grammars
// can be used in the exam"): every topic of English grammar from A1 to C1, in 17 groups. Pure, client-safe: names only. The
// rules and exercises are in `handbook/<group>.ts` (server only, they hold keys); which mocks test a topic is counted from the
// mocks themselves (`mock-index.ts`). IELTS has no grammar questions, so `ielts` marks where a topic earns Writing and Speaking
// marks (Grammatical Range and Accuracy) instead.

export type GrammarLevel = "A1" | "A2" | "B1" | "B2" | "C1";
export type IeltsUse = "task1" | "task2" | "speaking";
export type GrammarGroupId = "nouns" | "pronouns" | "adjectives" | "present" | "past" | "future" | "modals" | "verb-patterns" | "passive"
  | "questions" | "conditionals" | "reported" | "clauses" | "linking" | "sentence" | "advanced" | "words";
export type GrammarGroup = { id: GrammarGroupId; title: string; en: string };
export type GrammarTopicMeta = { id: string; group: GrammarGroupId; title: string; en: string; level: GrammarLevel; ielts?: IeltsUse[] };

export const GRAMMAR_GROUPS: readonly GrammarGroup[] = [
  { id: "present", title: "Одоо цаг", en: "Present tenses" },
  { id: "past", title: "Өнгөрсөн цаг", en: "Past tenses" },
  { id: "future", title: "Ирээдүй цаг ба цагийн дараалал", en: "Future and sequence of tenses" },
  { id: "modals", title: "Модаль үйл үг", en: "Modal verbs" },
  { id: "passive", title: "Үйлдэгдэх хэв", en: "Passive voice" },
  { id: "verb-patterns", title: "Үйл үгийн загвар", en: "Verb patterns" },
  { id: "questions", title: "Асуулт ба үгүйсгэл", en: "Questions and negation" },
  { id: "conditionals", title: "Нөхцөлт өгүүлбэр ба wish", en: "Conditionals and wishes" },
  { id: "reported", title: "Шууд бус яриа", en: "Reported speech" },
  { id: "nouns", title: "Нэр үг, артикль ба тоо хэмжээ", en: "Nouns, articles and quantifiers" },
  { id: "pronouns", title: "Төлөөний үг", en: "Pronouns" },
  { id: "adjectives", title: "Тэмдэг нэр, дайвар үг ба харьцуулалт", en: "Adjectives, adverbs and comparison" },
  { id: "clauses", title: "Харьцангуй ба нэрийн өгүүлбэр", en: "Relative and noun clauses" },
  { id: "linking", title: "Холбоос үг ба нийлмэл өгүүлбэр", en: "Linking words and complex sentences" },
  { id: "sentence", title: "Өгүүлбэрийн бүтэц ба цэг таслал", en: "Sentence structure and punctuation" },
  { id: "advanced", title: "Онцлох ба ахисан бүтэц", en: "Emphasis and advanced structures" },
  { id: "words", title: "Угтвар үг ба үг бүтээх", en: "Prepositions and word formation" },
];

const t = (group: GrammarGroupId, id: string, level: GrammarLevel, title: string, en: string, ielts?: IeltsUse[]): GrammarTopicMeta =>
  ({ id, group, title, en, level, ...(ielts ? { ielts } : {}) });

export const GRAMMAR_TOPICS: readonly GrammarTopicMeta[] = [
  t("present", "present-simple", "A1", "Одоо энгийн цаг", "Present simple", ["task1", "speaking"]),
  t("present", "present-continuous", "A1", "Одоо үргэлжилсэн цаг", "Present continuous", ["speaking"]),
  t("present", "stative-verbs", "B1", "Байдал заасан үйл үг", "Stative verbs"),
  t("present", "present-perfect", "B1", "Одоо төгссөн цаг", "Present perfect", ["task1", "task2", "speaking"]),
  t("present", "present-perfect-continuous", "B2", "Одоо төгссөн үргэлжилсэн цаг", "Present perfect continuous", ["speaking"]),

  t("past", "past-simple", "A1", "Өнгөрсөн энгийн цаг", "Past simple", ["task1", "speaking"]),
  t("past", "past-continuous", "A2", "Өнгөрсөн үргэлжилсэн цаг", "Past continuous", ["speaking"]),
  t("past", "past-perfect", "B1", "Өнгөрсөн төгссөн цаг", "Past perfect", ["task1", "speaking"]),
  t("past", "past-perfect-continuous", "B2", "Өнгөрсөн төгссөн үргэлжилсэн цаг", "Past perfect continuous"),
  t("past", "used-to", "B1", "used to, would, be used to", "Used to, would, be used to", ["speaking"]),

  t("future", "future-will-going", "A2", "will ба be going to", "Will and going to", ["task1", "speaking"]),
  t("future", "present-for-future", "B1", "Ирээдүйг одоо цагаар", "Present tenses for the future", ["speaking"]),
  t("future", "future-continuous-perfect", "B2", "Ирээдүйн үргэлжилсэн ба төгссөн цаг", "Future continuous and future perfect", ["task1"]),
  t("future", "time-clauses", "B1", "when, until, as soon as-ийн дараах цаг", "Future time clauses"),
  t("future", "tense-consistency", "B2", "Цагийн уялдаа", "Tense consistency", ["task1", "task2"]),

  t("modals", "modals-ability", "A2", "can, could, be able to", "Ability"),
  t("modals", "modals-obligation", "B1", "must, have to, should, needn't", "Obligation and advice", ["task2"]),
  t("modals", "modals-permission", "A2", "Зөвшөөрөл ба хүсэлт", "Permission and requests", ["speaking"]),
  t("modals", "modals-deduction", "B2", "Магадлал ба таамаг (must, might, can't)", "Deduction and possibility", ["task2", "speaking"]),
  t("modals", "modals-past", "B2", "should have, must have, could have", "Modals in the past"),

  t("passive", "passive-basic", "B1", "Үйлдэгдэх хэв: одоо ба өнгөрсөн", "Passive: present and past", ["task1"]),
  t("passive", "passive-tenses", "B2", "Үйлдэгдэх хэв: бүх цаг ба модаль", "Passive in all tenses and with modals", ["task1", "task2"]),
  t("passive", "passive-reporting", "C1", "It is said that, is thought to", "Impersonal passive", ["task2"]),
  t("passive", "causative", "B2", "have/get something done", "Causative"),

  t("verb-patterns", "gerund-infinitive", "B1", "Герунд ба инфинитив", "Gerund or infinitive", ["task2"]),
  t("verb-patterns", "verb-object-infinitive", "B1", "want somebody to, make, let", "Verb + object + infinitive", ["task2"]),
  t("verb-patterns", "preposition-gerund", "B1", "Угтвар үгийн ард -ing", "Preposition + -ing", ["task2"]),
  t("verb-patterns", "phrasal-verbs", "B1", "Phrasal verb", "Phrasal verbs", ["speaking"]),
  t("verb-patterns", "dependent-prepositions", "B2", "Хэвшсэн угтвар үг (depend on, interested in)", "Dependent prepositions", ["task2"]),

  t("questions", "yes-no-questions", "A1", "Тийм/үгүй асуулт", "Yes/no questions"),
  t("questions", "wh-questions", "A2", "Wh- асуулт ба өгүүлэгдэхүүний асуулт", "Wh-questions and subject questions"),
  t("questions", "indirect-questions", "B1", "Шууд бус асуулт (Do you know where…)", "Indirect and embedded questions", ["speaking"]),
  t("questions", "question-tags", "B1", "Хавсралт асуулт", "Question tags"),
  t("questions", "short-answers", "B1", "Богино хариулт, so do I, neither do I", "Short answers and so/neither"),
  t("questions", "negation", "B1", "Үгүйсгэл (not, never, no, any)", "Negation"),

  t("conditionals", "conditional-zero-first", "A2", "0 ба 1-р нөхцөл", "Zero and first conditional", ["task2"]),
  t("conditionals", "conditional-second", "B1", "2-р нөхцөл", "Second conditional", ["task2", "speaking"]),
  t("conditionals", "conditional-third", "B2", "3-р нөхцөл", "Third conditional", ["speaking"]),
  t("conditionals", "conditional-mixed", "C1", "Холимог нөхцөл", "Mixed conditionals"),
  t("conditionals", "unless-provided", "B2", "unless, provided, as long as, in case", "Unless, provided, in case", ["task2"]),
  t("conditionals", "wish-if-only", "B2", "wish, if only, would rather", "Wishes and regrets", ["speaking"]),

  t("reported", "reported-statements", "B1", "Шууд бус яриа: мэдэгдэл", "Reported statements"),
  t("reported", "reported-questions", "B1", "Шууд бус яриа: асуулт", "Reported questions"),
  t("reported", "reported-commands", "B1", "Шууд бус яриа: тушаал, хүсэлт", "Reported commands and requests"),
  t("reported", "reporting-verbs", "B2", "suggest, admit, deny гэх мэт үйл үг", "Reporting verbs", ["task2"]),

  t("nouns", "plural-nouns", "A1", "Нэр үгийн олон тоо", "Plural nouns"),
  t("nouns", "countable-uncountable", "A2", "Тоологдох ба тоологдохгүй нэр үг", "Countable and uncountable nouns", ["task1"]),
  t("nouns", "possessive-nouns", "B1", "Эзэмшлийн ’s ба of", "Possessive ’s and of"),
  t("nouns", "articles", "A1", "a, an, the", "Articles a, an, the", ["task1", "task2", "speaking"]),
  t("nouns", "zero-article", "B1", "Артикльгүй хэрэглээ ба ерөнхий утга", "Zero article and general nouns", ["task2"]),
  t("nouns", "demonstratives", "A1", "this, that, these, those", "Demonstratives"),
  t("nouns", "some-any-no", "A2", "some, any, no", "Some, any, no"),
  t("nouns", "much-many-few-little", "A2", "much, many, a few, a little, a lot of", "Quantity words", ["task1"]),
  t("nouns", "each-every-both", "B1", "each, every, all, both, either, neither, none", "Each, every, both, either, neither", ["task1"]),

  t("pronouns", "personal-pronouns", "A1", "Биеийн төлөөний үг (I, me)", "Subject and object pronouns"),
  t("pronouns", "possessive-pronouns", "A2", "my, mine, its ба it’s", "Possessive adjectives and pronouns"),
  t("pronouns", "reflexive-pronouns", "B1", "myself, each other", "Reflexive and reciprocal pronouns"),
  t("pronouns", "indefinite-pronouns", "B1", "someone, anything, nobody", "Indefinite pronouns"),
  t("pronouns", "pronoun-agreement", "B2", "Төлөөний үгийн нийлэмж ба тодорхой байдал", "Pronoun–antecedent agreement"),
  t("pronouns", "there-it", "A2", "there is/are ба it is", "There is/are and introductory it", ["task1", "task2"]),

  t("adjectives", "adjective-order", "B1", "Тэмдэг нэрийн дараалал", "Order of adjectives"),
  t("adjectives", "adjective-adverb", "B1", "Тэмдэг нэр ба дайвар үг", "Adjective or adverb", ["task1"]),
  t("adjectives", "ed-ing-adjectives", "B1", "-ed ба -ing тэмдэг нэр", "-ed and -ing adjectives", ["speaking"]),
  t("adjectives", "comparatives", "A2", "Харьцуулах зэрэг (-er, more)", "Comparatives", ["task1"]),
  t("adjectives", "superlatives", "A2", "Хамгийн дээд зэрэг (-est, most)", "Superlatives", ["task1"]),
  t("adjectives", "as-as", "B1", "as … as, twice as, not as", "As … as and multiples", ["task1"]),
  t("adjectives", "so-such-too-enough", "B1", "so, such, too, enough", "So, such, too, enough"),
  t("adjectives", "adverb-position", "A2", "Дайвар үгийн байрлал", "Adverbs of frequency and their position"),

  t("clauses", "relative-defining", "B1", "Харьцангуй өгүүлбэр: who, which, that", "Defining relative clauses", ["task1", "task2"]),
  t("clauses", "relative-non-defining", "B2", "Таслалтай харьцангуй өгүүлбэр", "Non-defining relative clauses", ["task1", "task2"]),
  t("clauses", "relative-whose-where", "B1", "whose, where, when, whom", "Whose, where, when, whom"),
  t("clauses", "participle-clauses", "B2", "Богиносгосон өгүүлбэр (-ing, V3)", "Participle and reduced clauses", ["task1", "task2"]),
  t("clauses", "noun-clauses", "B2", "that-, what-, whether- өгүүлбэр", "Noun clauses", ["task2"]),

  t("linking", "coordinating", "A2", "and, but, or, so ба both … and", "Coordinating conjunctions and pairs"),
  t("linking", "contrast", "B1", "although, despite, however, whereas", "Contrast and concession", ["task1", "task2"]),
  t("linking", "cause-result", "B1", "because, because of, so, therefore", "Cause and result", ["task2"]),
  t("linking", "purpose", "B1", "to, in order to, so that", "Purpose", ["task2"]),
  t("linking", "transitions", "B2", "Шилжилтийн үг (moreover, for example)", "Transitions between sentences", ["task2"]),

  t("sentence", "subject-verb-agreement", "B1", "Өгүүлэгдэхүүн ба үйл үгийн нийлэмж", "Subject–verb agreement", ["task1", "task2"]),
  t("sentence", "word-order", "A1", "Өгүүлбэрийн үгийн дараалал", "Basic word order"),
  t("sentence", "sentence-boundaries", "B2", "Өгүүлбэрийн хил (fragment, run-on, comma splice)", "Sentence boundaries", ["task2"]),
  t("sentence", "semicolons-colons", "B2", "Цэгтэй таслал ба хоёр цэг", "Semicolons and colons"),
  t("sentence", "commas", "B2", "Таслал ба зураас", "Commas and dashes", ["task2"]),
  t("sentence", "modifiers", "B2", "Тодотгол буруу байрлах (dangling modifier)", "Misplaced and dangling modifiers"),
  t("sentence", "parallelism", "B2", "Зэрэгцээ бүтэц", "Parallel structure", ["task2"]),

  t("advanced", "inversion", "C1", "Урвуу дараалал (Not only, Rarely)", "Inversion", ["task2"]),
  t("advanced", "cleft-sentences", "C1", "Онцлох өгүүлбэр (It is … that, What …)", "Cleft sentences and emphasis", ["task2", "speaking"]),
  t("advanced", "subjunctive", "C1", "suggest that he be, it's time, would rather", "Subjunctive and unreal past"),
  t("advanced", "ellipsis-substitution", "C1", "so, not, one, do so-гоор орлуулах", "Ellipsis and substitution"),
  t("advanced", "nominalisation", "C1", "Нэр үгийн хэллэг ба академик хэв", "Nominalisation and academic style", ["task1", "task2"]),

  t("words", "prepositions-time", "A1", "Цагийн угтвар үг (at, on, in, for, since)", "Prepositions of time", ["task1"]),
  t("words", "prepositions-place", "A1", "Байршил ба хөдөлгөөний угтвар үг", "Prepositions of place and movement", ["task1"]),
  t("words", "prepositions-other", "B1", "by, with, during, while ба бусад", "Other prepositions"),
  t("words", "word-formation", "B1", "Үг бүтээх: нэр, тэмдэг нэр, дайвар үг, үйл үг", "Word formation"),
  t("words", "prefixes-suffixes", "B1", "Угтвар ба дагавар (un-, -less, -able)", "Prefixes and suffixes"),
];

export const grammarTopicMeta = (id: unknown) => GRAMMAR_TOPICS.find(topic => topic.id === id);
export const grammarGroup = (id: GrammarGroupId) => GRAMMAR_GROUPS.find(group => group.id === id)!;
export const topicsOfGroup = (id: GrammarGroupId) => GRAMMAR_TOPICS.filter(topic => topic.group === id);
export const IELTS_USE_LABELS: Record<IeltsUse, string> = { task1: "Writing Task 1", task2: "Writing Task 2", speaking: "Speaking" };
