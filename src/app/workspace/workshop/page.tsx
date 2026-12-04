export const dynamic = "force-dynamic";
import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { getSession } from "@/lib/session";
import { isLanguageExam, WORKSHOP_EXAM_COOKIE, WORKSHOP_EXAMS, type WorkshopExam } from "@/modules/language-decks/catalog";
import { ExamTabs } from "@/modules/language-decks/exam-tabs";
import { deckSummaries, hasLanguageStudy, languageStudyPlans } from "@/modules/language-decks/service";
import { LanguageWorkshop } from "@/modules/language-decks/workshop";
import { listeningLabEnabled, readingLabEnabled, speakingLabEnabled, writingLabEnabled } from "@/lib/local-pilot";
import { PartnerMark } from "@/modules/speaking-lab/partner";
import { domainTrends } from "@/modules/eesh-workshop/contracts";
import { eeshSubjects } from "@/modules/eesh-workshop/insights";
import { EeshTileChart } from "@/modules/eesh-workshop/tile-chart";
import { SAT_WORKSHOPS } from "@/modules/sat-workshop/catalog";
import { SatTileArt } from "@/modules/sat-workshop/tile-art";
import { HANDBOOK } from "@/modules/english-grammar/handbook";
import { PACE_COPY, pacePath } from "@/modules/pace/catalog";
import { englishWordsPath, type EnglishWordExam } from "@/modules/english-words/catalog";
export const metadata: Metadata = { title: "Workshop" };

const isExam = (value: unknown): value is WorkshopExam => WORKSHOP_EXAMS.some(exam => exam.id === value);
// A tile is its art, title and one line of text, and the whole tile is the link: no lead text above the tabs, no badge and
// no "… ↗" link line (owner request 2026-11-26).
// The IELTS and TOEFL tabs' tiles share their pictures; the essay sheet's badge shows each exam's score. Both tabs also have
// the English grammar handbook (owner request 2026-11-21), always shown, filtered to the tab's exam: the first topic of each
// group is open to everyone, the rest with an English plan.
const grammarTile = (exam: "ielts" | "toefl", text: string) => <Link className="workshop-tile" href={`/labs/grammar?exam=${exam}`} prefetch={false}>
  <SatTileArt id="grammar" /><div className="workshop-tile-body"><h2>Англи хэлний дүрэм</h2><p>{text}</p></div></Link>;

// Академик үгс (owner request 2026-11-28): the shared English word decks, Basic and Pro, in the IELTS, TOEFL and SAT tabs, after
// the grammar handbook. Always shown; the page checks the plan and explains the lock.
const wordsTile = (exam: EnglishWordExam) => <Link className="workshop-tile" href={englishWordsPath(exam)} prefetch={false} data-english-words-tile={exam}>
  <SatTileArt id="words" /><div className="workshop-tile-body"><h2>Академик үгс</h2><p>IELTS, TOEFL, SAT-д хэрэгтэй 3,000 академик үг: Basic 1,500, Pro дээр нэмэлт 1,500. Монгол орчуулга, тайлбартай; хүссэн үгээ үгсийн сандаа нэмж давтана.</p></div></Link>;
