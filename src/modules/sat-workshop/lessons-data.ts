// SAT Workshop lessons: rules in Mongolian and original practice items in the style of the Digital SAT (written by
// Claude Code, Opus 5.5, 2026-11-20; not yet reviewed by a teacher). Holds the answers: only lessons.ts reads it, and pages
// get `publicTopic`. Erasable TypeScript; tests import it directly.
import type { LessonBook, LessonBookId } from "./lessons.ts";
import { math } from "./practice-math.ts";
import { rw } from "./practice-rw.ts";
import { T1_MATH } from "./practice-tests/t1-math.ts";
import { T1_RW } from "./practice-tests/t1-rw.ts";
import { T2_MATH } from "./practice-tests/t2-math.ts";
import { T2_RW } from "./practice-tests/t2-rw.ts";
import { T3_MATH } from "./practice-tests/t3-math.ts";
import { T3_RW } from "./practice-tests/t3-rw.ts";

const TRANSITION = "Which choice completes the text with the most logical transition?";
const NOTES = "Which choice most effectively uses relevant information from the notes to accomplish this goal?";
const notes = (lines: string[], goal: string) => `While researching a topic, a student has taken the following notes:\n${lines.map(line => "• " + line).join("\n")}\n\nThe student wants to ${goal}`;

// The SAT-only grammar book (Standard English Conventions, 2026-11-20) moved into the English grammar handbook on 2026-11-21:
// /labs/sat-grammar now shows the handbook filtered to SAT.

