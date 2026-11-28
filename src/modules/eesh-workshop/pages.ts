// The ЭЕШ Workshop pages of one subject (owner request 2026-11-20: "do all the workshops you suggested"), for the subject
// page's Workshop grid and each page's header and sibling links. Pure: names and addresses only.
export type WorkshopPageId = "part2" | "reading" | "grammar" | "figures" | "years" | "pace" | "plan" | "formulas" | "tools";
/** `tag` is the short line under the title in the workshop sidebar (2026-11-21). */
export type WorkshopPage = { id: WorkshopPageId; title: string; tag: string; text: string };

const TOOLS: Record<string, Omit<WorkshopPage, "id">> = {
  chemistry: { title: "Химийн хэрэгсэл", tag: "Тэгшитгэл, молийн масс", text: "Тэгшитгэл тэнцүүлэх, молийн масс тооцох, үелэх системийн тест." },
  physics: { title: "Нэгж хувиргах", tag: "Утга нь санамсаргүй", text: "км/ц → м/с, эВ → Ж зэрэг хувиргалтын дасгал, утга нь санамсаргүй." },
  biology: { title: "Пеннетийн тор", tag: "Генотип, фенотип", text: "Эрлийзжүүлгийн тор, генотип ба фенотипийн харьцаа гурав хүртэлх генээр." },
  english: { title: "Үгийн хэлбэр, phrasal verb", tag: "Үгийн сантай", text: "Үгийн хэлбэрийн дасгал, phrasal verb ба хэлц үгийн утга; алдсан үгээ үгийн санд хадгална." },
};

export function workshopPages(subject: string): WorkshopPage[] {
  const english = subject === "english";
  const pages: WorkshopPage[] = [
    english ? { id: "reading", title: "Текст ба даалгавар", tag: "Бүтэн даалгавар, зөвлөгөө", text: "Уншлага, харилцан яриа, үгийн сантай даалгавар бүтнээрээ, асуултын төрөл бүрийн зөвлөгөөтэй." }
      : { id: "part2", title: "II хэсгийн даалгавар", tag: "Дэд асуулттай нь", text: "Бүтээх даалгаврыг дэд асуулттай нь бүтнээр, өөр өөр оны mock-оос нэг нэгээр." },
  ];
  // The English grammar handbook (owner request 2026-11-21), filtered to the topics the ЭЕШ English papers test.
  if (english) pages.push({ id: "grammar", title: "Англи хэлний дүрэм", tag: "Бүх дүрэм, A1–C1", text: "Англи хэлний бүх дүрэм: ЭЕШ-ийн mock-д гарсан дүрмийг тэмдэглэж, сэдэв бүрийг тэр mock-уудын асуултаар давтуулна." });
  if (!english) pages.push({ id: "figures", title: "Зураг, график", tag: "Зурагтай асуулт", text: "Зураг, график, хүснэгттэй асуултыг тусад нь: уншиж тайлбарлах дадлага." });
  pages.push(
    { id: "years", title: "Жилээр харьцуулах", tag: "Нэг сэдэв, он бүрээс", text: "Нэг сэдвийн асуултыг он бүрээс нэгээр: даалгавар жилээс жилд хэрхэн өөрчлөгдсөнийг харна." },
    { id: "pace", title: "Цагийн менежмент", tag: "Бүтэн тест, бодит хугацаа", text: "Mock-оо сонгоод бүтэн тестийг бодит хугацаанд нь: асуулт, хэсэг бүрт зарцуулсан хугацаа, хугацаанд хариулсан нь." },
    { id: "plan", title: "Онооны төлөвлөгөө", tag: "Зорилтот оноогоор", text: "Зорилтот оноогоо тавиад аль сэдвээс эхлэхээ харна: таамаг ба таны гүйцэтгэлээр." },
  );
  if (!english) pages.push({ id: "formulas", title: "Томьёоны хуудас", tag: "Сэдвээр", text: "Хамгийн их гардаг сэдвээс эхлэн гол томьёо, тэмдэглэгээний тайлбартай." });
  if (TOOLS[subject]) pages.push({ id: "tools", ...TOOLS[subject] });
  return pages;
}
export const workshopPage = (subject: string, id: WorkshopPageId) => workshopPages(subject).find(page => page.id === id);
export const workshopHref = (subject: string, id: WorkshopPageId) => `/labs/eesh/${subject}/${id}`;
