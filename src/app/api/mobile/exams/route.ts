import { apiFailure, apiUser, privateJson } from "@/lib/api";
import { clock, homeExams, partKinds, totalMocks } from "@/components/home-data";
import { MOCK_PRICE_LABEL, MOCK_PURCHASE_DAYS } from "@/modules/exams/pricing";
import type { HubExam, HubReply, ProgramId } from "./contracts";

// The mobile app's counterpart of /exams (src/app/exams/page.tsx): one ticket per programme, built from the same
// homepage table (home-data.ts) with the same time, sections and counts. Read-only catalogue data; no account data
// is read beyond the session check.
const subjectsLine = "Математик, физик, хими, биологи, англи хэл";
const skillName = Object.fromEntries(partKinds.map(item => [item.kind, item.label]));

export async function GET(request: Request) {
  try {
    await apiUser(request);
    const exams = homeExams.map((exam): HubExam => {
      const entrance = exam.program === "entrance";
      const kinds = [...new Set(exam.levels.flatMap(level => level.parts.map(part => part.kind)))].filter(kind => kind !== "break");
      return {
        id: exam.slug as ProgramId, name: exam.name, symbol: exam.symbol, who: exam.who,
        time: entrance ? exam.levels.map(level => clock(level.minutes)).join(" / ") : exam.levels.map(level => clock(level.minutes)).join(" · "),
        levels: !entrance && exam.levels.length > 1 ? exam.levels.map(level => ({ name: level.name, stage: level.stage, mocks: level.mocks, time: clock(level.minutes) })) : [],
        sectionsLabel: entrance ? "Хичээл" : "Хэсгүүд",
        sections: entrance ? subjectsLine : kinds.map(kind => skillName[kind]).join(", "),
        mocks: exam.mocks, free: exam.free,
      };
    });
    const reply: HubReply = { exams, total: totalMocks, price: { label: MOCK_PRICE_LABEL, term: `нэг mock / ${MOCK_PURCHASE_DAYS} хоног` } };
    return privateJson(reply);
  } catch (error) { return apiFailure(error); }
}