const writeArt = (score: string) => <div className="workshop-tile-art"><svg className="workshop-paper" viewBox="0 0 240 200" role="img" aria-label="Засвар тэмдэглэсэн эссэгийн хуудас"><rect x="44" y="18" width="152" height="182" rx="14" className="sheet" /><rect x="62" y="44" width="92" height="7" rx="3.5" className="ink" /><rect x="62" y="66" width="116" height="5" rx="2.5" className="line" /><rect x="62" y="82" width="38" height="5" rx="2.5" className="line" /><rect x="106" y="80" width="40" height="9" rx="3" className="mark" /><path d="M106 84.5h40" className="strike" /><rect x="152" y="82" width="26" height="5" rx="2.5" className="line" /><rect x="104" y="96" width="46" height="8" rx="4" className="fix" /><rect x="62" y="116" width="108" height="5" rx="2.5" className="line" /><rect x="62" y="132" width="116" height="5" rx="2.5" className="line" /><rect x="62" y="148" width="70" height="5" rx="2.5" className="line" /><circle cx="190" cy="40" r="22" className="badge" /><text x="190" y="46" textAnchor="middle" className="band">{score}</text><path d="M28 150l5 11 11 5-11 5-5 11-5-11-11-5 11-5z" className="spark" /></svg></div>;
const LISTEN_ART = <div className="workshop-tile-art"><svg className="workshop-listen" viewBox="0 0 240 200" role="img" aria-label="Чихэвч ба дууны долгион"><path d="M64 118v-18a56 56 0 0 1 112 0v18" className="band-arc" /><rect x="50" y="112" width="30" height="50" rx="12" className="cup" /><rect x="160" y="112" width="30" height="50" rx="12" className="cup" />{[0, 1, 2, 3, 4, 5, 6].map(i => <rect key={i} x={95 + i * 8} y={137 - [10, 18, 28, 36, 26, 16, 8][i] / 2} width="4" height={[10, 18, 28, 36, 26, 16, 8][i]} rx="2" className="wave" />)}<circle cx="190" cy="44" r="22" className="badge" /><path d="M184 34v20l16-10z" className="play" /></svg></div>;
const READ_ART = <div className="workshop-tile-art"><svg className="workshop-read" viewBox="0 0 240 200" role="img" aria-label="Тэмдэглэгээтэй нээлттэй ном"><path d="M120 62c-19-11-45-14-72-10v104c27-4 53-1 72 10z" className="page" /><path d="M120 62c19-11 45-14 72-10v104c-27-4-53-1-72 10z" className="page" /><path d="M120 62v104" className="spine" />{[0, 1, 2, 3, 4].map(i => <rect key={"l" + i} x="60" y={76 + i * 14} width={[44, 50, 38, 48, 30][i]} height="5" rx="2.5" className="line" />)}<rect x="131" y="87" width="54" height="12" rx="3" className="hl" />{[0, 1, 2, 3, 4].map(i => <rect key={"r" + i} x="134" y={76 + i * 14} width={[42, 48, 50, 36, 44][i]} height="5" rx="2.5" className="line" />)}<circle cx="194" cy="42" r="22" className="badge" /><path d="m184 42 7 7 13-14" className="tick" /></svg></div>;

// Номын сан (owner requests 2026-11-23): a Pro student's own books, one library for every Pro plan, so the same tile is in
// the IELTS, TOEFL and SAT tabs. It follows the Reading Lab's pilot switch; the page explains the lock to everyone else.
const LIBRARY_ART = <div className="workshop-tile-art"><svg className="workshop-read" viewBox="0 0 240 200" role="img" aria-label="Тавиур дээрх номнууд"><rect x="50" y="62" width="30" height="104" rx="5" className="page" /><rect x="86" y="46" width="36" height="120" rx="5" className="page" /><rect x="128" y="74" width="28" height="92" rx="5" className="page" /><rect x="162" y="78" width="28" height="90" rx="5" className="page" transform="rotate(12 176 168)" /><rect x="56" y="78" width="18" height="5" rx="2.5" className="line" /><rect x="56" y="88" width="18" height="5" rx="2.5" className="line" /><rect x="92" y="62" width="24" height="12" rx="3" className="hl" /><rect x="92" y="82" width="24" height="5" rx="2.5" className="line" /><rect x="134" y="90" width="16" height="5" rx="2.5" className="line" /><path d="M36 168h168" className="spine" /><circle cx="194" cy="40" r="22" className="badge" /><path d="M194 30v20M184 40h20" className="tick" /></svg></div>;
const libraryTile = (exam: "ielts" | "toefl" | "sat") => <Link className="workshop-tile" href="/labs/library" prefetch={false} data-library-tile={exam}>{LIBRARY_ART}<div className="workshop-tile-body"><h2>Номын сан</h2><p>Өөрийн EPUB, PDF номоо тавиурт нэмээд бүлэг бүрээр уншина. Хэсэг бүрээс унших асуулт, шинэ үгсийн жагсаалт үүсгэнэ.</p></div></Link>;

// Ахиц ба таамаг (owner request 2026-11-23): the Pro coaching page was a Workspace rail tab and is now a tile in the IELTS,
// TOEFL and SAT tabs, opened on that exam. Always shown; the page checks the plan and tells everyone else what Pro adds.
const PROGRESS_TEXT = {
  ielts: "Бүтэн mock-уудын дүнгээс band-ийн таамаг, дараагийн шат хүртэлх зай, хэсэг бүрийн явц, хамгийн сул 3 төрлийн асуулт ба зөвлөгөө.",
  toefl: "Бүтэн mock-уудын дүнгээс онооны таамаг, Reading, Listening, Writing, Speaking-ийн явц, хамгийн сул 3 даалгавар ба зөвлөгөө.",
  sat: "Албан бус 200–800 онооны таамаг, хоёр хэсгийн явц, сарын тайлан. Сул чадвараа олоод тэр чадварын 10 асуултыг өөр өөр mock-оос авч бодно.",
};
const progressTile = (exam: "ielts" | "toefl" | "sat") => <Link className="workshop-tile" href={"/labs/progress?exam=" + exam} prefetch={false} data-progress-tile={exam}>
  <SatTileArt id="progress" /><div className="workshop-tile-body"><h2>Ахиц ба таамаг</h2><p>{PROGRESS_TEXT[exam]}</p></div></Link>;