const expression: LessonBook = {
  id: "expression", eyebrow: "Expression of Ideas", title: "Шилжилт ба тэмдэглэл",
  lead: "Шилжих үгийн (transitions) ба тэмдэглэлийн (rhetorical synthesis) асуултууд Reading & Writing-ийн төгсгөлд ирдэг, хурдан авах оноо. Логик харьцааг нэрлэж сурвал хоёулаа амархан болно.",
  topics: [
    { id: "contrast", tag: "Transitions I", title: "Шилжих үг: эсрэгцэл ба нэмэлт",
      summary: "However, nevertheless, by contrast, instead, moreover, indeed: харьцааг нэрлээд үгээ сонгох.",
      points: [
        { rule: "Алхам: шилжих үгийг хаагаад өмнөх ба араах өгүүлбэрийн харьцааг өөрөө нэрлэ (эсрэг, нэмэлт, шалтгаан, жишээ), дараа нь тэр харьцааны үгийг сонго." },
        { rule: "Эсрэгцэл, хүлээлтээс өөр үр дүн: however, nevertheless, nonetheless, still, even so. Хоёр зүйлийн ялгаа: in contrast, by contrast. Нэгийн оронд нөгөө: instead." },
        { rule: "Нэмэлт, ижил чиглэл: moreover, furthermore, in addition, additionally; ижил төстэй: similarly, likewise. Батлах, бүр хүчтэй болгох: indeed, in fact." },
        { rule: "Ижил утгатай хоёр сонголт (however / nevertheless) хоёулаа зөв байж чадахгүй: хоёулаа буруу байх магадлалтай." },
      ],
      tip: "Хоёр өгүүлбэрийн харьцааг монголоор \"гэхдээ\", \"бас\", \"тиймээс\", \"жишээ нь\", \"оронд нь\" гэж хэлж үзээд тохирох англи үгийг сонгоно уу.",
      items: [
        { id: "t1", kind: "choice", prompt: TRANSITION, passage: "Early critics dismissed the composer's first symphony as noisy and disorganized. ___ within a decade it had become one of the most frequently performed works in Europe.",
          options: ["Similarly,", "Nevertheless,", "For example,", "Therefore,"], answer: 1,
          why: "Шүүмжлэгчид муу гэж үзсэн ч хамгийн их тоглогддог бүтээл болсон: хүлээлтийн эсрэг үр дүн → Nevertheless." },
        { id: "t2", kind: "choice", prompt: TRANSITION, passage: "The Gobi bear is critically endangered, with fewer than fifty individuals left in the wild. ___ field surveys suggest that its population has declined by about a quarter since the 1990s.",
          options: ["Moreover,", "Instead,", "In contrast,", "For instance,"], answer: 0,
          why: "Хоёр дахь өгүүлбэр ижил чиглэлийн нэмэлт мэдээлэл (тоо цөөн, бас буурсаар) өгч байна → Moreover." },
        { id: "t3", kind: "choice", prompt: TRANSITION, passage: "Most desert plants store water in thick, fleshy leaves. The welwitschia of the Namib Desert, ___ has only two leaves, which are long, thin, and leathery.",
          options: ["for instance,", "similarly,", "by contrast,", "in addition,"], answer: 2,
          why: "Ихэнх цөлийн ургамал зузаан навчтай, харин welwitschia нимгэн навчтай: хоёр зүйлийн ялгаа → by contrast. For instance буруу: welwitschia ихэнх ургамлын жишээ биш." },
        { id: "t4", kind: "choice", prompt: TRANSITION, passage: "Honeybees tell their nestmates where food is by performing a \"waggle dance.\" Bumblebees, ___ do not dance at all; they simply return to the nest carrying the scent of the flowers they visited.",
          options: ["however,", "too,", "thus,", "indeed,"], answer: 0,
          why: "Зөгий бүжиглэдэг, харин bumblebee бүжиглэдэггүй: эсрэгцэл → however. Too (ижил төстэй), thus (үр дүн), indeed (батлах) нь эсрэгцлийг илэрхийлэхгүй." },
        { id: "t5", kind: "choice", prompt: TRANSITION, passage: "Lichens can survive extreme cold, intense radiation, and years without water. ___ some lichens remained alive after spending eighteen months on the outside of the International Space Station.",
          options: ["Instead,", "Indeed,", "Nevertheless,", "Meanwhile,"], answer: 1,
          why: "Хоёр дахь өгүүлбэр эхнийх дэх тэсвэрлэх чадварыг бүр хүчтэй жишээгээр баталж байна → Indeed." },
        { id: "t6", kind: "choice", prompt: TRANSITION, passage: "The city had planned to build a new highway through the old market district. ___ after residents protested, it converted an unused rail line into a bus route.",
          options: ["Likewise,", "Furthermore,", "For instance,", "Instead,"], answer: 3,
          why: "Хурдны зам барихын оронд өөр шийдэл хэрэгжүүлсэн → Instead." },
      ] },
    { id: "cause", tag: "Transitions II", title: "Шилжих үг: шалтгаан, жишээ, дараалал",
      summary: "Therefore, for example, in other words, then, meanwhile: үр дагавар, жишээ, тайлбар, цаг хугацаа.",
      points: [
        { rule: "Үр дагавар: therefore, thus, consequently, as a result, hence. Эхний өгүүлбэр шалтгаан, хоёр дахь нь түүний үр дүн байх ёстой." },
        { rule: "Жишээ: for example, for instance. Хоёр дахь өгүүлбэр эхний ерөнхий санааны тодорхой тохиолдол байна." },
        { rule: "Өөрөөр хэлэх, тодруулах: in other words, that is, specifically." },
        { rule: "Дараалал, цаг: first, then, subsequently, finally; ижил цаг үед өөр газар: meanwhile." },
      ],
      tip: "Үр дагаврын үгийг сонгохын өмнө \"эхнийх нь хоёр дахийг үүсгэсэн үү?\" гэж асууна уу. Үгүй бол therefore буруу.",
      items: [
        { id: "u1", kind: "choice", prompt: TRANSITION, passage: "The river's water level dropped sharply during the drought. ___ several cargo ships were unable to pass through the shallow channel.",
          options: ["For example,", "As a result,", "In contrast,", "Similarly,"], answer: 1,
          why: "Усны түвшин буурсан нь хөлөг онгоц гарч чадахгүй болсны шалтгаан → As a result." },
        { id: "u2", kind: "choice", prompt: TRANSITION, passage: "Some animals use tools in surprisingly complex ways. ___ New Caledonian crows bend twigs into hooks to pull insects out of tree bark.",
          options: ["For instance,", "Consequently,", "However,", "Finally,"], answer: 0,
          why: "Хэрээ мөчрийг дэгээ болгох нь \"амьтад багаж нарийн хэрэглэдэг\" ерөнхий санааны тодорхой жишээ → For instance." },
        { id: "u3", kind: "choice", prompt: TRANSITION, passage: "The new solar farm can generate 30 megawatts of electricity at peak output. ___ on a sunny afternoon it can supply power to roughly 20,000 homes.",
          options: ["On the other hand,", "Meanwhile,", "In other words,", "In spite of this,"], answer: 2,
          why: "Хоёр дахь өгүүлбэр ижил мэдээллийг (30 мегаватт) ойлгомжтой хэлбэрээр дахин хэлж байна → In other words." },
        { id: "u4", kind: "choice", prompt: TRANSITION, passage: "To prepare the soup, the cook first boils the mutton for an hour. ___ she adds sliced potatoes and carrots and simmers everything until tender.",
          options: ["Similarly,", "Then,", "For example,", "In contrast,"], answer: 1,
          why: "Хоол хийх алхмуудын дараалал: эхлээд … дараа нь → Then." },
        { id: "u5", kind: "choice", prompt: TRANSITION, passage: "In the 1420s, most European scholars still relied on star catalogs compiled in ancient Greece. ___ astronomers at Ulugh Beg's observatory in Samarkand were compiling a new catalog of more than a thousand stars.",
          options: ["Hence,", "Likewise,", "Indeed,", "Meanwhile,"], answer: 3,
          why: "Ижил цаг үед (1420-иод он) өөр газар болж буй үйл → Meanwhile. Хуучин каталогт найдах ба шинэ каталог гаргах нь ижил биш тул Likewise буруу; эхний өгүүлбэр хоёр дахийн шалтгаан биш (Hence)." },
        { id: "u6", kind: "choice", prompt: TRANSITION, passage: "The study followed 4,000 participants for ten years and controlled for diet, age, and income. ___ its conclusion that regular walking lowers the risk of heart disease is considered especially reliable.",
          options: ["Thus,", "However,", "For instance,", "Meanwhile,"], answer: 0,
          why: "Судалгаа том, удаан, сайн хянагдсан нь дүгнэлтийг найдвартай гэж үзэх шалтгаан → Thus." },
      ] },
    { id: "synthesis", tag: "Rhetorical synthesis", title: "Тэмдэглэлээс өгүүлбэр",
      summary: "Тэмдэглэлийг бүтнээр нь биш, зорилгоо (goal) эхэлж уншаад тохирох өгүүлбэрийг сонгох.",
      points: [
        { rule: "Асуулт: \"The student wants to … Which choice most effectively uses relevant information from the notes to accomplish this goal?\" Эхлээд зорилгыг (goal) унш, тэмдэглэлийг дараа нь." },
        { rule: "Зорилгын түлхүүр үгийг ялга: emphasize a similarity / a difference (ижил тал / ялгаа), introduce … to an audience unfamiliar with … (хэн, юу болохыг тайлбарлах), present the findings / the methodology, explain an advantage." },
        { rule: "Үнэн боловч зорилгод хамааралгүй сонголтууд хамгийн их төөрөгдүүлдэг. Сонголт бүрийг зөвхөн \"зорилгыг биелүүлж байна уу?\" гэдгээр шүүнэ." },
        { rule: "Ялгааг онцлох бол хоёр зүйлийг нэг өгүүлбэрт харьцуулсан (while, whereas, unlike) сонголт; ижил талыг онцлох бол like, both, also." },
      ],
      tip: "Зорилгыг өөрийн үгээр нэг мөрөөр хэлээд дараа нь сонголтуудыг уншина уу. Тэмдэглэлийг бүтнээр нь унших шаардлага бараг гардаггүй.",
      items: [
        { id: "s1", kind: "choice", prompt: NOTES, passage: notes(["The saiga antelope lives on the steppes of Mongolia and Kazakhstan.", "It has a large, flexible nose.", "The nose filters out dust in summer.", "The nose warms cold air in winter."], "explain the function of the saiga's nose."),
          options: ["The saiga's large, flexible nose filters out dust in summer and warms cold air in winter.", "The saiga antelope, which lives on the steppes of Mongolia and Kazakhstan, has a large, flexible nose.", "Living on the steppes of Mongolia and Kazakhstan, the saiga is an antelope.", "The saiga antelope has a nose that is both large and flexible."], answer: 0,
          why: "Зорилго нь хамрын үүргийг тайлбарлах. Үүргийг (тоос шүүх, хүйтэн агаар дулаацуулах) нэрлэсэн ганц сонголт нь A. Бусад нь үнэн боловч зөвхөн хамрын хэлбэр, амьдрах газрыг хэлж байна." },
        { id: "s2", kind: "choice", prompt: NOTES, passage: notes(["Hala Hamadi and Ivan Petrov are both painters.", "Hamadi paints large outdoor murals.", "Petrov paints miniature portraits no larger than a postcard.", "Both artists use acrylic paint."], "emphasize a difference between the two artists' works."),
          options: ["Both Hamadi and Petrov are painters who use acrylic paint.", "Hamadi paints large outdoor murals, and Petrov, like Hamadi, is a painter who works with acrylic paint.", "While Hamadi paints large outdoor murals, Petrov paints miniature portraits no larger than a postcard.", "Petrov, a painter, uses acrylic paint to create portraits."], answer: 2,
          why: "Ялгааг онцлохын тулд хоёр зураачийн бүтээлийг харьцуулна. While-аар том ханын зураг ба жижиг хөрөг хоёрыг эсрэгцүүлсэн C зөв. A ба B нь ижил талыг (хоёулаа акрил будаг хэрэглэдэг) онцолж байна; B зөвхөн Hamadi-ийн бүтээлийг дурдаж, Petrov-ын бүтээлийг огт хэлээгүй тул ялгааг харуулж чадахгүй." },
        { id: "s3", kind: "choice", prompt: NOTES, passage: notes(["Dashdorjiin Natsagdorj (1906–1937) was a Mongolian writer.", "He is often called the founder of modern Mongolian literature.", "His poem \"My Native Land\" is memorized by many schoolchildren in Mongolia.", "The poem describes the landscapes of Mongolia."], "introduce Natsagdorj to an audience unfamiliar with him."),
          options: ["\"My Native Land\" describes the landscapes of Mongolia.", "Dashdorjiin Natsagdorj (1906–1937), often called the founder of modern Mongolian literature, wrote \"My Native Land.\"", "Many schoolchildren in Mongolia memorize \"My Native Land,\" a poem by Natsagdorj that describes the country's landscapes.", "The landscapes of Mongolia are described in a poem that many schoolchildren memorize."], answer: 1,
          why: "Түүнийг мэдэхгүй уншигчид танилцуулахын тулд хэн болохыг (Монголын орчин үеийн уран зохиолыг үндэслэгч) хэлэх хэрэгтэй. B нь нэр, он, хэн болох, гол бүтээлийг нэгтгэжээ. C нь нэрийг дурдсан ч хэн болохыг тайлбарлаагүй." },
        { id: "s4", kind: "choice", prompt: NOTES, passage: notes(["In a 2021 study, researchers tested whether music affects plant growth.", "They grew 60 bean plants in three groups.", "One group heard classical music, one heard rock music, and one heard no music.", "After six weeks, the three groups showed no significant difference in height."], "present the study's findings."),
          options: ["In a 2021 study, researchers grew 60 bean plants in three groups.", "Researchers grew 60 bean plants in three groups, playing classical music to one, rock music to another, and no music to the third.", "A 2021 study tested whether music affects plant growth.", "After six weeks, bean plants that heard classical music, rock music, or no music showed no significant difference in height."], answer: 3,
          why: "Findings = судалгааны үр дүн. Үр дүнг (өндөрт мэдэгдэхүйц ялгаа гараагүй) хэлсэн ганц сонголт нь D. A, B нь арга зүй, C нь зорилгыг хэлж байна." },
        { id: "s5", kind: "choice", prompt: NOTES, passage: notes(["Electric buses produce no exhaust on city streets.", "A diesel bus costs about $500,000.", "An electric bus costs about $750,000.", "Electric buses cost less to fuel and maintain over their lifetime."], "emphasize an advantage of electric buses over diesel buses."),
          options: ["An electric bus costs about $750,000, while a diesel bus costs about $500,000.", "Electric buses cost less to fuel and maintain over their lifetime than diesel buses do.", "Electric and diesel buses differ in price and in fuel and maintenance costs.", "Diesel buses cost about $500,000, which is less than electric buses cost."], answer: 1,
          why: "Давуу талыг дизель автобустай харьцуулж хэлсэн нь B. A нь харьцуулалт хийсэн ч цахилгаан автобусны сул талыг (үнэтэй) онцолж байна; D дизель автобусны давуу талыг (хямд) онцолно; C ялгаа байгааг хэлсэн ч аль нь давуу болохыг заагаагүй." },
        { id: "s6", kind: "choice", prompt: NOTES, passage: notes(["The Dukha people live in the taiga of northern Mongolia.", "They herd reindeer.", "The Sámi people live in northern Scandinavia.", "Many Sámi families also herd reindeer."], "emphasize a similarity between the Dukha and the Sámi."),
          options: ["The Dukha live in northern Mongolia, and the Sámi live in northern Scandinavia.", "The Dukha of northern Mongolia herd reindeer.", "Like many Sámi families, the Dukha of northern Mongolia herd reindeer.", "While the Dukha live in the taiga of northern Mongolia, the Sámi live in northern Scandinavia."], answer: 2,
          why: "Ижил талыг онцлохын тулд хоёр ард түмнийг нэг өгүүлбэрт ижил зүйлээр (цаа буга маллах) холбоно: \"Like …\" бүхий C. A, D хоёуланг дурдсан ч ялгааг (өөр өөр газар) хэлж байна; B зөвхөн Dukha-гийн тухай." },
      ] },
  ],
};

