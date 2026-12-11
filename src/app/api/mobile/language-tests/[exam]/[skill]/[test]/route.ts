import { ApiError, apiFailure, apiUser, privateJson } from "@/lib/api";
import { hskTestState } from "@/modules/hsk-tests/service";
import { findHskTestBySlug, publicHskTest } from "@/modules/hsk-tests/tests";
import { jlptTestState } from "@/modules/jlpt-tests/service";
import { findJlptTestBySlug, publicJlptTest } from "@/modules/jlpt-tests/tests";
import { topikTestState } from "@/modules/topik-tests/service";
import { findTopikTestBySlug, publicTopikTest } from "@/modules/topik-tests/tests";
import { deckGate } from "../../../../decks/gate";

type Context = { params: Promise<{ exam: string; skill: string; test: string }> };

// The mobile app's counterpart of /labs/reading/[exam]/[test] and /labs/listening/[exam]/[test]: one JLPT, HSK or TOPIK
// Workshop test. The page's gate (that exam's plan, then no timed sitting) comes back as `gate`, with nothing of the test.
// Otherwise exactly what the page hands its runner: the test without its key, explanations, scripts, heard-only questions
// or spoken choices (`publicJlptTest` / `publicHskTest` / `publicTopikTest`), the stored state, the scripts once the test is
// marked, and the server's clock. Start, save, finish (marked on the server) and retry go to PATCH
// /api/labs/{jlpt,hsk,topik}-tests/[id], and the recordings to its /audio route, unchanged; both check the plan and the
// sitting again. Read-only.
const pad = (number: number) => String(number).padStart(2, "0");

export async function GET(request: Request, context: Context) {
  try {
    const user = await apiUser(request);
    const { exam, skill, test: slug } = await context.params;
    if (skill !== "reading" && skill !== "listening") throw new ApiError(404, "Энэ тест олдсонгүй.");
    if (exam === "hsk") {
      const test = findHskTestBySlug(skill, slug);
      if (!test) throw new ApiError(404, "Энэ тест олдсонгүй.");
      const gate = await deckGate(user.id, "hsk", `HSK ${test.level} ${skill === "reading" ? "阅读" : "听力"} · Test ${pad(test.number)}`);
      if (gate) return privateJson({ gate });
      return privateJson({ gate: null, exam, test: publicHskTest(test), ...await hskTestState(user.id, test) });
    }
    if (exam === "topik") {
      const test = findTopikTestBySlug(skill, slug);
      if (!test) throw new ApiError(404, "Энэ тест олдсонгүй.");
      const gate = await deckGate(user.id, "topik", `TOPIK ${test.level === 1 ? "Ⅰ" : "Ⅱ"} ${skill === "reading" ? "읽기" : "듣기"} · Test ${pad(test.number)}`);
      if (gate) return privateJson({ gate });
      return privateJson({ gate: null, exam, test: publicTopikTest(test), ...await topikTestState(user.id, test) });
    }
    const test = exam === "jlpt" ? findJlptTestBySlug(skill, slug) : null;
    if (!test) throw new ApiError(404, "Энэ тест олдсонгүй.");
    const gate = await deckGate(user.id, "jlpt", `JLPT ${test.level} ${skill === "reading" ? "文法・読解" : "聴解"} · Test ${pad(test.number)}`);
    if (gate) return privateJson({ gate });
    return privateJson({ gate: null, exam, test: publicJlptTest(test), ...await jlptTestState(user.id, test) });
  } catch (error) { return apiFailure(error); }
}