// Цагийн менежмент (owner requests 2026-11-24): a timed section of a mock, whole, against the real clock; the SAT tab's
// tile comes from SAT_WORKSHOPS, the JLPT/HSK/TOPIK tabs' from LanguageWorkshop. The page checks mock access itself.
const paceTile = (exam: "ielts" | "toefl") => <Link className="workshop-tile" href={pacePath(exam)} prefetch={false} data-pace-tile={exam}>
  <SatTileArt id="pace" /><div className="workshop-tile-body"><h2>Цагийн менежмент</h2><p>{PACE_COPY[exam].tile}</p></div></Link>;

// One tab per exam (owner rule 2026-11-18): ?exam= picks it, otherwise the last tab chosen (cookie), otherwise IELTS.
export default async function WorkspaceWorkshop({ searchParams }: { searchParams: Promise<{ exam?: string }> }) {
  const asked = (await searchParams).exam, stored = (await cookies()).get(WORKSHOP_EXAM_COOKIE)?.value;
  const exam: WorkshopExam = isExam(asked) ? asked : isExam(stored) ? stored : "ielts";
  if (isLanguageExam(exam)) {
    const session = await getSession();
    const open = session ? await hasLanguageStudy(session.user.id, exam) : false;
    const decks = await deckSummaries(session?.user.id ?? "", exam);
    return <div className="wsp-page workshop-index">
      <h1 className="sr-only">Workshop · {exam.toUpperCase()}</h1>
      <ExamTabs current={exam} />
      <LanguageWorkshop exam={exam} decks={decks} open={open} plans={languageStudyPlans(exam)} />
    </div>;
  }
  // ЭЕШ (owner request 2026-11-20): one tile per subject, its art the subject's topic points by year. Open to everyone; the
  // subject page's drill uses the student's own mock access.
  if (exam === "eesh") return <div className="wsp-page workshop-index">
    <h1 className="sr-only">Workshop · ЭЕШ</h1>
    <ExamTabs current="eesh" />
    <div className="workshop-index-grid wsp-workshop-grid">
      {eeshSubjects().map(insights => {
        const riser = domainTrends(insights).filter(trend => trend.delta > 0).sort((a, b) => b.delta - a.delta)[0];
        return <Link key={insights.subject} className="workshop-tile" href={"/labs/eesh/" + insights.subject} prefetch={false}>
          <div className="workshop-tile-art"><EeshTileChart insights={insights} /></div>
          <div className="workshop-tile-body"><h2>{insights.label}</h2>
            <p>{riser ? `Сүүлийн жилүүдэд өссөн: ${riser.name} +${riser.delta} оноо. ` : ""}Бүтцийн өөрчлөлт, давтагддаг {insights.topics.length} сэдэв, сэдвээр дасгал.</p>
            </div>
        </Link>;
      })}
    </div>
  </div>;
  // SAT (owner request 2026-11-20: "not a single workshop for SAT, make at least 6"): seven workshops. The Pro skill drill's own
  // tile was merged into «Ахиц ба таамаг» (owner request 2026-11-23: the two read the same); the drill opens from that page.
  // Each page applies its own rule (mock access, the SAT plan for lessons after the first topic, or open); see sat-workshop.
  if (exam === "sat") return <div className="wsp-page workshop-index">
      <h1 className="sr-only">Workshop · SAT</h1>
      <ExamTabs current="sat" />
      <div className="workshop-index-grid wsp-workshop-grid">
        {SAT_WORKSHOPS.map(workshop => <Link key={workshop.id} className="workshop-tile" href={workshop.href} prefetch={false}>
          <SatTileArt id={workshop.id} />
          <div className="workshop-tile-body"><h2>{workshop.title}</h2><p>{workshop.text}</p></div>
        </Link>)}
        {wordsTile("sat")}
        {readingLabEnabled() ? libraryTile("sat") : null}
        {progressTile("sat")}
      </div>
    </div>;
  const speaking = speakingLabEnabled(), writing = writingLabEnabled(), listening = listeningLabEnabled(), reading = readingLabEnabled();
  // TOEFL (owner requests 2026-11-19): speaking and writing practice of the 2026 tasks, and the nine mocks' listening
  // and reading without a clock.
  if (exam === "toefl") {
    const toeflTiles = [speaking, writing, listening, reading].filter(Boolean).length + 4 + (reading ? 1 : 0);
    return <div className="wsp-page workshop-index">
      <h1 className="sr-only">Workshop · TOEFL</h1>
      <ExamTabs current="toefl" />
      {toeflTiles ? <div className={"workshop-index-grid wsp-workshop-grid" + (toeflTiles === 4 ? " is-four" : "")}>
        {speaking && <Link className="workshop-tile" href="/labs/toefl-speaking" prefetch={false}><div className="workshop-tile-art"><PartnerMark voice="am_michael" wide className="workshop-partner" label="Ярилцагчийн дууны долгион" /></div><div className="workshop-tile-body"><h2>Ярих дадлага</h2><p>Listen and Repeat: өгүүлбэр сонсоод давтана. Take an Interview: 4 асуултад 45 секунд хариулаад AI тайлан авна.</p></div></Link>}
        {writing && <Link className="workshop-tile" href="/labs/toefl-writing" prefetch={false}>{writeArt("5")}<div className="workshop-tile-body"><h2>Бичих студи</h2><p>Build a Sentence, Write an Email, Academic Discussion: ETS-ийн 0–5 шалгуураар засвар, үнэлгээ авна.</p></div></Link>}
        {listening && <Link className="workshop-tile" href="/labs/toefl-listening" prefetch={false}>{LISTEN_ART}<div className="workshop-tile-body"><h2>Сонсгол</h2><p>Есөн mock-ийн Listening: бичлэгийг давтан сонсоод хариулж, шалгасны дараа текстийг нь уншина.</p></div></Link>}
        {reading && <Link className="workshop-tile" href="/labs/toefl-reading" prefetch={false}>{READ_ART}<div className="workshop-tile-body"><h2>Уншлага</h2><p>Арван бүтэн Reading тест (Module 1, Module 2), есөн mock-ийн Reading, мөн өөрийн файл, текст, сэдвээс TOEFL маягийн дасгал.</p></div></Link>}
        {grammarTile("toefl", "Англи хэлний бүх дүрэм A1-ээс C1 хүртэл. Build a Sentence, Complete the Words-д гарсан дүрмийг тэмдэглэж, тэр mock-уудын асуултаар давтуулна.")}
        {wordsTile("toefl")}
        {paceTile("toefl")}
        {reading ? libraryTile("toefl") : null}
        {progressTile("toefl")}
      </div> : <div className="admin-empty"><p>Workshop одоогоор идэвхгүй байна.</p></div>}
    </div>;
  }
  const tiles = [speaking, writing, listening, reading].filter(Boolean).length + 4 + (reading ? 1 : 0);
  return <div className="wsp-page workshop-index">
    <h1 className="sr-only">Workshop</h1>
    <ExamTabs current="ielts" />
    {tiles ? <div className={"workshop-index-grid wsp-workshop-grid" + (tiles === 4 ? " is-four" : "")}>
      {speaking && <Link className="workshop-tile" href="/labs/ielts-speaking" prefetch={false}><div className="workshop-tile-art"><PartnerMark voice="af_heart" wide className="workshop-partner" label="Ярианы хамтрагчийн дууны долгион" /></div><div className="workshop-tile-body"><h2>Ярианы хамтрагч</h2><p>IELTS Speaking-ийн 3 хэсгийг AI хамтрагчтай бодитоор ярьж дасгалжуулна.</p></div></Link>}
      {writing && <Link className="workshop-tile" href="/labs/ielts-writing" prefetch={false}>{writeArt("7.0")}<div className="workshop-tile-body"><h2>Эссэ бичих студи</h2><p>Task 2 эссэ, захидал бичээд дүрэм, үгийн сан, бүтцийн засвар авна.</p></div></Link>}
      {listening && <Link className="workshop-tile" href="/labs/ielts-listening" prefetch={false}>{LISTEN_ART}<div className="workshop-tile-body"><h2>Сонсгол лаб</h2><p>Арван бүтэн сонсголын тест ба IELTS mock-уудын сонсгол: давтан сонсох, хурд тохируулах, текстээр шалгах.</p></div></Link>}
      {reading && <Link className="workshop-tile" href="/labs/ielts-reading" prefetch={false}>{READ_ART}<div className="workshop-tile-body"><h2>Унших лаб</h2><p>15 жишээ текст ба IELTS mock-уудын уншлага. Өөрийн файл, текстээс кредитээр дасгал үүсгэнэ.</p></div></Link>}
      {grammarTile("ielts", "Англи хэлний бүх дүрэм A1-ээс C1 хүртэл. Writing Task 1, Task 2, Speaking-д оноо өгдөг бүтцийг тэмдэглэж, сэдэв бүрт дасгалтай.")}
      {wordsTile("ielts")}
      {paceTile("ielts")}
      {reading ? libraryTile("ielts") : null}
      {progressTile("ielts")}
    </div> : <div className="admin-empty"><p>Workshop одоогоор идэвхгүй байна.</p></div>}
  </div>;
}
