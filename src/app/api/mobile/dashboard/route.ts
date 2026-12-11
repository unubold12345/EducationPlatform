import { apiFailure, apiUser, privateJson } from "@/lib/api";
import { activity, creditOverview, goalProgress, listGoals, listTasks, taskWindow, today as ubToday } from "@/modules/dashboard/service";

// The mobile app's counterpart of /workspace/dashboard (src/app/workspace/dashboard/page.tsx): the same goals, goal
// progress, to-do window, activity grid and credit history, read for the signed-in student only. Changes go through the
// website's own /api/workspace/dashboard routes, which check the origin and the owner.
export async function GET(request: Request) {
  try {
    const user = await apiUser(request);
    const today = ubToday();
    const range = taskWindow(today);
    const [goals, tasks, grid, credits] = await Promise.all([
      listGoals(user.id),
      listTasks(user.id, range.from, range.to),
      activity(user.id, today),
      creditOverview(user.id),
    ]);
    const progress = await goalProgress(user.id, goals);
    return privateJson({ today, range, goals, progress, tasks, grid, credits });
  } catch (error) { return apiFailure(error); }
}
