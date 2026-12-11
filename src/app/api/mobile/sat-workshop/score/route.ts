import { apiFailure, apiUser, privateJson } from "@/lib/api";
import { needTable, routeCut, SAT_MODULES, sectionTotal } from "@/modules/sat-workshop/catalog";
import { satSectionScore } from "@/modules/pro-perks/scores";

// The mobile app's counterpart of /labs/sat-score (the score planner, open to every account): per section, the fewest right
// answers that reach each section score on each Module 2 route, the section's question count, the Module 1 cut that opens
// the harder route and the module's length. Built exactly as the page builds its props, from the Pro progress page's
// unofficial curve, so a plan made in the app matches the estimate a finished mock gets. The app only picks a row
// (splitTarget). Read-only.
export async function GET(request: Request) {
  try {
    await apiUser(request);
    return privateJson(Object.fromEntries((["rw", "math"] as const).map(section => [section, {
      table: needTable(section, satSectionScore), total: sectionTotal(section), cut: routeCut(section), module: SAT_MODULES[section].questions,
    }])));
  } catch (error) { return apiFailure(error); }
}
