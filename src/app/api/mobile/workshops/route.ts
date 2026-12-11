import { apiFailure, apiUser, privateJson } from "@/lib/api";
import { listeningLabEnabled, readingLabEnabled, speakingLabEnabled, writingLabEnabled } from "@/lib/local-pilot";
import { domainTrends } from "@/modules/eesh-workshop/contracts";
import { eeshSubjects } from "@/modules/eesh-workshop/insights";
import { englishWordsPath, type EnglishWordExam } from "@/modules/english-words/catalog";
import { isLanguageExam, READING_LABEL, WORKSHOP_EXAMS, type LanguageExam, type WorkshopExam } from "@/modules/language-decks/catalog";
import { deckSummaries, hasLanguageStudy, languageStudyPlans } from "@/modules/language-decks/service";
import { PACE_COPY, pacePath } from "@/modules/pace/catalog";
import { SAT_WORKSHOPS } from "@/modules/sat-workshop/catalog";

// The mobile app's counterpart of /workspace/workshop?exam=: one exam tab's tiles, read with the page's own loaders and
// switches (the labs' pilot switches, the SAT workshop list, the ЭЕШ insights, the JLPT/HSK/TOPIK deck summaries and plan
// check). The tile wording is the page's; it lives in the page and its LanguageWorkshop component, which cannot be imported
// here, so it is repeated below and must follow them. Each tile's page applies its own access rule; only the JLPT/HSK/TOPIK
// tabs lock their tiles here, as the page does (a locked tile opens the plans page). Read-only.

/** One tile: `href` is the website path the tile opens (the app opens its own screen where it has one). */
type Tile = {
  id: string; title: string; text: string; href: string; locked?: boolean;
  /** JLPT/HSK/TOPIK tiles: the characters the page draws as the tile's art, and their language. */
  glyphs?: string[]; lang?: string;
  /** A word deck the student has started: words learnt and due for review. */
  progress?: { words: number; mastered: number; due: number };
  /** ЭЕШ tiles: per year, the shares (0–1) of the three biggest topic areas and the rest, the page's tile chart. */
  chart?: number[][];
};

const isExam = (value: unknown): value is WorkshopExam => WORKSHOP_EXAMS.some(exam => exam.id === value);

// The IELTS, TOEFL and SAT tabs' shared tiles (src/app/workspace/workshop/page.tsx).
const grammarTile = (exam: "ielts" | "toefl", text: string): Tile => ({ id: "grammar", title: "Англи хэлний дүрэм", text, href: `/labs/grammar?exam=${exam}` });
const wordsTile = (exam: EnglishWordExam): Tile => ({ id: "words", title: "Академик үгс", href: englishWordsPath(exam),
  text: "IELTS, TOEFL, SAT-д хэрэгтэй 3,000 академик үг: Basic 1,500, Pro дээр нэмэлт 1,500. Монгол орчуулга, тайлбартай; хүссэн үгээ үгсийн сандаа нэмж давтана." });
const libraryTile = (): Tile => ({ id: "library", title: "Номын сан", href: "/labs/library",
  text: "Өөрийн EPUB, PDF номоо тавиурт нэмээд бүлэг бүрээр уншина. Хэсэг бүрээс унших асуулт, шинэ үгсийн жагсаалт үүсгэнэ." });
const PROGRESS_TEXT = {
  ielts: "Бүтэн mock-уудын дүнгээс band-ийн таамаг, дараагийн шат хүртэлх зай, хэсэг бүрийн явц, хамгийн сул 3 төрлийн асуулт ба зөвлөгөө.",
  toefl: "Бүтэн mock-уудын дүнгээс онооны таамаг, Reading, Listening, Writing, Speaking-ийн явц, хамгийн сул 3 даалгавар ба зөвлөгөө.",
  sat: "Албан бус 200–800 онооны таамаг, хоёр хэсгийн явц, сарын тайлан. Сул чадвараа олоод тэр чадварын 10 асуултыг өөр өөр mock-оос авч бодно.",
};
const progressTile = (exam: "ielts" | "toefl" | "sat"): Tile => ({ id: "progress", title: "Ахиц ба таамаг", text: PROGRESS_TEXT[exam], href: "/labs/progress?exam=" + exam });
const paceTile = (exam: "ielts" | "toefl"): Tile => ({ id: "pace", title: "Цагийн менежмент", text: PACE_COPY[exam].tile, href: pacePath(exam) });

