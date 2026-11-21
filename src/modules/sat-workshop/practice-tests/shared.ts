// SAT practice tests for the R&W and Math labs (owner requests 2026-11-20/21: "at least three exams", "3x147", no Claude
// API): three ORIGINAL tests that mirror the official 2023+ Digital SAT practice tests' blueprint. Each test has Module 1
// and both Module 2 routes (easier and harder) for each section: R&W 3 × 27, Math 3 × 22, so 147 questions a test. Nothing
// is copied from College Board's tests (personal, non-commercial use only). Written by Claude Code (Opus 5.5), not yet
// reviewed by a teacher. Erasable TypeScript; tests import these files directly.
import type { LessonItem, LessonTable, LessonTopic } from "../lessons.ts";

type Choice = Omit<Extract<LessonItem, { kind: "choice" }>, "id">;
type NumberItem = Omit<Extract<LessonItem, { kind: "number" }>, "id">;
/** A multiple-choice question: the key is the index of the right option (0 = A). */
export const ch = (prompt: string, passage: string | null, options: string[], answer: number, why: string, table?: LessonTable): Choice =>
  ({ kind: "choice", prompt, ...(passage ? { passage } : {}), ...(table ? { table } : {}), options, answer, why });
/** A student-produced response: every accepted spelling of the one value. */
export const num = (prompt: string, passage: string | null, answers: string[], why: string, table?: LessonTable): NumberItem =>
  ({ kind: "number", prompt, ...(passage ? { passage } : {}), ...(table ? { table } : {}), answers, why });

// The official question stems.
export const WORDS = "Which choice completes the text with the most logical and precise word or phrase?";
export const PURPOSE = "Which choice best states the main purpose of the text?";
export const STRUCTURE = "Which choice best describes the overall structure of the text?";
export const FUNCTION = (which: string) => `Which choice best describes the function of the ${which} sentence in the overall structure of the text?`;
export const MAIN = "Which choice best states the main idea of the text?";
export const SUPPORT = (who: string) => `Which finding, if true, would most directly support ${who}?`;
export const WEAKEN = (who: string) => `Which finding, if true, would most directly weaken ${who}?`;
export const TABLE_COMPLETE = "Which choice most effectively uses data from the table to complete the statement?";
export const TABLE_CLAIM = (claim: string) => `Which choice most effectively uses data from the table to support ${claim}?`;
export const COMPLETE = "Which choice most logically completes the text?";
export const CONVENTIONS = "Which choice completes the text so that it conforms to the conventions of Standard English?";
export const TRANSITION = "Which choice completes the text with the most logical transition?";
export const NOTES = "Which choice most effectively uses relevant information from the notes to accomplish this goal?";
export const CROSS = (who: string, what: string) => `Based on the texts, how would ${who} most likely respond to ${what}?`;
export const texts = (one: string, two: string) => `Text 1\n${one}\n\nText 2\n${two}`;
export const story = (text: string) => `The following text is from a short story.\n\n${text}`;
export const notes = (lines: string[], goal: string) => `While researching a topic, a student has taken the following notes:\n${lines.map(line => "• " + line).join("\n")}\n\nThe student wants to ${goal}`;

export type Route = "m1" | "easy" | "hard";
export const RW_MODULE = 27, MATH_MODULE = 22;
const ROUTE_TITLE: Record<Route, string> = { m1: "Module 1", easy: "Module 2 · хөнгөн", hard: "Module 2 · хүнд" };
const ROUTE_TAG: Record<Route, string> = { m1: "Module 1", easy: "Module 2 · Easier", hard: "Module 2 · Harder" };
const ROUTE_NOTE: Record<Route, string> = {
  m1: "Module 1 нь хөнгөн, дунд, хүнд асуултыг хольсон. Бодит шалгалтад Module 1-ийн дүнгээр Module 2-ын хөнгөн эсвэл хүнд хувилбар сонгогдоно.",
  easy: "Энэ бол Module 2-ын хөнгөн хувилбар: Module 1-д цөөн зөв хариулсан үед ирдэг. Үндсэн ур чадварыг бататгахад тохиромжтой.",
  hard: "Энэ бол Module 2-ын хүнд хувилбар: Module 1-д сайн хийсэн үед ирдэг. Урт текст, ойролцоо сонголт, олон алхамтай бодлого их.",
};

/** One module of a practice test as a lab set; numbered q1…qN in the official order. */
export function rwModule(test: number, route: Route, items: Omit<LessonItem, "id">[]): LessonTopic {
  return {
    id: `t${test}-${route}`, group: `Дасгал тест ${test}`, tag: `Practice Test ${test} · ${ROUTE_TAG[route]}`, title: `Дасгал тест ${test} · ${ROUTE_TITLE[route]}`,
    summary: `${RW_MODULE} асуулт, албан ёсны дарааллаар: үгийн утга, бүтэц ба хоёр текст → гол санаа, нотолгоо, дүгнэлт → дүрэм → шилжих үг ба тэмдэглэл.`,
    points: [
      { rule: ROUTE_NOTE[route] },
      { rule: "Бодит шалгалтад 27 асуултад 32 минут (асуулт бүрт ~71 секунд) өгдөг. Энд цаг хэмжихгүй; цагтай бэлтгэлийг «Цагийн менежмент»-ээс хийнэ үү." },
      { rule: "Асуулт бүрийг шалгаад тайлбарыг уншина уу. Алдсан асуултын төрлийг дээрх «Асуултын төрлөөр» хэсгийн дасгалаар давтана уу." },
    ],
    tip: "Эхлээд бүх модулийг дараалан хийж, дараа нь л шалгавал бодит шалгалттай илүү ойр болно.",
    items: number(items),
  };
}
export function mathModule(test: number, route: Route, items: Omit<LessonItem, "id">[]): LessonTopic {
  return {
    id: `t${test}-${route}`, group: `Дасгал тест ${test}`, tag: `Practice Test ${test} · ${ROUTE_TAG[route]}`, title: `Дасгал тест ${test} · ${ROUTE_TITLE[route]}`,
    summary: `${MATH_MODULE} бодлого: алгебр, ахисан математик, өгөгдөл ба асуудал шийдвэрлэлт, геометр ба тригонометр; ойролцоогоор 4 бодлого тутмын 1 нь хариугаа өөрөө бичих.`,
    points: [
      { rule: ROUTE_NOTE[route] },
      { rule: "Бодит шалгалтад 22 бодлогод 35 минут (бодлого бүрт ~95 секунд) өгдөг. Баруун талын Desmos-ыг шалгалтын үеэр ч ашиглаж болно." },
      { rule: "Өөрөө бичих хариултад бүхэл тоо, аравтын бутархай эсвэл энгийн бутархай (3/4) оруулна. Шалгалтын лавлах хуудсыг «Desmos ба томьёо» хэсгээс үзнэ үү." },
    ],
    tip: "Алдсан бодлогынхоо ур чадварыг дээрх «Ур чадвараар» хэсгийн дасгалаар давтана уу.",
    items: number(items),
  };
}
function number(items: Omit<LessonItem, "id">[]): LessonItem[] {
  return items.map((item, index) => ({ ...item, id: "q" + (index + 1) }) as LessonItem);
}
