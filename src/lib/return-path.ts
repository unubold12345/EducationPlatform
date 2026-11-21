import "server-only";
import { findExam } from "@/modules/exams/definitions";
import { findSubscriptionPlan } from "@/modules/subscriptions/plans";

// Only exact known app paths survive sign-in; anything else returns to the Workspace home.
const workspacePaths = ["/workspace", "/workspace/dashboard", "/workspace/chat", "/workspace/vocabulary", "/workspace/my-exams", "/workspace/review", "/workspace/workshop", "/workspace/profile", "/workspace/plans", "/workspace/progress"];
export function safeReturnPath(value: unknown) {
  if (typeof value !== "string") return "/workspace";
  if (workspacePaths.includes(value)) return value;
  if (value === "/labs/ielts-speaking" || value === "/labs/ielts-reading") return value;
  // Workshop → ЭЕШ pages that need sign-in (2026-11-20): only the five subjects and these pages, exact paths.
  if (/^\/labs\/eesh\/(math|physics|chemistry|biology|english)\/(drill|part2|reading|figures|years|pace|plan|tools)$/.test(value)) return value;
  // Workshop → SAT pages (2026-11-20): exact paths only.
  if (/^\/labs\/sat-(rw|math|grammar|expression|desmos|pace|score)$/.test(value)) return value;
  // The English grammar handbook (2026-11-21): its page, the SAT and ЭЕШ English frames of it, with a topic and an exam
  // filter at most (ids are lower-case words and hyphens); the old IELTS and TOEFL addresses redirect to it.
  if (/^\/labs\/(grammar|sat-grammar|eesh\/english\/grammar)(\?topic=[a-z0-9-]{1,40}(&exam=(eesh|sat|toefl|ielts))?)?$/.test(value)) return value;
  if (["/labs/ielts-grammar", "/labs/toefl-grammar"].includes(value)) return value;
  if (value === "/admin") return value;
  if (["/exams/sat","/exams/ielts","/exams/eesh"].includes(value)) return value;
  if (value.startsWith("/subscribe/") && findSubscriptionPlan(value.slice(11).replace(/\?term=3$/, ""))) return value;
  if (value.startsWith("/checkout/") && findExam(value.slice(10))) return value;
  if (value.startsWith("/exams/") && findExam(value.slice(7))) return value;
  return "/workspace";
}