// JLPT / HSK / TOPIK (src/modules/language-decks/workshop.tsx).
const DECK_ART: Record<string, string[]> = { "jlpt-n5": ["あ", "日", "食"], "jlpt-n4": ["語", "経", "験"], "jlpt-kanji-n5": ["山", "川", "木"], "jlpt-kanji-n4": ["春", "夏", "秋"], "hsk-1": ["你", "好", "学"], "hsk-2": ["快", "乐", "旅"], "topik-1": ["가", "족", "밥"], "topik-2": ["경", "제", "환"] };
const LANG: Record<LanguageExam, string> = { jlpt: "ja", hsk: "zh", topik: "ko" };
const BASICS: Record<LanguageExam, { href: string; art: string[]; title: string; text: string }> = {
  jlpt: { href: "/labs/kana", art: ["あ", "ア", "ん"], title: "Үсгийн хүснэгт",
    text: "Хирагана, катаканы бүтэн хүснэгт: дарж сонсох, romaji, мөр мөрөөр карт ба quiz, адилхан үсгийн дасгал." },
  hsk: { href: "/labs/pinyin", art: ["mā", "má", "mǎ"], title: "Дуудлага ба аялгуу",
    text: "Дөрвөн аялгуу ба сул аялгуу, pinyin-ий бүтэн хүснэгт, HSK 1/2 үгсээр аялгуу таних дасгал." },
  topik: { href: "/labs/hangul", art: ["한", "글", "ㄱ"], title: "Үсэг ба дуудлага",
    text: "Эгшиг, гийгүүлэгч, үеийн хүснэгт, патчим ба дуудлагын дүрэм: дарж сонсох, мөр мөрөөр quiz." },
};
const READING: Record<LanguageExam, { art: string[]; text: string }> = {
  jlpt: { art: ["読", "む", "ア"], text: "AI-ийн бичсэн богино текстийг ふりがな, орчуулгатай уншина. Mock-уудын 読解 хэсгийг асуулттай нь ажиллана." },
  hsk: { art: ["读", "书", "字"], text: "AI-ийн бичсэн богино текстийг pinyin, орчуулгатай уншина. Mock-уудын 阅读 хэсгийг асуулттай нь ажиллана." },
  topik: { art: ["읽", "기", "글"], text: "AI-ийн бичсэн богино текстийг romanization, орчуулгатай уншина. Mock-уудын 읽기 хэсгийг асуулттай нь ажиллана." },
};
const LISTENING: Record<LanguageExam, { art: string[]; text: string }> = {
  jlpt: { art: ["聴", "解", "耳"], text: "Mock-уудын 聴解 хэсэг цаггүй: 課題理解, ポイント理解, 発話表現, 即時応答. Бичлэгийг давтан сонсоод, шалгасны дараа текстийг нь уншина." },
  hsk: { art: ["听", "力", "耳"], text: "HSK 1, 2 mock-уудын 听力 хэсэг цаггүй: бичлэгийг давтан сонсоод, шалгасны дараа pinyin-тэй текстийг нь уншина." },
  topik: { art: ["듣", "기", "귀"], text: "TOPIK Ⅰ, Ⅱ mock-уудын 듣기 хэсэг цаггүй: бичлэгийг давтан сонсоод, шалгасны дараа текстийг нь уншина." },
};
const WRITING: Partial<Record<LanguageExam, { art: string[]; text: string }>> = {
  hsk: { art: ["写", "汉", "字"], text: "HSK 2 mock-уудын 书写 хэсэг: ханзны бүрэлдэхүүн сонгох, pinyin-аар ханз бичих." },
  topik: { art: ["쓰", "기", "글"], text: "쓰기 51–54 ба өөрийн сэдвээр чөлөөт бичвэрийн студи: AI TOPIK-ийн шалгуураар үнэлж, засвар, жишиг хариулт өгнө. Mock-уудын бичих хэсэг ч энд." },
};
const PACE_ART: Record<LanguageExam, string[]> = { jlpt: ["時", "間", "⏱"], hsk: ["时", "间", "⏱"], topik: ["시", "간", "⏱"] };

