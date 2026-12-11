import { apiFailure, apiUser, privateJson } from "@/lib/api";
import { coachingAccess, progressReport } from "@/modules/pro-perks/service";
import { SAT_MARGIN, TRACKS } from "@/modules/pro-perks/scores";
import { coachingPlansFor } from "@/modules/subscriptions/plans";

const EXAM_NAME: Record<string, string> = { sat: "SAT", ielts: "IELTS", toefl: "TOEFL", jlpt: "JLPT", hsk: "HSK", topik: "TOPIK" };
const PRO_EXAMS = ["sat", "ielts", "toefl", "jlpt", "hsk", "topik"];
// How each programme's number is made, under the forecast: the same lines as NOTES in modules/pro-perks/progress.tsx.
const NOTES: Record<string, string> = {
  sat: `SAT-ийн 200–800 оноо нь албан бус тооцоо: зөв хариултын хувь ба хоёрдугаар модулийн түвшнээр гаргасан. Эдгээр mock нь бодит шалгалттай тэнцүүлэгдээгүй тул бодит оноо ±${SAT_MARGIN.total} орчим зөрж болно.`,
  ielts: "Listening, Reading band нь IELTS-ийн нийтэлсэн хөрвүүлэлтийн хүснэгтээр, Writing, Speaking нь AI үнэлгээгээр. Дадлагын тооцоо, албан ёсны оноо биш. Дараагийн шатууд нь их сургуулиудын түгээмэл шаардлага.",
  toefl: "ETS албан хөрвүүлэлтийн хүснэгт нийтэлдэггүй тул Reading, Listening-ийг зөв хариултын хувиар, Writing, Speaking-ийг AI-ийн 0–5 үнэлгээгээр харуулна.",
  jlpt: "Албан бус тооцоо: хэсэг бүрийн зөв хариултын хувийг JLPT-ийн 0–120 ба 0–60 онооны хуваарьт шилжүүлсэн. Тэнцэхэд нийт оноо ба хэсэг бүрийн доод босго (38, 19) хоёулаа хэрэгтэй. Бодит JLPT оноо тэнцүүлэлтээр гардаг тул зөрж болно.",
  hsk: "Дадлагын оноо: хэсэг бүр 100 оноо, нийт онооны 60% нь тэнцэх шугам (HSK 1–2-ын 120/200). Албан ёсны оноо биш.",
  topik: "Сонсох, Унших хэсгийн оноо асуулт бүрийн онооноос (2–4) нийлсэн. TOPIK Ⅱ-ын бичих хэсгийг өөрөө шалгадаг тул тооцоогүй: түвшин бодитоос бага гарч болно. Түвшний босго NIIED-ийн нийтэлснээр.",
};
const pro = (exams: string[]) => coachingPlansFor(exams).map(plan => ({ program: plan.program, shortTitle: plan.shortTitle }));

// The mobile app's counterpart of /labs/progress (Workshop → Ахиц ба таамаг). Same server check as the page: the coaching
// plans the student holds decide which exams are read; without one only the Pro plans on sale are sent and no result is
// read. `exam` (the Workshop tile's ?exam=) adds the page's "not in your plans" note when the plans do not cover it.
// Besides the page's report it sends each track's scale (the page reads it from scores.ts) and the programme notes. Read-only.
export async function GET(request: Request) {
  try {
    const user = await apiUser(request);
    const access = await coachingAccess(user.id);
    if (!access) return privateJson({ access: null, pros: pro(PRO_EXAMS) });
    const report = await progressReport(user.id, access.exams);
    const exam = new URL(request.url).searchParams.get("exam");
    const asked = exam && exam in EXAM_NAME && !(access.exams as readonly string[]).includes(exam) ? exam : null;
    const locked = [...new Set([...(asked ? [asked] : []), ...report.locked])].map(id => ({ exam: id, name: EXAM_NAME[id] ?? id.toUpperCase(), pro: pro([id])[0] ?? null }));
    const tracks = Object.fromEntries(TRACKS.filter(track => report.tracks.some(item => item.track === track.id))
      .map(track => [track.id, { min: track.min, max: track.max, step: track.step, format: track.format, lines: track.lines, badge: track.badge, margin: track.id === "sat" ? SAT_MARGIN.total : null, note: NOTES[track.program] ?? null }]));
    return privateJson({ access: { plans: access.plans, exams: access.exams }, report, tracks, locked });
  } catch (error) { return apiFailure(error); }
}