const desmos: LessonBook = {
  id: "desmos", eyebrow: "Math · Desmos", title: "Desmos ба томьёо",
  lead: "Digital SAT-ийн Math хэсэгт Desmos график тооны машин бүх асуултад нээлттэй. Доорх аргуудыг баруун талын Desmos дээр давтаж, бодлого бүрийг алгебргүйгээр хэдхэн секундэд шалгаж сурна уу.",
  topics: [
    { id: "systems", tag: "Systems", title: "Тэгшитгэлийн систем",
      summary: "Хоёр шулууныг зурж огтлолцлыг унших, шийдийн тоог графикаас харах.",
      points: [
        { rule: "Хоёр тэгшитгэлийг Desmos-ийн хоёр мөрөнд тус тусад нь бичнэ үү. y-г задлах шаардлагагүй: 3x + 2y = 16 гэж шууд бичиж болно." },
        { rule: "Шулуунууд огтлолцох цэг дээр дарвал (x, y) координат гарна: энэ бол системийн шийд." },
        { rule: "Шийдийн тоо: огтлолцвол 1, параллель бол 0, давхцаж нэг шулуун болвол хязгааргүй олон." },
        { rule: "Асуулт x + y, 2x − y гэх мэт илэрхийлэл асуувал координатыг олоод орлуулна. Гурав дахь мөрөнд тэр илэрхийллийг бичиж болно." },
      ],
      tip: "Desmos x, y-ээс өөр хувьсагчтай (a, b, p, q) системийг график болгохгүй: эхлээд x, y болгон солиод бичнэ үү.",
      items: [
        { id: "d1", kind: "number", prompt: "If (x, y) is the solution to the system of equations above, what is the value of x + y?", passage: "3x + 2y = 16\nx − y = 2", answers: ["6"],
          why: "Desmos дээр шулуунууд (4, 2) цэгт огтлолцоно. x + y = 4 + 2 = 6. Алгебраар: x = y + 2 → 3y + 6 + 2y = 16 → y = 2, x = 4." },
        { id: "d2", kind: "choice", prompt: "What is the y-coordinate of the solution to the system of equations above?", passage: "y = 2x − 5\ny = −x + 7", options: ["−1", "3", "4", "7"], answer: 1,
          why: "Огтлолцох цэг (4, 3). y-координат 3. Алгебраар: 2x − 5 = −x + 7 → x = 4 → y = 3. 4 нь x-координат." },
        { id: "d3", kind: "choice", prompt: "How many solutions does the system of equations above have?", passage: "4x − 6y = 10\n2x − 3y = 5", options: ["Zero", "Exactly one", "Exactly two", "Infinitely many"], answer: 3,
          why: "Desmos дээр хоёр шулуун давхцаж нэг шулуун болно. Хоёр дахь тэгшитгэлийг 2-оор үржүүлбэл эхнийх гарна → хязгааргүй олон шийд." },
        { id: "d4", kind: "choice", prompt: "How many solutions does the system of equations above have?", passage: "6x + 3y = 9\n2x + y = 7", options: ["Zero", "Exactly one", "Exactly two", "Infinitely many"], answer: 0,
          why: "Хоёр шулуун параллель (огтлолцохгүй). Хоёр дахийг 3-аар үржүүлбэл 6x + 3y = 21: зүүн тал ижил, баруун тал өөр → шийдгүй." },
      ] },
    { id: "parabolas", tag: "Zeros & vertex", title: "Парабол: тэг, орой, хамгийн их утга",
      summary: "Тэгшитгэлийн шийд, оройн цэг, хамгийн их/бага утгыг графикаас шууд унших.",
      points: [
        { rule: "y = x² − 5x − 14 гэж бичихэд Desmos x тэнхлэгтэй огтлолцох цэгүүд (тэгүүд, шийдүүд) ба оройн цэгийг саарал цэгээр харуулна. Цэг дээр дарж координатыг уншина уу." },
        { rule: "f(x) = … гэж нэрлэвэл дараагийн мөрөнд f(3) гэж бичээд утгыг шууд авна." },
        { rule: "Тэгшитгэлийг (x² − 5x = 14) шийдэхдээ хоёр талыг y = x² − 5x ба y = 14 гэж хоёр мөрөнд бичээд огтлолцлыг олно." },
        { rule: "Хамгийн их/бага утга = оройн цэгийн y; хэзээ / хаана хүрэх вэ = оройн цэгийн x." },
      ],
      tip: "График харагдахгүй бол томруулах/жижигрүүлэх эсвэл гэрийн дүрсийг дарж стандарт харагдац руу буцна уу. Хариулт бутархай бол цэгийн координатыг аравтын бутархайгаар оруулж болно.",
      items: [
        { id: "q1", kind: "number", prompt: "What is the positive solution to the equation above?", passage: "x² − 5x − 14 = 0", answers: ["7"],
          why: "y = x² − 5x − 14 нь x тэнхлэгийг −2 ба 7 дээр огтолно. Эерэг шийд 7. Алгебраар: (x − 7)(x + 2) = 0." },
        { id: "q2", kind: "number", prompt: "The function f is defined above. What is the maximum value of f(x)?", passage: "f(x) = −2x² + 12x − 10", answers: ["8"],
          why: "Оройн цэг (3, 8): хамгийн их утга 8. Алгебраар: x = −b/(2a) = −12/(−4) = 3, f(3) = −18 + 36 − 10 = 8." },
        { id: "q3", kind: "choice", prompt: "The function h gives the height, in feet, of a ball t seconds after it is thrown. How many seconds after it is thrown does the ball reach its maximum height?", passage: "h(t) = −16t² + 64t + 5", options: ["1", "2", "4", "69"], answer: 1,
          why: "Оройн цэг (2, 69). Асуулт хэзээ гэж асуусан тул x-координат 2. 69 бол хамгийн их өндөр (фут)." },
        { id: "q4", kind: "number", prompt: "What is the sum of the solutions to the equation above?", passage: "2x² + 3x − 20 = 0", answers: ["-1.5", "-3/2"],
          why: "Desmos-оор шийдүүд −4 ба 2.5; нийлбэр −1.5. Томьёогоор: шийдүүдийн нийлбэр = −b/a = −3/2." },
      ] },
    { id: "sliders", tag: "Sliders", title: "Параметр ба slider",
      summary: "Тодорхойгүй тогтмолтой (k, a, c) бодлогыг slider хөдөлгөж шийдэх.",
      points: [
        { rule: "Тодорхойгүй тогтмол (k, a, c) агуулсан тэгшитгэл бичихэд Desmos \"add slider\" гэсэн товч санал болгоно. Slider-ийг хөдөлгөж график хэрхэн өөрчлөгдөхийг харна уу." },
        { rule: "\"Ямар k үед систем шийдгүй вэ?\" — шулуунууд параллель болох хүртэл slider-ийг хөдөлгөнө. Хязгааргүй олон шийд гэвэл шулуунууд давхцах хүртэл." },
        { rule: "\"Ямар c үед парабол x тэнхлэгийг нэг цэгт шүргэх вэ?\" — оройн цэг x тэнхлэг дээр буух үеийн slider-ийн утга. Алгебраар: дискриминант b² − 4ac = 0." },
        { rule: "Цэгийг дайрч гарах шулуун (y = 2x + b, (3, 11)): цэгийг (3, 11) гэж бичээд шулуун түүнийг дайрах хүртэл b-г хөдөлгөнө." },
      ],
      tip: "Slider олсон утгыг тэгшитгэлд орлуулж шалгана уу: slider-ийн алхам бутархай хариуг алгасаж болзошгүй тул шаардлагатай бол алхмыг (step) 0.1 болгоно.",
      items: [
        { id: "k1", kind: "number", prompt: "In the system of equations above, k is a constant. For what value of k does the system have no solution?", passage: "y = kx + 3\ny = 4x − 1", answers: ["4"],
          why: "k = 4 үед хоёр шулуун ижил налалттай, өөр огтлол (3 ба −1): параллель → шийдгүй." },
        { id: "k2", kind: "choice", prompt: "In the equation above, c is a constant. The equation has exactly one real solution. What is the value of c?", passage: "x² + 10x + c = 0", options: ["5", "10", "25", "100"], answer: 2,
          why: "c = 25 үед парабол x тэнхлэгийг x = −5 цэгт шүргэнэ. Алгебраар: 10² − 4·1·c = 0 → c = 25." },
        { id: "k3", kind: "number", prompt: "The line y = 2x + b passes through the point (3, 11). What is the value of b?", answers: ["5"],
          why: "(3, 11)-ийг орлуулбал 11 = 6 + b → b = 5. Desmos дээр b = 5 үед шулуун цэгийг дайрна." },
        { id: "k4", kind: "number", prompt: "In the system of equations above, a is a constant. For what value of a does the system have infinitely many solutions?", passage: "ax + 3y = 12\n2x + y = 4", answers: ["6"],
          why: "Хоёр дахь тэгшитгэлийг 3-аар үржүүлбэл 6x + 3y = 12. a = 6 үед хоёр тэгшитгэл ижил (шулуунууд давхцана) → хязгааргүй олон шийд." },
      ] },
    { id: "regression", tag: "Tables & regression", title: "Хүснэгт ба регресс",
      summary: "Хүснэгтийн өгөгдлөөс шугаман, экспоненциал, квадрат загварыг Desmos-оор олох.",
      points: [
        { rule: "\"+\" товч → table сонгоод x₁, y₁ баганад өгөгдлөө оруулна уу." },
        { rule: "Шугаман загвар: дараагийн мөрөнд y₁ ~ mx₁ + b гэж бичихэд Desmos m, b-г тооцоолно. (~ тэмдэг Tab товчны дээд талд, эсвэл Desmos-ийн гарын товчлуурт бий.)" },
        { rule: "Экспоненциал: y₁ ~ a·b^x₁. Квадрат: y₁ ~ ax₁² + bx₁ + c. Цэгүүд яг загвар дээр байвал R² = 1 гарна." },
        { rule: "Хүснэгтээс томьёо сонгох асуултад сонголт бүрийг график болгоод бүх цэгийг дайрч байгаа эсэхийг шалгаж болно." },
      ],
      tip: "Регрессийн m, b нь 2.9999 гэх мэт гарвал 3 гэж уншина уу. Хариултаа нэг цэгийг орлуулж шалгана уу.",
      items: [
        { id: "r1", kind: "choice", prompt: "The table above shows values of x and y. Which equation defines the linear relationship between x and y?", passage: "x: 1, 3, 5, 7\ny: 5, 11, 17, 23", options: ["y = 3x + 2", "y = 2x + 3", "y = 6x − 1", "y = 3x + 5"], answer: 0,
          why: "y₁ ~ mx₁ + b регресс m = 3, b = 2 өгнө. Шалгалт: x = 1 үед 3 + 2 = 5." },
        { id: "r2", kind: "choice", prompt: "The table above shows values of the function f. Which equation could define f?", passage: "x: 0, 1, 2, 3\nf(x): 3, 6, 12, 24", options: ["f(x) = 3x + 3", "f(x) = 3(2)^x", "f(x) = 2(3)^x", "f(x) = 6x"], answer: 1,
          why: "Утга бүр 2 дахин өсч байна (экспоненциал), x = 0 үед 3. Тиймээс f(x) = 3(2)^x. y₁ ~ a·b^x₁ регресс a = 3, b = 2 өгнө." },
        { id: "r3", kind: "number", prompt: "The table above shows a linear relationship between x and y. What is the value of y when x = 10?", passage: "x: 2, 4, 6\ny: 9, 15, 21", answers: ["33"],
          why: "Регресс y = 3x + 3 өгнө. x = 10 үед y = 33." },
        { id: "r4", kind: "number", prompt: "The table above gives values of a quadratic function g. What is the minimum value of g(x)?", passage: "x: −1, 0, 1, 2\ng(x): 6, 3, 2, 3", answers: ["2"],
          why: "y₁ ~ ax₁² + bx₁ + c регресс g(x) = x² − 2x + 3 өгнө; оройн цэг (1, 2). Хүснэгтийн тэгш хэмээс ч (x = 0 ба x = 2 үед 3) орой x = 1 дээр байгааг харж болно." },
      ] },
    { id: "inequalities", tag: "Inequalities", title: "Тэнцэтгэл биш ба муж",
      summary: "Тэнцэтгэл бишийн мужийг будаж, аль цэг шийд болохыг харах.",
      points: [
        { rule: "Тэнцэтгэл бишийг шууд бичнэ үү (y > 2x − 3): Desmos шийдийн мужийг будна. Хоёрыг бичвэл давхцсан муж нь системийн шийд." },
        { rule: "Тасархай шугам = < ба > (шугам өөрөө ороогүй), бүтэн шугам = ≤ ба ≥." },
        { rule: "\"Аль цэг шийд вэ?\" асуултад сонголтын цэгүүдийг (2, 5) гэж бичээд давхцсан мужид байгаа эсэхийг харна уу." },
        { rule: "Нэг хувьсагчтай тэнцэтгэл бишийг (3x − 7 < 11) Desmos босоо мужаар харуулна: хил нь x = 6." },
      ],
      tip: "≤ тэмдгийг гаргахын тулд < дараад = гэж бичнэ үү; Desmos автоматаар ≤ болгоно.",
      items: [
        { id: "i1", kind: "choice", prompt: "Which point (x, y) is a solution to the system of inequalities above?", passage: "y > 2x − 3\ny < −x + 6", options: ["(4, 1)", "(1, 7)", "(0, 0)", "(5, 2)"], answer: 2,
          why: "(0, 0): 0 > −3 ба 0 < 6, хоёулаа үнэн. (4, 1): 1 > 5 худал; (1, 7): 7 < 5 худал; (5, 2): 2 > 7 худал." },
        { id: "i2", kind: "number", prompt: "What is the greatest integer value of x that satisfies the inequality above?", passage: "3x − 7 < 11", answers: ["5"],
          why: "3x < 18 → x < 6. 6 өөрөө ороогүй (<) тул хамгийн их бүхэл тоо 5." },
        { id: "i3", kind: "choice", prompt: "A school club sells pens for $2 each and notebooks for $5 each. The club must earn at least $100. Which inequality represents this situation, where p is the number of pens sold and n is the number of notebooks sold?", options: ["2p + 5n ≤ 100", "2p + 5n ≥ 100", "5p + 2n ≥ 100", "p + n ≥ 100"], answer: 1,
          why: "Орлого = 2p + 5n. \"At least $100\" = 100-аас багагүй → ≥ 100." },
        { id: "i4", kind: "choice", prompt: "For which of the following values of x is the inequality above NOT true?", passage: "−2x + 9 ≥ 3", options: ["−1", "0", "3", "4"], answer: 3,
          why: "−2x ≥ −6 → x ≤ 3 (сөрөг тоонд хуваахад тэмдэг эргэнэ). x = 4 үед −8 + 9 = 1 ≥ 3 худал." },
      ] },
  ],
};