async function languageTiles(userId: string, exam: LanguageExam) {
  const [open, decks] = await Promise.all([hasLanguageStudy(userId, exam), deckSummaries(userId, exam)]);
  const lang = LANG[exam];
  const gate = (href: string) => open ? { href } : { href: "/workspace/plans", locked: true };
  const tiles: Tile[] = [
    { id: "basics", title: BASICS[exam].title, text: BASICS[exam].text, glyphs: BASICS[exam].art, lang: exam === "hsk" ? "zh-Latn" : lang, ...gate(BASICS[exam].href) },
    ...decks.map((deck): Tile => {
      const kanji = deck.kind === "kanji";
      return {
        id: deck.id, title: `${deck.level} ${kanji ? "ханз" : "үгсийн сан"}`, glyphs: DECK_ART[deck.id] ?? [], lang: deck.lang, ...gate("/labs/words/" + deck.id),
        text: kanji ? `${deck.lessons} сэдэвт хичээл: on/kun уншлага, утга, жишээ үг, карт ба quiz.` : `${deck.lessons} сэдэвт хичээл: ${READING_LABEL[exam]}, дуудлага, жишээ өгүүлбэр, карт ба quiz.`,
        ...(open && deck.started ? { progress: { words: deck.words, mastered: deck.mastered, due: deck.due } } : {}),
      };
    }),
    { id: "reading", title: "Унших дасгал", text: READING[exam].text, glyphs: READING[exam].art, lang, ...gate("/labs/reading/" + exam) },
    { id: "listening", title: "Сонсох дасгал", text: LISTENING[exam].text, glyphs: LISTENING[exam].art, lang, ...gate("/labs/listening/" + exam) },
    ...(WRITING[exam] ? [{ id: "writing", title: "Бичих дасгал", text: WRITING[exam].text, glyphs: WRITING[exam].art, lang, ...gate("/labs/writing/" + exam) }] : []),
    { id: "pace", title: "Цагийн менежмент", text: PACE_COPY[exam].tile, glyphs: PACE_ART[exam], lang, ...gate(pacePath(exam)) },
  ];
  return { tiles, note: open ? null : `${exam.toUpperCase()}-ийн хэсгүүд ${languageStudyPlans(exam).join(", ")} багцад багтана.` };
}

function eeshTiles(): Tile[] {
  return eeshSubjects().map(insights => {
    const riser = domainTrends(insights).filter(trend => trend.delta > 0).sort((a, b) => b.delta - a.delta)[0];
    const top = insights.domains.slice(0, 3);
    const chart = insights.years.map(year => {
      const key = String(year), total = insights.domains.reduce((sum, domain) => sum + (domain.points[key] ?? 0), 0) || 1;
      const parts = top.map(domain => (domain.points[key] ?? 0) / total);
      return [...parts, Math.max(0, 1 - parts.reduce((sum, part) => sum + part, 0))].map(share => Math.round(share * 1000) / 1000);
    });
    return {
      id: insights.subject, title: insights.label, href: "/labs/eesh/" + insights.subject, chart,
      text: `${riser ? `Сүүлийн жилүүдэд өссөн: ${riser.name} +${riser.delta} оноо. ` : ""}Бүтцийн өөрчлөлт, давтагддаг ${insights.topics.length} сэдэв, сэдвээр дасгал.`,
    };
  });
}

function englishTiles(exam: "ielts" | "toefl"): Tile[] {
  const speaking = speakingLabEnabled(), writing = writingLabEnabled(), listening = listeningLabEnabled(), reading = readingLabEnabled();
  const tiles: Tile[] = exam === "toefl" ? [
    ...(speaking ? [{ id: "speaking", title: "Ярих дадлага", href: "/labs/toefl-speaking", text: "Listen and Repeat: өгүүлбэр сонсоод давтана. Take an Interview: 4 асуултад 45 секунд хариулаад AI тайлан авна." }] : []),
    ...(writing ? [{ id: "writing", title: "Бичих студи", href: "/labs/toefl-writing", text: "Build a Sentence, Write an Email, Academic Discussion, өөрийн сэдвээр чөлөөт бичвэр: ETS-ийн 0–5 шалгуураар засвар, үнэлгээ авна." }] : []),
    ...(listening ? [{ id: "listening", title: "Сонсгол", href: "/labs/toefl-listening", text: "Есөн mock-ийн Listening: бичлэгийг давтан сонсоод хариулж, шалгасны дараа текстийг нь уншина." }] : []),
    ...(reading ? [{ id: "reading", title: "Уншлага", href: "/labs/toefl-reading", text: "Арван бүтэн Reading тест (Module 1, Module 2), есөн mock-ийн Reading, мөн өөрийн файл, текст, сэдвээс TOEFL маягийн дасгал." }] : []),
    grammarTile("toefl", "Англи хэлний бүх дүрэм A1-ээс C1 хүртэл. Build a Sentence, Complete the Words-д гарсан дүрмийг тэмдэглэж, тэр mock-уудын асуултаар давтуулна."),
  ] : [
    ...(speaking ? [{ id: "speaking", title: "Ярианы хамтрагч", href: "/labs/ielts-speaking", text: "IELTS Speaking-ийн 3 хэсгийг AI хамтрагчтай бодитоор ярьж дасгалжуулна." }] : []),
    ...(writing ? [{ id: "writing", title: "Эссэ бичих студи", href: "/labs/ielts-writing", text: "Task 2 эссэ, захидал бичээд дүрэм, үгийн сан, бүтцийн засвар авна." }] : []),
    ...(listening ? [{ id: "listening", title: "Сонсгол лаб", href: "/labs/ielts-listening", text: "Арван бүтэн сонсголын тест ба IELTS mock-уудын сонсгол: давтан сонсох, хурд тохируулах, текстээр шалгах." }] : []),
    ...(reading ? [{ id: "reading", title: "Унших лаб", href: "/labs/ielts-reading", text: "15 жишээ текст ба IELTS mock-уудын уншлага. Өөрийн файл, текстээс кредитээр дасгал үүсгэнэ." }] : []),
    grammarTile("ielts", "Англи хэлний бүх дүрэм A1-ээс C1 хүртэл. Writing Task 1, Task 2, Speaking-д оноо өгдөг бүтцийг тэмдэглэж, сэдэв бүрт дасгалтай."),
  ];
  return [...tiles, wordsTile(exam), paceTile(exam), ...(reading ? [libraryTile()] : []), progressTile(exam)];
}

export async function GET(request: Request) {
  try {
    const user = await apiUser(request);
    const asked = new URL(request.url).searchParams.get("exam");
    const exam: WorkshopExam = isExam(asked) ? asked : "ielts";
    let tiles: Tile[], note: string | null = null;
    if (isLanguageExam(exam)) ({ tiles, note } = await languageTiles(user.id, exam));
    else if (exam === "eesh") tiles = eeshTiles();
    else if (exam === "sat") tiles = [
      ...SAT_WORKSHOPS.map(workshop => ({ id: workshop.id, title: workshop.title, text: workshop.text, href: workshop.href })),
      wordsTile("sat"), ...(readingLabEnabled() ? [libraryTile()] : []), progressTile("sat"),
    ];
    else tiles = englishTiles(exam);
    return privateJson({ exam, exams: WORKSHOP_EXAMS.map(({ id, label, symbol }) => ({ id, label, symbol })), tiles, note });
  } catch (error) { return apiFailure(error); }
}