// The R&W and Math labs: sets by question type or skill (practice-rw.ts, practice-math.ts), then three practice tests with
// Module 1 and both Module 2 routes each (practice-tests/), headed by group in the topic list.
const labBook = (book: LessonBook, group: string, tests: LessonBook["topics"], lead: string): LessonBook =>
  ({ ...book, lead, topics: [...book.topics.map(topic => ({ ...topic, group })), ...tests] });
const rwLab = labBook(rw, "Асуултын төрлөөр", [...T1_RW, ...T2_RW, ...T3_RW],
  "Албан ёсны Digital SAT-ийн (2023 оноос хойш) Reading & Writing-ийн асуултын төрөл бүрээр шинээр бичсэн дасгал, дараа нь 3 бүтэн дасгал тест: Module 1 ба Module 2-ын хөнгөн, хүнд хувилбар, тус бүр 27 асуулт. Бүгд монгол тайлбартай. Доор нь mock-уудын R&W модулиуд цаггүй.");
const mathLab = labBook(math, "Ур чадвараар", [...T1_MATH, ...T2_MATH, ...T3_MATH],
  "Албан ёсны Digital SAT-ийн (2023 оноос хойш) Math-ийн 4 хэсгийн ур чадвараар шинээр бичсэн дасгал, дараа нь 3 бүтэн дасгал тест: Module 1 ба Module 2-ын хөнгөн, хүнд хувилбар, тус бүр 22 бодлого. Хажууд нь шалгалтын Desmos. Доор нь mock-уудын Math модулиуд цаггүй.");
export const LESSON_BOOKS: Record<LessonBookId, LessonBook> = { rw: rwLab, math: mathLab, expression, desmos };
